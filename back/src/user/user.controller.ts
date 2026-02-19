import { Controller, Post, Body, Get, Query } from '@nestjs/common';
import { UserService } from './user.service';
import { MailService } from 'src/common/mail.service';
import { RegisterDto } from 'src/auth/register.dto';


@Controller('users')
export class UserController {
    constructor(
        private userService: UserService,
        private mailService: MailService,
    ) { }

    @Post('register')
    async register(@Body() createUserDto: { email: string; password: string }) {
        const newUser = new RegisterDto();
        newUser.email = createUserDto.email;
        newUser.password
        const user = await this.userService.createUser(newUser);
        await this.mailService.sendVerificationEmail(user.email, user.verificationToken);
        return { message: 'Usuario registrado. Verifica tu correo electrónico.' };
    }

    @Get('verify')
    async verify(@Query('token') token: string) {
        const isValid = await this.userService.verifyUser(token);
        if (!isValid) {
            return { message: 'Token de verificación inválido.' };
        }
        return { message: 'Cuenta verificada exitosamente.' };
    }
}
