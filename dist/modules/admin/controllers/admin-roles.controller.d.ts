import { RoleService } from '../../role/service/role.service';
import { CreateRoleDto, UpdateRoleDto } from '../../role/dto/role.dto';
export declare class AdminRolesController {
    private readonly roleService;
    constructor(roleService: RoleService);
    findAll(res: any): Promise<void>;
    findOne(id: string, res: any): Promise<void>;
    create(createRoleDto: CreateRoleDto, res: any): Promise<void>;
    update(id: string, updateRoleDto: UpdateRoleDto, res: any): Promise<void>;
    delete(id: string, res: any): Promise<void>;
}
