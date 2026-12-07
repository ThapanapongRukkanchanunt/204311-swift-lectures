import SwiftUI

struct RoomTile: View {
  var body: some View {
    RoundedRectangle(cornerRadius: 20)
      .fill(Color(red: 0.267, green: 0.145,
                  blue: 0.455))
      .frame(width: 240, height: 160)
      .overlay(alignment: .bottomLeading) {
        Text("Study room\n12 seats")
          .font(.headline)
          .foregroundStyle(.white)
          .padding(16)
      }
  }
}
