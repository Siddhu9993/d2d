<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <title>New Dream2Dev Student Enquiry</title>
</head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #f4f6fb; color: #111827; padding: 24px;">
    <div style="max-width: 580px; margin: 0 auto; background: #ffffff; border-radius: 12px; border: 1px solid #e5eaf2; padding: 28px;">
        <p style="margin: 0 0 8px; font-size: 12px; font-weight: 700; color: #0070f8; text-transform: uppercase;">
            Dream2Dev Admin Alert
        </p>
        <h1 style="margin: 0 0 16px; font-size: 20px; color: #0d0d1b;">
            New Enquiry: {{ $enquiry->course_title }}
        </h1>
        <table style="width: 100%; border-collapse: collapse; font-size: 14px; margin-bottom: 20px;">
            <tr><td style="padding: 6px 0; color: #64748b;">Reference</td><td style="padding: 6px 0; font-weight: 600;">{{ $enquiry->reference_code }}</td></tr>
            <tr><td style="padding: 6px 0; color: #64748b;">Name</td><td style="padding: 6px 0; font-weight: 600;">{{ $enquiry->full_name }}</td></tr>
            <tr><td style="padding: 6px 0; color: #64748b;">Email</td><td style="padding: 6px 0;">{{ $enquiry->email }}</td></tr>
            <tr><td style="padding: 6px 0; color: #64748b;">Mobile</td><td style="padding: 6px 0;">{{ $enquiry->phone }}</td></tr>
            @if ($enquiry->source_page)
                <tr><td style="padding: 6px 0; color: #64748b;">Source</td><td style="padding: 6px 0;">{{ $enquiry->source_page }}</td></tr>
            @endif
        </table>
        <a href="{{ $adminUrl }}" style="display: inline-block; background: #0070f8; color: #ffffff; text-decoration: none; font-weight: 600; font-size: 14px; padding: 10px 18px; border-radius: 8px;">
            View in Admin CRM
        </a>
    </div>
</body>
</html>
