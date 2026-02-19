import { IsEmail, IsString, IsNotEmpty, MinLength, IsOptional } from 'class-validator';

export class RegisterDto {
    @IsNotEmpty()
    name: string;

    @IsNotEmpty()
    @IsEmail()
    email: string;

    @IsNotEmpty()
    @MinLength(6, { message: 'La contraseña debe tener al menos 6 caracteres.' })
    password: string;

    role?: string; // Por defecto será 'user' en el servicio
    isActive?: boolean; // Por defecto será `false` en el servicio
    isVerified?: boolean;

    @IsOptional()
    @IsString()
    verificationToken?: string; // Propiedad opcional
}
