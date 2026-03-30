import { useRef } from "react";

const useIncompliteTaskScroll = (tasks) => {
  const firstIncompliteTaskRef = useRef(null);
  const firstIncompliteTaskID = tasks.find(({ isDone }) => !isDone)?.id;

  return {
    firstIncompliteTaskRef,
    firstIncompliteTaskID,
  };
};

export default useIncompliteTaskScroll;
