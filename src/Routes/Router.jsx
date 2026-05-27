import { createBrowserRouter } from "react-router";
import RouteLayout from "../Layouts/RouteLayout/RouteLayout";
import Home from "../Pages/Home/Home";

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

])