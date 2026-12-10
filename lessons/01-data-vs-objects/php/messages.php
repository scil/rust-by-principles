<?php
declare(strict_types=1);

// Data structure style in PHP 8.2+: one small readonly class per message
// kind, and functions that use `match`. PHP enums cannot carry data per
// case, so classes play that role. A `match` with no matching arm throws
// UnhandledMatchError, but only at run time.

interface Message {}
final readonly class User implements Message { public function __construct(public string $text) {} }
final readonly class Assistant implements Message { public function __construct(public string $text) {} }
final readonly class ToolCall implements Message {
    public function __construct(public string $id, public string $name, public string $args) {}
}
final readonly class ToolResult implements Message {
    public function __construct(public string $id, public string $output) {}
}

function render(Message $m): string
{
    return match (true) {
        $m instanceof User => "you: {$m->text}",
        $m instanceof Assistant => "bot: {$m->text}",
        $m instanceof ToolCall => "-> {$m->name}({$m->args})",
        $m instanceof ToolResult => "<- {$m->output}",
    };
}

function estimate_tokens(Message $m): int
{
    $length = match (true) {
        $m instanceof User, $m instanceof Assistant => strlen($m->text),
        $m instanceof ToolCall => strlen($m->name) + strlen($m->args),
        $m instanceof ToolResult => strlen($m->output),
    };
    return intdiv($length + 3, 4);
}

function shown_in_chat(Message $m): bool
{
    return $m instanceof User || $m instanceof Assistant;
}

if (realpath($_SERVER['SCRIPT_FILENAME'] ?? '') === __FILE__) {
    $chat = [
        new User('Weather in Oslo?'),
        new ToolCall('c1', 'weather', '{"city":"Oslo"}'),
        new ToolResult('c1', 'Snow, -3 C'),
        new Assistant('It snows in Oslo, -3 C.'),
    ];
    foreach ($chat as $m) {
        echo (shown_in_chat($m) ? ' ' : '*') . ' ' . render($m) . "\n";
    }
    echo 'about ' . array_sum(array_map('estimate_tokens', $chat)) . " tokens\n";
}
