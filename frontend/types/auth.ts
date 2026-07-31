export interface IUser {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: {
    country: string;
    number: string;
  } | null;
  avatar?: {
    publicId: string;
    url: string;
  } | null;
  role: 'USER' | 'VENDOR' | 'ADMIN' | 'SUPER_ADMIN';
  status: 'PENDING' | 'ACTIVE' | 'SUSPENDED' | 'BANNED' | 'DELETED';
  isEmailVerified: boolean;
  lastLoginAt?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  user: IUser;
  accessToken: string;
}

export interface RegisterInput {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  phone?: {
    country: string;
    number: string;
  };
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface ValidationError {
  field: string;
  message: string;
}

export interface ApiError {
  message: string;
  errors?: ValidationError[];
}
