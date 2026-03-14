import { Repository } from "typeorm";
import { User } from "../entities/users.entity";
import { UpdateUserDto } from "../dto/user.dto";
export declare class UserServices {
    private useRepository;
    constructor(useRepository: Repository<User>);
    findAll(): Promise<{
        roles: string[];
        id_user: number;
        email: string;
        profile: import("../../profiles/entitie/profile.entity").Profile;
    }[]>;
    findOne(id: number): Promise<{
        roles: string[];
        id_user: number;
        email: string;
        profile: import("../../profiles/entitie/profile.entity").Profile;
    } | null>;
    update(id: number, updateUserDto: UpdateUserDto): Promise<{
        message: string;
    }>;
    delete(id: number): Promise<{
        message: string;
    }>;
}
