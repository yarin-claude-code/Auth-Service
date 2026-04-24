// Dto's
import login from "../../domain/entities/login";

// Validation
import { ValidationErrorItem } from "joi";
import loginSchema from "../schema/logIn.validation";

// Express
import { Request, Response, NextFunction } from "express";
import HttpError from "../../error/error-class";
import responseErrorTypes from "../../error/error-responses";

const loginValidation = (req: Request, res: Response, next: NextFunction) => {
  const user: login = req.body;
  const validationResult = loginSchema.validate(user, { abortEarly: false });
  const { error } = validationResult;

  if (!error) {
    return next();
  }

  // const formattedtErrors = validationResult.error?.details.map(
  //   (error: ValidationErrorItem) => {
  //     const formattedMessage = error.message;

  //     return { message: formattedMessage };
  //   }
  // );

  throw new HttpError(responseErrorTypes.VALIDATION_FAILED);
};

export default loginValidation;
