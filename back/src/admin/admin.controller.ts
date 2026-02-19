import { Controller, Post, Param, UseGuards } from '@nestjs/common';
import { UserService } from 'src/user/user.service';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { RolesGuard } from 'src/auth/roles.guard';
import { Roles } from 'src/common/decorators/roles.decorator';
import { UserRole } from 'src/user/user.model';


@Controller('admin')
export class AdminController {
    constructor(private readonly userService: UserService) { }

    // Ruta para activar un usuario
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(UserRole.Admin)
    @Post('activate/:userId')
    async activateUser(@Param('userId') userId: string) {
        return this.userService.activateUser(userId);
    }

    // Ruta para cambiar el rol de un usuario
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(UserRole.Admin)
    @Post('update-role/:userId/:role')
    async updateUserRole(@Param('userId') userId: string, @Param('role') role: UserRole) {
        return this.userService.updateRole(userId, role);
    }
}
