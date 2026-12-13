<p align="center">
  <img src="assets/icon.png" alt="I Hear U logo: a girl sleeping peacefully under a soft light" width="160">
</p>

<h1 align="center">I Hear U · أنا أسمعك</h1>

<p align="center">
  Write how you feel, and receive a verse from the Quran with the story behind it:<br>
  who lived it, how they stayed patient, and never lost hope in Allah's mercy.
</p>

<p align="center">
  React Native · Expo · TypeScript · Supabase · Claude
</p>

---

## Why I built it

Sometimes you just need someone to say *I hear you*. This app gives a quiet place to put your feelings into words, then answers with the Quran and with real stories of prophets and companions who felt the same: Yaqub's grief, Yunus in the darkness, Ayyub's illness, Aishah when people spoke falsely about her. After that, you can keep talking until your heart feels lighter.

## Features

- **Write your feeling:** in Arabic (including Saudi dialect) or English, or tap one of 13 feelings: sadness, anxiety, fear, loneliness, exhaustion, illness, guilt, hopelessness, hurt by others, loss, anger, joy and feeling lost.
- **A verse and its story:** each feeling has verses in Arabic (Amiri Quran font) with the story of who it relates to and a short lesson: *how did they stay patient?*
- **Arabic or English:** pick your language on the welcome screen (or later in About). The whole app switches, including the reading direction. Verses always stay in Arabic, with their English meaning in English mode.
- **Translation:** one switch shows the other language too: the English meaning and story in Arabic mode, the Arabic story in English mode.
- **Keep talking (حديث):** a gentle AI listener that knows which verse you saw, replies in your dialect, and stays until you tap *ارتحت، الحمدلله*.
- **Saved verses:** bookmark the verses that touched you and come back to them.
- **Safety first:** if someone writes about harming themselves, the app shows emergency numbers (911, 937) before anything else.
- **Private:** no account. Your feelings stay on your phone; only chat messages are sent to the AI to get a reply, and they are not stored.

## Screenshots

<p align="center">
  <img src="assets/screenshots/welcome.png" width="200">
  <img src="assets/screenshots/listen.png" width="200">
  <img src="assets/screenshots/verse.png" width="200">
  <img src="assets/screenshots/translation.png" width="200">
</p>

## Built with

| Part | Tools |
| --- | --- |
| App | React Native, Expo (SDK 58), Expo Router, TypeScript |
| Chat backend | Supabase Edge Function (free plan) calling the Claude API |
| Fonts | Amiri Quran, Amiri, El Messiri, Cormorant Garamond |
| Design |pastel paintings from pinterest as backgrounds and app icon |

Planned and designed by me, built with the help of AI (Claude) for the code.

## Run it yourself

1. Install [Node.js](https://nodejs.org) (LTS) and the **Expo Go** app on your phone.
2. Clone and install:
   ```bash
   git clone https://github.com/zainabalqassab48-pixel/i-hear-you.git
   cd i-hear-you
   npm install
   ```
3. Start the app and scan the QR code with Expo Go:
   ```bash
   npx expo start -c
   ```
   If your phone can't connect, try `npx expo start -c --tunnel`.

Everything works now except **Talk**, which needs step 4.

4. Turn on **Talk** (optional):
   - Get a Claude API key from [console.anthropic.com](https://console.anthropic.com) (paid by usage; short chats cost very little).
   - In your Supabase project, deploy the function and save the key as a secret (the key never goes inside the app):
     ```bash
     npx supabase login
     npx supabase link --project-ref YOUR_PROJECT_ID
     npx supabase secrets set ANTHROPIC_API_KEY=sk-ant-...
     npx supabase functions deploy listen --no-verify-jwt
     ```
   - Copy `.env.example` to `.env` and add your Supabase project URL and **publishable** key, then restart with `npx expo start -c`.

## Project structure

| What | Where |
| --- | --- |
| Screens | `src/app/` (Expo Router: each file is a screen) |
| Feelings, verses and stories | `src/data.ts` |
| Feeling detection (Arabic + English keywords) | `src/lib/detect.ts` |
| Saved verses and settings (on the phone) | `src/lib/store.tsx` |
| AI listener (server) | `supabase/functions/listen/index.ts` |
| Arabic and English interface text | `src/lib/i18n.ts` |
| Colors and fonts | `src/theme.ts` |

## Before publishing

- Check every verse letter by letter against the Mushaf or [quran.com](https://quran.com).
- Have someone with religious knowledge review the stories.
- The English text is an approximate meaning, not the Quran itself.

## Roadmap

- [x] Feelings, verses, stories and translation
- [x] Saved verses
- [x] Talk with a gentle AI listener
- [ ] Recitation audio for each verse
- [ ] More verses for each feeling
- [ ] Daily verse notification

## License

MIT © Zainab Alqassab
