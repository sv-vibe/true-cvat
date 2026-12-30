# Offer the Team Analytics page in English, Russian and Latvian

Supersedes the Russian-only rule of [ADR 0023](0023-keep-team-analytics-localization-in-the-page.md); the rest of that record stands. The page has a switch between English, Russian and Latvian in its header, at the owner's request of 2026-12-30. The rest of CVAT stays English.

The texts stay in Russian where they are used, and the Russian text is the key of its translation in the page's own `messages/`. This keeps one source wording beside the code, needs no key names and no translation library, and adds nothing to the downstream-vendored dependency files. Numbers, dates and counted words follow the chosen language, never the browser's.

Russian remains the language of a browser that has not chosen one, so nothing changes for present readers. The choice is kept in the browser's local storage: it is personal, so it is neither in the page address, where a shared link would impose it, nor on the server. Hotkey names from CVAT's keymap and the server's refusal reasons stay English in every language.

A text without a translation would show in Russian, so a test compares every Russian text of the source with both dictionaries, and the rendered states are checked in each language.

Implementation references include [the language](../../cvat-ui/src/components/team-analytics-page/language.ts), [the translations](../../cvat-ui/src/components/team-analytics-page/messages), [dates](../../cvat-ui/src/components/team-analytics-page/dates.ts).

Verification references include [translations and the switch](../../verify/team-analytics-page/languages.test.cjs), [rendered states](../../verify/team-analytics-page/russian.test.cjs).
