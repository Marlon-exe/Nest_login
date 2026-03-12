import { DataSource } from "typeorm";

export const DatabaseProviders = [
    {
        provide: 'DATA_SOURCE',
        useFactory: async () => {
            const dataSource = new DataSource({
                type: 'postgres',
                host: process.env.DB_HOST,
                port: Number(process.env.DB_PORT),
                username: process.env.DB_USER,
                password: process.env.DB_PASSWORD,
                database: process.env.DB_NAME,
                entities: [__dirname + '/../modules/**/*.entity{.ts,.js}'],
                synchronize: false
            });
            return dataSource.initialize();
        }
    }

]