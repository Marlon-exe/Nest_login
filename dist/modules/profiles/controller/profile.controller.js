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
exports.ProfileContoller = void 0;
const common_1 = require("@nestjs/common");
const profile_service_1 = require("../service/profile.service");
const profile_dto_1 = require("../dto/profile.dto");
const utils_1 = require("../../../common/utils/utils");
const swagger_1 = require("@nestjs/swagger");
let ProfileContoller = class ProfileContoller {
    profilesService;
    constructor(profilesService) {
        this.profilesService = profilesService;
    }
    async findAll(res) {
        try {
            const data = await this.profilesService.findAll();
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
            const data = await this.profilesService.findOne(+id);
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
    ;
    async create(createProfileDto, res) {
        try {
            const data = await this.profilesService.create(createProfileDto);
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
                error
            });
        }
    }
    ;
    async update(id, updateProfileDto, res) {
        try {
            const data = await this.profilesService.update(+id, updateProfileDto);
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
                error
            });
        }
    }
    ;
    async delete(id, res) {
        try {
            const data = await this.profilesService.delete(+id);
            return utils_1.Utils.serverResponse({
                response: res,
                code: 200,
                msg: 'Profile deleted',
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
};
exports.ProfileContoller = ProfileContoller;
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Get all profiles' }),
    (0, common_1.Get)(),
    __param(0, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ProfileContoller.prototype, "findAll", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Get profile by id' }),
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], ProfileContoller.prototype, "findOne", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Create profile' }),
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [profile_dto_1.CreateProfileDto, Object]),
    __metadata("design:returntype", Promise)
], ProfileContoller.prototype, "create", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Update profile' }),
    (0, common_1.Put)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, profile_dto_1.UpdateProfileDto, Object]),
    __metadata("design:returntype", Promise)
], ProfileContoller.prototype, "update", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Delete profile' }),
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], ProfileContoller.prototype, "delete", null);
exports.ProfileContoller = ProfileContoller = __decorate([
    (0, swagger_1.ApiTags)('Profiles'),
    (0, common_1.Controller)('profiles'),
    __metadata("design:paramtypes", [profile_service_1.ProfileService])
], ProfileContoller);
//# sourceMappingURL=profile.controller.js.map