import axios from "axios";



export const axiosInstant = axios.create({
    baseURL: process.env.NEXT_PUBLIC_BACKEND_URL_API
    /*
    Cria uma instância (axiosInstant) já configurada com a baseURL = "http://localhost:8080".

    Isso evita repetir a URL toda vez.
    */
})

export class BaseService{
    url: string;
    constructor(url: string) {
        this.url = url;
    }
    listarTodos() {
        return axiosInstant.get(this.url);
    }
    adicionar(_object: any) {
        return axiosInstant.post(this.url, _object)
    }
    atualizar(_object: any ) {
        return axiosInstant.put(this.url, _object)
    }
    deletar(id: number) {
        return axiosInstant.delete(this.url + "/" + id)
    }
    buscarPorId(id: number) {
        return axiosInstant.get(this.url + "/" + id);
    }
    /*
    É uma classe que encapsula chamadas relacionadas ao recurso usuário.

    O método listarTodos() faz uma requisição GET para pegar a lista de usuários.

    O retorno é uma Promise que resolve com a resposta da API (AxiosResponse).
    */
}