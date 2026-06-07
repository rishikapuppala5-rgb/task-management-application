const mongoose = require("mongoose");

const TaskSchema =
new mongoose.Schema({

title:String,

description:String,

status:{
type:String,
default:"Pending"
},

createdAt:{
type:Date,
default:Date.now
}

});

module.exports =
mongoose.model(
"Task",
TaskSchema
);