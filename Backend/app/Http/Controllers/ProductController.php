<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;
use App\Models\Category;

class ProductController extends Controller
{
    public function index(Request $request)
    {
        $query = Product::query();

        //  Search by product name
        if ($request->filled('search')) {
            $query->where('name', 'like', '%' . $request->search . '%');
        }

        //  Filter by category
        if ($request->filled('category_id')) {
            $query->where('category_id', $request->category_id);
        }

        //  Sort by price
        if ($request->filled('sort') && $request->sort === 'price') {
            $query->orderBy(
                'price',
                $request->order === 'desc' ? 'desc' : 'asc'
            );
        } else {
            $query->orderBy('id', 'desc');
        }

        //  Pagination
        $products = $query->paginate(5);

        //  Add category_name
        $products->getCollection()->transform(function ($product) {
            $category = Category::find($product->category_id);
            $product->category_name = $category?->name;
            return $product;
        });

        return response()->json($products, 200);
    }

    public function getProduct($id)
    {

        $product = Product::find($id);

        if (!$product) {
            return response()->json([
                'message' => 'Product not found'
            ], 404);
        }


        $category_id = $product->category_id;

        $category_name = Category::where('id', $category_id)->first()->name;

        $product['category_name'] = $category_name;


        return response()->json([
            'data' => $product
        ], 200);
    }


    public function insert(Request $request)
    {
        $data = $request->validate([
            'name' => 'required|string|max:255',
            'status' => 'required|in:active,inactive',
            'price' => 'required|numeric|min:1|max:10000',
            'stock' => 'required|numeric',
            'description' => 'required|string|min:10',
        ]);

        $category = Category::where('name', $request->category_name)->first();

        $data['category_id'] = $category->id;

        Product::create($data);

        return response()->json([
            'message' => "succesfully product created"
        ], 201);
    }


    public function update(Request $request)
    {
        $data = $request->validate([
            'name' => 'required|string|max:255',
            'status' => 'required|in:active,inactive',
            'price' => 'required|numeric|min:100|max:10000',
            'stock' => 'required|numeric',
            'description' => 'required|string|min:10',
        ]);

        $product = Product::find($request->id);

        $category = Category::where('name', $request->category_name)->first();
        $data['category_id'] = $category->id;


        $product->update($data);

        return response()->json([
            'message' => "succesfully product updated"
        ], 200);
    }

    public function delete(Request $request)
    {
        $product = Product::find($request->id);
        $product->delete();

        return response()->json([
            'message' => "succesfully product deleted"
        ], 200);
    }

    public function toggle($id)
    {
        $product = Product::find($id);

        if (!$product) {
            return response()->json([
                'message' => 'Product not found'
            ], 404);
        }

        $product->status = $product->status === 'active'
            ? 'inactive'
            : 'active';

        $product->save();

        return response()->json([
            'message' => 'Status toggled'
        ], 200);
    }
}
