import React, { useEffect, useState } from 'react'
import axios from "axios";
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';


const ProductView = () => {

const [data,setData] = useState([]);
const navigate = useNavigate();
const token  = localStorage.getItem("token");
const [user,setUser] = useState("");
const [currentPage,setCurrentPage] = useState(1);
const [lastPage,setLastPage] = useState("");
const [search,setSearch] = useState("");
const [categories,setCategories] = useState("");
const [cat_id,setCatId] = useState("");
const [sortOrder,setSortOrder] = useState("desc");

function fetchProducts(page=1){
    axios.get("http://127.0.0.1:8000/product/index",

            {
            headers: {
              Authorization: `Bearer ${token}`,
              Accept: "application/json",
            },
            params:{
              page:page,
              search:search,
              category_id:cat_id,
              sort:"price",
              order:sortOrder,
            },
          }

        ).then((response)=>{
            setData(response.data.data);
            setLastPage(response.data.last_page);
        }).catch((error)=>{
            alert("error fetching products")
        });
}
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




fetchProducts(currentPage);



},[search,currentPage,cat_id,sortOrder,])


function deleteProduct(id){
  axios.delete("http://127.0.0.1:8000/product/delete",{
     
            headers: {
              Authorization: `Bearer ${token}`,
              Accept: "application/json",
            },
             data: {
            id: id,     //  send id in request body
        },
          
  }).then((response)=>{
    console.log(response);
    alert("Product Deleted");
    setData((prev)=>prev.filter((item)=>item.id!==id));
  }).catch((error)=>{
    console.log(error);
    alert("Error deleting product");
  })
}

function nextpage(){
  if(currentPage<lastPage){
  setCurrentPage(currentPage+1);}
    else{
      return
    }
}
function prevpage(){
  if(currentPage==1){
    return
  }
  else{
    setCurrentPage(currentPage-1)
  }
}

function statustoggle(id){

  if(user?.role_id===1 || user?.role_id===2){
    axios.patch(`http://127.0.0.1:8000/product/toggle/${id}`,{},{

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

function handleSearch(e){
  setSearch(e.target.value);
  setCurrentPage(1);
}


function handleCategory(e){
  setCatId(e.target.value);
  setCurrentPage(1);
}

function handleSortChange(e){
  setSortOrder(e.target.value);
  setCurrentPage(1);
}


  return (
  <div className="p-6">
    <h2 className="text-2xl font-semibold mb-4">Products List</h2>

    {/* Filters */}
    <div className="flex flex-wrap gap-4 mb-4">
      <input
        type="text"
        value={search}
        onChange={handleSearch}
        placeholder="Search products..."
        className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <select
        onChange={handleCategory}
        className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option  value="">Select category</option>
        {categories &&
          categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
      </select>

      <select
        value={sortOrder}
        onChange={handleSortChange}
        className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="desc">Price: High to Low</option>
        <option value="asc">Price: Low to High</option>
      </select>
    </div>

    {/* Table */}
    <div className="overflow-x-auto">
      <table className="min-w-full border border-gray-300 rounded-lg">
        <thead className="bg-gray-100">
          <tr>
            <th className="border px-4 py-2 text-left">ID</th>
            <th className="border px-4 py-2 text-left">Name</th>
            <th className="border px-4 py-2 text-left">Description</th>
            <th className="border px-4 py-2 text-left">Category</th>
            <th className="border px-4 py-2 text-left">Status</th>
            <th className="border px-4 py-2 text-left">Price</th>
            <th className="border px-4 py-2 text-left">Stock</th>

            {(user?.role_id === 1 || user?.role_id === 2) && (
              <th className="border px-4 py-2 text-left">Edit</th>
            )}
            {user?.role_id === 1 && (
              <th className="border px-4 py-2 text-left">Delete</th>
            )}
          </tr>
        </thead>

        <tbody>
          {data &&
            data.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50 transition">
                <td className="border px-4 py-2">{item.id}</td>
                <td className="border px-4 py-2">{item.name}</td>
                <td className="border px-4 py-2">{item.description}</td>
                <td className="border px-4 py-2">{item.category_name}</td>

                <td
                  className="border px-4 py-2 cursor-pointer text-blue-600 hover:underline"
                  onClick={() => {
                    statustoggle(item.id)
                  }}
                >
                  {item.status}
                </td>

                <td   className="border px-4 py-2">{item.price}</td>
                <td className={`border px-4 py-2 ${item.stock<5 ? "text-red-500":""}`}>{item.stock}</td>

                {(user?.role_id === 1 || user?.role_id === 2) && (
                  <td className="border px-4 py-2">
                    <Link
                      to="/productform"
                      state={{ id: item.id }}
                      className="text-indigo-600 hover:underline"
                    >
                      Edit
                    </Link>
                  </td>
                )}

                {user?.role_id === 1 && (
                  <td className="border px-4 py-2">
                    <button
                      onClick={() => {
                        deleteProduct(item.id)
                      }}
                      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
                    >
                      Delete
                    </button>
                  </td>
                )}
              </tr>
            ))}
        </tbody>
      </table>
    </div>

    {/* Pagination + Create */}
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

      {(user?.role_id === 1 || user?.role_id === 2) && (
        <Link
          to="/productform"
          className="ml-auto bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition"
        >
          Create
        </Link>
      )}
    </div>
  </div>
)
}

export default ProductView
