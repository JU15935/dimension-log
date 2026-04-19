import axios, { type AxiosError, type AxiosInstance } from "axios";

const BASE_URL = "https://rickandmortyapi.com/api";

export const apiClient: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 10_000,
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    const status = error.response?.status;

    if (status === 404) {
      return Promise.reject(new Error("Recurso no encontrado (404)."));
    }

    if (status === 500) {
      return Promise.reject(
        new Error("Error interno del servidor (500). Intenta más tarde.")
      );
    }

    if (error.code === "ECONNABORTED") {
      return Promise.reject(
        new Error("La petición tardó demasiado (timeout).")
      );
    }

    return Promise.reject(
      new Error(error.message ?? "Error desconocido de red.")
    );
  }
);