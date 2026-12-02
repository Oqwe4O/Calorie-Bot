import {CreateMealDto} from "./create-meal.dto";
import {OmitType, PartialType} from "@nestjs/mapped-types";

export class UpdateMealDto extends PartialType(OmitType(CreateMealDto, ['date'])) {}