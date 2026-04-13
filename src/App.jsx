import React from "react";
import { CounterProvider } from "./context/CounterContext";
import Display from "./components/Display";
import Tambah from "./components/Tambah";
import Kurang from "./components/Kurang";
import Reset from "./components/Reset";
import History from "./components/History";

function App() {
  return (
    <CounterProvider>
      <h1>Counter Sederhana</h1>
      <Display />
      <Tambah />
      <Kurang />
      <Reset />
      <History />
    </CounterProvider>
  );
}

export default App;