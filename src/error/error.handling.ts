import HttpError from "./error-class";
import { NextFunction, Request, Response } from "express";

const errorHandling = (
  error: HttpError,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const fixedError = new HttpError({
    name: error.name,
    status: error.status,
    message: error.message,
  });
  return res.status(fixedError.status).json({
    error: {
      ...fixedError,
    },
  });
};

export default errorHandling;
