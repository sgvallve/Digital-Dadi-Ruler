# Validation and limitations

Digital Dadi Ruler uses automated tests and functional browser checks to assess selected musical calculations, exercise generation and the user interface.

## Musical and exercise checks

The exercise suite generates thousands of questions across three difficulty levels using standard, Drop D and DADGAD guitar tunings. It checks unique question identifiers and answer options, inclusion and acceptance of correct answers, chord pitch sets in suggested shapes, fingering constraints, inversions, interval distances, fretboard pitches, key-signature bounds and the ordering of numerical position answers. It also checks programmed audio events, extreme pitches and changed chord positions in progressions. These are computational consistency checks, not a complete musical or perceptual audit.

## Interface checks

Browser tests cover navigation to the four modules, home illustrations, language selection, light and dark themes, responsive widths of 320 and 1200 pixels, the introductory text and reference links, structured metadata and the license notice. Tests load the standalone HTML into Chromium using Playwright. JavaScript syntax can be checked separately with Node.js.

## Reproducing the tests

Install Python, Playwright (`python -m pip install playwright`), Chromium and optionally Node.js. Set the environment variable `CHROMIUM_PATH` to the installed Chromium executable if different from `/usr/bin/chromium`. From the project directory, run:

```sh
python3 build.py
python3 tests/validate_exercises.py
python3 tests/validate_app.py
python3 tests/validate_intro.py
python3 tests/validate_cache.py
python3 tests/validate_harmonic_analysis.py
python3 tests/validate_alpha4.py
python3 tests/validate_beta1.py
python3 tests/validate_beta2.py
```

The scripts print JSON results; question counts may vary with randomized generation. The application itself does not require these testing tools.

## Limitations

The tests do not establish that all distractors are musically unambiguous, every fingering is comfortable, all translations are idiomatic or all sounds are perceptually distinguishable. Further checks with Firefox, physical mobile devices, additional tunings, detailed chord substitutions, import/export edge cases and human listening are needed. This educational resource may contain errors or inaccuracies. Suggested fingerings are indicative.

## Progressive Web App checks

Run `python3 tests/validate_pwa.py` to serve the project in a subdirectory on localhost, check the manifest and icons, verify the four language instructions, then disable networking and reload the application to check access to the four modules. This requires a browser that permits localhost navigation and service workers. The test does not simulate actual OS-level installation or verify audio on mobile hardware. Test installation, offline reopening and updates on physical Android and iOS devices before relying on them.

The static cache check verifies that only runtime resources referenced by the application and manifest are included. The final package passed this check and the standalone interface and introduction checks in Chromium. The end-to-end PWA test could not run in the preparation environment because localhost navigation was blocked by browser policy; actual offline operation and installation still require testing after deployment.

### Scale and harmonization interface

`python tests/validate_alpha1.py` checks the four supported scales in all four languages at a 320-pixel viewport, including the seven degree labels, the advanced harmonization options, strict diatonic triads and sevenths, and the optional dominant seventh. It verifies that the optional V7 in natural minor is explicitly identified as non-diatonic. Playback controls are checked for presence; subjective audio quality and installation on physical devices require manual testing.

### Harmonic analysis

Run `python tests/validate_alpha2.py` after building the standalone file. The tests check expected pattern recognition in the teaching examples and negative cases, four languages, the colour-code help and narrow-screen layout. The additional harmonic-analysis suite checks individual positive and negative pattern cases, transposition across twelve major keys, harmonic families, inversion and explicit bass notation, and the teaching examples. The analyser uses chord quality, pitch classes, written roots, reference scales and adjacent chord patterns. Local tonal centres are hypotheses; melody, phrasing, harmonic rhythm and broader tonal context are not modelled. The tests do not establish that all real-world progressions are interpreted correctly.

Harmonic-family alternatives are suggestions, not evidence that an original chord was replaced. The analysis parser accepts explicit slash basses in chord-symbol text; importing a builder progression does not infer a written inversion from a chosen guitar voicing. Candidate centres and substitution labels can overlap.

### Analysis playback and transposition

`validate_alpha4.py` checks the nine new diatonic patterns through the teaching-example regression suite, direct dominant targets, reference-key colours, negative cases, transposition to 19 written destination keys (including enharmonic spellings), explicit bass pitch, contextual pattern-help coverage in four languages, and narrow-screen layout. It instruments the existing audio scheduler while running real browser audio scheduling, checking chord durations, simultaneous row highlighting, scale-note sequences and stopping playback. These checks do not assess perceived sound quality or real mobile installation. Suggested guitar voicings are searched within the current tuning and fret range; when no compatible voicing is found, the audio uses synthesised chord notes with the explicit bass and no misleading guitar diagram is shown.

