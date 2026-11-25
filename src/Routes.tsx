import {Route, Routes} from "react-router-dom";
import {lazy, Suspense} from "react";
import {About} from "./pages/about/About.tsx";
import {Comp} from "./pages/Comp.tsx";
import {Docs} from "./pages/Docs.tsx";

export function RoutesApp() {

    const Home = lazy(() => import('./modules/home'));
    return <Routes>
        <Route path="/" element={
            <Suspense fallback={'LOADING <>'}><Home/></Suspense>}/>
        <Route path="about/" element={<About/>}/>
        <Route path="context-vs-prop-drilling/" element={<Comp username={'Tecnocampus'}/>}/>
        <Route path="docs/" element={<Docs/>}>
            <Route path="" element={<>Go to home</>}/>
            <Route path="home" element={<Suspense fallback={'LOADING <>'}><Home/></Suspense>}/>
            <Route path="about" element={<About/>}/>
            <Route path="*" element={<h1>Doc not found </h1>}/>
        </Route>
        <Route path="*" element={<h1>404</h1>}/>
    </Routes>
}