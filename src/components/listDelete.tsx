import React, { useEffect } from "react";
import { deleteList } from "../api/endpoints/list";
import { toast } from "react-toastify";
import styles from "./css/listDelete.module.css";

interface DeleteListModalProps {
  listId: number;
  listName: string;
  onClose: () => void;
  refetchLists: () => Promise<void>;
}

const DeleteListModal: React.FC<DeleteListModalProps> = ({
  listId,
  listName,
  onClose,
  refetchLists,
}) => {

  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  const handleDelete = async () => {
    try {
      await deleteList(listId);
      await refetchLists();
      toast.success(`Lista "${listName}" excluída com sucesso!`, {
        position: "top-right",
        autoClose: 2500,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        theme: "dark",
      });
    } catch (error) {
      toast.error("Erro ao excluir a lista.", {
        position: "top-right",
        autoClose: 2500,
        theme: "dark",
      });
    }
    onClose();
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <button
          onClick={onClose}
          className={styles.closeButton}
          aria-label="Fechar"
        >
          &times;
        </button>

        <h2 className={styles.title}>
          Tem certeza que deseja deletar a lista{" "}
          <span className={styles.listName}>{listName}</span>?
        </h2>

        <h2 className={styles.textobottom}>
          Essa ação não é reversível.
        </h2>

        <button
          onClick={handleDelete}
          className={styles.deleteBtn}
        >
          <img src="./delete.png" alt="Excluir" style={{ width: 18, height: 18 }} />
          <span>Deletar</span>
        </button>
      </div>
    </div>
  );
};

export default DeleteListModal;
