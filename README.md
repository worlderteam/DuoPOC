# DuoStarter

Base React Native 0.88 app built Duo-first (T2) with `@worlder/duo`. Use it as the template for new projects and as the test bed for the handbook.

## What's inside

| Tab | Shows |
| --- | --- |
| Inbox | Adaptive master-detail (`createDuoStackNavigator`). Folded: list, tap pushes detail. Unfolded landscape: list left, detail right. Reply drafts live in a Zustand store. |
| Products | Responsive grid without changing `numColumns`: 1, 2 or 4 cards per row by pane tier. |
| Settings | Live readout of tiers, insets, font scale and posture, a `DuoSheet` demo, and an orientation lock demo. |

Stack: React Native 0.88.1 (New Architecture), React Navigation 7 with native stack and native tabs, Unistyles 3.9 through Metro, Zustand 5, scene lifecycle (SceneDelegate) from the RN template.

## Run it

Needs macOS, the latest Xcode with the iPhone Duo simulator in Device Hub, Node 22.11+ and CocoaPods.

```bash
npm install            # installs @worlder/duo from ../worlder-duo-0.1.0.tgz
cd ios && bundle install && bundle exec pod install && cd ..
npm start
npm run ios            # or open ios/DuoStarter.xcworkspace and pick the iPhone Duo simulator
```

Switch to Verdaccio once the package is published: set the host in `.npmrc`, then `npm install --save-exact @worlder/duo`.

## Test checklist (handbook 7.1)

1. **Settings tab:** check the readout in each Device Hub mode: closed (compact), open portrait (medium), open landscape (expanded, two panes: yes), Split View half (compact).
2. **Inbox, unfolded landscape:** tap a message; it opens on the right and the row stays highlighted.
3. **Inbox, fold mid-reply:** type a reply, fold, unfold. The list keeps its scroll and the reply text is still there.
4. **Deep link:** `xcrun simctl openurl booted duostarter://inbox/7` opens message 7 in the right pane unfolded, or pushed when folded.
5. **Products:** rotate and fold; cards per row change (1, 2, 4) without the list jumping to the top.
6. **DuoSheet:** open it, type a nickname, fold. Bottom sheet when folded, centred modal when unfolded; the text survives.
7. **Orientation lock:** on the closed device the demo screen stays portrait; unfolded it rotates freely.
8. **Large text:** set the largest accessibility text size; the inner display shows one pane.

## Commands

```bash
npm test          # layout tests for every pose in test/poses.ts
npm run lint      # includes the Duo rules
npm run typecheck
```

## Known limits

- `useDuoPosture()` reports `supported: false` until the iOS 27.1 fold APIs are wired into the package's native module, so partly folded layouts cannot be tested yet.
- Detail screens remount when they move between panes on fold. Their state must live in a store (as the reply draft does).
- Android builds but is not verified for Duo behaviour.
