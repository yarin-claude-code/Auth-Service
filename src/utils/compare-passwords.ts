import { compare } from "bcrypt";
import HttpError from "../error/error-class";
import responseErrorTypes from "../error/error-responses";

const comparePasswords = async (
  inputPassword: string,
  dbPassword: string
): Promise<boolean> => {
  try {
    const isPasswordMatched = await compare(inputPassword, dbPassword);

    return isPasswordMatched;
  } catch (err) {
    throw new HttpError(responseErrorTypes.GENERIC);
  }
};

export default comparePasswords;
