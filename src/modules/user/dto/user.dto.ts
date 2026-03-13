import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsNumber, IsOptional, IsString } from "class-validator";


export class CreateUserDto {
    @ApiProperty({ example: 'juan@test.com' })
    @IsEmail()
    email: string;

    @ApiProperty({ example: '123456' })
    @IsString()
    password: string;

    @ApiProperty({ example: 1 })
    @IsNumber()
    id_profile: number;
}

export class UpdateUserDto {
    @ApiProperty({ example: 'juan@test.com', required: false })
    @IsEmail()
    @IsOptional()
    email?: string;


    @ApiProperty({ example: '123456', required: false })
    @IsString()
    @IsOptional()
    password?: string;


    @ApiProperty({ example: 1, required: false })
    @IsNumber()
    @IsOptional()
    id_profile?: number;
}