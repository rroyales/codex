// change this to shadcn

// images that will scroll and disappear

export default function BoxImage(props){ 
  const count = 10;
  const test = [1,2,3,4,5,6]
  // use id instead of index(could change) if coming from API 
  const arrTest = [{id: 1, name: "Ronald", age: 50},
                    {id: 2, name: "Ria", age: 15}];
 return(<>

       <h1>{props.name}</h1>
       <h2>{props.user.email}</h2>
       ////////////////
       {props.users.map((user, index)=>(<h1 key={index}>{user.name}</h1>))}

        /////////////////




       <p>{test.map((x)=>(x))}</p>

     <ul> object array
        {
           arrTest.map((value,index) => (
                <li key={index + 1} > {value.name} {index + 1}  </li>
                ) )}



                   <h2> better way by using ID </h2>
    




</ul>


<ul>


         { arrTest.map((value)=>(
               <li key={value.id}> {value.name}  <span/> {" "}{value.age} </li>  
       

         ))


         }                    


         
       

    </ul>

     </>
)}
