<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Controllers\Mikrotik\MikrotikController;
use Illuminate\Http\Request;
use Inertia\Inertia;

class HotspotUserController extends Controller
{
    public function index (MikrotikController $mikrotik)
    {
        return Inertia::render("Admin/HotspotUserPage", [
            "users" => $mikrotik->GetHotspotUser(),
        ]);
    }
}
