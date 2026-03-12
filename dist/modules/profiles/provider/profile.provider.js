"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.profileProvider = void 0;
const profile_entity_1 = require("../entitie/profile.entity");
exports.profileProvider = [
    {
        provide: 'PROFILE_REPOSITORY',
        useFactory: (dataSource) => dataSource.getRepository(profile_entity_1.Profile),
        inject: ['DATA_SOURCE']
    },
];
//# sourceMappingURL=profile.provider.js.map