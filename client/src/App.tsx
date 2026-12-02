import {lazy, Suspense} from "react";
import {createBrowserRouter, RouterProvider} from "react-router-dom";

import Landing from "./sections/landing/Landing.tsx";
import ErrorPage from "./layouts/ErrorPage.tsx";

// The reservation flow is a separate chunk: a visitor who only reads the landing page
// never downloads the form, its validation or the API client.
const Reserve = lazy(() => import("./sections/reserve/Reserve.tsx"));

const router = createBrowserRouter([
    {path: "/", element: <Landing/>},
    {path: "/reserve", element: <Suspense fallback={null}><Reserve/></Suspense>},
    {path: "*", element: <ErrorPage/>},
]);

export default function App() {
    return <RouterProvider router={router}/>;
}
