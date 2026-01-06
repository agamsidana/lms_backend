import { BadRequestException } from "@nestjs/common";
import { plainToInstance } from "class-transformer";
import { validateSync } from "class-validator";

export function validateWithDto<T>(DtoClass:new()=>T,payload:unknown){

    const instance=plainToInstance(DtoClass,payload);

    const errors=validateSync(instance as any,{
        whiteList:true,
        forbidNonWhitelisted: true
    });

    if(errors.length>0){
        throw new BadRequestException(errors);
    }

    return instance;
}