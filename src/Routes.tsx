import {Route, Routes} from "react-router-dom";
import {lazy, Suspense} from "react";
import {Loading} from "./components/Loading.tsx";

export function RoutesApp() {

    const Home = lazy(() => import('./modules/home'));
    const About = lazy(() => import('./pages/about/About.tsx'));
    const Docs = lazy(() => import('./pages/Docs.tsx'));
    const Comp = lazy(() => import('./pages/Comp.tsx'));

    return <Routes>
        <Route path="/" element={
            <Suspense fallback={<Loading/>}><Home/></Suspense>}/>
        <Route path="about/" element={<Suspense fallback={<Loading/>}><About/></Suspense>}/>
        <Route path="context-vs-prop-drilling/"
               element={<Suspense fallback={<Loading/>}><Comp username={'Tecnocampus'}/></Suspense>}/>
        <Route path="docs/" element={<Suspense fallback={<Loading/>}><Docs/></Suspense>}>
            <Route path="" element={<>Go to home</>}/>
            <Route path="home" element={<Suspense fallback={'LOADING <>'}><Home/></Suspense>}/>
            <Route path="about" element={<Suspense fallback={<Loading/>}><About/></Suspense>}/>
            <Route path="*" element={<h1>Doc not found </h1>}/>
        </Route>
        <Route path="*" element={<h1>404</h1>}/>
    </Routes>
}