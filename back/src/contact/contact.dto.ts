import { IsEmail, IsNotEmpty, Length } from 'class-validator';

export class ContactDto {
  @IsNotEmpty({ message: 'El nombre es obligatorio.' })
  @Length(3, 50, { message: 'El nombre debe tener entre 3 y 50 caracteres.' })
  name: string;

  @IsEmail({}, { message: 'El correo no es válido.' })
  email: string;

  @IsNotEmpty({ message: 'El mensaje es obligatorio.' })
  @Length(10, 500, { message: 'El mensaje debe tener entre 10 y 500 caracteres.' })
  message: string;
}
