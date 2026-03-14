"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminModule = void 0;
const common_1 = require("@nestjs/common");
const db_module_1 = require("../../db/db.module");
const jwt_module_1 = require("../../common/guards/jwt.module");
const admin_users_controller_1 = require("./controllers/admin-users.controller");
const admin_profiles_controller_1 = require("./controllers/admin-profiles.controller");
const admin_roles_controller_1 = require("./controllers/admin-roles.controller");
const admin_role_user_controller_1 = require("./controllers/admin-role-user.controller");
const users_providers_1 = require("../user/providers/users.providers");
const profile_provider_1 = require("../profiles/provider/profile.provider");
const role_provider_1 = require("../role/provider/role.provider");
const role_user_provider_1 = require("../role/provider/role-user-provider");
const users_services_1 = require("../user/services/users.services");
const profile_service_1 = require("../profiles/service/profile.service");
const role_service_1 = require("../role/service/role.service");
let AdminModule = class AdminModule {
};
exports.AdminModule = AdminModule;
exports.AdminModule = AdminModule = __decorate([
    (0, common_1.Module)({
        imports: [db_module_1.DatabaseModule, jwt_module_1.JwtGuardModule],
        controllers: [
            admin_users_controller_1.AdminUsersController,
            admin_profiles_controller_1.AdminProfilesController,
            admin_roles_controller_1.AdminRolesController,
            admin_role_user_controller_1.AdminRoleUserController,
        ],
        providers: [
            ...users_providers_1.usersProviders,
            ...profile_provider_1.profileProvider,
            ...role_provider_1.roleProvider,
            ...role_user_provider_1.roleUserProvider,
            users_services_1.UserServices,
            profile_service_1.ProfileService,
            role_service_1.RoleService,
        ],
    })
], AdminModule);
//# sourceMappingURL=admin.module.js.map