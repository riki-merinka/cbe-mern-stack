import React,{useState, useEffect} from 'react'
import axios from 'axios'

function Post() {
    const [posts,setPosts]=useState([])
  useEffect(
    ()=>{
      async function fetchPosts(){
        const resp=await axios.get("https://jsonplaceholder.typicode.com/posts")
        setPosts(resp.data)
        // console.log(resp.data)
      }
      fetchPosts()
    },
    []
  )
 console.log(posts)
  return (
    
    <div>
        {posts.map(
            (post)=>(<div key={post.id}>{post.name}</div>)
        )}
    </div>
    
  )
}

export default Post