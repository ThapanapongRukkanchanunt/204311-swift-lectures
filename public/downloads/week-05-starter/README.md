# Week 05 · Make both plus buttons work

Use the Thai sheet for the numbered tasks. You need iOS or iPadOS 16 or later and two nonsensitive photos in Photos on the test device.

## Choose one starting point

- Week 04 project. Work on a duplicate. Add HomeFeed.swift and MediaSupport.swift to the app target. Replace just the Home tab content with HomeFeed(). Keep the existing ContentView.swift, other tabs and @main file. HomeFeed already provides a NavigationStack.
- Fresh project. Create a SwiftUI iOS App in Xcode or an App in Swift Playgrounds. Replace ContentView.swift with the supplied copy and add HomeFeed.swift and MediaSupport.swift. Keep the generated @main file.

Already built reusable posts and stories? Keep one definition of each type. Compare the fields with example A and adapt the two ForEach rows to your views. Keep MyStory for the ring exercise. Start with task 3.

## First run

Choose an iPhone Simulator in Xcode and press Command-R, or tap Run in Swift Playgrounds on iPad. Make sure Photos on that destination has two non-sensitive images. No camera setup is needed.

Look for “A morning walk” and “Under the trees”. Neither plus button works yet. In HomeFeed.swift replace the content between each pair of BEGIN and END comments as directed in the sheet.

Save captures 1–3 before running again. Posts stay in memory. For captures 4 and 5 compare the same profile image before and after tapping the Your story plus. Only the ring changes.

[SwiftUI State](https://developer.apple.com/documentation/swiftui/state) · [PhotosPicker](https://developer.apple.com/documentation/photosui/photospicker)
