import { Link } from "react-router-dom";
import "../css/NavBar.css"




function NavBar({setIsChatOpen}) {


    function handleClick(){
        console.log("jai ho ")
        setIsChatOpen(previousValue => !previousValue);

    }

    


    return <nav className="navbar">
        <div className="navbar-brand">
            <Link to="/">RecomAI</Link>
        </div>
        <div className="navbar-links">

            <button className="ai-btn" onClick={handleClick}>AI</button>

            <Link to="/" className="nav-link">Home</Link>
            <Link to="/favorites" className="nav-link">Favorites</Link>
        </div>
    </nav>
}

export default NavBar