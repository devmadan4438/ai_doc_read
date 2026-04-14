"use client";

export const getToken = () => {
    if (typeof window === "undefined") return null;
    return localStorage.getItem('bot_jwt')
}

export const setToken = (token) => {
    if (typeof window === "undefined") return null;

    localStorage.setItem('bot_jwt', token)
}

export const setCreds = (user = {}) => {
    if (typeof window === "undefined") return null;

    localStorage.setItem('bot_user', JSON.stringify(user))
}

export const getCreds = () => {
    if (typeof window === "undefined") return null;

    const user = localStorage.getItem('bot_user')
    if (!user) {
        return null
    }

    return JSON.parse(user)
}
