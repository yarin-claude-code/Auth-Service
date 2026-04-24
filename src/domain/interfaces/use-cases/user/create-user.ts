import {
  IUserAttributes,
  IUserCreationAttributes,
} from "../../../entities/user";

interface CreateUserUseCase {
  execute(user: IUserCreationAttributes): Promise<IUserAttributes>;
}

export default CreateUserUseCase;
