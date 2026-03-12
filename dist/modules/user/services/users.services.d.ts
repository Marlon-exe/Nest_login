import { Repository } from "typeorm";
import { User } from "../entities/users.entity";
import { UpdateUserDto } from "../dto/user.dto";
export declare class UserServices {
    private useRepository;
    constructor(useRepository: Repository<User>);
    findAll(): Promise<{
        id_user: number;
        email: string;
        profile: import("../../profiles/entitie/profile.entity").Profile;
        role: import("../../role/entities/role-user.entity").RoleUser[];
    }[]>;
    findOne(id: number): Promise<{
        id_user: number;
        email: string;
        profile: import("../../profiles/entitie/profile.entity").Profile;
        role: import("../../role/entities/role-user.entity").RoleUser[];
    } | null>;
    update(id: number, updateUserDto: UpdateUserDto): Promise<import("typeorm").UpdateResult>;
    delete(id: number): Promise<import("typeorm").DeleteResult>;
}
