import { Body, Controller, Delete, Get, Param, Post, Put, Res, UseGuards } from "@nestjs/common";
import { RoleService } from "../service/role.service";
import { Utils } from "../../../common/utils/utils";
import { CreateRoleDto, UpdateRoleDto, AssignRoleDto } from "../dto/role.dto";
import { JwtGuard } from "../../../common/guards/jwt.guard";
import { RolesGuard } from "../../../common/guards/role.guard";
import { Roles } from "../../../common/decorators/roles.decorator";
import { ApiBearerAuth, ApiOperation, ApiTags } from "@nestjs/swagger";


@ApiTags('Role')
@ApiBearerAuth()
@UseGuards(JwtGuard, RolesGuard)
@Roles('admin')
@Controller('role')
export class RoleController {
    constructor(private readonly roleService: RoleService) { }

    @ApiOperation({ summary: 'Get all roles' })
    @Get()
    async findAll(@Res({ passthrough: true }) res: any) {
        try {
            const data = await this.roleService.findAll();
            return Utils.serverResponse({
                response: res,
                code: 200,
                msg: 'Ok',
                value: true,
                data
            });
        } catch (error) {
            return Utils.serverResponse({
                response: res,
                code: 500,
                msg: error.message,
                value: false,
                error
            });
        }
    }


    @ApiOperation({ summary: 'Get role by id' })
    @Get(':id')
    async findOne(@Param('id') id: string, @Res({ passthrough: true }) res: any) {
        try {
            const data = await this.roleService.findOne(+id);
            return Utils.serverResponse({
                response: res,
                code: 200,
                msg: 'Ok',
                value: true,
                data
            });
        } catch (error) {
            return Utils.serverResponse({
                response: res,
                code: 500,
                msg: error.message,
                value: false,
                error
            });
        }
    }


    @ApiOperation({ summary: 'Create role' })
    @Post()
    async create(@Body() createRoleDto: CreateRoleDto, @Res({ passthrough: true }) res: any) {
        try {
            const data = await this.roleService.create(createRoleDto);
            return Utils.serverResponse({
                response: res,
                code: 201,
                msg: 'Role created',
                value: true,
                data
            });
        } catch (error) {
            return Utils.serverResponse({
                response: res,
                code: 500,
                msg: error.message,
                value: false,
                error
            });
        }
    }

    @ApiOperation({ summary: 'Update role' })
    @Put(':id')
    async update(@Param('id') id: string, @Body() updateRoleDto: UpdateRoleDto, @Res({ passthrough: true }) res: any) {
        try {
            const data = await this.roleService.update(+id, updateRoleDto);
            return Utils.serverResponse({
                response: res,
                code: 200,
                msg: 'Role updated',
                value: true,
                data
            });
        } catch (error) {
            return Utils.serverResponse({
                response: res,
                code: 500,
                msg: error.message,
                value: false,
                error
            });
        }
    }

    @ApiOperation({ summary: 'Delete role' })
    @Delete(':id')
    async delete(@Param('id') id: string, @Res({ passthrough: true }) res: any) {
        try {
            const data = await this.roleService.delete(+id);
            return Utils.serverResponse({
                response: res,
                code: 200,
                msg: 'Role updated',
                value: true,
                data
            });
        } catch (error) {
            return Utils.serverResponse({
                response: res,
                code: 500,
                msg: error.message,
                value: false,
                error
            });
        }
    }

    // role_user
    @ApiOperation({ summary: 'Assign role to user' })
    @Post('assign')
    async assignRole(@Body() assignRoleDto: AssignRoleDto, @Res({ passthrough: true }) res: any) {
        try {
            const data = await this.roleService.assignRole(assignRoleDto);
            return Utils.serverResponse({
                response: res,
                code: 201, msg:
                    'Role assigned',
                value: true,
                data
            });
        } catch (error) {
            return Utils.serverResponse({
                response: res,
                code: 500, msg:
                    error.message,
                value: false,
                error: error.message
            });
        }
    }


    @ApiOperation({ summary: 'Get users with roles' })
    @Get('users/roles')
    async getUsersWithRoles(@Res({ passthrough: true }) res: any) {
        try {
            const data = await this.roleService.getUsersWithRoles();
            return Utils.serverResponse({
                response: res, code: 200,
                msg: 'Ok',
                value: true,
                data
            });
        } catch (error) {
            return Utils.serverResponse({
                response: res,
                code: 500,
                msg: error.message,
                value: false,
                error: error.message
            });
        }
    }


    @ApiOperation({ summary: 'Update user role' })
    @Put('assign/:id')
    async updateRole(@Param('id') id: string, @Body() assignRoleDto: AssignRoleDto, @Res({ passthrough: true }) res: any) {
        try {
            const data = await this.roleService.updateRole(+id, assignRoleDto);
            return Utils.serverResponse({
                response: res,
                code: 200,
                msg: 'Role updated',
                value: true,
                data
            });
        } catch (error) {
            return Utils.serverResponse({
                response: res,
                code: 500,
                msg: error.message,
                value: false,
                error: error.message
            });
        }
    }

    @ApiOperation({ summary: 'Remove user role' })
    @Delete('assign/:id')
    async removeRole(@Param('id') id: string, @Res({ passthrough: true }) res: any) {
        try {
            const data = await this.roleService.removeRole(+id);
            return Utils.serverResponse({
                response: res,
                code: 200, msg:
                    'Role removed',
                value: true,
                data
            });
        } catch (error) {
            return Utils.serverResponse({
                response: res,
                code: 500,
                msg: error.message,
                value: false,
                error: error.message
            });
        }
    }
}
