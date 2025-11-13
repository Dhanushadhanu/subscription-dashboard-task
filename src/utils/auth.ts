import { v4 as uuidv4 } from 'uuid';

interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  role: 'admin' | 'user';
}

const USERS_KEY = 'users';
const ADMIN_EMAIL = 'admin@gmail.com';
const ADMIN_PASSWORD = 'Admin@321';

// Initialize default admin user
const initializeUsers = () => {
  const users = getUsers();
  const adminExists = users.some(u => u.email === ADMIN_EMAIL);
  
  if (!adminExists) {
    const admin: User = {
      id: uuidv4(),
      name: 'Admin',
      email: ADMIN_EMAIL,
      password: ADMIN_PASSWORD,
      role: 'admin',
    };
    users.push(admin);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }
};

const getUsers = (): User[] => {
  try {
    const users = localStorage.getItem(USERS_KEY);
    return users ? JSON.parse(users) : [];
  } catch {
    return [];
  }
};

export const register = (name: string, email: string, password: string) => {
  initializeUsers();
  const users = getUsers();
  
  if (users.some(u => u.email === email)) {
    throw new Error('Email already registered');
  }

  const newUser: User = {
    id: uuidv4(),
    name,
    email,
    password,
    role: 'user',
  };

  users.push(newUser);
  localStorage.setItem(USERS_KEY, JSON.stringify(users));

  const { password: _, ...userWithoutPassword } = newUser;
  return {
    user: userWithoutPassword,
    token: `token_${newUser.id}`,
  };
};

export const login = (email: string, password: string) => {
  initializeUsers();
  const users = getUsers();
  
  const user = users.find(u => u.email === email && u.password === password);
  
  if (!user) {
    throw new Error('Invalid email or password');
  }

  const { password: _, ...userWithoutPassword } = user;
  return {
    user: userWithoutPassword,
    token: `token_${user.id}`,
  };
};

// Initialize users on import
initializeUsers();
