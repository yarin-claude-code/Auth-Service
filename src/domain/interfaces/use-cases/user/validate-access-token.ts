interface ValidateAccessTokenUseCase {
  execute(token: string): Promise<boolean>;
}

export default ValidateAccessTokenUseCase;
