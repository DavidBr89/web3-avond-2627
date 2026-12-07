import Axios from "axios";

export const expressApi = Axios.create({
  baseURL: "http://localhost:3000",
  withCredentials: true,
});
