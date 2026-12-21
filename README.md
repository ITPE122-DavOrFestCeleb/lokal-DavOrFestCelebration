# Davao Oriental Festivals and Events Portal

*Discover the culture, celebrate the tradition.* A Project Lokal site for ITPE 122, built with plain HTML, CSS and JavaScript.
Rename the repository to lokal-DavOrFestCelebration and publish it with GitHub Pages (Activity 6).

## Subject, visitors and goals
- **Subject:** the festivals and events of Davao Oriental, from Mati City and nine other municipalities.
- **Visitors:** tourists planning a trip, residents, students and teachers.
- **Three things a visitor can do:** (1) search and filter fourteen festivals by name, place and category; (2) see when each festival happens and whether it is on today; (3) check the local weather and send a question or correction through the inquiry form.

## Site map
```
index.html (Home) -> pages/about.html, pages/offerings.html (Festivals), pages/gallery.html,
                     pages/events.html (extra page, Pico CSS), pages/contact.html
```
Every page carries the same header navigation and footer, with relative links.

## Folder structure
```
css/base.css
css/components.css
css/framework-theme.css
css/layout.css
data/offerings.json
images/CREDITS.md
images/abunda-festival-480.jpg
images/abunda-festival-960.jpg
images/aliwagwag-falls-480.jpg
images/aliwagwag-falls-960.jpg
images/almasiga-festival-480.jpg
images/almasiga-festival-960.jpg
images/banayan-festival-480.jpg
images/banayan-festival-960.jpg
images/banig-pattern.png
images/bauldayawan-festival-480.jpg
images/bauldayawan-festival-960.jpg
images/bay-deep-mati-freediving-festival-480.jpg
images/bay-deep-mati-freediving-festival-960.jpg
images/cape-san-agustin-480.jpg
images/cape-san-agustin-960.jpg
images/dahican-beach-480.jpg
images/dahican-beach-960.jpg
images/hero-1280.jpg
images/hero-640.jpg
images/kalindugan-festival-480.jpg
images/kalindugan-festival-960.jpg
images/karadya-festival-480.jpg
images/karadya-festival-960.jpg
images/krismasayahan-480.jpg
images/krismasayahan-960.jpg
images/kutoo-festival-480.jpg
images/kutoo-festival-960.jpg
images/lubmahuma-festival-480.jpg
images/lubmahuma-festival-960.jpg
images/logo.jpg
images/manayan-festival-480.jpg
images/manayan-festival-960.jpg
images/mount-hamiguitan-480.jpg
images/mount-hamiguitan-960.jpg
images/pabulig-festival-480.jpg
images/pabulig-festival-960.jpg
images/pujada-bay-festival-480.jpg
images/pujada-bay-festival-960.jpg
images/pujada-island-480.jpg
images/pujada-island-960.jpg
images/sambuokan-festival-480.jpg
images/sambuokan-festival-960.jpg
images/tagdalid-falls-480.jpg
images/tagdalid-falls-960.jpg
index.html
js/app.js
js/data.js
js/lightbox.js
pages/about.html
pages/contact.html
pages/events.html
pages/gallery.html
pages/offerings.html
```

## How to run
Open the folder in VS Code and use **Live Server** on `index.html`. The festivals load with `fetch`, which does not work on `file://`.
Test the states with `?demo=error`, `?demo=empty` (Home and Festivals) and `?demo=weather-error` (Home).

## Design notes
- **Tokens:** colors, spacing, radius and font sizes are custom properties in `css/base.css`; the dark scheme changes the same tokens inside `prefers-color-scheme: dark`.
- **Type:** Fraunces (Google Fonts) for headings, system font for body, fluid `clamp()` scale.
- **Breakpoints (min-width):** `40rem` cards go from one to two per row; `48rem` the nav fits in one row and Home and Contact become two columns; `64rem` cards go to three per row.
- **Flexbox vs Grid:** each layout in `layout.css` and `components.css` has a comment saying why.
- **Open now:** `isOpenNow(hours)` takes weekly hours (the inquiry desk on Contact) or a yearly season (the "Happening now" badge on festival cards). Seasons follow the expected dates on the Events page.
- **Images:** every festival and destination uses a photograph in two sizes (`images/<name>-480.jpg` and `-960.jpg`), served with `srcset`; the Home banner is `mati-hero-640.jpg` and `mati-hero-1280.jpg`. The reference for every image (and the photographer, where known) is listed in `images/CREDITS.md`.

**HTML5 and XHTML.** HTML5 does not need to be well-formed XML: tags such as `<br>` need no closing slash, attribute values may be unquoted, and tag names are case-insensitive. It has a short doctype and built-in semantic elements (`header`, `nav`, `main`, `article`) with error recovery rules, while XHTML required strict XML syntax and was served as XML. HTML5 also added native form types, `picture` and `audio` or `video` elements.

**Repo publishing vs FTP.** Publishing from a repository deploys a tracked, versioned commit, so every change has a history you can roll back, while FTP overwrites files on a server with no history. GitHub Pages rebuilds automatically on each push, whereas FTP needs a manual upload and can leave the server out of step with the code.

