<?php

declare(strict_types=1);

namespace App\Mail;

use App\Models\Enquiry;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class EnquiryAcknowledgementMail extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(
        public readonly Enquiry $enquiry,
        public readonly ?string $contactEmail = null,
    ) {}

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: "Dream2Dev Enquiry Received — {$this->enquiry->reference_code}",
        );
    }

    public function content(): Content
    {
        return new Content(
            view: 'emails.enquiry-acknowledgement',
        );
    }
}
