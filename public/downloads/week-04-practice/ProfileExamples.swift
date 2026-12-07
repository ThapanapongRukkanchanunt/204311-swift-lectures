import SwiftUI

// A system symbol keeps this example runnable without a bundled portrait.
// To match the lecture's photo composition with your own permitted image,
// add an asset named ProfilePicture and use Image("ProfilePicture") below.
private var profileImage: Image {
    Image(systemName: "person.crop.square.fill")
}

struct ProfileDetail: View {
    var body: some View {
        HStack {
            VStack(alignment: .leading) {
                Text("Rachael Chiseck").font(.headline)
                Text("Chief Executive Officer").font(.subheadline)
            }
            Spacer()
        }
        .padding()
        .foregroundStyle(.primary)
        .background(Color.primary.colorInvert().opacity(0.75))
    }
}

struct ProfileView: View {
    var body: some View {
        ZStack(alignment: .bottom) {
            profileImage
                .resizable()
                .aspectRatio(contentMode: .fit)
                .accessibilityHidden(true)
            ProfileDetail()
        }
    }
}

struct ProfileViewWithOverlay: View {
    var body: some View {
        profileImage
            .resizable()
            .aspectRatio(contentMode: .fit)
            .accessibilityHidden(true)
            .overlay(alignment: .bottom) {
                ProfileDetail()
            }
    }
}

struct ProfileExamplesView: View {
    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 24) {
                Text("Nested stacks").font(.title2)
                ProfileView()
                Text("Overlay").font(.title2)
                ProfileViewWithOverlay()
                Text("Compare width, text size, and the strip's placement.")
            }
            .frame(maxWidth: 360)
            .padding()
        }
    }
}
