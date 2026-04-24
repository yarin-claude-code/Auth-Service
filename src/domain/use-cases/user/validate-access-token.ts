import UserRepository from "../../interfaces/repositories/user-repository";
import ValidateAccessTokenUseCase from "../../interfaces/use-cases/user/validate-access-token";

class ValidateAccessToken implements ValidateAccessTokenUseCase {
  userRepository: UserRepository;

  constructor(userRepository: UserRepository) {
    this.userRepository = userRepository;
  }

  async execute(token: string): Promise<boolean> {
    const isValid = this.userRepository.validateAccessToken(token);
    return isValid;
  }
}

export default ValidateAccessToken;
