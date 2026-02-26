import React, { useEffect, useState } from 'react';
import { useForm } from "react-hook-form";
import axios from 'axios';
import { useNavigate , useLocation} from 'react-router-dom';


const ProductForm = () => {


  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();


const navigate = useNavigate();
  const location = useLocation();
  const [edit,setEdit] = useState();
  const [categories,setCategories] = useState();

useEffect(()=>{

const token = localStorage.getItem("token");
if(!token){
    navigate('/');
}
    //fetch categories
     axios.get("http://127.0.0.1:8000/category/all",{
        headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
            
        },
    }).then((response)=>{
           setCategories(response.data.data);
           console.log(response.data.data);
        }).catch((error)=>{
            console.log(error);
        });



        //for update data fetch
    if (location.state && location.state.id) {
      setEdit(true);      
    
    const id = location.state.id;

     axios
      .get(`http://127.0.0.1:8000/product/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      })
      .then((response) => {
        const product = response.data.data;
        
        reset({
          name: product.name,
          category_name: product.category_name,
          price: product.price,
          stock:product.stock,
          description: product.description,
          status: product.status,
        });
      })
      .catch((error) => {
        console.log(error.response);
      });


   }

    },[])


const onSubmit = (product) => {
  
    if(!edit){
    const trimmedData = {
    name: product.name.trim().replace(/[^a-zA-Z0-9 ]/g, ""),
    category_name: product.category_name.trim(),
    price: product.price.trim(),
    stock:product.stock.trim(),
    description: product.description.trim(),
    status: product.status.trim(),
  }
      const token = localStorage.getItem("token");
    axios.post("http://127.0.0.1:8000/product/insert", trimmedData, {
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
    id:location.state.id,
    name: product.name.trim().replace(/[^a-zA-Z0-9 ]/g, ""),
    category_name: product.category_name.trim(),
    price: product.price,
    stock:product.stock,
    description: product.description.trim(),
    status: product.status.trim(),
  }
  
 let token = localStorage.getItem("token");
    axios.patch("http://127.0.0.1:8000/product/update", trimmedData, {
        headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
            
        },
    }).then((response)=>{
           alert("Data updated")
        }).catch((error)=>{
            console.log(error);
          
        });
  };
   navigate("/Products");
  };


return (
  <div className="max-w-lg mx-auto p-6 bg-white rounded-lg shadow">
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

      {/* Product Name */}
      <div className="flex flex-col">
        <label className="mb-1 font-medium text-gray-700">Product Name</label>
        <input
          type="text"
          {...register("name", {
            required: "Product name is required",
            minLength: {
              value: 3,
              message: "Name must be at least 3 characters",
            },
          })}
          className="border rounded px-3 py-2 focus:ring-2 focus:ring-blue-500"
        />
        {errors.name && (
          <p className="text-red-500 text-sm">{errors.name.message}</p>
        )}
      </div>

      {/* Category */}
      <div className="flex flex-col">
        <label className="mb-1 font-medium text-gray-700">Category</label>
        <select
          {...register("category_name", {
            required: "Category is required",
          })}
          className="border rounded px-3 py-2 focus:ring-2 focus:ring-blue-500"
        >
          <option value="">Select category</option>
          {categories && categories.map((cat) => (
            <option key={cat.id} value={cat.name}>
              {cat.name}
            </option>
          ))}
        </select>
        {errors.category_name && (
          <p className="text-red-500 text-sm">
            {errors.category_name.message}
          </p>
        )}
      </div>

      {/* Price */}
      <div className="flex flex-col">
        <label className="mb-1 font-medium text-gray-700">Price</label>
        <input
          type="number"
          {...register("price", {
            required: "Price is required",
            min: {
              value: 100,
              message: "Price must be greater than 100",
            },
          })}
          className="border rounded px-3 py-2 focus:ring-2 focus:ring-blue-500"
        />
        {errors.price && (
          <p className="text-red-500 text-sm">{errors.price.message}</p>
        )}
      </div>

      {/* Stock */} 
      <div className="flex flex-col">
        <label className="mb-1 font-medium text-gray-700">Stock</label>
        <input
          type="number"
          {...register("stock", {
            required: "Stock is required",
            min: {
              value: 0,
              message: "Stock cannot be negative",
            },
          })}
          className="border rounded px-3 py-2 focus:ring-2 focus:ring-blue-500"
        />
        {errors.stock && (
          <p className="text-red-500 text-sm">{errors.stock.message}</p>
        )}
      </div>

      {/* Description */}
      <div className="flex flex-col">
        <label className="mb-1 font-medium text-gray-700">Description</label>
        <textarea
          rows="4"
          {...register("description", {
            required: "Description is required",
            minLength: {
              value: 10,
              message: "Description must be at least 10 characters",
            },
          })}
          className="border rounded px-3 py-2 focus:ring-2 focus:ring-blue-500"
        />
        {errors.description && (
          <p className="text-red-500 text-sm">
            {errors.description.message}
          </p>
        )}
      </div>

      {/* Status */}
      <div className="flex flex-col">
        <label className="mb-1 font-medium text-gray-700">Status</label>
        <select
          {...register("status", {
            required: "Status is required",
          })}
          className="border rounded px-3 py-2 focus:ring-2 focus:ring-blue-500"
        >
          <option value="">Select status</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
        {errors.status && (
          <p className="text-red-500 text-sm">
            {errors.status.message}
          </p>
        )}
      </div>

      {/* Submit */}
      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition font-medium"
      >
        {edit ? "Update Product" : "Create Product"}
      </button>

    </form>
  </div>
);  
  
}

export default ProductForm
