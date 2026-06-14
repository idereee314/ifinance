<?php
namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class IncomeRequest extends FormRequest
{
    public function authorize(): bool { return true; }

    public function rules(): array
    {
        return [
            'business_id' => 'nullable|exists:businesses,id',
            'category_id' => 'nullable|exists:categories,id',
            'title' => 'required|string|max:255',
            'amount' => 'required|integer|min:0',
            'currency' => 'required|string|size:3',
            'source_type' => 'required|string|max:50',
            'date' => 'required|date',
            'is_recurring' => 'boolean',
            'frequency' => 'nullable|in:weekly,monthly,yearly',
            'notes' => 'nullable|string',
        ];
    }
}