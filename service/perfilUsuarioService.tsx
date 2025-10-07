import axios from "axios";
import { BaseService } from "./baseService";



export class PerfilUsuarioService extends BaseService{
    constructor() {
        super("/perfil-usuario");
    }
}