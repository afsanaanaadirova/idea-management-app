// axios.ts
import axios from "axios";
import { BASE_URL } from "@/data/utils/environments";
import { getCookie } from "../utils/cookies";

let isSessionExpired = false; 

const axiosInstance = axios.create({
  baseURL: BASE_URL,
});

axiosInstance.interceptors.request.use(
  (config) => {
    const token = getCookie("token");
    const actorTypeId = getCookie("actorTypeId");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    } else {
      delete config.headers.Authorization;
    }

    if (actorTypeId) {
      config.headers.ActorTypeId = actorTypeId;
    } else {
      delete config.headers.ActorTypeId;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

axiosInstance.interceptors.response.use(
  (res) => res,
  (error) => {
    const status = error?.response?.status;
    const message = error?.response?.data?.errorMessage;

    if (
      !isSessionExpired &&
      (status === 401 || message?.includes("token is expired"))
    ) {
      isSessionExpired = true;
      window.dispatchEvent(new Event("TOKEN_EXPIRED"));
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
