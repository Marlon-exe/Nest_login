import { DataSource } from "typeorm";
import { RoleUser } from "../entities/role-user.entity";
export declare const roleUserProvider: {
    provide: string;
    useFactory: (dataSource: DataSource) => import("typeorm").Repository<RoleUser>;
    inject: string[];
}[];
