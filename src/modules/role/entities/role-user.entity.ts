import { Entity, ManyToMany, PrimaryGeneratedColumn, ManyToOne,JoinColumn } from "typeorm";
import { Role } from "./role.entity";
import { User } from "../../user/entities/users.entity";


@Entity('role_user')

export class RoleUser {
    @PrimaryGeneratedColumn()
    id_roleuser: number;

    @ManyToOne(()=>User, user => user.role)
    @JoinColumn({name:'id_user'})
    user:User;

    @ManyToOne(()=>Role, role=>role.users)
    @JoinColumn({name:'roleIdRole'})
    role:Role;

};