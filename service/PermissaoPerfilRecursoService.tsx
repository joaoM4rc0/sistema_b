import axios from "axios";
import { BaseService } from "./baseService";



export class PermissaoPerfilRecursoService extends BaseService{
    constructor() {
        super("/permissaoPerfilRecurso");
    }
}