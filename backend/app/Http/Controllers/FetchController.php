<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;

class FetchController extends Controller
{
    public function fetchData(Request $request)
    {
        // $token = $request->bearerToken();

        $user = $request->user();
        if (!$user) {
            return response()->json(['error' => 'Unauthorized'], 401);
        }

        return response()->json([
            'user' => $user
        ]);

    }
}
