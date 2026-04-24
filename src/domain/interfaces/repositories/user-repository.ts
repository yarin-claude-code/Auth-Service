import login from "../../entities/login";
import { ITokens } from "../../entities/token";
import ILoginResponse from "../../entities/response-interfaces/login";
import { IUserAttributes, IUserCreationAttributes } from "../../entities/user";

interface UserRepository {
  login(entity: login): Promise<ILoginResponse>;
  validateAccessToken(token: string): Promise<boolean>;
  getUserPermission(access_token: string): Promise<any>;
  generateAccessToken(tokens: ITokens): Promise<ITokens>;
  createUser(user: IUserCreationAttributes): Promise<IUserAttributes>;
}

export default UserRepository;
