import { Controller, Get, Post, Put, Delete, Param, Body, Res, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { JwtGuard } from '../../../common/guards/jwt.guard';
import { RolesGuard } from '../../../common/guards/role.guard';
import { Roles } from '../../../common/decorators/roles.decorator';
import { RoleService } from '../../role/service/role.service';
import { AssignRoleDto } from '../../role/dto/role.dto';
import { Utils } from '../../../common/utils/utils';

@ApiTags('Admin - Role User')
@ApiBearerAuth()
@UseGuards(JwtGuard, RolesGuard)
@Roles('admin')
@Controller('admin/role-user')
export class AdminRoleUserController {
    constructor(private readonly roleService: RoleService) { }

    @ApiOperation({ summary: 'Get users with roles' })
    @Get()
    async getUsersWithRoles(@Res() res: any) {
        try {
            const data = await this.roleService.getUsersWithRoles();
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
                error: error.message
            });
        }
    }

    @ApiOperation({ summary: 'Assign role to user' })
    @Post()
    async assignRole(@Body() assignRoleDto: AssignRoleDto, @Res() res: any) {
        try {
            const data = await this.roleService.assignRole(assignRoleDto);
            return Utils.serverResponse({
                response: res,
                code: 201,
                msg: 'Role assigned',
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
    @Put(':id')
    async updateRole(@Param('id') id: string, @Body() assignRoleDto: AssignRoleDto, @Res() res: any) {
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
    @Delete(':id')
    async removeRole(@Param('id') id: string, @Res() res: any) {
        try {
            const data = await this.roleService.removeRole(+id);
            return Utils.serverResponse({
                response: res,
                code: 200,
                msg: 'Role removed',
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