import styles from "./css/taskPriority.module.css";

interface PriorityProps {
  priority: string;
}

const Priority = ({ priority }: PriorityProps) => {
  const getPriorityClass = (priority: string) => {
    switch (priority) {
      case "LOW":
        return styles.low;
      case "MEDIUM":
        return styles.medium;
      case "HIGH":
        return styles.high;
      case "VERY_HIGH":
        return styles.veryHigh;
      default:
        return styles.default;
    }
  };

  const labelMap: Record<string, string> = {
    LOW: "Baixa Prioridade",
    MEDIUM: "Média Prioridade",
    HIGH: "Alta Prioridade",
    VERY_HIGH: "Altíssima Prioridade",
  };

  const text = labelMap[priority] || "Não definida";

  return (
    <div className={`${styles.priorityBox} ${getPriorityClass(priority)}`}>
      <p>{text}</p>
    </div>
  );
};

export default Priority;
