 import './App.css'
// import "./first.css"
// import Header from './componentes/Header.jsx'
// import Footer from './componentes/Footer.jsx'
// import Card from './componentes/card.jsx'
import Home from "./pages/Home.jsx"
// import Counter from './Hooks/Counter.jsx'
 import Login from "./pages/Login"
//  import User from "./Hooks/user"
// import Post from "./Hooks/Post"
// import ReducerCounter from "./ReducerCounter.jsx"
 import {BrowserRouter,Routes,Route} from "react-router-dom"
 import NotFound from "./NotFound"
import OtherTransfer from './pages/OtherTransfer.jsx'
import Layout from "./Layout.jsx"
// import Post from "./Posts.jsx"
// import Posts from "./Posts.jsx"
import {UserContextProvider} from "./Contexts/UserContext.jsx"
import CBETransfer from './pages/CBETransfer.jsx'
import ProtectedRoute from './ProtectedRoute.jsx'
function App() {
  return (
    // <Counter></Counter>
    // <Login></Login>
    //  <User></User>
    // <Post></Post>
    // < ReducerCounter></ReducerCounter>
    <BrowserRouter>
    <UserContextProvider>
       
    <Routes>
      <Route path="/login" element={<Login/>}></Route>
       <Route element={<ProtectedRoute/>}>
       <Route path='/*' element={
        <Layout>
          <Routes>
       
         <Route path="/Home" element={<Home/>}></Route>
         <Route path='/CBETransfer' element={<CBETransfer/>}></Route>
         <Route path="/OtherTransfer" element={<OtherTransfer/>}></Route>
         <Route path="*" element={<NotFound/>}></Route>
         </Routes>
      </Layout> 
      }
      /> 
        </Route> 
    </Routes> 
    </UserContextProvider>
    </BrowserRouter>
    // <Layout>
    //   <div>children div element</div>
    // </Layout>
    // <Posts></Posts>
  )
  // const name="Hikma"
  //  const data=[
  //   {text:"view balance",icon:"icon1"},
  //   {text:"view transaction",icon:"icon2"},
  //   {text:"Transaction",icon:"icon3"},
  //   {text:"Bill",icon:"icon4"},

  //  ]
  //  let contacts=[
  //   {id:"02",name:"Jon",phone:"0987563412"},
  //   {id:"04", name:"Aya",phone:"0922334567"},
  //   {id:"06", name:"Dan",phone:"0919290876"}
  //  ]
  // 

//   let isLoggedIn=true
//   if(isLoggedIn==false){
//     return(
//       <div>
//         <Login/>
//       </div>
//     )
//   }
//   return(
//    <div>
//           <Home/>
//         </div>
//  ) 

//   // return (
    
    // style={{color:"green",backgroundColor:"yellow"}}
  
    // <div className='container'>
    //  {data.map((d,index)=>(<Card key={index} text={d.text}></Card>))}
    // </div>
    // <div className='contact'>
    //  {contacts.map((contact,index)=>(<div key={index} text={contact.name}></div>))}       
      {/* <button onClick={()=>handleClick()}>click me</button>
      <input onChange={handleChange} type='text' placeholder='Name'></input>
       <input onChange={handleChange} type='text' placeholder='passward'></input> */}
       {/* <form onSubmit={handleSubmit}>
        <input type="email" placeholder='email'><input/>
       <div> <input type="passward" placeholder='Passward'><input/></div>
            <div> <button>Login</button></div>
        </form>  */}
        {/* <header>
          <a href="#">Store</a>
        </header> */}
        
        {/* <div>
          {isLoggedIn?"Welcome":"Please login first"}
          {error && <small>invalid pin</small>}
        </div> */}
// </div>
  // )  
}

export default App
