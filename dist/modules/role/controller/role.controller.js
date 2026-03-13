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
exports.RoleController = void 0;
const common_1 = require("@nestjs/common");
const role_service_1 = require("../service/role.service");
const utils_1 = require("../../../common/utils/utils");
const role_dto_1 = require("../dto/role.dto");
const jwt_guard_1 = require("../../../common/guards/jwt.guard");
const role_guard_1 = require("../../../common/guards/role.guard");
const roles_decorator_1 = require("../../../common/decorators/roles.decorator");
const swagger_1 = require("@nestjs/swagger");
let RoleController = class RoleController {
    roleService;
    constructor(roleService) {
        this.roleService = roleService;
    }
    async findAll(res) {
        try {
            const data = await this.roleService.findAll();
            return utils_1.Utils.serverResponse({
                response: res,
                code: 200,
                msg: 'Ok',
                value: true,
                data
            });
        }
        catch (error) {
            return utils_1.Utils.serverResponse({
                response: res,
                code: 500,
                msg: error.message,
                value: false,
                error
            });
        }
    }
    async findOne(id, res) {
        try {
            const data = await this.roleService.findOne(+id);
            return utils_1.Utils.serverResponse({
                response: res,
                code: 200,
                msg: 'Ok',
                value: true,
                data
            });
        }
        catch (error) {
            return utils_1.Utils.serverResponse({
                response: res,
                code: 500,
                msg: error.message,
                value: false,
                error
            });
        }
    }
    async create(createRoleDto, res) {
        try {
            const data = await this.roleService.create(createRoleDto);
            return utils_1.Utils.serverResponse({
                response: res,
                code: 201,
                msg: 'Role created',
                value: true,
                data
            });
        }
        catch (error) {
            return utils_1.Utils.serverResponse({
                response: res,
                code: 500,
                msg: error.message,
                value: false,
                error
            });
        }
    }
    async update(id, updateRoleDto, res) {
        try {
            const data = await this.roleService.update(+id, updateRoleDto);
            return utils_1.Utils.serverResponse({
                response: res,
                code: 200,
                msg: 'Role updated',
                value: true,
                data
            });
        }
        catch (error) {
            return utils_1.Utils.serverResponse({
                response: res,
                code: 500,
                msg: error.message,
                value: false,
                error
            });
        }
    }
    async delete(id, res) {
        try {
            const data = await this.roleService.delete(+id);
            return utils_1.Utils.serverResponse({
                response: res,
                code: 200,
                msg: 'Role updated',
                value: true,
                data
            });
        }
        catch (error) {
            return utils_1.Utils.serverResponse({
                response: res,
                code: 500,
                msg: error.message,
                value: false,
                error
            });
        }
    }
    async assignRole(assignRoleDto, res) {
        try {
            const data = await this.roleService.assignRole(assignRoleDto);
            return utils_1.Utils.serverResponse({
                response: res,
                code: 201, msg: 'Role assigned',
                value: true,
                data
            });
        }
        catch (error) {
            return utils_1.Utils.serverResponse({
                response: res,
                code: 500, msg: error.message,
                value: false,
                error: error.message
            });
        }
    }
    async getUsersWithRoles(res) {
        try {
            const data = await this.roleService.getUsersWithRoles();
            return utils_1.Utils.serverResponse({
                response: res, code: 200,
                msg: 'Ok',
                value: true,
                data
            });
        }
        catch (error) {
            return utils_1.Utils.serverResponse({
                response: res,
                code: 500,
                msg: error.message,
                value: false,
                error: error.message
            });
        }
    }
    async updateRole(id, assignRoleDto, res) {
        try {
            const data = await this.roleService.updateRole(+id, assignRoleDto);
            return utils_1.Utils.serverResponse({
                response: res,
                code: 200,
                msg: 'Role updated',
                value: true,
                data
            });
        }
        catch (error) {
            return utils_1.Utils.serverResponse({
                response: res,
                code: 500,
                msg: error.message,
                value: false,
                error: error.message
            });
        }
    }
    async removeRole(id, res) {
        try {
            const data = await this.roleService.removeRole(+id);
            return utils_1.Utils.serverResponse({
                response: res,
                code: 200, msg: 'Role removed',
                value: true,
                data
            });
        }
        catch (error) {
            return utils_1.Utils.serverResponse({
                response: res,
                code: 500,
                msg: error.message,
                value: false,
                error: error.message
            });
        }
    }
};
exports.RoleController = RoleController;
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Get all roles' }),
    (0, common_1.Get)(),
    __param(0, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], RoleController.prototype, "findAll", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Get role by id' }),
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], RoleController.prototype, "findOne", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Create role' }),
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [role_dto_1.CreateRoleDto, Object]),
    __metadata("design:returntype", Promise)
], RoleController.prototype, "create", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Update role' }),
    (0, common_1.Put)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, role_dto_1.UpdateRoleDto, Object]),
    __metadata("design:returntype", Promise)
], RoleController.prototype, "update", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Delete role' }),
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], RoleController.prototype, "delete", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Assign role to user' }),
    (0, common_1.Post)('assign'),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [role_dto_1.AssignRoleDto, Object]),
    __metadata("design:returntype", Promise)
], RoleController.prototype, "assignRole", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Get users with roles' }),
    (0, common_1.Get)('users/roles'),
    __param(0, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], RoleController.prototype, "getUsersWithRoles", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Update user role' }),
    (0, common_1.Put)('assign/:id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, role_dto_1.AssignRoleDto, Object]),
    __metadata("design:returntype", Promise)
], RoleController.prototype, "updateRole", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Remove user role' }),
    (0, common_1.Delete)('assign/:id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], RoleController.prototype, "removeRole", null);
exports.RoleController = RoleController = __decorate([
    (0, swagger_1.ApiTags)('Role'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_guard_1.JwtGuard, role_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('admin'),
    (0, common_1.Controller)('role'),
    __metadata("design:paramtypes", [role_service_1.RoleService])
], RoleController);
//# sourceMappingURL=role.controller.js.map