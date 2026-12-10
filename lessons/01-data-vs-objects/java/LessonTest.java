import java.util.List;

// Plain checks, no test framework: javac -d out *.java && java -cp out LessonTest
public final class LessonTest {
    private static int failures = 0;

    private static void check(String name, boolean ok) {
        System.out.println((ok ? "ok      " : "FAILED  ") + name);
        if (!ok) failures++;
    }

    public static void main(String[] args) throws Exception {
        check("renders a tool call",
            Messages.render(new Messages.ToolCall("c1", "weather", "Oslo")).equals("-> weather(Oslo)"));
        check("hides tool traffic from the chat",
            !Messages.shownInChat(new Messages.ToolResult("c1", "ok")));
        check("rounds tokens up",
            Messages.estimateTokens(new Messages.User("hello")) == 2);

        List<Tools.Tool> tools = List.of(new Tools.WordCount(), new Tools.Weather(), new Tools.Shout());
        check("dispatches by name", Tools.dispatch(tools, "word_count", "a b c").equals("3"));
        check("keeps the default description", new Tools.Shout().describe().equals("shout: no description"));
        try {
            Tools.dispatch(tools, "translate", "hei");
            check("reports an unknown tool", false);
        } catch (Tools.ToolException e) {
            check("reports an unknown tool", e.getMessage().equals("unknown tool translate"));
        }

        if (failures > 0) System.exit(1);
    }
}
