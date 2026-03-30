const useTasksLocalStorage = () => {
    const savedTasks = localStorage.getItem("tasks");

    const saveTasks = (tasks) => {
    localStorage.setItem("tasks", JSON.stringify(tasks))
    }
    return {
        savedTasks: savedTasks ? JSON.parse(savedTasks) : null, // если в сейв таскс что то есть, то мы парсим эту сущность
        saveTasks,
    }
}

export default useTasksLocalStorage