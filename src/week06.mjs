// W06-Lecture · Swift Collection Types · 120 minutes · CLO 2 · Creating applications with frameworks, dynamic UI (2 lecture hours).
// Prerequisites include arrays in basic programming, loops, variables and SwiftUI State. Choose storage, trace changes, justify stable IDs and assemble display transformations.
// Xcode on Mac with iOS Simulator or Swift Playgrounds on iPad. Exact course builds pending. Sources checked 2026-12-21.
export const slides = [
  {
    "id": "w06-title",
    "title": "Swift Collection Types",
    "chapter": "Week 06 · 120 minutes",
    "time": 4,
    "kind": "lesson6 hero",
    "body": "<p class=\"lead\">Two students ask for Wi-Fi help. One cancels. Which row should disappear?</p><div class=\"pair6\"><ul><li>Choose an Array, Set or Dictionary for each task.</li><li>Trace ForEach by ID. Combine filter, map and sorted in two challenges.</li></ul><div><div class=\"strip6\"><strong>Ticket 41</strong><b>Wi-Fi</b></div><div class=\"strip6\"><strong>Ticket 42</strong><b>Wi-Fi</b></div><div class=\"strip6\"><strong>Cancel</strong><b>Which ID?</b></div></div></div><p class=\"prompt\">120 minutes · CLO 2 · Bring your knowledge of variables, loops and SwiftUI State.</p>",
    "source": "<a href=\"https://docs.swift.org/latest/documentation/the-swift-programming-language/collectiontypes/\" target=\"_blank\" rel=\"noopener\">Collection Types</a>"
  },
  {
    "id": "w06-types",
    "title": "What are collection types?",
    "chapter": "Collection types",
    "time": 4,
    "kind": "lesson6",
    "body": "<p class=\"lead\">A collection groups values so we can work with them together. What must the app remember?</p><div class=\"pair6\"><ul><li>An Array keeps items in order and allows repeats.</li><li>A Set keeps one of each distinct value, with no guaranteed order.</li><li>A Dictionary associates each unique key with a value.</li></ul><div><div class=\"strip6\"><strong>Array</strong><b>Wi-Fi</b><b>ID</b><b>Wi-Fi</b></div><div class=\"strip6\"><strong>Set</strong><b>Wi-Fi</b><b>ID</b></div><div class=\"strip6\"><strong>Keys</strong><b>41 → Wi-Fi</b><b>42 → Wi-Fi</b></div></div></div><p class=\"prompt\">Which collection answers “What did request 42 report?”</p>",
    "source": "<a href=\"https://docs.swift.org/latest/documentation/the-swift-programming-language/collectiontypes/\" target=\"_blank\" rel=\"noopener\">Collection Types</a>"
  },
  {
    "id": "w06-mutability",
    "title": "Which collection can change?",
    "chapter": "Collection types",
    "time": 3,
    "kind": "lesson6",
    "body": "<p class=\"lead\">A coordinator wants to edit a working copy while keeping the original queue.</p><div class=\"pair6\"><ul><li>Use let for a fixed collection and var to add, remove or replace entries.</li><li>Swift arrays, sets and dictionaries have value semantics. Editing the copy leaves the original intact.</li></ul><div><pre><code>let original = [41, 42]\nvar working = original\nworking.append(43)\n\nprint(original.count)\nprint(working.count)</code></pre></div></div><p class=\"prompt\">Predict the two counts. What happens if working uses let?</p>",
    "source": "<a href=\"https://docs.swift.org/latest/documentation/the-swift-programming-language/collectiontypes/\" target=\"_blank\" rel=\"noopener\">Collection Types</a>"
  },
  {
    "id": "w06-arrays",
    "title": "Arrays preserve positions",
    "chapter": "Arrays",
    "time": 3,
    "kind": "lesson6",
    "body": "<p class=\"lead\">Three reports arrived in this order. A topic can appear twice.</p><div class=\"pair6\"><ul><li>[String] is shorthand for Array&lt;String&gt;. Each element here is a String.</li><li>Indices start at 0. For three items the valid indices are 0, 1 and 2.</li></ul><div><div class=\"strip6\"><strong>topics</strong><b>Wi-Fi</b><b>ID</b><b>Wi-Fi</b></div><div class=\"strip6\"><strong>Index</strong><b>0</b><b>1</b><b>2</b></div><div class=\"strip6\"><strong>count</strong><b>3 elements</b></div></div></div><p class=\"prompt\">What is topics[2]? Why would topics[topics.count] fail?</p>",
    "source": "<a href=\"https://docs.swift.org/latest/documentation/the-swift-programming-language/collectiontypes/\" target=\"_blank\" rel=\"noopener\">Collection Types</a>"
  },
  {
    "id": "w06-init-array",
    "title": "Four ways to start an array",
    "chapter": "Arrays",
    "time": 4,
    "kind": "lesson6",
    "body": "<p class=\"lead\">Choose a starting point that matches the data you have.</p><div class=\"pair6\"><ul><li>An empty literal needs type context. A nonempty literal can supply it.</li><li>Use repeating for equal starting values and + to join compatible arrays.</li></ul><div><pre><code>var queue: [Int] = []\nlet morning = [41, 42]\nlet waits = Array(repeating: 0, count: 3)\nlet both = morning + [43]</code></pre></div></div><p class=\"prompt\">Predict the type and contents of both. Does + change morning?</p>",
    "source": "<a href=\"https://docs.swift.org/latest/documentation/the-swift-programming-language/collectiontypes/\" target=\"_blank\" rel=\"noopener\">Collection Types</a>"
  },
  {
    "id": "w06-access-array",
    "title": "Read and edit an array",
    "chapter": "Arrays",
    "time": 4,
    "kind": "lesson6",
    "body": "<p class=\"lead\">A priority request moves to the front. Watch what happens to position 1.</p><div class=\"pair6\"><ul><li>first returns an optional. A subscript needs a valid index, even for replacement.</li><li>append adds at the end. insert shifts later elements and remove(at:) returns the removed value.</li></ul><div><pre><code>var ids = [41, 42]\nids.append(43)\nids[1] = 45\nids.insert(40, at: 0)\nlet removed = ids.remove(at: 1)\nprint(ids.first as Any)</code></pre></div></div><p class=\"prompt\">Trace each line. Which number leaves, and which stays at index 1?</p>",
    "source": "<a href=\"https://docs.swift.org/latest/documentation/the-swift-programming-language/collectiontypes/\" target=\"_blank\" rel=\"noopener\">Collection Types</a>"
  },
  {
    "id": "w06-iterate-array",
    "title": "Iterate over an array",
    "chapter": "Arrays",
    "time": 3,
    "kind": "lesson6",
    "body": "<p class=\"lead\">The help desk prints a numbered queue for visitors.</p><div class=\"pair6\"><ul><li>for-in visits each value in array order.</li><li>enumerated() supplies a zero-based offset and the value. Add 1 for a human-facing number.</li></ul><div><pre><code>let ids = [41, 42, 43]\nfor id in ids {\n    print(id)\n}\n\nfor (offset, id) in ids.enumerated() {\n    print(offset + 1, id)\n}</code></pre></div></div><p class=\"prompt\">If the queue reverses, should request 41 keep its ticket number or its place?</p>",
    "source": "<a href=\"https://docs.swift.org/latest/documentation/the-swift-programming-language/collectiontypes/\" target=\"_blank\" rel=\"noopener\">Collection Types</a>"
  },
  {
    "id": "w06-sets",
    "title": "Sets and hash values",
    "chapter": "Sets",
    "time": 4,
    "kind": "lesson6",
    "body": "<p class=\"lead\">The topic menu should show Wi-Fi once, even after fifty reports.</p><div class=\"pair6\"><ul><li>Set elements conform to Hashable. Swift uses hashing to narrow the search and equality to distinguish values.</li><li>Equal values must hash alike. Unequal values can share a hash.</li></ul><div><div class=\"strip6\"><strong>Array</strong><b>Wi-Fi</b><b>ID</b><b>Wi-Fi</b></div><div class=\"strip6\"><strong>Insert</strong><b>Wi-Fi</b><b>ID</b><b>Wi-Fi again</b></div><div class=\"strip6\"><strong>Set</strong><b>Wi-Fi</b><b>ID</b></div></div></div><p class=\"prompt\">Would a hash value make a safe permanent ticket number? Explain.</p>",
    "source": "<a href=\"https://docs.swift.org/latest/documentation/the-swift-programming-language/collectiontypes/\" target=\"_blank\" rel=\"noopener\">Collection Types</a>"
  },
  {
    "id": "w06-init-set",
    "title": "Create a set of topics",
    "chapter": "Sets",
    "time": 3,
    "kind": "lesson6",
    "body": "<p class=\"lead\">The same bracket syntax can produce two different types.</p><div class=\"pair6\"><ul><li>Set&lt;String&gt;() starts empty. An explicit Set type makes a literal a set.</li><li>Passing an array to Set removes duplicate values and gives up the array’s ordering.</li></ul><div><pre><code>var tags = Set&lt;String&gt;()\nlet menu: Set&lt;String&gt; = [\"Wi-Fi\", \"ID\"]\nlet reports = [\"ID\", \"Wi-Fi\", \"ID\"]\nlet unique = Set(reports)</code></pre></div></div><p class=\"prompt\">Compare reports.count and unique.count. What would Swift infer without the Set annotation?</p>",
    "source": "<a href=\"https://docs.swift.org/latest/documentation/the-swift-programming-language/collectiontypes/\" target=\"_blank\" rel=\"noopener\">Collection Types</a>"
  },
  {
    "id": "w06-edit-set",
    "title": "Check and change membership",
    "chapter": "Sets",
    "time": 3,
    "kind": "lesson6",
    "body": "<p class=\"lead\">A volunteer taps the same topic twice. Should the counter change twice?</p><div class=\"pair6\"><ul><li>contains tests membership. insert reports whether it added a new member.</li><li>remove returns the old element if present, or nil if absent. isEmpty checks for no members.</li></ul><div><pre><code>var tags: Set = [\"ID\"]\nlet added = tags.insert(\"ID\").inserted\nlet old = tags.remove(\"Bus\")\nprint(tags.contains(\"ID\"))\nprint(tags.count)</code></pre></div></div><p class=\"prompt\">Predict added, old and tags.count.</p>",
    "source": "<a href=\"https://docs.swift.org/latest/documentation/the-swift-programming-language/collectiontypes/\" target=\"_blank\" rel=\"noopener\">Collection Types</a>"
  },
  {
    "id": "w06-iterate-set",
    "title": "Give a set a display order",
    "chapter": "Sets",
    "time": 3,
    "kind": "lesson6",
    "body": "<p class=\"lead\">A menu should keep the same order each time it opens.</p><div class=\"pair6\"><ul><li>A loop over the set visits every member once. The first member is unspecified.</li><li>sorted() returns an array that you can display in a predictable order.</li></ul><div><pre><code>let tags: Set = [\"Wi-Fi\", \"Bus\", \"ID\"]\nfor tag in tags {\n    print(tag)\n}\nfor tag in tags.sorted() {\n    print(tag)\n}</code></pre></div></div><p class=\"prompt\">Which loop can promise that Bus appears first?</p>",
    "source": "<a href=\"https://docs.swift.org/latest/documentation/the-swift-programming-language/collectiontypes/\" target=\"_blank\" rel=\"noopener\">Collection Types</a>"
  },
  {
    "id": "w06-operations",
    "title": "Combine two sets",
    "chapter": "Sets",
    "time": 5,
    "kind": "lesson6",
    "body": "<p class=\"lead\">Desk A handles requests 41 and 42. Desk B handles 42 and 43.</p><div class=\"pair6\"><ul><li>union keeps every ID that either desk handles.</li><li>intersection keeps only IDs that both desks handle.</li></ul><div><figure class=\"v6\"><svg viewBox=\"0 0 330 168\" role=\"img\" aria-label=\"A contains 41 and 42. B contains 42 and 43. a.union(b) selects 41, 42, 43.\">\n <circle cx=\"116\" cy=\"84\" r=\"76\" fill=\"#D9F2E8\"/><circle cx=\"214\" cy=\"84\" r=\"76\" fill=\"#D9F2E8\"/>\n <path d=\"M165 25.905 A76 76 0 0 1 165 142.095 A76 76 0 0 1 165 25.905\" fill=\"#D9F2E8\"/>\n <g fill=\"none\" stroke=\"#442574\" stroke-width=\"3\"><circle cx=\"116\" cy=\"84\" r=\"76\"/><circle cx=\"214\" cy=\"84\" r=\"76\"/></g>\n <g font-size=\"23\" text-anchor=\"middle\" fill=\"#442574\" font-weight=\"bold\"><text x=\"97\" y=\"47\">A</text><text x=\"233\" y=\"47\">B</text><text x=\"97\" y=\"94\">41</text><text x=\"165\" y=\"94\">42</text><text x=\"233\" y=\"94\">43</text></g></svg><figcaption>a.union(b) → {41, 42, 43}</figcaption></figure><figure class=\"v6\"><svg viewBox=\"0 0 330 168\" role=\"img\" aria-label=\"A contains 41 and 42. B contains 42 and 43. a.intersection(b) selects 42.\">\n <circle cx=\"116\" cy=\"84\" r=\"76\" fill=\"#fff\"/><circle cx=\"214\" cy=\"84\" r=\"76\" fill=\"#fff\"/>\n <path d=\"M165 25.905 A76 76 0 0 1 165 142.095 A76 76 0 0 1 165 25.905\" fill=\"#D9F2E8\"/>\n <g fill=\"none\" stroke=\"#442574\" stroke-width=\"3\"><circle cx=\"116\" cy=\"84\" r=\"76\"/><circle cx=\"214\" cy=\"84\" r=\"76\"/></g>\n <g font-size=\"23\" text-anchor=\"middle\" fill=\"#442574\" font-weight=\"bold\"><text x=\"97\" y=\"47\">A</text><text x=\"233\" y=\"47\">B</text><text x=\"97\" y=\"94\">41</text><text x=\"165\" y=\"94\">42</text><text x=\"233\" y=\"94\">43</text></g></svg><figcaption>a.intersection(b) → {42}</figcaption></figure></div></div><p class=\"prompt\">Which operation counts the distinct workload? Which finds shared work?</p>",
    "source": "<a href=\"https://docs.swift.org/latest/documentation/the-swift-programming-language/collectiontypes/\" target=\"_blank\" rel=\"noopener\">Collection Types</a>"
  },
  {
    "id": "w06-differences",
    "title": "Which requests belong to one desk?",
    "chapter": "Sets",
    "time": 4,
    "kind": "lesson6",
    "body": "<p class=\"lead\">Now remove the shared work from consideration.</p><div class=\"pair6\"><ul><li>subtracting keeps the IDs on the left that are absent on the right.</li><li>symmetricDifference keeps IDs found on exactly one side.</li></ul><div><figure class=\"v6\"><svg viewBox=\"0 0 330 168\" role=\"img\" aria-label=\"A contains 41 and 42. B contains 42 and 43. a.subtracting(b) selects 41.\">\n <circle cx=\"116\" cy=\"84\" r=\"76\" fill=\"#D9F2E8\"/><circle cx=\"214\" cy=\"84\" r=\"76\" fill=\"#fff\"/>\n <path d=\"M165 25.905 A76 76 0 0 1 165 142.095 A76 76 0 0 1 165 25.905\" fill=\"#fff\"/>\n <g fill=\"none\" stroke=\"#442574\" stroke-width=\"3\"><circle cx=\"116\" cy=\"84\" r=\"76\"/><circle cx=\"214\" cy=\"84\" r=\"76\"/></g>\n <g font-size=\"23\" text-anchor=\"middle\" fill=\"#442574\" font-weight=\"bold\"><text x=\"97\" y=\"47\">A</text><text x=\"233\" y=\"47\">B</text><text x=\"97\" y=\"94\">41</text><text x=\"165\" y=\"94\">42</text><text x=\"233\" y=\"94\">43</text></g></svg><figcaption>a.subtracting(b) → {41}</figcaption></figure><figure class=\"v6\"><svg viewBox=\"0 0 330 168\" role=\"img\" aria-label=\"A contains 41 and 42. B contains 42 and 43. a.symmetricDifference(b) selects 41, 43.\">\n <circle cx=\"116\" cy=\"84\" r=\"76\" fill=\"#D9F2E8\"/><circle cx=\"214\" cy=\"84\" r=\"76\" fill=\"#D9F2E8\"/>\n <path d=\"M165 25.905 A76 76 0 0 1 165 142.095 A76 76 0 0 1 165 25.905\" fill=\"#fff\"/>\n <g fill=\"none\" stroke=\"#442574\" stroke-width=\"3\"><circle cx=\"116\" cy=\"84\" r=\"76\"/><circle cx=\"214\" cy=\"84\" r=\"76\"/></g>\n <g font-size=\"23\" text-anchor=\"middle\" fill=\"#442574\" font-weight=\"bold\"><text x=\"97\" y=\"47\">A</text><text x=\"233\" y=\"47\">B</text><text x=\"97\" y=\"94\">41</text><text x=\"165\" y=\"94\">42</text><text x=\"233\" y=\"94\">43</text></g></svg><figcaption>a.symmetricDifference(b) → {41, 43}</figcaption></figure></div></div><p class=\"prompt\">Swap A and B. Which result changes?</p>",
    "source": "<a href=\"https://docs.swift.org/latest/documentation/the-swift-programming-language/collectiontypes/\" target=\"_blank\" rel=\"noopener\">Collection Types</a>"
  },
  {
    "id": "w06-relations",
    "title": "Membership and equality",
    "chapter": "Sets",
    "time": 4,
    "kind": "lesson6",
    "body": "<p class=\"lead\">Can team B cover every ticket in team A?</p><div class=\"pair6\"><ul><li>contains checks one ID. isSubset and isSuperset compare whole groups.</li><li>A strict subset excludes equality. Disjoint sets share no members.</li></ul><div><pre><code>let a: Set = [41, 42]\nlet b: Set = [42, 41]\nprint(a == b)\nprint(a.isStrictSubset(of: b))\nprint(b.isSuperset(of: a))\nprint(a.isDisjoint(with: [43]))</code></pre></div></div><p class=\"prompt\">Predict all four tests. Does the order inside a set affect equality?</p>",
    "source": "<a href=\"https://docs.swift.org/latest/documentation/the-swift-programming-language/collectiontypes/\" target=\"_blank\" rel=\"noopener\">Collection Types</a>"
  },
  {
    "id": "w06-dictionary",
    "title": "Dictionaries look up values by key",
    "chapter": "Dictionaries",
    "time": 3,
    "kind": "lesson6",
    "body": "<p class=\"lead\">A student gives the desk a ticket number. The desk needs the topic.</p><div class=\"pair6\"><ul><li>[Int: String] means each Int key points to a String value. Keys must be Hashable.</li><li>Keys are unique. Values can repeat, and iteration order is unspecified.</li></ul><div><div class=\"strip6\"><strong>Key → Value</strong><b>41 → Wi-Fi</b></div><div class=\"strip6\"><strong></strong><b>42 → Wi-Fi</b></div><div class=\"strip6\"><strong></strong><b>43 → ID</b></div></div></div><p class=\"prompt\">Can 41 and 42 both point to Wi-Fi? Can 41 hold two separate entries?</p>",
    "source": "<a href=\"https://docs.swift.org/latest/documentation/the-swift-programming-language/collectiontypes/\" target=\"_blank\" rel=\"noopener\">Collection Types</a>"
  },
  {
    "id": "w06-init-dict",
    "title": "Create a dictionary",
    "chapter": "Dictionaries",
    "time": 3,
    "kind": "lesson6",
    "body": "<p class=\"lead\">Start with an empty desk or load known requests.</p><div class=\"pair6\"><ul><li>An empty dictionary literal is [:]. Its type must come from context.</li><li>Swift infers [Int: String] from the key and value types in the last line.</li></ul><div><pre><code>var desk: [Int: String] = [:]\nlet backup = Dictionary&lt;Int, String&gt;()\nlet topics = [41: \"Wi-Fi\", 42: \"Wi-Fi\"]</code></pre></div></div><p class=\"prompt\">How does Swift tell an empty array from an empty dictionary?</p>",
    "source": "<a href=\"https://docs.swift.org/latest/documentation/the-swift-programming-language/collectiontypes/\" target=\"_blank\" rel=\"noopener\">Collection Types</a>"
  },
  {
    "id": "w06-read-dict",
    "title": "What if a key is missing?",
    "chapter": "Dictionaries",
    "time": 4,
    "kind": "lesson6",
    "body": "<p class=\"lead\">A visitor reads out ticket 99. The app must handle a failed lookup.</p><div class=\"pair6\"><ul><li>Reading by key returns an optional because that key might be absent.</li><li>Use if let to unwrap a match, or ?? to supply a fallback for display.</li></ul><div><pre><code>let topics = [41: \"Wi-Fi\", 42: \"ID\"]\nif let topic = topics[41] {\n    print(topic)\n}\nlet label = topics[99] ?? \"Unknown\"\nprint(label, topics.count)</code></pre></div></div><p class=\"prompt\">Does displaying “Unknown” add a key to topics? How could you check?</p>",
    "source": "<a href=\"https://docs.swift.org/latest/documentation/the-swift-programming-language/collectiontypes/\" target=\"_blank\" rel=\"noopener\">Collection Types</a>"
  },
  {
    "id": "w06-edit-dict",
    "title": "Insert, replace and remove entries",
    "chapter": "Dictionaries",
    "time": 4,
    "kind": "lesson6",
    "body": "<p class=\"lead\">The desk corrects a topic and closes a ticket.</p><div class=\"pair6\"><ul><li>Assign a value at a new key to insert it. Assign at an existing key to replace it.</li><li>updateValue returns the previous value if one existed. Assigning nil removes this entry.</li></ul><div><pre><code>var topics = [41: \"Wi-Fi\"]\ntopics[42] = \"Bus\"\nlet old = topics.updateValue(\"ID\", forKey: 41)\ntopics[42] = nil\nprint(topics)</code></pre></div></div><p class=\"prompt\">What remains? How could you recover the removed topic?</p>",
    "source": "<a href=\"https://docs.swift.org/latest/documentation/the-swift-programming-language/collectiontypes/\" target=\"_blank\" rel=\"noopener\">Collection Types</a>"
  },
  {
    "id": "w06-iterate-dict",
    "title": "Iterate over key–value pairs",
    "chapter": "Dictionaries",
    "time": 3,
    "kind": "lesson6",
    "body": "<p class=\"lead\">A desk report must list tickets by number.</p><div class=\"pair6\"><ul><li>A dictionary loop unpacks each entry into its key and value.</li><li>Use keys or values for one side. Sort the keys before printing a numbered report.</li></ul><div><pre><code>let topics = [41: \"Wi-Fi\", 42: \"Bus\"]\nfor (id, topic) in topics {\n    print(id, topic)\n}\nfor id in topics.keys.sorted() {\n    print(id, topics[id] ?? \"Unknown\")\n}</code></pre></div></div><p class=\"prompt\">Could you sort keys and values separately and zip them back together safely?</p>",
    "source": "<a href=\"https://docs.swift.org/latest/documentation/the-swift-programming-language/collectiontypes/\" target=\"_blank\" rel=\"noopener\">Collection Types</a>"
  },
  {
    "id": "w06-identity",
    "title": "Identifiable gives each row a history",
    "chapter": "SwiftUI identity",
    "time": 4,
    "kind": "lesson6",
    "body": "<p class=\"lead\">Two requests share a title. One is renamed and moves down the list.</p><div class=\"pair6\"><ul><li>Identifiable supplies an id. Keep it unique among these rows and stable across edits.</li><li>A title can repeat. An array position can change. Neither reliably identifies the same request.</li></ul><div><div class=\"strip6\"><strong>Before</strong><b>41 • Wi-Fi</b><b>42 • Wi-Fi</b></div><div class=\"strip6\"><strong>After</strong><b>42 • Bus</b><b>41 • Wi-Fi</b></div></div></div><p class=\"prompt\">After a reorder, which ID should a delete action target?</p>",
    "source": "<a href=\"https://developer.apple.com/documentation/swiftui/foreach\" target=\"_blank\" rel=\"noopener\">ForEach</a> · <a href=\"https://developer.apple.com/documentation/swift/identifiable\" target=\"_blank\" rel=\"noopener\">Identifiable</a>"
  },
  {
    "id": "w06-foreach",
    "title": "ForEach builds a view for each request",
    "chapter": "SwiftUI identity",
    "time": 5,
    "kind": "lesson6",
    "body": "<p class=\"lead\">Here, rows is a [Request] in a SwiftUI view.</p><div class=\"pair6\"><ul><li>List is the container. ForEach uses each request’s id to associate it with a row.</li><li>When the source State changes, SwiftUI can match surviving rows even if their positions change.</li></ul><div><pre><code>struct Request: Identifiable {\n    let id: Int\n    var title: String\n    let minutes: Int\n}\n\n// Inside body\nList {\n    ForEach(rows) { row in\n        Text(row.title)\n    }\n}</code></pre></div></div><p class=\"prompt\">Why would ForEach(rows, id: \\.title) fail to distinguish two Wi-Fi reports?</p>",
    "source": "<a href=\"https://developer.apple.com/documentation/swiftui/foreach\" target=\"_blank\" rel=\"noopener\">ForEach</a> · <a href=\"https://developer.apple.com/documentation/swift/identifiable\" target=\"_blank\" rel=\"noopener\">Identifiable</a>"
  },
  {
    "id": "w06-filter",
    "title": "filter keeps matching elements",
    "chapter": "Transformations",
    "time": 4,
    "kind": "lesson6",
    "body": "<p class=\"lead\">Show only waits of at least ten minutes. Start with [12, 3, 10].</p><div class=\"pair6\"><ul><li>The closure answers a yes-or-no question for each value. $0 means the current element.</li><li>The result preserves the order of matches. No matches give an empty array.</li></ul><div><pre><code>let waits = [12, 3, 10]\nlet long = waits.filter { $0 &gt;= 10 }\nprint(long)</code></pre><div data-reveal-last><div class=\"strip6\"><strong>Keep?</strong><b>yes</b><b>no</b><b>yes</b></div><div class=\"strip6\"><strong>Output</strong><b>12</b><b>10</b></div></div></div></div><p class=\"prompt\">Change &gt;= to &gt;. Which value disappears? What happens to waits?</p>",
    "source": "<a href=\"https://developer.apple.com/documentation/swift/sequence/filter(_:)-3gbw\" target=\"_blank\" rel=\"noopener\">filter</a>"
  },
  {
    "id": "w06-map",
    "title": "map produces one result per element",
    "chapter": "Transformations",
    "time": 4,
    "kind": "lesson6",
    "body": "<p class=\"lead\">Turn each wait into a label for a row.</p><div class=\"pair6\"><ul><li>The closure returns the new value for each input. It can change the element type.</li><li>An array of three Int values becomes three String values in the same order.</li></ul><div><pre><code>let waits = [12, 3, 10]\nlet labels = waits.map { \"\\($0) min\" }\nprint(labels)</code></pre><div data-reveal-last><div class=\"strip6\"><strong>Output</strong><b>12 min</b><b>3 min</b><b>10 min</b></div></div></div></div><p class=\"prompt\">What type would waits.map { $0 &gt;= 10 } produce? Would it remove anyone?</p>",
    "source": "<a href=\"https://developer.apple.com/documentation/swift/sequence/map(_:)\" target=\"_blank\" rel=\"noopener\">map</a>"
  },
  {
    "id": "w06-reduce",
    "title": "What if we want one total?",
    "chapter": "Transformations",
    "time": 2,
    "kind": "lesson6",
    "body": "<p class=\"lead\">A supervisor asks for the sum of all recorded waits.</p><div class=\"pair6\"><ul><li>reduce starts with an initial result. Each step combines the running result with the next element.</li><li>For addition, reduce(0, +) is a shorter spelling. An empty input returns the initial result.</li></ul><div><pre><code>let waits = [12, 3, 10]\nlet total = waits.reduce(0) { sum, next in\n    sum + next\n}\nprint(total)</code></pre><div data-reveal-last><div class=\"strip6\"><strong>Total</strong><b>0 → 12 → 15 → 25</b></div></div></div></div><p class=\"prompt\">Trace the running total. Why start at zero?</p>",
    "source": "<a href=\"https://developer.apple.com/documentation/swift/sequence/reduce(_:_:)\" target=\"_blank\" rel=\"noopener\">reduce</a>"
  },
  {
    "id": "w06-sort",
    "title": "sort changes an array. sorted returns one.",
    "chapter": "Transformations",
    "time": 4,
    "kind": "lesson6",
    "body": "<p class=\"lead\">The longest wait should appear first. Keep the arrival order available too.</p><div class=\"pair6\"><ul><li>sorted(by:) returns a new array. Its closure returns true when the first element belongs before the second.</li><li>sort() rearranges a mutable array in place. With no comparator it uses ascending order here.</li></ul><div><pre><code>var waits = [12, 3, 10]\nlet ranked = waits.sorted { $0 &gt; $1 }\nwaits.sort()</code></pre></div></div><p class=\"prompt\">What do ranked and waits contain after the last line? Why use &gt; instead of &gt;=?</p>",
    "source": "<a href=\"https://developer.apple.com/documentation/swift/sequence/sorted(by:)\" target=\"_blank\" rel=\"noopener\">sorted(by:)</a>"
  },
  {
    "id": "w06-order",
    "title": "When does the order matter?",
    "chapter": "Transformations",
    "time": 5,
    "kind": "lesson6",
    "body": "<p class=\"lead\">A dashboard puts “12 min” before “3 min” in an ascending list. Why?</p><div class=\"pair6\"><ul><li>Sorting labels compares text. The first character of “12” comes before “3”.</li><li>Sort numbers while they are still numbers. Format them after ordering.</li></ul><div><pre><code>let waits = [3, 12]\nlet a = waits.map { \"\\($0) min\" }.sorted()\n\nlet b = waits.sorted()\n    .map { \"\\($0) min\" }</code></pre></div></div><p class=\"prompt\">Could filtering by minutes still work after mapping a request to just its title?</p>",
    "source": "<a href=\"https://developer.apple.com/documentation/swift/sequence/filter(_:)-3gbw\" target=\"_blank\" rel=\"noopener\">filter</a> · <a href=\"https://developer.apple.com/documentation/swift/sequence/map(_:)\" target=\"_blank\" rel=\"noopener\">map</a> · <a href=\"https://developer.apple.com/documentation/swift/sequence/sorted(by:)\" target=\"_blank\" rel=\"noopener\">sorted(by:)</a>"
  },
  {
    "id": "w06-review",
    "title": "Choose storage, identity and output",
    "chapter": "Synthesis",
    "time": 3,
    "kind": "lesson6",
    "body": "<p class=\"lead\">Return to the two Wi-Fi reports. A student cancels ticket 42.</p><div class=\"pair6\"><ul><li>Choose an array for arrival order, a set for distinct topics and a dictionary for lookup by ID.</li><li>Keep the ID through edits. Remove the matching record from the source only when asked to delete.</li><li>Filter to select, map to transform and sort by the field that defines the order.</li></ul><div><div class=\"strip6\"><strong>Array</strong><b>Wi-Fi</b><b>ID</b><b>Wi-Fi</b></div><div class=\"strip6\"><strong>Set</strong><b>Wi-Fi</b><b>ID</b></div><div class=\"strip6\"><strong>Keys</strong><b>41 → Wi-Fi</b><b>42 → Wi-Fi</b></div></div></div><p class=\"prompt\">Explain why an empty search result can coexist with a queue of 20 requests.</p>",
    "source": "<a href=\"https://developer.apple.com/documentation/swift/sequence/filter(_:)-3gbw\" target=\"_blank\" rel=\"noopener\">filter</a> · <a href=\"https://developer.apple.com/documentation/swift/sequence/map(_:)\" target=\"_blank\" rel=\"noopener\">map</a> · <a href=\"https://developer.apple.com/documentation/swift/sequence/sorted(by:)\" target=\"_blank\" rel=\"noopener\">sorted(by:)</a>"
  },
  {
    "id": "w06-challenge",
    "title": "Test your understanding • Shuttle waits",
    "chapter": "Pair challenge",
    "time": 9,
    "kind": "lesson6",
    "body": "<p class=\"lead\">Show waits of at least 5 minutes, shortest first, as labels such as “8 min”. Start with [12, 2, 5, 8].</p><ul><li>Choose three calls in order. Exclude short waits before ranking. Keep the input intact.</li><li>Write each intermediate array and explain what happens to exactly 5.</li></ul><div class=\"task6\" data-reveal-last><pre><code>A  .map { \"\\($0) min\" }\nB  .filter { $0 &gt; 5 }\nC  .sorted()\nD  .map { $0 &gt;= 5 }\nE  .filter { $0 &gt;= 5 }\nF  .sorted(by: &gt;)</code></pre><form class=\"pick6\"><label>Step 1 <select><option>–</option><option>A</option><option>B</option><option>C</option><option>D</option><option>E</option><option>F</option></select></label><label>Step 2 <select><option>–</option><option>A</option><option>B</option><option>C</option><option>D</option><option>E</option><option>F</option></select></label><label>Step 3 <select><option>–</option><option>A</option><option>B</option><option>C</option><option>D</option><option>E</option><option>F</option></select></label><button data-reset type=\"reset\">Reset</button></form></div><p class=\"prompt\">Compare with a partner. Which wrong choice still gives the right number of rows?</p>",
    "source": "<a href=\"https://developer.apple.com/documentation/swift/sequence/filter(_:)-3gbw\" target=\"_blank\" rel=\"noopener\">filter</a> · <a href=\"https://developer.apple.com/documentation/swift/sequence/map(_:)\" target=\"_blank\" rel=\"noopener\">map</a> · <a href=\"https://developer.apple.com/documentation/swift/sequence/sorted(by:)\" target=\"_blank\" rel=\"noopener\">sorted(by:)</a>"
  },
  {
    "id": "w06-challenge-two",
    "title": "Test your understanding • Dispatch order",
    "chapter": "Pair challenge",
    "time": 12,
    "kind": "lesson6",
    "body": "<p class=\"lead\">Add 4 minutes for East. Rank open tickets with adjusted waits ≥ 10 minutes, longest first. Smaller ID wins ties.</p><ul><li>(id, wait, east, open) → (7, 8, true, true), (3, 12, false, true), (2, 15, true, false), (9, 6, true, true), (5, 9, false, true).</li><li>Keep open tickets. Adjust once, check the cutoff, rank, then return IDs.</li></ul><div class=\"task6\" data-reveal-last><pre><code>A  .map { $0.id }\nB  .filter { $0.wait &gt;= 10 }\nC  .sorted { $0.wait &gt; $1.wait }\nD  .filter { $0.open }\nE  .map { (id: $0.id, wait: $0.wait + ($0.east ? 4 : 0)) }\nF  .sorted { $0.wait == $1.wait ? $0.id &lt; $1.id : $0.wait &gt; $1.wait }\nG  .filter { $0.wait &gt; 10 }</code></pre><form class=\"pick6\"><label>Step 1 <select><option>–</option><option>A</option><option>B</option><option>C</option><option>D</option><option>E</option><option>F</option><option>G</option></select></label><label>Step 2 <select><option>–</option><option>A</option><option>B</option><option>C</option><option>D</option><option>E</option><option>F</option><option>G</option></select></label><label>Step 3 <select><option>–</option><option>A</option><option>B</option><option>C</option><option>D</option><option>E</option><option>F</option><option>G</option></select></label><label>Step 4 <select><option>–</option><option>A</option><option>B</option><option>C</option><option>D</option><option>E</option><option>F</option><option>G</option></select></label><label>Step 5 <select><option>–</option><option>A</option><option>B</option><option>C</option><option>D</option><option>E</option><option>F</option><option>G</option></select></label><button data-reset type=\"reset\">Reset</button></form></div><p class=\"prompt\">Exit ticket • Give the ID sequence. Explain why an early threshold loses a ticket and why titles make poor IDs.</p>",
    "source": "<a href=\"https://developer.apple.com/documentation/swift/sequence/filter(_:)-3gbw\" target=\"_blank\" rel=\"noopener\">filter</a> · <a href=\"https://developer.apple.com/documentation/swift/sequence/map(_:)\" target=\"_blank\" rel=\"noopener\">map</a> · <a href=\"https://developer.apple.com/documentation/swift/sequence/sorted(by:)\" target=\"_blank\" rel=\"noopener\">sorted(by:)</a>"
  }
];
