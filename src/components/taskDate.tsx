import React, { useEffect } from "react";
import styles from "./css/taskDate.module.css";

export type DateStatus = "NEAR" | "MID" | "FAR" | "PAST";

interface TaskDateProps {
  date?: Date;
  onStatusChange?: (status: DateStatus | null) => void;
}
const dateMap = {
  NEAR: { className: styles.near },
  MID: { className: styles.mid },
  FAR: { className: styles.far },
  PAST: { className: styles.past },
} as const;

const calculateTime = (date: Date): DateStatus => {
  const now = new Date();

  const inputData = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const actualData = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  const timeDiff = inputData.getTime() - actualData.getTime();
  const daysDiff = Math.floor(timeDiff / (1000 * 60 * 60 * 24));

  if (daysDiff < 0) return "PAST";
  if (daysDiff <= 3) return "NEAR";
  if (daysDiff <= 7) return "MID";
  return "FAR";
};

const TaskDate: React.FC<TaskDateProps> = ({ date, onStatusChange }) => {
  if (!date) return null;

  const setDate = new Date(date);
  const status = calculateTime(setDate);
  const { className } = dateMap[status];

  useEffect(() => {
    if (onStatusChange) {
      onStatusChange(status);
    }
  }, [status, onStatusChange]);

  return (
    <div className={`${styles.taskDateContainer} ${className}`}>
      <img src="./calendar.svg" alt="Calendar icon" className={styles.calendarIcon} />
      {`${setDate.getDate().toString().padStart(2, "0")} ${setDate
        .toLocaleString("en-US", { month: "short" })
        .toUpperCase()}, ${setDate.getFullYear()}`}
    </div>
  );
};

export default TaskDate;