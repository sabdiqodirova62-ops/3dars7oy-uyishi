import { IsNotEmpty, IsNumber, IsPositive, IsString,  MaxLength, MinLength } from "class-validator";

export class CreateStudentDto {
    @IsString()
    @IsNotEmpty()
    @MaxLength(50)
    @MinLength(3)
    name!: string
    @IsNumber()
    @IsNotEmpty()
    @IsPositive()
    
    age!: number
}