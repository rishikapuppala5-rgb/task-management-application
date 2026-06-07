const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const cors = require("cors");

const User = require("./models/User");
const Task = require("./models/Task");

const app = express();

app.use(express.json());
app.use(cors());
app.use(express.static("public"));

mongoose.connect(
"mongodb://127.0.0.1:27017/taskmanager"
);

const SECRET = "taskmanagersecret";

app.post("/register", async (req,res)=>{

const {name,email,password}=req.body;

const hashed =
await bcrypt.hash(password,10);

const user =
new User({
name,
email,
password:hashed
});

await user.save();

res.json({
message:"Registered Successfully"
});

});

app.post("/login", async (req,res)=>{

const {email,password}=req.body;

const user =
await User.findOne({email});

if(!user)
return res.status(400)
.json({message:"User not found"});

const valid =
await bcrypt.compare(
password,
user.password
);

if(!valid)
return res.status(400)
.json({message:"Invalid Password"});

const token =
jwt.sign(
{id:user._id},
SECRET
);

res.json({token});

});

app.get("/tasks", async(req,res)=>{

const tasks =
await Task.find();

res.json(tasks);

});

app.post("/tasks", async(req,res)=>{

const task =
new Task(req.body);

await task.save();

res.json(task);

});

app.put("/tasks/:id", async(req,res)=>{

const updated =
await Task.findByIdAndUpdate(
req.params.id,
req.body,
{new:true}
);

res.json(updated);

});

app.delete("/tasks/:id", async(req,res)=>{

await Task.findByIdAndDelete(
req.params.id
);

res.json({
message:"Task Deleted"
});

});

app.listen(5000,()=>{
console.log(
"Server Running On Port 5000"
);
});