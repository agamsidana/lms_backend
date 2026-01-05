import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { AdminUserEntity } from './entity/admin-user.entity';
import { Repository } from 'typeorm';

@Injectable()
export class AdminUsersService {

   constructor(@InjectRepository(AdminUserEntity) private adminUserRepository:Repository<AdminUserEntity>){}

   async findByEmail(email:string){
        const adminUser=await this.adminUserRepository.findOneBy({email});
        return adminUser;
    }

    async findById(id:number){
        const adminUser=await this.adminUserRepository.findOneBy({id});
        if(!adminUser) throw new NotFoundException('user not found');
        return adminUser;
    }

    async updatePassword(id:number,newHashedPassword:string){
        const adminUser=await this.findById(id);
        adminUser.password=newHashedPassword;
        await this.adminUserRepository.save(adminUser);
    }

    async setResetPasswordToken(id:number,hashedToken:string,expiresAt:Date){
        const adminUser=await this.findById(id);
        adminUser.resetPasswordToken=hashedToken;
        adminUser.resetPasswordExpiresAt=expiresAt;
    }
    
}
