import SwiftUI
import PhotosUI
import UIKit

// Shared class utilities. No uploads, photo-library writes or persistent storage.
extension Color {
    static let feedPurple = Color(red: 109/255, green: 59/255, blue: 193/255)
}

enum Sample {
    static func icon(_ name: String) -> UIImage {
        let config = UIImage.SymbolConfiguration(pointSize: 128)
        return UIImage(systemName: name, withConfiguration: config)?
            .withTintColor(.systemTeal, renderingMode: .alwaysOriginal) ?? UIImage()
    }
    static var person: UIImage { icon("person.circle.fill") }
    static var hill: UIImage { icon("mountain.2.fill") }
    static var leaf: UIImage { icon("leaf.circle.fill") }
}

struct ColorFillLabel: View {
    @Environment(\.accessibilityReduceMotion) private var reduce
    @State private var filled = false

    var body: some View {
        Text("Post")
            .font(.headline).foregroundStyle(.white)
            .padding(.horizontal, 16).padding(.vertical, 6)
            .background {
                Capsule().fill(Color(red: 68/255, green: 37/255, blue: 116/255))
                    .overlay {
                        Rectangle().fill(Color.feedPurple)
                            .scaleEffect(x: filled || reduce ? 1 : 0, y: 1, anchor: .leading)
                    }.clipShape(Capsule())
            }
            .frame(minHeight: 44)
            .onAppear {
                withAnimation(reduce ? nil : .easeOut(duration: 0.45)) { filled = true }
            }
    }
}

struct StoryRing: View {
    @Environment(\.accessibilityReduceMotion) private var reduce
    @State private var drawn = false

    var body: some View {
        Circle()
            .trim(from: 0, to: drawn || reduce ? 1 : 0)
            .stroke(AngularGradient(colors: [.feedPurple, .orange, .pink, .feedPurple],
                                    center: .center), lineWidth: 4)
            .rotationEffect(.degrees(-90)).padding(-3)
            .accessibilityHidden(true)
            .allowsHitTesting(false)
            .onAppear {
                withAnimation(reduce ? nil : .easeOut(duration: 0.6)) { drawn = true }
            }
    }
}

struct PhotoPages: View {
    let photos: [UIImage]
    @State private var page = 0

    var body: some View {
        if !photos.isEmpty {
            VStack {
                TabView(selection: $page) {
                    ForEach(photos.indices, id: \.self) { i in
                        Image(uiImage: photos[i])
                            .resizable().scaledToFit()
                            .accessibilityLabel("Photo \(i + 1) of \(photos.count)")
                            .tag(i)
                    }
                }
                .tabViewStyle(.page(indexDisplayMode: .never))
                .frame(height: 240)
                if photos.count > 1 {
                    HStack {
                        Button("Previous") { page -= 1 }.disabled(page == 0)
                        Text("\(page + 1) / \(photos.count)")
                        Button("Next") { page += 1 }.disabled(page >= photos.count - 1)
                    }.buttonStyle(.borderless)
                }
            }
        }
    }
}

// Invalidate an old selection immediately. Only publish a complete, decoded batch.
struct GallerySelection: View {
    @Binding var photos: [UIImage]
    @State private var items: [PhotosPickerItem] = []
    @State private var message = ""
    @State private var revision = UUID()

    private var selection: Binding<[PhotosPickerItem]> {
        Binding(get: { items }, set: { newItems in
            photos = []
            items = newItems
            revision = UUID()
            message = items.isEmpty ? "" : "Loading photos…"
        })
    }

    var body: some View {
        PhotosPicker(selection: selection, maxSelectionCount: 4,
                     selectionBehavior: .ordered, matching: .images) {
            Label("Choose photos (1–4)", systemImage: "photo.on.rectangle")
        }
        .task(id: revision) {
            let token = revision
            let batch = items
            guard !batch.isEmpty else { return }
            var loaded: [UIImage] = []
            do {
                for item in batch {
                    guard let data = try await item.loadTransferable(type: Data.self),
                          let photo = UIImage(data: data) else {
                        throw CocoaError(.fileReadCorruptFile)
                    }
                    try Task.checkCancellation()
                    loaded.append(photo.labSize)
                }
                guard !Task.isCancelled, token == revision else { return }
                photos = loaded
                message = ""
            } catch {
                guard !Task.isCancelled, token == revision else { return }
                photos = []
                message = "Could not load photos. Clear and choose local images again."
            }
        }
        if !message.isEmpty { Text(message) }
        if !items.isEmpty {
            Button("Clear selection") { selection.wrappedValue = [] }
        }
        PhotoPages(photos: photos).id(revision)
    }
}

private extension UIImage {
    var labSize: UIImage {
        preparingThumbnail(of: CGSize(width: 1024, height: 1024)) ?? self
    }
}
