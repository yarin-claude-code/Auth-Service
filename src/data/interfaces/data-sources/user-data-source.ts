import { JwtPayload } from "jsonwebtoken";
import login from "../../../domain/entities/login";
import { IUserAttributes } from "../../../models/user/user.attributes";
import { IUserCreationAttributes } from "../../../domain/entities/user";

interface UserDataSource {
  login({ email, password }: login): Promise<any>;
  getUser(email: string): Promise<IUserAttributes>;
  checkUserExistance(email: string): Promise<boolean>;
  create(user: IUserCreationAttributes): Promise<IUserAttributes>;
}

export default UserDataSource;
