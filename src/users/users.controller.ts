import { Controller, Get, InternalServerErrorException, Param } from '@nestjs/common';
import { UserService } from './users.service';

// Plain JSDoc only (no Swagger)
/**
 * Users endpoints.
 */
@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}
  
  /**
   * GET /users/:id
   * @param id string
   */
  @Get(':id')
  async getUser(@Param('id') id: string) {
    try{
      const user = await this.userService.findById(id);
      return user;
    } catch(error){
      throw new InternalServerErrorException();
    }
  }
}


