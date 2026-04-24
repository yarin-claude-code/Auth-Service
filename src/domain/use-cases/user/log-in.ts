import login from "../../entities/login";
import LoginUseCase from "../../interfaces/use-cases/user/log-in";
import UserRepository from "../../interfaces/repositories/user-repository";
import ILoginResponse from "../../entities/response-interfaces/login";

class Login implements LoginUseCase {
  userRepository: UserRepository;

  constructor(userRepository: UserRepository) {
    this.userRepository = userRepository;
  }

  async execute(entity: login): Promise<ILoginResponse> {
    const token = await this.userRepository.login(entity);

    return token;
  }
}

export default Login;
