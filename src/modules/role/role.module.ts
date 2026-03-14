import { Module } from "@nestjs/common";
import { DatabaseModule } from "../../db/db.module";
import { roleProvider } from "./provider/role.provider";
import { RoleService } from "./service/role.service";
import { roleUserProvider } from "./provider/role-user-provider";


@Module({
    imports: [DatabaseModule],
    providers: [...roleProvider, ...roleUserProvider, RoleService],
    exports: [RoleService],
})

export class RoleModule { }