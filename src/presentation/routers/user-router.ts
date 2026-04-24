import express, { NextFunction, Request, Response } from "express";

import HttpError from "../../error/error-class";
import login from "../../domain/entities/login";
import responseErrorTypes from "../../error/error-responses";
import LoginUseCase from "../../domain/interfaces/use-cases/user/log-in";
import tokenValidation from "../../validation/use-cases/token.validation";
import loginValidation from "../../validation/use-cases/login.validation";
import { IUserCreationAttributes } from "../../models/user/user.attributes";
import signUpValidation from "../../validation/use-cases/signUp.validation";
import CreateUserUseCase from "../../domain/interfaces/use-cases/user/create-user";
import GenerateAccessTokenUseCase from "../../domain/interfaces/use-cases/user/generate-access-token";
import ValidateAccessToken from "../../domain/use-cases/user/validate-access-token";

import getUserPermissionUseCase from "../../domain/interfaces/use-cases/user/getUserPermission";

const UserRouter = (
  login: LoginUseCase,
  createUserUseCase: CreateUserUseCase,
  validateAccessToken: ValidateAccessToken,
  getUserPermission: getUserPermissionUseCase,
  generateAccessToken: GenerateAccessTokenUseCase
) => {
  const router = express.Router();

  router.get(
    "/getUserPermission",
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        const accessToken = req.headers?.authorization;

        if (!accessToken) {
          throw new HttpError(responseErrorTypes.FORBIDDEN);
        }
        const user: IUserCreationAttributes = await getUserPermission.execute(
          accessToken
        );

        return res.status(200).json({
          permission: { role: user.role },
        });
      } catch (err) {
        console.log(err);

        next(err);
      }
    }
  );

  router.post(
    "/signUp",
    signUpValidation,
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        const user: IUserCreationAttributes = req.body;
        const newUser = await createUserUseCase.execute(user);
        return res.status(200).json({
          newUser,
        });
      } catch (err) {
        next(err);
      }
    }
  );

  router.post(
    "/login",
    loginValidation,
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        const loginEntity: login = req.body;

        const { accessToken, refreshToken, user } = await login.execute(
          loginEntity
        );

        res.cookie("access_token", accessToken);
        res.cookie("refresh_token", refreshToken);

        res.status(200).json({ user });
      } catch (err) {
        next(err);
      }
    }
  );

  router.post(
    "/refreshTokenIfExpires",
    // tokenValidation,
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        const accessToken = req.cookies?.access_token;
        const refreshToken = req.cookies?.refresh_token;

        if (!refreshToken) {
          throw new HttpError(responseErrorTypes.FORBIDDEN);
        }

        const tokens = await generateAccessToken.execute({
          accessToken: accessToken,
          refreshToken: refreshToken,
        });

        res.cookie("access_token", tokens.accessToken);
        res.cookie("refresh_token", tokens.refreshToken);

        res.status(200).json({
          tokens: {
            access_token: tokens.accessToken,
            refresh_token: tokens.refreshToken,
          },
        });
      } catch (err) {
        next(err);
      }
    }
  );

  router.get(
    "/validateAccessToken",
    // tokenValidation,
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        const accessToken = req.headers?.authorization;

        if (!accessToken) {
          throw new HttpError(responseErrorTypes.FORBIDDEN);
        }

        const isValid = await validateAccessToken.execute(accessToken);

        res.status(200).json({ isValid });
      } catch (err) {
        next(err);
      }
    }
  );

  return router;
};

export default UserRouter;
