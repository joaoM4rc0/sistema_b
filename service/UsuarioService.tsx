import axios from "axios";



export const axiosInstant = axios.create({
    baseURL: "http://localhost:8080"
    /*
    Cria uma instância (axiosInstant) já configurada com a baseURL = "http://localhost:8080".

    Isso evita repetir a URL toda vez.
    */
})

export class UsuarioService{
    listarTodos() {
        return axiosInstant.get("/usuario/listar")
    }
    adicionarUsuario(usuario: Projeto.usuario) {
        return axiosInstant.post("/usuario/adicionar", usuario)
    }
    atualizarUsuario(usuario: Projeto.usuario ) {
        return axiosInstant.put("/usuario/atualizar", usuario)
    }
    deletarUsuario(id: number) {
        return axiosInstant.delete("usuario/deletar/" + id)
    }
    /*
    É uma classe que encapsula chamadas relacionadas ao recurso usuário.

    O método listarTodos() faz uma requisição GET para pegar a lista de usuários.

    O retorno é uma Promise que resolve com a resposta da API (AxiosResponse).
    */
}