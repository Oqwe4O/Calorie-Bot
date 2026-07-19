import { IsString, IsNotEmpty, IsDateString, IsUUID } from 'class-validator';

export class CreateDailyLogDto {
    @IsUUID('4', { message: 'userId має бути валідним форматом UUID' })
    @IsNotEmpty()
    userId!: string;

    @IsDateString({}, { message: 'Дата має бути у форматі ISO (YYYY-MM-DD)' })
    @IsNotEmpty()
    date!: string;
}