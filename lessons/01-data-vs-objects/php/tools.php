<?php
declare(strict_types=1);

// Object style in PHP: an interface, and one class for each tool.
// A PHP `trait` is not a Rust trait. It is a mixin that pastes methods
// into a class, so here it supplies the default `describe`.

interface Tool
{
    public function name(): string;
    public function call(string $input): string;
    public function describe(): string;
}

trait DefaultDescription
{
    public function describe(): string
    {
        return $this->name() . ': no description';
    }
}

final class WordCount implements Tool
{
    public function name(): string { return 'word_count'; }
    public function call(string $input): string
    {
        return (string) count(preg_split('/\s+/', trim($input), -1, PREG_SPLIT_NO_EMPTY));
    }
    public function describe(): string { return 'word_count: counts the words in the input'; }
}

final class Weather implements Tool
{
    use DefaultDescription;
    private const FAKE = ['Oslo' => 'Snow, -3 C', 'Lisbon' => 'Sunny, 19 C'];

    public function name(): string { return 'weather'; }
    public function call(string $city): string
    {
        return self::FAKE[$city] ?? throw new RuntimeException("no forecast for $city");
    }
}

final class Shout implements Tool
{
    use DefaultDescription;
    public function name(): string { return 'shout'; }
    public function call(string $input): string { return strtoupper($input); }
}

/** @param list<Tool> $tools */
function dispatch(array $tools, string $name, string $input): string
{
    foreach ($tools as $tool) {
        if ($tool->name() === $name) {
            return $tool->call($input);
        }
    }
    throw new RuntimeException("unknown tool $name");
}

if (realpath($_SERVER['SCRIPT_FILENAME'] ?? '') === __FILE__) {
    $tools = [new WordCount(), new Weather(), new Shout()];
    foreach ($tools as $t) {
        echo $t->describe() . "\n";
    }
    echo dispatch($tools, 'weather', 'Oslo') . "\n";
    echo dispatch($tools, 'shout', 'ship it') . "\n";
    try {
        dispatch($tools, 'translate', 'hei');
    } catch (RuntimeException $e) {
        echo 'error: ' . $e->getMessage() . "\n";
    }
}
