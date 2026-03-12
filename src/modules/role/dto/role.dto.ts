import { IsNumber, IsString } from "class-validator";

export class CreateRoleDto {
    @IsString()
    name: string;
};

export class UpdateRoleDto {
    @IsString()
    name: string;
}

export class AssignRoleDto {
    @IsNumber()
    id_user: number;

    @IsNumber()
    roleIdRole: number;
}

