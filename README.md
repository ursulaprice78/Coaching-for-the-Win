# Coaching for the Win: Manager Leadership Through Safety Coaching.

Standalone reconstruction of the supplied Articulate Rise Web export. The original encoded instructional data was decoded locally; this site uses new HTML, CSS and JavaScript and original media. No Articulate player, licensing code, external libraries, or network requests are required for the local course itself.

## Publish on GitHub Pages

1. Extract the ZIP.
2. Upload the extracted files and the `assets/` directory to the root of your GitHub repository (including the hidden `.nojekyll` file).
3. In repository Settings → Pages, choose Deploy from a branch, select the branch containing these files and `/ (root)`, then Save.
4. Open the published Pages URL. `index.html` is the course entry point.

Use the hosted URL for reliable cross-page progress storage. Browser policies for opening local `file://` pages can vary. All internal paths are relative, including media and lesson links. No installation or build step is necessary.

## Recovered content

- Three original lessons, 41 blocks, all three sets of lesson objectives, original instructional text, captions, citations, and closing material.
- 22 original assets, byte-for-byte unchanged: 15 still images (including posters, branding and avatar), 2 videos, 3 audio tracks, 2 caption files.
- Two accordion groups (seven panels total), one three-panel tab group, two single-choice checks, one five-pair matching check, one multiple-response check, and the two original external activity launch buttons.
- Original answer-specific and correct/incorrect feedback, retry controls, the two explicitly required correct-answer checks, free lesson navigation, and local completion tracking.
- Five original external links (three OSHA links and two external activities).

## Reconstruction choices and limitations

- The external Lovable branching scenario and ElevenLabs Jordan conversation are linked exactly as in the export. Their internal content and service runtime were not present in the supplied ZIP. They require the original services and internet access. Their availability and functionality were not verified.
- The matching exercise uses the five explicitly authored response/purpose pairs. Two of the exported matching rows had a contradictory `correct: false` flag; matching all five authored pairs is the reconstructed scoring rule. Matching uses keyboard-accessible select menus instead of drag-and-drop.
- The first hero image contains an unrelated template paragraph (“Finding a way…”) in a non-displayed paragraph field. Its full wording is retained in `content-inventory.json` rather than added to the learner-facing safety lesson. The original image caption is displayed.
- Original feedback for selected answers is displayed as authored; the redundant general correct-feedback field is retained in `questions.js`. Incorrect required checks can be retried without exposing the correct choice. Completion is saved locally in the browser and is marked with the lesson footer button; it is not LMS reporting or a certificate. Progress is not synchronized across devices. Clearing browser storage removes it.
- Original Rise layout, fonts, animations, search, zoom overlay and player-specific tracking are replaced or omitted. The reconstruction uses responsive CSS, system fonts, sidebar navigation, native media controls, accessible accordion panels, keyboard-operable tabs, and full-size image links where appropriate. Audio transcripts and text versions of the video captions are provided as optional disclosures.

## Validation performed

- All 41 blocks checked against decoded lesson content for source text and answer labels, including all audio transcripts.
- All 22 assets compared with the source ZIP by SHA-256; every asset referenced. Image files verified with Pillow, media container formats/durations/streams checked with ffprobe, WebVTT headers and cue markers checked.
- 78 local HTML asset/page/script/style references checked. Fragment IDs, labels and tab targets checked. The five external links were recovered without opening them.
- Node.js syntax checks passed for both JavaScript files. 100 assertions passed for scoring and completion logic, including all possible nonempty selections on the multiple-response check, all single-choice options, matching success/failure, and required-question completion rules.
- Browser rendering, actual playback, browser-based accessibility, click-through behavior, browser storage persistence and GitHub deployment were not exercised because the requested workflow excluded browser navigation. The checks above are local static and programmatic tests, not a full end-to-end browser test.
