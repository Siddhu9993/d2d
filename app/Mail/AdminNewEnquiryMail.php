<?php

declare(strict_types=1);

namespace App\Mail;

use App\Models\Enquiry;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class AdminNewEnquiryMail extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(
        public readonly Enquiry $enquiry,
        public readonly string $adminUrl,
    ) {}

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: "[Dream2Dev] New Enquiry ({$this->enquiry->reference_code}) — {$this->enquiry->course_title}",
        );
    }

    public function content(): Content
    {
        return new Content(
            view: 'emails.admin-new-enquiry',
        );
    }
}
