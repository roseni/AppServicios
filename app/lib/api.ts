import axios from "axios";

export const api = axios.create({
  baseURL: "http://10.0.2.2:4000/api", // Android emulator
  // iOS simulator: http://localhost:4000
  withCredentials: false,
});

export function setAuthToken(token?: string) {
  if (token) api.defaults.headers.common.Authorization = `Bearer ${token}`;
  else delete api.defaults.headers.common.Authorization;
}
