import { ApiProperty } from "@nestjs/swagger";
import { IsNumber, IsString } from "class-validator";

export class CreateRoleDto {
    @ApiProperty({ example: 'admin' })
    @IsString()
    name: string;
};

export class UpdateRoleDto {
    @ApiProperty({ example: 'admin' })
    @IsString()
    name: string;
}

export class AssignRoleDto {
    @ApiProperty({ example: 1 })
    @IsNumber()
    id_user: number;

    @ApiProperty({ example: 1 })
    @IsNumber()
    roleIdRole: number;
}

