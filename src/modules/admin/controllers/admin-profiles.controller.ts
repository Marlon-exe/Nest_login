import { Controller, Get, Post, Put, Delete, Param, Body, Res, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { JwtGuard } from '../../../common/guards/jwt.guard';
import { RolesGuard } from '../../../common/guards/role.guard';
import { Roles } from '../../../common/decorators/roles.decorator';
import { ProfileService } from '../../profiles/service/profile.service';
import { CreateProfileDto, UpdateProfileDto } from '../../profiles/dto/profile.dto';
import { Utils } from '../../../common/utils/utils';

@ApiTags('Admin - Profiles')
@ApiBearerAuth()
@UseGuards(JwtGuard, RolesGuard)
@Roles('admin')
@Controller('admin/profiles')
export class AdminProfilesController {
    constructor(private readonly profileService: ProfileService) { }

    @ApiOperation({ summary: 'Get all profiles' })
    @Get()
    async findAll(@Res() res: any) {
        try {
            const data = await this.profileService.findAll();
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

    @ApiOperation({ summary: 'Get profile by id' })
    @Get(':id')
    async findOne(@Param('id') id: string, @Res() res: any) {
        try {
            const data = await this.profileService.findOne(+id);
            return Utils.serverResponse({
                response: res,
                code: 200, msg: 'Ok',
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

    @ApiOperation({ summary: 'Create profile' })
    @Post()
    async create(@Body() createProfileDto: CreateProfileDto, @Res() res: any) {
        try {
            const data = await this.profileService.create(createProfileDto);
            return Utils.serverResponse({
                response: res,
                code: 201,
                msg: 'Profile created',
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

    @ApiOperation({ summary: 'Update profile' })
    @Put(':id')
    async update(@Param('id') id: string, @Body() updateProfileDto: UpdateProfileDto, @Res() res: any) {
        try {
            const data = await this.profileService.update(+id, updateProfileDto);
            return Utils.serverResponse({
                response: res,
                code: 200,
                msg: 'Profile updated',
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

    @ApiOperation({ summary: 'Delete profile' })
    @Delete(':id')
    async delete(@Param('id') id: string, @Res() res: any) {
        try {
            const data = await this.profileService.delete(+id);
            return Utils.serverResponse({
                response: res,
                code: 200,
                msg: 'Profile deleted',
                value: true, data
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