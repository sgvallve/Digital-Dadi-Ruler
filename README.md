# Digital Dadi Ruler

<img src="assets/logo-dadi-ruler.png" alt="Dadi Ruler logo" width="180">

**Interactive music theory and harmony for guitar.**

Current release: **v1.1.1**.

**[Launch Digital Dadi Ruler](https://sgvallve.github.io/Digital-Dadi-Ruler/)** · [Download standalone HTML](https://github.com/sgvallve/Digital-Dadi-Ruler/releases/latest) · [Report an issue](https://github.com/sgvallve/Digital-Dadi-Ruler/issues)

Digital Dadi Ruler is an educational resource designed specifically for guitarists, inspired by the *Règle à Dadi* developed by guitarist Marcel Dadi (1951–1996) and Max Dadi. It connects music theory with practical exploration of the guitar fretboard.

![The four interactive modules of Digital Dadi Ruler](assets/modules.png)

## Features

- **Keys, chords and scales:** chord construction and identification, guitar chord diagrams, suggested fingerings, CAGED (standard tuning), triads, inversions, chord equivalences and substitutions, circle of fifths, key signatures, related keys, colour-coded scale degrees, scale playback and scale harmonization.
- **Musical intervals:** construction, identification, fretboard patterns and melodic or harmonic playback.
- **Chord progressions:** create, edit, play, transpose, import and export progressions; explore 35 predefined models, including blues and jazz; analyse degrees, harmonic families, candidate tonal centres, substitutions and reharmonization patterns. A linked harmonic guide covers 32 topics with worked examples, chord notes, reference degrees, chromatic/diatonic classification and audio comparisons.
- **Interactive exercises:** 54 exercise types with automatically generated questions for music theory, fretboard knowledge and ear training. Configure topics, difficulty and question count, review answers and practise weak areas.

The application supports alternative and custom guitar tunings, left-handed diagrams, light and dark themes, and Catalan, Spanish, English and French. Contextual help explains musical concepts and controls. It works entirely in the browser without external dependencies or persistent storage of user data. Manual version checking requires internet access.

## Harmonic analysis

Analyse chord symbols against a reference key, inspect candidate local tonal centres and recognise common jazz patterns, including incomplete ii–V, secondary dominants, backdoor, tritone and possible minor-third substitutes, minor plagal resolutions, tonic suspensions and Coltrane-type cycles. Explicit slash basses are supported in analysis text. Harmonic families suggest diatonic alternatives; they do not prove that a substitution occurred. Enter a progression, load a teaching example, import TXT/JSON or analyse the current progression without changing it. The analysis is heuristic, not a definitive identification of modulation. Play the analysed progression with tempo, meter, finite repetitions, optional metronome and guitar diagrams; the sounding chord and its analysis row are highlighted together. Transpose the progression and its written slash basses, then restore the original to compare. Imported rhythmic durations are retained unless the meter is changed. Each recognised pattern has contextual help with a musical example. Common diatonic progressions and the twelve-bar blues are also recognised.

## How to use

Open the [online application](https://sgvallve.github.io/Digital-Dadi-Ruler/), download the standalone HTML from [Releases](https://github.com/sgvallve/Digital-Dadi-Ruler/releases/latest), or open `index.html` in a modern browser, keeping the `css/`, `js/` and `assets/` directories alongside it. Alternatively, generate a standalone HTML file with `python3 build.py` and open that file directly. No internet connection is required to use the application; external reference links require connectivity.

## Privacy and mobile installation

No account is required. The application does not collect personal data or include tracking or analytics. Preferences, exercise results and progressions are not stored persistently. Installation caches application resources for offline use. You can voluntarily export progressions. Your browser and hosting service may handle their own technical data.

Open the online application in Chrome on Android and choose **Install app** from the menu, or use Safari’s Share → Add to Home Screen on iOS. Wait for offline access to be ready before disconnecting.

## Validation and limitations

Automated musical consistency checks and browser tests cover selected calculations, generated exercises and interface behaviour. See [Validation and limitations](VALIDATION.md) for the methodology and instructions to reproduce the tests.

This resource is intended for educational use and may contain errors or inaccuracies. Suggested guitar fingerings are indicative and may need adaptation to individual technique, hand anatomy and musical context.

## Author and acknowledgements

Santi Garcia-Vallvé · December 2026.

Inspired by the original *Règle à Dadi* of Marcel and Max Dadi. The digital implementation and illustrations were created for this project. References acknowledge the inspiration and do not imply endorsement.

- [Marcel Dadi — biography](https://fr.wikipedia.org/wiki/Marcel_Dadi)
- [Original patent record — US4602550A](https://patents.google.com/patent/US4602550A/en)
- [Ovation Adamas guitar reference](https://www.ovationtribute.com/guitars/adamas-slothead-1687-x-custom-built-for-marcel-dadi)

## License

Copyright © 2026 Santi Garcia-Vallvé.

The original code, educational content, documentation and illustrations of Digital Dadi Ruler are licensed under the [Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International License](https://creativecommons.org/licenses/by-nc-sa/4.0/) (CC BY-NC-SA 4.0), unless otherwise indicated.

You may share and adapt the licensed material for non-commercial purposes under the conditions of attribution, indication of changes and ShareAlike. See the [full license text](LICENSE). The original Règle à Dadi and third-party materials are not covered by this license. No rights in third-party trademarks are granted.

The resource is provided without warranty. Its source code is available under a non-commercial license, not an OSI-approved open-source license.

## Install on a phone or tablet (PWA)

When served over HTTPS (for example, GitHub Pages), Digital Dadi Ruler can be installed as a Progressive Web App without an app store. On Android, open the site in Chrome and select **Install app** or **Add to Home screen** from the browser menu. On iPhone or iPad, open it in Safari, tap **Share**, then **Add to Home Screen**. An in-page installation button appears only when the browser supports the installation prompt. Instructions are available in all four languages.

Wait for the offline-ready message before disconnecting. The service worker caches only the application HTML, JavaScript, CSS, manifest, favicons and installation icons. It excludes documentation, development and test scripts, screenshots and social images. User preferences, exercise results and progressions are not persistently stored. External references still need internet access. Offline access may be lost if the browser clears its cached site data. Online navigation prefers the live page; offline navigation uses the complete cached release. Close all application windows and reopen to activate a waiting service worker. In Settings, **Check for a new version** compares the running version with the published version only on request. It does not install updates. If an older installation remains stale, unregister the app’s service worker or clear its site data and reopen online; clearing site data may also affect other applications on the same origin. Export any progression you want to keep before closing.

For local PWA testing, run `python3 -m http.server 8000` in the project directory and open `http://localhost:8000/`. The standalone HTML remains independent of the PWA and needs no server.
