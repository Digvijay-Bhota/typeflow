/**
 * Code typing snippets, five or more per language (original content).
 *
 * Indented with spaces, ASCII only. The typing target skips each line's
 * leading indentation (see prompt.ts), so a snippet is typed the way an editor
 * with auto-indent would have you type it.
 *
 * prisma/seed.ts seeds these into new databases and migration 20270101000100
 * inserts them into existing ones; a test keeps the two identical.
 */
import { CODE_LANGUAGES, type CodeLanguage } from "@/lib/constants";
import { addedCode } from "./addedPassages";

const snippet = (...lines: string[]) => lines.join("\n");

const firstSnippets: Record<CodeLanguage, readonly string[]> = {
  javascript: [
    snippet(
      "function calculateWpm(correctChars, elapsedMs) {",
      "  const minutes = elapsedMs / 60000;",
      "  return (correctChars / 5) / minutes;",
      "}"
    ),
    snippet(
      "const total = cart",
      "  .filter((item) => item.inStock)",
      "  .map((item) => item.price * item.quantity)",
      "  .reduce((sum, value) => sum + value, 0);"
    ),
    snippet(
      "async function loadUser(id) {",
      "  const response = await fetch(`/api/users/${id}`);",
      "  if (!response.ok) {",
      '    throw new Error("User not found");',
      "  }",
      "  return response.json();",
      "}"
    ),
    snippet(
      "function debounce(fn, delayMs) {",
      "  let timer;",
      "  return (...args) => {",
      "    clearTimeout(timer);",
      "    timer = setTimeout(() => fn(...args), delayMs);",
      "  };",
      "}"
    ),
    snippet(
      "const groupByRole = (users) => {",
      "  const groups = {};",
      "  for (const { role, name } of users) {",
      "    groups[role] ??= [];",
      "    groups[role].push(name);",
      "  }",
      "  return groups;",
      "};"
    ),
  ],
  typescript: [
    snippet(
      "export const useTypingEngine = (config: EngineConfig) => {",
      "  const [state, setState] = useState(initialState);",
      "  ",
      "  useEffect(() => {",
      "    if (state.active) {",
      "      startTimer();",
      "    }",
      "  }, [state.active]);",
      "",
      "  return { state };",
      "};"
    ),
    snippet(
      "interface User {",
      "  id: number;",
      "  name: string;",
      '  role: "admin" | "member";',
      "}",
      "",
      "const isAdmin = (user: User): boolean =>",
      '  user.role === "admin";'
    ),
    snippet(
      "function groupBy<T, K extends string>(",
      "  items: T[],",
      "  key: (item: T) => K",
      "): Partial<Record<K, T[]>> {",
      "  const result: Partial<Record<K, T[]>> = {};",
      "  for (const item of items) {",
      "    (result[key(item)] ??= []).push(item);",
      "  }",
      "  return result;",
      "}"
    ),
    snippet(
      "type Result<T> =",
      "  | { ok: true; value: T }",
      "  | { ok: false; error: string };",
      "",
      "export function parseAge(input: string): Result<number> {",
      "  const age = Number(input);",
      "  return Number.isInteger(age) && age > 0",
      "    ? { ok: true, value: age }",
      '    : { ok: false, error: "Invalid age" };',
      "}"
    ),
    snippet(
      "class Queue<T> {",
      "  private items: T[] = [];",
      "",
      "  enqueue(item: T): void {",
      "    this.items.push(item);",
      "  }",
      "",
      "  dequeue(): T | undefined {",
      "    return this.items.shift();",
      "  }",
      "}"
    ),
  ],
  python: [
    snippet(
      "def get_user_by_id(user_id: int) -> dict:",
      '    """Fetch user from database."""',
      "    db = get_db_connection()",
      "    cursor = db.cursor()",
      '    cursor.execute("SELECT * FROM users WHERE id = ?", (user_id,))',
      "    return cursor.fetchone()"
    ),
    snippet(
      "def binary_search(values, target):",
      "    low, high = 0, len(values) - 1",
      "    while low <= high:",
      "        mid = (low + high) // 2",
      "        if values[mid] == target:",
      "            return mid",
      "        if values[mid] < target:",
      "            low = mid + 1",
      "        else:",
      "            high = mid - 1",
      "    return -1"
    ),
    snippet(
      "from collections import Counter",
      "",
      "def top_words(text: str, limit: int = 3):",
      "    words = text.lower().split()",
      "    counts = Counter(words)",
      "    return counts.most_common(limit)"
    ),
    snippet(
      "class BankAccount:",
      "    def __init__(self, owner, balance=0):",
      "        self.owner = owner",
      "        self.balance = balance",
      "",
      "    def deposit(self, amount):",
      "        if amount <= 0:",
      '            raise ValueError("Amount must be positive")',
      "        self.balance += amount",
      "        return self.balance"
    ),
    snippet(
      'with open("scores.csv") as file:',
      "    rows = [line.strip().split(',') for line in file]",
      "",
      "passed = {name: int(score)",
      "          for name, score in rows",
      "          if int(score) >= 40}",
      'print(f"{len(passed)} students passed")'
    ),
  ],
  java: [
    snippet(
      "public static void main(String[] args) {",
      '    System.out.println("Hello, World!");',
      "    ",
      "    for (int i = 0; i < 10; i++) {",
      "        if (i % 2 == 0) {",
      '            System.out.println(i + " is even");',
      "        }",
      "    }",
      "}"
    ),
    snippet(
      "public class Counter {",
      "    private int count;",
      "",
      "    public synchronized void increment() {",
      "        count++;",
      "    }",
      "",
      "    public int getCount() {",
      "        return count;",
      "    }",
      "}"
    ),
    snippet(
      "Map<String, Integer> stock = new HashMap<>();",
      'stock.put("apple", 40);',
      'stock.merge("apple", 10, Integer::sum);',
      "",
      "for (var entry : stock.entrySet()) {",
      '    System.out.printf("%s: %d%n",',
      "        entry.getKey(), entry.getValue());",
      "}"
    ),
    snippet(
      "List<String> names = users.stream()",
      "    .filter(user -> user.isActive())",
      "    .map(User::getName)",
      "    .sorted()",
      "    .collect(Collectors.toList());"
    ),
    snippet(
      "static boolean isPalindrome(String text) {",
      "    int left = 0;",
      "    int right = text.length() - 1;",
      "    while (left < right) {",
      "        if (text.charAt(left++) != text.charAt(right--)) {",
      "            return false;",
      "        }",
      "    }",
      "    return true;",
      "}"
    ),
  ],
  c: [
    snippet(
      "#include <stdio.h>",
      "",
      "int main(void) {",
      "    int sum = 0;",
      "    for (int i = 1; i <= 100; i++) {",
      "        sum += i;",
      "    }",
      '    printf("Sum = %d\\n", sum);',
      "    return 0;",
      "}"
    ),
    snippet(
      "void swap(int *a, int *b) {",
      "    int temp = *a;",
      "    *a = *b;",
      "    *b = temp;",
      "}"
    ),
    snippet(
      "struct Node {",
      "    int value;",
      "    struct Node *next;",
      "};",
      "",
      "struct Node *push(struct Node *head, int value) {",
      "    struct Node *node = malloc(sizeof(*node));",
      "    if (node == NULL) return head;",
      "    node->value = value;",
      "    node->next = head;",
      "    return node;",
      "}"
    ),
    snippet(
      "size_t length(const char *text) {",
      "    const char *end = text;",
      "    while (*end != '\\0') {",
      "        end++;",
      "    }",
      "    return (size_t)(end - text);",
      "}"
    ),
    snippet(
      "int factorial(int n) {",
      "    if (n <= 1) {",
      "        return 1;",
      "    }",
      "    return n * factorial(n - 1);",
      "}"
    ),
  ],
  cpp: [
    snippet(
      "#include <iostream>",
      "#include <vector>",
      "",
      "int main() {",
      "    std::vector<int> numbers = {1, 2, 3, 4, 5};",
      "    ",
      "    for (const auto& num : numbers) {",
      "        std::cout << num << std::endl;",
      "    }",
      "    ",
      "    return 0;",
      "}"
    ),
    snippet(
      "template <typename T>",
      "T maxOf(const T& a, const T& b) {",
      "    return a > b ? a : b;",
      "}"
    ),
    snippet(
      "std::map<std::string, int> counts;",
      "std::string word;",
      "while (std::cin >> word) {",
      "    ++counts[word];",
      "}",
      "for (const auto& [key, value] : counts) {",
      '    std::cout << key << ": " << value << "\\n";',
      "}"
    ),
    snippet(
      "class Rectangle {",
      "public:",
      "    Rectangle(double w, double h) : w_(w), h_(h) {}",
      "    double area() const { return w_ * h_; }",
      "",
      "private:",
      "    double w_;",
      "    double h_;",
      "};"
    ),
    snippet(
      "std::vector<int> v = {4, 1, 3, 2};",
      "std::sort(v.begin(), v.end(),",
      "    [](int a, int b) { return a > b; });",
      "auto it = std::find(v.begin(), v.end(), 3);"
    ),
  ],
  csharp: [
    snippet(
      "public record Product(string Name, decimal Price);",
      "",
      "var cheap = products",
      "    .Where(p => p.Price < 100m)",
      "    .OrderBy(p => p.Name)",
      "    .ToList();"
    ),
    snippet(
      "public class Stack<T>",
      "{",
      "    private readonly List<T> _items = new();",
      "",
      "    public void Push(T item) => _items.Add(item);",
      "",
      "    public T Pop()",
      "    {",
      "        var item = _items[^1];",
      "        _items.RemoveAt(_items.Count - 1);",
      "        return item;",
      "    }",
      "}"
    ),
    snippet(
      "public async Task<string> FetchAsync(string url)",
      "{",
      "    using var client = new HttpClient();",
      "    var response = await client.GetAsync(url);",
      "    response.EnsureSuccessStatusCode();",
      "    return await response.Content.ReadAsStringAsync();",
      "}"
    ),
    snippet(
      "foreach (var (name, score) in results)",
      "{",
      "    var grade = score switch",
      "    {",
      '        >= 90 => "A",',
      '        >= 75 => "B",',
      '        _ => "C",',
      "    };",
      '    Console.WriteLine($"{name}: {grade}");',
      "}"
    ),
    snippet(
      "if (!int.TryParse(input, out var age) || age < 0)",
      "{",
      "    throw new ArgumentException(",
      '        "Age must be a positive number", nameof(input));',
      "}"
    ),
  ],
  go: [
    snippet(
      "package main",
      "",
      'import "fmt"',
      "",
      "func main() {",
      '    names := []string{"Asha", "Ravi", "Meena"}',
      "    for i, name := range names {",
      '        fmt.Printf("%d: %s\\n", i+1, name)',
      "    }",
      "}"
    ),
    snippet(
      "func divide(a, b float64) (float64, error) {",
      "    if b == 0 {",
      '        return 0, errors.New("division by zero")',
      "    }",
      "    return a / b, nil",
      "}"
    ),
    snippet(
      "type Server struct {",
      "    mu    sync.Mutex",
      "    count int",
      "}",
      "",
      "func (s *Server) Hit() int {",
      "    s.mu.Lock()",
      "    defer s.mu.Unlock()",
      "    s.count++",
      "    return s.count",
      "}"
    ),
    snippet(
      "results := make(chan int)",
      "for _, url := range urls {",
      "    go func(u string) {",
      "        results <- fetch(u)",
      "    }(url)",
      "}",
      "total := 0",
      "for range urls {",
      "    total += <-results",
      "}"
    ),
    snippet(
      "func handler(w http.ResponseWriter, r *http.Request) {",
      '    w.Header().Set("Content-Type", "application/json")',
      "    json.NewEncoder(w).Encode(map[string]string{",
      '        "status": "ok",',
      "    })",
      "}"
    ),
  ],
  rust: [
    snippet(
      "fn main() {",
      "    let numbers = vec![1, 2, 3, 4, 5];",
      "    let total: i32 = numbers.iter().sum();",
      '    println!("total = {total}");',
      "}"
    ),
    snippet(
      "struct Point {",
      "    x: f64,",
      "    y: f64,",
      "}",
      "",
      "impl Point {",
      "    fn distance(&self, other: &Point) -> f64 {",
      "        let dx = self.x - other.x;",
      "        let dy = self.y - other.y;",
      "        (dx * dx + dy * dy).sqrt()",
      "    }",
      "}"
    ),
    snippet(
      "fn parse_port(input: &str) -> Result<u16, String> {",
      "    input",
      "        .trim()",
      "        .parse::<u16>()",
      '        .map_err(|e| format!("bad port: {e}"))',
      "}"
    ),
    snippet(
      "let mut counts = HashMap::new();",
      "for word in text.split_whitespace() {",
      "    *counts.entry(word).or_insert(0) += 1;",
      "}"
    ),
    snippet(
      "enum Shape {",
      "    Circle(f64),",
      "    Square(f64),",
      "}",
      "",
      "fn area(shape: &Shape) -> f64 {",
      "    match shape {",
      "        Shape::Circle(r) => 3.14159 * r * r,",
      "        Shape::Square(side) => side * side,",
      "    }",
      "}"
    ),
  ],
  php: [
    snippet(
      "<?php",
      "function greet(string $name): string",
      "{",
      '    return "Hello, " . htmlspecialchars($name);',
      "}",
      "",
      'echo greet($_GET["name"] ?? "guest");'
    ),
    snippet(
      '$stmt = $pdo->prepare("SELECT * FROM users WHERE id = ?");',
      "$stmt->execute([$id]);",
      "$user = $stmt->fetch(PDO::FETCH_ASSOC);",
      "",
      "if ($user === false) {",
      "    http_response_code(404);",
      "    exit;",
      "}"
    ),
    snippet(
      "$active = array_filter(",
      "    $users,",
      "    fn(array $user) => $user['active'] === true",
      ");",
      "$names = array_column($active, 'name');",
      "sort($names);"
    ),
    snippet(
      "final class Cart",
      "{",
      "    private array $items = [];",
      "",
      "    public function add(string $sku, int $qty = 1): void",
      "    {",
      "        $this->items[$sku] ??= 0;",
      "        $this->items[$sku] += $qty;",
      "    }",
      "}"
    ),
    snippet(
      "foreach ($orders as $id => $total) {",
      '    $label = $total > 500 ? "priority" : "normal";',
      '    printf("#%d %s%s", $id, $label, PHP_EOL);',
      "}"
    ),
  ],
  sql: [
    snippet(
      "SELECT u.id, u.username, COUNT(o.id) as order_count",
      "FROM users u",
      "LEFT JOIN orders o ON u.id = o.user_id",
      "WHERE u.status = 'ACTIVE'",
      "GROUP BY u.id, u.username",
      "HAVING COUNT(o.id) > 5",
      "ORDER BY order_count DESC;"
    ),
    snippet(
      "CREATE TABLE products (",
      "    id SERIAL PRIMARY KEY,",
      "    name VARCHAR(120) NOT NULL,",
      "    price NUMERIC(10, 2) CHECK (price >= 0),",
      "    created_at TIMESTAMP DEFAULT now()",
      ");"
    ),
    snippet(
      "WITH monthly AS (",
      "    SELECT date_trunc('month', paid_at) AS month,",
      "           SUM(amount) AS revenue",
      "    FROM payments",
      "    GROUP BY 1",
      ")",
      "SELECT month, revenue",
      "FROM monthly",
      "ORDER BY month DESC",
      "LIMIT 12;"
    ),
    snippet(
      "UPDATE accounts",
      "SET balance = balance - 500,",
      "    updated_at = now()",
      "WHERE id = 42 AND balance >= 500",
      "RETURNING id, balance;"
    ),
    snippet(
      "SELECT name, department, salary,",
      "       RANK() OVER (",
      "           PARTITION BY department",
      "           ORDER BY salary DESC",
      "       ) AS position",
      "FROM employees;"
    ),
  ],
  html: [
    snippet(
      "<!DOCTYPE html>",
      '<html lang="en">',
      "  <head>",
      '    <meta charset="utf-8">',
      "    <title>My Portfolio</title>",
      "  </head>",
      "  <body>",
      "    <h1>Hello</h1>",
      "  </body>",
      "</html>"
    ),
    snippet(
      '<form action="/contact" method="post">',
      '  <label for="email">Email</label>',
      '  <input id="email" type="email" required>',
      '  <button type="submit">Send</button>',
      "</form>"
    ),
    snippet(
      '<nav aria-label="Main">',
      "  <ul>",
      '    <li><a href="/">Home</a></li>',
      '    <li><a href="/projects">Projects</a></li>',
      '    <li><a href="/about">About</a></li>',
      "  </ul>",
      "</nav>"
    ),
    snippet(
      "<table>",
      "  <caption>Scores</caption>",
      "  <thead>",
      '    <tr><th scope="col">Name</th></tr>',
      "  </thead>",
      "  <tbody>",
      "    <tr><td>Asha</td></tr>",
      "  </tbody>",
      "</table>"
    ),
    snippet(
      '<article class="card">',
      '  <img src="cover.jpg" alt="Orchard in bloom">',
      "  <h2>Spring harvest</h2>",
      '  <p>Fresh from the <time datetime="2027-04">April</time>',
      "  blossom.</p>",
      "</article>"
    ),
  ],
  css: [
    snippet(
      ".card {",
      "  display: flex;",
      "  flex-direction: column;",
      "  gap: 1rem;",
      "  padding: 1.5rem;",
      "  border-radius: 12px;",
      "}"
    ),
    snippet(
      ".gallery {",
      "  display: grid;",
      "  grid-template-columns:",
      "    repeat(auto-fill, minmax(240px, 1fr));",
      "  gap: 24px;",
      "}"
    ),
    snippet(
      ":root {",
      "  --accent: #0f766e;",
      "  --text: #111827;",
      "}",
      "",
      "a:hover {",
      "  color: var(--accent);",
      "  text-decoration: underline;",
      "}"
    ),
    snippet(
      "@media (prefers-color-scheme: dark) {",
      "  body {",
      "    background: #0a0a0a;",
      "    color: #f5f5f5;",
      "  }",
      "}"
    ),
    snippet(
      "@keyframes fade-in {",
      "  from { opacity: 0; transform: translateY(8px); }",
      "  to { opacity: 1; transform: translateY(0); }",
      "}",
      "",
      ".panel {",
      "  animation: fade-in 200ms ease-out;",
      "}"
    ),
  ],
};

export const codeSnippets = Object.fromEntries(
  CODE_LANGUAGES.map((name) => [name, [...firstSnippets[name], ...addedCode[name]]])
) as unknown as Record<CodeLanguage, readonly string[]>;
