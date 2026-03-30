import { createContext, useMemo } from "react";
import useTasks from "./useTasks";
import useIncompliteTaskScroll from "./useIncompliteTaskScroll";

export const TasksContext = createContext({});

export const TasksProvider = (props) => {
  const { children } = props;

  const {
    tasks,
    filteredTasks,
    deleteTask,
    deleteAllTasks,
    toggleTaskComplete,
    newTaskTitle,
    setNewTaskTitle,
    searchQuery,
    setSearchQuery,
    newTaskInputRef,
    addTask,
    desappearingTaskId,
    appearingTaskId,
  } = useTasks();

  const { firstIncompliteTaskRef, firstIncompliteTaskID } =
    useIncompliteTaskScroll(tasks);

  const value = useMemo(
    () => ({
      tasks,
      filteredTasks,
      deleteTask,
      deleteAllTasks,
      toggleTaskComplete,
      newTaskTitle,
      setNewTaskTitle,
      searchQuery,
      setSearchQuery,
      newTaskInputRef,
      addTask,
      desappearingTaskId,
      appearingTaskId,
      firstIncompliteTaskRef,
      firstIncompliteTaskID,
    }),
    [
      tasks,
      filteredTasks,
      deleteTask,
      deleteAllTasks,
      toggleTaskComplete,
      newTaskTitle,
      setNewTaskTitle,
      searchQuery,
      setSearchQuery,
      newTaskInputRef,
      addTask,
      desappearingTaskId,
      appearingTaskId,
      firstIncompliteTaskRef,
      firstIncompliteTaskID,
    ],
  );

  return (
    <TasksContext.Provider value={value}>{children}</TasksContext.Provider>
  );
};
