import { UserServices } from '../../user/services/users.services';
import { UpdateUserDto } from '../../../modules/user/dto/user.dto';
export declare class AdminUsersController {
    private readonly userService;
    constructor(userService: UserServices);
    findAll(res: any): Promise<void>;
    findOne(id: string, res: any): Promise<void>;
    update(id: string, updateUserDto: UpdateUserDto, res: any): Promise<void>;
    delete(id: string, res: any): Promise<void>;
}
