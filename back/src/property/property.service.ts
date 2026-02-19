import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Property } from '../schemas/property.schema';

@Injectable()
export class PropertyService {
  constructor(
    @InjectModel(Property.name) private readonly propertyModel: Model<Property>,  // Inyección del modelo
  ) {}

  // Aquí van tus métodos del servicio...
  async create(property: Partial<Property>): Promise<Property> {
    const newProperty = new this.propertyModel(property);
    return newProperty.save();
  }

  async findAll(): Promise<Property[]> {
    return this.propertyModel.find().exec();
  }

  async delete(id: string): Promise<Property> {
    return this.propertyModel.findByIdAndDelete(id).exec();
  }
}
