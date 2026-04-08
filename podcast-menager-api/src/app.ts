import * as http from "http";
import { getFilterEpisodes, getLisEpisodes } from "./controllers/podcasts-controller"
import { Routes } from "./routes/routes";
import { HttpMethod } from "./utils/http-method";

export const app = async (request: http.IncomingMessage, response: http.ServerResponse) => {
    // queryString
    //http://localhost:3333/api/episode?p=balela
    const [baseUrl, queryString] = request.url?.split("?") ?? ["", ""];

    /* Verifica se está realmente lendo:
    console.log(baseUrl)
    console.log(queryString) */
    
    // listar podcasts
    if(request.method === HttpMethod.GET && baseUrl === Routes.LIST){
        await getLisEpisodes(request, response);
    }
    
    // filtrar episodios
    if(request.method === HttpMethod.GET && baseUrl === Routes.EPISODE){
        await getFilterEpisodes(request, response);
    }
};