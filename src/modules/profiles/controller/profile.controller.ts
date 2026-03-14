import { Controller, Put, Get, Body, Res, Req, UseGuards } from "@nestjs/common";
import { ProfileService } from "../service/profile.service";
import { UpdateProfileDto } from "../dto/profile.dto";
import { Utils } from "../../../common/utils/utils";
import { ApiBearerAuth, ApiOperation, ApiTags } from "@nestjs/swagger";
import { JwtGuard } from "../../../common/guards/jwt.guard";

@ApiTags('Profiles')
@ApiBearerAuth()
@UseGuards(JwtGuard)
@Controller('profiles')
export class ProfileContoller {
  constructor(private readonly profilesService: ProfileService) { }

  @ApiOperation({ summary: 'Get my profile' })
  @Get('me')
  async getMyProfile(@Req() req: any, @Res() res: any) {
    try {
      const data = await this.profilesService.findOne(req.user.id_profile);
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

  @ApiOperation({ summary: 'Update my profile' })
  @Put('me')
  async updateMyProfile(@Req() req: any, @Body() updateProfileDto: UpdateProfileDto, @Res() res: any) {
    try {
      const data = await this.profilesService.update(req.user.id_profile, updateProfileDto);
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
}