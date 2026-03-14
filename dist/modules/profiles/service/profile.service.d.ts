import { Profile } from "../entitie/profile.entity";
import { Repository } from "typeorm";
import { CreateProfileDto, UpdateProfileDto } from "../dto/profile.dto";
export declare class ProfileService {
    private profileRepository;
    constructor(profileRepository: Repository<Profile>);
    findAll(): Promise<Profile[]>;
    findOne(id: number): Promise<Profile | null>;
    create(createProfileDto: CreateProfileDto): Promise<Profile>;
    update(id: number, updateProfileDto: UpdateProfileDto): Promise<Profile | null>;
    delete(id: number): Promise<{
        message: string;
    }>;
}
