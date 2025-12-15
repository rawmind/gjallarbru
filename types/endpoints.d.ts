type Serializable = {};

export interface Method { 
    name: String;
}

export interface Route {
    method: Method;
    compile(app: any): any;
}

export interface Router {
    add(route: Route): Router;
}

export interface  View {
    render(model: any): Serializable;
    schema(): Serializable;
}

export interface Endpoint {
    method: Method;
    view: View
    compile(): any;
}

