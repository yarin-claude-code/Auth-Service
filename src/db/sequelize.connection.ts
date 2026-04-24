import { Sequelize } from "sequelize-typescript";

const sequelize = new Sequelize({
  port: 5432,
  logging: false,
  dialect: "postgres",
  host: process.env.POSTGRES_HOST,
  database: process.env.POSTGRES_DATABASE,
  username: process.env.POSTGRES_USERNAME,
  password: process.env.POSTGRES_PASSWORD,
});

sequelize
  .sync({ force: false })
  .then(() => {
    console.log("Sucess update tables !");
  })
  .catch((error) => {
    // Handle any errors that occurred during synchronization
    console.error("Error syncing database:", error);
  });

export default sequelize;
