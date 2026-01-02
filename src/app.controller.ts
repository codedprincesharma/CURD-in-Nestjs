import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
} from '@nestjs/common';
import { AppService } from './app.service';

@Controller('users')
export class AppController {
  constructor(private readonly appService: AppService) {}

  // ✅ CREATE
  @Post()
  createUser(
    @Body() body: { name: string; email: string },
  ) {
    return this.appService.createUser(body.name, body.email);
  }

  // ✅ READ ALL
  @Get()
  getAllUsers() {
    return this.appService.getAllUsers();
  }

  // ✅ READ ONE
  @Get(':id')
  getUserById(@Param('id') id: string) {
    return this.appService.getUserById(+id);
  }

  // ✅ UPDATE
  @Patch(':id')
  updateUser(
    @Param('id') id: string,
    @Body() body: { name?: string; email?: string },
  ) {
    return this.appService.updateUser(+id, body.name, body.email);
  }

  // ✅ DELETE
  @Delete(':id')
  deleteUser(@Param('id') id: string) {
    return this.appService.deleteUser(+id);
  }
}
