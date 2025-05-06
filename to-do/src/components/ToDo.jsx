import styles from "../styles/Home.module.css";

export const ToDo = () => {
  return (
    <div className={styles.container}>
      <div className={styles.innerContainer}>
        <h1 className={styles.title}>To-Do List</h1>
        <div className={styles.form}>
          <input className={styles.item}></input>
          <button className={styles.item1}>Add</button>
        </div>
        <div className={styles.buttons}>
          <button className={styles.button1}>All</button>
          <button className={styles.button2}>Active</button>
          <button className={styles.button3}>Completed</button>
        </div>
        <div className={styles.addButtons}>
          <div className={styles.addButton}>
            <input type="checkbox" className={styles.item2}></input>
            <div></div>
            <button className={styles.button4}>Delete</button>
          </div>
        </div>
        <div className={styles.text1}>No Tasks yet. Add one above!</div>
        <div className={styles.text2}>
          Powered by <a className={styles.text3}>Pinecone Academy </a>
        </div>
      </div>
    </div>
  );
};
