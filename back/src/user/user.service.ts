import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from './user.schema';
import * as bcrypt from 'bcrypt';
import { v4 as uuidv4 } from 'uuid';
import { RegisterDto } from 'src/auth/register.dto';
import { UserRole } from './user.model';

@Injectable()
export class UserService {
    constructor(@InjectModel(User.name) private userModel: Model<User>) { }

    // Buscar usuario por correo electrónico
    async findByEmail(email: string): Promise<User> {
        return this.userModel.findOne({ email }).exec();
    }

    async createUser(createUserDto: RegisterDto): Promise<User> {
        const hashedPassword = await bcrypt.hash(createUserDto.password, 10);
        const verificationToken = uuidv4();

        const newUser = new this.userModel({
            ...createUserDto,
            email: createUserDto.email,
            password: hashedPassword,
            verificationToken,
        });

        return newUser.save();
    }

    async verifyUser(token: string): Promise<boolean> {
        const user = await this.userModel.findOne({ verificationToken: token });
        if (!user) return false;

        user.isVerified = true;
        user.isActive = true;
        user.verificationToken = null; // Elimina el token después de verificar
        await user.save();
        return true;
    }

    // Buscar usuario por ID
    async findById(id: string): Promise<User> {
        return this.userModel.findById(id);
    }

    // Activar un usuario
    async activateUser(userId: string) {
        const user = await this.findById(userId);
        if (!user) throw new Error('Usuario no encontrado');
        user.isActive = true;
        return user.save();
    }

    // Cambiar el rol de un usuario
    async updateRole(userId: string, role: UserRole) {
        const user = await this.findById(userId);
        if (!user) throw new Error('Usuario no encontrado');
        user.role = role;
        return user.save();
    }
}
