const endpoint = require('../../../../../index');
const Method = require('../../../../../lib/endpoints').Method;
const { User } = require('../User');
const { UserView } = require('../views');

module.exports = endpoint.endpoint(
  {
    method: Method.GET,
    path: '/:id',
    view: UserView,
    httpRequestEntryPoint: (req, _resp) => {
      return new User(req.params.id, 'John', 'Dow');
    }
  }
);