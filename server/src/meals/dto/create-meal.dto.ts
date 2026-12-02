import {IsString, IsNumber, Min, IsNotEmpty, IsOptional, IsEnum, IsDateString, IsInt} from 'class-validator';

export class CreateMealDto {
    @IsDateString({}, { message: 'Дата має бути у форматі ISO (YYYY-MM-DD)' })
    @IsNotEmpty()
    date!: string;

    @IsOptional()
    @IsString()
    @IsEnum(['breakfast', 'lunch', 'dinner', 'snack'])
    meal_type?: string;

    @IsString()
    @IsNotEmpty()
    name!: string;

    @IsInt()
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