<?php

use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

test('router list only contains the authenticated users routers', function () {
    $user = User::factory()->create();
    $otherUser = User::factory()->create();
    $router = $user->routers()->create([
        'name' => 'My Router',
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

    $response = $this->actingAs($user)->get('/Admin/Router');

    $response->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('Admin/RouterPage')
            ->has('routers', 1)
            ->where('routers.0.id', $router->id));
});

test('router creation assigns it to the authenticated user', function () {
    $user = User::factory()->create();

    $response = $this->actingAs($user)
        ->from('/Admin/Router')
        ->post('/Admin/Router/Add', [
            'name' => 'New Router',
            'host' => '192.0.2.1',
            'username' => 'api-user',
            'password' => 'router-password',
            'port' => 8728,
        ]);

    $response->assertRedirect('/Admin/Router');
    $this->assertDatabaseHas('routers', [
        'name' => 'New Router',
        'user_id' => $user->id,
    ]);
});

test('users cannot update another users router', function () {
    $owner = User::factory()->create();
    $router = $owner->routers()->create([
        'name' => 'Private Router',
        'host' => '192.0.2.1',
        'username' => 'api-user',
        'password' => 'encrypted-password',
        'port' => 8728,
    ]);

    $response = $this->actingAs(User::factory()->create())
        ->put("/Admin/Router/Update/{$router->id}", [
            'name' => 'Changed Router',
            'host' => '192.0.2.9',
            'username' => 'other-user',
            'password' => '',
            'port' => 8728,
        ]);

    $response->assertNotFound();
    $this->assertDatabaseHas('routers', [
        'id' => $router->id,
        'name' => 'Private Router',
    ]);
});

test('users cannot delete another users router', function () {
    $owner = User::factory()->create();
    $router = $owner->routers()->create([
        'name' => 'Private Router',
        'host' => '192.0.2.1',
        'username' => 'api-user',
        'password' => 'encrypted-password',
        'port' => 8728,
    ]);

    $response = $this->actingAs(User::factory()->create())
        ->delete("/Admin/Router/Delete/{$router->id}");

    $response->assertNotFound();
    $this->assertDatabaseHas('routers', ['id' => $router->id]);
});
