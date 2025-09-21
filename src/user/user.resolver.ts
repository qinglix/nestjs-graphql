import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { UserService } from './user.service';
import { CreateUserInput } from './dto/create-user.input';
import { UpdateUserInput } from './dto/update-user.input';
import { User } from '../graphql';
import { DeleteResult, UpdateResult } from 'typeorm';

@Resolver('User')
export class UserResolver {
  constructor(private readonly userService: UserService) {}

  @Mutation('createUser')
  create(
    @Args('createUserInput') createUserInput: CreateUserInput,
  ): Promise<User> {
    return this.userService.create(createUserInput);
  }

  @Query('users')
  findAll(): Promise<User[]> {
    return this.userService.findAll();
  }

  @Query('user')
  findOne(@Args('id') id: string): Promise<User> {
    return this.userService.findOne(id);
  }

  @Mutation('updateUser')
  update(
    @Args('updateUserInput') updateUserInput: UpdateUserInput,
    @Args('id') id: string,
  ): Promise<UpdateResult> {
    return this.userService.update(id, updateUserInput);
  }

  @Mutation('removeUser')
  remove(@Args('id') id: string): Promise<DeleteResult> {
    return this.userService.remove(id);
  }
}
