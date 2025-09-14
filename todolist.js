// A simple simulation of a To-Do list.
let toDoList = [];

// check index
function taskExists(index) {
  if (toDoList[index]) {
    return true
  }

  return false
}


// To add a task to the list
function addTask() {
  let newTask = prompt("Enter a task");

  toDoList.push({ task: newTask, completed: false });

  alert("New task added:" + newTask);
  console.log("updated toDoList:", toDoList);

  return toDoList;
};


// To remove a completed task from the list
function removeTask() {
  let index = Number(prompt("Enter the index of the completed task "));
  if (!taskExists(index)) {
    console.log("Task with that index does not exist");
    return toDoList;
  }
  toDoList = toDoList.filter(function (task, todoIndex) {
    if (todoIndex == index) {
      console.log("Task removed:", task);
      return false
    } else {
      return true
    }
  });
  console.log(toDoList);
  return toDoList;
};

// To edit a task in the list
function editTask() {
  let editIndex = Number(prompt("Enter the index of the task to edit"));
  if (!taskExists(editIndex)) {
    console.log("Task with that index does not exist");
    return toDoList;
  }
  let newTask = prompt("Enter the new task");
  toDoList = toDoList.map(function (task, todoIndex) {
    if (todoIndex == editIndex) {
      task.task = newTask;

    };
    return task
  });

  console.log("task", editIndex, "has been edited to:", newTask);
  console.log(toDoList);
  return toDoList;
};



// To clear all tasks from the list
function clearAllTasks() {
  console.log("Clearing all tasks");
  toDoList = [];
  console.log(toDoList);
  return toDoList;
};


//print the toDoList
function printAllTasks() {
  console.log('Printing all tasks');
  if (toDoList.length == 0) {
    console.log("To Do List is empty");
  };

  toDoList.forEach(function (task, index) {
    const indexNumber = index + 1;
    console.log(indexNumber, ":", task.task, "- Completed:", task.completed);
  });
};


// toggle the completed status of a task
function toggleComplete() {

  let indexToToggle = Number(prompt("Enter the index to toggle completion"));
  if (!taskExists(indexToToggle)) {
    console.log("Task with that index does not exist");
    return toDoList;
  }
  const taskIsCompleted = toDoList[indexToToggle].completed;
  console.log("Toggled completion for task", indexToToggle);
  if (taskIsCompleted) {
    toDoList[indexToToggle].completed = false;
  } else {
    toDoList[indexToToggle].completed = true;
  }
  console.log("updated toDoList:", toDoList);
  return toDoList;
};

// Completion status
function isComplete() {
  let indexToCheck = Number(prompt(" Enter an index to check completion status"));
  if (!taskExists(indexToCheck)) {
    console.log("Task with that index does not exist");
    return toDoList;
  }
  return toDoList[indexToCheck].completed;
};

//print completed tasks
function printCompletedTasks() {
  const completedTasks = toDoList.filter(function (task) {
    return task.completed;
  })

  console.log("Complete Tasks:", completedTasks);
}

// print incomplete tasks 
function printIncompletedTasks() {
  const incompletedTasks = toDoList.filter(function (task) {
    return !task.completed;
  })

  console.log("Incomplete Tasks:", incompletedTasks);
}


function createMultipleTasks() {
  const numTasks = Number(prompt("Enter the number of tasks to create"));
  for (let i = 0; i < numTasks; i++) {
    addTask();
  }
}

createMultipleTasks(); // creates multiple tasks
removeTask();// removes a task from the list
editTask();// edits task from the list
printAllTasks();// prints all task 
toggleComplete();// toggles a task's completion status
isComplete();// checks if a task is complete
printCompletedTasks();// prints completed tasks
printIncompletedTasks();// prints incomplete tasks
clearAllTasks();// clears all task