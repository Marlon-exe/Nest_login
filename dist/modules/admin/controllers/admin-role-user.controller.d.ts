import { RoleService } from '../../role/service/role.service';
import { AssignRoleDto } from '../../role/dto/role.dto';
export declare class AdminRoleUserController {
    private readonly roleService;
    constructor(roleService: RoleService);
    getUsersWithRoles(res: any): Promise<void>;
    assignRole(assignRoleDto: AssignRoleDto, res: any): Promise<void>;
    updateRole(id: string, assignRoleDto: AssignRoleDto, res: any): Promise<void>;
    removeRole(id: string, res: any): Promise<void>;
}
