<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class IncomeResource extends JsonResource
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
            'source_type' => $this->source_type,
            'date' => $this->date?->toDateString(),
            'is_recurring' => (bool) $this->is_recurring,
            'frequency' => $this->frequency,
            'notes' => $this->notes,
        ];
    }
}
