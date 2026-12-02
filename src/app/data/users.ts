import { User } from '../models/user';

export const users: User[] = [

  {
    id: 101,
    name: 'Admin',
    email: 'admin@shopeasy.com',
    password: 'admin123',
    role: 'ADMIN'
  },

  {
    id: 102,
    name: 'Nishmitha',
    email: 'nishmitha@gmail.com',
    password: 'nishmitha123',
    role: 'USER'
  },
  
  {
    id: 103,
    name: 'Ayeshya',
    email: 'ayeshya@gmail.com',
    password: 'ayeshya123',
    role: 'USER'
  },

  {
    id: 104,
    name: 'Ravi',
    email: 'ravi@gmail.com',
    password: 'ravi123',
    role: 'USER'
  }

];