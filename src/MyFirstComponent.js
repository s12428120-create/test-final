import './First.css'
function MyFirstComponent(){
    const x =10;
    const person ={
        name:"ahamd",
        email:"yakahjag@hotmail.com"

    };
    const elmStyle = {
        backgroundColor:"red",
        fontSize:"20px",
        boxShadow:"0px 20px 10px black"
    };
  return(
    <div>

    <h1 style={elmStyle}>{person.email}Hello World {x + 10}</h1>
      <h2>{person.name}</h2>
      <h3 className={"active redBg"}>hi</h3>
      <button style={elmStyle} onClick={sayHello}>
        click me
      </button>
      <h1 className={"active redBg"}>ACTIVE</h1>
    </div>
    
  );
}
function sayHello(){
    alert("hello");
}
export default MyFirstComponent;