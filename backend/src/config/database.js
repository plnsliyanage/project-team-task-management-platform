import { Sequelize } from "sequelize";

const sequelize = new Sequelize(
    "task_management_db", // Database name
    "root",               // MySQL username
    "123",                // MySQL password
    {
        host: "localhost",
        dialect: "mysql",
        logging: false
    }
);

export default sequelize;