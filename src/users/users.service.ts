import { Injectable } from "@nestjs/common";
import { usersEnity } from "./users.entity";

@Injectable()
export class UserService {
  findById(id: string) {
    return usersEnity.filter((user)=> `${user.id}` === `${id}`)
  }
}


