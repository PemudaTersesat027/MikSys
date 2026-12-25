<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Router;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Crypt;
use Inertia\Inertia;

class RouterController extends Controller
{
    public function index(Request $request)
    {
        return Inertia::render('Admin/RouterPage', [
            'routers' => $request->user()->routers()->latest()->get([
                'id',
                'name',
                'host',
                'username',
                'port',
                'created_at',
            ]),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:100'],
            'host' => ['required', 'string', 'max:255'],
            'username' => ['required', 'string', 'max:100'],
            'password' => ['required', 'string'],
            'port' => ['required', 'integer', 'between:1,65535'],
        ]);

        $validated['password'] = Crypt::encryptString(
            $validated['password']
        );

        $request->user()->routers()->create($validated);

        return back()->with('success', 'Router berhasil ditambahkan.');
    }

    public function update(Request $request, Router $router)
    {
        $router = $request->user()->routers()->findOrFail($router->getKey());

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:100'],
            'host' => ['required', 'string', 'max:255'],
            'username' => ['required', 'string', 'max:100'],
            'password' => ['nullable', 'string'],
            'port' => ['required', 'integer', 'between:1,65535'],
        ]);

        if (! empty($validated['password'])) {
            $validated['password'] = Crypt::encryptString(
                $validated['password']
            );
        } else {
            unset($validated['password']);
        }

        $router->update($validated);

        return back()->with('success', 'Router berhasil diperbarui.');
    }

    public function destroy(Request $request, Router $router)
    {
        $router = $request->user()->routers()->findOrFail($router->getKey());
        $router->delete();

        return back()->with('success', 'Router berhasil dihapus.');
    }
}
