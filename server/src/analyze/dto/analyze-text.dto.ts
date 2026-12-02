import { IsString, IsNotEmpty, MaxLength } from 'class-validator';

export class AnalyzeTextDto {
    @IsString()
    @IsNotEmpty()
    @MaxLength(500)
    text!: string;
}
