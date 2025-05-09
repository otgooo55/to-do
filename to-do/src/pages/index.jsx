import { Form } from "@/components/Form";
import { Task } from "@/components/Task";
import { useState } from "react";
export default function Home() {
  return null;
  // const [taskList, setTaskList] = useState([]);
  // const [filter, setFilter] = useState([])
  // const handleDelete = (id) => {
  //   const removeTaskById = taskList.filter((todo) => todo.id !== id);
  //   setTaskList(removeTaskById);
  // };
  // const toggleCheckbox = (id) => {
  //   const toggledTask = taskList.map((task) =>
  //     task.id === id ? { ...task, isCompleted: !task.isCompleted } : task
  //   );
  //   setTaskList(toggledTask);
  // };
  // const
  // return (
  //   <div
  //     style={{
  //       display: "flex",
  //       justifyContent: "center",
  //       alignItems: "center",
  //       flexDirection: "column",
  //       maxWidth: "345px",
  //       width: "100%",
  //       margin: "auto",
  //       gap: "10px",
  //     }}
  //   >
  //     <h1>ToDo List</h1>
  //     <Form setTaskList={setTaskList} taskList={taskList} />
  //     <Filter setFilter={setFilter}
  //     {taskList.map((task, id) => {
  //       return (
  //         <Task
  //           key={id}
  //           task={task}
  //           removeTaskById={handleDelete}
  //           toggleCheckbox={toggleCheckbox}
  //         />
  //       );
  //     })}
  //   </div>
  // );
}

// const onDelete = (id) => {
//   const updatedTasks = tasks.filter((task) => {
//     if (task.id === id) {
//       return false;
//     } else {
//       return true;
//     }
//   });
//   console.log(updatedTasks);
// };
// onDelete(1);

const task = {
  isComplete: true,
};

const tasks = [task, task];

const changeComplete = () => {
  task.isComplete = true;
};

const filterTasks = (filterValue) => {
  tasks.filter((task, index) => {
    console.log(task);
    console.log("index: ", index);

    // hervee filter value ni complete baival taskuudasaa isCompelte ni true- filterleh
    if (filterValue === "complete" && task.isComplete === true) {
      console.log("nuhtsul bielsen");
      return true;
    }

    if (filterValue === "active" && task.isComplete === false) {
      console.log("nuhtsul bielsen");
      return true;
    }

    if (filterValue === "all") {
      return true;
    }
  });
};

const filterValue = "active"; // 'complete', 'active'

filterTasks(filterValue);

const numbers = [1, 2];

const newNumber = numbers.map(() => {});

console.log(newNumber);
