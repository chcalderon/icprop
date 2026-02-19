import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UserService } from 'src/user/user.service';
import * as bcrypt from 'bcrypt';
import { LoginDto } from './login.dto';
import { UserRole } from 'src/user/user.model';
import { User } from 'src/user/user.schema';
import { v4 as uuidv4 } from 'uuid';
import * as nodemailer from 'nodemailer';
import { RedisService } from 'src/redis/redis.service';


@Injectable()
export class AuthService {
    constructor(
        private readonly userService: UserService,
        private readonly jwtService: JwtService,
        private readonly redisService: RedisService,
    ) { }

    /**
     * Registro de un nuevo usuario
     */
    async register(createUserDto: { name: string, email: string; password: string }): Promise<{ message: string, user: User }> {


        // Verificar si el correo ya está registrado
        const existingUser = await this.userService.findByEmail(createUserDto.email);
        if (existingUser) {
            throw new HttpException('El correo ya está registrado.', HttpStatus.BAD_REQUEST);
        }
        const verificationToken = uuidv4();
        
        // Hash de la contraseña
        const hashedPassword = createUserDto.password;

        // Crear el usuario con rol "user" y estado inactivo
        const objUser = {
            ...createUserDto,
            password: hashedPassword,
            role: UserRole.User, // Rol por defecto
            isActive: false, // Inactivo por defecto
            isVerified: false, // No verificado inicialmente
            verificationToken,
        }
        const newUser = await this.userService.createUser(objUser);

        // busco nuevamente el usuario para traer el token correcto
        // const searchCreatedUser = await this.userService.findByEmail(createUserDto.email);

        // Enviar el correo
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.GMAIL_USER,
                pass: process.env.GMAIL_PASS,
            },
        });

        const verificationUrl = `${process.env.FRONTEND_URL}/verify/${newUser.verificationToken}`;
        const mailOptions = {
            from: process.env.GMAIL_USER,
            to: newUser.email,
            subject: 'Verificación de Cuenta',
            html: `
            <p>Gracias por registrarte. Por favor verifica tu cuenta haciendo clic en el siguiente enlace:</p>
            <a href="${verificationUrl}">${verificationUrl}</a>
        `,
        };

        await transporter.sendMail(mailOptions);
        return { message: 'Usuario creado exitosamente. Revisa tu correo para activar tu cuenta.', user: newUser };
    }

    /**
     * Inicio de sesión
     */
    async login(dto: LoginDto) {
        const MAX_ATTEMPTS = 5; // Máximo número de intentos permitidos
        const LOCK_TIME = 300; // Tiempo de bloqueo en segundos (5 minutos)

        const lockKey = `login_attempts_${dto.email}`;
        const attempts = parseInt(await this.redisService.get(lockKey)) || 0;

        // Bloquear si excedió el número de intentos
        if (attempts >= MAX_ATTEMPTS) {
            throw new HttpException(
                'Demasiados intentos fallidos. Tu cuenta está bloqueada temporalmente. Intenta nuevamente en 5 minutos.',
                HttpStatus.TOO_MANY_REQUESTS,
            );
        }

        // Buscar al usuario
        const user = await this.userService.findByEmail(dto.email);

        // Validar si el usuario existe
        if (!user) {
            await this.incrementLoginAttempts(lockKey, attempts, LOCK_TIME);
            throw new HttpException('Correo o contraseña incorrectos.', HttpStatus.UNAUTHORIZED);
        }

        // Validar si el usuario está activo
        if (!user.isActive) {
            throw new HttpException('La cuenta no está activa. Contacta al administrador.', HttpStatus.UNAUTHORIZED);
        }

        if (!user.isVerified) {
            throw new HttpException('Debe verificar su cuenta con el correo electrónico enviado.', HttpStatus.UNAUTHORIZED);
        }

        // Verificar la contraseña
        const isPasswordValid = bcrypt.compareSync(dto.password, user.password);

        if (!isPasswordValid) {
            await this.incrementLoginAttempts(lockKey, attempts, LOCK_TIME);
            throw new HttpException('Correo o contraseña incorrectos.', HttpStatus.UNAUTHORIZED);
        }

        // Login exitoso: reiniciar intentos fallidos
        await this.redisService.delete(lockKey);

        // Generar el token JWT
        const payload = { userId: user._id, email: user.email, role: user.role };
        const token = this.jwtService.sign(payload);

        return { message: 'Inicio de sesión exitoso.', token, user };
    }

    /**
     * Incrementa los intentos de inicio de sesión fallidos
     */
    private async incrementLoginAttempts(key: string, currentAttempts: number, ttl: number) {
        await this.redisService.set(key, currentAttempts + 1, ttl);
    }

    /**
     * Validación del token JWT
     */
    async validateUser(loginDto: LoginDto): Promise<User | null> {
        const user = await this.userService.findByEmail(loginDto.email);

        if (user && bcrypt.compareSync(loginDto.password, user.password)) {
            return user;
        }
        return null;
    }
}