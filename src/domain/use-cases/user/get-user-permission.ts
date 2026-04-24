import UserRepository from "../../interfaces/repositories/user-repository";
import getUserPermissionUseCase from "../../interfaces/use-cases/user/getUserPermission";

class GetUserPermission implements getUserPermissionUseCase {
  userRepository: UserRepository;

  constructor(userRepository: UserRepository) {
    this.userRepository = userRepository;
  }

  async execute(access_token: string): Promise<any> {
    const token = await this.userRepository.getUserPermission(access_token);

    return token;
  }
}

export default GetUserPermission;
