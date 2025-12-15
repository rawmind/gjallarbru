const { ExpressRoute, expressAdapter } = require('./express');

class Method {

  #name;

  constructor(name) {
    this.#name = name;
  }

  static GET = new Method('get');
  static HEAD = new Method('head');
  static POST = new Method('post');
  static PUT = new Method('put');
  static DELETE = new Method('delete');
  static CONNECT = new Method('connect');
  static OPTIONS = new Method('options');
  static TRACE = new Method('trace');
  static PATCH = new Method('patch');

  get name() {
    return this.#name;
  }

}

class Route {

  #path;
  #endpoints;

  constructor(path, endpoints) {
    this.#path = path;
    this.#endpoints = endpoints;
  }

  compile(app) {
    return new ExpressRoute(this.#path, this.#endpoints).compile(app);
  }
}

class Endpoint {

  #method;
  #path;
  #handler;
  #view;

  constructor(method, path, handler, View) {
    this.#method = method;
    this.#path = path;
    this.#handler = expressAdapter(handler, View);
    this.#view = View;
  }

  get method() {
    return this.#method;
  }

  get path(){
    return this.#path;
  }

  get handler() {
    return this.#handler;
  }

  get view() {
    return this.#view;
  }

}

class Router {

  #app;
  #routes = [];

  constructor(app){
    this.#app = app;
  }

  add(route) {
    this.#routes.push(route.compile(this.#app));
    return this;
  }

}

exports.Router = Router;
exports.Method = Method;
exports.Route = Route;
exports.Endpoint = Endpoint;