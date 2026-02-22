import { CreateUserDto } from "./dto/CreateUserDto";
import { UpdateUserDto } from "./dto/UpdateUserDto";
import { UserEntity } from "./entities/UserEntity";
import AppDataSource from "./ormconfig";

const repo = () => AppDataSource.getRepository(UserEntity);

export const getAllUsers = async (): Promise<UserEntity[]> => {
  return await repo().find();
};

export const createUser = async ({ user, email }: CreateUserDto) => {
  const newUser = repo().create({ user, email });
  const savedUser = await repo().save(newUser);

  return savedUser;
};

export const updateUser = async (
  id: string,
  patch: UpdateUserDto,
): Promise<UserEntity | null> => {
  const userData = await repo().findOneBy({ id });
  if (!userData) return null;
  if (patch.user !== undefined) userData.user = patch.user;
  if (patch.email !== undefined) userData.email = patch.email;
  const saved = await repo().save(userData);
  return saved;
};

export const deleteUser = async (id: string): Promise<boolean> => {
  const result = await repo().delete({ id });
  return (result.affected ?? 0) > 0;
};
