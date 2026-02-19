import { Injectable } from '@nestjs/common';
import * as nodemailer from 'nodemailer';

@Injectable()
export class MailService {
    private transporter;

    constructor() {
        this.transporter = nodemailer.createTransport({
            service: 'gmail', // Usa el servicio que prefieras
            auth: {
                user: process.env.GMAIL_USER, // Tu correo electrónico
                pass: process.env.GMAIL_PASS, // Contraseña o clave de aplicación
            },
        });
    }

    async sendVerificationEmail(to: string, token: string) {
        const verificationUrl = `${process.env.FRONTEND_URL}/verify/${token}`;
        await this.transporter.sendMail({
            from: process.env.GMAIL_USER,
            to,
            subject: 'Activa tu cuenta',
            html: `<p>Por favor, haz clic en el siguiente enlace para activar tu cuenta:</p>
            <a href="${verificationUrl}">${verificationUrl}</a>`,
        });
    }

    async sendMail(to: string, subject: string, text: string, html?: string) {
        try {
            const info = await this.transporter.sendMail({
                from: `"VentaProp" <${process.env.GMAIL_USER}>`, // Nombre y correo del remitente
                to, // Correo del destinatario
                subject, // Asunto
                text, // Texto plano
                html, // Contenido en HTML (opcional)
            });

            console.log('Correo enviado: %s', info.messageId);
            return info;
        } catch (error) {
            console.error('Error enviando correo:', error);
            throw new Error('No se pudo enviar el correo.');
        }
    }
}
