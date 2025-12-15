import { Endpoint, Method, View, Route, Router } from "./types/endpoints";

export type EndpointOptions = {
    method: Method;
    path: String;
    httpRequestEntryPoint: (req: Request, resp: Response) => void;
    view: View;
}

export type RouteOptions = {
    path: String;
    endpoints: [Endpoint];
}

export type RouterOptions = {
    path: String;
    endpoints: [Endpoint];
}

export function endpoint(options: EndpointOptions): Endpoint;
export function route(options: RouteOptions): Route;
export function router(options: RouterOptions): Router;
