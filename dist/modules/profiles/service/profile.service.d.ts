import { Profile } from "../entitie/profile.entity";
import { Repository } from "typeorm";
import { CreateProfileDto, UpdateProfileDto } from "../dto/profile.dto";
export declare class ProfileService {
    private profileRepository;
    constructor(profileRepository: Repository<Profile>);
    findAll(): Promise<Profile[]>;
    findOne(id: number): Promise<Profile[]>;
    create(createProfileDto: CreateProfileDto): Promise<Profile>;
    update(id: number, updateProfileDto: UpdateProfileDto): Promise<import("typeorm").UpdateResult>;
    delete(id: number): Promise<import("typeorm").DeleteResult>;
}
