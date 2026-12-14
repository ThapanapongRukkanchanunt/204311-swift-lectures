# Week 05 · Registration and Edit Profile

Create a fresh SwiftUI iOS App in Xcode or an App in Swift Playgrounds on iPad. Replace ContentView.swift only. Keep the generated App entry and run on an iPhone simulator or iPad. Provisional iOS/iPadOS 16+. Course device checks remain pending.

Use fictional data only. This in-memory simulation has no network, account service or persistence. The email and length checks are classroom examples. They cannot verify a real address or establish password strength.

1. Follow Next from Username through Email to Password. Try spaces for the name and a seven-character dummy password. Compare Register with Done on the keyboard. Check focus and retained input.
2. Enter “ nida ”, “nida@example.org ” and eight dummy characters. Register and inspect both saved values.
3. Edit the name to “nida_cmu”. Compare the saved section while typing, after Cancel, after reopening and after Save. Try saving a blank name by pressing Return in Email.
4. Repeat with กิตติพงศ์. Restart to clear the in-memory profile.

Sources checked 2026-12-14 · [TextField](https://developer.apple.com/documentation/swiftui/textfield) · [SecureField](https://developer.apple.com/documentation/swiftui/securefield) · [Binding](https://developer.apple.com/documentation/swiftui/binding) · [FocusState](https://developer.apple.com/documentation/swiftui/focusstate)
