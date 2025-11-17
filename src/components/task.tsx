import React, { useState } from "react";
import type { Task as TaskType } from "../types/taskType";
import styles from "./css/task.module.css";
import Priority from "./taskPriority";
import TaskDate from "./taskDate";
import type { DateStatus } from "./taskDate";
import TaskDone from "./taskDone";
import TaskUpdateModal from "./taskUpdate";

interface TaskProps {
  task: TaskType;
  listId: number;
  refetchLists: () => Promise<void>;
}

const Task: React.FC<TaskProps> = ({ task, listId, refetchLists }) => {
  const [doneStatus, setDoneStatus] = useState<"completed" | null>(
    task.finished ? "completed" : null
  );

 
  const [dateStatus, setDateStatus] = useState<DateStatus | null>(null);
  const [isUpdateOpen, setIsUpdateOpen] = useState(false);

  const appliedStatus =
    doneStatus ??
    (dateStatus
      ? (dateStatus.toLowerCase() as "near" | "mid" | "far" | "past")
      : null);

  const openUpdate = () => setIsUpdateOpen(true);
  const closeUpdate = () => setIsUpdateOpen(false);

  return (
    <>
      <div
        className={`${styles.taskItem} ${appliedStatus ? styles[appliedStatus] : ""}`}
        onClick={openUpdate}
      >
        <div className={styles.taskNav}>
          <Priority priority={task.priority} />
          <TaskDone task={task} onStatusChange={(status) => setDoneStatus(status)} />
        </div>

        <div className={styles.taskHeader}>
          <p className={styles.taskTitle}>{task.name}</p>
        </div>

        {task.description && (
          <p className={styles.taskDescription}>{task.description}</p>
        )}

        {task.expectedFinishDate && (
          <div className={styles.taskDateContainer}>
            <TaskDate
              date={task.expectedFinishDate}
              onStatusChange={(s) => setDateStatus(s)}
            />
          </div>
        )}
      </div>

      <TaskUpdateModal
        isOpen={isUpdateOpen}
        onClose={closeUpdate}
        id={task.id}
        name={task.name}
        description={task.description ?? undefined}
        priority={task.priority}
        expectedFinishDate={
          task.expectedFinishDate ? new Date(task.expectedFinishDate) : undefined
        }
        finished={task.finished}
        listId={listId}
        refetchLists={refetchLists}
        onUpdateTask={() => {}}
      />
    </>
  );
};

export default Task;
