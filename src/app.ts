// Dependencies
import "dotenv/config";
import cors from "cors";
import bodyParser from "body-parser";
import session from "express-session";
import cookieParser from "cookie-parser";
import express, { Express } from "express";

// DB
import sequelize from "./db/sequelize.connection";
import getPGDS from "./db/initialize-data-source";

// Err Handling
import errorHandling from "./error/error.handling";

import Login from "./domain/use-cases/user/log-in";
import UserRouter from "./presentation/routers/user-router";
import CreateUser from "./domain/use-cases/user/create-user";
import { UserRepositoryIml } from "./domain/repositories/user-repository";
import UserRepository from "./domain/interfaces/repositories/user-repository";
import GenerateAccessToken from "./domain/use-cases/user/generate-access-token";
import ValidateAccessToken from "./domain/use-cases/user/validate-access-token";
import GetUserPermission from "./domain/use-cases/user/get-user-permission";

const app: Express = express();

const dataSource = getPGDS();

// configs
app.use(cookieParser());
app.use(
  session({
    resave: false,
    secret: "test",
    cookie: {
      domain: "http://localhost:5173",
      secure: true,
      httpOnly: true,
      sameSite: "none",
      path: "http://localhost:5173",
    },
    saveUninitialized: false,
  })
);
app.use(express.json());
app.use(
  cors({
    credentials: true,
    optionsSuccessStatus: 200,
    methods: ["GET", "POST", "PUT", "DELETE"],
    origin: [
      "http://localhost:5173",
      "http://127.0.0.1:5173",
      "http://127.0.0.1:3001",
      "http://lcoalhost:3001",
      "http://localhost:5173/login",
      "http://127.0.0.1:5173/signUp",
    ],
    allowedHeaders: ["timeout", "content-type", "authorization", "Set-Cookie"],
  })
);
app.use(bodyParser.json());

const userRepositoryImpl: UserRepository = new UserRepositoryIml(dataSource);

const userMiddleWare = UserRouter(
  new Login(userRepositoryImpl),
  new CreateUser(userRepositoryImpl),
  new ValidateAccessToken(userRepositoryImpl),
  new GetUserPermission(userRepositoryImpl),
  new GenerateAccessToken(userRepositoryImpl)
);

app.use("/api", userMiddleWare);

app.use(errorHandling);

sequelize
  .authenticate()
  .then(() => {
    console.log("success connect to db");
    app.listen(3000);
    console.log(`Sever is ruunning on port 3000`);
  })
  .catch((err) => {
    console.log(err);
  });
