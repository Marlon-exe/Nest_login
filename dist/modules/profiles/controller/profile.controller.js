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
const jwt_guard_1 = require("../../../common/guards/jwt.guard");
let ProfileContoller = class ProfileContoller {
    profilesService;
    constructor(profilesService) {
        this.profilesService = profilesService;
    }
    async getMyProfile(req, res) {
        try {
            const data = await this.profilesService.findOne(req.user.id_profile);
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
    async updateMyProfile(req, updateProfileDto, res) {
        try {
            const data = await this.profilesService.update(req.user.id_profile, updateProfileDto);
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
};
exports.ProfileContoller = ProfileContoller;
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Get my profile' }),
    (0, common_1.Get)('me'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], ProfileContoller.prototype, "getMyProfile", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Update my profile' }),
    (0, common_1.Put)('me'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, profile_dto_1.UpdateProfileDto, Object]),
    __metadata("design:returntype", Promise)
], ProfileContoller.prototype, "updateMyProfile", null);
exports.ProfileContoller = ProfileContoller = __decorate([
    (0, swagger_1.ApiTags)('Profiles'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_guard_1.JwtGuard),
    (0, common_1.Controller)('profiles'),
    __metadata("design:paramtypes", [profile_service_1.ProfileService])
], ProfileContoller);
//# sourceMappingURL=profile.controller.js.map