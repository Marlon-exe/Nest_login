"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.roleUserProvider = void 0;
const role_user_entity_1 = require("../entities/role-user.entity");
exports.roleUserProvider = [
    {
        provide: 'ROLE_USER_REPOSITORY',
        useFactory: (dataSource) => dataSource.getRepository(role_user_entity_1.RoleUser),
        inject: ['DATA_SOURCE'],
    }
];
//# sourceMappingURL=role-user-provider.js.map