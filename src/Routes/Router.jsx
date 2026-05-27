import { createBrowserRouter } from "react-router";
import RouteLayout from "../Layouts/RouteLayout/RouteLayout";
import Home from "../Pages/Home/Home";
import AuthLayout from "../Layouts/RouteLayout/AuthLayout/AuthLayout";
import Login from "../Pages/Auth/Login/Login";
import SignUp from "../Pages/Auth/SignUp/SignUp";


 export const router = createBrowserRouter([

     {
    path: "/",
    Component:RouteLayout,

    children:[

        {
            index:true,
            Component:Home
        }
    ]
      }, 

      {
        path:'/',
        Component:AuthLayout,
        children:[
            {
                path:'login',
                Component:Login
            },

            {
                path:'register',
                Component:SignUp
            },
        ]

      }

])