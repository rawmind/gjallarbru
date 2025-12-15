const Route = require('../../../../lib/endpoints').Route;
const getUser = require('./endpoints/getUser');
const allUsers = require('./endpoints/allUsers');

module.exports = new Route('/users', [
  getUser,
  allUsers
]);