import java.util.List;

// Data structure style in Java 17: a sealed interface closes the set of
// message kinds, and records hold the data. Behavior lives in static methods.
public final class Messages {

    public sealed interface Message permits User, Assistant, ToolCall, ToolResult {}
    public record User(String text) implements Message {}
    public record Assistant(String text) implements Message {}
    public record ToolCall(String id, String name, String args) implements Message {}
    public record ToolResult(String id, String output) implements Message {}

    public static String render(Message m) {
        if (m instanceof User u) return "you: " + u.text();
        if (m instanceof Assistant a) return "bot: " + a.text();
        if (m instanceof ToolCall c) return "-> " + c.name() + "(" + c.args() + ")";
        if (m instanceof ToolResult r) return "<- " + r.output();
        // Java 17 cannot check that the chain covers every kind.
        // Java 21 can, with `switch (m) { case User u -> ... }`.
        throw new IllegalStateException("unknown message " + m);
    }

    public static int estimateTokens(Message m) {
        int length;
        if (m instanceof User u) length = u.text().length();
        else if (m instanceof Assistant a) length = a.text().length();
        else if (m instanceof ToolCall c) length = c.name().length() + c.args().length();
        else if (m instanceof ToolResult r) length = r.output().length();
        else throw new IllegalStateException("unknown message " + m);
        return (length + 3) / 4;
    }

    public static boolean shownInChat(Message m) {
        return m instanceof User || m instanceof Assistant;
    }

    public static void main(String[] args) {
        List<Message> chat = List.of(
            new User("Weather in Oslo?"),
            new ToolCall("c1", "weather", "{\"city\":\"Oslo\"}"),
            new ToolResult("c1", "Snow, -3 C"),
            new Assistant("It snows in Oslo, -3 C."));
        for (Message m : chat) {
            System.out.println((shownInChat(m) ? "  " : "* ") + render(m));
        }
        System.out.println("about " + chat.stream().mapToInt(Messages::estimateTokens).sum() + " tokens");
    }
}
