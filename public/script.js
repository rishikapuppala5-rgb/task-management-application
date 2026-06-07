const API =
"http://localhost:5000/tasks";

async function loadTasks(){

const res =
await fetch(API);

const tasks =
await res.json();

const list =
document.getElementById(
"taskList"
);

list.innerHTML="";

tasks.forEach(task=>{

list.innerHTML += `

<div class="task">

<h3>${task.title}</h3>

<p>${task.description}</p>

<p>Status:
${task.status}</p>

<button
class="update"
onclick="updateTask(
'${task._id}'
)">
Complete
</button>

<button
class="delete"
onclick="deleteTask(
'${task._id}'
)">
Delete
</button>

</div>

`;

});

}

async function addTask(){

const title =
document.getElementById(
"title"
).value;

const description =
document.getElementById(
"description"
).value;

await fetch(API,{

method:"POST",

headers:{
"Content-Type":
"application/json"
},

body:JSON.stringify({

title,
description

})

});

loadTasks();

}

async function updateTask(id){

await fetch(
API+"/"+id,
{

method:"PUT",

headers:{
"Content-Type":
"application/json"
},

body:JSON.stringify({

status:"Completed"

})

}

);

loadTasks();

}

async function deleteTask(id){

await fetch(
API+"/"+id,
{

method:"DELETE"

}

);

loadTasks();

}

loadTasks();