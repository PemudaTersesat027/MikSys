<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Router extends Model
{
    protected $fillable = [
        'name',
        'host',
        'username',
        'password',
        'port',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
