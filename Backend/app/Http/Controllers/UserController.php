<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Auth;

// <!-- $user = \App\Models\User::find(1);
// $token = $user->createToken('API Token')->plainTextToken;

// return response()->json([
//     'token' => $token
// ]); -->


class UserController extends Controller
{
    public function registerUser(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'password' => 'required|string|min:6',
            'mobile' => 'required|string'
        ]);

        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'mobile' => $request->mobile,
        ]);

        return response()->json([
            'message' => "User successfully created",
            'data' => $user
        ]);
    }
    public function Login(Request $request)
    {

        $request->validate([
            'email' => 'required|email',
            'password' => 'required|string|min:3',
        ]);

        $user = User::where('email', $request->email)->first();

        if (!$user || !Hash::check($request->password, $user->password)) {
            return response()->json([
                'message' => 'Invalid email or password'
            ], 401);
        }

        $user->tokens()->delete();

        $token = $user->createToken('API Token')->plainTextToken; //create token

        return response()->json([
            'message' => 'Login Successful',
            'user' => $user,
            'token' => $token
        ]);
    }

    public function getUser(Request $request)
    {  
        
        //only returns user if it is authenticated(having correct token)

        $user = $request->user();

        return response()->json([
            "message" => "Authenticated",
            'user'=>$user,
        ]);

    }
}

