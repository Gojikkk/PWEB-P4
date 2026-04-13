import { useContext } from "react";
import { CounterContext } from "../context/CounterContext";

const Kurang = () => {
  const { kurang } = useContext(CounterContext);
  return <button onClick={kurang}>Kurang</button>;
};

export default Kurang;