import axios from "axios";

const api = axios.create({
  baseURL: "https://dummyjson.com/",
  timeout: 5000,
});

api.interceptors.response.use(
  (response) => response.data,
  (err) => Promise.reject(err)
);

export default api;
