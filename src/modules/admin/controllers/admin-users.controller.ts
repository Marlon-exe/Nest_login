import { Controller, Get, Delete, Param, Res, UseGuards, Put, Body } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { JwtGuard } from '../../../common/guards/jwt.guard';
import { RolesGuard } from '../../../common/guards/role.guard';
import { Roles } from '../../../common/decorators/roles.decorator';
import { UserServices } from '../../user/services/users.services';
import { Utils } from '../../../common/utils/utils';
import { UpdateUserDto } from '../../../modules/user/dto/user.dto';

@ApiTags('Admin - Users')
@ApiBearerAuth()
@UseGuards(JwtGuard, RolesGuard)
@Roles('admin')
@Controller('admin/users')
export class AdminUsersController {
    constructor(private readonly userService: UserServices) { }

    @ApiOperation({ summary: 'Get all users' })
    @Get()
    async findAll(@Res() res: any) {
        try {
            const data = await this.userService.findAll();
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

    @ApiOperation({ summary: 'Get user by id' })
    @Get(':id')
    async findOne(@Param('id') id: string, @Res() res: any) {
        try {
            const data = await this.userService.findOne(+id);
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
    @ApiOperation({ summary: 'Update user' })
    @Put(':id')
    async update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto, @Res() res: any) {
        try {
            const data = await this.userService.update(+id, updateUserDto);
            return Utils.serverResponse({
                response: res,
                code: 200,
                msg: 'User updated',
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

    @ApiOperation({ summary: 'Delete user' })
    @Delete(':id')
    async delete(@Param('id') id: string, @Res() res: any) {
        try {
            const data = await this.userService.delete(+id);
            return Utils.serverResponse({
                response: res,
                code: 200,
                msg: 'User deleted',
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