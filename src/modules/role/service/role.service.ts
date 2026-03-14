import { Inject, Injectable } from "@nestjs/common";
import { Role } from "../entities/role.entity";
import { RoleUser } from "../entities/role-user.entity";
import { Repository } from "typeorm";
import { AssignRoleDto, CreateRoleDto, UpdateRoleDto } from "../dto/role.dto";

@Injectable()
export class RoleService {
    constructor(
        @Inject('ROLE_REPOSITORY')
        private roleRepository: Repository<Role>,
        @Inject('ROLE_USER_REPOSITORY')
        private roleUserRepository: Repository<RoleUser>
    ) { }

    async findAll() {
        return this.roleRepository.find();
    }

    async findOne(id: number) {
        return this.roleRepository.findOne(({
            where: { id_role: id }
        }));
    }

    async create(createRoleDto: CreateRoleDto) {
        const role = this.roleRepository.create(createRoleDto);
        return this.roleRepository.save(role);
    }

    async update(id: number, updateRoleDto: UpdateRoleDto) {
        await this.roleRepository.update(id, updateRoleDto);
        return this.roleRepository.findOne({ where: { id_role: id } });
    }

    async delete(id: number) {
        await this.roleRepository.delete(id);
        return { message: 'Role deleted successfully' };
    }

    //role_user
    async assignRole(assignRoleDto: AssignRoleDto) {
        const roleUser = this.roleUserRepository.create({
            user: { id_user: assignRoleDto.id_user },
            role: { id_role: assignRoleDto.roleIdRole }
        });
        return this.roleUserRepository.save(roleUser);
    }
    async getUsersWithRoles() {
        const roleUsers = await this.roleUserRepository.find({
            relations: ['user', 'role'],
        });
        return roleUsers.map(({ user, ...roleUser }) => ({
            ...roleUser,
            user: {
                id_user: user.id_user,
                email: user.email,
            },
        }));
    }
    async updateRole(id: number, assignRoleDto: AssignRoleDto) {
        await this.roleUserRepository.update(id, {
            user: { id_user: assignRoleDto.id_user },
            role: { id_role: assignRoleDto.roleIdRole },
        });
        const roleUser = await this.roleUserRepository.findOne({
            where: { id_roleuser: id },
            relations: ['user', 'role'],
        });
        if(!roleUser) return null
        return {
            id_roleuser: roleUser.id_roleuser,
            user: { id_user: roleUser.user.id_user, email: roleUser.user.email },
            role: { id_role: roleUser.role.id_role, name: roleUser.role.name },
        };
    }

    async removeRole(id: number) {
        await this.roleUserRepository.delete(id);
        return { message: 'Role removed successfully' };
    }

}