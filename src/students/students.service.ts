import { Injectable, NotFoundException } from "@nestjs/common"
import { CreateStudentDto } from "./dto/create.students-dto.js";

@Injectable()
export class StudentsService {
  private students = [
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
  getAllStudents() {
    return this.students;
  }
  createStudent(payload: CreateStudentDto) {
    const newStudent = {  id: this.students.length? this.students[this.students.length - 1].id +1 : 1,
        name:payload.name,
        age:payload.age
     };
    this.students.push(newStudent)
    return {
        success:true,
        message:"student created successfully"
    }
  }
  deleteStudents(id:number){
    let existStudent = this.students.find(student => student.id == id)
    if (!existStudent) {
      throw new NotFoundException(`Student with id not found`)
    }
    this.students = this.students.filter(student => student.id != id)
    return {
        success:true,
        message:"student deleted successfully"
    }
  }
  searchStudents(search:{name?:string, age?:number}){
    const student=this.students.find(student =>student.name == search.name && student.age == search.age)
    if(!student){
        throw new NotFoundException(`Student with name  and age  not found`)
    }
    return{
        success:true,
        data:student
    }
  }
  updateStudent(id: number, payload: CreateStudentDto){
    let existStudent = this.students.find(student => student.id == id)
    if (!existStudent) {
      throw new NotFoundException(`Student with id not found`)
    }
    existStudent.name = payload.name;
    existStudent.age = payload.age;
    return {
        success:true,
        message:"student updated successfully"
    }
  }
  
}