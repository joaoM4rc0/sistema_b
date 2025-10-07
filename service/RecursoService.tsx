import axios from "axios";
import { BaseService } from "./baseService";



export class RecursoService extends BaseService{
    constructor() {
        super("/recursos");
    }
}