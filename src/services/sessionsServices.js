import { UsersRepository } from "../repositories/users.repository.js";
import { generateToken } from "../utils/jwt.js";

const createServiceError = (message, statusCode) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

export class SessionsService {
  static create = async (userData) => {
    return await UsersRepository.create(userData);
  };

  static findByEmail = async (email) => {
    return await UsersRepository.findByEmail(email);
  };
  static findById = async (id) => {
    return await UsersRepository.findById(id);
  };
  static loginStateLess = async (credentials = {}) => {
    const user = await SessionsService.authenticate(credentials);

    return generateToken(user);
  };
}
