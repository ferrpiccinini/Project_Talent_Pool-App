import React from "react";
import styles from "./css/header.module.css";

const Header: React.FC = () => {
  return (
    <nav className={`${styles.navbar} navbar`}>
      <div className={styles.left}>
        <img className={styles.logo} src="/BsTornado.png" />
        <div className={styles.titleBox}>
          <span className={styles.titleTop}>TASKS</span>
          <span className={styles.titleBottom}>FER</span>
        </div>
      </div>

      <div className={styles.userBox}>
        <img className={styles.userPhoto} src="/user.svg" />
        <span className={styles.userText}>Fernando</span>
      </div>
    </nav>

  );
};




export default Header;
