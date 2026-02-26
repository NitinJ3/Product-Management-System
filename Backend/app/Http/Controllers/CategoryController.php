<?php

namespace App\Http\Controllers;

use App\Models\Category;
use Illuminate\Http\Request;
use App\Models\Product;

class CategoryController extends Controller
{

    public function productstatus()
    {
        $products = Product::all();
        foreach ($products as $product) {
            $category = Category::find($product->category_id);
            if ($category->status == "inactive") {
                $product->status = "inactive";
                $product->save();
            }
        }
    }

    // Get all categories


    public function allCategory()
    {
        $categories = Category::all();

        if ($categories->isEmpty()) {
            return response()->json([
                'message' => 'Category not found ',
            ], 404);
        }

        return response()->json([
            'data' => $categories
        ], 200);
    }


    public function index()
    {
        $categories = Category::paginate(5);

        return $categories;
    }

    public function getCategory($id)
    {

        $category = Category::find($id);

        if (!$category) {
            return response()->json([
                'message' => 'Category not found'
            ], 404);
        }

        return response()->json([
            'data' => $category
        ], 200);
    }

    // Insert a new category
    public function insert(Request $request)
    {
        $data = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'required|string|min:10',
            'status' => 'required|in:active,inactive',
        ]);

        $category = Category::create($data);

        return response()->json([
            'message' => "Category created successfully",
            'data' => $category
        ], 201); // Created
    }


    public function update(Request $request)
    {
        $data = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'required|string|min:10',
            'status' => 'required|in:active,inactive',
        ]);

        $category = Category::find($request->id);

        $category->update($data);

        $this->productstatus();

        return response()->json([
            'message' => "Category updated successfully",
            'data' => $category
        ], 200);
    }


    public function delete(Request $request)
    {
        $category = Category::find($request->id);

        if (!$category) {
            return response()->json([
                'message' => 'Category not found'
            ], 404);
        }

        $category->delete(); // call delete on instance, not class

        return response()->json([
            'message' => "Category deleted successfully"
        ], 200);
    }
    public function toggle($id)
    {
        $category = Category::find($id);
        if ($category->status === "active") {
            $category->status = "inactive";
        } else {
            $category->status = "active";
        }

      

        $category->save();
          $this->productstatus();
        return response()->json([
            'message' => "status toggled"
        ], 200);
    }
}
