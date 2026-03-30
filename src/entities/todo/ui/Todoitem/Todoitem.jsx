import { memo, useContext } from "react";
import { TasksContext } from "@/entities/todo/model/TasksContext";
import RouterLink from "@/shared/ui/RouterLink";
import { highlightCaseInsensitive } from "@/shared/utils/hightlight";
import styles from "./TodoItem.module.scss";

const Todoitem = (props) => {
  const { className, id, title, isDone } = props;

  const {
    firstIncompliteTaskRef,
    firstIncompliteTaskID,
    deleteTask,
    toggleTaskComplete,
    desappearingTaskId,
    appearingTaskId,
    searchQuery,
  } = useContext(TasksContext);

  const hightlightedTitle = highlightCaseInsensitive(title, searchQuery);

  return (
    <li
      className={`
          ${styles.todoItem} 
          ${className} 
          ${desappearingTaskId === id ? styles.isDisappearing : ""}
          ${appearingTaskId === id ? styles.isAppearing : ""}
          `}
      ref={id === firstIncompliteTaskID ? firstIncompliteTaskRef : null}
    >
      <input
        className={styles.checkbox}
        id={id}
        type="checkbox"
        checked={isDone}
        onChange={(event) => toggleTaskComplete(id, event.target.checked)}
      />
      <label className={`${styles.label} visually-hidden`} htmlFor={id}>
        {title}
      </label>
      <RouterLink to={`tasks/${id}`} aria-label="Task detail page">
        <span dangerouslySetInnerHTML={{ __html: hightlightedTitle }} />
      </RouterLink>
      <button
        className={styles.deleteButton}
        aria-label="Delete"
        title="Delete"
        onClick={() => deleteTask(id)}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M15 5L5 15M5 5L15 15"
            stroke="#757575"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </li>
  );
};

export default memo(Todoitem);
