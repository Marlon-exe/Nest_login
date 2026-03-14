import { Injectable, Inject } from "@nestjs/common";
import { Repository } from "typeorm";
import { User } from "../entities/users.entity";
import { UpdateUserDto } from "../dto/user.dto";
import * as bcrypt from 'bcrypt';



@Injectable()
export class UserServices {
    constructor(
        @Inject('USER_REPOSITORY')
        private useRepository: Repository<User>,
    ) { }

    async findAll() {
        const users = await this.useRepository.find({
            relations: ['profile', 'role', 'role.role'],
        });
        return users.map(({ password, role, ...user }) => ({
            ...user,
            roles: role.map(r => r.role?.name),
        }));
    }

    async findOne(id: number) {
        const user = await this.useRepository.findOne({
            where: { id_user: id },
            relations: ['profile', 'role', 'role.role']
        });
        if (!user) return null;
        const { password, role, ...userWithoutPassword } = user;
        return {
            ...userWithoutPassword,
            roles: user.role.map(r => r.role?.name),
        }
    }

    async update(id: number, updateUserDto: UpdateUserDto) {
        if (updateUserDto.password) {
            updateUserDto.password = await bcrypt.hash(updateUserDto.password, 10);
        }
        await this.useRepository.update(id, updateUserDto);
        return { message: 'User updated successfully' };
    }

    async delete(id: number) {
        await this.useRepository.manager.delete('role_user',{user: { id_user: id }})
        await this.useRepository.delete(id);
        return { message: 'User deleted successfully' };
    }
}