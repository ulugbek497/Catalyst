import "./pricing.css";
function Pricing() {
    return (
        <div className="pricing">
            <div className="text-pricing">
                <h1>Simple, transparent pricing</h1>
                <button>Monthly</button>
                <button>Yearly</button>
            </div>
            <div className="pricing-cards">
                <div className="pricing-card">
                    <h2>Starter</h2>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
                    <h1>$22</h1>
                    <p>per seat/month</p>
                    <button>Get Started</button>
                     <ul>
                        <li>Up to 5 team members</li>
                        <li>1 billion events/month</li>
                        <li>7-day data retention</li>
                        <li>Community support</li>
                     </ul>
                </div>
                <div className="pricing-card">
                    <h2>Pro</h2>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
                    <h1>$75</h1>
                    <p>per seat/month</p>
                    <button>Get Started</button>
                     <ul>
                        <li>Up to 5 team members</li>
                        <li>1 billion events/month</li>
                        <li>7-day data retention</li>
                        <li>Community support</li>
                     </ul>
                </div>
                <div className="pricing-card">
                    <h2>Enterprise</h2>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
                    <h1>$375</h1>
                    <p>per seat/month</p>
                    <button>Get Started</button>
                     <ul>
                        <li>Up to 5 team members</li>
                        <li>1 billion events/month</li>
                        <li>7-day data retention</li>
                        <li>Community support</li>
                     </ul>
                </div>
            </div>
        </div>
    );
}
export default Pricing;