import React, { useEffect, useState } from 'react';
import { useForm } from "react-hook-form";
import axios from 'axios';
import { useNavigate , useLocation} from 'react-router-dom';

const CategoryForm = () => {
  
   const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();




  const navigate = useNavigate();
  const location = useLocation();
  const [edit,setEdit] = useState();


  useEffect(()=>{
    const token = localStorage.getItem("token");

    if (location.state && location.state.id) {
      setEdit(true);      
    
    const id = location.state.id;

     axios
      .get(`http://127.0.0.1:8000/category/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      })
      .then((response) => {
        const category = response.data.data;
        
        reset({
          name: category.name,
          description: category.description,
          status: category.status,
        });
      })
      .catch((error) => {
        console.log(error.response);
      });


   }

    },[])
    
  
  
 
  // Placeholder submit function
  const onSubmit = (data) => {

    if(!edit){
    const trimmedData = {
    ...data,
    name: data.name.trim().replace(/[^a-zA-Z0-9 ]/g, ""),
    description: data.description.trim(),
    status: data.status.trim(),
  }
      const token = localStorage.getItem("token");
    axios.post("http://127.0.0.1:8000/category/insert", trimmedData, {
        headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
            
        },
    }).then((response)=>{
           alert("Data inserted");
        }).catch((error)=>{
            console.log(error);
        });
      }
      
      //update
      else{
         const trimmedData = {
    ...data,
    id:location.state.id,
    name: data.name.trim().replace(/[^a-zA-Z0-9 ]/g, ""),
    description: data.description.trim(),
    status: data.status.trim(),
         };

 const token = localStorage.getItem("token");
    axios.patch("http://127.0.0.1:8000/category/update", trimmedData, {
        headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
            
        },
    }).then((response)=>{
           alert("Data updated")
        }).catch((error)=>{
            console.log(error)
        });
  };
   navigate("/categories");
  };

  return (
   <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow">
  <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

    {/* Name */}
    <div className="flex flex-col">
      <label className="mb-1 font-medium text-gray-700">Name:</label>
      <input
        type="text"
        {...register("name",  { required: "Name is required" })}
        className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      {errors.name && (
        <p className="text-red-500 text-sm mt-1">
          {errors.name.message}
        </p>
      )}
    </div>

    {/* Description */}
    <div className="flex flex-col">
      <label className="mb-1 font-medium text-gray-700">Description:</label>
      <textarea
        {...register("description", {
          required: "Description is required",
          minLength: {
            value: 10,
            message: "Description must be at least 10 characters",
          },
        })}
        className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        rows="4"
      />
      {errors.description && (
        <p className="text-red-500 text-sm mt-1">
          {errors.description.message}
        </p>
      )}
    </div>

    {/* Status */}
    <div className="flex flex-col">
      <label className="mb-1 font-medium text-gray-700">Status:</label>
      <select
        {...register("status", { required: "Status is required" })}
        className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">Select status</option>
        <option value="active">Active</option>
        <option value="inactive">Inactive</option>
      </select>
      {errors.status && (
        <p className="text-red-500 text-sm mt-1">
          {errors.status.message}
        </p>
      )}
    </div>

    {/* Submit */}
    <div className="pt-2">
      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition font-medium"
      >
        {edit ? "Update" : "Create"}
      </button>
    </div>

  </form>
</div>
  )
}

export default CategoryForm;