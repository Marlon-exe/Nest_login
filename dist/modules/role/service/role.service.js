"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RoleService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("typeorm");
let RoleService = class RoleService {
    roleRepository;
    roleUserRepository;
    constructor(roleRepository, roleUserRepository) {
        this.roleRepository = roleRepository;
        this.roleUserRepository = roleUserRepository;
    }
    async findAll() {
        return this.roleRepository.find();
    }
    async findOne(id) {
        return this.roleRepository.findOne(({
            where: { id_role: id }
        }));
    }
    async create(createRoleDto) {
        const role = this.roleRepository.create(createRoleDto);
        return this.roleRepository.save(role);
    }
    async update(id, updateRoleDto) {
        await this.roleRepository.update(id, updateRoleDto);
        return this.roleRepository.findOne({ where: { id_role: id } });
    }
    async delete(id) {
        await this.roleRepository.delete(id);
        return { message: 'Role deleted successfully' };
    }
    async assignRole(assignRoleDto) {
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
    async updateRole(id, assignRoleDto) {
        await this.roleUserRepository.update(id, {
            user: { id_user: assignRoleDto.id_user },
            role: { id_role: assignRoleDto.roleIdRole },
        });
        const roleUser = await this.roleUserRepository.findOne({
            where: { id_roleuser: id },
            relations: ['user', 'role'],
        });
        if (!roleUser)
            return null;
        return {
            id_roleuser: roleUser.id_roleuser,
            user: { id_user: roleUser.user.id_user, email: roleUser.user.email },
            role: { id_role: roleUser.role.id_role, name: roleUser.role.name },
        };
    }
    async removeRole(id) {
        await this.roleUserRepository.delete(id);
        return { message: 'Role removed successfully' };
    }
};
exports.RoleService = RoleService;
exports.RoleService = RoleService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('ROLE_REPOSITORY')),
    __param(1, (0, common_1.Inject)('ROLE_USER_REPOSITORY')),
    __metadata("design:paramtypes", [typeorm_1.Repository,
        typeorm_1.Repository])
], RoleService);
//# sourceMappingURL=role.service.js.map