const { Method } = require('./lib/endpoints');
const { Endpoint, Route, Router } = require('./lib/endpoints');

function endpoint({ method, path, httpRequestEntryPoint, view }) {
  return new Endpoint(method, path, httpRequestEntryPoint, view);
}

function route({ path, endpoints }) {
  return new Route(path, endpoints);
}

function router(app) {
  return new Router(app);
}

exports.route = route;
exports.endpoint = endpoint;
exports.router = router;
exports.Method = Method;
