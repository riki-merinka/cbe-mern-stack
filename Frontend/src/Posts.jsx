import { useEffect,useState } from "react"
// import axios from "axios"
import {Trash2, X, }from "lucide-react"
import { Pencil } from "lucide-react"
import {Save } from "lucide-react"
import {Api} from "./Lib/Api"
function Post() {
    const [posts,setPost]=useState([
        {id:1,title:"title one",body:"body one"},
        {id:2,title:"title two",body:"body two"}


    ])
        const [loding,setLoding]=useState(false)
        const [error,setError]=useState(null)
    const [selectedId,setSelectedId]=useState(null)
    const [selectedTitle,setSelectedTitle]=useState(null)
    useEffect(()=>{
       const fetchPosts=async()=>{
        try {
            setLoding(true)
       const response=await Api.get("/posts/200")
       console.log(response.posts)
       setPost([...response.data])
       setLoding(false)
        } catch (error) {
           setError(error.message) 
           setLoding(false)
        }
    }
    fetchPosts()
    },[])

     console.log(setSelectedId)
     const handleEdit= ()=> {
        setPosts(prev=>
            prev.map(post=>
                post.id===selectedId
                ?{...post,title:selectedTitle}
                :post
            )
        )
       setSelectedId(null)
       setSelectedTitle(null) 
     }
     console.log(posts)
     const handleCancel=()=>{
       setSelectedId(null)
       setSelectedTitle(null)  
     }
    
  return (
    <div>
     {loding==true?<>Loding...</>: error==null?<table border={1} cellSpacing={0}>
        <thead>
            <tr>
                <th>Title</th>
                <th>Action</th>
            </tr>
        </thead>
        <tbody>
            {posts.map((post,index)=>{
                return(
                    <tr key={index}>
                        <td>{post.id ==selectedId ? <input type="text" onChange={(e)=>setSelectedTitle(e.target.value)}
                        value={selectedTitle}/> : <span>{post.title}</span>}</td>
                        <td>
                            {post.id!=selectedId?<>
                            <Pencil onClick={()=>{
                               selectedId(post.id)
                               selectedTitle(post.title)
                            } }></Pencil>
                            <Trash2/>
                            </>:<><save onClick={handleEdit} /><X onClick={handleCancel} /></>}
                            </td>
                            </tr>
                )          
            })}
        </tbody>
      </table>:<span>{error}</span>}
 </div>

  )
}

export default Post