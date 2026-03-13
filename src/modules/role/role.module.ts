import { Module } from "@nestjs/common";
import { DatabaseModule } from "../../db/db.module";
import { roleProvider } from "./provider/role.provider";
import { RoleService } from "./service/role.service";
import { RoleController } from "./controller/role.controller";
import { roleUserProvider } from "./provider/role-user-provider";
import { JwtGuardModule } from "../../common/guards/jwt.module";

@Module({
    imports: [DatabaseModule, JwtGuardModule],
    controllers: [RoleController],
    providers: [...roleProvider, ...roleUserProvider, RoleService],
    exports: [RoleService],
})

export class RoleModule { }