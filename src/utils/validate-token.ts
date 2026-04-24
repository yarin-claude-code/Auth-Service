import jwt from "jsonwebtoken";
import HttpError from "../error/error-class";
import responseErrorTypes from "../error/error-responses";

const validateRefreshToken = (token: string) => {
  try {
    if (!token) {
      return false;
    }

    const decodedPayload = jwt.verify(
      token,
      `${process.env.JWT_REFRESH_TOKEN_SECRET}`
    );

    if (typeof decodedPayload === "string") {
      throw new HttpError(responseErrorTypes.FORBIDDEN);
    }

    return true;
  } catch (error) {
    return false;
  }
};

const validateAccessToken = (token: string | null) => {
  try {
    if (!token) {
      return false;
    }
    const decodedPayload = jwt.verify(
      token,
      `${process.env.JWT_ACCESS_TOKEN_SECRET}`
    );

    if (typeof decodedPayload === "string") {
      throw new HttpError(responseErrorTypes.FORBIDDEN);
    }

    return true;
  } catch (error) {
    return false;
  }
};

export { validateAccessToken, validateRefreshToken };
