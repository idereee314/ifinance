<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class IncomeSource extends Model
{
    protected $fillable = [
        'business_id', 'category_id', 'title', 'amount', 'currency',
        'source_type', 'date', 'is_recurring', 'frequency', 'notes',
    ];

    protected $casts = [
        'date' => 'date',
        'is_recurring' => 'boolean',
        'amount' => 'integer',
    ];

    public function user() { return $this->belongsTo(User::class); }
    public function business() { return $this->belongsTo(Business::class); }
    public function category() { return $this->belongsTo(Category::class); }
}