import { hash } from "bcrypt";
import { v4 as uuidv4 } from "uuid";
import { DataTypes } from "sequelize";
import sequelize from "../../db/sequelize.connection";
import { IUserAttributes, IUserCreationAttributes } from "./user.attributes";
import {
  Model,
  Table,
  Column,
  AllowNull,
  PrimaryKey,
  BeforeCreate,
  Index,
} from "sequelize-typescript";

@Table({
  updatedAt: false,
  createdAt: false,
  tableName: "users",
  indexes: [
    {
      unique: true,
      name: "compositeIndex",
      fields: ["id", "email"],
    },
  ],
})
class User extends Model<IUserAttributes, IUserCreationAttributes> {
  @PrimaryKey
  @AllowNull(false)
  @Column({
    type: DataTypes.UUID,
    defaultValue: () => uuidv4(),
  })
  id: string;

  @AllowNull(false)
  @Column({
    type: DataTypes.STRING,
  })
  fullName: string;

  @AllowNull(false)
  @Column({
    type: DataTypes.INTEGER,
  })
  role: number;

  @PrimaryKey
  @AllowNull(false)
  @Column({
    type: DataTypes.STRING,
    unique: "compositeIndex",
  })
  email: string;

  @AllowNull(false)
  @Column({
    type: DataTypes.STRING,
  })
  password: string;

  @BeforeCreate
  static async hashPassword(user: User) {
    const saltRounds = 10;
    const hashedPassword = await hash(user.password, saltRounds);
    user.password = hashedPassword;
  }
}

sequelize.addModels([User]);

export default User;
