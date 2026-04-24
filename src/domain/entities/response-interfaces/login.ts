import { IUserAttributes } from "../user";

interface ILoginResponse {
  accessToken: string;
  refreshToken: string;
  user: IUserAttributes;
}

export default ILoginResponse;
