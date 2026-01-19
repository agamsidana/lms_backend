import { Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { AdminUsersService } from 'src/admin-users/admin-users.service';
import { JwtService } from '@nestjs/jwt';
import bcrypt from 'bcrypt';
import { randomBytes} from 'crypto';
import { MailService } from 'src/mail/mail.service';


@Injectable()
export class AuthService {

    constructor(private adminUserService:AdminUsersService,private jwtService:JwtService){}

    async validateAdmin(email:string,password:string){

        const adminUser=await this.adminUserService.findByEmail(email);
        if(!adminUser) throw new NotFoundException(`Admin with the Email '${email}' does not exist`);

        const isPasswordValid=await bcrypt.compare(password,adminUser.password);
        if(!isPasswordValid) throw new UnauthorizedException('Invalid Credentials');

        const payLoad={sub:adminUser.id,email:adminUser.email};

        return{
            access_token:await this.jwtService.signAsync(payLoad),
            admin:adminUser
        }
    }

    async changePassword(oldPassword:string,newPassword:string,id:number){
        const adminUser=await this.adminUserService.findById(id);

        const isMatch=await bcrypt.compare(oldPassword,adminUser.password);

        if(!isMatch) throw new UnauthorizedException('old Password not correct');

        const newHashedPassword=await bcrypt.hash(newPassword,10);

        await this.adminUserService.updatePassword(id,newHashedPassword);

        return {
            success:true,
            message:'password changed successfully'
        }
    }

    async forgotPassword(email:string){
        const adminUser=await this.adminUserService.findByEmail(email);
        if(!adminUser) return;

        const token=randomBytes(32).toString('hex');
        const hashedToken=await bcrypt.hash(token,10);
        const expiresAt=new Date();
        expiresAt.setMinutes(expiresAt.getMinutes()+15);


        await this.adminUserService.setResetPasswordToken(adminUser.id,hashedToken,expiresAt);

        return { message: "If the email exists, a reset link has been sent"}
    }
}
