import { Controller, Get, Post, Put, Delete, Param, Body, Res, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { JwtGuard } from '../../../common/guards/jwt.guard';
import { RolesGuard } from '../../../common/guards/role.guard';
import { Roles } from '../../../common/decorators/roles.decorator';
import { RoleService } from '../../role/service/role.service';
import { CreateRoleDto, UpdateRoleDto } from '../../role/dto/role.dto';
import { Utils } from '../../../common/utils/utils';

@ApiTags('Admin - Roles')
@ApiBearerAuth()
@UseGuards(JwtGuard, RolesGuard)
@Roles('admin')
@Controller('admin/roles')
export class AdminRolesController {
    constructor(private readonly roleService: RoleService) { }

    @ApiOperation({ summary: 'Get all roles' })
    @Get()
    async findAll(@Res() res: any) {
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
                error: error.message
            });
        }
    }

    @ApiOperation({ summary: 'Get role by id' })
    @Get(':id')
    async findOne(@Param('id') id: string, @Res() res: any) {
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
                error: error.message
            });
        }
    }

    @ApiOperation({ summary: 'Create role' })
    @Post()
    async create(@Body() createRoleDto: CreateRoleDto, @Res() res: any) {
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
                error: error.message
            });
        }
    }

    @ApiOperation({ summary: 'Update role' })
    @Put(':id')
    async update(@Param('id') id: string, @Body() updateRoleDto: UpdateRoleDto, @Res() res: any) {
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
                error: error.message
            });
        }
    }

    @ApiOperation({ summary: 'Delete role' })
    @Delete(':id')
    async delete(@Param('id') id: string, @Res() res: any) {
        try {
            const data = await this.roleService.delete(+id);
            return Utils.serverResponse({
                response: res,
                code: 200,
                msg: 'Role deleted',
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