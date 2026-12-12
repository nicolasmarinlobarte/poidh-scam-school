# Scam School

**A ten-case field test in spotting modern scams.** Read a simulated message, decide whether it is a scam or legitimate, and get a plain-English explanation of the decisive red flag (or safe signal) and the safe next move. At the end: a score, a rank, a share text that contains only the score and rank, and a practical checklist to keep.

Free, mobile-friendly, and self-contained. No account, no timer, no tracking, no third-party requests.

Built for the poidh bounty [“Build the best AI scam detection game” — #1586](https://poidh.xyz/base/bounty/1586).

---

## Play it

Open `index.html` directly in a modern browser, or serve the folder locally:

```sh
python3 -m http.server 8000
# then open http://localhost:8000
```

No build step. No package install. No CDN. The page loads only `styles.css`, `data.js`, and `app.js` from its own folder.

## The ten cases

The cases get harder as they go, and one of them is legitimate.

| # | Channel | Pattern | Decisive clue |
|---|---------|---------|---------------|
| 1 | Social DM | Crypto “giveaway” | You must send crypto before receiving anything. |
| 2 | SMS | Fake delivery fee | A tiny fee demanded by link before a same-day deadline. |
| 3 | Browser pop-up | Tech-support scare | A warning tells you to call a number and not close the window. |
| 4 | Email | Fake job / fake check | You would deposit a stranger’s check and wire most of it onward. |
| 5 | Email | Phishing / account takeover | A “bank” link asks for your password, full card number, and texted code. |
| 6 | Phone call | Verification-code theft | The caller asks you to read back a six-digit code. |
| 7 | Marketplace | Overpayment / fake payment | You would send gift cards to unlock a payment that does not exist. |
| 8 | Email | Legitimate order update | It matches an order you placed and asks nothing of you. |
| 9 | Social DM | Romance scam | A crisis must be solved with gift cards and kept secret. |
| 10 | Voicemail transcript | AI voice clone / deepfake | A panicked demand for cash by courier, from a new number, with secrecy. |

After each answer the game highlights the relevant line in the simulated message, names the decisive red flag (or safe signal), explains why the pattern works, and gives the safe action. Case 8 is deliberately legitimate: the lesson is not “everything is a scam,” but “verify through a path you choose.”

## Privacy and safety

- All people, companies, phone numbers, and domains are fictional. Phone numbers use the reserved 555 range; message domains use the reserved `.example` suffix, and the player email uses the reserved `.invalid` suffix.
- Simulated messages contain no clickable links and no working phone numbers. The page’s outbound links are the required poidh bounty link and the official FTC/IC3 reporting pages in the final checklist.
- No analytics, cookies, local storage, third-party requests, web fonts, or external images. Outbound links are user-initiated; nothing is loaded from another domain by the page itself. The score exists only in the open tab.
- Share text is exactly the score and rank, for example: `Score: 8/10 · Rank: Senior Sleuth.` The web-share sheet may separately attach the page URL; no answers, browsing data, or personal details are included. Copying the score copies that same score-and-rank sentence.
- The practical checklist tells players to slow down, verify through the official app or site they already use, never share verification codes, hang up and call back on a number they find themselves, question hard-to-reverse payments, break secrecy, verify a familiar voice through another channel, and report to the FTC/IC3.

## Where the scam guidance comes from

The debriefs and checklist are original wording based on widely published consumer-protection guidance, chiefly:

- **U.S. Federal Trade Commission (FTC) consumer advice** on phishing, gift-card scams, fake checks, romance scams, tech-support scams, and one-time codes: <https://consumer.ftc.gov/scams>
- **FBI Internet Crime Complaint Center (IC3)** on reporting fraud and on impersonation/voice-cloning schemes: <https://www.ic3.gov/>
- **CISA, “Secure Our World”** on verifying unexpected messages and using multi-factor authentication carefully: <https://www.cisa.gov/secure-our-world>

No real-world statistics are invented or cited in the guidance; every figure in a simulated message is fictional. The scenarios are fictional composites, not reproductions of real messages. The guidance is general education, not legal or financial advice. If money has just been sent, contact the bank immediately; then report to the FTC at `reportfraud.ftc.gov` and IC3 at `ic3.gov`. In an immediate emergency, contact local services.

## Accessibility and design

- Large type (18 px message body at the small end), high-contrast ink-on-paper palette, and buttons at least 56 px tall (68 px for the two verdict buttons).
- No timer, no hover-only controls, no drag gestures, and no reliance on color alone: verdicts use words, symbols, and stamps.
- Responsive from 320 px upward with no horizontal scrolling; one-column case layout on phones.
- Keyboard operable; focus moves to the question, the debrief, and the final report as the game advances. The two answer buttons are ordinary buttons.
- Respects `prefers-reduced-motion`: the stamp and other motion are disabled.
- System fonts only, deliberately chosen: a serif for the dossier voice, a humanist sans for reading, and a monospace for case metadata. No Inter, no Roboto, no webfonts.

## Files

```
index.html        the whole page shell and all three screens
styles.css        the case-file / field-report design system
data.js           the ten fictional case files and debrief copy
app.js            game flow, scoring, focus management, sharing
og.png            1200 × 630 Open Graph image (Pillow-generated)
tools/make_og.py  optional regenerator for og.png (not needed to play)
LICENSE           MIT License
README.md         this file
```

The OG image references the poidh bounty and is wired into the Open Graph and Twitter card meta tags. For social previews on a real domain, set `og:image` and `twitter:image` to the absolute URL of `og.png` (for example `https://your-site.example/og.png`); the included relative path keeps the folder portable.

Regenerate it with Pillow and the DejaVu fonts if desired:

```sh
python3 tools/make_og.py
```

## Bounty

- Bounty: [Build the best AI scam detection game — poidh #1586](https://poidh.xyz/base/bounty/1586)
- License: MIT — see [LICENSE](LICENSE). Copyright (c) 2026 the project authors.
- The game is entirely client-side and can be hosted on any static host or opened locally.
