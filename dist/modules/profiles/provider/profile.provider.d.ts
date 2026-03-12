import { DataSource } from "typeorm";
import { Profile } from "../entitie/profile.entity";
export declare const profileProvider: {
    provide: string;
    useFactory: (dataSource: DataSource) => import("typeorm").Repository<Profile>;
    inject: string[];
}[];
