import "./footer.css";
function Footer() {
    return (
        <footer>
                <div className="footer-content">
                    <div className="footer-left">
                        <h3>Catalyst</h3>
                        <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Vero, error.</p>
                    </div>
                    <div className="footer-link">
                        <div>
                        <h4>RESOURCES</h4>
                        <ul>
                            <li><a href="#">Documentation</a></li>
                            <li><a href="#">API Reference</a></li>
                            <li><a href="#">Blog</a></li>
                            <li><a href="#">Contact</a></li>
                        </ul>
                        </div>
                        <div>
                            <h4>SUPPORT</h4>
                            <ul>
                                <li><a href="#">Help Center</a></li>
                                <li><a href="#">Community Forums</a></li>
                                <li><a href="#">Status</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4>CONNECT</h4>
                            <ul>
                                <li><a href="#">Twitter</a></li>
                                <li><a href="#">LinkedIn</a></li>
                                <li><a href="#">GitHub</a></li>
                            </ul>
                        </div>
                    </div>
                </div>
        </footer>
    );
}
export default Footer;