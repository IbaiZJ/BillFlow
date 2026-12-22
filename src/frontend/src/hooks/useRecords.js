import axios from "axios";
import { useEffect, useState } from "react";
import { ApiClient } from "../api/ApiClient";
import { useAuth } from "../context/AuthContext";

// Runs load(api, { filterId, sort, search }) and keeps track of its status.
// load must be defined outside the component, so it does not change on each render
export const useRecords = (load, { filterId, sort, search } = {}) => {
  const { token, logout } = useAuth();
  const [state, setState] = useState({ status: "loading", data: null });

  useEffect(() => {
    const controller = new AbortController();

    const loadRecords = async () => {
      try {
        const api = new ApiClient(token, controller.signal);
        const data = await load(api, { filterId, sort, search });
        setState({ status: "ready", data });
      } catch (err) {
        if (axios.isCancel(err)) return;
        // The token has expired, so the session is closed
        if (err.response?.status === 401) logout();
        else setState({ status: "error", data: null });
      }
    };

    loadRecords();

    // Cancels the requests if the user leaves the page before they finish
    return () => controller.abort();
  }, [load, filterId, sort, search, token, logout]);

  return state;
};
