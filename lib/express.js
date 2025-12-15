const express = require('express');

const expressAdapter = (targetHandler, View) => {
  return async (req, resp) => {
    const result = await targetHandler(req, resp);
    const view = new View();
    resp.json(await view.render(result));
  };
};

class ExpressRoute {

  #path;
  #endpoints = [];

  constructor(path, endpoints) {
    this.#path = path;
    this.#endpoints = endpoints;
  }

  compile(app) {
    const router = express.Router();
    this.#endpoints.forEach(endpoint => {
      router[endpoint.method.name](endpoint.path, endpoint.handler);
      // TODO: add schema via TRACE
      // router.trace(endpoint.path, (_, resp) => {
      //     resp.json(new endpoint.view().schema())
      // })
    });
    app.use(this.#path, router);
    return this;
  }

}

exports.ExpressRoute = ExpressRoute;
exports.expressAdapter = expressAdapter;