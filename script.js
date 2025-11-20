function addTask(){
let input = document.getElementById("taskInput");
let val = input.value.trim();
if(val === "") return;


let li = document.createElement("li");


let span = document.createElement("span");
span.textContent = val;
li.appendChild(span);


let del = document.createElement("button");
del.textContent = "Delete";
del.className = "del";
del.onclick = function(){ li.remove(); }
li.appendChild(del);


document.getElementById("list").appendChild(li);
input.value = "";
}