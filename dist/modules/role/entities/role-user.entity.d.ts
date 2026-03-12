import { Role } from "./role.entity";
import { User } from "../../user/entities/users.entity";
export declare class RoleUser {
    id_roleuser: number;
    user: User;
    role: Role;
}
