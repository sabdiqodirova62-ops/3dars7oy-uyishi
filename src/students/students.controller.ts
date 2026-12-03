import { Body, Controller, Delete, Get, Headers, Param, ParseIntPipe, Post, Put, Query, Req, Res } from "@nestjs/common";
import { StudentsService } from "./students.service.js";
import type { Request, Response } from "express";
import { CreateStudentDto } from "./dto/create.students-dto.js";
@Controller("students")
export class StudentsController {
  constructor(private readonly studentsService: StudentsService) {}

  @Get('all')
  getStudents(
    @Req() req: Request,
    @Res() res: Response,
    @Headers("token") token: string,
  ) {
    return res.send(this.studentsService.getAllStudents());
  
  }
    @Post()
    createStudent(@Body() payload: CreateStudentDto){
        return this.studentsService.createStudent(payload)
    }
    @Delete(":userId")
    deleteStudent(@Param("userId", ParseIntPipe) id:number) {
      return this.studentsService.deleteStudents(id)
    }
    @Get()
    getStudentSearch(@Query() Search:{name?:string, age?:number}) {
        return this.studentsService.searchStudents(Search)
    }
    @Put(":userId")
    updateStudent(@Param("userId", ParseIntPipe) id:number, @Body() payload: CreateStudentDto){
        return this.studentsService.updateStudent(id, payload)
    }

}