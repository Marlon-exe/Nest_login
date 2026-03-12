import { RoleService } from "../service/role.service";
import { CreateRoleDto, UpdateRoleDto, AssignRoleDto } from "../dto/role.dto";
export declare class RoleController {
    private readonly roleService;
    constructor(roleService: RoleService);
    findAll(res: any): Promise<void>;
    findOne(id: string, res: any): Promise<void>;
    create(createRoleDto: CreateRoleDto, res: any): Promise<void>;
    update(id: string, updateRoleDto: UpdateRoleDto, res: any): Promise<void>;
    delete(id: string, res: any): Promise<void>;
    assignRole(assignRoleDto: AssignRoleDto, res: any): Promise<void>;
    getUsersWithRoles(res: any): Promise<void>;
    updateRole(id: string, assignRoleDto: AssignRoleDto, res: any): Promise<void>;
    removeRole(id: string, res: any): Promise<void>;
}
