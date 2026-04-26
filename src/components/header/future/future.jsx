import "./future.css";
import { FaChartLine } from "react-icons/fa6";
import { FiMonitor } from "react-icons/fi";
import { IoCodeOutline } from "react-icons/io5";

function Future() {
    return (
        <div className="future">
            <div className="text-future">
                <h1>Everything your data team actually needs</h1>
            </div>
            <div className="future-content">
                <div className="future-card">
                    <div className="logo-future">
                       <FaChartLine />  
                    </div>
                    <div className="text-card">
                        <h2>Real-Time Analytics</h2>
                        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Autem, suscipit corrupti ab doloremque temporibus asperiores unde magni voluptatum. Quas, iusto!</p>
                    </div>
                </div>
                <div className="future-card">
                    <div className="logo-future">
                       <FiMonitor /> 
                    </div>
                    <div className="text-card">
                        <h2>Pipeline Orchestration</h2>
                        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Autem, suscipit corrupti ab doloremque temporibus asperiores unde magni voluptatum. Quas, iusto!</p>
                    </div>
                   
                </div>
                  <div className="future-card">
                    <div className="logo-future">
                       <IoCodeOutline />
                    </div>
                    <div className="text-card">
                        <h2>SQL-First Interface</h2>
                        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Autem, suscipit corrupti ab doloremque temporibus asperiores unde magni voluptatum. Quas, iusto!</p>
                    </div>
                   
                </div>
            </div>
        </div>
    );
}
export default Future;