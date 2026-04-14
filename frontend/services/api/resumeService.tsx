import { AxiosResponse } from "axios";
import { API } from "./chatService";

export interface UploadResponse {
    status: string;
    data: object;
}

/* ================= API ================= */

export const analyzeResume = async (
    file: File,
    job_description: string
): Promise<AxiosResponse<UploadResponse>> => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("job_description", job_description);
    return API.post<UploadResponse>("analyze", formData, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });
};