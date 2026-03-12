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

    findAll() {
        return this.roleRepository.find();
    }

    findOne(id: number) {
        return this.roleRepository.findOne(({
            where: { id_role: id }
        }));
    }

    create(createRoleDto: CreateRoleDto) {
        const role = this.roleRepository.create(createRoleDto);
        return this.roleRepository.save(role);
    }

    update(id: number, updateRoleDto: UpdateRoleDto) {
        return this.roleRepository.update(id, updateRoleDto);
    }

    delete(id: number) {
        return this.roleRepository.delete(id);
    }

    //role_user
    assignRole(assignRoleDto: AssignRoleDto) {
        const roleUser = this.roleUserRepository.create({
            user: { id_user: assignRoleDto.id_user },
            role: { id_role: assignRoleDto.roleIdRole }
        });
        return this.roleUserRepository.save(roleUser);
    }
    getUsersWithRoles() {
        return this.roleUserRepository.find({
            relations: ['user', 'role'],
        });
    }
    updateRole(id: number, assignRoleDto: AssignRoleDto) {
        return this.roleUserRepository.update(id, {
            user: { id_user: assignRoleDto.id_user },
            role: { id_role: assignRoleDto.roleIdRole }
        });
    }

    removeRole(id: number) {
        return this.roleUserRepository.delete(id);
    }

}