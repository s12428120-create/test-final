import { Link } from "react-router-dom"
export default function NorFound(){
    return(

        <>
        <h1>404 (Not found)</h1>
        <Link to="/home">
        <button>Return Back the home bage</button>
        
        </Link>
        </>
    )
}