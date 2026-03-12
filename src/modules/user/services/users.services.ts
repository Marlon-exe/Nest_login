import { Injectable, Inject } from "@nestjs/common";
import { Repository } from "typeorm";
import { User } from "../entities/users.entity";
import { UpdateUserDto } from "../dto/user.dto";

@Injectable()
export class UserServices {
    constructor(
        @Inject('USER_REPOSITORY')
        private useRepository: Repository<User>,
    ) { }

    async findAll() {
        const users = await this.useRepository.find({
            relations: ['profile', 'role'],
        });
        return users.map(({ password, ...user }) => user);
    }

    async findOne(id: number) {
        const user = await this.useRepository.findOne({
            where: { id_user: id },
            relations: ['profile', 'role']
        }); 
        if (!user) return null;
        const { password, ...userWithoutPassword } = user;
        return userWithoutPassword;
    }

    update(id: number, updateUserDto: UpdateUserDto) {
        return this.useRepository.update(id, updateUserDto);
    }

    delete(id: number) {
        return this.useRepository.delete(id);
    }
}