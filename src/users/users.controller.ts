import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}
  private users = [];

  @Post('connect')
  connectWallet(@Body() body: { wallet: string }) {
    const user = { id: this.users.length + 1, wallet: body.wallet };
    this.users.push(user);
    return { message: 'Wallet connected', user };
  }

  @Get()
  getAllUsers() {
    return this.users;
  }

  // GET /users
  @Get()
  findAll() {
    return this.usersService.findAll();
  }

  // GET /users/:id
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.usersService.findOne(Number(id));
  }

  // POST /users
  @Post()
  create(@Body() body: { name: string; email: string }) {
    return this.usersService.create(body);
  }
}
