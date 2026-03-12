import { DataSource } from "typeorm";
import { Profile } from "../entitie/profile.entity";

export const profileProvider = [
    {
        provide: 'PROFILE_REPOSITORY',
        useFactory: (dataSource: DataSource) =>
            dataSource.getRepository(Profile),
        inject: ['DATA_SOURCE']
    },
];