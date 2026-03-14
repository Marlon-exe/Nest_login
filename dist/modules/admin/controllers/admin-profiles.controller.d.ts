import { ProfileService } from '../../profiles/service/profile.service';
import { CreateProfileDto, UpdateProfileDto } from '../../profiles/dto/profile.dto';
export declare class AdminProfilesController {
    private readonly profileService;
    constructor(profileService: ProfileService);
    findAll(res: any): Promise<void>;
    findOne(id: string, res: any): Promise<void>;
    create(createProfileDto: CreateProfileDto, res: any): Promise<void>;
    update(id: string, updateProfileDto: UpdateProfileDto, res: any): Promise<void>;
    delete(id: string, res: any): Promise<void>;
}
