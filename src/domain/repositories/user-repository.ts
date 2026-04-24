import login from "../entities/login";
import { ITokens } from "../entities/token";
import HttpError from "../../error/error-class";
import decodeToken from "../../utils/decode-token";
import IUserPayload from "../entities/user-payload";
import responseErrorTypes from "../../error/error-responses";
import { generateAccessToken } from "../../utils/token-generator";
import ILoginResponse from "../entities/response-interfaces/login";
import {
  validateAccessToken,
  validateRefreshToken,
} from "../../utils/validate-token";
import UserRepository from "../interfaces/repositories/user-repository";
import { IUserAttributes, IUserCreationAttributes } from "../entities/user";
import UserDataSource from "../../data/interfaces/data-sources/user-data-source";

export class UserRepositoryIml implements UserRepository {
  userDataSource: UserDataSource;
  constructor(userDataSource: UserDataSource) {
    this.userDataSource = userDataSource;
  }

  async getUserPermission(access_token: string): Promise<any> {
    const payload = decodeToken(access_token);

    const isUserExists = await this.userDataSource.checkUserExistance(
      payload?.email
    );

    if (!isUserExists) {
      throw new HttpError(responseErrorTypes.GET_ITEM_NOT_EXISTS);
    }

    const userRole = await this.userDataSource.getUser(payload?.email);

    return userRole;
  }

  async validateAccessToken(token: string): Promise<boolean> {
    const isAccessTokenValid: boolean = validateAccessToken(token);

    if (!isAccessTokenValid) {
      throw new HttpError(responseErrorTypes.FORBIDDEN);
    }
    const userPayload = decodeToken(token);

    const isUserExist = await this.userDataSource.checkUserExistance(
      userPayload.email
    );

    return isUserExist;
  }

  async createUser(user: IUserCreationAttributes): Promise<IUserAttributes> {
    const isUserExist = await this.userDataSource.checkUserExistance(
      user.email
    );
    if (isUserExist) {
      throw new HttpError(responseErrorTypes.USER_ALREADY_EXISTS);
    }
    const result = await this.userDataSource.create(user);

    return result;
  }

  async generateAccessToken({
    accessToken,
    refreshToken,
  }: ITokens): Promise<ITokens> {
    let newAccessToken: string;

    const isAccessTokenValid = validateAccessToken(accessToken);
    const isRefreshTokenValid = validateRefreshToken(refreshToken);

    if (!isRefreshTokenValid) {
      throw new HttpError(responseErrorTypes.REFRESH_TOKEN_EXPIRES);
    }

    if (isAccessTokenValid) {
      return { accessToken, refreshToken };
    }

    const decodedPayload = decodeToken(refreshToken);

    const { fullName, email, role } = decodedPayload;
    const userPayload: IUserPayload = { fullName, email, role };
    const user = await this.userDataSource.getUser(userPayload.email);
    newAccessToken = generateAccessToken(user);

    return { accessToken: newAccessToken, refreshToken: refreshToken };
  }

  async login(entity: login): Promise<ILoginResponse> {
    const result = await this.userDataSource.login(entity);

    return result;
  }
}
