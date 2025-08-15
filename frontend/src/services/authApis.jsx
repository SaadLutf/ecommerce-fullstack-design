import API from "./Apis"
//  register a user
export const registerUserApi=(data)=>{
    return API.post("/register",data)
}

// login api

export const  loginApi=(data)=>{
    return API.post('/login',data);
}



