const jsonServer = require("json-server");
const fs = require("fs");
const bodyParser = require("body-parser");
const jwt = require("jsonwebtoken");
const cors = require("cors");

const server = jsonServer.create();
server.use(cors());
const router = jsonServer.router(require("./db.js")());
router.use(cors());

const lowdb = router.db;
const dbUsers = () => lowdb.get("User");

const middlewares = jsonServer.defaults();

server.use(bodyParser.json());
server.use(bodyParser.urlencoded({ extended: true }));

function isAuthenticated({ email, password }) {
  return !!dbUsers()
    .find((u) => u.email == email && u.password == password)
    .value();
}

const SECRET_KEY = "123456789";
const expiresIn = "1h";
function createToken(payload) {
  return jwt.sign(payload, SECRET_KEY, { expiresIn });
}

server.post("/auth/login", (req, res) => {
  console.log("POST /auth/login");
  const { email, password } = req.body;
  const isAuth = isAuthenticated({ email, password });
  if (!isAuth) {
    const status = 401;
    const respJson = { status: status, message: "Incorrect email or password" };
    res.status(status).json(respJson);
    console.log(respJson);
    return;
  }
  const status = 200;
  const access_token = createToken({ email, password });
  res.status(status).json({ access_token });
});

server.post("/auth/register", (req, res) => {
  console.log("POST /auth/register");

  // Add authenticated user to database
  const resource = dbUsers().insert(req.body).value();

  const status = 200;
  res.status(status).json(resource);
});

// Anonymous users may read customers and cities. All writes and all other
// resources require the access token issued by /auth/login.
server.use((req, res, next) => {
  const resource = (req.path.split("/")[1] || "").toLowerCase();
  if (req.method === "GET" && ["customer", "city"].includes(resource)) {
    return next();
  }

  const header = req.headers.authorization || "";
  const match = /^Bearer\s+(.+)$/i.exec(header);
  if (!match) {
    return res.status(401).json({ status: 401, message: "Bearer token required" });
  }

  try {
    jwt.verify(match[1], SECRET_KEY);
    return next();
  } catch (error) {
    return res.status(401).json({ status: 401, message: "Invalid or expired access token" });
  }
});

server.use(middlewares);
server.use(router);

server.listen(3000, () => {
  console.log("JSON Server is running");
});
