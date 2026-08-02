import api from "../api/api";

// Register

export const register = (data) =>{
    return api.post("/register",data);
}  

// Login

export const login = (data) =>{
    return api.post("/login",data);
}

// profile

export const profile = () => {
    return api.get("/profile");
}; 

// Logout

export const logout = () =>{
    return api.post("/logout");
}