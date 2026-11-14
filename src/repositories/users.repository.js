import { UsersDAO } from "../dao/users.dao.js";
export class UsersRepository {
  static findByEmail = async (email) => {
    return await UsersDAO.findByEmail(email);
  };
  static findById = async (id) => {
    return await UsersDAO.findById(id);
  };
  static create = async (userData) => {
    return await UsersDAO.create(userData);
  };
}
