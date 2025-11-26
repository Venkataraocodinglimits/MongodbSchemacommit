import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose'
import { Student, StudentDocument } from './student.schema';
import { Model } from 'mongoose';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';



@Injectable()
export class StudentService {
  constructor(
    @InjectModel(Student.name) private StudentModule:Model<StudentDocument>){}

  async create(csd:CreateStudentDto):Promise<Student>{
   const ready=new this.StudentModule(csd);
   return ready.save();
  }
  async getAll():Promise<Student[]>{
    return this.StudentModule.find().exec();
  }
  async getById(id:string):Promise<Student>{
    const byId=await this.StudentModule.findById(id);
    if(!byId) throw new NotFoundException('Student Not Found');
    return byId;
  }
  async update(id:string, sd:UpdateStudentDto):Promise<Student>{
   const u=await this.StudentModule.findByIdAndUpdate(id,sd,{new: true}).exec();
   if (!u) throw new NotFoundException('Student Not Found');
   return u;
  }
  async delete(id:string):Promise<Student>{
    const d=await this.StudentModule.findByIdAndDelete(id).exec();
    if(!d) throw new NotFoundException("Student Not Found");
    return d;
  }
}
