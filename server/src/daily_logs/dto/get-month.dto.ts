import { IsNotEmpty, Matches } from 'class-validator';

export class GetMonthQueryDto {
  @IsNotEmpty()
  @Matches(/^\d{4}-(0[1-9]|1[0-2])$/, { message: 'Місяць має бути у форматі YYYY-MM' })
  month!: string;
}
