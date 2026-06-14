<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Business extends Model
{
    protected $fillable = ['name', 'type', 'currency', 'status'];

    public function user() { return $this->belongsTo(User::class); }
}