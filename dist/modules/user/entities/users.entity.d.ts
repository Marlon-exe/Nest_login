import { Profile } from '../../profiles/entitie/profile.entity';
import { RoleUser } from "../../role/entities/role-user.entity";
export declare class User {
    id_user: number;
    email: string;
    password: string;
    profile: Profile;
    role: RoleUser[];
}
