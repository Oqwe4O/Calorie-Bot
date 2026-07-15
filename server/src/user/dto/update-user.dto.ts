import { IsString, IsNumber, Min, Max, IsEnum, IsNotEmpty } from 'class-validator';
import { createUserDto } from './create-user.dto';
import { PartialType } from '@nestjs/mapped-types/dist/partial-type.helper';
import { OmitType } from '@nestjs/mapped-types/dist/omit-type.helper';

export class updateUserDto extends PartialType(OmitType(createUserDto, ['telegramId'])) {}
