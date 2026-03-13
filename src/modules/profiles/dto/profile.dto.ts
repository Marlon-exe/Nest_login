import { ApiProperty } from "@nestjs/swagger";
import { IsString, IsOptional } from "class-validator";

export class CreateProfileDto {
    @ApiProperty({ example: 'Juan' })
    @IsString()
    name: string;

    @ApiProperty({ example: 'Perez' })
    @IsString()
    last_name: string;
}

export class UpdateProfileDto {
    @ApiProperty({ example: 'Juan', required: false })
    @IsString()
    @IsOptional()
    name?: string;

    @ApiProperty({ example: 'Perez', required: false })
    @IsString()
    @IsOptional()
    last_name?: string;
}

