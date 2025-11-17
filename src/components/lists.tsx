import React, { useState } from "react";
import Task from "./task";
import CreateTask from "./taskCreat";
import type { Task as TaskType } from "../types/taskType";
import styles from "./css/lists.module.css";
import ListOptionsMenu from "./listOptionsMenu";
import DeleteListModal from "./listDelete";
import { putList } from "../api/endpoints/list";
import { toast } from "react-toastify";

interface ListProps {
  list: {
    id: number;
    name: string;
    tasks: TaskType[];
  };
  refetchLists: () => Promise<void>;
}

const List: React.FC<ListProps> = ({ list, refetchLists }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showOptions, setShowOptions] = useState(false);
  const [showDeleteConfirmList, setShowDeleteConfirmList] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState(list.name);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const handleEdit = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsEditing(true);
    setShowOptions(false);
  };

  const handleDelete = () => {
    setShowDeleteConfirmList(true);
    setShowOptions(false);
  };

  const handleBlur = async () => {
    setIsEditing(false);

    if (editedName.trim() === "" || editedName === list.name) return;

    try {
      await putList(list.id, { name: editedName, tasks: list.tasks });

      toast.success("Lista atualizada com sucesso!", {
        position: "top-right",
        autoClose: 2500,
      });

      await refetchLists();
    } catch (err) {
      console.error("Erro ao atualizar lista:", err);
      toast.error("Erro ao atualizar a lista.", {
        position: "top-right",
        autoClose: 4000,
        theme: "dark",
      });
    }
  };

  return (
    <div className={styles.listCard} style={{ position: "relative" }}>
      <div className={styles.listHeader}>
        {isEditing ? (
          <input
            type="text"
            className={`${styles.listTitle} ${styles.inputMode}`}
            value={editedName}
            onChange={(e) => setEditedName(e.target.value)}
            onBlur={handleBlur}
            autoFocus
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                setIsEditing(false);
                setEditedName(list.name); // volta ao nome original
              }
            }}
          />
        ) : (
          <p className={styles.listTitle}>{list.name}</p>
        )}

        <button
          className={styles.optionsIcon}
          onClick={() => setShowOptions(true)}
          aria-label="Abrir opções da lista"
        >
          ...
        </button>
        {showOptions && (
          <ListOptionsMenu
            onClose={() => setShowOptions(false)}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )}
      </div>

      <div className={styles.tasksContainer}>
        {list.tasks.map((task) => (
          <Task 
            key={task.id} 
            task={task} 
            listId={list.id}
            refetchLists={refetchLists}
        />
        ))}
      </div>

      <footer>
        <button className={styles.newTaskButton} onClick={openModal}>
          <div className={styles.plusCircle}>+</div>
          Nova tarefa
        </button>
      </footer>

      <CreateTask
        listId={list.id}
        refetchLists={refetchLists}
        isOpen={isModalOpen}
        onClose={closeModal}
      />

      {showDeleteConfirmList && (
        <DeleteListModal
          listId={list.id}
          listName={list.name}
          onClose={() => setShowDeleteConfirmList(false)}
          refetchLists={refetchLists}
        />
      )}
    </div>
  );
};

export default List;