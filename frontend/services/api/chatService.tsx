import axios, { AxiosInstance, AxiosResponse } from "axios";

/* ================= AXIOS INSTANCE ================= */

export const API: AxiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
});

/* ================= TYPES ================= */

export interface ChatRequest {
  message: string;
}

export interface ChatResponse {
  reply: string;
}

/* ================= API FUNCTION ================= */

export const sendMessage = async (data: {
  session_id?: string;
  question: string;
  filename: string;
}) => {
  return API.post("/ask", data);
};


export interface UploadResponse {
  fileId: string;
  fileName: string;
}

/* ================= API ================= */

export const uploadFile = async (
  file: File
): Promise<AxiosResponse<UploadResponse>> => {
  const formData = new FormData();
  formData.append("file", file);

  return API.post<UploadResponse>("/upload", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};