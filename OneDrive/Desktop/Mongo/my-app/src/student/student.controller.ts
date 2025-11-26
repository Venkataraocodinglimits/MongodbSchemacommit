import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { StudentService } from './student.service';
import { CreateStudentDto } from './dto/create-student.dto';

@Controller('student')
export class StudentController {
  constructor(private readonly studentService:StudentService){}
  @Post()
  async create(@Body() dto:CreateStudentDto){
    return this.studentService.create(dto);
  }
  @Get()
  async findAll(){
    return this.studentService.getAll();
  }
  @Get(':id')
  async findId(@Param('id') id:string){
     return this.studentService.getById(id)
  }
  @Put(':id')
  modify(@Param('id') id:string, @Body() cs:CreateStudentDto){
    return this.studentService.update(id, cs);
  }
  @Delete(':id')
  remove(@Param("id") id:string){
    return this.studentService.delete(id);
  }
}
