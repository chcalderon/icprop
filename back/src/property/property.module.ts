import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { PropertyService } from './property.service';
import { PropertyController } from './property.controller';
import { Property, PropertySchema } from '../schemas/property.schema';  // Importa el esquema
import { CloudinaryService } from './cloudinary.service';
import { ContactController } from '../contact/contact.controller';
import { AuthService } from 'src/auth/auth.service';
import { JwtStrategy } from 'src/common/jwt.strategy';
import { AuthModule } from 'src/auth/auth.module';
import { UserModule } from 'src/user/user.module';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Property.name, schema: PropertySchema }]),  // Registra el modelo
    AuthModule,
    UserModule,
  ],
  providers: [PropertyService, CloudinaryService],
  controllers: [PropertyController, ContactController],
})
export class PropertyModule {}
