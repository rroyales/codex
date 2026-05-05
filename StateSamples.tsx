import { useState } from "react";

const StateSamples = () => {
   const [inputValue, setInputValue] = useState("");
   const [addValue, setAddValue] = useState<string[]>([]);
   const addValueHandler = () =>{
       if(inputValue.trim() === " ") return;
       //setAddValue(prev => [...prev, "fdfds"])
       setAddValue(prevItems => [...prevItems, inputValue]);
       setInputValue(" "); 
    }

    return ( <>

       <input
         value={inputValue}
         placeholder="add to array..."
         onChange={(e)=>setInputValue(e.target.value)}
       />
       <button
        onClick={addValueHandler} 
       >
        
        Add
        
        </button>
    {inputValue} <span>fds</span> {addValue}
    </> )
}
 
export default StateSamples;