import "./header.css"
function Header() {
  return (
    <header>
     <header>
        <div className="logo">
              <h1>Catalyst</h1>
        </div>
        <div className="menu">
            <ul>
                <li>Performance</li>
                <li>Features</li>
                <li>Pricing</li>
                <li>FAQ</li>
            </ul>
        </div>
        <div className="btn-header">
            <button className="btn-login">Log In</button>
             <button className="btn-start-free">Start Free</button>
        </div>
     </header>
    </header>
  );
}
export default Header;