import { Link, useNavigate } from "react-router-dom";
import { logout } from "../services/authService";

export default function Navbar(){

    const navigate=useNavigate();

    const handleLogout=async()=>{

        await logout();

        localStorage.removeItem("token");

        navigate("/login");

    }

    return(

<nav className="navbar navbar-dark bg-dark">

<div className="container">

<Link
className="navbar-brand"
to="/dashboard">

Task Management

</Link>

<div>

<Link
to="/create-task"
className="btn btn-success me-2">

Create Task

</Link>

<button
className="btn btn-danger"
onClick={handleLogout}>

Logout

</button>

</div>

</div>

</nav>

    );

}