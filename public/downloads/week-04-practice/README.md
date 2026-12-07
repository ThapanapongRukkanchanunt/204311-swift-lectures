# Week 04 practice — Campus services

Original CS 311 example, not a lab solution or a performance benchmark. No packages, network, accounts, media assets or credentials are required. Fixture data is fictional. Saved selections are session-only and reset after app relaunch.

## Clean setup

Use a new project; preserve previous student work. Provisional example target: iOS/iPadOS 16 or later. The exact course Xcode, Swift Playgrounds and device baseline remains unconfirmed. This source uses iOS/iPadOS system colors; it is not a native macOS example.

- **Xcode on Mac:** create a new iOS App using SwiftUI. Keep its generated App entry with WindowGroup { ContentView() }. Replace only ContentView.swift with this file. Select an available iPhone/iPad simulator or connected device, build and run. Record Xcode, Swift, OS and device versions.
- **Swift Playgrounds on iPad:** create a new App, keep its generated app entry, and replace its ContentView with this source. Run the app. Do not add a second @main declaration. Record app/iPadOS versions.

Compilation and device execution are pending; the authoring environment is Windows.

## Behavior checks

1. Start with the toggle off. Four groups contain 150 fictional services each. Scroll to later groups and read each footer.
2. Save Study service 1. The button changes to Saved — remove and the saved count becomes 1. Scroll away and back; the state remains. Switch the stack mode; the selected service remains saved because ContentView owns its ID. Remove it; expect 0.
3. Enable Use lazy stack. Scroll through a group boundary and inspect the pinned header. Do not assume a fixed number of preloaded rows or an identical scroll offset after changing modes.
4. Search for Study service 1, then for an impossible name. Expect matching rows, then a readable empty state. Clear search. Open and close the keyboard and rotate the device; verify the field and rows remain reachable.
5. Use the largest available accessibility text sizes and a narrow window. Verify full titles and details, button reachability, and scrolling. Check light/dark appearance and Increase Contrast.
6. With VoiceOver, find a service, read its details, activate Save and then remove it. Verify context and state. Repeat with Full Keyboard Access and, when available, Switch Control/Voice Control. Record failures or not-tested cases honestly.
7. Mute sound: saved state must still be visible. This example contains no audio, video or animation. It does not implement Siri, specialist media accessibility or an Assistive Access scene.

## Controlled experiments

- In a copy, move ServiceRow's padding below its background. Predict which region changes before running. Change only this order.
- To compare stack loading, use the same fixture, search, device and scroll actions. On Mac use Product → Profile and the SwiftUI/Time Profiler tools available in the installed Xcode; record the actual template/version. Use a physical device for timing evidence. Compare startup and scrolling, and verify layout after any change. The two modes deliberately also demonstrate pinning; disable pinnedViews in a comparison copy when isolating eager versus lazy loading.
- Playgrounds has no equivalent Instruments workflow. Inspect behavior on iPad and interpret a trace supplied by the instructor from a course Mac/device. Do not report informal observation as a measured speedup.

## Sources

Apple's five layout articles and HIG Accessibility, accessed 2026-12-01. See the lecture's near-use links. This is independently written code, not Apple's sample code.


## Talk-document examples (2026-12-07)

Add ProfileExamples.swift to the same fresh app project. Temporarily change the generated app's WindowGroup content from ContentView() to ProfileExamplesView(), then run. On iPad, add the file in the App playground and make the equivalent change to its App entry. Restore ContentView() to return to the directory practice. Do not create a second @main entry.

The two examples compare a nested ZStack and an overlay that uses the image as its primary sizing view. ProfileDetail is fully defined in the file. An SF Symbol is used so there is no missing image dependency. It intentionally differs from Apple's documented portrait shown in the lecture. To use a photograph, add your own permitted image to the asset catalog as ProfilePicture and replace the return expression in profileImage with Image("ProfilePicture"). Do not redistribute another person's photo without permission.

Check narrow/wide layouts, larger text, light/dark appearance and reading order. Predict before changing alignment or Spacer placement. The source is complete but compilation and device behavior remain pending on course Macs/iPads. The browser's outline buttons and spoiler illustrate the documented UI; they do not compile or execute this Swift source.

## Slide 18: nested stacks

Add StackComposition.swift to an iOS SwiftUI app in Xcode or Swift Playgrounds, then show StackComposition() in your WindowGroup. It needs no image assets. Predict each nested group, run, then change the inner VStack to HStack or bottomTrailing to topLeading. The fixed rectangles isolate composition relationships. Apple-device compilation remains pending.

## Supplementary overlay example

RoomTile.swift remains an optional earlier example; show RoomTile() in your WindowGroup.

- [Picking container views for your content](https://developer.apple.com/documentation/swiftui/picking-container-views-for-your-content) — accessed 2026-12-01.
- [Building layouts with stack views](https://developer.apple.com/documentation/swiftui/building-layouts-with-stack-views) — accessed 2026-12-01.
- [Grouping data with lazy stack views](https://developer.apple.com/documentation/swiftui/grouping-data-with-lazy-stack-views) — accessed 2026-12-01.
- [Creating performant scrollable stacks](https://developer.apple.com/documentation/swiftui/creating-performant-scrollable-stacks) — accessed 2026-12-01.
- [Adding a background to your view](https://developer.apple.com/documentation/swiftui/adding-a-background-to-your-view) — accessed 2026-12-01.
- [Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility) — accessed 2026-12-01.
- [Typography](https://developer.apple.com/design/human-interface-guidelines/typography) — accessed 2026-12-01.
- [VoiceOver](https://developer.apple.com/design/human-interface-guidelines/voiceover) — accessed 2026-12-01.
- [Playing audio](https://developer.apple.com/design/human-interface-guidelines/playing-audio) — accessed 2026-12-01.
- [Playing video](https://developer.apple.com/design/human-interface-guidelines/playing-video) — accessed 2026-12-01.
- [Playing haptics](https://developer.apple.com/design/human-interface-guidelines/playing-haptics) — accessed 2026-12-01.
- [Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons) — accessed 2026-12-01.
- [Voice Control](https://developer.apple.com/documentation/accessibility/voice-control) — accessed 2026-12-01.
- [Switch Control](https://developer.apple.com/documentation/accessibility/switch-control) — accessed 2026-12-01.
- [Siri](https://developer.apple.com/design/human-interface-guidelines/siri) — accessed 2026-12-01.
- [Motion](https://developer.apple.com/design/human-interface-guidelines/motion) — accessed 2026-12-01.
- [Flashing lights](https://developer.apple.com/documentation/mediaaccessibility/flashing-lights) — accessed 2026-12-01.
- [Assistive Access](https://developer.apple.com/documentation/accessibility/optimizing-your-app-for-assistive-access) — accessed 2026-12-01.
- [Accessibility testing](https://developer.apple.com/documentation/accessibility/performing-accessibility-testing-for-your-app) — accessed 2026-12-01.
- [Accessibility Nutrition Labels](https://developer.apple.com/help/app-store-connect/manage-app-accessibility/overview-of-accessibility-nutrition-labels) — accessed 2026-12-01.
