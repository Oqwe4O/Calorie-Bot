import { IsString, IsNumber, Min, IsNotEmpty, IsOptional, IsUUID } from 'class-validator';

export class CreateMealDto {
    @IsUUID('4')
    @IsNotEmpty()
    daily_log_id!: string;

    @IsString()
    @IsNotEmpty()
    name!: string;

    @IsNumber()
    @Min(0)
    calories!: number;

    @IsOptional()
    @IsNumber()
    @Min(0)
    protein?: number;

    @IsOptional()
    @IsNumber()
    @Min(0)
    fats?: number;

    @IsOptional()
    @IsNumber()
    @Min(0)
    carbs?: number;
}