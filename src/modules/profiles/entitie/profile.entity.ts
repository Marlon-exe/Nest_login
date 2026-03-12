import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm'

@Entity('profile')
export class Profile {
    @PrimaryGeneratedColumn()
    id_profile: number;

    @Column()
    name: string;

    @Column()
    last_name: string;
};