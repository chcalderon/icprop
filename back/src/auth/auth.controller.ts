import { Controller, Post, Body, UseGuards, Req, HttpException, HttpStatus, UnauthorizedException } from '@nestjs/common';
import { AuthService } from './auth.service';
import { JwtAuthGuard } from './jwt-auth.guard';
import { RolesGuard } from './roles.guard';
import { Roles } from 'src/common/decorators/roles.decorator';
import { UserRole } from 'src/user/user.model';

@Controller('auth')
export class AuthController {
    constructor(private authService: AuthService) { }

    @Post('login')
    async login(@Body() loginDto: { email: string; password: string }) {
        const user = await this.authService.login(loginDto);
        if (!user) {
            throw new UnauthorizedException('Credenciales incorrectas');
        }
        return { message: 'Usuario autenticado correctamente' , token: user.token};
    }

    @Post('register')
  async register(@Body() createUserDto: { name: string, email: string; password: string }) {
    try {
      const user = await this.authService.register(createUserDto);
      //return { message: user.message, user: user.user };
      return { ...user };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
    }
  }

  // Ruta protegida para usuarios administradores
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.Admin)
  @Post('admin/action')
  async adminAction() {
    return { message: 'Acción realizada por el administrador.' };
  }

  @Post('validate-token')
  @UseGuards(JwtAuthGuard)
  async validateToken(@Req() req) {
      // El JwtAuthGuard se encarga de validar el token
      return {
          message: 'Token válido',
          user: req.user, // Información del usuario decodificada del token
      };
  }

}
