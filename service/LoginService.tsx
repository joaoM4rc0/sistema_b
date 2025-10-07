import axios from "axios";
export const axiosInstant = axios.create({
    baseURL: process.env.NEXT_PUBLIC_BACKEND_URL_API
})

export class LoginService{
    novoCadastro(usuario: Projeto.usuario) {
        return axiosInstant.post("/auth/novoUsuario", usuario);
    }
    login(login:String, senha:String) {
        return axiosInstant.post("/auth/login", {
           username:login, password:senha});
    }
}