import "reflect-metadata";
import { DataSource } from "typeorm";
import { UserEntity } from "./entities/UserEntity";

export default new DataSource({
  type: "postgres",
  host: "localhost",
  port: 5432,
  username: "lesson13",
  password: "password",
  database: "lesson13",
  entities: [UserEntity],
  migrations: ["src/migrations/*.ts"],
  synchronize: false,
  logging: false,
});
