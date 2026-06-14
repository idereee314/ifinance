<?php
namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    use HasApiTokens, Notifiable;

    protected $fillable = ['name', 'email', 'password', 'locale', 'theme', 'base_currency'];
    protected $hidden = ['password', 'remember_token'];
    protected $casts = ['password' => 'hashed'];

    public function businesses() { return $this->hasMany(Business::class); }
    public function categories() { return $this->hasMany(Category::class); }
    public function incomes() { return $this->hasMany(IncomeSource::class); }
    public function expenses() { return $this->hasMany(Expense::class); }
}