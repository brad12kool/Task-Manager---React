import "./../styles/Header.css";
import { CheckCircle2 } from "lucide-react";

export default function Header({ total, active }) {
    return (
        <header className="header">

            <div className="header-left">
                <div className="logo">
                    <CheckCircle2 size={26}/>
                </div>

                <div>
                    <h1>Task Manager</h1>
                    <p>Stay focused. Stay productive.</p>
                </div>
            </div>

            <div className="header-stats">

                <div className="stat">
                    <span>{active}</span>
                    <small>Active</small>
                </div>

                <div className="stat">
                    <span>{total}</span>
                    <small>Total</small>
                </div>

            </div>

        </header>
    );
}