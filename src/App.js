
import './App.css';
import { Route,Routes,Link } from 'react-router-dom';
import Hello from './Hello';
import NotFound from './NotFound'
import Home from './Home';
import PostsList from './PostsList';
import PostDetails from './PostDetails';
import { postsContext } from './contexts/postsContext';
function App() {
  
  let postData=[
    {
        id:1,
        title:"Hello World",
        body:"Loremkldshxjvgydsgjdsgvgdjsdgvdxvklh",

    
    
    },
     {
        id:2,
        title:"Hello Seconed Post",
        body:"Loremkldshxjvgydsgjdsgvgdjsdgvdxvklh",

    
    
    },
     {
        id:3,
        title:"Third Post World",
        body:"Loremkldshxjvgydsgjdsgvgdjsdgvdxvklh",

    
    
    }
]
 
  
  return (
    <postsContext.Provider value={postData}>
    <div className="App">
      <div style={{fontSize:"30px"}}>
        <Link to="/home">
                <button style={{fontSize:"30px"}}>Home</button>

        </Link>
        <Link to="/hello"> 
                <button style={{fontSize:"30px"}}>Hello</button>

        </Link>
        <Link to="/Posts">
                <button style={{fontSize:"30px"}}>Posts</button>
        </Link>
        

      
      </div>
      <Routes>
        <Route path="/hello" element={<Hello/>}/>
        <Route path="/Posts" element={<PostsList/>}/>
        <Route path="/home" element={<Home/>}/>
        
         <Route path="/postDetails/:postId" element={<PostDetails/>}/>
      <Route path="*" element={<NotFound/>}></Route>
      </Routes>

      
      </div>
    </postsContext.Provider>
  );
  
}



export default App;
