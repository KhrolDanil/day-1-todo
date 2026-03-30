import { memo, useContext } from "react";
import { Todoitem, TasksContext } from "@/entities/todo";

const Todolist = (props) => {
  const { styles } = props;

  const { tasks, filteredTasks } = useContext(TasksContext);

  const hasTasks = tasks.length > 0;
  const isEmptyFilteredTasks = filteredTasks?.length === 0;

  if (!hasTasks) {
    return <div className={styles.EmptyMessage}>Нет задач</div>;
  }

  if (hasTasks && isEmptyFilteredTasks) {
    return <div className={styles.EmptyMessage}>Задач не найдено</div>;
  }

  return (
    <ul className={styles.list}>
      {(filteredTasks ?? tasks).map((task) => (
        <Todoitem
          className={styles.item}
          id={task.id}
          title={task.title}
          isDone={task.isDone}
          key={task.id}
        />
      ))}
    </ul>
  );
};

export default memo(Todolist);
