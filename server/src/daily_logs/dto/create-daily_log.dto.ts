import { IsString, IsNotEmpty, IsNumber, IsDateString, IsUUID } from 'class-validator';


export class CreateDailyLogDto {
    @IsUUID('4', { message: 'userId має бути валідним форматом UUID' })
    @IsNotEmpty()
    userId!: string;

    @IsDateString()
    @IsNotEmpty()
    date!: Date;
}