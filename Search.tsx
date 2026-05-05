import { useState } from "react";

export default function Search() {
  const animals = ["dog", "cat", "cat nap", "dog shit"];
  const [searchedAnimal, setSearchAnimal] = useState(["ayy"]);
  const changeHandler = () => {
    //animals.filter((x) => x);
    //setSearchAnimal((prevItems) => [...prevItems, "cat shit"]);
    setSearchAnimal((prevItems) => [...prevItems, animals]);

    console.log("changing");
  };
  const clickHandler = () => console.log("clicked");
  return (
    <>
      <h1>Search</h1>

      <input
        onChange={changeHandler}
        onClick={clickHandler}
        type="text"
        id="search"
        name="search"
        placeholder="Search"
      />

      <p>{searchedAnimal}</p>
    </>
  );
}
