import User from "../models/user/user.model";
import PGDataSource from "../data/data-sources/postgres/pg-user-data-source";

const getPGDS = () => {
  return new PGDataSource(User);
};

export default getPGDS;
