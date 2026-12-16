// W05-Lecture · Frameworks / user input · 2 lecture hours · CLO 2 and 5
// View composition and local State → compare updates, configure fields, trace and test edits.
// Sources linked per slide, checked 2026-12-14. Xcode or Swift Playgrounds, provisional iOS/iPadOS 16+.
// Device verification pending. The time fields allocate 120 minutes.
export const slides = [
  {
    "id": "w05-title",
    "title": "Input, State, Binding and Validation",
    "time": 3,
    "chapter": "W05 · Input, State, Binding and Validation",
    "body": "<p class=\"lead\">From a simple registration form to cross-platform binding, validation, and safe Save/Cancel workflows.</p><p class=\"meta\">W05-Lecture · 120 minutes<br>CLO 2 · CLO 5 (privacy)<br>Prerequisites: View composition and local State</p>",
    "source": "<a href=\"https://developer.apple.com/documentation/swiftui/textfield\">Apple TextField</a> · <a href=\"https://developer.apple.com/documentation/swiftui/binding\">Apple Binding</a>"
  },
  {
    "id": "w05-objectives",
    "title": "Objectives and agenda",
    "time": 3,
    "chapter": "W05 · Input, State, Binding and Validation",
    "body": "<ul><li>Compare continuous binding and action-triggered (pseudo) binding across SwiftUI, Flutter, and React Native.</li><li>Configure SwiftUI TextField and SecureField with prompts, formatting, focus, and submit actions.</li><li>Choose one state owner and share access safely between parent and child views with @Binding.</li><li>Derive validation feedback and separate editable drafts from committed data.</li></ul><p class=\"small\">Registration problem · cross-platform binding · SwiftUI TextField · validation and draft lifecycle</p>",
    "source": "<a href=\"https://developer.apple.com/documentation/swiftui/textfield\">Apple TextField</a> · <a href=\"https://developer.apple.com/documentation/swiftui/binding\">Apple Binding</a>"
  },
  {
    "id": "w05-form-problem",
    "title": "Where does typed input go?",
    "time": 4,
    "chapter": "Motivation · A registration form",
    "body": "<ul><li>A student enters a username, email and password.</li><li>SwiftUI can rebuild the view while the student types. Where do the edits live?</li><li>A binding connects each control to its state.</li><li>Register needs all three values for validation.</li></ul><p class=\"prompt\"><span>Discuss / predict</span>Should those variables update on every keystroke, or only when the user taps Register?</p>",
    "source": "<a href=\"https://developer.apple.com/documentation/swiftui/textfield\">Apple TextField</a> · <a href=\"https://developer.apple.com/documentation/swiftui/binding\">Apple Binding</a>"
  },
  {
    "id": "w05-binding-modes",
    "title": "Two meanings of “binding” a form",
    "time": 4,
    "chapter": "Concept and reasoning",
    "body": "<ul><li>Continuous binding keeps a variable in sync as the user edits text.</li><li>With action-triggered updates (“pseudo-binding”), a field or draft holds edits until Return, focus loss or Save.</li><li>The control and its configuration determine when the target changes.</li></ul><p class=\"prompt\"><span>Discuss / predict</span>Which mode makes a live password-strength meter easier? Which mode avoids half-typed numbers?</p>",
    "source": "<a href=\"https://developer.apple.com/documentation/swiftui/textfield\">Apple TextField</a> · <a href=\"https://developer.apple.com/documentation/swiftui/binding\">Apple Binding</a>"
  },
  {
    "id": "w05-cross-platform",
    "title": "How SwiftUI, Flutter, and React Native bind text",
    "time": 6,
    "chapter": "Cross-platform perspective",
    "body": "<ul><li>SwiftUI updates a String as you type. A formatted number updates on commit.</li><li>React Native can start with defaultValue and read text in onSubmitEditing or onEndEditing.</li><li>Flutter can read TextEditingController.text on Save, use onSubmitted, or call FormState.save() to run TextFormField.onSaved.</li></ul><p class=\"code-label\">Live edits in SwiftUI, React Native and Flutter, in order</p><pre><code>TextField(\"Username\", text: $username)\n&lt;TextInput value={username} onChangeText={setUsername} /&gt;\nTextField(onChanged: (v) =&gt; setState(() =&gt; username = v))</code></pre><p class=\"prompt\"><span>Discuss / predict</span>In React Native, what happens on screen if you pass value={username} without onChangeText?</p>",
    "source": "<a href=\"https://developer.apple.com/documentation/swiftui/textfield\">Apple TextField</a> · <a href=\"https://api.flutter.dev/flutter/material/TextField-class.html\">Flutter TextField</a> · <a href=\"https://reactnative.dev/docs/textinput\">React Native TextInput</a>"
  },
  {
    "id": "w05-swiftui-textfield",
    "title": "SwiftUI TextField: String vs. formatted value",
    "time": 5,
    "chapter": "SwiftUI TextField mechanics",
    "body": "<p class=\"code-label\">Based on Apple TextField documentation</p><pre><code>@State private var username = \"\"\n@State private var year = 2027\n\n// Inside body\nTextField(\"Username\", text: $username)\nTextField(\"Graduation year\",\n          value: $year, format: .number)</code></pre><p class=\"prompt\"><span>Discuss / predict</span>What should happen if the user types a minus sign and presses Return?</p>",
    "source": "<a href=\"https://developer.apple.com/documentation/swiftui/textfield\">Apple TextField</a> · <a href=\"https://developer.apple.com/documentation/swiftui/binding\">Apple Binding</a>"
  },
  {
    "id": "w05-registration-code",
    "title": "Building the registration form in SwiftUI",
    "time": 5,
    "chapter": "SwiftUI TextField mechanics",
    "body": "<p class=\"code-label\">Prompts, SecureField, and input hygiene</p><pre><code>Form {\n    TextField(\"Username\", text: $username, prompt: Text(\"Required\"))\n        .textInputAutocapitalization(.never)\n        .autocorrectionDisabled()\n    TextField(\"Email\", text: $email, prompt: Text(\"name@cmu.ac.th\"))\n        .keyboardType(.emailAddress)\n        .textInputAutocapitalization(.never)\n        .autocorrectionDisabled()\n    SecureField(\"Password\", text: $password, prompt: Text(\"8+ characters\"))\n}\n// Outside Form, add .textFieldStyle(.roundedBorder) to a VStack</code></pre><p class=\"prompt\"><span>Discuss / predict</span>What can autocorrection do to a username or an email address?</p>",
    "source": "<a href=\"https://developer.apple.com/documentation/swiftui/textfield\">Apple TextField</a> · <a href=\"https://developer.apple.com/documentation/swiftui/securefield\">Apple SecureField</a>"
  },
  {
    "id": "w05-focus-submit",
    "title": "Focus and submit actions complete the flow",
    "time": 5,
    "chapter": "SwiftUI TextField mechanics",
    "body": "<p class=\"code-label\">Advancing focus and validating on submit</p><pre><code>enum RegField: Hashable { case username, email, password }\n@FocusState private var focusedField: RegField?\n// Inside body\nTextField(\"Username\", text: $username)\n    .focused($focusedField, equals: .username)\n    .submitLabel(.next).onSubmit { focusedField = .email }\nTextField(\"Email\", text: $email)\n    .focused($focusedField, equals: .email)\n    .submitLabel(.next).onSubmit { focusedField = .password }\nSecureField(\"Password\", text: $password)\n    .focused($focusedField, equals: .password)\n    .submitLabel(.done).onSubmit { submitRegistration() }</code></pre><ul><li>@FocusState tracks keyboard focus. Each .onSubmit runs an action on Return.</li></ul><p class=\"prompt\"><span>Discuss / predict</span>How can @FocusState help the user after submitRegistration() finds an invalid email?</p>",
    "source": "<a href=\"https://developer.apple.com/documentation/swiftui/textfield\">Apple TextField</a> · <a href=\"https://developer.apple.com/documentation/swiftui/focusstate\">Apple FocusState</a>"
  },
  {
    "id": "w05-controls",
    "title": "Controls should fit the input",
    "time": 3,
    "chapter": "Concept and reasoning",
    "body": "<ul><li>Use TextField for text (axis: .vertical for expansion) and SecureField for passwords.</li><li>Picker constrains a known set of choices (e.g., faculty or role) without typos.</li><li>Toggle expresses an independent yes/no choice (e.g., newsletter opt-in).</li><li>DatePicker expresses a valid calendar date or time.</li></ul><p class=\"prompt\"><span>Discuss / predict</span>In our registration form, why use Picker rather than TextField for selecting a student faculty?</p>",
    "source": "<a href=\"https://developer.apple.com/documentation/swiftui/textfield\">Apple TextField</a> · <a href=\"https://developer.apple.com/documentation/swiftui/binding\">Apple Binding</a>"
  },
  {
    "id": "w05-binding",
    "title": "@Binding shares access without copying state",
    "time": 5,
    "chapter": "State ownership",
    "body": "<p class=\"code-label\">Parent @State owns storage · child @Binding reads and writes it</p><pre><code>struct LabeledField: View {\n    let label: String\n    @Binding var text: String   // No second copy stored here\n    var body: some View {\n        TextField(label, text: $text)\n    }\n}\n// RegistrationView owns: @State private var username = \"\"\n// RegistrationView body: LabeledField(label: \"Username\", text: $username)</code></pre><ul><li>$username gives the child read/write access. Compare a React Native value and callback or a shared Flutter TextEditingController.</li></ul><p class=\"prompt\"><span>Discuss / predict</span>Does LabeledField own a second username?</p>",
    "source": "<a href=\"https://developer.apple.com/documentation/swiftui/textfield\">Apple TextField</a> · <a href=\"https://developer.apple.com/documentation/swiftui/binding\">Apple Binding</a>"
  },
  {
    "id": "w05-duplicate",
    "title": "The duplicate-state defect",
    "time": 4,
    "chapter": "State ownership",
    "body": "<ul><li>RegistrationView owns @State username = \"\".</li><li>The child writes “nida” to its own @State localText instead of using @Binding.</li><li>Parent taps “Reset Form” and sets username = \"\".</li><li>Child still displays the old typed characters from localText.</li></ul><p class=\"prompt\"><span>Discuss / predict</span>Why is “single source of truth” violated in all three frameworks when a child copies props into local state?</p>",
    "source": "<a href=\"https://developer.apple.com/documentation/swiftui/textfield\">Apple TextField</a> · <a href=\"https://developer.apple.com/documentation/swiftui/binding\">Apple Binding</a>"
  },
  {
    "id": "w05-derived",
    "title": "Validity is derived data",
    "time": 5,
    "chapter": "Validation and feedback",
    "body": "<p class=\"code-label\">A classroom rule · checking for @ and a dot cannot verify an address</p><pre><code>var cleanUsername: String {\n    username.trimmingCharacters(in: .whitespacesAndNewlines)\n}\nvar isEmailValid: Bool {\n    email.contains(\"@\") &amp;&amp; email.contains(\".\")\n}\nvar canRegister: Bool {\n    !cleanUsername.isEmpty &amp;&amp; isEmailValid\n        &amp;&amp; password.count &gt;= 8\n}</code></pre><p class=\"prompt\"><span>Discuss / predict</span>Why avoid storing @State var canRegister = false and updating it manually?</p>",
    "source": "<a href=\"https://developer.apple.com/documentation/swiftui/textfield\">Apple TextField</a> · <a href=\"https://developer.apple.com/documentation/swiftui/binding\">Apple Binding</a>"
  },
  {
    "id": "w05-feedback",
    "title": "Validation should explain the next action",
    "time": 4,
    "chapter": "Validation and feedback",
    "body": "<ul><li>Give a specific repair in words, even when the field has a red border.</li><li>Show errors when focus leaves the field or the user tries to submit.</li><li>Keep the other fields intact.</li></ul><p class=\"prompt\"><span>Discuss / predict</span>Why update Register immediately but wait to show an email error?</p>",
    "source": "<a href=\"https://developer.apple.com/documentation/swiftui/textfield\">Apple TextField</a> · <a href=\"https://developer.apple.com/documentation/swiftui/binding\">Apple Binding</a>"
  },
  {
    "id": "w05-edge",
    "title": "Boundary cases reveal the rule",
    "time": 4,
    "chapter": "Validation and feedback",
    "body": "<ul><li>Empty string (\"\") vs. spaces and a newline (\"   \\n\")</li><li>Email with trailing space from keyboard paste (\"student@cmu.ac.th \")</li><li>Compare an eight-letter password with eight spaces under the length rule.</li><li>Display name with Thai characters and combining marks (\"กิตติพงศ์\")</li></ul><p class=\"prompt\"><span>Discuss / predict</span>Which fields should be trimmed automatically, and which field (like Password) requires explicit policy care?</p>",
    "source": "<a href=\"https://developer.apple.com/documentation/swiftui/textfield\">Apple TextField</a> · <a href=\"https://developer.apple.com/documentation/swiftui/binding\">Apple Binding</a>"
  },
  {
    "id": "w05-owner",
    "title": "Editing existing data: the form owns a draft",
    "time": 4,
    "chapter": "Draft vs. committed state",
    "body": "<ul><li>Open Edit Profile after registration.</li><li>A field bound to savedEmail changes the saved address with each edit.</li><li>Bind to draftEmail and copy it back only on Save.</li></ul><p class=\"prompt\"><span>Discuss / predict</span>How does Draft + Save combine continuous binding (inside the form) with pseudo-binding (for the app model)?</p>",
    "source": "<a href=\"https://developer.apple.com/documentation/swiftui/textfield\">Apple TextField</a> · <a href=\"https://developer.apple.com/documentation/swiftui/binding\">Apple Binding</a>"
  },
  {
    "id": "w05-save",
    "title": "Save commits an accepted draft",
    "time": 4,
    "chapter": "Draft vs. committed state",
    "body": "<p class=\"code-label\">Swift excerpt · see practice download for context</p><pre><code>func saveProfile() {\n    guard isProfileValid else { return }\n    savedUsername = draftUsername\n        .trimmingCharacters(in: .whitespacesAndNewlines)\n    savedEmail = draftEmail\n        .trimmingCharacters(in: .whitespacesAndNewlines)\n}\n// In body\nButton(\"Save\", action: saveProfile).disabled(!isProfileValid)\n// A field can also call .onSubmit { saveProfile() }</code></pre><p class=\"prompt\"><span>Discuss / predict</span>Why keep guard isProfileValid inside saveProfile() even when the Save button is disabled?</p>",
    "source": "<a href=\"https://developer.apple.com/documentation/swiftui/textfield\">Apple TextField</a> · <a href=\"https://developer.apple.com/documentation/swiftui/binding\">Apple Binding</a>"
  },
  {
    "id": "w05-cancel",
    "title": "Cancel discards draft changes",
    "time": 3,
    "chapter": "Draft vs. committed state",
    "body": "<ul><li>Begin editing by copying committed profile data into draft @State.</li><li>TextFields continuously mutate only the draft.</li><li>Save copies an accepted draft back to committed data.</li><li>Cancel discards the draft, leaving committed data untouched.</li></ul><p class=\"prompt\"><span>Discuss / predict</span>What happens on Cancel if the field edits $savedEmail directly?</p>",
    "source": "<a href=\"https://developer.apple.com/documentation/swiftui/textfield\">Apple TextField</a> · <a href=\"https://developer.apple.com/documentation/swiftui/binding\">Apple Binding</a>"
  },
  {
    "id": "w05-trace",
    "title": "A save and cancel trace",
    "time": 4,
    "chapter": "Draft vs. committed state",
    "body": "<ul><li>Saved username = \"nida\"</li><li>Open editor → Draft username initialized to \"nida\", typed to \"nida_cmu\"</li><li>Tap Cancel</li><li>Reopen editor</li></ul><p class=\"prompt\"><span>Discuss / predict</span>What must Saved and Draft each contain after reopening, and what common mistake makes Draft still show \"nida_cmu\"?</p>",
    "source": "<a href=\"https://developer.apple.com/documentation/swiftui/textfield\">Apple TextField</a> · <a href=\"https://developer.apple.com/documentation/swiftui/binding\">Apple Binding</a>"
  },
  {
    "id": "w05-privacy",
    "title": "A form should ask and expose only what it needs",
    "time": 3,
    "chapter": "Security and privacy",
    "body": "<ul><li>This exercise needs no national ID or phone number. Use fictional data.</li><li>Mask passwords with SecureField, Flutter obscureText or React Native secureTextEntry.</li><li>Never log passwords or tokens, even during debugging.</li></ul><p class=\"prompt\"><span>Discuss / predict</span>What would a print call on every password change expose?</p>",
    "source": "<a href=\"https://developer.apple.com/documentation/swiftui/textfield\">Apple TextField</a> · <a href=\"https://developer.apple.com/documentation/swiftui/securefield\">Apple SecureField</a> · <a href=\"https://api.flutter.dev/flutter/material/TextField-class.html\">Flutter TextField</a> · <a href=\"https://reactnative.dev/docs/textinput\">React Native TextInput</a>"
  },
  {
    "id": "w05-test",
    "title": "A useful validation test states behavior",
    "time": 4,
    "chapter": "Verification",
    "body": "<ul><li>A blank username or a password under eight characters disables Register.</li><li>Given valid registration drafts, submitting commits trimmed username and email.</li><li>Given edits in Edit Profile followed by Cancel, committed profile values remain unchanged.</li></ul><p class=\"prompt\"><span>Discuss / predict</span>Which test fails immediately if a developer accidentally binds TextField directly to committed data?</p>",
    "source": "<a href=\"https://developer.apple.com/documentation/swiftui/textfield\">Apple TextField</a> · <a href=\"https://developer.apple.com/documentation/swiftui/binding\">Apple Binding</a>"
  },
  {
    "id": "w05-case",
    "title": "Case analysis",
    "time": 28,
    "chapter": "W05 · Input, State, Binding and Validation",
    "body": "<p class=\"lead\">One failed rule clears all three registration fields. Later, Cancel in Edit Profile still changes the saved email.</p><ul><li>Compare how continuous binding vs. commit action should work in Registration vs. Edit Profile.</li><li>Specify SwiftUI TextField / SecureField modifiers, @FocusState flow, and actionable error messages.</li><li>Write one behavioral test for invalid submit and one for Cancel.</li></ul><p class=\"prompt\"><span>Discuss / predict</span>If a teammate ports this screen to Flutter or React Native, which architecture bugs remain identical even though the syntax changes?</p>",
    "source": "<a href=\"https://developer.apple.com/documentation/swiftui/textfield\">Apple TextField</a> · <a href=\"https://developer.apple.com/documentation/swiftui/binding\">Apple Binding</a>"
  },
  {
    "id": "w05-summary",
    "title": "Summary and lab connection",
    "time": 5,
    "chapter": "W05 · Input, State, Binding and Validation",
    "body": "<ul><li>SwiftUI updates strings as you edit and formatted numbers on commit. Compare live callbacks with reading a field on submit.</li><li>Use prompts, keyboard settings and @FocusState to guide input. Give child fields a binding to one owner.</li><li>On Home, show Post only when the caption and photos are ready. Back discards the draft and leaves the feed intact.</li></ul><p class=\"download-links\"><a href=\"../../downloads/week-05-practice.zip\" download>Practice source ↓</a> · <a href=\"lab/\">Lab sheet</a></p>",
    "source": "<a href=\"https://developer.apple.com/documentation/swiftui/textfield\">Apple TextField</a> · <a href=\"https://developer.apple.com/documentation/swiftui/binding\">Apple Binding</a>"
  },
  {
    "id": "w05-exit",
    "title": "Exit ticket",
    "time": 5,
    "chapter": "W05 · Input, State, Binding and Validation",
    "body": "<ul><li>Contrast continuous binding and pseudo-binding with one example from SwiftUI (and either Flutter or React Native).</li><li>Explain what $username gives a child view and why local @State in the child causes a defect.</li><li>Give one registration input edge case, its actionable feedback, and why Edit Profile needs a draft variable.</li></ul><p class=\"small\">Individual formative evidence. Use the instructor's collection method.</p>",
    "source": "<a href=\"https://developer.apple.com/documentation/swiftui/textfield\">Apple TextField</a> · <a href=\"https://developer.apple.com/documentation/swiftui/binding\">Apple Binding</a>"
  }
];
