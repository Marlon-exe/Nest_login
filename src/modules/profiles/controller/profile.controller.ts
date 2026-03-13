import { Controller, Get, Post, Put, Delete, Param, Body, Res } from "@nestjs/common";
import { ProfileService } from "../service/profile.service";
import { CreateProfileDto, UpdateProfileDto } from "../dto/profile.dto";
import { Utils } from "../../../common/utils/utils";
import { ApiOperation, ApiTags } from "@nestjs/swagger";


@ApiTags('Profiles')
@Controller('profiles')
export class ProfileContoller {
    constructor(private readonly profilesService: ProfileService) { }


    @ApiOperation({ summary: 'Get all profiles' })
    @Get()
    async findAll(@Res({ passthrough: true }) res: any) {
        try {
            const data = await this.profilesService.findAll();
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


    @ApiOperation({ summary: 'Get profile by id' })
    @Get(':id')
    async findOne(@Param('id') id: string, @Res({ passthrough: true }) res: any) {
        try {
            const data = await this.profilesService.findOne(+id);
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
    };


    @ApiOperation({ summary: 'Create profile' })
    @Post()
    async create(@Body() createProfileDto: CreateProfileDto, @Res({ passthrough: true }) res: any) {
        try {
            const data = await this.profilesService.create(createProfileDto);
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
                error
            });
        }
    };

    @ApiOperation({ summary: 'Update profile' })
    @Put(':id')
    async update(@Param('id') id: string, @Body() updateProfileDto: UpdateProfileDto, @Res({ passthrough: true }) res: any) {
        try {
            const data = await this.profilesService.update(+id, updateProfileDto);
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
                error
            });
        }
    };


    @ApiOperation({ summary: 'Delete profile' })
    @Delete(':id')
    async delete(@Param('id') id: string, @Res({ passthrough: true }) res: any) {
        try {
            const data = await this.profilesService.delete(+id);
            return Utils.serverResponse({
                response: res,
                code: 200,
                msg: 'Profile deleted',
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
}