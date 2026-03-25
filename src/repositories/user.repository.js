import UserDAO from "../dao/user.dao.js";

class UserRepository {
  constructor() {
    this.dao = new UserDAO();
  }

  getUserByEmail = (email) => {
    return this.dao.getByEmail(email);
  };

  getUserById = (id) => {
    return this.dao.getById(id);
  };

  createUser = (userData) => {
    return this.dao.createUser(userData);
  };
}

export default UserRepository;