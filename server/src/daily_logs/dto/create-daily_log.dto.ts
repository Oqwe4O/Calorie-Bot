import { IsNotEmpty, IsDateString } from 'class-validator';

export class CreateDailyLogDto {
    @IsDateString({}, { message: 'Дата має бути у форматі ISO (YYYY-MM-DD)' })
    @IsNotEmpty()
    date!: string;
}