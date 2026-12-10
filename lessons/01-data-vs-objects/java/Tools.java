import java.util.List;
import java.util.Map;

// Object style in Java: an interface, and one class for each tool.
// A default method adds an operation without breaking existing tools.
public final class Tools {

    public interface Tool {
        String name();
        String call(String input) throws ToolException;

        default String describe() {
            return name() + ": no description";
        }
    }

    public static final class ToolException extends Exception {
        public ToolException(String message) { super(message); }
    }

    public static final class WordCount implements Tool {
        public String name() { return "word_count"; }
        public String call(String input) {
            String trimmed = input.trim();
            return String.valueOf(trimmed.isEmpty() ? 0 : trimmed.split("\\s+").length);
        }
        @Override public String describe() { return "word_count: counts the words in the input"; }
    }

    public static final class Weather implements Tool {
        private static final Map<String, String> FAKE = Map.of("Oslo", "Snow, -3 C", "Lisbon", "Sunny, 19 C");
        public String name() { return "weather"; }
        public String call(String city) throws ToolException {
            String forecast = FAKE.get(city);
            if (forecast == null) throw new ToolException("no forecast for " + city);
            return forecast;
        }
    }

    public static final class Shout implements Tool {
        public String name() { return "shout"; }
        public String call(String input) { return input.toUpperCase(); }
    }

    public static String dispatch(List<Tool> tools, String name, String input) throws ToolException {
        for (Tool t : tools) {
            if (t.name().equals(name)) return t.call(input);
        }
        throw new ToolException("unknown tool " + name);
    }

    public static void main(String[] args) throws Exception {
        List<Tool> tools = List.of(new WordCount(), new Weather(), new Shout());
        for (Tool t : tools) System.out.println(t.describe());
        System.out.println(dispatch(tools, "weather", "Oslo"));
        System.out.println(dispatch(tools, "shout", "ship it"));
        try {
            dispatch(tools, "translate", "hei");
        } catch (ToolException e) {
            System.out.println("error: " + e.getMessage());
        }
    }
}
