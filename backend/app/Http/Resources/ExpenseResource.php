<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Facades\Storage;

class ExpenseResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'business_id' => $this->business_id,
            'category_id' => $this->category_id,
            'title' => $this->title,
            'amount' => (int) $this->amount,
            'currency' => $this->currency,
            'date' => $this->date?->toDateString(),
            'is_recurring' => (bool) $this->is_recurring,
            'frequency' => $this->frequency,
            'receipt_url' => $this->receipt_path ? Storage::disk('public')->url($this->receipt_path) : null,
            'notes' => $this->notes,
        ];
    }
}
