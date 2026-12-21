import SwiftUI

struct Request: Identifiable {
    let id: Int
    var title: String
    let minutes: Int
}

struct ContentView: View {
    @State private var requests = [
        Request(id: 41, title: "Wi-Fi", minutes: 12),
        Request(id: 42, title: "Wi-Fi", minutes: 3),
        Request(id: 43, title: "ID", minutes: 10)
    ]
    @State private var longOnly = false
    @State private var longestFirst = false

    private var rows: [Request] {
        let matches = requests.filter { !longOnly || $0.minutes >= 10 }
        return longestFirst ? matches.sorted { $0.minutes > $1.minutes } : matches
    }

    var body: some View {
        let topics = Set(rows.map { $0.title })
        let total = rows.map { $0.minutes }.reduce(0, +)
        let desk = Dictionary(uniqueKeysWithValues: requests.map { ($0.id, $0.title) })
        List {
            Toggle("At least 10 minutes", isOn: $longOnly)
            Toggle("Longest first", isOn: $longestFirst)
            Text("Visible topics: \(topics.count) • Total wait: \(total) min")
            Text("Ticket 42: \(desk[42] ?? "Closed")")
            if rows.isEmpty {
                Text(requests.isEmpty ? "Queue empty" : "No matches")
            }
            ForEach(rows) { row in
                VStack(alignment: .leading) {
                    Text("#\(row.id) • \(row.title) • \(row.minutes) min")
                    Button("Close ticket \(row.id)") {
                        requests.removeAll { $0.id == row.id }
                    }
                    .buttonStyle(.bordered)
                }
            }
        }
    }
}
