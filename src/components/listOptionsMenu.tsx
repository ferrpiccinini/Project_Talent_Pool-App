import React, { useEffect } from "react";
import styles from "./css/listOptions.module.css";

interface ListOptionsMenuProps {
  onClose: () => void;
  onEdit: (e: React.MouseEvent) => void;
  onDelete: () => void;
}

const ListOptionsMenu: React.FC<ListOptionsMenuProps> = ({ onClose, onEdit, onDelete }) => {

  // === FECHAR COM ESC ===
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <>
      {/* Backdrop para fechar ao clicar fora */}
      <div
        className={styles.backdrop}
        aria-label="Fechar opções"
        tabIndex={-1}
        onClick={onClose}
      />

      {/* Menu de opções */}
      <div
        className={styles.menu}
        role="menu"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className={styles.menuButton}
          onClick={(e) => {
            onEdit(e);
            onClose();
          }}
        >
          <img src="./edit.svg" alt="Editar" className={styles.icon} />
          <span>Editar</span>
        </button>

        <button
          type="button"
          className={`${styles.menuButton} ${styles.deleteButton}`}
          onClick={() => {
            onDelete();
            onClose();
          }}
        >
          <img src="./delete.png" alt="Excluir" className={styles.icon} />
          <span>Excluir</span>
        </button>
      </div>
    </>
  );
};

export default ListOptionsMenu;
