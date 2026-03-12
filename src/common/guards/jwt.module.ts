import { Module } from "@nestjs/common";
import { JwtModule } from "@nestjs/jwt";
import { JwtGuard } from "./jwt.guard";
import { RolesGuard } from "./role.guard";

@Module({
    imports: [
        JwtModule.registerAsync({
            useFactory: () => ({
                secret: process.env.JWT_SECRET,
                signOptions: { expiresIn: Number(process.env.JWT_EXPIRES_IN) },
            }),
        }),
    ],
    providers: [JwtGuard,RolesGuard],
    exports: [JwtGuard, JwtModule, RolesGuard],
})
export class JwtGuardModule{ }