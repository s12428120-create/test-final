import { Route,Routes,Link } from 'react-router-dom';

function Post(){
    return(
        <div style={{
            padding:"10px",
        border:"solid teal 5px",
        margin:"25px",
       

        
        }}>
            <h2>This is post title</h2>
            <hr/>
            <p>
                This is the post body
            </p>
            
            

        </div>

    )
}
export default Post;