import { getToken } from "@/utils/auth";
import { API } from "./chatService";

// Interface
export interface chatResponse {
    status_code: number;
    content: unknown;
}

/* ================= API ================= */
export const supportChat = async (
    query: string,
    user_id: string = "",
    metaData: object = {}
): Promise<chatResponse> => {
    try {
        const result = await API.post<chatResponse>("/chat", { query, user_id, metaData },{
            headers:{
                Authorization : `Bearer ${getToken()}` 
            }
        });

        return {
            status_code: 200,
            content: result.data,
        };
    } catch (error: any) {
        return {
            status_code: 400,
            content:{}
        };
    }
};

export const loginApi = async (
    email: string,
    password: string
): Promise<chatResponse> => {
    try {
        const result = await API.post<chatResponse>("/user/auth/login", { email, password });

        return {
            status_code: 200,
            content: result.data,
        };
    } catch (error: any) {
        return {
            status_code: 400,
            content:{}
        };
    }
};