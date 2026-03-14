import { Role } from "../entities/role.entity";
import { RoleUser } from "../entities/role-user.entity";
import { Repository } from "typeorm";
import { AssignRoleDto, CreateRoleDto, UpdateRoleDto } from "../dto/role.dto";
export declare class RoleService {
    private roleRepository;
    private roleUserRepository;
    constructor(roleRepository: Repository<Role>, roleUserRepository: Repository<RoleUser>);
    findAll(): Promise<Role[]>;
    findOne(id: number): Promise<Role | null>;
    create(createRoleDto: CreateRoleDto): Promise<Role>;
    update(id: number, updateRoleDto: UpdateRoleDto): Promise<Role | null>;
    delete(id: number): Promise<{
        message: string;
    }>;
    assignRole(assignRoleDto: AssignRoleDto): Promise<RoleUser>;
    getUsersWithRoles(): Promise<{
        user: {
            id_user: number;
            email: string;
        };
        id_roleuser: number;
        role: Role;
    }[]>;
    updateRole(id: number, assignRoleDto: AssignRoleDto): Promise<{
        id_roleuser: number;
        user: {
            id_user: number;
            email: string;
        };
        role: {
            id_role: number;
            name: string;
        };
    } | null>;
    removeRole(id: number): Promise<{
        message: string;
    }>;
}
