// W04-Lecture · View Composition, Layout and Accessibility
// OBE: Creating applications using frameworks: UI and layout; 2 lecture hours. CLO 2, 5.
// Prerequisites: SwiftUI body, modifiers, arrays and basic state.
// Objectives: choose containers; predict layout/grouping/background effects; propose and verify accessibility repairs.
// Revised 2026-12-07 from instructor week4_talk.docx; current layout sources checked 2026-12-07. Publication authorized 2026-12-07. 40 slides / 120 minutes.
// Software: Node >=22.12 for site; provisional iOS/iPadOS 16+ SwiftUI practice. Exact course toolchain unconfirmed; Apple compilation/device checks pending.
export const slides = [
  {
    "id": "w04-title",
    "title": "Layout fundamentals",
    "time": 4,
    "chapter": "W04 · Layout fundamentals",
    "kind": "w04-talk ",
    "body": "<div class=\"w04-layout\"><div><p class=\"lead\">How do simple views become a complete app screen?</p><ul><li>Recognize groups inside a complex interface.</li><li>Choose containers and explain their behavior.</li><li>Predict layout changes, then check accessibility.</li></ul><p class=\"small\">W04-Lecture · 120 minutes · CLO 2, 5<br>Prerequisites: SwiftUI views, modifiers and basic state</p></div><figure class=\"w04-example\"><a href=\"https://developer.apple.com/documentation/swiftui/building-layouts-with-stack-views\" target=\"_blank\" rel=\"noopener\" aria-label=\"Apple source for this example (opens in a new tab)\"><img src=\"../../images/week-04-examples/profile.png\" alt=\"Profile UI beside an exploded hierarchy of nested stacks.\"></a><figcaption>One visible result, several cooperating containers.<br><span>Apple documentation example · © Apple Inc.</span></figcaption></figure></div><p class=\"prompt\"><span>Discuss / predict</span>Can one screen contain several kinds of container?</p>",
    "source": "<a href=\"https://developer.apple.com/documentation/swiftui/building-layouts-with-stack-views\">Apple layout guidance</a>"
  },
  {
    "id": "w04-stacks",
    "title": "Group collections of views",
    "time": 3,
    "chapter": "W04 · Layout fundamentals",
    "kind": "w04-talk ",
    "body": "<div class=\"w04-layout\"><div><ul><li>HStack: views alongside each other.</li><li>VStack: views above and below each other.</li><li>ZStack: views behind and in front of each other.</li></ul></div><figure class=\"w04-example\"><a href=\"https://developer.apple.com/documentation/swiftui/building-layouts-with-stack-views\" target=\"_blank\" rel=\"noopener\" aria-label=\"Apple source for this example (opens in a new tab)\"><img src=\"../../images/week-04-examples/stacks.png\" alt=\"Square and circle arranged horizontally, vertically and in depth.\"></a><figcaption>Choose the relationship before choosing coordinates.<br><span>Apple documentation example · © Apple Inc.</span></figcaption></figure></div><p class=\"prompt\"><span>Discuss / predict</span>Does ZStack arrange its children in a vertical list?</p>",
    "source": "<a href=\"https://developer.apple.com/documentation/swiftui/building-layouts-with-stack-views\">Apple layout guidance</a>"
  },
  {
    "id": "w04-frameworks",
    "title": "Similar ideas, different framework tools",
    "time": 3,
    "chapter": "W04 · Layout fundamentals",
    "kind": "w04-talk ",
    "body": "<table><thead><tr><th scope=\"col\">Relationship</th><th scope=\"col\">SwiftUI</th><th scope=\"col\">Flutter</th><th scope=\"col\">React Native</th></tr></thead><tbody><tr><th scope=\"row\">Vertical</th><td>VStack</td><td>Column</td><td>View + column</td></tr><tr><th scope=\"row\">Horizontal</th><td>HStack</td><td>Row</td><td>View + row</td></tr><tr><th scope=\"row\">Depth</th><td>ZStack</td><td>Stack</td><td>Positioned Views</td></tr></tbody></table><p class=\"small\">Conceptual comparison; sizing and default behavior differ between frameworks.</p><p class=\"prompt\"><span>Discuss / predict</span>Can we translate a layout by renaming classes alone?</p>",
    "source": "<a href=\"https://developer.apple.com/documentation/swiftui/picking-container-views-for-your-content\">Apple layout guidance</a> · <a href=\"https://docs.flutter.dev/ui/layout\">Flutter layout</a> · <a href=\"https://reactnative.dev/docs/flexbox\">React Native Flexbox</a>"
  },
  {
    "id": "w04-scrolling",
    "title": "Let content extend beyond the viewport",
    "time": 3,
    "chapter": "W04 · Layout fundamentals",
    "kind": "w04-talk ",
    "body": "<div class=\"w04-layout\"><div><ul><li>A stack may contain more than the screen can show.</li><li>ScrollView provides access to content outside the viewport.</li><li>Choose the scrolling axis to match the task.</li></ul></div><figure class=\"w04-example\"><a href=\"https://developer.apple.com/documentation/swiftui/picking-container-views-for-your-content\" target=\"_blank\" rel=\"noopener\" aria-label=\"Apple source for this example (opens in a new tab)\"><img src=\"../../images/week-04-examples/lazy.png\" alt=\"A viewport exposes only part of a longer row of content.\"></a><figcaption>The viewport is a window onto a larger arrangement.<br><span>Apple documentation example · © Apple Inc.</span></figcaption></figure></div><p class=\"prompt\"><span>Discuss / predict</span>Does placing six views in HStack automatically enable scrolling?</p>",
    "source": "<a href=\"https://developer.apple.com/documentation/swiftui/picking-container-views-for-your-content\">Apple layout guidance</a>"
  },
  {
    "id": "w04-loading",
    "title": "Ordinary and lazy stacks make a tradeoff",
    "time": 3,
    "chapter": "W04 · Layout fundamentals",
    "kind": "w04-talk ",
    "body": "<div class=\"w04-layout\"><div><ul><li>HStack / VStack create their contained hierarchy eagerly.</li><li>LazyHStack / LazyVStack create content as needed.</li><li>Compare actual loading and layout behavior before switching.</li></ul></div><figure class=\"w04-example\"><a href=\"https://developer.apple.com/documentation/swiftui/picking-container-views-for-your-content\" target=\"_blank\" rel=\"noopener\" aria-label=\"Apple source for this example (opens in a new tab)\"><img src=\"../../images/week-04-examples/lazy.png\" alt=\"Loaded nearby views and pending distant views in a scrollable row.\"></a><figcaption>Lazy is a creation strategy, not a guarantee of speed.<br><span>Apple documentation example · © Apple Inc.</span></figcaption></figure></div><p class=\"prompt\"><span>Discuss / predict</span>Is a battery-life improvement guaranteed by using a lazy stack?</p>",
    "source": "<a href=\"https://developer.apple.com/documentation/swiftui/picking-container-views-for-your-content\">Apple layout guidance</a>"
  },
  {
    "id": "w04-grid",
    "title": "Use two dimensions when the content fits",
    "time": 3,
    "chapter": "W04 · Layout fundamentals",
    "kind": "w04-talk ",
    "body": "<div class=\"w04-layout\"><div><ul><li>LazyVGrid grows vertically through rows.</li><li>LazyHGrid grows horizontally through columns.</li><li>Add ScrollView when content exceeds the viewport.</li></ul></div><figure class=\"w04-example\"><a href=\"https://developer.apple.com/documentation/swiftui/picking-container-views-for-your-content\" target=\"_blank\" rel=\"noopener\" aria-label=\"Apple source for this example (opens in a new tab)\"><img src=\"../../images/week-04-examples/grid.png\" alt=\"Phone list compared with a larger screen containing a two-dimensional grid.\"></a><figcaption>The same collection can use a different arrangement.<br><span>Apple documentation example · © Apple Inc.</span></figcaption></figure></div><p class=\"prompt\"><span>Discuss / predict</span>Must an iPad directory always use a grid?</p>",
    "source": "<a href=\"https://developer.apple.com/documentation/swiftui/picking-container-views-for-your-content\">Apple layout guidance</a>"
  },
  {
    "id": "w04-list",
    "title": "List adds collection conventions",
    "time": 3,
    "chapter": "W04 · Layout fundamentals",
    "kind": "w04-talk ",
    "body": "<ul><li>Use List for a system-style collection of rows.</li><li>Rows can contain custom stacks and other views.</li><li>List scrolls itself and loads rows as needed.</li></ul><pre><code class=\"language-swift\">List(services) { service in\n    Text(service.title)\n}</code></pre><p class=\"prompt\"><span>Discuss / predict</span>Does this List need another ScrollView around it?</p>",
    "source": "<a href=\"https://developer.apple.com/documentation/swiftui/picking-container-views-for-your-content\">Apple layout guidance</a>"
  },
  {
    "id": "w04-list-actions",
    "title": "Editing and navigation need explicit behavior",
    "time": 3,
    "chapter": "W04 · Layout fundamentals",
    "kind": "w04-talk ",
    "body": "<ul><li>ForEach inside List can expose onDelete actions.</li><li>Your code updates the collection when deletion is requested.</li><li>Use NavigationStack and NavigationLink for a modern navigation example.</li></ul><pre><code class=\"language-swift\">List {\n    ForEach(names, id: \\.self) { Text($0) }\n        .onDelete { offsets in\n            names.remove(atOffsets: offsets)\n        }\n}</code></pre><p class=\"prompt\"><span>Discuss / predict</span>Does onDelete decide what data may safely be deleted?</p>",
    "source": "<a href=\"https://developer.apple.com/documentation/swiftui/picking-container-views-for-your-content\">Apple layout guidance</a> · <a href=\"https://developer.apple.com/documentation/swiftui/navigationstack\">NavigationStack</a>"
  },
  {
    "id": "w04-form",
    "title": "Group controls for data entry",
    "time": 3,
    "chapter": "W04 · Layout fundamentals",
    "kind": "w04-talk ",
    "body": "<div class=\"w04-layout\"><div><ul><li>Form organizes settings and preferences.</li><li>Controls adopt platform-appropriate presentation.</li><li>Do not assume one Picker style on every platform.</li></ul></div><figure class=\"w04-example\"><a href=\"https://developer.apple.com/documentation/swiftui/picking-container-views-for-your-content\" target=\"_blank\" rel=\"noopener\" aria-label=\"Apple source for this example (opens in a new tab)\"><img src=\"../../images/week-04-examples/form.png\" alt=\"Settings on iOS compared with pop-up, checkbox and radio controls on macOS.\"></a><figcaption>Same intent; platform-specific controls.<br><span>Apple documentation example · © Apple Inc.</span></figcaption></figure></div><p class=\"prompt\"><span>Discuss / predict</span>Should identical settings always look identical on iOS and macOS?</p>",
    "source": "<a href=\"https://developer.apple.com/documentation/swiftui/picking-container-views-for-your-content\">Apple layout guidance</a>"
  },
  {
    "id": "w04-compose",
    "title": "Compose a complex layout from simple stacks",
    "time": 3,
    "chapter": "W04 · Layout fundamentals",
    "kind": "w04-talk ",
    "body": "<div class=\"w04-layout\"><div><ul><li>Begin with the default centered arrangement.</li><li>Nest containers to express smaller relationships.</li><li>Use spacing, modifiers, Spacer and Divider deliberately.</li></ul></div><figure class=\"w04-example\"><a href=\"https://developer.apple.com/documentation/swiftui/building-layouts-with-stack-views\" target=\"_blank\" rel=\"noopener\" aria-label=\"Apple source for this example (opens in a new tab)\"><img src=\"../../images/week-04-examples/stacks.png\" alt=\"Three stack arrangements with the same shapes.\"></a><figcaption>Composition combines these relationships.<br><span>Apple documentation example · © Apple Inc.</span></figcaption></figure></div><p class=\"prompt\"><span>Discuss / predict</span>Does a more complex screen require absolute coordinates?</p>",
    "source": "<a href=\"https://developer.apple.com/documentation/swiftui/building-layouts-with-stack-views\">Apple layout guidance</a>"
  },
  {
    "id": "w04-tree",
    "title": "Plan the profile hierarchy",
    "time": 3,
    "chapter": "W04 · Layout fundamentals",
    "kind": "w04-talk ",
    "body": "<div class=\"w04-layout\"><div><ul><li>ZStack combines the photo and the bottom information strip.</li><li>HStack contains the text group and flexible space.</li><li>VStack keeps the name above the role.</li></ul></div><figure class=\"w04-example\"><a href=\"https://developer.apple.com/documentation/swiftui/building-layouts-with-stack-views\" target=\"_blank\" rel=\"noopener\" aria-label=\"Apple source for this example (opens in a new tab)\"><img src=\"../../images/week-04-examples/profile.png\" alt=\"Apple profile screen and exploded container hierarchy.\"></a><figcaption>Read the screen from the outside in.<br><span>Apple documentation example · © Apple Inc.</span></figcaption></figure></div><p class=\"prompt\"><span>Discuss / predict</span>Is the name a direct sibling of the photo?</p>",
    "source": "<a href=\"https://developer.apple.com/documentation/swiftui/building-layouts-with-stack-views\">Apple layout guidance</a>"
  },
  {
    "id": "w04-profile-sizing",
    "title": "Three containers have different jobs",
    "time": 3,
    "chapter": "W04 · Layout fundamentals",
    "kind": "w04-talk ",
    "body": "<div class=\"w04-layout\"><div><ul><li>The photo supplies the visible content behind the strip.</li><li>The strip occupies the bottom of the composition.</li><li>The text group aligns its two labels to the leading edge.</li></ul></div><figure class=\"w04-example\"><div class=\"profile-inspector\" data-selected=\"none\"><a class=\"profile-crop\" href=\"https://developer.apple.com/documentation/swiftui/building-layouts-with-stack-views\" target=\"_blank\" rel=\"noopener\" aria-label=\"Original Apple profile UI example (opens in a new tab)\"><img src=\"../../images/week-04-examples/profile.png\" alt=\"Documented profile UI with photograph above the name Rachael Chiseck and Chief Executive Officer.\"></a></div><figcaption>Apple’s documented UI, shown as a crop of the supplied figure. Browser highlights are explanatory, not Swift execution. <a href=\"https://developer.apple.com/documentation/swiftui/building-layouts-with-stack-views\" target=\"_blank\" rel=\"noopener\">Source ↗</a></figcaption></figure></div><p class=\"prompt\"><span>Discuss / predict</span>Would .leading alone push the entire strip to the left edge?</p>",
    "source": "<a href=\"https://developer.apple.com/documentation/swiftui/building-layouts-with-stack-views\">Apple layout guidance</a>"
  },
  {
    "id": "w04-profile-code",
    "title": "Inspect the nested stacks",
    "time": 5,
    "chapter": "W04 · Layout fundamentals",
    "kind": "w04-talk w04-code",
    "body": "<div class=\"w04-layout w04-code-layout\"><div><pre><code class=\"language-swift\">struct ProfileView: View {\n  var body: some View {\n    ZStack(alignment: .bottom) {\n      Image(\"ProfilePicture\")\n        .resizable()\n        .aspectRatio(contentMode: .fit)\n      HStack {\n        VStack(alignment: .leading) {\n          Text(\"Rachael Chiseck\").font(.headline)\n          Text(\"Chief Executive Officer\")\n            .font(.subheadline)\n        }\n        Spacer()\n      }\n      .padding()\n      .foregroundStyle(.primary)\n      .background(Color.primary.colorInvert()\n        .opacity(0.75))\n    }\n  }\n}</code></pre></div><div class=\"w04-inspection\"><div class=\"stack-buttons\" role=\"group\" aria-label=\"Highlight a container\"><button type=\"button\" data-stack=\"z\" aria-pressed=\"false\">ZStack</button><button type=\"button\" data-stack=\"h\" aria-pressed=\"false\">HStack</button><button type=\"button\" data-stack=\"v\" aria-pressed=\"false\">VStack</button><button type=\"button\" data-stack=\"none\">Reset</button></div><figure class=\"w04-example\"><div class=\"profile-inspector\" data-selected=\"none\"><a class=\"profile-crop\" href=\"https://developer.apple.com/documentation/swiftui/building-layouts-with-stack-views\" target=\"_blank\" rel=\"noopener\" aria-label=\"Original Apple profile UI example (opens in a new tab)\"><img src=\"../../images/week-04-examples/profile.png\" alt=\"Documented profile UI with photograph above the name Rachael Chiseck and Chief Executive Officer.\"></a><div class=\"profile-boundary\" data-layer=\"z\" aria-hidden=\"true\"><span>ZStack</span></div><div class=\"profile-boundary\" data-layer=\"h\" aria-hidden=\"true\"><span>HStack</span></div><div class=\"profile-boundary\" data-layer=\"v\" aria-hidden=\"true\"><span>VStack</span></div></div><figcaption>Apple’s documented UI, shown as a crop of the supplied figure. Browser highlights are explanatory, not Swift execution. <a href=\"https://developer.apple.com/documentation/swiftui/building-layouts-with-stack-views\" target=\"_blank\" rel=\"noopener\">Source ↗</a></figcaption></figure><p class=\"stack-status\" aria-live=\"polite\">Choose a stack to inspect its role.</p><p class=\"small\">ZStack: whole composition. HStack: bottom strip. VStack: two labels.</p></div></div>",
    "source": "<a href=\"https://developer.apple.com/documentation/swiftui/building-layouts-with-stack-views\">Apple layout guidance</a>"
  },
  {
    "id": "w04-alignment",
    "title": "Alignment positions children inside a stack",
    "time": 3,
    "chapter": "W04 · Layout fundamentals",
    "kind": "w04-talk ",
    "body": "<div class=\"w04-layout\"><div><ul><li>VStack aligns children horizontally.</li><li>HStack aligns children vertically.</li><li>ZStack can align children on both axes.</li></ul></div><figure class=\"w04-example\"><a href=\"https://developer.apple.com/documentation/swiftui/building-layouts-with-stack-views\" target=\"_blank\" rel=\"noopener\" aria-label=\"Apple source for this example (opens in a new tab)\"><img src=\"../../images/week-04-examples/alignment.png\" alt=\"The shorter role label appears leading, centered and trailing under a longer name.\"></a><figcaption>Change internal alignment; preserve the parent’s role.<br><span>Apple documentation example · © Apple Inc.</span></figcaption></figure></div><p class=\"prompt\"><span>Discuss / predict</span>Does changing VStack alignment move its parent container?</p>",
    "source": "<a href=\"https://developer.apple.com/documentation/swiftui/building-layouts-with-stack-views\">Apple layout guidance</a>"
  },
  {
    "id": "w04-spacer",
    "title": "Spacer expands; Divider separates",
    "time": 3,
    "chapter": "W04 · Layout fundamentals",
    "kind": "w04-talk ",
    "body": "<div class=\"w04-layout\"><div><ul><li>Spacer consumes available space along the stack axis.</li><li>Move it before, between or after content.</li><li>Divider draws a separator without filling the remaining space.</li></ul></div><figure class=\"w04-example\"><a href=\"https://developer.apple.com/documentation/swiftui/building-layouts-with-stack-views\" target=\"_blank\" rel=\"noopener\" aria-label=\"Apple source for this example (opens in a new tab)\"><img src=\"../../images/week-04-examples/spacer.png\" alt=\"Vertical stacks with Spacer after, between and before content.\"></a><figcaption>The flexible space changes where content settles.<br><span>Apple documentation example · © Apple Inc.</span></figcaption></figure></div><p class=\"prompt\"><span>Discuss / predict</span>Would replacing Spacer with Divider preserve the layout?</p>",
    "source": "<a href=\"https://developer.apple.com/documentation/swiftui/building-layouts-with-stack-views\">Apple layout guidance</a>"
  },
  {
    "id": "w04-proposal",
    "title": "Prefer an adaptable hierarchy",
    "time": 3,
    "chapter": "W04 · Layout fundamentals",
    "kind": "w04-talk ",
    "body": "<div class=\"w04-layout\"><div><ul><li>Start with relationships, not fixed coordinates.</li><li>Let text and containers respond to available space.</li><li>Use fixed frames or positions only for a clear layout reason.</li></ul></div><figure class=\"w04-example\"><a href=\"https://developer.apple.com/documentation/swiftui/picking-container-views-for-your-content\" target=\"_blank\" rel=\"noopener\" aria-label=\"Apple source for this example (opens in a new tab)\"><img src=\"../../images/week-04-examples/grid.png\" alt=\"A compact list on a phone and a larger grid arrangement.\"></a><figcaption>A wider viewport can change the useful structure.<br><span>Apple documentation example · © Apple Inc.</span></figcaption></figure></div><p class=\"prompt\"><span>Discuss / predict</span>Can two layouts look identical but adapt differently?</p>",
    "source": "<a href=\"https://developer.apple.com/documentation/swiftui/building-layouts-with-stack-views\">Apple layout guidance</a>"
  },
  {
    "id": "w04-depth",
    "title": "Choose who determines the size",
    "time": 3,
    "chapter": "W04 · Layout fundamentals",
    "kind": "w04-talk ",
    "body": "<table><thead><tr><th scope=\"col\">Composition</th><th scope=\"col\">Sizing relationship</th><th scope=\"col\">Example</th></tr></thead><tbody><tr><th scope=\"row\">background</th><td>Primary view drives layout</td><td>Decoration behind a label</td></tr><tr><th scope=\"row\">overlay</th><td>Primary view drives layout</td><td>Details over a photo</td></tr><tr><th scope=\"row\">ZStack</th><td>Children contribute to the stack</td><td>Independent layers combined</td></tr></tbody></table><p class=\"small\">A drawn child can extend beyond its layout bounds; test clipping and interaction separately.</p><p class=\"prompt\"><span>Discuss / predict</span>Is overlay merely a shorter spelling of every ZStack?</p>",
    "source": "<a href=\"https://developer.apple.com/documentation/swiftui/building-layouts-with-stack-views\">Apple layout guidance</a>"
  },
  {
    "id": "w04-overlay",
    "title": "Predict a nested stack composition",
    "time": 3,
    "chapter": "W04 · Layout fundamentals",
    "kind": "w04-talk w04-code",
    "body": "<div class=\"w04-layout w04-code-layout\"><div><pre><code class=\"language-swift\">VStack(spacing: 12) {\n  HStack(spacing: 12) {\n    block(purple, 80, 80)\n    VStack(spacing: 8) {\n      block(peach, 148, 36)\n      block(mint, 148, 36)\n    }\n  }\n  ZStack(alignment: .bottomTrailing) {\n    block(purple, 240, 120)\n    HStack(spacing: 8) {\n      block(peach, 72, 40)\n      block(mint, 40, 40)\n    }.padding(12)\n  }\n}</code></pre><p class=\"small\">block(color, width, height) creates a filled Rectangle with that frame. Shown: the body of StackComposition.</p></div><details class=\"overlay-result\" open><summary>Reveal the predicted result</summary><figure class=\"w04-example\"><img src=\"../../images/week-04-examples/nested-stacks.svg\" alt=\"Top row: tall purple rectangle beside peach and mint rectangles stacked vertically. Below: large purple rectangle with a peach and mint row layered at its bottom trailing edge.\"><figcaption>Original diagram of the predicted composition. Read the outer VStack, then each nested group.</figcaption></figure></details></div>",
    "source": "<a href=\"https://developer.apple.com/documentation/swiftui/building-layouts-with-stack-views\">Apple layout guidance</a>"
  },
  {
    "id": "w04-instagram",
    "title": "Assemble an Instagram post View",
    "time": 5,
    "chapter": "W04 · Layout fundamentals",
    "kind": "w04-talk w04-instagram",
    "body": "<div class=\"w04-layout\"><div><p class=\"lead\">Work in pairs: reconstruct this visible post in SwiftUI.</p><ul><li>Sketch a View tree for the header, image, actions and caption.</li><li>Write a short body using stacks, Image, Text and Spacer.</li><li>Explain your alignment and image-sizing choices.</li></ul><p class=\"small\">Use rectangles or placeholder images. No account or API needed.</p></div><figure class=\"w04-example\"><a class=\"instagram-template\" href=\"https://www.magnific.com/free-vector/simple-instragram-frame-template_2060737.htm\" target=\"_blank\" rel=\"noopener\" aria-label=\"View the original template by alicia_mb\"><img src=\"../../images/week-04-examples/instagram-template.jpg\" alt=\"Instagram frame template: avatar, username, Follow and more controls; square image; like, comment, share and save icons; likes count and caption.\"></a><figcaption>Template by alicia_mb on Magnific. © respective rights holder. <a href=\"https://www.magnific.com/free-vector/simple-instragram-frame-template_2060737.htm\">Original source ↗</a></figcaption></figure></div><p class=\"prompt\"><span>Discuss / predict</span>Which elements belong beside each other, and which belong above or below?</p>",
    "source": "<a href=\"https://www.magnific.com/free-vector/simple-instragram-frame-template_2060737.htm\">Instagram frame template · alicia_mb / Magnific · accessed 2026-12-07</a>"
  },
  {
    "id": "w04-layout-summary",
    "title": "From layout to an accessible task",
    "time": 3,
    "chapter": "W04 · Layout fundamentals",
    "kind": "w04-talk ",
    "body": "<div class=\"w04-layout\"><div><ul><li>Choose containers for grouping, repetition and interaction.</li><li>Read nested stacks from the outside in.</li><li>Check sizing, readable content and alternative ways to act.</li></ul><p class=\"lead\">Now test the same interface with different text sizes, senses and input methods.</p></div><figure class=\"w04-example\"><img src=\"../../images/week-04-examples/room-overlay.svg\" alt=\"Purple rounded card with Study room and 12 seats at the bottom leading edge, inset by padding.\"><figcaption>Original course illustration of the predicted result; not a SwiftUI runtime screenshot.</figcaption></figure></div><p class=\"prompt\"><span>Discuss / predict</span>Can a correct view tree alone prove accessibility?</p>",
    "source": "<a href=\"https://developer.apple.com/documentation/swiftui/building-layouts-with-stack-views\">Apple layout guidance</a>"
  },
  {
    "id": "w04-type",
    "title": "Vision: let the content grow",
    "time": 2,
    "chapter": "6 · Accessibility · Vision",
    "kind": "w04-talk w04-with-example",
    "body": "<div class=\"w04-layout\"><div><ul><li>Use semantic text styles and Dynamic Type.</li><li>Check larger text, wrapping and scrolling together.</li><li>Keep important content available instead of shrinking it away.</li></ul><p class=\"prompt\"><span>Discuss / predict</span>Does .font(.body) alone prevent clipping?</p></div><figure class=\"w04-example w04-tail-example\"><div class=\"w04-image-set\"><img src=\"../../images/week-04-examples/large-text.svg\" alt=\"The same library contact label fits on one line at regular size and wraps across three lines at a larger size.\"></div><figcaption>Larger text needs a layout that can grow.<br><span>Original course diagram</span></figcaption></figure></div>",
    "source": "<a href=\"https://developer.apple.com/design/human-interface-guidelines/typography\">Typography</a>"
  },
  {
    "id": "w04-type-reference",
    "title": "Text size is platform-dependent",
    "time": 1,
    "chapter": "6 · Accessibility · Vision",
    "kind": "w04-talk w04-with-example",
    "body": "<div class=\"w04-layout\"><div><table><thead><tr><th scope=\"col\">Platform</th><th scope=\"col\">Default / minimum text size</th></tr></thead><tbody><tr><th scope=\"row\">iOS / iPadOS</th><td>17 / 11 pt</td></tr><tr><th scope=\"row\">macOS</th><td>13 / 10 pt</td></tr><tr><th scope=\"row\">tvOS</th><td>29 / 23 pt</td></tr><tr><th scope=\"row\">visionOS</th><td>17 / 12 pt</td></tr><tr><th scope=\"row\">watchOS</th><td>16 / 12 pt</td></tr></tbody></table><p class=\"small\">Apple’s reference values, not a target to make body text tiny. Check font weight and actual reading conditions.</p></div><figure class=\"w04-example w04-tail-example\"><div class=\"w04-image-set\"><a href=\"https://developer.apple.com/design/human-interface-guidelines/accessibility\" target=\"_blank\" rel=\"noopener\" aria-label=\"Original Apple example (opens in a new tab)\"><img src=\"../../images/week-04-examples/accessibility-font-weight-small-bold.png\" alt=\"The word Hello in a smaller bold font.\"></a><a href=\"https://developer.apple.com/design/human-interface-guidelines/accessibility\" target=\"_blank\" rel=\"noopener\" aria-label=\"Original Apple example (opens in a new tab)\"><img src=\"../../images/week-04-examples/accessibility-font-weight-large-thin.png\" alt=\"The word Hello in a larger thin font.\"></a></div><figcaption>Compare weight as well as nominal size.<br><span>Apple HIG example · © Apple Inc.</span></figcaption></figure></div>",
    "source": "<a href=\"https://developer.apple.com/design/human-interface-guidelines/typography\">Typography</a>"
  },
  {
    "id": "w04-contrast",
    "title": "Vision: meaning survives color changes",
    "time": 2,
    "chapter": "6 · Accessibility · Vision",
    "kind": "w04-talk w04-with-example",
    "body": "<div class=\"w04-layout\"><div><ul><li>Pair “Open” / “Closed” text with status color or symbols.</li><li>Prefer semantic colors; check light, dark and Increase Contrast.</li><li>Measure contrast; consider user-selectable chart or category colors.</li></ul><p class=\"prompt\"><span>Discuss / predict</span>Would red and green dots alone identify opening status?</p></div><figure class=\"w04-example w04-tail-example\"><div class=\"w04-image-set\"><a href=\"https://developer.apple.com/design/human-interface-guidelines/accessibility\" target=\"_blank\" rel=\"noopener\" aria-label=\"Original Apple example (opens in a new tab)\"><img src=\"../../images/week-04-examples/accessibility-differentiate-with-shapes-incorrect.png\" alt=\"Green and red circles distinguished only by color.\"></a><a href=\"https://developer.apple.com/design/human-interface-guidelines/accessibility\" target=\"_blank\" rel=\"noopener\" aria-label=\"Original Apple example (opens in a new tab)\"><img src=\"../../images/week-04-examples/accessibility-differentiate-with-shapes-correct.png\" alt=\"A green checked circle and a red crossed octagon distinguish shape and symbol as well as color.\"></a></div><figcaption>Add a second cue: shape, symbol or text.<br><span>Apple HIG example · © Apple Inc.</span></figcaption></figure></div>",
    "source": "<a href=\"https://developer.apple.com/design/human-interface-guidelines/accessibility\">Accessibility</a>"
  },
  {
    "id": "w04-labels",
    "title": "Vision: name the action",
    "time": 2,
    "chapter": "6 · Accessibility · VoiceOver",
    "kind": "w04-talk w04-with-example",
    "body": "<div class=\"w04-layout\"><div><ul><li>An icon-only star needs a task-oriented name.</li><li>Describe meaningful images and interactive charts.</li><li>Exclude decoration that adds no information.</li></ul><p class=\"prompt\"><span>Discuss / predict</span>Is “star image” a useful name for saving a service?</p></div><figure class=\"w04-example w04-tail-example\"><div class=\"w04-image-set\"><img src=\"../../images/week-04-examples/action-name.svg\" alt=\"A star symbol alone leaves the action unclear. The label Save Library help names both the action and its target.\"></div><figcaption>Name the task, not just the drawing.<br><span>Original course diagram</span></figcaption></figure></div>",
    "source": "<a href=\"https://developer.apple.com/design/human-interface-guidelines/voiceover\">VoiceOver</a>"
  },
  {
    "id": "w04-reading",
    "title": "Vision: verify reading and focus order",
    "time": 2,
    "chapter": "6 · Accessibility · VoiceOver",
    "kind": "w04-talk w04-with-example",
    "body": "<div class=\"w04-layout\"><div><ul><li>Read the service name and relevant detail before its action.</li><li>Preserve separate focus for separate actions.</li><li>Test navigation and activation with VoiceOver.</li></ul><p class=\"prompt\"><span>Discuss / predict</span>Can a screenshot prove that “Save” has the right context?</p></div><figure class=\"w04-example w04-tail-example\"><div class=\"w04-image-set\"><img src=\"../../images/week-04-examples/reading-order.svg\" alt=\"A three-step reading sequence names Library help, gives its details, then reaches its Save action.\"></div><figcaption>A reading sequence to test, not proof of screen-reader behavior.<br><span>Original course diagram</span></figcaption></figure></div>",
    "source": "<a href=\"https://developer.apple.com/design/human-interface-guidelines/voiceover\">VoiceOver</a> · <a href=\"https://developer.apple.com/documentation/accessibility/performing-accessibility-testing-for-your-app\">Accessibility testing</a>"
  },
  {
    "id": "w04-hearing",
    "title": "Hearing: make media understandable",
    "time": 2,
    "chapter": "6 · Accessibility · Hearing",
    "kind": "w04-talk w04-with-example",
    "body": "<div class=\"w04-layout\"><div><ul><li>Captions include speech and relevant sounds; subtitles support dialogue/language.</li><li>Transcripts offer a complete text route through the material.</li><li>Audio descriptions explain important visual events; allow text presentation preferences.</li></ul><p class=\"prompt\"><span>Discuss / predict</span>Would dialogue subtitles explain a silent room-location diagram?</p></div><figure class=\"w04-example w04-tail-example\"><div class=\"w04-image-set\"><img src=\"../../images/week-04-examples/media-alternatives.svg\" alt=\"Three panels distinguish captions for dialogue and sounds, a transcript for complete text, and audio description for meaningful visual events.\"></div><figcaption>Each alternative supplies a different kind of information.<br><span>Original course diagram</span></figcaption></figure></div>",
    "source": "<a href=\"https://developer.apple.com/design/human-interface-guidelines/accessibility\">Accessibility</a> · <a href=\"https://developer.apple.com/design/human-interface-guidelines/playing-video\">Playing video</a>"
  },
  {
    "id": "w04-feedback",
    "title": "Hearing: feedback has another route",
    "time": 2,
    "chapter": "6 · Accessibility · Hearing",
    "kind": "w04-talk w04-with-example",
    "body": "<div class=\"w04-layout\"><div><ul><li>A saved message remains visible when sound is muted.</li><li>Haptics can reinforce feedback on supported hardware.</li><li>Music Haptics and audio graphs are specialist options to investigate.</li></ul><p class=\"prompt\"><span>Discuss / predict</span>Should success depend on feeling a vibration?</p></div><figure class=\"w04-example w04-tail-example\"><div class=\"w04-image-set\"><a href=\"https://developer.apple.com/design/human-interface-guidelines/accessibility\" target=\"_blank\" rel=\"noopener\" aria-label=\"Original Apple example (opens in a new tab)\"><img src=\"../../images/week-04-examples/accessibility-haptic-audio-combo.png\" alt=\"Apple illustration of an iPhone vibrating while music plays.\"></a></div><figcaption>Haptics can supplement sound on supported hardware.<br><span>Apple HIG example · © Apple Inc.</span></figcaption></figure></div>",
    "source": "<a href=\"https://developer.apple.com/design/human-interface-guidelines/playing-audio\">Playing audio</a> · <a href=\"https://developer.apple.com/design/human-interface-guidelines/playing-haptics\">Playing haptics</a> · <a href=\"https://developer.apple.com/design/human-interface-guidelines/accessibility\">Accessibility</a>"
  },
  {
    "id": "w04-targets",
    "title": "Mobility: targets need room",
    "time": 2,
    "chapter": "6 · Accessibility · Mobility",
    "kind": "w04-talk w04-with-example",
    "body": "<div class=\"w04-layout\"><div><table><thead><tr><th scope=\"col\">Platform</th><th scope=\"col\">Default / minimum control (pt)</th></tr></thead><tbody><tr><th scope=\"row\">iOS / iPadOS</th><td>44×44 / 28×28</td></tr><tr><th scope=\"row\">macOS</th><td>28×28 / 20×20</td></tr><tr><th scope=\"row\">tvOS</th><td>66×66 / 56×56</td></tr><tr><th scope=\"row\">visionOS</th><td>60×60 / 28×28</td></tr><tr><th scope=\"row\">watchOS</th><td>44×44 / 28×28</td></tr></tbody></table><p class=\"small\">Use at least 44×44 pt for our iOS buttons. Leave separation; an icon’s drawing is not its hit region.</p></div><figure class=\"w04-example w04-tail-example\"><div class=\"w04-image-set\"><a href=\"https://developer.apple.com/design/human-interface-guidelines/accessibility\" target=\"_blank\" rel=\"noopener\" aria-label=\"Original Apple example (opens in a new tab)\"><img src=\"../../images/week-04-examples/accessibility-controls-spacing-incorrect.png\" alt=\"Rewind, play and fast-forward controls packed closely together.\"></a><a href=\"https://developer.apple.com/design/human-interface-guidelines/accessibility\" target=\"_blank\" rel=\"noopener\" aria-label=\"Original Apple example (opens in a new tab)\"><img src=\"../../images/week-04-examples/accessibility-controls-spacing-correct.png\" alt=\"The same three controls with additional space between them.\"></a></div><figcaption>Separation changes the chance of selecting the wrong control.<br><span>Apple HIG example · © Apple Inc.</span></figcaption></figure></div>",
    "source": "<a href=\"https://developer.apple.com/design/human-interface-guidelines/accessibility\">Accessibility</a> · <a href=\"https://developer.apple.com/design/human-interface-guidelines/buttons\">Buttons</a>"
  },
  {
    "id": "w04-gestures",
    "title": "Mobility: offer another way to act",
    "time": 2,
    "chapter": "6 · Accessibility · Mobility",
    "kind": "w04-talk w04-with-example",
    "body": "<div class=\"w04-layout\"><div><ul><li>Keep common gestures simple; offer a visible action as an alternative.</li><li>Check Voice Control names and supported Siri / Shortcuts tasks.</li><li>Test AssistiveTouch, keyboard, pointer, Switch Control and VoiceOver paths.</li></ul><p class=\"prompt\"><span>Discuss / predict</span>Should removing a saved service require a precise swipe?</p></div><figure class=\"w04-example w04-tail-example\"><div class=\"w04-image-set\"><a href=\"https://developer.apple.com/design/human-interface-guidelines/accessibility\" target=\"_blank\" rel=\"noopener\" aria-label=\"Original Apple example (opens in a new tab)\"><img src=\"../../images/week-04-examples/accessibility-tap-to-delete.png\" alt=\"List edit mode exposes visible delete buttons.\"></a><a href=\"https://developer.apple.com/design/human-interface-guidelines/accessibility\" target=\"_blank\" rel=\"noopener\" aria-label=\"Original Apple example (opens in a new tab)\"><img src=\"../../images/week-04-examples/accessibility-swipe-to-delete.png\" alt=\"A swipe reveals a delete action for one row.\"></a></div><figcaption>Two routes to the same action: visible control and gesture.<br><span>Apple HIG example · © Apple Inc.</span></figcaption></figure></div>",
    "source": "<a href=\"https://developer.apple.com/documentation/accessibility/voice-control\">Voice Control</a> · <a href=\"https://developer.apple.com/design/human-interface-guidelines/siri\">Siri</a> · <a href=\"https://developer.apple.com/documentation/accessibility/performing-accessibility-testing-for-your-app\">Accessibility testing</a>"
  },
  {
    "id": "w04-speech",
    "title": "Speech: interaction need not require speech",
    "time": 2,
    "chapter": "6 · Accessibility · Speech",
    "kind": "w04-talk w04-with-example",
    "body": "<div class=\"w04-layout\"><div><ul><li>Keep a typed route to finding a service.</li><li>Verify Full Keyboard Access and preserve system shortcuts.</li><li>Check selection and activation through Switch Control.</li></ul><p class=\"prompt\"><span>Discuss / predict</span>Would a voice-only search serve everyone?</p></div><figure class=\"w04-example w04-tail-example\"><div class=\"w04-image-set\"><img src=\"../../images/week-04-examples/speech-route.svg\" alt=\"A typed search route moves from entering Library, through keyboard focus on the result, to activating the selected service without speaking.\"></div><figcaption>Test the complete task using a non-speech input route.<br><span>Original course diagram</span></figcaption></figure></div>",
    "source": "<a href=\"https://developer.apple.com/documentation/accessibility/switch-control\">Switch Control</a> · <a href=\"https://developer.apple.com/documentation/accessibility/performing-accessibility-testing-for-your-app\">Accessibility testing</a>"
  },
  {
    "id": "w04-cognitive",
    "title": "Cognition: reduce memory and time pressure",
    "time": 2,
    "chapter": "6 · Accessibility · Cognitive",
    "kind": "w04-talk w04-with-example",
    "body": "<div class=\"w04-layout\"><div><ul><li>Keep actions consistent and information easy to revisit.</li><li>Let people dismiss important messages when ready.</li><li>Games may offer difficulty, reaction-time and control assistance options.</li></ul><p class=\"prompt\"><span>Discuss / predict</span>Should contact details vanish after five seconds?</p></div><figure class=\"w04-example w04-tail-example\"><div class=\"w04-image-set\"><img src=\"../../images/week-04-examples/time-control.svg\" alt=\"A five-second disappearing contact message is compared with contact information that remains available until the user chooses Done.\"></div><figcaption>Keep important information available until the person is ready.<br><span>Original course diagram</span></figcaption></figure></div>",
    "source": "<a href=\"https://developer.apple.com/design/human-interface-guidelines/accessibility\">Accessibility</a>"
  },
  {
    "id": "w04-motion",
    "title": "Cognition: give people control over motion",
    "time": 2,
    "chapter": "6 · Accessibility · Cognitive",
    "kind": "w04-talk w04-with-example",
    "body": "<div class=\"w04-layout\"><div><ul><li>Provide playback controls and an autoplay opt-out.</li><li>Respect Reduce Motion and Dim Flashing Lights.</li><li>Prefer restrained feedback: less bounce, blur and depth travel; fades when useful.</li></ul><p class=\"prompt\"><span>Discuss / predict</span>Does a saved-state change need a bouncing full-screen animation?</p></div><figure class=\"w04-example w04-tail-example\"><div class=\"w04-image-set\"><img src=\"../../images/week-04-examples/motion-choice.svg\" alt=\"A long bouncing motion path is compared with a stable Saved state and a short optional fade.\"></div><figcaption>Static comparison; no flashing or bouncing animation is played.<br><span>Original course diagram</span></figcaption></figure></div>",
    "source": "<a href=\"https://developer.apple.com/design/human-interface-guidelines/motion\">Motion</a> · <a href=\"https://developer.apple.com/documentation/mediaaccessibility/flashing-lights\">Flashing lights</a> · <a href=\"https://developer.apple.com/design/human-interface-guidelines/playing-video\">Playing video</a>"
  },
  {
    "id": "w04-assistive",
    "title": "Cognition: focus the essential workflow",
    "time": 2,
    "chapter": "6 · Accessibility · Assistive Access",
    "kind": "w04-talk w04-with-example",
    "body": "<div class=\"w04-layout\"><div><ul><li>Assistive Access provides a streamlined iOS / iPadOS experience.</li><li>Focus each step on the core task; remove nonessential branches.</li><li>Use stronger confirmation for hard-to-recover actions.</li></ul><p class=\"prompt\"><span>Discuss / predict</span>Would hiding the only Back action simplify the experience?</p></div><figure class=\"w04-example w04-tail-example\"><div class=\"w04-image-set\"><a href=\"https://developer.apple.com/design/human-interface-guidelines/accessibility\" target=\"_blank\" rel=\"noopener\" aria-label=\"Original Apple example (opens in a new tab)\"><img src=\"../../images/week-04-examples/accessibility-assistive-access-camera.png\" alt=\"Camera in Assistive Access with Photo, Video and Back.\"></a><a href=\"https://developer.apple.com/design/human-interface-guidelines/accessibility\" target=\"_blank\" rel=\"noopener\" aria-label=\"Original Apple example (opens in a new tab)\"><img src=\"../../images/week-04-examples/accessibility-assistive-access-camera-photo-mode.png\" alt=\"The next Camera screen has Take Photo and Back.\"></a></div><figcaption>A focused task with a visible way back.<br><span>Apple HIG example · © Apple Inc.</span></figcaption></figure></div>",
    "source": "<a href=\"https://developer.apple.com/documentation/accessibility/optimizing-your-app-for-assistive-access\">Assistive Access</a> · <a href=\"https://developer.apple.com/design/human-interface-guidelines/accessibility\">Accessibility</a>"
  },
  {
    "id": "w04-platforms",
    "title": "Platform context: visionOS comfort",
    "time": 2,
    "chapter": "6 · Accessibility · Supplementary context",
    "kind": "w04-talk w04-with-example",
    "body": "<div class=\"w04-layout\"><div><ul><li>Head/hand Pointer Control and Zoom offer alternative access.</li><li>Keep content comfortably in view; limit abrupt attention shifts.</li><li>Avoid intense peripheral/camera motion, head-locked content and tiring gestures.</li></ul><p class=\"prompt\"><span>Discuss / predict</span>Does our iPad test prove spatial comfort in a headset?</p></div><figure class=\"w04-example w04-tail-example\"><div class=\"w04-image-set\"><a href=\"https://developer.apple.com/design/human-interface-guidelines/accessibility\" target=\"_blank\" rel=\"noopener\" aria-label=\"Original Apple example (opens in a new tab)\"><img src=\"../../images/week-04-examples/visionos-accessibility-zoom-lens.png\" alt=\"A visionOS app window with a magnifying lens over part of its content.\"></a></div><figcaption>Zoom enlarges part of the interface; comfort still needs device testing.<br><span>Apple HIG example · © Apple Inc.</span></figcaption></figure></div>",
    "source": "<a href=\"https://developer.apple.com/design/human-interface-guidelines/accessibility\">Accessibility</a>"
  },
  {
    "id": "w04-testing",
    "title": "Audit a task, then describe its support",
    "time": 2,
    "chapter": "6 · Accessibility · Verification",
    "kind": "w04-talk w04-with-example",
    "body": "<div class=\"w04-layout\"><div><ul><li>Use Accessibility Inspector to find issues, then complete real tasks.</li><li>Record device, settings, input method and observed result.</li><li>Accessibility Nutrition Labels describe supported features on the App Store.</li></ul><p class=\"prompt\"><span>Discuss / predict</span>Does an automated pass prove every task is accessible?</p></div><figure class=\"w04-example w04-tail-example\"><div class=\"w04-image-set\"><img src=\"../../images/week-04-examples/test-matrix.svg\" alt=\"A testing matrix compares reading and saving under large text, VoiceOver and keyboard conditions, with not-tested entries kept explicit.\"></div><figcaption>An example record distinguishes evidence from untested assumptions.<br><span>Original course diagram</span></figcaption></figure></div>",
    "source": "<a href=\"https://developer.apple.com/documentation/accessibility/performing-accessibility-testing-for-your-app\">Accessibility testing</a> · <a href=\"https://developer.apple.com/help/app-store-connect/manage-app-accessibility/overview-of-accessibility-nutrition-labels\">Accessibility Nutrition Labels</a>"
  },
  {
    "id": "w04-resources",
    "title": "Use the current guidance as a reference",
    "time": 1,
    "chapter": "6 · Accessibility · Resources",
    "kind": "w04-talk w04-with-example",
    "body": "<div class=\"w04-layout\"><div><ul><li>HIG Accessibility links to Inclusion, Typography and VoiceOver.</li><li>Developer references cover testing and specialist integrations.</li><li>Recheck source dates and platform availability before implementation.</li></ul></div><figure class=\"w04-example w04-tail-example\"><div class=\"w04-image-set\"><img src=\"../../images/week-04-examples/reference-route.svg\" alt=\"A reference route connects text layout to Typography, spoken interface information to VoiceOver, and evidence collection to Accessibility testing.\"></div><figcaption>Start from a concrete problem, then choose the relevant reference.<br><span>Original course diagram</span></figcaption></figure></div>",
    "source": "<a href=\"https://developer.apple.com/design/human-interface-guidelines/accessibility\">Accessibility</a> · <a href=\"https://developer.apple.com/documentation/accessibility/performing-accessibility-testing-for-your-app\">Accessibility testing</a> · <a href=\"https://developer.apple.com/help/app-store-connect/manage-app-accessibility/overview-of-accessibility-nutrition-labels\">Accessibility Nutrition Labels</a>"
  },
  {
    "id": "w04-case",
    "title": "Paired review: choose and predict",
    "time": 5,
    "chapter": "W04 · Apply the layout model",
    "kind": "w04-talk w04-with-example",
    "body": "<div class=\"w04-layout\"><div><p class=\"lead\">A directory has 600 services in four groups. Names wrap. Users need to identify the current group while scrolling.</p><ul><li>Sketch the container hierarchy and stable identities.</li><li>Compare an ordinary stack with a lazy sectioned alternative.</li><li>Predict the effect of moving padding after background.</li></ul><p class=\"prompt\"><span>Discuss / predict</span>Is measurement still needed before claiming an improvement?</p></div><figure class=\"w04-example w04-tail-example\"><div class=\"w04-image-set\"><img src=\"../../images/week-04-examples/directory-model.svg\" alt=\"A directory splits into four groups containing 150 services each; a viewport exposes only part of the collection.\"></div><figcaption>Use the same data when comparing container choices.<br><span>Original course diagram</span></figcaption></figure></div>",
    "source": "<a href=\"https://developer.apple.com/documentation/swiftui/grouping-data-with-lazy-stack-views\">Grouping data with lazy stack views</a> · <a href=\"https://developer.apple.com/documentation/swiftui/creating-performant-scrollable-stacks\">Creating performant scrollable stacks</a> · <a href=\"https://developer.apple.com/documentation/swiftui/adding-a-background-to-your-view\">Adding a background to your view</a>"
  },
  {
    "id": "w04-case-access",
    "title": "Paired review: repair and verify",
    "time": 10,
    "chapter": "W04 · Apply the accessibility model",
    "kind": "w04-talk w04-with-example",
    "body": "<div class=\"w04-layout\"><div><p class=\"lead\">The same directory uses fixed-height cards, color-only status, a swipe-only Save action and a success chime.</p><ul><li>Choose two barriers and propose concrete repairs.</li><li>Write one observable acceptance check for each repair.</li><li>Identify one result you cannot establish from a screenshot.</li></ul><p class=\"prompt\"><span>Discuss / predict</span>Can your checks distinguish a repair from a cosmetic change?</p></div><figure class=\"w04-example w04-tail-example\"><div class=\"w04-image-set\"><img src=\"../../images/week-04-examples/barriers.svg\" alt=\"Four independent barriers are a rigid text box, color-only status, swipe-only action and sound-only success.\"></div><figcaption>Choose two barriers and define an observable repair.<br><span>Original course diagram</span></figcaption></figure></div>",
    "source": "<a href=\"https://developer.apple.com/documentation/accessibility/performing-accessibility-testing-for-your-app\">Accessibility testing</a>"
  },
  {
    "id": "w04-summary",
    "title": "Summary and practice",
    "time": 5,
    "chapter": "W04 · Return to the objectives",
    "kind": "w04-talk w04-with-example",
    "body": "<div class=\"w04-layout\"><div><ul><li>Choose containers for the task; compose a readable hierarchy.</li><li>Predict grouping and backgrounds; measure loading tradeoffs.</li><li>Repair barriers and verify the task through different access routes.</li></ul><p class=\"download-links\"><a href=\"../../downloads/week-04-practice.zip\" download>Practice source ↓</a> · <a href=\"lab/\">Lab sheet</a></p></div><figure class=\"w04-example w04-tail-example\"><div class=\"w04-image-set\"><img src=\"../../images/week-04-examples/summary.svg\" alt=\"A three-step process connects choosing a container, predicting its behavior and verifying the user task.\"></div><figcaption>Carry the reasoning into the existing lab.<br><span>Original course diagram</span></figcaption></figure></div>",
    "source": "<a href=\"https://developer.apple.com/documentation/swiftui/picking-container-views-for-your-content\">Picking container views for your content</a> · <a href=\"https://developer.apple.com/documentation/accessibility/performing-accessibility-testing-for-your-app\">Accessibility testing</a>"
  },
  {
    "id": "w04-exit",
    "title": "Exit ticket",
    "time": 5,
    "chapter": "W04 · Individual evidence",
    "kind": "w04-talk w04-with-example",
    "body": "<div class=\"w04-layout\"><div><ul><li>Would LazyVStack remove the need for ScrollView?</li><li>Would swapping padding and background preserve the painted region?</li><li>Can a screenshot prove VoiceOver can activate Save?</li></ul><p class=\"small\">Answer yes/no and give one reason or observable check for each.</p></div><figure class=\"w04-example w04-tail-example\"><div class=\"w04-image-set\"><img src=\"../../images/week-04-examples/exit.svg\" alt=\"Three question panels ask about scrolling, modifier order and evidence for VoiceOver activation without revealing answers.\"></div><figcaption>Give a reason or a test; the diagram does not reveal the answers.<br><span>Original course diagram</span></figcaption></figure></div>",
    "source": "<a href=\"https://developer.apple.com/documentation/swiftui/creating-performant-scrollable-stacks\">Creating performant scrollable stacks</a> · <a href=\"https://developer.apple.com/documentation/swiftui/adding-a-background-to-your-view\">Adding a background to your view</a> · <a href=\"https://developer.apple.com/documentation/accessibility/performing-accessibility-testing-for-your-app\">Accessibility testing</a>"
  }
];
