import axios from "axios";
import { BASE_API_URL } from "../constants/constant";

const BASE_URL = BASE_API_URL + "/api/tarotcard";

const getAllCard = () => {
  return axios.get(BASE_URL);
};

export { getAllCard };
