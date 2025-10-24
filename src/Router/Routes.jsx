import { createBrowserRouter } from "react-router";
import HomeLayout from "../Layouts/HomeLayout";
import AuthLayout from "../Layouts/AuthLayout";
import Home from "../Pages/Home";
import SkillDetails from "../Pages/SkillDetails";
import Login from "../Pages/Login";
import Register from "../Pages/Register";
import Profile from "../Pages/Profile";
import UpdateProfile from "../Pages/UpdateProfile";
import ForgetPassword from "../Pages/ForgetPassword";
import PrivateRoute from "../Provider/PrivateRoute";
import ErrorPage from "../Pages/ErrorPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomeLayout></HomeLayout>,
    errorElement:<ErrorPage></ErrorPage>,
    children:[
        {
            path:'/',
            element:<Home></Home>,
        },
        {
            path:'/skillsDetails/:id',
            element:<PrivateRoute>
              <SkillDetails></SkillDetails>
            </PrivateRoute>,
        },
        {
            path:'/profile',
            element:<PrivateRoute>
              <Profile></Profile>
            </PrivateRoute>,
        }
    ]
  },
  {
    path: "/auth",
    element: <AuthLayout></AuthLayout>,
    errorElement:<ErrorPage></ErrorPage>,
    children:[
      {
        path:'/auth/login',
        element:<Login></Login>
      },
      {
        path:'/auth/register',
        element:<Register></Register>
      },
      {
        path:'/auth/updateUser',
        element:<UpdateProfile></UpdateProfile>
      },
      {
        path:'/auth/forgetPassword',
        element:<ForgetPassword></ForgetPassword>
      },
    ]
  },
  
  
]);

export default router;