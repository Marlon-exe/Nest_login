import { Module } from "@nestjs/common";
import { DatabaseProviders } from "./db.providers";

@Module({
    providers:[...DatabaseProviders],
    exports:[...DatabaseProviders],
})

export class DatabaseModule{}