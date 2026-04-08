import { IncomingMessage, ServerResponse } from 'http';
import { serviceListEpisodes } from "../services/list-episodes-service"
import { serviceFilterEpisodes } from '../services/filter-episodes-services';
import { ContentType } from '../utils/content-type';
import { PodcastTransferModel } from '../models/podcast-transfer-model';

export const getLisEpisodes = async (
    request: IncomingMessage, 
    response: ServerResponse) => {
    const content: PodcastTransferModel = await serviceListEpisodes();

    response.writeHead(content.statusCode, { "content-type": ContentType.JSON });
    response.write(JSON.stringify(content.body));
    response.end();
};

export const getFilterEpisodes = async (
    request: IncomingMessage, 
    response: ServerResponse) => {
    const content: PodcastTransferModel = await serviceFilterEpisodes(request.url);

    response.writeHead(content.statusCode, { "content-type": ContentType.JSON });
    response.write(JSON.stringify(content.body));
    response.end();
}