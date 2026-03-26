"use client";

import { useEffect, useState } from "react";

import { Button, Input } from "@/lib/elements";

import styles from "./page.module.scss";

export default function Home() {
  const [name, setName] = useState<string>("");

  useEffect(() => {
    // todo: check localstorage for saved name, and sync
    // todo: on change 
  }, []);

  return (
    <main className={styles.page}>
      {/* enter name [fill from localstorage, if present; on change also persist in localstorage] */}
      {/* avatar [from selected set of 100 emojis] */}
      <div className={styles.card}>
        <Input
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="Enter Your Name"
          className={styles.nameInput}
        />
        <Button className={styles.btn}>{"Play"}</Button>
        <Button className={styles.btn}>{"Create Room"}</Button>
      </div>
    </main>
  );
}
