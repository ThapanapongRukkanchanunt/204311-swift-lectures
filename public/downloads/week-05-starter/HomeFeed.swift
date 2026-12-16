import SwiftUI
import PhotosUI
import UIKit

// MARK: Models
// BEGIN A
// TODO A
struct Post: Identifiable {
    let id = UUID()
    let author: String
    let caption: String
    let photos: [UIImage]
}

struct Story: Identifiable {
    let id = UUID()
    let author: String
    let photo: UIImage
}
// END A

struct PostCard: View {
    let post: Post

    var body: some View {
        VStack(alignment: .leading, spacing: 10) {
            // BEGIN B
            // TODO B
            Text(post.caption)
            // END B
            Divider()
        }
    }

    @ViewBuilder private var counts: some View {
        // BEGIN C
        // TODO C
        EmptyView()
        // END C
    }

    private func metric(_ icon: String, _ label: String, _ value: Int) -> some View {
        HStack(spacing: 3) {
            Image(systemName: icon)
            Text("\(value)")
        }
        .fixedSize()
        .accessibilityElement(children: .ignore)
        .accessibilityLabel("\(label), \(value)")
    }
}

struct StoryBadge: View {
    let story: Story

    var body: some View {
        // BEGIN D
        // TODO D
        Text(story.author)
        // END D
    }
}

struct HomeFeed: View {
    @State private var posts = [
        Post(author: "maple.sketch", caption: "A morning walk", photos: [Sample.hill]),
        Post(author: "paper.fern", caption: "Under the trees", photos: [Sample.leaf])
    ]
    private let friends = [
        Story(author: "paper.fern", photo: Sample.leaf),
        Story(author: "cloud.notes", photo: Sample.hill)
    ]
    @State private var mine: Story?
    @State private var showCamera = false

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(spacing: 18) {
                    ScrollView(.horizontal, showsIndicators: false) {
                        HStack(alignment: .top, spacing: 18) {
                            Button {
                                // BEGIN J
                                // TODO J
                                // END J
                            } label: {
                                MyStory(story: mine)
                            }
                            .buttonStyle(.plain)
                            .accessibilityLabel(mine == nil
                                ? "Add to your story" : "New story added. Take another photo")
                            ForEach(friends) { story in
                                StoryBadge(story: story)
                            }
                        }.padding(6)
                    }
                    ForEach(posts) { post in
                        PostCard(post: post)
                    }
                }.padding(.horizontal)
            }
            .id(posts.first?.id) // Return to the newest item after publishing.
            .navigationTitle("Home")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .navigationBarLeading) {
                    // BEGIN E
                    // TODO E
                    Button("＋") {}.disabled(true)
                    // END E
                }
            }
            // BEGIN K
            // TODO K
            // END K
        }
    }
}

struct NewPost: View {
    @Binding var posts: [Post]
    @Environment(\.dismiss) private var dismiss
    @State private var caption = ""
    @State private var photos: [UIImage] = []
    @State private var publishing = false

    private var clean: String {
        caption.trimmingCharacters(in: .whitespacesAndNewlines)
    }

    private var ready: Bool {
        // BEGIN G
        // TODO G
        false
        // END G
    }

    var body: some View {
        Form {
            Section("Caption") {
                // BEGIN F
                // TODO F
                Text("Caption goes here")
                // END F
            }
            Section("Gallery") {
                // BEGIN M
                // TODO M
                Text("Gallery goes here")
                // END M
            }
            Text(ready ? "Ready to post" : "Enter a caption and choose at least one photo.")
        }
        .scrollDismissesKeyboard(.immediately)
        .navigationTitle("New Post")
        .navigationBarTitleDisplayMode(.inline)
        .toolbar {
            ToolbarItem(placement: .navigationBarTrailing) {
                // BEGIN H
                // TODO H
                EmptyView()
                // END H
            }
        }
    }

    private func publish() {
        // BEGIN I
        // TODO I
        // END I
    }
}

private struct MyStory: View {
    let story: Story?

    var body: some View {
        VStack {
            ZStack(alignment: .bottomTrailing) {
                Image(uiImage: story?.photo ?? Sample.person)
                    .resizable().scaledToFill()
                    .frame(width: 62, height: 62)
                    .clipShape(Circle())
                    .overlay {
                        // BEGIN L
                        // TODO L
                        EmptyView()
                        // END L
                    }
                Image(systemName: "plus.circle.fill")
                    .font(.title3)
                    .symbolRenderingMode(.palette)
                    .foregroundStyle(.white, Color.feedPurple)
                    .background(Circle().fill(.white))
            }
            Text(story?.author ?? "Your story").font(.caption)
            if story != nil { Text("New").font(.caption.bold()) }
        }
    }
}
