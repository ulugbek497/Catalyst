import { FaArrowRight } from "react-icons/fa";
import { FaArrowUp } from "react-icons/fa";

import "./section.css"
function Section() {
  return (
    <section>
        <div className="text">
          <h1>The analytics platform</h1>
          <h1>built for speed</h1>
          <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Consectetur accusantium quibusdam eum, minus temporibus tempore delectus maxime fuga atque ex!</p>
              <button className="btn-1">Start Free Trial <FaArrowRight /></button>
             <button>Watch Demo</button>
        </div>
        <div className="premium">
           <div className="content">
                <div className="premium-header">
             <ul>
                <li>Overview</li>
                <li>Funnels</li>
                <li>Retention</li>
                <li>Revenue</li>
             </ul>
             </div>
                
                    <div className="cards">
                      <div className="card">
                        <h5>Total Revenue</h5>
                        <h3>$2.4M</h3>
                         <p><FaArrowUp /> +18.2%</p>
                     </div>
                      <div className="card">
                        <h5>Total Revenue</h5>
                        <h3>$2.4M</h3>
                         <p><FaArrowUp /> +18.2%</p>
                     </div>
                      <div className="card">
                        <h5>Total Revenue</h5>
                        <h3>$2.4M</h3>
                         <p><FaArrowUp /> +18.2%</p>
                     </div>
                </div>
                
                <div className="card-info">
                    <div className="card-info-header">
                        <h1>Recent Riplines</h1>
                    </div>
                    <div className="card-info-menu">
                        <ul>
                            <li>PIPLINE</li>
                            <li>EVENTS/HR</li>
                            <li>LATENCY</li>
                            <li>UPTIME</li>
                            <li>STATUS</li>
                        </ul>
                    </div>
                     <div className="card-info-content">
                        <ul>
                            <li>Checkout Funnel</li>
                            <li>User Onboarding</li>
                            <li>Revenue Tracker</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
        <div className="text-bottom">
            <div className="box-header">
            <h2>Performance That Speaks for Itself</h2>
            </div>
            <div className="box">
            <div className="box1">
            
            <h1>42</h1><p>ms</p>
            <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Libero, praesentium?</p>
            </div>
                <div className="box2">
                    <h1>99.99</h1><p>%</p>
                    <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Libero, praesentium?</p>
                </div>
                    <div className="box3">
                        <h1>10</h1><p>X</p>
                        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Libero, praesentium?</p>
                    </div>
            </div>
        </div>

    </section>
  );
}
export default Section;