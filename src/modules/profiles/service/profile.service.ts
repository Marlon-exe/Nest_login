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

    findAll() {
        return this.profileRepository.find();
    }

    findOne(id: number) {
        return this.profileRepository.find({
            where: { id_profile: id }
        });
    }

    create(createProfileDto: CreateProfileDto) {
        const profile = this.profileRepository.create(createProfileDto);
        return this.profileRepository.save(profile);
    }

    update(id: number, updateProfileDto: UpdateProfileDto) {
        return this.profileRepository.update(id, updateProfileDto);
    }

    delete(id: number) {
        return this.profileRepository.delete(id);
    }
}