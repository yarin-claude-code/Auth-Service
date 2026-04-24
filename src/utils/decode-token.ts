import jwt from "jsonwebtoken";
import HttpError from "../error/error-class";
import responseErrorTypes from "../error/error-responses";
import IUserPayload from "../domain/entities/user-payload";

const decodeToken = (token: string): IUserPayload => {
  try {
    const decodedPayload = jwt.decode(token);

    if (!decodedPayload || typeof decodedPayload === "string") {
      throw new HttpError(responseErrorTypes.FORBIDDEN);
    }

    const userPayload: IUserPayload = decodedPayload as IUserPayload;

    return userPayload;
  } catch (error) {
    throw error;
  }
};

export default decodeToken;
