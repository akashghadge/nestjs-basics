import { Body, Controller, Delete, Get, NotFoundException, Param, ParseIntPipe, Post, Put, Query, UseGuards, ValidationPipe } from '@nestjs/common';
import { UserService, User } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { LoginGuard } from 'src/login/login.guard';

@Controller('user')
export class UserController {
    constructor(private readonly userService: UserService) { }

    @Get()
    getUsers(@Query('Pokemon') Pokemon?: string): User[] {
        return this.userService.getUsers(Pokemon);
    }
    @Get(':id')
    getUser(@Param('id', ParseIntPipe) id: string) {
        try {
            return this.userService.getUser(Number(id));
        } catch (error) {
            throw new NotFoundException();
        }
    }
    @Post()
    createUser(@Body(new ValidationPipe()) createUserDto: CreateUserDto) {
        return this.userService.createUser(createUserDto);
    }
    @Put(':id')
    updateUser(@Param('id', ParseIntPipe) id: string, @Body() updateUserDto: UpdateUserDto) {
        return this.userService.updateUser(Number(id), updateUserDto);
    }

    @Delete(':id')
    @UseGuards(LoginGuard)
    deleteUser(@Param('id', ParseIntPipe) id: string) {
        return this.userService.deleteUser(Number(id));
    }
}

