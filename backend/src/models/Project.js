import {DataTypes} from "sequelize";
import sequelize from "../config/database.js";


const Project = sequelize.define("Project",{

id:{
type:DataTypes.INTEGER,
primaryKey:true,
autoIncrement:true
},

name:{
type:DataTypes.STRING,
allowNull:false
},

description:{
type:DataTypes.TEXT
},

manager_id:{
type:DataTypes.INTEGER,
allowNull:false
}


},{
tableName:"projects",
timestamps:true
});


export default Project;