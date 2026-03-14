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
exports.AdminRolesController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const jwt_guard_1 = require("../../../common/guards/jwt.guard");
const role_guard_1 = require("../../../common/guards/role.guard");
const roles_decorator_1 = require("../../../common/decorators/roles.decorator");
const role_service_1 = require("../../role/service/role.service");
const role_dto_1 = require("../../role/dto/role.dto");
const utils_1 = require("../../../common/utils/utils");
let AdminRolesController = class AdminRolesController {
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
                error: error.message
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
                error: error.message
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
                error: error.message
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
                error: error.message
            });
        }
    }
    async delete(id, res) {
        try {
            const data = await this.roleService.delete(+id);
            return utils_1.Utils.serverResponse({
                response: res,
                code: 200,
                msg: 'Role deleted',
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
exports.AdminRolesController = AdminRolesController;
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Get all roles' }),
    (0, common_1.Get)(),
    __param(0, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AdminRolesController.prototype, "findAll", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Get role by id' }),
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], AdminRolesController.prototype, "findOne", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Create role' }),
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [role_dto_1.CreateRoleDto, Object]),
    __metadata("design:returntype", Promise)
], AdminRolesController.prototype, "create", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Update role' }),
    (0, common_1.Put)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, role_dto_1.UpdateRoleDto, Object]),
    __metadata("design:returntype", Promise)
], AdminRolesController.prototype, "update", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Delete role' }),
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], AdminRolesController.prototype, "delete", null);
exports.AdminRolesController = AdminRolesController = __decorate([
    (0, swagger_1.ApiTags)('Admin - Roles'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_guard_1.JwtGuard, role_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('admin'),
    (0, common_1.Controller)('admin/roles'),
    __metadata("design:paramtypes", [role_service_1.RoleService])
], AdminRolesController);
//# sourceMappingURL=admin-roles.controller.js.map