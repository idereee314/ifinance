<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class IncomeRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $userId = $this->user()->id;

        return [
            'title' => ['required', 'string', 'max:255'],
            'amount' => ['required', 'integer', 'min:0'],
            'currency' => ['required', 'string', 'max:3'],
            'source_type' => ['required', 'string', 'max:255'],
            'date' => ['required', 'date'],
            'business_id' => ['nullable', Rule::exists('businesses', 'id')->where('user_id', $userId)],
            'category_id' => ['nullable', Rule::exists('categories', 'id')->where('user_id', $userId)],
            'is_recurring' => ['boolean'],
            'frequency' => ['nullable', 'in:weekly,monthly,yearly'],
            'notes' => ['nullable', 'string'],
        ];
    }
}
