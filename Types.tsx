// generics basic syntax

// function identity<T>(value: T): T {
//  return value;
//}

function getFirstElement<T>(arr: T[]):T{
    return arr[0]
} 

const arrNumber: number[] = [1,2,3];
const arrString: string[] = ["one", "two", "three"];
const passNumber:number = getFirstElement<number>(arrNumber);
const passString:string = getFirstElement<string>(arrString);

//console.log(passNumber);
//console.log(passString);

function genericType<T>(value: T):T {

   return value;
}

const aString = genericType("the value is a string");
const aNumber = genericType(10);
//console.log(aString);
//console.log(aNumber);

interface User{
  name: string;
  age: number;
  email: string;
  greet(): void;
  greeter(): void;
}// types

export default function Types(){
  const Ronald: User = {
    name: "Ronald",
    age: 50,
    email: "rroyales@gmail.com",
    greet: ()=>{
      console.log("greet works?")
    },
    greeter(){
      console.log("greeter");
      return "error"
    }  
  }
  //console.log(Ronald);
  //Ronald.greet();
  //Ronald.greeter();

 // union types can be used if an API returns 
 // a string or a number
 type Result = string | number;
 //type Shape = Circle | Triangle | Square;
 //type Color = Red | Green | Blue;
const makeError = (x: number) =>{
   console.log("error");
}
makeError("true");
type coord = {x: number; y: number;};

const square = (val: coord) =>{
  console.log("//////////////////////////");
  console.log(val.x + val.y);
}

 square({x:"string", y:60});

  const answer = (value:Result) => {
      if(typeof value === "number"){
        console.log("do something with number");
      }
      else{
        console.log("do something with string");
      }
      console.log(value);
  }
  answer("string is passed");

const testArray = (x: string[] | string) => {
    if(Array.isArray(x)){
        console.log("string array was passed")
    }
    else{
      console.log("string was passed")
    }
}
  testArray("string only");
 
 const oTyped = ({name, email, age}:
       {name:string, email: string, age: number})=>{
      

 }
 
  return(
    <>
     <h1>inside types</h1>
          
 
    </>
  )

}