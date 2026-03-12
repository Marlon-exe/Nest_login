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
    update(id: number, updateRoleDto: UpdateRoleDto): Promise<import("typeorm").UpdateResult>;
    delete(id: number): Promise<import("typeorm").DeleteResult>;
    assignRole(assignRoleDto: AssignRoleDto): Promise<RoleUser>;
    getUsersWithRoles(): Promise<RoleUser[]>;
    updateRole(id: number, assignRoleDto: AssignRoleDto): Promise<import("typeorm").UpdateResult>;
    removeRole(id: number): Promise<import("typeorm").DeleteResult>;
}
