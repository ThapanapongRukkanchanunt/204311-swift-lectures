import SwiftUI
import PhotosUI
import AVFoundation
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

struct StoryCamera: View {
    let onPhoto: (UIImage) -> Void
    @Environment(\.dismiss) private var dismiss
    @State private var ready = false
    @State private var problem: String?
    @State private var finished = false

    var body: some View {
        Group {
            if ready {
                CameraPicker { result in
                    guard !finished else { return }
                    finished = true
                    if let photo = result { onPhoto(photo.labSize) }
                    dismiss()
                }.ignoresSafeArea()
            } else {
                VStack(spacing: 24) {
                    Text("Your story").font(.title)
                    if let problem = problem {
                        Text(problem)
                        Button("Use a sample instead of the camera") {
                            onPhoto(Sample.leaf)
                            dismiss()
                        }
                    } else {
                        ProgressView("Checking camera access…")
                    }
                    Button("Cancel", role: .cancel) { dismiss() }
                }.padding()
            }
        }
        .task { await checkAccess() }
    }

    @MainActor private func checkAccess() async {
        guard UIImagePickerController.isSourceTypeAvailable(.camera) else {
            problem = "This device has no available camera."
            return
        }
        let key = "NSCameraUsageDescription"
        guard let purpose = Bundle.main.object(forInfoDictionaryKey: key) as? String,
              !purpose.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty else {
            problem = "Add a camera purpose in the project settings and run again."
            return
        }
        var allowed = AVCaptureDevice.authorizationStatus(for: .video) == .authorized
        if AVCaptureDevice.authorizationStatus(for: .video) == .notDetermined {
            allowed = await AVCaptureDevice.requestAccess(for: .video)
        }
        guard !Task.isCancelled else { return }
        if allowed {
            ready = true
        } else {
            problem = "Camera access is off or restricted. You can cancel or use a sample."
        }
    }
}

private struct CameraPicker: UIViewControllerRepresentable {
    let finish: (UIImage?) -> Void

    func makeCoordinator() -> Coordinator { Coordinator(finish) }

    func makeUIViewController(context: Context) -> UIImagePickerController {
        let picker = UIImagePickerController()
        picker.sourceType = .camera
        picker.cameraCaptureMode = .photo
        picker.delegate = context.coordinator
        return picker
    }

    func updateUIViewController(_ picker: UIImagePickerController, context: Context) {}

    @MainActor final class Coordinator: NSObject, UIImagePickerControllerDelegate,
        UINavigationControllerDelegate {
        private let finish: (UIImage?) -> Void
        init(_ finish: @escaping (UIImage?) -> Void) { self.finish = finish }

        func imagePickerControllerDidCancel(_ picker: UIImagePickerController) {
            finish(nil)
        }

        func imagePickerController(_ picker: UIImagePickerController,
            didFinishPickingMediaWithInfo info: [UIImagePickerController.InfoKey: Any]) {
            finish(info[.originalImage] as? UIImage)
        }
    }
}
