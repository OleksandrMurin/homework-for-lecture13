import "reflect-metadata";
import { createExpressServer } from "routing-controllers";
import { UserController } from "./controllers/UserController";
import AppDataSource from "./ormconfig";

const app = createExpressServer({
  controllers: [UserController],
  validation: true,
});

const initializeDatabase = async () => {
  await AppDataSource.initialize();
};

initializeDatabase();

app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});
