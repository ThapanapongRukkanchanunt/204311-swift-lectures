import SwiftUI

// Use RegistrationDemo() as the root of a separate practice app.
struct RegistrationDemo: View {
    enum Step: Hashable { case name, avatar, color, review }
    @State private var path: [Step] = []
    @State private var popAll = false
    @State private var includeAvatar = false
    @State private var avatar = "Star"
    @State private var registeredAvatar: String?
    @State private var name = ""
    @State private var color = "Cream"
    @State private var registeredName = ""
    @State private var registeredColor = ""

    private var savedProfile: String {
        ["Registered", registeredName, registeredAvatar, registeredColor]
            .compactMap { $0 }.joined(separator: " · ")
    }

    var body: some View {
        NavigationStack(path: $path) {
            Form {
                if registeredName.isEmpty {
                    NavigationLink("Start registration", value: Step.name)
                } else {
                    Text(savedProfile)
                    Button("Try again from Review") {
                        path = includeAvatar ? [.name, .avatar, .color, .review] : [.name, .color, .review]
                    }
                    Button("Reset") {
                        popAll = false
                        includeAvatar = false
                        registeredAvatar = nil
                        avatar = "Star"
                        registeredName = ""
                        registeredColor = ""
                        name = ""
                        color = "Cream"
                    }
                }
            }
            .navigationTitle("Start")
            .navigationDestination(for: Step.self) { step in
                switch step {
                case .name:
                    Form {
                        TextField("Fictional display name", text: $name)
                        Toggle("Include an Avatar page", isOn: $includeAvatar)
                        NavigationLink("Next", value: includeAvatar ? Step.avatar : Step.color)
                            .disabled(name.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty)
                    }.navigationTitle("Name")
                case .avatar:
                    Form {
                        Picker("Avatar", selection: $avatar) {
                            Text("Star").tag("Star")
                            Text("Moon").tag("Moon")
                        }
                        NavigationLink("Next", value: Step.color)
                    }.navigationTitle("Avatar")
                case .color:
                    Form {
                        Picker("Chat color", selection: $color) {
                            Text("Cream").tag("Cream")
                            Text("Mint").tag("Mint")
                        }.pickerStyle(.segmented)
                        if !registeredName.isEmpty {
                            Text(savedProfile)
                        }
                        NavigationLink("Review", value: Step.review)
                    }.navigationTitle("Color")
                case .review:
                    Form {
                        Text(name)
                        if includeAvatar { Text(avatar) }
                        Text(color)
                        // Keep the most recent Name and all earlier entries.
                        Button("Edit name") {
                            if let i = path.lastIndex(of: .name) {
                                path = Array(path[...i])
                            }
                        }
                        Picker("After Register", selection: $popAll) {
                            Text("Pop one page").tag(false)
                            Text("Pop all pages").tag(true)
                        }
                        .pickerStyle(.segmented)
                        Text(popAll ? "path.removeAll()" : "path.removeLast()")
                            .font(.body.monospaced())
                        Button("Register") {
                            registeredName = name
                            registeredAvatar = includeAvatar ? avatar : nil
                            registeredColor = color
                            if popAll {
                                path.removeAll()
                            } else {
                                path.removeLast()
                            }
                        }
                    }.navigationTitle("Review")
                }
            }
        }
    }
}
