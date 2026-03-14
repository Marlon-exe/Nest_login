import { Module } from '@nestjs/common';
import { DatabaseModule } from '../../db/db.module';
import { JwtGuardModule } from '../../common/guards/jwt.module';
import { AdminUsersController } from './controllers/admin-users.controller';
import { AdminProfilesController } from './controllers/admin-profiles.controller';
import { AdminRolesController } from './controllers/admin-roles.controller';
import { AdminRoleUserController } from './controllers/admin-role-user.controller';
import { usersProviders } from '../user/providers/users.providers';
import { profileProvider } from '../profiles/provider/profile.provider';
import { roleProvider } from '../role/provider/role.provider';
import { roleUserProvider } from '../role/provider/role-user-provider';
import { UserServices } from '../user/services/users.services';
import { ProfileService } from '../profiles/service/profile.service';
import { RoleService } from '../role/service/role.service';

@Module({
    imports: [DatabaseModule, JwtGuardModule],
    controllers: [
        AdminUsersController,
        AdminProfilesController,
        AdminRolesController,
        AdminRoleUserController,
    ],
    providers: [
        ...usersProviders,
        ...profileProvider,
        ...roleProvider,
        ...roleUserProvider,
        UserServices,
        ProfileService,
        RoleService,
    ],
})
export class AdminModule { }