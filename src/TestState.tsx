import { useState } from "react";

export default function TestState() {
  const [value, setValue] = useState(0);

  const addByClick = () => {
    setValue((prev) => prev + 1);
  };
  const minusByClick = () => {
    setValue((prev) => prev - 1);
  };

  const color = ["red", "green", "black"];
  const [arrayValue, setArrayValue] = useState([]);
  const [keySearch, setKeySearch] = useState("");
  const arrayHandler = () => {
    console.log("search result");
  };

  return (
    <>
      <h1>regular state</h1>
      <button onClick={addByClick}>add 1</button>
      <button onClick={minusByClick}>minus 1</button>
      {value}

      <h1>Array</h1>
      <input
        id="search"
        onChange={arrayHandler}
        name="search"
        value={arrayValue}
        placeholder="Search"
      />
      {arrayValue}
    </>
  );
}
