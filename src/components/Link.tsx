import {Link} from "react-router-dom";

export function Links() {

    return < nav>
        < Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/docs">Docs</Link>
        <Link to="/context-vs-prop-drilling">Context vs prop Driliing</Link>
    </nav>
}