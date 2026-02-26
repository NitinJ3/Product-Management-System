import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from "axios";

const Navbar = () => {

  const navigate = useNavigate();
  const [user,setUser] = useState("");

  useEffect(()=>{

    const token  = localStorage.getItem("token");
    if(!token){
      navigate("/");
    }

    axios.get("http://127.0.0.1:8000/getUser",
      {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      }
    ).then((response)=>{
      setUser(response.data.user);
    }).catch((error)=>{
      if(error.response && error.response.status===401){
        navigate("/");
      } else {
        console.log(error);
      }
    });

  },[])

  function logOut(){
    localStorage.removeItem("token");
    navigate("/");
  }

  return (
    <div className="bg-gray-800 text-white px-6 py-4 flex items-center justify-between shadow-md">
      
      <p className="text-lg font-semibold">
        Welcome <span className="text-blue-400">{user?.name}</span>
      </p>

      <div className="flex items-center gap-6">
        <Link
          to="/Categories"
          className="hover:text-blue-400 transition duration-200"
        >
          Categories
        </Link>

        <Link
          to="/Products"
          className="hover:text-blue-400 transition duration-200"
        >
          Products
        </Link>

        <button
          onClick={logOut}
          className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded text-sm font-medium transition duration-200"
        >
          Log Out
        </button>
      </div>

    </div>
  )
}

export default Navbar