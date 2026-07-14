import Role from "./Role.js";
import User from "./User.js";
import Project from "./Project.js";
import Task from "./Task.js";
import ProjectMember from "./ProjectMember.js";


Role.hasMany(User,{
foreignKey:"role_id"
});

User.belongsTo(Role,{
foreignKey:"role_id"
});


User.hasMany(Project,{
foreignKey:"manager_id"
});

Project.belongsTo(User,{
foreignKey:"manager_id"
});


Project.hasMany(Task,{
foreignKey:"project_id"
});

Task.belongsTo(Project,{
foreignKey:"project_id"
});


User.hasMany(Task,{
foreignKey:"assigned_user_id"
});

Task.belongsTo(User,{
foreignKey:"assigned_user_id"
});


Project.belongsToMany(User,{
through:ProjectMember,
foreignKey:"project_id"
});


User.belongsToMany(Project,{
through:ProjectMember,
foreignKey:"user_id"
});


export {
Role,
User,
Project,
Task,
ProjectMember
};