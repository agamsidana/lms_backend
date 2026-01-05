import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";
import { Request } from "express";
import { JwtService } from "@nestjs/jwt";

@Injectable()
export class AuthGaurd implements CanActivate{
    constructor(private jwtService:JwtService){}

   async canActivate(context: ExecutionContext): Promise<boolean>{
        const request=context.switchToHttp().getRequest<Request>();

        const authHeader=request.headers.authorization;

        const [type,token]=authHeader?.split(' ')??[];

        if(type!=='Bearer'){
            throw new UnauthorizedException('user not loggedIn');
        }

        if(!token){
            throw new UnauthorizedException('user not loggedIn');
        }

        try{
            const payLoad=await this.jwtService.verifyAsync(token,{secret:'agam@123'});
            request['user']=payLoad;
        }
        catch(err){
            console.log(err.message,err.name)
            throw new UnauthorizedException('Invalid Token');
        }

        return true;
    }
}