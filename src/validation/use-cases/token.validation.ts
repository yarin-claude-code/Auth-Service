// Validation
import { ValidationErrorItem } from "joi";
import tokenSchema from "../schema/token.validation";

// Express
import { Request, Response, NextFunction } from "express";
import responseErrorTypes from "../../error/error-responses";
import HttpError from "../../error/error-class";

const tokenValidation = (req: Request, res: Response, next: NextFunction) => {
  const token: string = req.cookies?.access_token;

  console.log(token);

  const validationResult = tokenSchema.validate(token, {
    abortEarly: false,
  });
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

export default tokenValidation;
