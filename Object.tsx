export default function Object(){
  
  //using type alias 
  type tOneUser = {id: Number; name: String; age: number;}
  const oneUser = {id: 1, name: "Ronald", age: 50}
  
  // inline type annotation
    const oTest: {id:number, name: string} = {
     id:6, name: "ROn"
  }


    return(<>
      <h1>Objects</h1>
    </>)
}