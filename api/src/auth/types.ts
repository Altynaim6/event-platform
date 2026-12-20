import { Role } from '@prisma/client';

export interface JwtPayload {
  sub: string;
  companyId: string;
  role: Role;
}

export interface AuthUser {
  userId: string;
  companyId: string;
  role: Role;
}