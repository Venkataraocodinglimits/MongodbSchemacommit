import { IsInt, IsOptional, IsString, Min } from "class-validator";



export class CreateStudentDto{
  @IsString()
  name:string;

  @IsInt()
  @Min(2)
  age:number;

  @IsInt()
  @Min(10)
  num:number;
  
  @IsString()
  @IsOptional()
  email:string;
}