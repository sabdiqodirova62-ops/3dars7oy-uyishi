import { Injectable, NotFoundException } from "@nestjs/common"
import { CreateTeachersDto } from "./dtoteacher/create.teacher-dto.js";
import { CreateStudentDto } from "../students/dto/create.students-dto.js";

@Injectable()
export class TeachersService {
  private teachers = [
     {
            id:1,
            name:"Ali",
            age:19
            },
            {
            id:2,
            name:"sevara",
            age:190
        },
        {
            id:3,
            name:"Alisher",
            age:192
        }
  ]
  getAllTeachers() {
    return this.teachers;
  }
  createTeacher(payload: CreateTeachersDto) {
    const newTeacher = {  id: this.teachers.length? this.teachers[this.teachers.length - 1].id +1 : 1,
        name:payload.name,
        age:payload.age
     };
    this.teachers.push(newTeacher)
    return {
        success:true,
        message:"teacher created successfully"
    }
  }
  deleteTeachers(id:number){
    let existTeacher = this.teachers.find(teacher => teacher.id == id)
    if (!existTeacher) {
      throw new NotFoundException(`Teacher with id not found`)
    }
    this.teachers = this.teachers.filter(teacher => teacher.id != id)
    return {
        success:true,
        message:"teacher deleted successfully"
    }
  }
  searchTeachers(search:{name?:string, age?:number}){
    const teacher=this.teachers.find(teacher =>teacher.name == search.name && teacher.age == search.age)
    if(!teacher){
        throw new NotFoundException(`Teacher with name  and age  not found`)
    }
    return{
        success:true,
        data:teacher
    }
  }
  updateTeacher(id: number, payload: CreateTeachersDto){
    let existTeacher = this.teachers.find(teacher => teacher.id == id)
    if (!existTeacher) {
      throw new NotFoundException(`Teacher with id not found`)
    }
    existTeacher.name = payload.name;
    existTeacher.age = payload.age;
    return {
        success:true,
        message:"teacher updated successfully"
    }
  }
  
}