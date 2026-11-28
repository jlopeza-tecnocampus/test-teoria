import {useState} from "react";
import {BrowserRouter} from "react-router-dom";
import {UserContext} from "./context/UserContext.tsx";
import {RoutesApp} from "./Routes.tsx";
import {Links} from "./components/Link.tsx";


export function App() {
    const [user, setUser] = useState('John');

    return <BrowserRouter>
        <UserContext.Provider value={{userName: user, setUserName: (d: string) => setUser(d)}}>
            <Links/>
            <RoutesApp/>
        </UserContext.Provider>
    </BrowserRouter>
}
