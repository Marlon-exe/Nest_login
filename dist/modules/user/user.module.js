"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserModule = void 0;
const common_1 = require("@nestjs/common");
const db_module_1 = require("../../db/db.module");
const user_controller_1 = require("./controller/user.controller");
const users_providers_1 = require("./providers/users.providers");
const users_services_1 = require("./services/users.services");
const jwt_module_1 = require("../..//common/guards/jwt.module");
let UserModule = class UserModule {
};
exports.UserModule = UserModule;
exports.UserModule = UserModule = __decorate([
    (0, common_1.Module)({
        imports: [
            db_module_1.DatabaseModule,
            jwt_module_1.JwtGuardModule
        ],
        controllers: [user_controller_1.UserController],
        providers: [...users_providers_1.usersProviders, users_services_1.UserServices],
        exports: [users_services_1.UserServices],
    })
], UserModule);
//# sourceMappingURL=user.module.js.map