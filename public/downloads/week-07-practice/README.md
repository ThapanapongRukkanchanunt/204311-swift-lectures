# Week 7 · Instagram-style chat

This classroom app uses fictitious chats. Nothing is sent to another person. Notifications are buttons, and drafts and sent messages last only for this run. No account, permissions, server or Instagram connection is required.

Create a new SwiftUI App in Xcode or a new App playground on iPad. Use iOS or iPadOS 16 or later. Replace only the new ContentView.swift, keep the generated app entry and run. Apple-device compilation and runtime verification are pending.

## Try the same conversation three ways

1. From Chats open Mali, then Background. Tap Preview, choose Mint and cancel. Back should show Mali with Cream. Repeat and swipe the preview down. Then repeat with Save. Both chats should use Mint. Now turn on **Separate color for each person** on Chats. Each version keeps its own settings. Both start with Cream in this version. Open Mali → Background → Preview and save Mint. Return to Chats. Mali should show Mint and Ben should show Cream. Change Ben independently and try Cancel. The link carries the chat number to the picker. A binding connects Save to either one shared color or the color for that number.
2. Type “Lunch?” to Mali without sending and go Back. Open Ben and check for an empty field. Type “Hi” and return to Mali. Send “Lunch?”. Only Mali’s field should clear. Check both histories.
3. On Chats turn on Add Ben on top. Open Mali and tap Open Ben’s alert. Back reveals Mali. Return to Chats and switch the option off. Repeat. Back now returns straight to Chats. Repeat from Background with the preview closed. Check Mali’s unsent text after each run.
4. On Chats try the old alert. It uses missing chat 99 to leave both sample chats available. Check for “Chat unavailable”, dismiss and reopen both conversations.

## Read the code

The first lecture example opens a page directly by name. This version uses a list of screen values so the app can replace the entire path. Chats is always below that list. A chat number identifies a conversation even if names or row positions change. The list keeps drafts by number. A binding connects each typing box to one entry. The preview panel edits a temporary color until Save.

Original CS 311 example. SwiftUI references consulted 2026-12-27 include [NavigationStack](https://developer.apple.com/documentation/swiftui/navigationstack), [State](https://developer.apple.com/documentation/swiftui/state) and [Binding](https://developer.apple.com/documentation/swiftui/binding).

## Slide 18 · Compare the two draft implementations

Use a separate, new SwiftUI App for these small examples. Keep its generated App entry. Paste **one complete block at a time** into the new ContentView.swift. Both blocks assume iOS or iPadOS 16 or later. The browser switch compares these two designs. It does not change source code in Xcode.

### A · Store the draft in ChatPage

Open Mali, type “Lunch?” and use Back. Reopen Mali. The new page starts with an empty string because the previous page owned its text.

```swift
import SwiftUI

struct ContentView: View {
    let names = [1: "Mali", 2: "Ben"]

    var body: some View {
        NavigationStack {
            List(names.keys.sorted(), id: \.self) { id in
                let name = names[id] ?? "Chat"
                NavigationLink(name) {
                    ChatPage()
                        .navigationTitle(name)
                }
            }
            .navigationTitle("Chats")
        }
    }
}

struct ChatPage: View {
    @State private var draft = ""

    var body: some View {
        TextField("Message", text: $draft)
            .textFieldStyle(.roundedBorder)
            .padding()
    }
}
```

### B · Store each draft in the chat list

The list owns a dictionary. A chat number selects one entry. Opening the chat creates a binding to read and update that entry. The typing box uses the same line as before.

```swift
import SwiftUI

struct ContentView: View {
    let names = [1: "Mali", 2: "Ben"]
    @State private var drafts: [Int: String] = [:]

    var body: some View {
        NavigationStack {
            List(names.keys.sorted(), id: \.self) { id in
                let name = names[id] ?? "Chat"
                NavigationLink(name) {
                    ChatPage(draft: Binding(
                        get: { drafts[id] ?? "" },
                        set: { drafts[id] = $0 }
                    ))
                    .navigationTitle(name)
                }
            }
            .navigationTitle("Chats")
        }
    }
}

struct ChatPage: View {
    @Binding var draft: String

    var body: some View {
        TextField("Message", text: $draft)
            .textFieldStyle(.roundedBorder)
            .padding()
    }
}
```

Repeat the Mali test, then open Ben. Mali should recover “Lunch?” and Ben should start empty. Back leaves the list alive. Closing and relaunching this sample can clear all drafts. Neither version writes messages to disk.


## Slide 27 · Return to Start after registration

In a separate new App copy RegistrationDemo.swift into the project. Keep the App entry and change its root from ContentView() to RegistrationDemo(). Run. Use a fictional name. On Review, Back should return to Color. Return to Review and choose Edit name. Enable Include an Avatar page on Name, choose Moon, and continue to Review. Edit name again. Removing two pages would now stop at Avatar. Instead, path.lastIndex(of: .name) locates the most recent Name. Array(path[...i]) keeps the path through that entry. If no Name exists, the path stays unchanged. Change the prefilled name and tap Next. The previous avatar and color should still be selected. No profile is saved until Register. Change the color and review again. Choose Pop one page and tap Register. Check the saved profile on Color. Open Review again, switch to Pop all pages and tap Register. Start should show the same name and color without a Back button. Try again from Review restores the form for another comparison. The sample saves only in memory. No account is created.
