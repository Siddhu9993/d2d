<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <title>Dream2Dev Enquiry Received</title>
</head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #f4f6fb; color: #111827; padding: 24px;">
    <div style="max-width: 580px; margin: 0 auto; background: #ffffff; border-radius: 12px; border: 1px solid #e5eaf2; padding: 28px;">
        <p style="margin: 0 0 8px; font-size: 12px; font-weight: 700; color: #0070f8; text-transform: uppercase; letter-spacing: 0.08em;">
            Dream2Dev • Learn. Build. Grow.
        </p>
        <h1 style="margin: 0 0 16px; font-size: 22px; color: #0d0d1b;">
            Thank you for your enquiry, {{ $enquiry->full_name }}
        </h1>
        <p style="margin: 0 0 16px; font-size: 15px; line-height: 1.6; color: #475569;">
            We have received your course enquiry for <strong>{{ $enquiry->course_title }}</strong>. Our team will review your details and reach out to guide you on the next steps.
        </p>
        <div style="background: #f5f7fc; border: 1px solid #e5eaf2; border-radius: 8px; padding: 14px 16px; margin-bottom: 20px;">
            <p style="margin: 0 0 6px; font-size: 13px; color: #64748b;">Enquiry Reference</p>
            <p style="margin: 0; font-size: 16px; font-weight: 700; color: #0d0d1b;">{{ $enquiry->reference_code }}</p>
        </div>
        @if ($contactEmail)
            <p style="margin: 0; font-size: 13px; color: #64748b;">
                If you need to update anything, reply to <a href="mailto:{{ $contactEmail }}" style="color: #0070f8;">{{ $contactEmail }}</a>.
            </p>
        @endif
    </div>
</body>
</html>
