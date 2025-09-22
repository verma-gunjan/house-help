import React, { lazy, Suspense } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import App from './App.jsx'
import ReactDOM from "react-dom/client";
import { createBrowserRouter,RouterProvider } from "react-router-dom";
import Home from "./component/Home";
import AboutUs from "./component/AboutUs";
import RouteProtection from './hoc/RouteProtection.jsx';
const Shop = lazy(()=> import("./component/Shop"));
const ProtectedRoute = RouteProtection(AboutUs);

const appRouter = createBrowserRouter([
    {
      path: "/",
      element: <App/>,
      children: [
        {
          path: "/",
          element: <Home/>
        },
        {
          path: "/about",
          element: <AboutUs/>
        },
        {
            path: "/shop",
            element: (
                <Suspense fallback={<div>Loading...</div>}>
                  <Shop />
                </Suspense>
              ),
        }
      ]
    }
  ])
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<RouterProvider router={appRouter} />);
