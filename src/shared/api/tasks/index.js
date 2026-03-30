import localAPI from "./local";
import serverAPI from "./server";

const isLocal = import.meta.env.VITE_STATIC_BACKEND === "true";

const TasksAPI = isLocal ? localAPI : serverAPI;

export default TasksAPI;
