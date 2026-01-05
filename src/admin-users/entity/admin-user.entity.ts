import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, Timestamp, UpdateDateColumn } from "typeorm";
import { AdminRoles } from "../enum/roles.enum";
import { Exclude } from "class-transformer";

@Entity({name:'admin_users'})
export class AdminUserEntity{
    @PrimaryGeneratedColumn()
    id:number;

    @Column({unique:true})
    email:string;

    @Exclude()
    @Column()
    password:string;

    @Column({type:'enum',enum:AdminRoles})
    role:AdminRoles;

    @Exclude()
    @CreateDateColumn()
    createdAt:Timestamp;

    @Exclude()
    @UpdateDateColumn()
    updatedAt:Timestamp;

    @Exclude()
    @Column({nullable:true})
    resetPasswordToken:string;

    @Exclude()
    @Column({nullable:true})
    resetPasswordExpiresAt:Date;
}