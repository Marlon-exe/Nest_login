import { IsString, IsOptional } from "class-validator";

export class CreateProfileDto {
    @IsString()
    name:string;

    @IsString()
    last_name: string;
}

export class UpdateProfileDto{
    @IsString()
    @IsOptional()
    name?:string;

    @IsString()
    @IsOptional()
    last_name?:string;
}

