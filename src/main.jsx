import { createBrowserRouter, RouterProvider,} from "react-router";
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Root from "./components/Root/Root";
import Home from "./components/Home/Home";
import Login from "./components/Login/Login";
import Register from "./components/Register/Register";
import HeroRegister from "./components/HeroRegister/HeroRegister";



const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children:[
      {
        path:'/',
        Component: Home,
      },
      {
        path:'/login',
        Component: Login,
      },
      {
        path:'/register',
        Component: Register,
      },
      {
        path:'/heroRegister',
        Component: HeroRegister,
      },
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
<RouterProvider router={router} />,
  </StrictMode>,
)
