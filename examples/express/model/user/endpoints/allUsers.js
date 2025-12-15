const endpoint = require('../../../../../index');
const Method = require('../../../../../lib/endpoints').Method;
const { User } = require('../User');
const crypto = require('crypto');
const { PaginatedUsers } = require('../views');

module.exports = endpoint.endpoint(
  {
    method: Method.GET,
    path: '/',
    view: PaginatedUsers,
    handler: () => {
      return [new User(crypto.randomUUID(), 'John', 'Dow')];
    }
  }
);