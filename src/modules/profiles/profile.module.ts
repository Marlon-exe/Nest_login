import { Module } from "@nestjs/common";
import { DatabaseModule } from "../../db/db.module";
import { profileProvider } from "./provider/profile.provider";
import { ProfileService } from "./service/profile.service";
import { ProfileContoller } from "./controller/profile.controller";
import { JwtGuardModule } from "../../common/guards/jwt.module";

@Module({
    imports: [DatabaseModule, JwtGuardModule],
    controllers: [ProfileContoller],
    providers: [...profileProvider, ProfileService],
    exports: [ProfileService],
})

export class ProfileModule { }