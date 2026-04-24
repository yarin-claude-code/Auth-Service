import jwt from "jsonwebtoken";
import IUserPayload from "../domain/entities/user-payload";

const generateRefreshToken = (payload: IUserPayload): string => {
  const refreshToken = jwt.sign(
    {
      role: payload.role,
      email: payload.email,
      fullName: payload.fullName,
    },
    `${process.env.JWT_REFRESH_TOKEN_SECRET}`,
    {
      expiresIn: `${process.env.JWT_REFRESH_TOKEN_EXPIRATION}`,
    }
  );

  return refreshToken;
};

const generateAccessToken = (payload: IUserPayload): string => {
  const accessToken = jwt.sign(
    {
      role: payload.role,
      isUserLoggedIn: true, // TODO: check if someone else is using it and then needs to think what to do wuth this field
      email: payload.email,
      fullName: payload.fullName,
    },
    `${process.env.JWT_ACCESS_TOKEN_SECRET}`,
    {
      expiresIn: `${process.env.JWT_ACCESS_TOKEN_EXPIRATION}`,
    }
  );

  return accessToken;
};

export { generateAccessToken, generateRefreshToken };
