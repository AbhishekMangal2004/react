import React, { useState } from "react";

// Single Todo component
function Todo({ todo, onUpdate }) {
  return (
    <li
      style={{
        marginBottom: "10px",
        //textDecoration: todo.completed ? "line-through" : "none",
        color: todo.completed ? "green" : "black",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <span>{todo.text}</span>
      {!todo.completed && (
        <button onClick={onUpdate} back style={{ marginLeft: "10px" }} >
          Complete
        </button>
      )}
    </li>
  );
}

function TodoApp() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  const handleAddTask = () => {
    if (task.trim() === "") return;
    setTodos([...todos, { text: task, completed: false }]);
    setTask("");
  };

  const handleUpdateTask = (index) => {
    const newTodos = todos.map((todo, idx) =>
      idx === index ? { ...todo, completed: true } : todo
    );
    setTodos(newTodos);
  };

  return (
    <div style={{ padding: "20px", maxWidth: "500px", margin: "auto" }}>
      <h1>Todo App</h1>
      <div style={{ display: "flex", marginBottom: "20px" }}>
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Enter a task"
          style={{ flex: 1, padding: "10px" }}
        />
        <button onClick={handleAddTask} style={{ padding: "10px 20px" }}>
          Add
        </button>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between" }}>
        {/* Incomplete Tasks */}
        <div style={{ width: "45%" }}>
          <h2>Incomplete</h2>
          {todos.filter((todo) => !todo.completed).length === 0 && <p>No tasks</p>}
          <ul>
            {todos
              .filter((todo) => !todo.completed)
              .map((todo, index) => (
                <Todo
                  key={index}
                  todo={todo}
                  onUpdate={() => handleUpdateTask(index)}
                />
              ))}
          </ul>
        </div>

        {/* Completed Tasks */}
        <div style={{ width: "45%" }}>
          <h2>Completed</h2>
          {todos.filter((todo) => todo.completed).length === 0 && <p>No tasks</p>}
          <ul>
            {todos
              .filter((todo) => todo.completed)
              .map((todo, index) => (
                <Todo key={index} todo={todo} />
              ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default TodoApp;


// import React, { useState } from "react";
// import { TextField, Button, List, ListItem, ListItemText, Stack } from "@mui/material";

// const Todo = () => {
//   const [task, setTask] = useState("");
//   const [tasks, setTasks] = useState([]);
//   const [editIndex, setEditIndex] = useState(null);

//   // Add or update task
//   const handleAdd = () => {
//     if (task.trim() === "") return;
//     if (editIndex !== null) {
//       const updatedTasks = [...tasks];
//       updatedTasks[editIndex] = task;
//       setTasks(updatedTasks);
//       setEditIndex(null);
//     } else {
//       setTasks([...tasks, task]);
//     }
//     setTask("");
//   };

//   // Edit task
//   const handleEdit = (index) => {
//     setTask(tasks[index]);
//     setEditIndex(index);
//   };

//   // Delete task
//   const handleDelete = (index) => {
//     setTasks(tasks.filter((_, i) => i !== index));
//   };

//   return (
//     <div style={{ padding: "20px", maxWidth: "400px", margin: "auto" }}>
//       {/* Input and Add button */}
//       <Stack direction="row" spacing={2}>
//         <TextField
//           label="Enter Task"
//           variant="outlined"
//           size="small"
//           value={task}
//           onChange={(e) => setTask(e.target.value)}
//           fullWidth
//         />
//         <Button variant="contained" onClick={handleAdd}>
//           {editIndex !== null ? "Update" : "Add"}
//         </Button>
//       </Stack>

//       {/* Task List */}
//       <List>
//         {tasks.map((t, index) => (
//           <ListItem
//             key={index}
//             secondaryAction={
//               <Stack direction="row" spacing={1}>
//                 <Button
//                   variant="outlined"
//                   size="small"
//                   onClick={() => handleEdit(index)}
//                 >
//                   Edit
//                 </Button>
//                 <Button
//                   variant="outlined"
//                   color="error"
//                   size="small"
//                   onClick={() => handleDelete(index)}
//                 >
//                   Del
//                 </Button>
//               </Stack>
//             }
//           >
//             <ListItemText primary={t} />
//           </ListItem>
//         ))}
//       </List>
//     </div>
//   );
// };

// export default Todo;