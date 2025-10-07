declare namespace Projeto {
    type usuario = {
        id: number;
        name: string;
        login: string;
        email: string;
        senha: string;
    };
    type recurso = {
        id: number;
        nome: string;
        chave: string;
    };
    type perfil = {
        id: number;
        descricao: string;
    };
    type perfilUsuario = {
        id: number;
        perfil: perfil;
        usuario: usuario;
    }
    type permissaoPerfilRecurso = {
        id: number;
        perfil: perfil;
        recurso:recurso;
    }
}