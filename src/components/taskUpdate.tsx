import React, { useEffect, useRef, useState } from "react";
import { updateTask, deleteTask } from "../api/endpoints/task";
import { toast } from "react-toastify";
import styles from "./css/taskUpdate.module.css";
import type { Task } from "../types/taskType";

type TaskUpdateModalProps = {
  isOpen: boolean;
  onClose: () => void;
  id: number;
  name: string;
  description?: string;
  priority: string;
  expectedFinishDate?: Date;
  listId: number;
  finished: boolean;
  refetchLists: () => Promise<void>;
  onUpdateTask: (
    name: string,
    description: string,
    priority: string,
    expectedFinishDate?: Date
  ) => void;
};

const ANIMATION_MS = 300;

const TaskUpdateModal: React.FC<TaskUpdateModalProps> = ({
  isOpen,
  onClose,
  id,
  name,
  description,
  priority,
  expectedFinishDate,
  finished,
  onUpdateTask,
  refetchLists,
  listId,
}) => {
  const [nameInput, setNameInput] = useState(name);
  const [descriptionInput, setDescriptionInput] = useState(description ?? "");
  const [priorityInput, setPriorityInput] = useState(priority);
  const [dateInput, setDateInput] = useState(
    expectedFinishDate ? expectedFinishDate.toISOString().split("T")[0] : ""
  );

  const [isSaving, setIsSaving] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);

  const rafRef = useRef<number | null>(null);
  const unmountTimerRef = useRef<number | null>(null);

  // detect mobile width
  const [isMobile, setIsMobile] = useState<boolean>(
    typeof window !== "undefined" ? window.innerWidth <= 768 : false
  );
  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", onResize);
    onResize();
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // 🔥 ESC handler
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;

      if (confirmDelete) {
        e.preventDefault();
        e.stopImmediatePropagation();
        setConfirmDelete(false);
        return;
      }

      if (isOpen) {
        e.preventDefault();
        e.stopImmediatePropagation();
        onClose();
      }
    };

    window.addEventListener("keydown", handleEsc, true);
    return () => window.removeEventListener("keydown", handleEsc, true);
  }, [confirmDelete, isOpen, onClose]);

  useEffect(() => {
    if (isMobile) {
      if (isOpen) {
        document.body.classList.add("hide-navbar");
      } else {
        document.body.classList.remove("hide-navbar");
      }
    }

    return () => {
      document.body.classList.remove("hide-navbar");
    };
  }, [isMobile, isOpen]);

  useEffect(() => {
    if (isOpen) {
      setMounted(true);
      setNameInput(name);
      setDescriptionInput(description ?? "");
      setPriorityInput(priority);
      setDateInput(
        expectedFinishDate ? expectedFinishDate.toISOString().split("T")[0] : ""
      );

      rafRef.current = window.setTimeout(() => {
        setOpen(true);
        rafRef.current = null;
      }, 18);

      return () => {
        if (rafRef.current) window.clearTimeout(rafRef.current);
      };
    } else {
      setOpen(false);
      if (unmountTimerRef.current) window.clearTimeout(unmountTimerRef.current);
      unmountTimerRef.current = window.setTimeout(() => {
        setMounted(false);
        unmountTimerRef.current = null;
      }, ANIMATION_MS);
      return () => {
        if (unmountTimerRef.current) window.clearTimeout(unmountTimerRef.current);
      };
    }
  }, [isOpen, name, description, priority, expectedFinishDate]);

  const buildDateAtMidnightLocal = (yyyyMmDd: string) => {
    const [year, month, day] = yyyyMmDd.split("-").map(Number);
    return new Date(year, month - 1, day, 0, 0, 0);
  };

  const handleUpdateTask = async () => {
    try {
      setIsSaving(true);
      const parsedDate = dateInput ? buildDateAtMidnightLocal(dateInput) : null;

      const updateDto: Partial<Task> = {
        name: nameInput,
        description: descriptionInput,
        priority: priorityInput,
        expectedFinishDate: parsedDate,
        finished,
      };

      await updateTask(listId, id, updateDto);
      onUpdateTask(
        nameInput,
        descriptionInput,
        priorityInput,
        parsedDate ?? undefined
      );
      await refetchLists();

      toast.success("Tarefa atualizada!", {
        position: "top-right",
        autoClose: 2000,
      });
      onClose();
    } catch (err) {
      console.error("Erro ao atualizar tarefa:", err);
      toast.error("Erro ao atualizar a tarefa.", {
        position: "top-right",
        autoClose: 4000,
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async () => {
    try {
      await deleteTask(listId, id);
      await refetchLists();
      toast.success("Tarefa excluída!", {
        position: "top-right",
        autoClose: 2000,
      });
      onClose();
    } catch (err) {
      console.error("Erro ao excluir tarefa:", err);
      toast.error("Erro ao excluir a tarefa.", {
        position: "top-right",
        autoClose: 4000,
      });
    }
  };

  const closeModal = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    onClose();
  };

  if (!mounted) return null;

  return (
    <>
      <div className={`${styles.modalFixed} ${open ? styles.visible : styles.hidden}`}>
        <div className={styles.backdrop} onClick={closeModal}></div>

        <div className={`${styles.drawer} ${open ? styles.drawerOpen : styles.drawerClosed}`}>
          <button onClick={closeModal} className={styles.closeButton}>
            <img src="/BsArrowBarRight.svg" alt="Exit" />
          </button>

          <button
            onClick={closeModal}
            className={styles.mobileCloseAboveTitle}
            aria-label="Fechar"
            type="button"
            style={{ display: isMobile && open ? "inline-flex" : "none" }}
          >
            <img src="/BsArrowBarRight.svg" alt="Exit" />
          </button>

          <input
            className={styles.taskTitleInput}
            placeholder="Nome da tarefa"
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            maxLength={80}
            disabled={isSaving}
          />

          <div className={styles.dividerLine} />

          <div className={styles.fieldCol}>
            <div className={styles.fieldGroup}>
              <label className={styles.fieldLabel}>Data de conclusão:</label>
              <input
                type="date"
                className={styles.fieldInput}
                value={dateInput}
                onChange={(e) => setDateInput(e.target.value)}
                disabled={isSaving}
              />
            </div>

            <div className={styles.fieldGroup}>
              <label className={styles.fieldLabel}>Prioridade:</label>

              <select
                className={styles.fieldInput}
                value={priorityInput}
                onChange={(e) => setPriorityInput(e.target.value)}
                disabled={isSaving}
              >
                <option value="LOW">Baixa Prioridade</option>
                <option value="MEDIUM">Média Prioridade</option>
                <option value="HIGH">Alta Prioridade</option>
                <option value="VERY_HIGH">Altíssima Prioridade</option>
              </select>
            </div>
          </div>

          <div className={styles.dividerLine} />

          <label className={styles.descLabel}>Descrição:</label>
          <textarea
            className={styles.descInput}
            placeholder="Descrição da tarefa"
            value={descriptionInput}
            onChange={(e) => setDescriptionInput(e.target.value)}
            maxLength={400}
            disabled={isSaving}
          />

          <div className={styles.dividerLine} />

          <button
            onClick={handleUpdateTask}
            className={styles.saveButton}
            disabled={isSaving}
          >
            Salvar
          </button>

          <button
            onClick={() => setConfirmDelete(true)}
            className={`${styles.deleteBtn} ${styles.deleteBtnUpdate}`}
            type="button"
            style={{ marginTop: "15px" }}
          >
            <img src="./delete.png" alt="Excluir" style={{ width: 18, height: 18 }} />
            <span>Deletar</span>
          </button>
        </div>
      </div>

      {confirmDelete && (
        <div className={styles.overlay}>
          <div className={styles.modal}>
            <button
              onClick={() => setConfirmDelete(false)}
              className={styles.closeButton2}
              aria-label="Fechar"
            >
              &times;
            </button>

            <h2 className={styles.title}>
              Tem certeza que deseja deletar a tarefa{" "}
              <span className={styles.listName}>{name}</span>?
            </h2>

            <h2 className={styles.textobottom}>Essa ação não é reversível.</h2>

            <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
              <button
                onClick={handleDelete}
                className={`${styles.deleteBtn} ${styles.deleteBtnConfirm}`}
                type="button"
              >
                <img src="./delete.png" alt="Excluir" style={{ width: 18, height: 18 }} />
                <span>Deletar</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default TaskUpdateModal;
