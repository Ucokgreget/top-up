<?php

namespace App\Http\Controllers;

use App\Models\Transaction;
use Illuminate\Http\Request;
use Str;
use Validator;

class APIController extends Controller
{
    public function getAllGames()
    {
        $games = \App\Models\Game::all();
        $gamedataformate = $games->map(function($game) {
            return [
                'game_name' => $game->name,
                'game_slug' => $game->slug,
                'logo_path' => asset('storage/' . $game->logo_path),
                'cover_path' => asset('storage/' . $game->cover_path),
                'products' => $game->products->map(function($product) {
                    return [
                        'name' => $product->name,
                        'slug' => $product->slug,
                        'price' => $product->price,
                    ];
                }),
            ];
        });
        return response()->json($games);
    }

    public function getProductsByGame($game_slug)
    {
        $game = \App\Models\Game::with('products')->where('slug', $game_slug)->first();

        if (!$game) {
            return response()->json(['message' => 'Game not found'], 404);
        }

        $products = $game->products;
        $payment_methods = \App\Models\PaymentMethod::all();
        $payment_methods_dataformate = $payment_methods->map(function($method) {
            return [
                'name' => $method->name,
                'slug' => $method->slug,
                'logo_path' => asset('storage/' . $method->logo_path),
            ];
        });

        return response()->json([
            'game_name' => $game->name,
            'game_slug' => $game->slug,
            'logo_path' => asset('storage/' . $game->logo_path),
            'cover_path' => asset('storage/' . $game->cover_path),
            'products' => $products,
            'data' => [
                'products' => $products,
                'payment_methods' => $payment_methods,
            ]
        ]);
    }

    public function createTransaction(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'game_id' => 'required|string|exists:games,slug',
            'product_slug' => 'required|string|exists:products,slug',
            'payment_method_slug' => 'required|string|exists:payment_methods,slug',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors(), 'message'=>'Validasi error'], 400);
        }

        $product = \App\Models\Product::where('slug', $request->product_slug)->first();
        if (!$product) {
            return response()->json(['message' => 'Product not found'], 404);
        }

        $transactioncode ='';
        do {
            $transactioncode = uniqid('INV-' .strtoupper(Str::random(6)));
        } while (Transaction::where('transaction_code', $transactioncode)->exists());

        Transaction::create([
            'transaction_code' => $transactioncode,
            'game_id' => $request->game_id,
            'product_slug' => $request->product_slug,
            'price' => $product->price,
            'payment_method_slug' => $request->payment_method_slug,
            'status' => 'PENDING',
        ]);
        $transaction = new Transaction();
        $transaction->transaction_code = uniqid('TRX-');
        $transaction->game_id = $request->game_id;
        $transaction->product_slug = $request->product_slug;
        $transaction->price = $product->price;
        $transaction->payment_method_slug = $request->payment_method_slug;
        $transaction->status = 'PENDING';
        $transaction->save();

        return response()->json([
            'message' => 'Transaction created successfully',
            'transaction' => $transaction,
        ], 201);
    }
}
