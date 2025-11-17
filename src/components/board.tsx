import React, { useEffect, useState } from "react";
import { getAllLists, createList} from "../api/endpoints/list";
import List from "./lists";
import styles from "./css/lists.module.css";
import modalStyles from "./css/board.module.css"; 
import { toast } from "react-toastify";
import type { List as ListType } from "../types/listType"; 


const Board = () => {
  const [lists, setLists] = useState<ListType[]>([]); 
  const [modalOpen, setModalOpen] = useState(false);
  const [listNameInput, setListNameInput] = useState("");

  // Função isolada para recarregar as listas
  const fetchLists = async () => {
    try {
      const response = await getAllLists();
      setLists(response);
    } catch (error: any) {
      console.error("Erro ao criar lista:", error);
      console.error("status:", error?.response?.status);
      console.error("response data:", error?.response?.data);
      console.error("request url:", error?.config?.url);
      toast.error("Erro ao criar lista.", { position: "top-center" });
    }
  };

  useEffect(() => {
    fetchLists();
  }, []);
  
  useEffect(() => {
    if (!modalOpen) return;
  
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setModalOpen(false);
      }
    };
  
    window.addEventListener("keydown", handleKeyDown);
  
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [modalOpen]);
  const verifySameListName = (listName: string) => {
    return lists.some(list => list.name === listName.trim());
  };

  const handleCreateList = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (listNameInput.trim() === "") {
      toast.error("Nome da lista não pode ser vazio!", { position: "top-center" });
      return;
    }

    if (verifySameListName(listNameInput)) {
      toast.error("Já existe uma lista com esse nome!", { position: "top-center" });
      return;
    }

    try {
      const newList = { name: listNameInput.trim() };
      await createList(newList);
      setListNameInput("");
      setModalOpen(false);
      await fetchLists();
      toast.success("Lista criada com sucesso!");
    } catch (error) {
      console.error(error);
      toast.error("Erro ao criar lista.", { position: "top-center" });
    }
  };

  return (
    <div className={styles.boardContainer}>
      {lists.map((list) => (
        <List key={list.id} list={list} refetchLists={fetchLists} />
      ))}

      <div className={modalStyles.newListBtnWrapper}>
        <button
          onClick={() => setModalOpen(true)}
          className={modalStyles.newListBtn}
        >
          <span className={modalStyles.plusIcon}>+</span>
          Nova Lista
        </button>
      </div>

      {modalOpen && (
        <div className={modalStyles.modalBackdrop} onClick={() => setModalOpen(false)}>
          <div
            className={modalStyles.modalContent}
            onClick={e => e.stopPropagation()}
          >
            <button
              onClick={() => setModalOpen(false)}
              className={modalStyles.closeButton}
            >
              &times;
            </button>
            <h2 className={modalStyles.modalTitle}>Criar Lista</h2>
            <label className={modalStyles.modalLabel}>Nome da Lista:</label>
            <input
              type="text"
              className={modalStyles.modalInput}
              value={listNameInput}
              onChange={e => setListNameInput(e.target.value)}
              autoFocus
            />
            <button
              onClick={handleCreateList}
              className={modalStyles.saveButton}
            >
              Criar Lista
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Board;