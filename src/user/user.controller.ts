import { Body, Controller, Get, Post } from '@nestjs/common';
import { UsersService } from './user.service';

@Controller('user')
export class UsersController {
  constructor(private readonly userService: UsersService) {}

  @Get('users')
  getUser() {
    return this.userService.findOne(1);
  }

  @Post('users')
  addUser(
    @Body() body:{firstName:string,lastName:string,isActive:boolean}
  ){
    return this.userService.addUser(body);
  }
}
