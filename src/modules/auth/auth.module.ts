import { Module } from "@nestjs/common";
import { JwtModule } from "@nestjs/jwt";
import { DatabaseModule } from "../../db/db.module";
import { AuthService } from "./service/auth.service";
import { AuthController } from "./controller/auth.controller";
import { usersProviders } from "../user/providers/users.providers";
import { profileProvider } from "../profiles/provider/profile.provider";


@Module({
    imports: [
        DatabaseModule,
        JwtModule.registerAsync({
            useFactory: () => ({
                secret: process.env.JWT_SECRET,
                signOptions: { expiresIn: Number(process.env.JWT_EXPIRES_IN) },
            })
        }),
    ],
    controllers: [AuthController],
    providers: [
        ...usersProviders,
        ...profileProvider,
        AuthService,
    ],
})

export class AuthModule { }