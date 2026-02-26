import { useState } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import Home from './Home';
import SignUp from './SignUp';
import LogIn from './LogIn';
import CategoryView from './CategoryView';
import UnAuthorised from './UnAuthorised'
import CategoryForm from './CategoryForm';
import Navbar from './Navbar';
import ProductForm from './ProductForm'
import ProductView from './ProductView'

const router = createBrowserRouter([
  {
    path:"/",
    element:<Home/>
  },
  {
    path:"/welcome",
    element:
    <>
    <Navbar/>
    <CategoryView/>  
    </>
  },
  {
    path:"/Categories",
    element:
    <>
    <Navbar/>
    <CategoryView/>    
    </>
  },
  {
    path:"/Signup",
    element:<SignUp/>
  },
  {
    path:"/Login",
    element:<LogIn/>
  },
  {
    path:"/categoryform",
    element:
    <>
    <Navbar/>
    <CategoryForm/>
    </>
  },
{
    path:"/productform",
    element:
    <>
    <Navbar/>
    <ProductForm/>
    </>
},
{
    path:"/Products",
    element:
    <>
    <Navbar/>
    <ProductView/>
    </>
  },

  {
     path:"/unauthorised",
     element:<UnAuthorised/>
  }

])

function App() {
  const [count, setCount] = useState(0)

  return (
    
    <div>
      <RouterProvider router={router}></RouterProvider>
    </div>

  )
}

export default App
