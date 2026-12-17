import React from "react";
import styles from "../css/SearchBar.module.css";
import type { SearchBarProps } from "../types";

const SearchBar = ({ value, onChange, onSubmit }: SearchBarProps) => (
  <div className={styles.container}>
    <input
      type="text"
      className={styles.input}
      placeholder="Paste URL or Search"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      onKeyDown={(e) => {
        if (e.key === "Enter") onSubmit();
      }}
    />
    <button className={styles.button} onClick={onSubmit}>
      Search
    </button>
  </div>
);

export default SearchBar;
