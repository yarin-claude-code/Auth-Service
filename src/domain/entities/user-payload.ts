interface IUserPayload {
  role: number;
  email: string;
  fullName: string;
  isUserLoggedIn?: boolean;
}

export default IUserPayload;
