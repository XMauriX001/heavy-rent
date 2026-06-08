import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { User, UserRole } from './users.entity';

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private readonly usersRepository: Repository<User>,
    ) { }

    async findByEmail(email: string): Promise<User | null> {
        return this.usersRepository.findOne({ where: { email } });
    }

    async create(data: { email: string; name: string; role: string }): Promise<User> {
        const user = new User();
        user.email = data.email;
        user.name = data.name;
        user.role = data.role as UserRole;
        return this.usersRepository.save(user);
    }
}