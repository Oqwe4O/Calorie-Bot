import { IsDateString, IsNotEmpty } from 'class-validator';

export class GetDailyLogQueryDto {
  @IsNotEmpty()
  @IsDateString({}, { message: 'Дата має бути у форматі ISO (YYYY-MM-DD)' })
  date!: string;
}