import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from 'src/users/users.service';

@Injectable()
export class AuthService {
    constructor(
        private jwtService: JwtService,
        private readonly usersService: UsersService
    ) { }

    async validateGoogleUser(googleUser: { email: string; name: string }) {
        let user = await this.usersService.findByEmail(googleUser.email);

        if (!user) {
            user = await this.usersService.create({
                email: googleUser.email,
                name: googleUser.name,
                role: 'customer'
            });
            console.log('Usuario creado y guardado' + user)
        }
        return user;
    }

    async generateToken(user: { id: number; email: string; role: string }) {
        const payload = { sub: user.id, email: user.email, role: user.role };
        return {
            access_token: this.jwtService.sign(payload),
        };
    }

}