### Contextual help and privacy

`validate_beta1.py` checks the privacy and Catalan introductory text, the presence of worked analyses for all pattern-help identifiers in all four languages and the rendered secondary-dominant help. These checks do not constitute a complete linguistic or musicological review.


### Linked harmonic guide

`validate_beta2.py` checks the 32 guide topics in all four languages, the back link, chord-note spelling for G7 and D♭7, and audio scheduling and cancellation. The examples use synthesized chord notes at a fixed comparison tempo; these checks do not validate perceived sound quality, exhaustive harmonic interpretations or real mobile installation.

## Release candidate 1 — regression results

Passed in Chromium: 128 lesson dialogs, 32 guide links, 31 analysis examples, 13 positive and 10 negative cases, 48 transposed pattern checks, five inversion checks, seven family checks, nine diatonic patterns, 19 transposition destinations, programmed playback and finite repetitions, scale playback, four languages and 320 px playback layout. No page errors reported by these successful suites. Static cache validation passed (90 runtime resources). Node.js syntax checks passed for JavaScript sources and service worker.

Not completed in this run: full exercise generation suite and full home/interface regression (execution time limits); other suites launched concurrently did not return conclusive results. PWA browser test blocked at localhost navigation (ERR_BLOCKED_BY_ADMINISTRATOR). Physical Android/iOS installation, subjective audio, and exhaustive human musical/linguistic review remain outstanding. This candidate did not complete all validation checks.

## 1.1.0-rc.2 header correction

The restored emblem was checked in Chromium at 320 and 1200 CSS pixels in light and dark themes. The image loads at 256 × 256 native pixels and displays at 56 × 56 CSS pixels; no horizontal page overflow was observed. The existing PWA icons were visually inspected and retained. The static precache check passes (90 resources). Outstanding rc.1 validation remains outstanding; no full regression or physical-device installation is claimed for this cosmetic patch.

## 1.1.0 release preparation

The release is based on rc.2 with version metadata and documentation updates; no musical engine changes. Rebuilt standalone and PWA cache. Passed Node.js syntax checks, static precache validation (90 resources), harmonic-analysis regression (13 positive, 10 negative, 48 transposed, 31 examples, 5 inversion and 7 family checks), and linked-guide regression (128 dialogs, 32 links, 4 languages, chord spelling and programmed audio). No browser page errors in the two completed browser suites. The introduction and playback regression runs did not complete within the execution limit; prior successful checks are recorded above. Full exercise and interface regression, end-to-end PWA and physical-device tests, subjective audio, and exhaustive human review remain outstanding.


## 1.1.1 maintenance release

No musical-engine code was changed. Navigation uses a network-first request with a four-second connection deadline, falling back to the installed, complete precache; version-tagged runtime URLs prevent a previous worker's cached scripts and styles from being substituted for the new release's requests. The usual service-worker lifecycle is retained (no forced reload or takeover during an open session). The initial migration from a previously cache-first worker may still require closing all app tabs or a one-time unregister. `version.json` deliberately remains outside the precache; the manual check uses a no-store request only on explicit user action. A newer online page may need network access for its resources until the corresponding new worker has installed and activated.

Completed: static validation of 94 runtime resources; Node.js syntax checks for the JavaScript sources and worker; `validate_worker.mjs` simulated install/activation, failed installation retaining prior cache, cache scope isolation, network-first navigation, offline/HTTP-error fallback, exact versioned asset matches and uncached version lookup; `validate_version_check.py` 28 mocked response cases in four languages, including same/newer/older version, multi-digit version components, network failure, HTTP error and malformed metadata; `validate_intro.py` 16 language/theme/viewport combinations; harmonic analysis regression (13 positive, 10 negative, 48 transposed, 31 examples, 5 inversion and 7 family checks). No browser page errors in completed Chromium suites. The enlarged maskable logo's visible foreground (RGB difference from white >55) lies within the 40% radius safe circle.

End-to-end PWA test was attempted but browser navigation to localhost was blocked by the environment (ERR_BLOCKED_BY_ADMINISTRATOR). The simulated worker checks do not replace an installed-browser/device update test. Actual migration from 1.1.0, installed icon refresh, standalone cross-origin version lookup, offline operation on physical devices, full exercise regression and exhaustive human review remain unverified in this release.
