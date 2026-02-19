import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { PropertySchema, Property } from './schemas/property.schema';
import { PropertyModule } from './property/property.module';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';
import * as dotenv from 'dotenv';
dotenv.config();


@Module({
  imports: [
    MongooseModule.forRoot(process.env.MONGO_URI),
    MongooseModule.forFeature([{ name: Property.name, schema: PropertySchema }]),
    PropertyModule,
    AuthModule,
    UserModule,
  ],
})
export class AppModule {}