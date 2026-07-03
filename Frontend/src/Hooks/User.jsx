import {useEffect,useReducer,useState} from 'react'
import axios from "axios"
import "./user.css"

function User() {
  function userReducer(state,action){
    return {user:action.payload}
  }
  const[selecteduser,dispatch]=useReducer(userReducer,{user:null})
  const [users,setUsers]=useState([])
  // applay side effect
  useEffect(
    ()=>{
      // api using axios restfull api
  async function fetchUsers(){
        const response=await axios.get("https://jsonplaceholder.typicode.com/users")
        // console.log(response.data)
        setUsers(response.data)
  }
    fetchUsers()
      
    },[]
  )
  console.log(selecteduser)
  return (
    <div className='parente'>
      <div className='contact-list'>
      {users.map((user)=>(
          <div className='contacts' onClick={()=>dispatch({type:"SELECET_USER",payload:user.name})}> 
          {/* contact 1 */}
          <div className='contact'>
            <div className='profilePic'>
              <span>{user.name[0]}</span>
            </div>
            <div className='right'>
              <div className='top'>
                <h3>{user.name}</h3>
                <span>11:00</span>
              </div>
              <div className='bottom'>Hello every one</div>
            </div>
          </div>  
          </div>
        ))}
    </div>
    <div className='display-screen'>
       {selecteduser.user==null?<span>selecte a chat to start messaging</span>:<span>{selecteduser.user}</span>}
          </div>
    </div>
  )
}
export default User
