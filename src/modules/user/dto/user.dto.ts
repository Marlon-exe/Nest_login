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

    @ApiProperty({ example: '123456', required: false })
    @IsString()
    @IsOptional()
    password?: string;

}
// admin - puede cambiar email y password
export class AdminUpdateUserDto {
    @ApiProperty({ example: 'test@test.com', required: false })
    @IsEmail()
    @IsOptional()
    email?: string;

    @ApiProperty({ example: '123456', required: false })
    @IsString()
    @IsOptional()
    password?: string;
}