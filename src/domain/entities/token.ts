interface IAccessToken {
  accessToken: string | null;
}

interface IRefreshToken {
  refreshToken: string;
}

interface ITokens extends IAccessToken, IRefreshToken {}

export { ITokens, IAccessToken, IRefreshToken };
