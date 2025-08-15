export interface Permission {
  id: number;
  key: string;
  name: string;
}

export interface Role {
  id: number;
  name: string;
  users: User[];
  permissions: Permission[];
}

export interface User {
  id: number;
  name: string;
  email: string;
  password?: string;
  roles: Role[];
  permissions: string[];
  refreshToken?: string;
  created_at?: Date;
  updated_at?: Date;
}
