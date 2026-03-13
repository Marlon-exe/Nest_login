import { Controller, Post, Body, Res } from "@nestjs/common";
import { AuthService } from "../service/auth.service";
import { RegisterDto } from "../dto/register.dto";
import { LoginDto } from "../dto/login.dto";
import { Utils } from "../../../common/utils/utils";
import { ApiOperation, ApiTags } from "@nestjs/swagger";


@ApiTags('Auth')
@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) { }


    @ApiOperation({ summary: 'Register a new user' })
    @Post('register')
    async register(@Body() registerDto: RegisterDto, @Res({ passthrough: true }) res: any) {
        try {
            const data = await this.authService.register(registerDto);
            return Utils.serverResponse({
                response: res,
                code: 201,
                msg: 'User created successfully',
                value: true,

            });
        } catch (error) {
            return Utils.serverResponse({
                response: res,
                code: error.status || 500,
                msg: error.message || 'Internal server error',
                value: false,
                error: error.message,
            })
        }
    }


    @ApiOperation({ summary: 'Login' })
    @Post('login')
    async login(@Body() loginDto: LoginDto, @Res({ passthrough: true }) res: any) {
        try {
            const data = await this.authService.login(loginDto);
            return Utils.serverResponse({
                response: res,
                code: 200,
                msg: 'Login successful',
                value: true,
                data,

            });

        } catch (error) {
            return Utils.serverResponse({
                response: res,
                code: error.status || 500,
                msg: error.message || 'Internal server error',
                value: false,
                error: error.message,
            });
        }
    }
}
