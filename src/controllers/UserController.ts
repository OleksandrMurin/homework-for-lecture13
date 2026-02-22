import {
  Body,
  Delete,
  Get,
  JsonController,
  NotFoundError,
  Param,
  Patch,
  Post,
} from "routing-controllers";
import { CreateUserDto } from "../dto/CreateUserDto";
import { UpdateUserDto } from "../dto/UpdateUserDto";
import {
  createUser,
  deleteUser,
  getAllUsers,
  updateUser,
} from "../users.service";

@JsonController("/users")
export class UserController {
  @Get("/")
  async getAll() {
    return await getAllUsers();
  }

  @Post("/")
  async create(@Body() body: CreateUserDto) {
    return await createUser(body);
  }

  @Patch("/:id")
  async update(@Param("id") id: string, @Body() body: UpdateUserDto) {
    const updated = await updateUser(id, body);
    if (!updated) throw new NotFoundError("User not found");
    return updated;
  }

  @Delete("/:id")
  async remove(@Param("id") id: string) {
    const isOk = await deleteUser(id);
    if (!isOk) throw new NotFoundError("User not found");
    return { isOk: true };
  }
}
