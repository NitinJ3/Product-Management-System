import React, { useEffect, useState } from 'react'
import axios from "axios";
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { getCategories } from './api/category.api';


const CategoryView = () => {

const [data,setData] = useState([]);
const navigate = useNavigate();
const token  = localStorage.getItem("token");
const [user,setUser] = useState("");
const [currentPage,setCurrentPage] = useState(1);
const [lastPage,setLastPage] = useState("");




function fetchCategories(page=1){
  /* 
  
  axios.get("http://127.0.0.1:8000/category/index",

            {
            headers: {
              Authorization: `Bearer ${token}`,
              Accept: "application/json",
            },
            params:{
              page:page
            },
          }

        ).then((response)=>{
            setData(response.data.data);
            setCurrentPage(response.data.current_page);
            setLastPage(response.data.last_page);
        }).catch((error)=>{
            alert("error fetching categorys")
        });  
        
        
        */

//fetching from category.api.js which uses axios.js
        getCategories({page:page})
          .then((response)=>{
          setData(response.data.data);
          setCurrentPage(response.data.current_page);
          setLastPage(response.data.last_page);
          })
          .catch((error)=>{
          alert("error fetching categories");
          });

}


useEffect(()=>{

const token  = localStorage.getItem("token");
if(!token){
  navigate("/");
}

console.log(token);
axios.get("http://127.0.0.1:8000/getUser",

            {
            headers: {
              Authorization: `Bearer ${token}`,
              Accept: "application/json",
            },
          }

        ).then((response)=>{
            setUser(response.data.user);
            console.log(response.data.user);
        }).catch((error)=>{

          if(error.response && error.response.status===401)
          {
            navigate("/");
            console.log("Unauthenticated wrong token");
          }
            else{
              console.log(error);
            }
        });


    fetchCategories();
        

        
},[])


function deleteCategory(id){
  axios.delete("http://127.0.0.1:8000/category/delete",{
     
            headers: {
              Authorization: `Bearer ${token}`,
              Accept: "application/json",
            },
             data: {
            id: id,     //  send id in request body
        },
          
  }).then((response)=>{
    console.log(response);
    alert("Category Deleted");
    setData((prev)=>prev.filter((item)=>item.id!==id));
  }).catch((error)=>{
    console.log(error);
    alert("Error deleting category");
  })
}

function statustoggle(id){

  if(user?.role_id===1){
    axios.patch(`http://127.0.0.1:8000/category/toggle/${id}`,{},{

       headers: {
              Authorization: `Bearer ${token}`,
              Accept: "application/json",
            },

    }).then((response)=>{
      console.log(response.data.message);

      setData(prev=>prev.map((item)=>item.id===id?{...item,status:item.status==="active"?"inactive":"active"}:item));


    }).catch((error)=>{
      console.log(error);
    })

  }

}

function nextpage(){
  if(currentPage<lastPage){
  fetchCategories(currentPage+1)}
    else{
      return
    }
}
function prevpage(){
  if(currentPage==1){
    return
  }
  else{
    fetchCategories(currentPage-1)
  }
}




  return (
  <div className="p-6">
    <h2 className="text-2xl font-semibold mb-4">Categories List</h2>

    <div className="overflow-x-auto">
      <table className="min-w-full border border-gray-300 rounded-lg">
        <thead className="bg-gray-100">
          <tr>
            <th className="border px-4 py-2 text-left">ID</th>
            <th className="border px-4 py-2 text-left">Name</th>
            <th className="border px-4 py-2 text-left">Description</th>
            <th className="border px-4 py-2 text-left">Status</th>

            {user?.role_id === 1 && (
              <>
                <th className="border px-4 py-2 text-left">Edit</th>
                <th className="border px-4 py-2 text-left">Delete</th>
              </>
            )}
          </tr>
        </thead>

        <tbody>
          {data &&
            data.map((item) => (
              <tr
                key={item.id}
                className="hover:bg-gray-50 transition"
              >
                <td className="border px-4 py-2">{item.id}</td>
                <td className="border px-4 py-2">{item.name}</td>
                <td className="border px-4 py-2">{item.description}</td>

                <td
                  className="border px-4 py-2 cursor-pointer text-blue-600 hover:underline"
                  onClick={() => {
                    statustoggle(item.id)
                  }}
                >
                  {item.status}
                </td>

                {user?.role_id === 1 && (
                  <>
                    <td className="border px-4 py-2">
                      <Link
                        to="/categoryform"
                        state={{ id: item.id }}
                        className="text-indigo-600 hover:underline"
                      >
                        Edit
                      </Link>
                    </td>

                    <td className="border px-4 py-2">
                      <button
                        onClick={() => {
                          deleteCategory(item.id)
                        }}
                        className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
                      >
                        Delete
                      </button>
                    </td>
                  </>
                )}
              </tr>
            ))}
        </tbody>
      </table>
    </div>

    <div className="flex items-center gap-4 mt-4">
      <button
        onClick={prevpage}
        className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 transition"
      >
        Prev
      </button>

      <button
        onClick={nextpage}
        className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 transition"
      >
        Next
      </button>

      {user?.role_id === 1 && (
        <Link
          to="/categoryform"
          className="ml-auto bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition"
        >
          Create
        </Link>
      )}
    </div>
  </div>
)
}

export default CategoryView