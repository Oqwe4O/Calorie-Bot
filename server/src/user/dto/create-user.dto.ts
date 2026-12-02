import { IsString, IsNumber, Min, Max, IsEnum } from 'class-validator';

export class createUserDto {
    @IsString()
    @IsEnum(['male', 'female'])
    gender!: string;

    @IsNumber()
    @Min(10)
    @Max(100)
    age!: number;

    @IsNumber()
    @Min(20)
    @Max(300)
    weight!: number;

    @IsNumber()
    @Min(100)
    @Max(250)
    height!: number;

    @IsString()
    @IsEnum(['sedentary', 'light', 'moderate', 'high'])
    activityLevel!: string;

    @IsString()
    @IsEnum(['lose', 'maintain', 'gain'])
    goal!: string;
}