import { useContext } from "react";
import AddTasksForm from "@/features/add-task";
import SearchTaskForm from "@/features/search-task";
import Todoinfo from "@/features/stats";
import Todolist  from "@/entities/todo/ui/Todolist/Todolist";
import Button from "@/shared/ui/Button";
import { TasksContext } from "@/entities/todo";
import styles from "./Todo.module.scss";

const Todo = () => {
  const { firstIncompliteTaskRef } = useContext(TasksContext);

  return (
    <div className={styles.todo}>
      <h1 className={styles.title}>To Do List</h1>
      <AddTasksForm styles={styles} />
      <SearchTaskForm styles={styles} />
      <Todoinfo styles={styles} />
      <Button
        onClick={() =>
          firstIncompliteTaskRef.current?.scrollIntoView({
            behavior: "smooth",
          })
        }
      >
        Скролл к первой задаче
      </Button>
      <Todolist styles={styles} />
    </div>
  );
};

export default Todo;
