import { Body, Controller, Delete, Get, Headers, Param, ParseIntPipe, Post, Put, Query, Req, Res } from "@nestjs/common";
import { TeachersService } from "./teachers.service.js";
import type { Request, Response } from "express";
import { CreateTeachersDto } from "./dtoteacher/create.teacher-dto.js";


@Controller("teachers")
export class TeachersController {
  constructor(private readonly teachersService: TeachersService) {}

  @Get('all')
  getTeachers(
    @Req() req: Request,
    @Res() res: Response,
    @Headers("token") token: string,
  ) {
    return res.send(this.teachersService.getAllTeachers());
  
  }
    @Post()
    createTeacher(@Body() payload: CreateTeachersDto){
        return this.teachersService.createTeacher(payload)
    }
    @Delete(":userId")
    deleteTeacher(@Param("userId", ParseIntPipe) id:number) {
      return this.teachersService.deleteTeachers(id)
    }
    @Get()
    getTeacherSearch(@Query() Search:{name?:string, age?:number}) {
        return this.teachersService.searchTeachers(Search)
    }
    @Put(":userId")
    updateTeacher(@Param("userId", ParseIntPipe) id:number, @Body() payload: CreateTeachersDto){
        return this.teachersService.updateTeacher(id, payload)
    }

}