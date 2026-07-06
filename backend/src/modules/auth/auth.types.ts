export interface LecturerJwtPayload {
  sub: string;
  email: string;
  role: 'LECTURER' | 'ADMIN';
}

export interface SignInInput {
  email: string;
  password: string;
}

export interface SignInResult {
  token: string;
  lecturer: {
    id: string;
    email: string;
    fullName: string;
    role: 'LECTURER' | 'ADMIN';
  };
}


declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace -- required syntax for augmenting Express's global Request type, not a style choice
  namespace Express {
    interface Request {
      user?: LecturerJwtPayload;
    }
  }
}