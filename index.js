// DO NOT MODIFY THIS FILE!

// Your 4 tasks are located in separate files.
// Open task1.js to begin.

import * as task1 from "./task1.js";
import * as task2 from "./task2.js";
import * as task3 from "./task3.js";
import * as task4 from "./task4.js";
import promptSync from "prompt-sync";

// Creamos prompt para escribir y leer datos por consola 
const prompt = promptSync();

let task;

if (process.argv[2]) {
  task = parseInt(process.argv[2]);
} else {
  console.log("Please run your task file directly in node.")
  console.log("Example: node index.js 1")
};

switch (task) {
  case 1:
    console.log(task1.getServerURL())
    break;

  case 2:
    task2.listUsers();
    break;

  case 3:
    let first_name, last_name, email;

    first_name = prompt("Ingrese el nombre del usuario: ");
    last_name = prompt("Ingrese el apellido del usuario: ");
    email = prompt("Ingrese el correo: ");
    task3.addUser(first_name, last_name, email);
    break;
  case 4:
    
    let id = prompt("Ingrese el ID del usuario a eliminar: ");

    task4.delUser(id);
    break;
}