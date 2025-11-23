import axios, { AxiosResponse } from "axios"
import { Circui_Model } from "./model"
export class _Axios {
    static #link = "http://localhost:8000"
    static Get_Circuit():Promise<AxiosResponse<Circui_Model[]>> {
        return axios.get<Circui_Model[]>(this.#link)
    }
}