interface getUserPermissionUseCase {
  execute(access_token: string): Promise<any>;
}

export default getUserPermissionUseCase;
