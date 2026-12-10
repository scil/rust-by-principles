<?php
declare(strict_types=1);

// Plain checks, no test framework: php lesson_test.php

require __DIR__ . '/messages.php';
require __DIR__ . '/tools.php';

$failures = 0;
function check(string $name, bool $ok): void
{
    global $failures;
    echo ($ok ? 'ok      ' : 'FAILED  ') . $name . "\n";
    if (!$ok) {
        $failures++;
    }
}

$tools = [new WordCount(), new Weather(), new Shout()];

check('renders a tool call', render(new ToolCall('c1', 'weather', 'Oslo')) === '-> weather(Oslo)');
check('hides tool traffic from the chat', !shown_in_chat(new ToolResult('c1', 'ok')));
check('rounds tokens up', estimate_tokens(new User('hello')) === 2);
check('dispatches by name', dispatch($tools, 'word_count', 'a b c') === '3');
check('keeps the default description', (new Shout())->describe() === 'shout: no description');
try {
    dispatch($tools, 'translate', 'hei');
    check('reports an unknown tool', false);
} catch (RuntimeException $e) {
    check('reports an unknown tool', $e->getMessage() === 'unknown tool translate');
}

exit($failures > 0 ? 1 : 0);
