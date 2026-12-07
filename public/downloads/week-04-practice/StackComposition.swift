import SwiftUI

struct StackComposition: View {
  let purple = Color(red: 0.267, green: 0.145, blue: 0.455)
  let peach = Color(red: 1, green: 0.741, blue: 0.412)
  let mint = Color(red: 0.851, green: 0.949, blue: 0.910)

  func block(_ color: Color, _ width: CGFloat,
             _ height: CGFloat) -> some View {
    Rectangle().fill(color).frame(width: width, height: height)
  }

  var body: some View {
    VStack(spacing: 12) {
      HStack(spacing: 12) {
        block(purple, 80, 80)
        VStack(spacing: 8) {
          block(peach, 148, 36)
          block(mint, 148, 36)
        }
      }
      ZStack(alignment: .bottomTrailing) {
        block(purple, 240, 120)
        HStack(spacing: 8) {
          block(peach, 72, 40)
          block(mint, 40, 40)
        }.padding(12)
      }
    }
  }
}
