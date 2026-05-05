import { useEffect, useState } from "react";

const FilteredData = () => {
  const [searchValue, setSearchValue] = useState("test");
  const names = ["ron", "ria", "andrew", "shit"];
  const nameData = names.filter((name) => {
    const matchesSearch = name
      .toLowerCase()
      .includes(searchValue.toLowerCase());
    return matchesSearch;
  });

  //  const [searchValue, setSearchValue] = useState("test");
  return (
    <>
      <input
        type="text"
        name="search"
        id="search"
        value={searchValue}
        onChange={(e) => setSearchValue(e.target.value)}
        placeholder="Search"
      />

      {nameData.length > 0 ? nameData.map((x) => x) : searchValue}
    </>
  );
};

export default FilteredData;
