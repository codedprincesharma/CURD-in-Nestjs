import { Injectable, NotFoundException } from '@nestjs/common';

export interface User {
  id: number;
  name: string;
  email: string;
}

@Injectable()
export class AppService {
  private users: User[] = [];
  private idCounter = 1;

  // ✅ CREATE (store in variable first)
  createUser(name: string, email: string): User {
    const newUser: User = {
      id: this.idCounter,
      name,
      email,
    };

    // store in array
    this.users.push(newUser);

    // increment id after storing
    this.idCounter++;
    return newUser;
  }

  // ✅ READ ALL
  getAllUsers(): User[] {
    return this.users;
  }

  // ✅ READ ONE
  getUserById(id: number): User {
    const user = this.users.find((u) => u.id === id);
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return user;
  }

  // ✅ UPDATE
  updateUser(id: number, name?: string, email?: string): User {
    const user = this.getUserById(id);

    if (name) user.name = name;
    if (email) user.email = email;

    return user;
  }

  // ✅ DELETE
  deleteUser(id: number) {
    const index = this.users.findIndex((u) => u.id === id);
    if (index === -1) {
      throw new NotFoundException('User not found');
    }

    const deletedUser = this.users[index];
    this.users.splice(index, 1);

    return {
      message: 'User deleted successfully',
      deletedUser,
    };
  }
}
