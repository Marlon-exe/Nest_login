import { Injectable, UnauthorizedException, ConflictException, Inject } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { Repository } from "typeorm";
import * as bcrypt from 'bcrypt';
import { User } from "../../user/entities/users.entity";
import { Profile } from "../../profiles/entitie/profile.entity";
import { RegisterDto } from "../dto/register.dto";
import { LoginDto } from "../dto/login.dto";

@Injectable()
export class AuthService {
    constructor(
        @Inject('USER_REPOSITORY')
        private userRepository: Repository<User>,
        @Inject('PROFILE_REPOSITORY')
        private profileRepository: Repository<Profile>,
        private jwtService: JwtService,
    ) { }

    async register(registerDto: RegisterDto) {
        const { email, password, name, last_name } = registerDto;

        const existigUser = await this.userRepository.findOne({ where: { email } });
        if (existigUser) throw new ConflictException('The email is already registered');

        const profile = this.profileRepository.create({ name, last_name });
        const saveProfile = await this.profileRepository.save(profile);

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = this.userRepository.create({
            email,
            password: hashedPassword,
            profile: saveProfile,
        });
        await this.userRepository.save(user);

        return { message: 'User created successfully' };
    }

    async login(loginDto: LoginDto) {
        const { email, password } = loginDto;

        const user = await this.userRepository.findOne({
            where: { email },
            relations: ['role', 'role.role', 'profile'],
        });
        if (!user) throw new UnauthorizedException('Incorrect credentials');

        const isPassword = await bcrypt.compare(password, user.password);
        if (!isPassword) throw new UnauthorizedException('Incorrect credentials');

        const payload = {
            id_user: user.id_user,
            email: user.email,
            id_profile: user.profile?.id_profile,
            roles: user.role.map(r => r.role?.name),
        };
        const token = this.jwtService.sign(payload);

        return { token };
    }
}
