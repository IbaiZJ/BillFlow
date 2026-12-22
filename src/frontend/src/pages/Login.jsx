import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

const inputClass =
  "mt-1 w-full border-b border-[#b9b9b9] bg-transparent py-2 font-serif text-lg outline-none focus:border-ink";

export const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const { data } = await axios.post(`${BACKEND_URL}/auth/login`, {
        email,
        password,
      });
      const token = data.access_token;

      // The login response has no name, so it is read from the user's record
      const { data: users } = await axios.get(`${BACKEND_URL}/User`, {
        params: { email },
        headers: { Authorization: `Bearer ${token}` },
      });

      login(token, users[0].name);
      navigate("/");
    } catch (err) {
      setError(
        err.response?.status === 401 ? "Incorrect email or password" : "Could not reach the server. Try again later.",
      );
      setLoading(false);
    }
  };

  return (
    <main className="mx-auto max-w-sm px-6 pt-16 pb-14">
      <h1 className="text-center text-[40px] leading-[1.13]">Log in</h1>

      <form onSubmit={handleSubmit} className="mt-10 space-y-6">
        <label className="block text-sm font-medium">
          Email
          <input
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className={inputClass}
          />
        </label>

        <label className="block text-sm font-medium">
          Password
          <input
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className={inputClass}
          />
        </label>

        {error && (
          <p role="alert" className="text-sm text-red">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="mt-2 w-full cursor-pointer bg-ink py-3 text-[15px] font-medium text-white hover:bg-red disabled:cursor-default disabled:opacity-60"
        >
          {loading ? "Logging in…" : "Log in"}
        </button>
      </form>
    </main>
  );
};
