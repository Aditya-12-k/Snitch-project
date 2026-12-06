import axios from "axios";

// Auth requests ko Vite proxy ke through backend par bhejo
const authApi = axios.create({
    baseURL:"/api/auth",
    withCredentials:true,
});

// Registration details backend ko bhejo 
export async function registerUser(userData){
    const response = await authApi.post("/register",userData);
    return response.data;
}

// Email/passwors bhejo; backend login cookie set karega.
export async function loginUser(credentials){
    const response = await authApi.post("/login",credentials);
    return response.data;
}

// login cookie se current user ki profile fetch karo
export async function getCurrentUser(){
    const response = await authApi.get("/me");
    return response.data;
}