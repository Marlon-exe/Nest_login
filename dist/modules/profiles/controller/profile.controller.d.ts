import { ProfileService } from "../service/profile.service";
import { CreateProfileDto, UpdateProfileDto } from "../dto/profile.dto";
export declare class ProfileContoller {
    private readonly profilesService;
    constructor(profilesService: ProfileService);
    findAll(res: any): Promise<void>;
    findOne(id: string, res: any): Promise<void>;
    create(createProfileDto: CreateProfileDto, res: any): Promise<void>;
    update(id: string, updateProfileDto: UpdateProfileDto, res: any): Promise<void>;
    delete(id: string, res: any): Promise<void>;
}
