import SwiftUI

struct Chat: Identifiable {
    let id: Int
    let name: String
}

// Each value describes one screen above Chats.
enum Route: Hashable {
    case chat(Int)
    case background(Int)
}

enum ChatColor: String, CaseIterable {
    case cream = "Cream"
    case mint = "Mint"

    var color: Color {
        switch self {
        case .cream: return Color(red: 1, green: 251/255, blue: 243/255)
        case .mint: return Color(red: 217/255, green: 242/255, blue: 232/255)
        }
    }
}

struct ContentView: View {
    private let chats = [Chat(id: 1, name: "Mali"), Chat(id: 2, name: "Ben")]
    @State private var path: [Route] = []
    @State private var drafts: [Int: String] = [:]
    @State private var messages: [Int: [String]] = [:]
    @State private var color: ChatColor = .cream
    @State private var colors: [Int: ChatColor] = [:]
    @State private var perPerson = false
    @State private var addOnTop = false
    @State private var unavailable = false

    var body: some View {
        NavigationStack(path: $path) {
            List {
                Section("Conversations") {
                    ForEach(chats) { chat in
                        NavigationLink(chat.name, value: Route.chat(chat.id))
                    }
                }
                Section("Background") {
                    Toggle("Separate color for each person", isOn: $perPerson)
                    ForEach(chats) { chat in
                        Text("\(chat.name) · \(chatColor(chat.id).rawValue)")
                    }
                }
                Section("Simulated alerts") {
                    Toggle("Add Ben on top", isOn: $addOnTop)
                    Text(addOnTop ? "Back reveals the previous page." :
                            "Replace the path so Back returns to Chats.")
                    Button("Try an old alert for a removed chat") {
                        openAlert(99)
                    }
                }
            }
            .navigationTitle("Chats")
            .navigationDestination(for: Route.self) { route in
                switch route {
                case .chat(let id):
                    chatPage(id)
                case .background(let id):
                    backgroundPage(id)
                }
            }
        }
        .alert("Chat unavailable", isPresented: $unavailable) {
            Button("OK") {}
        }
    }

    // Simulate a tap, without push services, permissions or an account.
    private func openAlert(_ id: Int) {
        guard chats.contains(where: { $0.id == id }) else {
            path = []
            unavailable = true
            return
        }
        if addOnTop {
            path.append(.chat(id))
        } else {
            path = [.chat(id)]
        }
    }

    @ViewBuilder
    private func chatPage(_ id: Int) -> some View {
        if let chat = chats.first(where: { $0.id == id }) {
            ChatPage(
                id: id,
                name: chat.name,
                background: chatColor(id),
                draft: Binding(
                    get: { drafts[id] ?? "" },
                    set: { drafts[id] = $0 }
                ),
                messages: messages[id] ?? [],
                send: { text in
                    messages[id, default: []].append(text)
                    drafts[id] = ""
                },
                openBen: { openAlert(2) }
            )
        } else {
            Text("Chat unavailable. Go back to Chats.")
        }
    }

    private func chatColor(_ id: Int) -> ChatColor {
        perPerson ? (colors[id] ?? .cream) : color
    }

    @ViewBuilder
    private func backgroundPage(_ id: Int) -> some View {
        if let chat = chats.first(where: { $0.id == id }) {
            if perPerson {
                BackgroundPage(
                    background: Binding(
                        get: { colors[id] ?? .cream },
                        set: { colors[id] = $0 }
                    ),
                    scope: chat.name,
                    openBen: { openAlert(2) }
                )
            } else {
                BackgroundPage(
                    background: $color,
                    scope: "All chats",
                    openBen: { openAlert(2) }
                )
            }
        } else {
            Text("Chat unavailable. Go back to Chats.")
        }
    }
}

struct ChatPage: View {
    let id: Int
    let name: String
    let background: ChatColor
    @Binding var draft: String
    let messages: [String]
    let send: (String) -> Void
    let openBen: () -> Void

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 18) {
                NavigationLink("Background", value: Route.background(id))
                Text("Chat color: \(background.rawValue)")
                if name != "Ben" {
                    Button("Open Ben’s alert (simulation)", action: openBen)
                }
                TextField("Message", text: $draft, axis: .vertical)
                    .textFieldStyle(.roundedBorder)
                    .accessibilityLabel("Message to \(name)")
                Button("Send") { send(draft) }
                    .buttonStyle(.borderedProminent)
                    .disabled(draft.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty)
                Text("Sent in this demo").font(.headline)
                ForEach(messages.indices, id: \.self) { index in
                    Text(messages[index])
                }
            }
            .padding()
            .frame(maxWidth: .infinity, alignment: .leading)
        }
        .background(background.color)
        .navigationTitle(name)
        .preferredColorScheme(.light)
    }
}

struct BackgroundPage: View {
    @Binding var background: ChatColor
    let scope: String
    let openBen: () -> Void
    @State private var preview: ChatColor = .cream
    @State private var showPreview = false

    var body: some View {
        Form {
            Text("\(scope) · \(background.rawValue)")
            Button("Preview") {
                preview = background
                showPreview = true
            }
            Button("Open Ben’s alert (simulation)", action: openBen)
        }
        .navigationTitle("Background")
        .sheet(isPresented: $showPreview) {
            Form {
                Picker("Chat color", selection: $preview) {
                    ForEach(ChatColor.allCases, id: \.self) { color in
                        Text(color.rawValue).tag(color)
                    }
                }
                .pickerStyle(.segmented)
                Text("Preview: \(preview.rawValue)")
                    .foregroundStyle(.black)
                    .listRowBackground(preview.color)
                Button("Save") {
                    background = preview
                    showPreview = false
                }
                Button("Cancel") { showPreview = false }
            }
        }
    }
}
