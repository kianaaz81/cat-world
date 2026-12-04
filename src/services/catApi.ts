import axios from "axios";

const catApi = axios.create({
  baseURL: "https://api.thecatapi.com/v1",
  headers: {
    "Content-Type": "application/json",
    "x-api-key": import.meta.env.VITE_CAT_API_KEY,
  },
  timeout: 10000,
});

export default catApi;