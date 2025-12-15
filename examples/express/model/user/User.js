class User {

  #firstName;
  #lastName;
  #id;

  constructor(id, firstName, lastName) {
    this.#id = id;
    this.#firstName = firstName;
    this.#lastName = lastName;
  }

  get id() {
    return this.#id;
  }

  get firstName() {
    return this.#firstName;
  }

  get lastName() {
    return this.#lastName;
  }

}

exports.User = User;