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
exports.AdminProfilesController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const jwt_guard_1 = require("../../../common/guards/jwt.guard");
const role_guard_1 = require("../../../common/guards/role.guard");
const roles_decorator_1 = require("../../../common/decorators/roles.decorator");
const profile_service_1 = require("../../profiles/service/profile.service");
const profile_dto_1 = require("../../profiles/dto/profile.dto");
const utils_1 = require("../../../common/utils/utils");
let AdminProfilesController = class AdminProfilesController {
    profileService;
    constructor(profileService) {
        this.profileService = profileService;
    }
    async findAll(res) {
        try {
            const data = await this.profileService.findAll();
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
            const data = await this.profileService.findOne(+id);
            return utils_1.Utils.serverResponse({
                response: res,
                code: 200, msg: 'Ok',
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
    async create(createProfileDto, res) {
        try {
            const data = await this.profileService.create(createProfileDto);
            return utils_1.Utils.serverResponse({
                response: res,
                code: 201,
                msg: 'Profile created',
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
    async update(id, updateProfileDto, res) {
        try {
            const data = await this.profileService.update(+id, updateProfileDto);
            return utils_1.Utils.serverResponse({
                response: res,
                code: 200,
                msg: 'Profile updated',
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
            const data = await this.profileService.delete(+id);
            return utils_1.Utils.serverResponse({
                response: res,
                code: 200,
                msg: 'Profile deleted',
                value: true, data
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
exports.AdminProfilesController = AdminProfilesController;
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Get all profiles' }),
    (0, common_1.Get)(),
    __param(0, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AdminProfilesController.prototype, "findAll", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Get profile by id' }),
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], AdminProfilesController.prototype, "findOne", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Create profile' }),
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [profile_dto_1.CreateProfileDto, Object]),
    __metadata("design:returntype", Promise)
], AdminProfilesController.prototype, "create", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Update profile' }),
    (0, common_1.Put)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, profile_dto_1.UpdateProfileDto, Object]),
    __metadata("design:returntype", Promise)
], AdminProfilesController.prototype, "update", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Delete profile' }),
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], AdminProfilesController.prototype, "delete", null);
exports.AdminProfilesController = AdminProfilesController = __decorate([
    (0, swagger_1.ApiTags)('Admin - Profiles'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_guard_1.JwtGuard, role_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('admin'),
    (0, common_1.Controller)('admin/profiles'),
    __metadata("design:paramtypes", [profile_service_1.ProfileService])
], AdminProfilesController);
//# sourceMappingURL=admin-profiles.controller.js.map