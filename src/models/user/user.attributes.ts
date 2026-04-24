import { Optional } from "sequelize";

interface IUserAttributes {
  id: string;
  role: number;
  email: string;
  password: string;
  fullName: string;
}

interface IUserCreationAttributes extends Optional<IUserAttributes, "id"> {}

export { IUserAttributes, IUserCreationAttributes };
