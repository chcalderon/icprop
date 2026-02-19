import { Controller, Get, Post, Delete, Param, Body, UseInterceptors, UploadedFile, UseGuards } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { PropertyService } from './property.service';

import * as dotenv from 'dotenv';
import { CloudinaryService } from './cloudinary.service';
import { multerOptions } from 'src/common/multer.config';
import { AuthGuard } from 'src/auth/auth.guard';

dotenv.config();

@Controller('api/properties')
export class PropertyController {
  constructor(private readonly propertyService: PropertyService,
    private readonly cloudinaryService: CloudinaryService,) {}

  @Get()
  findAll() {
    return this.propertyService.findAll();
  }


  @Post()
  @UseGuards(AuthGuard)
  @UseInterceptors(FileInterceptor('image')  ) //, multerOptions)) // Interceptor para manejar la subida de archivos
  async create(
    @UploadedFile() file: Express.Multer.File, // Archivo recibido
    @Body() body: { name: string; price: number },
  ) {
    //console.log(body)
    //console.log(file)
    // Aquí puedes implementar la lógica para manejar el archivo
    if (!file) {
      throw new Error('El archivo es requerido');
    }
    //console.log("uploadResult")
    // Subir la imagen a Cloudinary
    const uploadResult = await this.cloudinaryService.uploadImage(file);
    //console.log("uploadResult")
    //console.log(uploadResult)
    // Crear una nueva propiedad con la URL de la imagen
    const newProperty = {
      name: body.name,
      price: body.price,
      imageUrl: uploadResult.secure_url, // URL segura de Cloudinary
    };

    return this.propertyService.create(newProperty);
  }

  @Delete(':id')
  @UseGuards(AuthGuard)
  delete(@Param('id') id: string) {
    return this.propertyService.delete(id);
  }
}