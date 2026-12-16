# Week 05 · Make both plus buttons work

Use the Thai sheet for the numbered tasks. You need iOS or iPadOS 16 or later and two nonsensitive photos in Photos on the test device.

## Choose one starting point

- Week 04 project. Work on a duplicate. Add HomeFeed.swift and MediaSupport.swift to the app target. Replace just the Home tab content with HomeFeed(). Keep the existing ContentView.swift, other tabs and @main file. HomeFeed already provides a NavigationStack.
- Fresh project. Create a SwiftUI iOS App in Xcode or an App in Swift Playgrounds. Replace ContentView.swift with the supplied copy and add HomeFeed.swift and MediaSupport.swift. Keep the generated @main file.

Already built reusable posts and stories? Keep one definition of each type. Compare the fields with example A and adapt the two ForEach rows to your views. Keep MyStory for the camera. Start with task 3.

## Mac with Xcode

1. Connect an unlocked iPhone or iPad to your Mac with a data cable. Confirm Trust if prompted and you trust this Mac. Choose the physical device by name in Xcode’s run destination menu. Use Manage Devices to pair it if necessary.
2. If prompted on an authorized device, open Settings → Privacy & Security → Developer Mode. Enable it, restart, then confirm on the device.
3. Select your app target → Info. Add Privacy - Camera Usage Description (NSCameraUsageDescription). Enter “Take a photo for your story on this device.”
4. If signing needs setup, sign in under Xcode → Settings → Apple Accounts. In Signing & Capabilities use Set Up Signing or Automatically manage signing, select your team and use a unique bundle identifier. Click Register if prompted.
5. Press ⌘R. Check that Home opens on the connected device. Simulator can preview posts. Test camera capture on the physical iPhone or iPad.

## Swift Playgrounds on iPad

Open App Settings → Capabilities → + → Camera. Enter “Take a photo for your story on this device.” Tap Add, then Run on the iPad.

## First run

Look for “A morning walk” and “Under the trees”. Neither plus button works yet. In HomeFeed.swift find each TODO from the sheet and replace the content between the matching BEGIN and END comments.

Capture your evidence before running again. Posts and stories live in memory. The sample fallback checks the story badge only. Avoid photographing people or private information.

[Apple device setup](https://developer.apple.com/documentation/xcode/running-your-app-on-simulated-or-physical-devices) · [Developer Mode](https://developer.apple.com/documentation/xcode/enabling-developer-mode-on-a-device)
