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
exports.ProfileService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("typeorm");
let ProfileService = class ProfileService {
    profileRepository;
    constructor(profileRepository) {
        this.profileRepository = profileRepository;
    }
    async findAll() {
        return this.profileRepository.find();
    }
    async findOne(id) {
        return this.profileRepository.findOne({
            where: { id_profile: id }
        });
    }
    async create(createProfileDto) {
        const profile = this.profileRepository.create(createProfileDto);
        return await this.profileRepository.save(profile);
    }
    async update(id, updateProfileDto) {
        await this.profileRepository.update(id, updateProfileDto);
        return this.profileRepository.findOne({ where: { id_profile: id } });
    }
    async delete(id) {
        await this.profileRepository.delete(id);
        return { message: 'Profile deleted successfully' };
    }
};
exports.ProfileService = ProfileService;
exports.ProfileService = ProfileService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('PROFILE_REPOSITORY')),
    __metadata("design:paramtypes", [typeorm_1.Repository])
], ProfileService);
//# sourceMappingURL=profile.service.js.map