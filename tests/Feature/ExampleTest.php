<?php

it('redirects new users to registration', function () {
    $response = $this->get('/');

    $response->assertRedirectToRoute('register');
});
