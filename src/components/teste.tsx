import React, { useEffect, useState } from "react";
import { updateTask, deleteTask } from "../api/endpoints/task";
import { toast } from "react-toastify";
import styles from "./css/taskCreate.module.css";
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

  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setNameInput(name);
      setDescriptionInput(description ?? "");
      setPriorityInput(priority);
      setDateInput(expectedFinishDate ? expectedFinishDate.toISOString().split("T")[0] : "");
      setConfirmDelete(false);
    }
  }, [isOpen, name, description, priority, expectedFinishDate]);

  const buildDateAtMidnightLocal = (yyyyMmDd: string) => {
    const [year, month, day] = yyyyMmDd.split("-").map(Number);
    return new Date(year, month - 1, day, 0, 0, 0);
  };

  const closeModal = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    onClose();
  };

  const handleUpdateTask = async () => {
    try {
      const parsedDate = dateInput ? buildDateAtMidnightLocal(dateInput) : null;

      const updateDto: Partial<Task> = {
        name: nameInput,
        description: descriptionInput,
        priority: priorityInput,
        expectedFinishDate: parsedDate,
        finished,
      };

      await updateTask(listId, id, updateDto);

      onUpdateTask(nameInput, descriptionInput, priorityInput, parsedDate ?? undefined);

      await refetchLists();
      toast.success("Tarefa atualizada!", { position: "top-right", autoClose: 2000 });
      onClose();
    } catch (err: any) {
      console.error("Erro ao atualizar tarefa:", err);
      toast.error("Erro ao atualizar a tarefa.", { position: "top-right", autoClose: 4000 });
    }
  };

  const handleDeleteTask = async () => {
    try {
      await deleteTask(listId, id);
      await refetchLists();
      toast.success("Tarefa excluída!", { position: "top-right", autoClose: 2000 });
      onClose();
    } catch (err: any) {
      console.error("Erro ao excluir tarefa:", err);
      toast.error("Erro ao excluir a tarefa.", { position: "top-right", autoClose: 4000 });
    }
  };

  if (!isOpen) return null;

  return (
    <div className={`${styles.modalFixed} ${isOpen ? styles.visible : styles.hidden}`}>
      <div className={styles.backdrop} onClick={closeModal}></div>
      <div className={`${styles.drawer} ${isOpen ? styles.drawerOpen : styles.drawerClosed}`}>
        <button onClick={closeModal} className={styles.closeButton}>
          <img src="public/BsArrowBarRight.svg" alt="Exit" />
        </button>

        <input
          className={styles.taskTitleInput}
          placeholder="Nome da tarefa"
          value={nameInput}
          onChange={(e) => setNameInput(e.target.value)}
          maxLength={80}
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
            />
          </div>

          <div className={styles.fieldGroup}>
            <label className={styles.fieldLabel}>Prioridade:</label>
            <select
              className={`${styles.fieldInput} ${styles.default}`}
              value={priorityInput}
              onChange={(e) => setPriorityInput(e.target.value)}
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
        />

        <div className={styles.dividerLine} />

        <div className={styles.buttonRow}>
          <button onClick={handleUpdateTask} className={styles.saveButton}>
            Salvar
          </button>


          {!confirmDelete ? (
            <button
              onClick={() => setConfirmDelete(true)}
              className={`${styles.deleteBtn} ${styles.deleteBtnUpdate}`}
              type="button"
            >
              Excluir
            </button>
          ) : (
            <div className={styles.confirmRow}>
              <button
                onClick={() => setConfirmDelete(false)}
                className={`${styles.cancelBtn}`}
                type="button"
              >
                Cancelar
              </button>
              <button
                onClick={handleDeleteTask}
                className={`${styles.deleteBtn} ${styles.deleteBtnConfirm}`}
                type="button"
              >
                Confirmar exclusão
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TaskUpdateModal;