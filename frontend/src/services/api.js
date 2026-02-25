import axios from "axios";
import config from "../config";

export const uploadReport = (file) => {
  const formData = new FormData();
  formData.append("file", file);

  return axios.post(`${config.API_BASE_URL}/upload`, formData);
};

export const askQuestion = (question) => {
  return axios.post(`${config.API_BASE_URL}/chat`, { question });
};
