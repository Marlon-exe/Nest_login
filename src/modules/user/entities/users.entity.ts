import { PrimaryGeneratedColumn, Column, Entity, JoinColumn, OneToMany, ManyToOne, } from "typeorm";
import { Profile } from '../../profiles/entitie/profile.entity'
import { RoleUser } from "../../role/entities/role-user.entity";
import { Exclude } from "class-transformer";

@Entity('user')

export class User {
    @PrimaryGeneratedColumn()
    id_user: number;

    @Column()
    email: string;

    @Column()
    @Exclude()
    password: string;

    @ManyToOne(() => Profile)
    @JoinColumn({ name: 'id_profile' })
    profile: Profile

    @OneToMany(() => RoleUser, roleUser => roleUser.user)
    role: RoleUser[]
}