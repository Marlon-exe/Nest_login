import { UserServices } from "../services/users.services";
import { UpdateUserDto } from "../dto/user.dto";
export declare class UserController {
    private readonly userService;
    constructor(userService: UserServices);
    getMe(res: any, req: any): Promise<void>;
    update(req: any, updateUserDto: UpdateUserDto, res: any): Promise<void>;
    delete(req: any, res: any): Promise<void>;
}
