import SwiftUI

struct W7Friend: Identifiable {
    let id: Int
    let name: String
    let message: String
}

enum W7Route: Hashable {
    case chat(Int)
    case background(Int)
}

enum W7Tint: String, CaseIterable {
    case cream = "Cream"
    case mint = "Mint"
    case peach = "Peach"

    var fill: Color {
        switch self {
        case .cream: return Color(red: 1, green: 251/255, blue: 243/255)
        case .mint: return Color(red: 217/255, green: 242/255, blue: 232/255)
        case .peach: return Color(red: 1, green: 237/255, blue: 205/255)
        }
    }
}

struct Week7Chats: View {
    private let friends = [
        W7Friend(id: 1, name: "Mali", message: "Lunch today?"),
        W7Friend(id: 2, name: "Ben", message: "Are you free?"),
        W7Friend(id: 3, name: "Nok", message: "See you soon!")
    ]
    @State private var path: [W7Route] = []
    @State private var sent: [Int: String] = [:]
    // B1
    // Add storage here.
    // C1
    @State private var color: W7Tint = .cream

    var body: some View {
        NavigationStack(path: $path) {
            List(friends) { friend in
                // A
                row(friend)
            }
            .navigationTitle("Chats")
            .navigationDestination(for: W7Route.self) { route in
                destination(route)
            }
        }
    }

    // W4 · Adapt the row label here. Keep navigation in the parent.
    private func row(_ friend: W7Friend) -> some View {
        HStack {
            Text(String(friend.name.prefix(1)))
                .font(.headline)
                .frame(width: 44, height: 44)
                .background(.purple.opacity(0.15), in: Circle())
                .accessibilityHidden(true)
            VStack(alignment: .leading) {
                Text(friend.name).bold()
                Text(sent[friend.id] ?? friend.message)
                    .foregroundStyle(.secondary)
            }
        }
    }

    @ViewBuilder
    private func destination(_ route: W7Route) -> some View {
        switch route {
        case .chat(let id):
            if let person = friends.first(where: { $0.id == id }) {
                W7ChatPage(
                    friend: person,
                    // B2
                    // Pass a binding here.
                    // C2
                    tint: color,
                    lastSent: sent[id],
                    send: { sent[id] = $0 },
                    openAlert: { openAlert($0) }
                )
            } else {
                Text("Chat unavailable")
            }
        case .background(let id):
            // C3
            W7Background(tint: $color)
        }
    }

    private func openAlert(_ id: Int) {
        // D
        path.append(.chat(id))
    }
}

struct W7ChatPage: View {
    let friend: W7Friend
    // B3
    @State var draft = ""
    let tint: W7Tint
    let lastSent: String?
    let send: (String) -> Void
    let openAlert: (Int) -> Void

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 18) {
                Text("Background · \(tint.rawValue)")
                NavigationLink("Background", value: W7Route.background(friend.id))
                if friend.id == 2 {
                    Button("Mali · Lunch today? (demo)") { openAlert(1) }
                } else {
                    Button("Ben · Are you free? (demo)") { openAlert(2) }
                }
                Text(friend.message)
                if let lastSent {
                    Text("You · \(lastSent)")
                }
                TextField("Message", text: $draft, axis: .vertical)
                    .textFieldStyle(.roundedBorder)
                    .accessibilityLabel("Message to \(friend.name)")
                Button("Send") {
                    send(draft)
                    draft = ""
                }
                .buttonStyle(.borderedProminent)
                .disabled(draft.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty)
            }
            .padding()
            .frame(maxWidth: .infinity, alignment: .leading)
        }
        .background(tint.fill)
        .navigationTitle(friend.name)
        .preferredColorScheme(.light)
    }
}

struct W7Background: View {
    @Binding var tint: W7Tint
    @State private var preview: W7Tint = .cream
    @Environment(\.dismiss) private var dismiss

    var body: some View {
        Form {
            Picker("Color", selection: $preview) {
                ForEach(W7Tint.allCases, id: \.self) { color in
                    Text(color.rawValue).tag(color)
                }
            }
            Text("Preview · \(preview.rawValue)")
                .foregroundStyle(.black)
                .listRowBackground(preview.fill)
            Button("Save") {
                tint = preview
                dismiss()
            }
            Button("Cancel") { dismiss() }
        }
        .navigationTitle("Background")
        .onAppear { preview = tint }
    }
}
