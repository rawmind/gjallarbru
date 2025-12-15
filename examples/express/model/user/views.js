// eslint-disable-next-line id-length
const z = require('zod');

const User = z.object({
  id: z.string(),
  nick: z.string().optional(),
  fullName: z.string()
}).describe('A user');

const Users = z.object({
  get users() {
    return z.array(User);
  }
});

class UserFullNameView {

  render(user) {
    return User.parse({ id: user.id, fullName: `${user.firstName} ${user.lastName}`, dd: true });
  }

  schema() {
    return z.toJSONSchema(User, { target: 'openapi-3.0' });
  }
}

class PaginatedUsers {

  async render(users) {
    await Promise.resolve(1);  // some calculation
    return Users.parse({ users: users.map(new UserFullNameView().render) });
  }

  schema() {
    return z.toJSONSchema(Users, { target: 'openapi-3.0' });
  }
}

exports.PaginatedUsers = PaginatedUsers;
exports.UserView = UserFullNameView;