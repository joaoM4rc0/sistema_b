import axios from "axios";
import { BaseService } from "./baseService";



export class PerfilService extends BaseService{
    constructor() {
        super("/perfil");
    }
}