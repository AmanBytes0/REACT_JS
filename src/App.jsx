import './index.css'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import Header from "./component/Header"
import Body from "./component/Body"
import About from "./component/About"
import Error from "./component/Error"
import Store from "./component/Store"
import Contactus from './component/Contactus';
import Product from './component/Product';
import { lazy, Suspense } from 'react';
const Patners = lazy(() => import("./component/Patners"));
const AppLayout = () => {
  return (
    <div className="app">
      <Header />
      <Outlet />
    </div >
  )
}
const Approuter = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    errorElement: <Error />,
    children: [
      {
        path: "/",
        element: <Body />
      },
      {
        path: "/about",
        element: <About />
      },
      {
        path: "/contactus",
        element: <Contactus />
      },
      {
        path: "/store",
        element: <Store />
      },
      {
        path: "/product/:pid",
        element: <Product />
      },
      {
        path: "/patners",
        element: <Suspense fallback={<h1>Loading</h1>}><Patners /></Suspense>
      }]
  },

])



const root = createRoot(document.getElementById("root"));
root.render(<RouterProvider router={Approuter} />);

export default AppLayout;