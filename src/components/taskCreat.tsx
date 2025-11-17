import { useState, useEffect } from "react";
import { createTask } from "../api/endpoints/task";
import { Bounce, toast } from "react-toastify";
import styles from "./css/taskCreate.module.css";
import type { Task } from "../types/taskType"; 

type CreateTaskModalProps = {
  listId: number; 
  refetchLists: () => Promise<void>;
  isOpen: boolean;
  onClose: () => void;
};

const CreateTaskModal = ({
  listId,
  refetchLists,
  isOpen,
  onClose,
}: CreateTaskModalProps) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("");
  const [date, setDate] = useState("");

  const [isMobile, setIsMobile] = useState<boolean>(
    typeof window !== "undefined" ? window.innerWidth <= 768 : false
  );
  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", onResize);
    onResize();
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    if (isOpen && isMobile) {
      document.body.classList.add("hide-navbar");
    } else {
      document.body.classList.remove("hide-navbar");
    }
  
    return () => document.body.classList.remove("hide-navbar");
  }, [isOpen, isMobile]);

  useEffect(() => {
    if (!isOpen) return;

    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [isOpen, onClose]);

  const buildDateAtMidnightLocal = (yyyyMmDd: string) => {
    const [year, month, day] = yyyyMmDd.split("-").map(Number);
    return new Date(year, month - 1, day, 0, 0, 0);
  };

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

  const handleCreateTask = async () => {
    try {
      // validações simples
      if (title.trim() === "") {
        toast.error("O título da tarefa não pode ser vazio.", { position: "top-center" });
        return;
      }

      // validação simples para garantir que listId é um number válido
      if (typeof listId !== "number" || Number.isNaN(listId)) {
        console.error("listId inválido:", listId);
        toast.error("Erro interno: listId inválido.", { position: "top-center" });
        return;
      }

      const parsedDate: Date | null = date !== "" ? buildDateAtMidnightLocal(date) : null;

      const newTaskBody: Partial<Task> = {
        name: title,
        description,
        priority,
        expectedFinishDate: parsedDate, // Date | null conforme Task
        finished: false,
      };

      console.log("Chamando createTask com:", { listId, body: newTaskBody });

      await createTask(listId, newTaskBody);

      onClose();
      setTitle("");
      setDate("");
      setDescription("");
      setPriority("");
      await refetchLists();
      toast.success("Tarefa criada com sucesso!");
    } catch (err: any) {
      console.error("Erro ao criar tarefa:", err);
      console.error("request url:", err?.config?.url);
      console.error("response:", err?.response?.data);
      toast.error("Erro ao criar a tarefa. Verifique os campos.", {
        position: "top-center",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        progress: undefined,
        theme: "light",
        transition: Bounce,
      });
    }
  };

  return (
    <div className={`${styles.modalFixed} ${isOpen ? styles.visible : styles.hidden}`}>
      <div className={styles.backdrop} onClick={onClose}></div>
      <div className={`${styles.drawer} ${isOpen ? styles.drawerOpen : styles.drawerClosed}`}>
        <button onClick={onClose} className={styles.closeButton}>
          <img src="/BsArrowBarRight.svg" alt="Exit" />
        </button>

        <button
          onClick={onClose}
          className={styles.mobileCloseAboveTitle}
          aria-label="Fechar"
          type="button"
          style={{ display: isMobile && isOpen ? "inline-flex" : "none" }}
        >
          <img src="/BsArrowBarRight.svg" alt="Exit" />
        </button>

        {/* Task Title */}
        <input
          className={styles.taskTitleInput}
          placeholder="Titulo da Tarefa"
          value={title}
          onChange={e => setTitle(e.target.value)}
          maxLength={80}
        />

        {/* Divider */}
        <div className={styles.dividerLine} />

        {/* Data de conclusão e Prioridade em coluna */}
        <div className={styles.fieldCol}>
          <div className={styles.fieldGroup}>
            <label className={styles.fieldLabel}>Data de conclusão:</label>
            <input
              type="date"
              className={styles.fieldInput}
              value={date}
              onChange={e => setDate(e.target.value)}
            />
          </div>
          <div className={styles.fieldGroup}>
            <label className={styles.fieldLabel}>Prioridade:</label>
            <select
              className={`${styles.fieldInput} ${getPriorityClass(priority)}`}
              value={priority}
              onChange={e => setPriority(e.target.value)}
            >
              <option value="">Selecione</option>
              <option value="LOW" className={styles.low}>Baixa Prioridade</option>
              <option value="MEDIUM" className={styles.medium}>Média Prioridade</option>
              <option value="HIGH" className={styles.high}>Alta Prioridade</option>
              <option value="VERY_HIGH" className={styles.veryHigh}>Altíssima Prioridade</option>
            </select>
          </div>
        </div>

        {/* Divider */}
        <div className={styles.dividerLine} />

        {/* Descrição */}
        <label className={styles.descLabel}>Descrição da tarefa</label>
        <textarea
          className={styles.descInput}
          placeholder="Descrição da tarefa"
          value={description}
          onChange={e => setDescription(e.target.value)}
          maxLength={400}
        />

        {/* Salvar */}
        <button className={styles.saveButton} onClick={handleCreateTask}>
          Salvar
        </button>
      </div>
    </div>
  );
};

export default CreateTaskModal;