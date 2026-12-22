import { useReducer } from "react";
import { AuthContext } from "./AuthContext";

const STORAGE_KEY = "session";
const loggedOut = { token: null, name: null };

const isExpired = (token) => {
  const payload = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
  const { exp } = JSON.parse(atob(payload));
  return exp * 1000 <= Date.now();
};

// Restores the session after a page reload, unless the token has expired
const loadSession = () => {
  try {
    const session = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return session && !isExpired(session.token) ? session : loggedOut;
  } catch {
    return loggedOut;
  }
};

const authReducer = (state, action) => {
  switch (action.type) {
    case "login":
      return { token: action.token, name: action.name };
    case "logout":
      return loggedOut;
    default:
      return state;
  }
};

export const AuthProvider = ({ children }) => {
  const [session, dispatch] = useReducer(authReducer, undefined, loadSession);

  const login = (token, name) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ token, name }));
    dispatch({ type: "login", token, name });
  };

  const logout = () => {
    localStorage.removeItem(STORAGE_KEY);
    dispatch({ type: "logout" });
  };

  return (
    <AuthContext value={{ ...session, login, logout }}>{children}</AuthContext>
  );
};
