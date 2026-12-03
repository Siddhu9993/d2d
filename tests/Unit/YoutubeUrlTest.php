<?php

namespace Tests\Unit;

use App\Support\YoutubeUrl;
use PHPUnit\Framework\TestCase;

class YoutubeUrlTest extends TestCase
{
    public function test_parses_standard_watch_url(): void
    {
        $id = YoutubeUrl::parseId('https://www.youtube.com/watch?v=xJQ8bGd9ATw');

        $this->assertSame('xJQ8bGd9ATw', $id);
        $this->assertTrue(YoutubeUrl::isValid('https://www.youtube.com/watch?v=xJQ8bGd9ATw'));
        $this->assertSame('https://www.youtube-nocookie.com/embed/xJQ8bGd9ATw', YoutubeUrl::embedUrl('https://www.youtube.com/watch?v=xJQ8bGd9ATw'));
        $this->assertSame('https://i.ytimg.com/vi/xJQ8bGd9ATw/hqdefault.jpg', YoutubeUrl::thumbnailUrl('https://www.youtube.com/watch?v=xJQ8bGd9ATw'));
    }

    public function test_parses_short_embed_and_shorts_urls(): void
    {
        $this->assertSame('nPjI_ShU1tQ', YoutubeUrl::parseId('https://youtu.be/nPjI_ShU1tQ?t=15'));
        $this->assertSame('AiSI59vj45c', YoutubeUrl::parseId('https://www.youtube.com/embed/AiSI59vj45c'));
        $this->assertSame('Yl9Frq8jB_Y', YoutubeUrl::parseId('https://www.youtube.com/shorts/Yl9Frq8jB_Y'));
    }

    public function test_rejects_invalid_or_non_youtube_urls(): void
    {
        $this->assertNull(YoutubeUrl::parseId('https://vimeo.com/123456789'));
        $this->assertNull(YoutubeUrl::parseId('javascript:alert(1)'));
        $this->assertNull(YoutubeUrl::parseId('https://www.youtube.com/watch?v=short'));
        $this->assertNull(YoutubeUrl::parseId(''));
        $this->assertFalse(YoutubeUrl::isValid('https://example.com/watch?v=xJQ8bGd9ATw'));
    }
}
