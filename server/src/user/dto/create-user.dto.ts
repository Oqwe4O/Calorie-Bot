import { IsString, IsNumber, Min, Max, IsEnum, IsNotEmpty } from 'class-validator';

export class createUserDto {
    @IsString()
    @IsNotEmpty()
    telegramId!: string;

    @IsString()
    @IsEnum(['male', 'female'])
    gender!: string;

    @IsNumber()
    @Min(0)
    @Max(100)
    age!: number;

    @IsNumber()
    @Min(0)
    weight!: number;

    @IsNumber()
    @Min(0)
    height!: number;

    @IsString()
    @IsEnum(['sedentary', 'light', 'moderate', 'active', 'veryActive'])
    activityLevel!: string;
}