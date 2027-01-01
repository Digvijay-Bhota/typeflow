-- Hindi passages (there were none, so a Hindi test could not start) and more
-- code snippets (there was one per language). Data only.
-- Idempotent: text that is already present is skipped.
--
-- The text is src/features/typing/lib/hindiPassages.ts and codePassages.ts,
-- which also seed new databases. tests/unit/typingContent.test.ts keeps this
-- file identical to them.

INSERT INTO "passages" ("id", "content", "language", "category", "difficulty", "mode", "wordCount", "charCount", "isActive")
SELECT gen_random_uuid(), v."content", 'HINDI'::"Language", 'general', 'INTERMEDIATE'::"Difficulty", 'NORMAL'::"PassageMode", v."wordCount", v."charCount", true
FROM (VALUES
    ('सुबह की हवा में एक अलग ही ताजगी होती है। जब शहर अभी पूरी तरह जागा नहीं होता, तब सड़कों पर कुछ लोग टहलते दिखाई देते हैं। दूध वाले की साइकिल की घंटी और पक्षियों की आवाज मिलकर दिन की शुरुआत का एहसास कराती हैं। जो लोग इस समय उठते हैं, उनके पास अपने लिए थोड़ा शांत समय होता है।', 60, 272),
    ('पहाड़ों में रहने वाले लोग मौसम को बहुत ध्यान से पढ़ते हैं। बादलों का रंग, हवा की दिशा और पेड़ों की हलचल देखकर वे बता देते हैं कि बारिश कब आएगी। यह ज्ञान किसी किताब से नहीं, बल्कि वर्षों के अनुभव से आता है। बुजुर्ग इसे बच्चों को कहानियों के रूप में सिखाते हैं।', 54, 259),
    ('सेब के बागान में मेहनत पूरे साल चलती है। सर्दियों में पेड़ों की छंटाई की जाती है और वसंत में फूलों की देखभाल होती है। गर्मियों में किसान पानी और कीड़ों पर नजर रखता है। शरद ऋतु में जब फल लाल हो जाते हैं, तब पूरा परिवार मिलकर तुड़ाई करता है।', 51, 239),
    ('अच्छी टाइपिंग सीखने के लिए धैर्य सबसे जरूरी है। शुरुआत में गति के पीछे भागने के बजाय सही उंगली से सही कुंजी दबाने का अभ्यास करें। आंखें स्क्रीन पर रखें और कीबोर्ड को बार बार न देखें। कुछ हफ्तों के नियमित अभ्यास के बाद आपकी उंगलियां खुद रास्ता याद कर लेती हैं।', 52, 259),
    ('किताबें हमें ऐसी जगहों पर ले जाती हैं जहां हम कभी गए नहीं। एक अच्छी कहानी पढ़ते हुए हम किसी और की आंखों से दुनिया देखने लगते हैं। इससे सोच बड़ी होती है और दूसरों को समझना आसान हो जाता है। हर दिन कुछ पन्ने पढ़ने की आदत लंबे समय में बहुत काम आती है।', 55, 247),
    ('गांव की चौपाल पर शाम को लोग इकट्ठा होते हैं। कोई खेती की बात करता है तो कोई बच्चों की पढ़ाई की। चाय के साथ पुरानी यादें ताजा होती हैं और नई योजनाएं बनती हैं। यहां हर समस्या पर सबकी राय मिलती है, चाहे किसी ने मांगी हो या नहीं।', 50, 225),
    ('कंप्यूटर प्रोग्राम लिखना किसी समस्या को छोटे हिस्सों में बांटने की कला है। पहले यह समझना होता है कि क्या चाहिए, फिर एक एक कदम तय किया जाता है। गलतियां होना सामान्य बात है। अच्छा प्रोग्रामर गलती का कारण ढूंढता है और उससे कुछ नया सीखता है।', 47, 237),
    ('स्वस्थ रहने के लिए बड़े बदलावों की नहीं, छोटी आदतों की जरूरत होती है। समय पर सोना, पर्याप्त पानी पीना और रोज थोड़ा चलना शरीर को बहुत लाभ देता है। भोजन में मौसमी फल और सब्जियां शामिल करें। सबसे जरूरी बात यह है कि जो शुरू करें, उसे जारी रखें।', 50, 240),
    ('रेल यात्रा का अपना अलग आनंद है। खिड़की के बाहर खेत, नदियां और छोटे स्टेशन एक के बाद एक गुजरते जाते हैं। सफर में अनजान लोग भी बातचीत करने लगते हैं और खाना बांटकर खाते हैं। मंजिल पर पहुंचने तक कई नए चेहरे पहचाने से लगने लगते हैं।', 48, 227),
    ('इंटरनेट ने जानकारी को हर हाथ तक पहुंचा दिया है। आज एक छोटे कस्बे का विद्यार्थी भी दुनिया के अच्छे शिक्षकों से पढ़ सकता है। फिर भी हर बात पर तुरंत भरोसा करना ठीक नहीं है। किसी खबर को आगे भेजने से पहले उसका स्रोत जरूर जांच लें।', 48, 225),
    ('बारिश के पहले दिन मिट्टी से जो खुशबू उठती है, वह बचपन की याद दिला देती है। बच्चे कागज की नाव बनाकर पानी में छोड़ते हैं और घरों में पकौड़े तले जाते हैं। किसान आसमान की ओर देखकर राहत की सांस लेता है, क्योंकि अब खेत फिर से हरे होंगे।', 50, 230),
    ('नौकरी के साक्षात्कार की तैयारी केवल सवाल रटने से पूरी नहीं होती। अपने काम के बारे में साफ और छोटे वाक्यों में बताने का अभ्यास करें। जिस बात का उत्तर न पता हो, उसे ईमानदारी से स्वीकार करें और बताएं कि आप उसे कैसे सीखेंगे। आत्मविश्वास तैयारी से ही आता है।', 51, 253)
) AS v("content", "wordCount", "charCount")
WHERE NOT EXISTS (SELECT 1 FROM "passages" p WHERE p."content" = v."content");

