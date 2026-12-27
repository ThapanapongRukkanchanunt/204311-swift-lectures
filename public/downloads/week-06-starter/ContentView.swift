import SwiftUI
import Foundation

struct Chat: Identifiable {
    let id: Int
    let name: String
    let message: String
}

struct ContentView: View {
    var body: some View {
        ChatInbox()
    }
}

struct ChatInbox: View {
    private let chats = [
        Chat(id: 1, name: "Mali", message: "Lunch today?"),
        Chat(id: 2, name: "Ben", message: "Are you free?"),
        Chat(id: 3, name: "Nok", message: "See you soon!")
    ]

    var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            Text("Messages")
                .font(.title.bold())
                .padding(.horizontal)
            List(chats) { chat in
                ConversationRow(chat: chat)
            }
            .listStyle(.plain)
        }
    }
}

struct ConversationRow: View {
    let chat: Chat

    var body: some View {
        HStack(spacing: 12) {
            Image(systemName: "person.crop.circle.fill")
                .font(.largeTitle)
                .foregroundStyle(.purple)
                .accessibilityHidden(true)
            VStack(alignment: .leading) {
                Text(chat.name).font(.headline)
                Text(chat.message).foregroundStyle(.secondary)
            }
        }
        .accessibilityElement(children: .combine)
    }
}
