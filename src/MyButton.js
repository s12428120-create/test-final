import {useState} from "react";
   let name="Ahmad"
export default function MyButton(){
  const state=useState("Ahmad")  ;
  const value=state(0);
;

    return(
        <div>
        <button onClick={buttonClicked}>Click Me </button>
        <h1> {name} </h1>
        </div>
    );
}
function buttonClicked(){
    name="Yarob";
}