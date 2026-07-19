import {CreateMealDto} from "./create-meal.dto";
import {PartialType} from "@nestjs/mapped-types/dist/partial-type.helper";

export class UpdateMealDto extends PartialType(CreateMealDto) {}