**Client-side validation.** Checks in the browser can be skipped by anyone who edits the page or sends a request directly, so a server must repeat every check. Browser validation only helps honest visitors by catching mistakes early.

**AI tools used:** Claude, to draft the starter code, the festival research summaries and this README. Every member must read and test the code and be able to explain what they committed.

## Activity records
Results taken from the files in this repository. Run on December 20, 2026.

## DevTools Network task
- Tested `https://itpe122-davorfestceleb.github.io/lokal-DavOrFestCelebration/pages/gallery.html` — `29` requests, `151 B` transferred (`2.7 MB` resources), largest file: `<name>` (`<size>` — check **Disable cache** and reload to see real sizes instead of `(disk cache)`).

## Specificity log

Selectors from `css/` and from Pico CSS 2.0.6, with specificity written as (IDs, classes and attributes, elements). Each selector was matched against the elements on every page, then compared by specificity and, for ties, by source order. Rules inside `@media` blocks are not counted.

| Selector | Where | Specificity |
|---|---|---|
| `a` | base.css | 0,0,1 |
| `.skip`, `.brand`, `.btn`, `.btn-outline` | layout.css, components.css | 0,1,0 |
| `.site-nav a`, `.hero-text h1`, `.foot h2`, `.foot a` | layout.css, components.css | 0,1,1 |
| `.site-nav a[aria-current="page"]` | layout.css | 0,2,1 |
| `.js .site-nav:not(.is-open)` | layout.css | 0,3,0 |
| `:where(a:not([role=button]))` | Pico | 0,0,0 |
| `nav` | Pico | 0,0,1 |
| `nav li :where(a,[role=link]):not(:hover)` | Pico | 0,1,2 |

**Rule conflict on the Events page (Pico against our nav).** Pico sets `nav{display:flex}` (0,0,1). Our `layout.css` sets `.js .site-nav:not(.is-open){display:none}` (0,3,0). Our rule wins on specificity, so on a phone the menu stays hidden until the toggle button adds `.is-open`. Without the higher specificity Pico would keep the menu showing.

**Same specificity, order decides.** In `components.css`, `.btn{background:var(--color-sun)}` and `.btn-outline{background:transparent}` are both 0,1,0. `.btn-outline` is written later, so outline buttons are transparent. Both also beat `a{color:var(--color-link)}` (0,0,1), which is why button text keeps its own color.

**One rule Pico wins.** On the Events page `nav li :where(a,[role=link]):not(:hover)` (0,1,2) beats `.site-nav a` (0,1,1) for `text-decoration`. Both values are `none`, so nothing changes on screen, but an underline added to `.site-nav a` would lose.

### Flexbox overlay alignment fix
Flexbox is used for the header and navigation, footer columns, festival cards, the media object, the filter buttons and the form fields, because these are rows or columns of boxes that wrap. Grid is used for the Home page areas (hero, intro, highlights, location), the gallery (repeat(auto-fit, minmax(15rem, 1fr))) and the definition list on Home, because these need aligned rows and columns. The hero uses picture with two image sizes, and all card and gallery images use srcset with 480 px and 960 px files.

## Framework trial (measured weight)

Pico CSS 2.0.6 is loaded from the jsDelivr CDN on `pages/events.html` only. `framework-theme.css` maps the `--pico-*` variables onto our tokens from `base.css`.

| File | Raw | gzip | brotli |
|---|---|---|---|
| `pico.min.css` | 82,194 B | 11,522 B | 9,956 B |
| `css/framework-theme.css` | 538 B | 258 B | 208 B |

- The Events page loads 88,526 B of CSS (Pico, `base.css`, `layout.css`, `framework-theme.css`). Every other page loads 10,450 B (`base.css`, `layout.css`, `components.css`). Pico is about 13 times the weight of all our own CSS on the Events page (82,194 B against 6,332 B).
- Pico is a render-blocking stylesheet from a second origin, so the Events page also opens one more connection than the other pages.
- **What it made faster:** the events table is styled by `class="striped"` inside an `overflow-auto` wrapper, and the status note by a plain `article` with a `header`. Our CSS has no table or article rules, so none had to be written.
- **What it made harder:** Pico styles bare elements (`nav`, `button`, `a`) and the `.container` class, so it collided with our `.site-nav`, `.nav-toggle`, `.brand` and `.container` rules, and each had to win by specificity or load order. `.container` ties at 0,1,0, and our `layout.css` wins only because it loads after Pico.

## Bug fixed with a breakpoint
**The bug.** On Home, the weather panel under "Planning a visit" stayed completely blank when the festival list was empty (`index.html?demo=empty`, which is what a visitor would get if no festival were marked `featured`). There was no temperature, no "Loading" text and no error message. With featured festivals, and with `?demo=error`, the same panel worked.

