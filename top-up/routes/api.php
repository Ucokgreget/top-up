<?php

use App\Http\Controllers\APIController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::prefix('v1')->group(function () {
    // TODO: Replace with proper controller action once APIController is created
    Route::get('/games', [APIController::class,'getAllGames']);
    Route::get('/products/{game_slug}', [APIController::class,'getProductsByGame']);
    
});
