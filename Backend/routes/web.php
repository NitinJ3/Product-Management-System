<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\UserController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\ProductController;



Route::get('/', function () {
    return view('welcome');
});

Route::post('/userRegister', [UserController::class, 'registerUser']);
Route::post('/userLogIn', [UserController::class, 'Login']);

Route::middleware('auth:sanctum')->group(function () {

    Route::get('category/all', [CategoryController::class, 'allCategory']);
    Route::get('category/index', [CategoryController::class, 'index']);
    Route::get('category/{id}', [CategoryController::class, "getCategory"]);
    Route::get('product/index', [ProductController::class, 'index']);
    Route::get('getUser', [UserController::class, 'getUser']);
    Route::get('product/{id}', [ProductController::class, 'getProduct']);

    Route::middleware('role:1')->group(function () {
        Route::post('category/insert', [CategoryController::class, 'insert']);
        Route::patch('category/update', [CategoryController::class, 'update']);
        Route::delete('category/delete', [CategoryController::class, 'delete']);
        Route::patch("category/toggle/{id}", [CategoryController::class, 'toggle']);
        Route::delete('product/delete', [ProductController::class, 'delete']);
    });

        Route::middleware('role:1,2')->group(function () {
            Route::post('product/insert', [ProductController::class, 'insert']);
            Route::patch('product/update', [ProductController::class, 'update']);
            Route::patch("product/toggle/{id}",[ProductController::class,'toggle']);
        });

});
