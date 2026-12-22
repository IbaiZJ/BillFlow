import axios from "axios";

// Reads from the backend. Every request carries the session token, if there is one
export class ApiClient {
  constructor(token, signal) {
    this.http = axios.create({
      baseURL: import.meta.env.VITE_BACKEND_URL,
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      signal,
      // Sends lists as id=1&id=2, the format JSON Server understands
      paramsSerializer: { indexes: null },
    });
  }

  async list(resource, params) {
    const { data } = await this.http.get(`/${resource}`, { params });
    return data;
  }

  // Only asks for the records that are needed, without nulls or duplicates
  async listByIds(resource, ids) {
    const uniqueIds = [...new Set(ids)].filter((id) => id != null);
    return uniqueIds.length > 0 ? this.list(resource, { id: uniqueIds }) : [];
  }
}
