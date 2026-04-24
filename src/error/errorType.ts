import { BaseError } from "sequelize";

type GenericError = Error | BaseError;

export default GenericError;
