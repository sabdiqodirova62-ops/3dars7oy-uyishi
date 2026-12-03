import { Injectable, NotFoundException } from "@nestjs/common"
import { CreateUserDto } from "./dto/create.users-dto.js";

@Injectable()
export class UsersService {
  private users = [
     {
            id:1,
            name:"sevinch",
            age:19
            },
            {
            id:2,
            name:"sevara",
            age:190
        },
        {
            id:3,
            name:"samira",
            age:192
        }
  ]
  getAllUsers() {
    return this.users;
  }
  createUser(payload: CreateUserDto) {
    const newUser = {  id: this.users.length? this.users[this.users.length - 1].id +1 : 1,
        name:payload.name,
        age:payload.age
     };
    this.users.push(newUser)
    return {
        success:true,
        message:"user created successfully"
    }
  }
  deleteUsers(id:number){
    let existUser = this.users.find(user => user.id == id)
    if (!existUser) {
      throw new NotFoundException(`User with id not found`)
    }
    this.users = this.users.filter(user => user.id != id)
    return {
        success:true,
        message:"user deleted successfully"
    }
  }
  searchUsers(search:{name?:string, age?:number}){
    const user=this.users.find(user =>user.name == search.name && user.age == search.age)
    if(!user){
        throw new NotFoundException(`User with name  and age  not found`)
    }
    return{
        success:true,
        data:user
    }
  }
  updateUser(id: number, payload: CreateUserDto){
    let existUser = this.users.find(user => user.id == id)
    if (!existUser) {
      throw new NotFoundException(`User with id not found`)
    }
    existUser.name = payload.name;
    existUser.age = payload.age;
    return {
        success:true,
        message:"user updated successfully"
    }
  }
  
}