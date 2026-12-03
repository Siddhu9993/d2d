<?php

declare(strict_types=1);

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Http\Requests\Public\StoreEnquiryRequest;
use App\Services\EnquiryService;
use Illuminate\Http\RedirectResponse;

class EnquiryController extends Controller
{
    public function store(StoreEnquiryRequest $request, EnquiryService $enquiryService): RedirectResponse
    {
        /** @var array{full_name: string, phone: string, email: string, course_slug: string, message: string} $validated */
        $validated = $request->safe()->only([
            'full_name',
            'phone',
            'email',
            'course_slug',
            'message',
        ]);

        $enquiry = $enquiryService->submitPublicEnquiry($validated, $request->ip());

        return back()->with('enquiry_success', [
            'id' => (string) $enquiry->id,
            'course_title' => $enquiry->course_title,
            'message' => "Thank you! Your enquiry for {$enquiry->course_title} has been submitted.",
        ]);
    }
}
