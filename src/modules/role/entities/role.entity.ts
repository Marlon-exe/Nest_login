import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from "typeorm";
import { RoleUser } from "./role-user.entity";

@Entity('role')
export class Role {
    @PrimaryGeneratedColumn()
    id_role: number;

    @Column()
    name: string;

    @OneToMany(()=>RoleUser, roleUser=> roleUser.role)
    users: RoleUser[]

}