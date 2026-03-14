import { Injectable, Inject } from "@nestjs/common";
import { Profile } from "../entitie/profile.entity";
import { Repository } from "typeorm";
import { CreateProfileDto, UpdateProfileDto } from "../dto/profile.dto";


@Injectable()
export class ProfileService {
    constructor(
        @Inject('PROFILE_REPOSITORY')
        private profileRepository: Repository<Profile>
    ) { }

    async findAll() {
        return  this.profileRepository.find();
    }

    async findOne(id: number) {
        return this.profileRepository.findOne({
            where: { id_profile: id }
        });
    }

    async create(createProfileDto: CreateProfileDto) {
        const profile = this.profileRepository.create(createProfileDto);
        return await this.profileRepository.save(profile);
    }

    async update(id: number, updateProfileDto: UpdateProfileDto) {
        await this.profileRepository.update(id, updateProfileDto);
        return this.profileRepository.findOne({ where: { id_profile: id } });
    }

    async delete(id: number) {
        await this.profileRepository.delete(id);
        return { message: 'Profile deleted successfully' };
    }
}