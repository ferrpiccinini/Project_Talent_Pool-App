import styles from "./css/taskDone.module.css";
import type { Task } from "../types/taskType";
import { useState, useEffect } from "react";

type TaskDoneProps = {
  task: Task;
  onStatusChange?: (status: "completed" | null) => void;
};

const TaskDone: React.FC<TaskDoneProps> = ({ task, onStatusChange }) => {
  const [done, setDone] = useState(task.finished || false);

  const onToggleDone = (e: React.MouseEvent) => {
    e.stopPropagation(); //impede de abrir o modal da task
    setDone((prev) => !prev);
  };

  useEffect(() => {
    onStatusChange?.(done ? "completed" : null);
  }, [done, onStatusChange]);

  useEffect(() => {
    setDone(task.finished || false);
  }, [task.finished]);

  return (
    <button
      className={`${styles.doneButton} ${done ? styles.completed : ""}`}
      onClick={onToggleDone}
      type="button"
    >
      <img
        src={done ? "./checked.svg" : "./check.svg"}
        className={styles.icon}
        alt={done ? "Finalizada" : "Finalizar"}
      />
      <span className={done ? styles.doneText : styles.toDoText}>
        {done ? "Finalizada" : "Finalizar"}
      </span>
    </button>
  );
};

export default TaskDone;