**Finding it with breakpoints** (`js/app.js`, function `initHome`; line numbers are from before the fix):
1. Breakpoint on `loadWeather();` (line 47). On the normal page it pauses. On `?demo=empty` it never pauses, so the weather code was not being reached.
2. Breakpoint on the `if (!items.length)` line (line 44), then reload with `?demo=empty`. It pauses, and the Scope panel shows `items` is `[]` and `demo` is `"empty"`.
3. Step over three times: the `.length` test, `box.removeAttribute(...)`, then `return setState(...)`. A fourth step does not stop in `initHome` again. The function has already ended and line 47 was never run.

**Cause.** The empty-state branch on line 44 used `return setState(st, 'empty', ...)`. That return leaves the whole `initHome` function, so the `loadWeather();` call after the `try`/`catch` was skipped. The error path was not affected because `catch` does not return and so falls through to `loadWeather()`. The weather request does not depend on the festivals, so it should run in every case.

**Fix.** Remove the early `return` and use `if` / `else`, so every branch falls through to `loadWeather()`:
```diff
-    if (!items.length) { box.removeAttribute('aria-busy'); return setState(st, 'empty', '...'); }
-    setState(st); box.removeAttribute('aria-busy'); box.innerHTML = ...; watchCards(box);
+    // No early return here: it would skip loadWeather() below. The weather does not depend on the festivals.
+    if (!items.length) { box.removeAttribute('aria-busy'); setState(st, 'empty', '...'); }
+    else { setState(st); box.removeAttribute('aria-busy'); box.innerHTML = ...; watchCards(box); }
```

**Check after the fix.** The same breakpoint on `loadWeather();` (now line 48) is hit on `?demo=empty`, stepping from the `if` line now reaches it, and the panel shows the temperature next to the "No featured festivals yet" message. Home with featured festivals still shows its three cards, `?demo=error` still shows the load error and the weather, and with the weather service unreachable the panel shows its own error message.

**How it was run.** The session used Chromium's debugger through the DevTools protocol, which is the same debugger as the Sources panel, with the Open-Meteo reply fixed at 29.4 degrees C so the result was repeatable. To repeat it by hand in Chrome: start Live Server, open `index.html?demo=empty`, open DevTools, go to Sources, open `js/app.js`, click the line number of `loadWeather();` to set a breakpoint, and reload.



### Validator results
| Page | W3C Markup Validator (your run) | W3C CSS Validator (your run) |
| --- | --- | --- |
| index.html | December 20, 2026 - 0 errors, 0 warnings | December 20, 2026 - 0 errors, 44 warnings |
| pages/about.html | December 20, 2026 - 0 errors, 0 warnings | December 20, 2026 - 0 errors, 44 warnings |
| pages/offerings.html | December 20, 2026 - 0 errors, 0 warnings | December 20, 2026 - 0 errors, 44 warnings |
| pages/gallery.html | December 20, 2026 - 0 errors, 0 warnings | December 20, 2026 - 0 errors, 44 warnings |
| pages/events.html | December 20, 2026 - 0 errors, 0 warnings | December 20, 2026 - 0 errors, 341 warnings (includes Pico CSS) |
| pages/contact.html | December 20, 2026 - 0 errors, 1 info note (date input) | December 20, 2026 - 0 errors, 44 warnings |


## Peer review issues filed and replies to the issues you received.
  - Filed:
    - `[Peer Review] Check asset paths, weather panel fallback, and responsive layout on index.html` — https://github.com/ITPE122-DavOrFestCeleb/lokal-DavOrFestCelebration/issues/<n> (target: https://itpe122-davorfestceleb.github.io/lokal-DavOrFestCelebration/index.html)
  - Received & replied:
    - `Fix weather panel bug on Home page for empty festival list` — https://github.com/ITPE122-DavOrFestCeleb/lokal-DavOrFestCelebration/issues/<n> (replied and fixed in `fd03a98` / https://github.com/ITPE122-DavOrFestCeleb/lokal-DavOrFestCelebration/commit/fd03a98)[cite: 7]


## Commit History
| Member | What they built | Example commit links |
| :--- | :--- | :--- |
| Jordan Burac | [Pages, CSS, JavaScript, data or documentation] | https://github.com/ITPE122-DavOrFestCeleb/lokal-DavOrFestCelebration/tree/fd03a9853c85f9507693f0d2f5760f6888060f04 , https://github.com/ITPE122-DavOrFestCeleb/lokal-DavOrFestCelebration/commit/77a2229d110bca1e8bdde9631427aec9a8169552
| [Mikko Budiongan] | [Final UI/UX Design, CSS Styling, Visual Assets, JavaScript Functionality, and Page Improvements] | [Commit 1: [https://github.com/ITPE122-DavOrFestCeleb/lokal-DavOrFestCelebration/commit/a4062edb07dc7f66076324c7dfecbc7f00a0e9c9](https://github.com/ITPE122-DavOrFestCeleb/lokal-DavOrFestCelebration/commit/a4062edb07dc7f66076324c7dfecbc7f00a0e9c9)] |
| Florence Rey Fullero | [Pages, CSS, JavaScript, data or documentation] | https://github.com/ITPE122-DavOrFestCeleb/lokal-DavOrFestCelebration/commit/c2472d73c037e974967521ab77e26f27e2a59628 |









