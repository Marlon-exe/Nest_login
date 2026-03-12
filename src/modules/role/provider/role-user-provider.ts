import { DataSource } from "typeorm";
import { RoleUser } from "../entities/role-user.entity";

export const roleUserProvider = [
    {
        provide: 'ROLE_USER_REPOSITORY',
        useFactory: (dataSource: DataSource) =>
            dataSource.getRepository(RoleUser),
        inject: ['DATA_SOURCE'],
    }
];