import { ModelCtor } from "sequelize-typescript";

// Error
import HttpError from "../../../error/error-class";

// Model & Entity
import User from "../../../models/user/user.model";
import login from "../../../domain/entities/login";

// Constants & Interfaces
import comparePasswords from "../../../utils/compare-passwords";
import responseErrorTypes from "../../../error/error-responses";
import IUserPayload from "../../../domain/entities/user-payload";
import { IUserAttributes } from "../../../models/user/user.attributes";
import { IUserCreationAttributes } from "../../../domain/entities/user";
import UserDataSource from "../../interfaces/data-sources/user-data-source";
import ILoginResponse from "../../../domain/entities/response-interfaces/login";

// Utils
import {
  generateAccessToken,
  generateRefreshToken,
} from "../../../utils/token-generator";
class PGDataSource implements UserDataSource {
  user: ModelCtor<User>;

  constructor(user: ModelCtor<User>) {
    this.user = user;
  }

  async login({ email, password }: login): Promise<ILoginResponse> {
    const user = await this.user.findOne({ where: { email: email } });
    if (!user) {
      throw new HttpError(responseErrorTypes.GET_ITEM_NOT_EXISTS);
    }
    const isPasswordMatched = await comparePasswords(password, user.password);

    if (!isPasswordMatched) {
      throw new HttpError(responseErrorTypes.PASSWORDS_NOT_MATCHED);
    }

    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    return { accessToken, refreshToken, user };
  }

  async create(user: IUserCreationAttributes): Promise<IUserAttributes> {
    const result = await this.user.create({ ...user });

    return result;
  }

  async getUser(email: string): Promise<IUserAttributes> {
    const user = await this.user.findOne({ where: { email: email } });
    if (!user) {
      throw new HttpError(responseErrorTypes.GET_ITEM_NOT_EXISTS);
    }

    return user;
  }

  async checkUserExistance(email: string): Promise<boolean> {
    console.log(email);

    const user = await this.user.findOne({
      where: { email: email },
    });

    if (!user) {
      return false;
    }

    return true;
  }
}

export default PGDataSource;
