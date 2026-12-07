import SwiftUI

// Original teaching fixture. IDs remain stable when views update.
struct Service: Identifiable {
    let id: Int
    let title: String
    let detail: String
}

struct ServiceGroup: Identifiable {
    let id: Int
    let title: String
    let services: [Service]
}

private let directory: [ServiceGroup] = (0..<4).map { group in
    let names = ["Study", "Wellbeing", "Travel", "Campus support"]
    return ServiceGroup(id: group, title: names[group], services: (0..<150).map { row in
        Service(id: group * 150 + row,
                title: "\(names[group]) service \(row + 1)",
                detail: "Read the contact information before visiting. This is fictional teaching data, not a real service listing.")
    })
}

struct ServiceCard: View {
    let title: String
    let detail: String

    var body: some View {
        VStack(alignment: .leading, spacing: 8) {
            Text(title).font(.headline)
            Text(detail).font(.body)
        }
        .frame(maxWidth: .infinity, alignment: .leading)
    }
}

struct ServiceRow: View {
    let service: Service
    let isSaved: Bool
    let toggleSaved: () -> Void

    var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            ServiceCard(title: service.title, detail: service.detail)
            Button(action: toggleSaved) {
                Label(isSaved ? "Saved — remove" : "Save service",
                      systemImage: isSaved ? "star.fill" : "star")
                    .frame(minHeight: 44)
            }
            .buttonStyle(.bordered)
            .accessibilityLabel(isSaved
                ? "Remove \(service.title) from saved services"
                : "Save \(service.title)")
        }
        .padding()
        .background { Color(.secondarySystemGroupedBackground) }
        .clipShape(RoundedRectangle(cornerRadius: 16))
    }
}

struct ContentView: View {
    @State private var useLazy = false
    @State private var query = ""
    @State private var savedIDs: Set<Int> = []

    private var filteredGroups: [ServiceGroup] {
        directory.map { group in
            ServiceGroup(id: group.id, title: group.title,
                services: group.services.filter {
                    query.isEmpty || $0.title.localizedCaseInsensitiveContains(query)
                })
        }.filter { !$0.services.isEmpty }
    }

    private var sections: some View {
        ForEach(filteredGroups) { group in
            Section {
                ForEach(group.services) { service in
                    ServiceRow(service: service,
                               isSaved: savedIDs.contains(service.id)) {
                        if savedIDs.contains(service.id) {
                            savedIDs.remove(service.id)
                        } else {
                            savedIDs.insert(service.id)
                        }
                    }
                }
            } header: {
                Text(group.title)
                    .font(.title2)
                    .accessibilityAddTraits(.isHeader)
                    .frame(maxWidth: .infinity, alignment: .leading)
                    .padding()
                    .background { Color(.systemGroupedBackground) }
            } footer: {
                Text("End of \(group.title) services")
                    .font(.footnote)
                    .padding(.vertical, 8)
            }
        }
    }

    var body: some View {
        ZStack {
            Color(.systemGroupedBackground).ignoresSafeArea()
            ScrollView {
                VStack(alignment: .leading, spacing: 16) {
                    Text("Campus services").font(.largeTitle)
                    TextField("Search services", text: $query)
                        .textFieldStyle(.roundedBorder)
                    Toggle("Use lazy stack", isOn: $useLazy)
                    Text("\(savedIDs.count) saved services")
                    Text("Fictional data · compare the same search and scroll path.")
                        .font(.footnote)
                    if filteredGroups.isEmpty {
                        Text("No matching services. Try another search.")
                    } else if useLazy {
                        LazyVStack(alignment: .leading, spacing: 16,
                                   pinnedViews: [.sectionHeaders]) {
                            sections
                        }
                    } else {
                        VStack(alignment: .leading, spacing: 16) {
                            sections
                        }
                    }
                }
                .padding()
            }
        }
    }
}
