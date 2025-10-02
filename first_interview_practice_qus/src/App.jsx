import { useContext, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import FunctionalComponentOne from './Components/FunctionalComponentOne'
import UseingUseState01 from './Components/UseingUseState01'
import PassingPropsParent02 from './Components/PassingPropsParent02'
import LiftingStateUpParent04 from './Components/LiftingStateUpParent04'
import ChildrenPropsParent06 from './Components/ChildrenPropsParent06'
import DefaultProps08 from './Components/DefaultProps08'
import CondintionallyRenderComponent09 from './Components/CondintionallyRenderComponent09'
import RenderListUsingMap10 from './Components/RenderListUsingMap10'
import ControlledForm11 from './Components/ControlledForm11'
import UncontrolledForm12 from './Components/UncontrolledForm12'
import UseEffect13 from './Components/UseEffect13'
import PropDrilling14 from './Components/PropDrilling14'
import ContextAPI15, { ComponentA } from './Components/ContextAPI15'

// calling of custom hook
import useFetch from './Components/useFetch'

// react router dom
// this two imports are important to work 
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from './Components/ReactRouter/Home'
import About from './Components/ReactRouter/About'
import Dashboard from './Components/ReactRouter/Dashboard'
import Navbar from './Components/ReactRouter/Navbar'
import Student from './Components/ReactRouter/Student'
import Courses from './Components/ReactRouter/Courses'
import MockTest from './Components/ReactRouter/MockTest'
import Report from './Components/ReactRouter/Report'
import NotFound from './Components/ReactRouter/NotFound'

//this is to create the routes
// the routes should be in an array under {},{} as u see
// route is created now
const router = createBrowserRouter([
  {
    path: "/",
    element:
      <div>
        <Navbar />
        <Home />
      </div>
  },
  {
    path: "/about",
    element:
      <div>
        <Navbar />
        <About />
      </div>
  },
  {
    path: "/dashboard",
    element:
      <div>
        <Navbar />
        <Dashboard />
      </div>,
    // for the nested routing like ...../dashboard/courses
    // we also have to write the <outlet/> in the parent component to access the children routes
    children: [
      {
        path: "courses",
        element: <Courses />
      },
      {
        path: "mock-test",
        element: <MockTest />
      },
      {
        path: "report",
        element: <Report />
      },
    ]
  },
  // route parameter or url parameter
  {
    path: "/student/:id",
    element:
      <div>
        <Navbar />
        <Student />
      </div>
  },
  // for the route which is not available
  {
    path: "*",
    element: <NotFound />
  }
])


function App() {

  // const [count, setCount] = useState(0)


  // calling of custom hook
  // useFetch calling 
  // const { data, loading, error } = useFetch("https://jsonplaceholder.typicode.com/users");



  return (
    <>
      <h1>Hello from app</h1>


      {/* example of funtion and nested component */}
      {/* <FunctionalComponentOne /> */}

      {/* example of useState  */}
      {/* <UseingUseState01 /> */}

      {/* passing the props  */}
      {/* <PassingPropsParent02 /> */}

      {/* lifting the variables */}
      {/* <LiftingStateUpParent04 /> */}

      {/* children props */}
      {/* <ChildrenPropsParent06 /> */}

      {/* default Props */}
      {/* <DefaultProps08 /> */}

      {/* Condintionally Render Component */}
      {/* <CondintionallyRenderComponent09 isLoggedIn={false} signup={true} /> */}

      {/* Printing the list through Map */}
      {/* <RenderListUsingMap10 numbers={[1, 2, 3, 4, 5, 6, 7]} /> */}

      {/* Making the Controlled Form  */}
      {/* <ControlledForm11 /> */}

      {/* Making the Uncontrolled Form */}
      {/* <UncontrolledForm12 /> */}

      {/* use effect */}
      {/* <UseEffect13 /> */}

      {/* Propdriling example  */}
      {/* <PropDrilling14 title="vishwajeet" /> */}

      {/* Context API  */}
      {/* <ContextAPI15 /> */}


      {/* some of the code in top also */}
      {/* calling of custom hook */}
      {/* <h1>API response from useFetch custom hook</h1>
      <ul>
        {
          !error ? (
            loading ? (
              <p>Loading...</p>
            ) : (
              data?.map((user) => (
                <li key={user.id}>{user.name}</li>
              ))
            )
          ) : (
            <p>Error: {error.message}</p>
          )}
      </ul> */}





      {/* some of the code in top also */}
      {/* react router dom  */}
      {/* we have to make a provider through which reach will now 
      accha these are the routes and we have to jump them on that 
      particular component */}
      {/* it bassically giving the context to ur application ki
      ye saare routes ye ye saare component render krwa dena */}
      <RouterProvider router={router} />


    </>
  )
}

export default App





