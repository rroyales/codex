import { useState } from "react";

export default function SimpleForm(){
  const [name, setName] = useState('Ronald');
  const [age, setAge] = useState(0);

  const handleSubmit = (event) => {
     event.preventDefault();
     console.log(`hi ${name} ${age}`)
  }

  return(    
    <> <h1>{name}{age}</h1>
    <form onSubmit={handleSubmit}>
      <input 
        type="text"
        value={name}
        onChange={(e)=>setName(e.target.value)}
        placeholder="Name:"
      />
       
      <input
        type="text"
        value={age}
        onChange={(e)=>setAge(e.target.value)}
        placeholder="Age:"
      />
            <button >click</button>
            
    </form>
    
    </>
)}