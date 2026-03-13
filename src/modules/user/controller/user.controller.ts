import { Body, Controller, Delete, Get, Param, Put, Req, Res, UseGuards } from "@nestjs/common";
import { UserServices } from "../services/users.services";
import { Utils } from "../../../common/utils/utils";
import { UpdateUserDto } from "../dto/user.dto";
import { JwtGuard } from "../../../common/guards/jwt.guard";
import { ApiBearerAuth, ApiOperation, ApiTags } from "@nestjs/swagger";

@ApiTags('User')
@ApiBearerAuth()
@UseGuards(JwtGuard)
@Controller('user')
export class UserController {
    constructor(private readonly userService: UserServices) { }

    /* @Get()
     async findAll(@Res({ passthrough: true }) res: any) {
         try {
             const data = await this.userService.findAll()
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
     }*/

    @ApiOperation({ summary: 'Get my info' })
    @Get()
    async getMe(@Res({ passthrough: true }) res: any, @Req() req: any) {
        try {
            const data = await this.userService.findOne(req.user.id_user);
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

    @ApiOperation({ summary: 'Update my info' })
    @Put()
    async update(@Req() req: any, @Body() updateUserDto: UpdateUserDto, @Res({ passthrough: true }) res: any) {
        try {
            const data = await this.userService.update(req.user.id_user, updateUserDto);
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

    @ApiOperation({ summary: 'Delete my account' })
    @Delete()
    async delete(@Req() req: any, @Res({ passthrough: true }) res: any) {
        try {
            const data = await this.userService.delete(req.user.id_user);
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
}