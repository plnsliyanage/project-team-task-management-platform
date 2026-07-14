import {DataTypes} from "sequelize";
import sequelize from "../config/database.js";


const ProjectMember = sequelize.define("ProjectMember",{

id:{
type:DataTypes.INTEGER,
primaryKey:true,
autoIncrement:true
},

project_id:{
type:DataTypes.INTEGER,
allowNull:false
},

user_id:{
type:DataTypes.INTEGER,
allowNull:false
}

},{
tableName:"project_members",
timestamps:false
});


export default ProjectMember;