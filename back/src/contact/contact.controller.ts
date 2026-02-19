import { Controller, Post, Body, UsePipes, ValidationPipe, HttpException, HttpStatus } from '@nestjs/common';
import { MailService } from 'src/common/mail.service';
import { ContactDto } from './contact.dto';
import axios from 'axios';

@Controller('api/contact')
export class ContactController {
    private mailService = new MailService();

    private async validateCaptcha(captchaToken: string): Promise<boolean> {
        const secretKey = process.env.RECAPTCHA_SECRET_KEY;
        const url = `https://www.google.com/recaptcha/api/siteverify`;
        try {
            const response = await axios.post(url, null, {
                params: {
                    secret: secretKey,
                    response: captchaToken,
                },
            });
            return response.data.success;
        } catch (error) {
            console.error('Error validando reCAPTCHA:', error);
            return false;
        }
    }

    @Post()
    @UsePipes(new ValidationPipe({ transform: true }))
    async sendContactForm(@Body() body: ContactDto & { captchaToken: string },) {
        const { name, email, message, captchaToken } = body;
        const isValidCaptcha = await this.validateCaptcha(captchaToken);
        if (!isValidCaptcha) {
            throw new HttpException('Validación de reCAPTCHA fallida', HttpStatus.BAD_REQUEST);
        }
        try {
            await this.mailService.sendMail(
                process.env.GMAIL_USER,
                `Nuevo mensaje de contacto de ${name}`,
                `Correo: ${email}\n\nMensaje:\n${message}`
            );
            return { message: 'Correo enviado exitosamente.' };
        } catch (error) {
            return { error: 'Error al enviar el correo.' };
        }
    }
}

