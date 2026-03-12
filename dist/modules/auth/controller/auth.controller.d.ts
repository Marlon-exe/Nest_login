import { AuthService } from "../service/auth.service";
import { RegisterDto } from "../dto/register.dto";
import { LoginDto } from "../dto/login.dto";
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    register(registerDto: RegisterDto, res: any): Promise<void>;
    login(loginDto: LoginDto, res: any): Promise<void>;
}
