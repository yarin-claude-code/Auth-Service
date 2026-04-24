import login from "../../../entities/login";

interface LoginUseCase {
  execute(entity: login): Promise<any>;
}

export default LoginUseCase;
