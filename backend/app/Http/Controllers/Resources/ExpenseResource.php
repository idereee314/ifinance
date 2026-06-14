<?php
namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Facades\Storage;

class ExpenseResource extends JsonResource
{
    public function toArray($request): array
    {
        return [
            'id' => $this->id,
            'business_id' => $this->business_id,
            'category_id' => $this->category_id,
            'title' => $this->title,
            'amount' => $this->amount,
            'currency' => $this->currency,
            'date' => $this->date->toDateString(),
            'is_recurring' => $this->is_recurring,
            'frequency' => $this->frequency,
            'receipt_url' => $this->receipt_path ? Storage::url($this->receipt_path) : null,
            'notes' => $this->notes,
        ];
    }
}