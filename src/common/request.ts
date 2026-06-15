import axios, { AxiosInstance, InternalAxiosRequestConfig, AxiosResponse, AxiosHeaders } from "axios";
import store from "../redux/store";
import { asynclogoutUser } from "../redux/thunk/authThunk/signin.thunk";
const requestApi: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_APP_API_HOST,
});

requestApi.interceptors.request.use((req: InternalAxiosRequestConfig): Promise<InternalAxiosRequestConfig> => {
  const authToken = JSON.parse(localStorage.getItem("adminToken") || "{}");

  if (authToken || req?.data?.authToken) {
    const tokens = req?.data?.authToken ?? "";
    const newtoken = authToken ?? tokens;
    req.headers = new AxiosHeaders({
      Authorization: `Bearer ${newtoken}`,
    });
  }

  return Promise.resolve(req);
});

requestApi.interceptors.response.use(
  (response: AxiosResponse) => {
    const { data } = response;
    if (data?.meta?.status === 1) {
      return Promise.resolve(data);
    } else {
      return Promise.reject({
        status: data?.statusCode,
        message: data?.meta?.message || "Something went wrong.",
      });
    }
  },
  async (error) => {
    if (error?.response?.status === 401) {
      store.dispatch(
        asynclogoutUser({
          noapi: true,
        }),
      );
      return true;
    } else {
      const response = {
        message: "Something went wrong.",
        status: 404,
      };

      if (error?.response?.data?.statusCode === 400) {
        response.message = error?.response?.data?.message || "Bad request.";
        response.status = error?.response?.data?.statusCode;
      } else if (error?.data?.status === 400) {
        response.message = error?.response?.message || "Bad request.";
        response.status = error?.response?.status;
      } else if (error?.response?.status === 500) {
        response.message = error?.response?.data?.meta?.message || "Internal server error.";
        response.status = error?.response?.data?.statusCode;
      } else if (error?.meta) {
        response.message = error?.meta?.message;
      } else if (error?.status !== 404 || error?.statusCode !== 404) {
        response.message = error?.message || "any error.";
        response.status = error?.status || error?.statusCode;
      } else {
        // Set generic message based on status code
        response.message = "Service Unavailable.";
        response.status = 503;
      }
      return Promise.reject(response);
    }
  },
);

export default requestApi;
