"use client";

import { useCallback } from "react";

import { GamePanel, HistoryPanel, MembersPanel, ResultPanel } from "@/components";

import styles from "./page.module.scss";

const dummyMembers = [
  { id: "1", name: "John Doe", },
  { id: "2", name: "Alice", },
  { id: "3", name: "Bob", },
  { id: "5", name: "Julio V. Gambuto", },
  { id: "4", name: "Rahul", },
];

const dummyHistory = [
  { id: "fdslk", winner: "Rahul", members: 7, datetime: new Date(2026, 2, 24, 12, 45).toUTCString() },
  { id: "fs", winner: "Julio Vincent Gambuto", members: 11, datetime: new Date(2026, 2, 24, 12, 22).toUTCString() },
  { id: "fdsliorek", winner: "Rahul", members: 5, datetime: new Date(2026, 2, 24, 11, 50).toUTCString() },
  { id: "ure", winner: "John Doe", members: 7, datetime: new Date(2026, 2, 24, 11, 17).toUTCString() },
];

const dummyResult = [
  { id: "3", name: "Bob", score: 96, input: "random" },
  { id: "2", name: "Alice", score: 87, input: "unexpected" },
  { id: "5", name: "Julio V. Gambuto", score: 85, input: "go" },
  { id: "4", name: "Rahul", score: 54, input: "intellectual" },
  { id: "1", name: "John Doe", score: 33, input: "happy" },
];

const dummyWords = ["Word 1", "Word 2"];

type Room = {
  id: string;
  rounds?: number;
  roundDuration?: number;
  games: {
    id: number;
    players: string[];
    result?: {}[];
    // round
  }[];
};

function Page() {
  // VIEWS
  // + join ui [name input, go btn]
  // + waiting for join request accept ui []
  // + game config ui on create room []
  // + waiting area ui before game start for owner []
  // + game ui []
  // + waiting area after reponse submit ui [show the players responses in chronological order with remaining time counter]
  // + result ui []
  // + show the last game result ui if game is not active []

  // SERVICES
  // + game
  // + random name

  const handleNewGame = useCallback(() => {

  }, []);

  return (
    <main className={styles.page}>
      {/* <GamePanel className={styles.game} words={dummyWords} /> */}
      <ResultPanel className={styles.game} words={dummyWords} result={dummyResult} onNewGame={handleNewGame} />
      <MembersPanel className={styles.members} members={dummyMembers} />
      <HistoryPanel className={styles.history} history={dummyHistory} />
    </main>
  );
}

export default Page;
