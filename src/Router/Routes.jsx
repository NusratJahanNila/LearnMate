import { createBrowserRouter } from "react-router";
import HomeLayout from "../Layouts/HomeLayout";
import AuthLayout from "../Layouts/AuthLayout";
import Home from "../Pages/Home";
import SkillDetails from "../Pages/SkillDetails";

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomeLayout></HomeLayout>,
    children:[
        {
            path:'/',
            element:<Home></Home>,
        },
        {
            path:'/skillsDetails/:id',
            element:<SkillDetails></SkillDetails>,
        }
    ]
  },
  {
    path: "/auth",
    element: <AuthLayout></AuthLayout>,
  },
  
  
]);

export default router;