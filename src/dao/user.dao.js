import User from "../models/user.model.js";

class UserDAO {
  getByEmail = async (email) => {
    return await User.findOne({ email });
  };

  getById = async (id) => {
    return await User.findById(id);
  };

  createUser = async (userData) => {
    return await User.create(userData);
  };
}

export default UserDAO;