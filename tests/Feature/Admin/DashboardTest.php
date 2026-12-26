<?php

use App\Models\User;

test('dashboard redirects when the authenticated user has no routers', function () {
    $anotherUser = User::factory()->create();
    $anotherUser->routers()->create([
        'name' => 'Other Router',
        'host' => '192.0.2.1',
        'username' => 'api-user',
        'password' => 'encrypted-password',
        'port' => 8728,
    ]);

    $response = $this->actingAs(User::factory()->create())->get('/dashboard');

    $response->assertRedirectToRoute('admin.router.index');
});
