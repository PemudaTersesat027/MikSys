<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Controllers\Mikrotik\MikrotikController;
use Inertia\Inertia;

class HotspotProfileController extends Controller
{
    public function index(MikrotikController $mikrotik)
    {
        return Inertia::render('Admin/HotspotProfilePage', [
            'profiles' => $mikrotik->GetHotspotProfile(),
        ]);
    }
}
