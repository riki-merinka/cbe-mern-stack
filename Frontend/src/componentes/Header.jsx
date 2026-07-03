import { NavLink } from "react-router-dom"
function Header(props){
  console.log(props.text)
  return (
    <header style={{backgroundColor:"yellow",display:"flex",paddingLeft:"20px",paddingRight:"20px",justifyContent:"space-between"}}>
        <div>Logo</div>
        <div>
          <nav style={{display:"flex",gap:"1.2rem",}}>
            <NavLink to="/">Home</NavLink>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/about">Contact</NavLink>
            <NavLink to="/Login">Login</NavLink>
          </nav>
        </div>
        
    </header>
)
}
export default Header