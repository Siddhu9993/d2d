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
        /** @var array<string, mixed> $validated */
        $validated = $request->safe()->only([
            'full_name',
            'phone',
            'email',
            'course_slug',
            'education',
            'experience_level',
            'preferred_mode',
            'preferred_contact_method',
            'source_page',
            'message',
        ]);

        $enquiry = $enquiryService->submitPublicEnquiry($validated, $request->ip());

        return back()->with('enquiry_success', [
            'id' => (string) $enquiry->id,
            'reference_code' => $enquiry->reference_code,
            'course_title' => $enquiry->course_title,
            'message' => "Thank you! Your enquiry ({$enquiry->reference_code}) for {$enquiry->course_title} has been submitted.",
        ]);
    }
}
