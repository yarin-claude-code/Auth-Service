import { IUserAttributes, IUserCreationAttributes } from "../../entities/user";
import UserRepository from "../../interfaces/repositories/user-repository";
import CreateUserUseCase from "../../interfaces/use-cases/user/create-user";

class CreateUser implements CreateUserUseCase {
  userRepository: UserRepository;

  constructor(userRepository: UserRepository) {
    this.userRepository = userRepository;
  }

  async execute(userEntity: IUserCreationAttributes): Promise<IUserAttributes> {
    const user = await this.userRepository.createUser(userEntity);
    return user;
  }
}

export default CreateUser;
