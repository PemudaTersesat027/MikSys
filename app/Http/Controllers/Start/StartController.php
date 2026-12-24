<?php

namespace App\Http\Controllers\Start;

use App\Http\Controllers\Controller;
use App\Models\User;

class StartController extends Controller
{
    public function index()
    {
        if (User::exists()) {
            return redirect()->route('login');
        }

        return redirect()->route('register');
    }
}
