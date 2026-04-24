import { IAccessToken, ITokens } from "../../../entities/token";

interface GenerateAccessTokenUseCase {
  execute(entity: ITokens): Promise<ITokens>;
}

export default GenerateAccessTokenUseCase;
