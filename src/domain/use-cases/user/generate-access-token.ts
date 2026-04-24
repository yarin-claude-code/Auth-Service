import { IAccessToken, ITokens } from "../../entities/token";
import UserRepository from "../../interfaces/repositories/user-repository";
import GenerateAccessTokenUseCase from "../../interfaces/use-cases/user/generate-access-token";

class GenerateAccessToken implements GenerateAccessTokenUseCase {
  userRepository: UserRepository;

  constructor(userRepository: UserRepository) {
    this.userRepository = userRepository;
  }

  async execute(tokens: ITokens): Promise<ITokens> {
    const data: ITokens = await this.userRepository.generateAccessToken(tokens);
    return data;
  }
}

export default GenerateAccessToken;
