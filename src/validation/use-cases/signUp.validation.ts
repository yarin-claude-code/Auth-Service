// DTO's
import signUp from "../../domain/entities/signUp";

// Validation
import { ValidationErrorItem } from "joi";
import signUpSchema from "../schema/signUp.validation";

// Express
import { Request, Response, NextFunction } from "express";
import HttpError from "../../error/error-class";
import responseErrorTypes from "../../error/error-responses";

const signUpValidation = (req: Request, res: Response, next: NextFunction) => {
  const user: signUp = req.body;
  const validationResult = signUpSchema.validate(user, { abortEarly: false });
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

export default signUpValidation;
