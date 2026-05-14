import Cookies from 'js-cookie';

export type UserRole = 'ADMIN' | 'TECHNICIAN' | 'NURSE' | 'MANAGER';

export interface User {
  id: string;
  username: string;
  role: UserRole;
  fullName: string;
}

const AUTH_COOKIE = 'lienchieu_auth';

export const login = (user: User) => {
  Cookies.set(AUTH_COOKIE, JSON.stringify(user), { expires: 1 });
};

export const logout = () => {
  Cookies.remove(AUTH_COOKIE);
  window.location.href = '/login';
};

export const getCurrentUser = (): User | null => {
  const cookie = Cookies.get(AUTH_COOKIE);
  if (!cookie) return null;
  try {
    return JSON.parse(cookie);
  } catch {
    return null;
  }
};

export const hasPermission = (user: User | null, allowedRoles: UserRole[]) => {
  if (!user) return false;
  return allowedRoles.includes(user.role);
};
