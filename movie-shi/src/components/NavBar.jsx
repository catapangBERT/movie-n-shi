import {Link} from "react-router-dom";
import '../css/NavBar.css';
function NavBar() {
    
    return <nav className="navbar">

    
       <div className="navbar-brand">
        <Link to="/">Movie shi</Link>
       </div>

       <div className="navbar-links">
        <Link to="/" className="nav-link">Home</Link> <br />
        <Link to="/favorite" className="nav-link">Favorite</Link>
       </div>
        
    </nav>
}

export default NavBar;