import { JwtService } from "@nestjs/jwt";
import { Repository } from "typeorm";
import { User } from "../../user/entities/users.entity";
import { Profile } from "../../profiles/entitie/profile.entity";
import { RegisterDto } from "../dto/register.dto";
import { LoginDto } from "../dto/login.dto";
export declare class AuthService {
    private userRepository;
    private profileRepository;
    private jwtService;
    constructor(userRepository: Repository<User>, profileRepository: Repository<Profile>, jwtService: JwtService);
    register(registerDto: RegisterDto): Promise<{
        message: string;
    }>;
    login(loginDto: LoginDto): Promise<{
        token: string;
    }>;
}
