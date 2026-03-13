import { Module } from "@nestjs/common";
import { DatabaseModule } from "../../db/db.module";
import { UserController } from "./controller/user.controller";
import { usersProviders } from "./providers/users.providers";
import { UserServices } from "./services/users.services";
import { JwtGuardModule } from "../..//common/guards/jwt.module";


@Module({
    imports: [
        DatabaseModule,
        JwtGuardModule
    ],
    controllers: [UserController],
    providers: [...usersProviders, UserServices],
    exports: [UserServices],
})

export class UserModule { }