INSERT INTO "passages" ("id", "content", "language", "codeLanguage", "difficulty", "mode", "wordCount", "charCount", "isActive")
SELECT gen_random_uuid(), v."content", 'CODE'::"Language", v."codeLanguage"::"CodeLanguage", 'INTERMEDIATE'::"Difficulty", 'NORMAL'::"PassageMode", v."wordCount", v."charCount", true
FROM (VALUES
    ('function calculateWpm(correctChars, elapsedMs) {
  const minutes = elapsedMs / 60000;
  return (correctChars / 5) / minutes;
}', 'JAVASCRIPT', 17, 126),
    ('const total = cart
  .filter((item) => item.inStock)
  .map((item) => item.price * item.quantity)
  .reduce((sum, value) => sum + value, 0);', 'JAVASCRIPT', 19, 140),
    ('async function loadUser(id) {
  const response = await fetch(`/api/users/${id}`);
  if (!response.ok) {
    throw new Error("User not found");
  }
  return response.json();
}', 'JAVASCRIPT', 21, 174),
    ('function debounce(fn, delayMs) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delayMs);
  };
}', 'JAVASCRIPT', 19, 153),
    ('const groupByRole = (users) => {
  const groups = {};
  for (const { role, name } of users) {
    groups[role] ??= [];
    groups[role].push(name);
  }
  return groups;
};', 'JAVASCRIPT', 27, 171),
    ('export const useTypingEngine = (config: EngineConfig) => {
  const [state, setState] = useState(initialState);
  
  useEffect(() => {
    if (state.active) {
      startTimer();
    }
  }, [state.active]);

  return { state };
};', 'TYPESCRIPT', 28, 229),
    ('interface User {
  id: number;
  name: string;
  role: "admin" | "member";
}

const isAdmin = (user: User): boolean =>
  user.role === "admin";', 'TYPESCRIPT', 22, 143),
    ('function groupBy<T, K extends string>(
  items: T[],
  key: (item: T) => K
): Partial<Record<K, T[]>> {
  const result: Partial<Record<K, T[]>> = {};
  for (const item of items) {
    (result[key(item)] ??= []).push(item);
  }
  return result;
}', 'TYPESCRIPT', 35, 245),
    ('type Result<T> =
  | { ok: true; value: T }
  | { ok: false; error: string };

export function parseAge(input: string): Result<number> {
  const age = Number(input);
  return Number.isInteger(age) && age > 0
    ? { ok: true, value: age }
    : { ok: false, error: "Invalid age" };
}', 'TYPESCRIPT', 49, 283),
    ('class Queue<T> {
  private items: T[] = [];

  enqueue(item: T): void {
    this.items.push(item);
  }

  dequeue(): T | undefined {
    return this.items.shift();
  }
}', 'TYPESCRIPT', 23, 169),
    ('def get_user_by_id(user_id: int) -> dict:
    """Fetch user from database."""
    db = get_db_connection()
    cursor = db.cursor()
    cursor.execute("SELECT * FROM users WHERE id = ?", (user_id,))
    return cursor.fetchone()', 'PYTHON', 26, 227),
    ('def binary_search(values, target):
    low, high = 0, len(values) - 1
    while low <= high:
        mid = (low + high) // 2
        if values[mid] == target:
            return mid
        if values[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1', 'PYTHON', 44, 295),
    ('from collections import Counter

def top_words(text: str, limit: int = 3):
    words = text.lower().split()
    counts = Counter(words)
    return counts.most_common(limit)', 'PYTHON', 19, 172),
    ('class BankAccount:
    def __init__(self, owner, balance=0):
        self.owner = owner
        self.balance = balance

    def deposit(self, amount):
        if amount <= 0:
            raise ValueError("Amount must be positive")
        self.balance += amount
        return self.balance', 'PYTHON', 29, 289),
    ('with open("scores.csv") as file:
    rows = [line.strip().split('','') for line in file]

passed = {name: int(score)
          for name, score in rows
          if int(score) >= 40}
print(f"{len(passed)} students passed")', 'PYTHON', 27, 219),
    ('public static void main(String[] args) {
    System.out.println("Hello, World!");
    
    for (int i = 0; i < 10; i++) {
        if (i % 2 == 0) {
            System.out.println(i + " is even");
        }
    }
}', 'JAVA', 33, 213),
    ('public class Counter {
    private int count;

    public synchronized void increment() {
        count++;
    }

    public int getCount() {
        return count;
    }
}', 'JAVA', 22, 171),
    ('Map<String, Integer> stock = new HashMap<>();
stock.put("apple", 40);
stock.merge("apple", 10, Integer::sum);

for (var entry : stock.entrySet()) {
    System.out.printf("%s: %d%n",
        entry.getKey(), entry.getValue());
}', 'JAVA', 22, 226),
    ('List<String> names = users.stream()
    .filter(user -> user.isActive())
    .map(User::getName)
    .sorted()
    .collect(Collectors.toList());', 'JAVA', 10, 145),
    ('static boolean isPalindrome(String text) {
    int left = 0;
    int right = text.length() - 1;
    while (left < right) {
        if (text.charAt(left++) != text.charAt(right--)) {
            return false;
        }
    }
    return true;
}', 'JAVA', 32, 242),
    ('#include <iostream>
#include <vector>

int main() {
    std::vector<int> numbers = {1, 2, 3, 4, 5};
    
    for (const auto& num : numbers) {
        std::cout << num << std::endl;
    }
    
    return 0;
}', 'CPP', 31, 208),
    ('template <typename T>
T maxOf(const T& a, const T& b) {
    return a > b ? a : b;
}', 'CPP', 20, 83),
    ('std::map<std::string, int> counts;
std::string word;
while (std::cin >> word) {
    ++counts[word];
}
for (const auto& [key, value] : counts) {
    std::cout << key << ": " << value << "\n";
}', 'CPP', 31, 192),
    ('class Rectangle {
public:
    Rectangle(double w, double h) : w_(w), h_(h) {}
    double area() const { return w_ * h_; }

private:
    double w_;
    double h_;
};', 'CPP', 27, 164),
    ('std::vector<int> v = {4, 1, 3, 2};
std::sort(v.begin(), v.end(),
    [](int a, int b) { return a > b; });
auto it = std::find(v.begin(), v.end(), 3);', 'CPP', 25, 149),
    ('SELECT u.id, u.username, COUNT(o.id) as order_count
FROM users u
LEFT JOIN orders o ON u.id = o.user_id
WHERE u.status = ''ACTIVE''
GROUP BY u.id, u.username
HAVING COUNT(o.id) > 5
ORDER BY order_count DESC;', 'SQL', 33, 205),
    ('CREATE TABLE products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    price NUMERIC(10, 2) CHECK (price >= 0),
    created_at TIMESTAMP DEFAULT now()
);', 'SQL', 24, 169),
    ('WITH monthly AS (
    SELECT date_trunc(''month'', paid_at) AS month,
           SUM(amount) AS revenue
    FROM payments
    GROUP BY 1
)
SELECT month, revenue
FROM monthly
ORDER BY month DESC
LIMIT 12;', 'SQL', 29, 201),
    ('UPDATE accounts
SET balance = balance - 500,
    updated_at = now()
WHERE id = 42 AND balance >= 500
RETURNING id, balance;', 'SQL', 22, 123),
    ('SELECT name, department, salary,
       RANK() OVER (
           PARTITION BY department
           ORDER BY salary DESC
       ) AS position
FROM employees;', 'SQL', 19, 157),
    ('#include <stdio.h>

int main(void) {
    int sum = 0;
    for (int i = 1; i <= 100; i++) {
        sum += i;
    }
    printf("Sum = %d\n", sum);
    return 0;
}', 'C', 30, 161),
    ('void swap(int *a, int *b) {
    int temp = *a;
    *a = *b;
    *b = temp;
}', 'C', 17, 76),
    ('struct Node {
    int value;
    struct Node *next;
};

struct Node *push(struct Node *head, int value) {
    struct Node *node = malloc(sizeof(*node));
    if (node == NULL) return head;
    node->value = value;
    node->next = head;
    return node;
}', 'C', 37, 254),
    ('size_t length(const char *text) {
    const char *end = text;
    while (*end != ''\0'') {
        end++;
    }
    return (size_t)(end - text);
}', 'C', 22, 144),
    ('int factorial(int n) {
    if (n <= 1) {
        return 1;
    }
    return n * factorial(n - 1);
}', 'C', 19, 99),
    ('public record Product(string Name, decimal Price);

var cheap = products
    .Where(p => p.Price < 100m)
    .OrderBy(p => p.Name)
    .ToList();', 'CSHARP', 19, 145),
    ('public class Stack<T>
{
    private readonly List<T> _items = new();

    public void Push(T item) => _items.Add(item);

    public T Pop()
    {
        var item = _items[^1];
        _items.RemoveAt(_items.Count - 1);
        return item;
    }
}', 'CSHARP', 31, 248),
    ('public async Task<string> FetchAsync(string url)
{
    using var client = new HttpClient();
    var response = await client.GetAsync(url);
    response.EnsureSuccessStatusCode();
    return await response.Content.ReadAsStringAsync();
}', 'CSHARP', 22, 235),
    ('foreach (var (name, score) in results)
{
    var grade = score switch
    {
        >= 90 => "A",
        >= 75 => "B",
        _ => "C",
    };
    Console.WriteLine($"{name}: {grade}");
}', 'CSHARP', 28, 189),
    ('if (!int.TryParse(input, out var age) || age < 0)
{
    throw new ArgumentException(
        "Age must be a positive number", nameof(input));
}', 'CSHARP', 21, 143),
    ('package main

import "fmt"

func main() {
    names := []string{"Asha", "Ravi", "Meena"}
    for i, name := range names {
        fmt.Printf("%d: %s\n", i+1, name)
    }
}', 'GO', 25, 171),
    ('func divide(a, b float64) (float64, error) {
    if b == 0 {
        return 0, errors.New("division by zero")
    }
    return a / b, nil
}', 'GO', 24, 139),
    ('type Server struct {
    mu    sync.Mutex
    count int
}

func (s *Server) Hit() int {
    s.mu.Lock()
    defer s.mu.Unlock()
    s.count++
    return s.count
}', 'GO', 22, 162),
    ('results := make(chan int)
for _, url := range urls {
    go func(u string) {
        results <- fetch(u)
    }(url)
}
total := 0
for range urls {
    total += <-results
}', 'GO', 31, 170),
    ('func handler(w http.ResponseWriter, r *http.Request) {
    w.Header().Set("Content-Type", "application/json")
    json.NewEncoder(w).Encode(map[string]string{
        "status": "ok",
    })
}', 'GO', 13, 191),
    ('fn main() {
    let numbers = vec![1, 2, 3, 4, 5];
    let total: i32 = numbers.iter().sum();
    println!("total = {total}");
}', 'RUST', 20, 128),
    ('struct Point {
    x: f64,
    y: f64,
}

impl Point {
    fn distance(&self, other: &Point) -> f64 {
        let dx = self.x - other.x;
        let dy = self.y - other.y;
        (dx * dx + dy * dy).sqrt()
    }
}', 'RUST', 39, 214),
    ('fn parse_port(input: &str) -> Result<u16, String> {
    input
        .trim()
        .parse::<u16>()
        .map_err(|e| format!("bad port: {e}"))
}', 'RUST', 15, 150),
    ('let mut counts = HashMap::new();
for word in text.split_whitespace() {
    *counts.entry(word).or_insert(0) += 1;
}', 'RUST', 14, 115),
    ('enum Shape {
    Circle(f64),
    Square(f64),
}

fn area(shape: &Shape) -> f64 {
    match shape {
        Shape::Circle(r) => 3.14159 * r * r,
        Shape::Square(side) => side * side,
    }
}', 'RUST', 29, 196),
    ('<?php
function greet(string $name): string
{
    return "Hello, " . htmlspecialchars($name);
}

echo greet($_GET["name"] ?? "guest");', 'PHP', 16, 133),
    ('$stmt = $pdo->prepare("SELECT * FROM users WHERE id = ?");
$stmt->execute([$id]);
$user = $stmt->fetch(PDO::FETCH_ASSOC);

if ($user === false) {
    http_response_code(404);
    exit;
}', 'PHP', 22, 186),
    ('$active = array_filter(
    $users,
    fn(array $user) => $user[''active''] === true
);
$names = array_column($active, ''name'');
sort($names);', 'PHP', 16, 140),
    ('final class Cart
{
    private array $items = [];

    public function add(string $sku, int $qty = 1): void
    {
        $this->items[$sku] ??= 0;
        $this->items[$sku] += $qty;
    }
}', 'PHP', 27, 191),
    ('foreach ($orders as $id => $total) {
    $label = $total > 500 ? "priority" : "normal";
    printf("#%d %s%s", $id, $label, PHP_EOL);
}', 'PHP', 22, 135),
    ('<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>My Portfolio</title>
  </head>
  <body>
    <h1>Hello</h1>
  </body>
</html>', 'HTML', 14, 156),
    ('<form action="/contact" method="post">
  <label for="email">Email</label>
  <input id="email" type="email" required>
  <button type="submit">Send</button>
</form>', 'HTML', 12, 162),
    ('<nav aria-label="Main">
  <ul>
    <li><a href="/">Home</a></li>
    <li><a href="/projects">Projects</a></li>
    <li><a href="/about">About</a></li>
  </ul>
</nav>', 'HTML', 11, 165),
    ('<table>
  <caption>Scores</caption>
  <thead>
    <tr><th scope="col">Name</th></tr>
  </thead>
  <tbody>
    <tr><td>Asha</td></tr>
  </tbody>
</table>', 'HTML', 10, 152),
    ('<article class="card">
  <img src="cover.jpg" alt="Orchard in bloom">
  <h2>Spring harvest</h2>
  <p>Fresh from the <time datetime="2027-04">April</time>
  blossom.</p>
</article>', 'HTML', 16, 179),
    ('.card {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1.5rem;
  border-radius: 12px;
}', 'CSS', 13, 107),
    ('.gallery {
  display: grid;
  grid-template-columns:
    repeat(auto-fill, minmax(240px, 1fr));
  gap: 24px;
}', 'CSS', 11, 110),
    (':root {
  --accent: #0f766e;
  --text: #111827;
}

a:hover {
  color: var(--accent);
  text-decoration: underline;
}', 'CSS', 14, 116),
    ('@media (prefers-color-scheme: dark) {
  body {
    background: #0a0a0a;
    color: #f5f5f5;
  }
}', 'CSS', 12, 97),
    ('@keyframes fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

.panel {
  animation: fade-in 200ms ease-out;
}', 'CSS', 25, 169)
) AS v("content", "codeLanguage", "wordCount", "charCount")
WHERE NOT EXISTS (SELECT 1 FROM "passages" p WHERE p."content" = v."content");
