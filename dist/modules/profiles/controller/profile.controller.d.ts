import { ProfileService } from "../service/profile.service";
import { UpdateProfileDto } from "../dto/profile.dto";
export declare class ProfileContoller {
    private readonly profilesService;
    constructor(profilesService: ProfileService);
    getMyProfile(req: any, res: any): Promise<void>;
    updateMyProfile(req: any, updateProfileDto: UpdateProfileDto, res: any): Promise<void>;
}
