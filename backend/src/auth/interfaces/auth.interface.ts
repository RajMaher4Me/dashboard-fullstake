export interface LoginResponse {
  token: string;
  user: {
    id: string;
    name: string;
    email: string;
  };
}

export interface RegisterResponse {
  message: string;
  userId: string;
}

export interface JwtPayload {
  sub: string;
  email: string;
  name: string;
}