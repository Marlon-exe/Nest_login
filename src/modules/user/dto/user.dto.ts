import { IsEmail, IsNumber, IsOptional, IsString } from "class-validator";


export class CreateUserDto{
    @IsEmail()
    email: string;
    
    @IsString()
    password:string;

    @IsNumber()
    id_profile:number;
}

export class UpdateUserDto{
    @IsEmail()
    @IsOptional()
    email?: string;

    @IsString()
    @IsOptional()
    password?:string;

    @IsNumber()
    @IsOptional()
    id_profile?: number;
}