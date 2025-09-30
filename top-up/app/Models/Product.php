<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Product extends Model
{
    /** @use HasFactory<\Database\Factories\ProductFactory> */
    use HasFactory, SoftDeletes;

    protected $guarded = ["id"];

    protected $hidden = [
        'id',
        'updated_at',
    ];

    public function game(){
        return $this->belongsTo(Game::class, 'game_slug', 'slug');
    }

    public function transactions(){
        return $this->hasMany(Transaction::class, 'product_slug', 'slug');
    }
}
