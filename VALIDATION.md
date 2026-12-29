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
```

The scripts print JSON results; question counts may vary with randomized generation. The application itself does not require these testing tools.

## Limitations

The tests do not establish that all distractors are musically unambiguous, every fingering is comfortable, all translations are idiomatic or all sounds are perceptually distinguishable. Further checks with Firefox, physical mobile devices, additional tunings, detailed chord substitutions, import/export edge cases and human listening are needed. This educational resource may contain errors or inaccuracies. Suggested fingerings are indicative.

## Progressive Web App checks

Run `python3 tests/validate_pwa.py` to serve the project in a subdirectory on localhost, check the manifest and icons, verify the four language instructions, then disable networking and reload the application to check access to the four modules. This requires a browser that permits localhost navigation and service workers. The test does not simulate actual OS-level installation or verify audio on mobile hardware. Test installation, offline reopening and updates on physical Android and iOS devices before relying on them.

The static cache check verifies that only runtime resources referenced by the application and manifest are included. The final package passed this check and the standalone interface and introduction checks in Chromium. The end-to-end PWA test could not run in the preparation environment because localhost navigation was blocked by browser policy; actual offline operation and installation still require testing after deployment.
