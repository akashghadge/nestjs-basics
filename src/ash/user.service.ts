import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
export interface User {
    id: number;
    name: string;
    Pokemon: string;
}

@Injectable()
export class UserService {
    private users: User[] = [
        { id: 1, name: 'Ash Ketchum', Pokemon: 'Pikachu' },
        { id: 2, name: 'Misty', Pokemon: 'Staryu' },
        { id: 3, name: 'Brock', Pokemon: 'Onix' },
        { id: 4, name: 'Tracey Sketchit', Pokemon: 'Scyther' },
    ];

    getUsers(Pokemon?: string): User[] {
        if (Pokemon) {
            return this.users.filter(user => user.Pokemon === Pokemon);
        }
        return this.users;
    }
    getUser(id: number): User | undefined {
        // error when user not found
        let userToFind = this.users.find(user => user.id === id);
        if (!userToFind) {
            throw new Error('User not found');
        }
        return userToFind;
    }
    createUser(createUserDto: CreateUserDto): User[] {
        const newUser = {
            ...createUserDto,
            id: this.users.length + 1
        }
        this.users.push(newUser);
        return this.users;
    }
    updateUser(id: number, updateUserDto: Partial<CreateUserDto>): User | undefined {
        const userIndex = this.users.findIndex(user => user.id === id);
        if (userIndex !== -1) {
            this.users[userIndex] = { ...this.users[userIndex], ...updateUserDto };
            return this.users[userIndex];
        }
        return undefined;
    }
    deleteUser(id: number): boolean {
        const userIndex = this.users.findIndex(user => user.id === id); { }
        if (userIndex !== -1) {
            this.users.splice(userIndex, 1);
            return true;
        }
        return false;
    }
}