import { Body, Controller, Delete, Get, Headers, Param, ParseIntPipe, Post, Put, Query, Req, Res } from "@nestjs/common";
import { UsersService } from "./users.service.js";
//import type { CreateResponse } from "../common/interface.js";
// import type  { CreateUserDto } from "../common/interface.js";
import type { Request, Response } from "express";
import { CreateUserDto } from "./dto/create.users-dto.js";
@Controller("users")
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('all')
  getUsers(
    @Req() req: Request,
    @Res() res: Response,
    @Headers("token") token: string,
  ) {
    return res.send(this.usersService.getAllUsers());
    //  return this.usersService.getAllUsers();
  }
    @Post()
    createUser(@Body() payload: CreateUserDto){
        return this.usersService.createUser(payload)
    }
    @Delete(":userId")
    deleteUser(@Param("userId", ParseIntPipe) id:number) {
      return this.usersService.deleteUsers(id)
    }
    @Get()
    getUserSearch(@Query() Search:{name?:string, age?:number}) {
        return this.usersService.searchUsers(Search)
    }
    @Put(":userId")
    updateUser(@Param("userId", ParseIntPipe) id:number, @Body() payload: CreateUserDto){
        return this.usersService.updateUser(id, payload)
    }

}
