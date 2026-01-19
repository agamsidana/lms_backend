import { Injectable } from '@nestjs/common';
import nodemailer from "nodemailer";

@Injectable()
export class MailService {

    private transporter;

    constructor(){
        this.transporter=nodemailer.createTransport({
            host:'smtp.gmail.com',
            port:587,
            secure:false,
            auth:{
                user:'sidanaagam@gmail.com',
                pass:'azoo uefl jzpi jvcx'
            }
        });
    }


    async sendPasswordReset(email:string,resetlink:string){
       await this.transporter.sendMail({
            from:'sidanaagam@gmail.com',
            to:email,
            subject:'reset your password',
            html:`<h3>${resetlink}</h3>`
        });

    }

}
