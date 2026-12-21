import axios from "axios";
import { config } from "../config/config";

const trelloApi = axios.create({
  baseURL: config.baseURL,
  params: {
    key: config.key,
    token: config.token,
  },
});

export default trelloApi;
