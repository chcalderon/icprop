import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { JwtStrategy } from '../common/jwt.strategy';
import { UserModule } from 'src/user/user.module';
import { RedisModule } from 'src/redis/redis.module';
import * as dotenv from 'dotenv';
dotenv.config();

@Module({
    imports: [
        PassportModule,
        JwtModule.register({
            secret: process.env.JWT_SECRET, // Define esta variable en el archivo .env
            signOptions: { expiresIn: '1h' },
        }),
        UserModule, // Para gestionar usuarios
        RedisModule,
        ],
        providers: [AuthService, JwtStrategy],
        controllers: [AuthController],
        exports: [AuthService, JwtModule],
})
export class AuthModule {}