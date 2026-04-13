import { useContext } from "react";
import { CounterContext } from "../context/CounterContext";

const Tambah = () => {
  const { tambah } = useContext(CounterContext);
  return <button onClick={tambah}>Tambah</button>;
};

export default Tambah;