<?php

use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

test('authenticated users can view registered routers on the bandwidth page', function () {
    $user = User::factory()->create();
    $otherUser = User::factory()->create();
    $router = $user->routers()->create([
        'name' => 'Main Router',
        'host' => '192.0.2.1',
        'username' => 'api-user',
        'password' => 'encrypted-password',
        'port' => 8728,
    ]);
    $otherUser->routers()->create([
        'name' => 'Other Router',
        'host' => '192.0.2.2',
        'username' => 'api-user',
        'password' => 'encrypted-password',
        'port' => 8728,
    ]);

    $response = $this->actingAs($user)
        ->get('/Admin/Bandwidth');

    $response->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('Admin/BandwidthPage')
            ->has('routers', 1)
            ->where('routers.0.id', $router->id)
            ->where('routers.0.name', 'Main Router'));
});

test('bandwidth page requires authentication', function () {
    $response = $this->get('/Admin/Bandwidth');

    $response->assertRedirect('/login');
});

test('bandwidth data rejects an unregistered router', function () {
    $response = $this->actingAs(User::factory()->create())
        ->getJson('/Admin/Bandwidth/Data?router_id=999');

    $response->assertNotFound();
});

test('bandwidth data cannot access another users router', function () {
    $owner = User::factory()->create();
    $router = $owner->routers()->create([
        'name' => 'Private Router',
        'host' => '192.0.2.1',
        'username' => 'api-user',
        'password' => 'encrypted-password',
        'port' => 8728,
    ]);

    $response = $this->actingAs(User::factory()->create())
        ->getJson("/Admin/Bandwidth/Data?router_id={$router->id}");

    $response->assertNotFound();
});
