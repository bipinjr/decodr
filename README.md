<div align="center">

<a href="https://decodr-in.vercel.app"><img src="docs/art/header.svg" width="100%" alt="DECODR reads a scam text, underlines each trick and stamps it SCAM, 100 out of 100" /></a>

<br/>

<a href="https://decodr-in.vercel.app"><img src="https://img.shields.io/badge/▶_Try_it_live-decodr--in.vercel.app-ff1f2d?style=for-the-badge" alt="Live site" /></a>
<a href="https://decodr-in.vercel.app/extension"><img src="https://img.shields.io/badge/Chrome_·_Firefox-Extension-4285f4?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Browser extension" /></a>

<img src="https://img.shields.io/website?url=https%3A%2F%2Fdecodr-in.vercel.app&up_message=online&down_message=offline&label=site&style=flat-square" alt="Site status" />
<img src="https://img.shields.io/github/last-commit/bipinjr/decodr?style=flat-square&color=ff1f2d" alt="Last commit" />
<img src="https://img.shields.io/github/languages/top/bipinjr/decodr?style=flat-square&color=3178c6" alt="Top language" />
<img src="https://img.shields.io/github/stars/bipinjr/decodr?style=flat-square&color=f59e0b" alt="Stars" />

**Paste a suspicious message. Get a verdict, every trick named, and what to do next.**<br/>
**Already paid? DECODR writes your cybercrime complaint and bank message.**

[Problem](#-the-problem) · [Watch it work](#-watch-it-work) · [Case file](#-already-paid-get-a-case-file) · [Teams](#-team-desk-for-small-businesses) · [Everywhere](#-one-brain-five-places-to-meet-it) · [How it decides](#-how-a-verdict-is-made) · [Accuracy](#-accuracy-we-publish-our-mistakes) · [Run it](#-run-it-locally) · [Deploy](#-deploy-your-own) · [Research](#-research)

</div>

> [!NOTE]
> **At a glance.** A web app, a Chrome and Firefox extension, an Android app and a Telegram bot that share one scam checker. A rule engine answers at once, **Claude** reads the message, and **Stripe** (test mode) runs the plan for small businesses. The free checker stays free, with no sign-up.

## 🚨 The problem

> [!IMPORTANT]
> Indians filed **65.89 lakh** cyber-fraud complaints from 2021 to 2025 and lost **₹55,050 crore**: the Home Ministry's figures in the Lok Sabha, July 2026.

Most of it starts with **one message**: a fake KYC alert, a "digital arrest" call, a task-job offer, a "receive your refund" QR code. Spam filters say *spam* or nothing at all. They never tell people **why** a message is a trap, so the next one works too.

Reporting fast **does** work. The 1930 helpline saved **₹11,158 crore** up to 30 June 2026. DECODR gets people to that point in seconds, before they tap.

## 🎬 Watch it work

<table>
<tr>
<th width="33%">🌐 Web: the guide runs the demo</th>
<th width="33%">📱 Android: a scam SMS, decoded</th>
<th width="34%">🧩 Extension: phishing blocked</th>
</tr>
<tr>
<td align="center" valign="top"><img src="docs/screens/guide-demo.gif" width="250" alt="The web guide types a scam, red flags light up, the verdict appears" /></td>
<td align="center" valign="top"><img src="docs/screens/app-demo.gif" width="230" alt="The Android app checks a fake electricity-cut SMS and returns SCAM 80" /></td>
<td align="center" valign="top"><img src="docs/screens/ext-demo.gif" width="300" alt="The extension stops a look-alike SBI site before it loads" /></td>
</tr>
<tr>
<td valign="top"><sub>Three steps on first visit. Each one spotlights a real feature, then <b>uses it while you watch</b>: types a scam, flips languages, decodes it. Skip is always one tap away.</sub></td>
<td valign="top"><sub>Recorded on a real phone (Vivo V2239). One tap on a demo SMS, and DECODR names the trick: a fake power-cut threat to make you call a "lineman".</sub></td>
<td valign="top"><sub><code>sbi-kyc-update.xyz</code> never loads. The warning names the bank it imitates and why, with "Open anyway" tucked behind a fold.</sub></td>
</tr>
</table>

<img src="docs/screens/verdict.png" alt="A verdict: SCAM, 100 out of 100, fake KYC, with seven tricks named" />
<sub>This one is from the rules alone. With an AI key, it also explains each trick in a sentence.</sub>

> [!TIP]
> **Every check returns the same five things:**
> 🟥 a verdict (*Scam* · *Be careful* · *Looks genuine*, or *Not sure* when no AI could read it) with a **0–100 risk score** ·
> 🖍️ the message **marked in red pen** where it does damage ·
> 🧠 each trick **named and mapped** to one of the 7 scam principles (Stajano & Wilson, 2011) ·
> 🎯 **what to do now** (call 1930, report at cybercrime.gov.in) plus one lesson for next time ·
> 🗣️ all of it in **15 Indian languages**, with read-aloud and *Warn my family on WhatsApp*.

## 🧾 Already paid? Get a case file

<img src="docs/screens/case-file.png" alt="The case file: steps to take first on the left, a complaint for cybercrime.gov.in and a bank message on the right" />
<sub>The fixed form, which you get even when no AI is available. With Claude on, both messages are written from your answers.</sub>

Most scam checkers stop at "this is a scam". Under every warning, DECODR asks what happened and helps with the next ten minutes:

1. **Tick what happened:** opened the link, shared an OTP, sent money, installed an app.
2. **See what to do first:** fixed steps, in order, starting with 1930. They never wait for an AI.
3. **Copy two messages:** a complaint for cybercrime.gov.in and one for the bank, written by Claude from your own answers.

> [!IMPORTANT]
> Facts you didn't give stay as **[blanks]**. Any phone number or website that wasn't in your own message is **removed in code**, because a made-up helpline is how the next scam starts. You file it yourself, and nothing is stored.

## 👥 Team desk for small businesses

<img src="docs/screens/team-desk.png" alt="The Team desk with five messages scored by the free rule check" />
<sub>The free rule check on five sample messages: three flagged, the real OTP and the delivery PIN left alone.</sub>

Staff forward the odd invoice, "new bank details" and "CEO needs gift cards" messages to one person. The Team desk ([/teams](https://decodr-in.vercel.app/teams)) checks up to **25 at once**.

| | Free | Team plan |
|---|---|---|
| Score every message with the rule engine | ✅ | ✅ |
| Claude explains each verdict | | ✅ |
| One warning to forward to the whole team | | ✅ |
| Price | ₹0 | ₹499 a month, **Stripe test mode only** |

There are no accounts. Stripe is the only record of who has paid: a signed cookie holds the Stripe customer number, and the app asks Stripe at most once a minute. A live Stripe key is refused in code, so a demo can't take real money.

## 📱 One brain, five places to meet it

Scams arrive everywhere, so DECODR is there too. Every surface below uses the same rule engine and AI.

### Android app

<table>
<tr>
<td align="center" width="25%"><img src="docs/screens/app-home.png" width="200" alt="App home" /><br/><sub><b>Home:</b> check what you copied, or try a live demo</sub></td>
<td align="center" width="25%"><img src="docs/screens/app-guide.png" width="200" alt="App guide" /><br/><sub><b>Built-in guide</b> with live demos and a countdown</sub></td>
<td align="center" width="25%"><img src="docs/screens/app-verdict.png" width="200" alt="App verdict" /><br/><sub><b>Verdict</b> for a fake electricity-cut SMS</sub></td>
<td align="center" width="25%"><img src="docs/screens/app-guard.png" width="200" alt="Link guard" /><br/><sub><b>Link guard:</b> a tapped phishing link stopped before it opens</sub></td>
</tr>
</table>

| Feature | How it works |
|---|---|
| 🛡️ **Link guard** | DECODR can be set as the phone's browser. Every link tapped in SMS, WhatsApp or email passes through it first. Links on the **149,000+ known phishing sites** list, or with look-alike bank or brand names, are stopped with the reasons. Safe links go straight on to Chrome. Works **offline**. |
| 🖼️ **Share → Check with DECODR** | Share a gallery screenshot, a chat or an SMS from any app. Text select → *Check with DECODR* works too. |
| 💬 **SMS watch** | Incoming SMS are scored on the phone. A notification appears only for risky ones, and genuine OTPs never leave the device. |

<sub>For Android 8 and later. Build it for your own site with <code>android/build.sh</code>; the steps are under <b>Run it locally</b>.</sub>

### Browser extension (Chrome, Edge, Brave, Firefox and Firefox for Android)

<table>
<tr>
<td width="68%"><img src="docs/screens/ext-warning.png" alt="Extension warning page" /></td>
<td width="32%" align="center"><img src="docs/screens/ext-popup.png" width="240" alt="Extension popup" /></td>
</tr>
</table>

- 🚫 **149,000+ known phishing domains preloaded** (OpenPhish + Phishing Army), blocked **before the page loads**, even offline
- 🔄 **Live OpenPhish feed** refreshed every 30 minutes on top of that
- 🎭 **Look-alike detection**: `sb1`, `paypa1`, `hdfc-netbanking.xyz`, punycode, `@` tricks, raw IPs
- ↪️ **Redirect chains**: it judges where a link *lands*, not where it starts
- 🖱️ Right-click any link, text or QR image → *Check with DECODR*

### Web app · Telegram bot · Scam Radar

<table>
<tr>
<td width="50%"><img src="docs/screens/home.png" alt="Home page" /><br/><sub><b>Home page:</b> check a message, a voice note, a screenshot, a link or a QR code</sub></td>
<td width="50%"><img src="docs/screens/link.png" alt="Link check result" /><br/><sub><b>Link check:</b> every redirect opened for you, and the page seen as a scanner and as a phone</sub></td>
</tr>
</table>

| Surface | What it does |
|---|---|
| 🎙️ **Voice** | Record a call on speaker or upload a voice note. Whisper transcribes it, then it is checked; this catches cloned-voice "relative in trouble" calls. |
| 📸 **Screenshot** | Text is read on the device (Tesseract), and any QR code inside is decoded and checked too. |
| 🔗 **Link unmasker** | Follows every redirect hop and loads the page twice, as a scanner and as a phone, to catch **cloaked** phishing pages. |
| 💸 **UPI QR checker** | Warns when a "receive your refund" QR code actually **sends** money. |
| 🤖 **Telegram bot** | Forward any message, screenshot or voice note and get the verdict as a reply. Connect your own bot with the steps below. |
| 📡 **Scam Radar** (`/radar`) | Phone numbers, OTPs, account numbers, emails and UPI IDs are stripped **before** saving. Genuine messages are never stored. |

## 🧠 How a verdict is made

```mermaid
flowchart LR
    A["📩 Message · link · QR<br/>screenshot · voice"] --> B{"Input"}
    B -- voice --> W["Whisper<br/>transcribe"]
    B -- image --> O["On-device OCR<br/>+ QR decode"]
    B -- link --> U["Unmasker<br/>redirects + cloaking"]
    W --> R
    O --> R
    U --> R
    B -- text --> R["⚙️ Rule engine<br/>EN + Hindi patterns"]
    R --> AI["🧠 AI forensics<br/>Claude, then Groq gpt-oss"]
    AI --> M["⚖️ Blend<br/>rules can only raise risk"]
    M --> V["🟥 Verdict + tricks<br/>+ what to do, 15 languages"]
    M -. scam only, redacted .-> RD[("📡 Scam Radar<br/>Supabase")]
```

1. **Rule engine** ([`src/lib/signals.ts`](src/lib/signals.ts)): deterministic English and Hindi patterns for urgency, threats, OTP/PIN requests, fake KYC, police impersonation, short links, throwaway domains, and brands linking to the wrong site.
2. **AI forensics** ([`src/lib/check.ts`](src/lib/check.ts)): Claude (or a Groq-hosted model when there is no Claude key) reads the message as **untrusted data**, quotes each trick and tags its principle. A message that tries to instruct the AI is itself flagged as a trick.
3. **Blend:** `risk = max(ai, 0.7·ai + 0.3·rules)`, so rules can raise the score but never lower it. If the AI is down, the rule engine still answers.

> [!TIP]
> **Fails safe, not silent.** No AI key, or the daily limit is used up? The rule engine still answers, and it never calls a message genuine on its own: a low score reads *Not sure*. The extension and the Android link guard work with no network at all.

### What Claude does here

| Where | Job | If Claude can't answer |
|---|---|---|
| Message check | Reads the text as untrusted data, quotes each trick, returns strict JSON | Groq model, then the rules |
| Screenshot | Reads pictures sent from the Android app or the Telegram bot. The web app reads them on your device | Groq vision model |
| Case file | Writes the complaint and the bank message | A fixed form with your answers filled in |
| Team report | One call for the whole batch | The rule engine's sorting stays |

**Spending brakes:** one visitor gets 10 Claude calls a minute and 60 a day, and each server stops at `CLAUDE_DAILY_MAX` (250 units) a day. Serverless copies count separately, so prepaid credit with auto-reload off is the only hard limit.

Claude was also used as a coding assistant while building this.

## 🎯 Accuracy: we publish our mistakes

<img align="right" src="docs/screens/accuracy.png" width="46%" alt="Accuracy page" />

We ran **60 labelled messages** (30 written on scam patterns seen in India, 30 on genuine bank, OTP, delivery and family messages) through the whole check. Every right and wrong answer is listed at **[/accuracy](https://decodr-in.vercel.app/accuracy)**.

| Metric | Result |
|---|---|
| **Overall accuracy** | **96.7 %** (58 / 60) |
| **Scams caught** | **30 / 30** (100 % recall) |
| **Precision** | 93.8 % |
| **False alarms** | 2, both rated *Be careful*, never *Scam* |

> [!WARNING]
> Measured on 12 December 2026 with `gpt-oss-120b`, not with Claude. The set hasn't been run with Claude yet, so these numbers say nothing about Claude.

Rerun it yourself: `node scripts/eval.mjs http://localhost:3000`. Test checks are never saved to the Radar.

<br clear="right"/>

## 🛠️ Tech stack

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js_15-000?style=for-the-badge&logo=nextdotjs)
![React](https://img.shields.io/badge/React_19-20232a?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-3178c6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind_4-0f172a?style=for-the-badge&logo=tailwindcss)
![Claude](https://img.shields.io/badge/Claude-d97757?style=for-the-badge&logo=claude&logoColor=white)
![Stripe](https://img.shields.io/badge/Stripe-635bff?style=for-the-badge&logo=stripe&logoColor=white)
![Groq](https://img.shields.io/badge/Groq-f55036?style=for-the-badge)
![Supabase](https://img.shields.io/badge/Supabase-1c1c1c?style=for-the-badge&logo=supabase)
![Android](https://img.shields.io/badge/Android-3ddc84?style=for-the-badge&logo=android&logoColor=white)
![Chrome MV3](https://img.shields.io/badge/Chrome_MV3-4285f4?style=for-the-badge&logo=googlechrome&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000?style=for-the-badge&logo=vercel)

</div>

**AI:** Claude Opus 5.6 → gpt-oss-120b → gpt-oss-20b → rule engine · Whisper large v3 turbo · vision model &nbsp;|&nbsp; **Threat intel:** OpenPhish, Phishing Army, Google Safe Browsing, URLhaus, MalwareBazaar (each optional) &nbsp;|&nbsp; **On device:** Tesseract.js, jsQR

## 🚀 Run it locally

```bash
git clone https://github.com/bipinjr/decodr.git && cd decodr
npm install
cp .env.example .env.local     # add ANTHROPIC_API_KEY or GROQ_API_KEY
npm run dev                    # http://localhost:3000
```

<details>
<summary><b>💳 Stripe test mode, with no Stripe account</b></summary>

```bash
stripe sandbox create --email you@example.com --non-interactive
```

Put the `secret_key` it prints in `STRIPE_SECRET_KEY`. A sandbox made this way lasts 7 days unless you claim it. Pay with card `4242 4242 4242 4242`, any future date, any CVC. Prices are set in `src/lib/plan-core.ts`, so there is nothing to create in a dashboard.
</details>

<details>
<summary><b>📡 Scam Radar database (Supabase)</b></summary>

Run `supabase/schema.sql` once in the Supabase SQL editor, then set `SUPABASE_URL` and `SUPABASE_KEY`. Without it, the Radar keeps reports in server memory.
</details>

<details>
<summary><b>🤖 Telegram bot</b></summary>

1. Create a bot with @BotFather and put its token in `TELEGRAM_BOT_TOKEN`.
2. Put any long random string in `TELEGRAM_WEBHOOK_SECRET`.
3. Deploy, then register the webhook once:

```bash
curl "https://api.telegram.org/bot<TOKEN>/setWebhook" \
  -d "url=https://<your-domain>/api/telegram" -d "secret_token=<SECRET>"
```

Requests without the right secret are refused.
</details>

<details>
<summary><b>🧩 Browser extension</b></summary>

```bash
node scripts/build-blocklist.mjs                                  # refresh the 149k preloaded phishing list
node scripts/build-firefox.mjs && node scripts/pack-extension.mjs # zips in public/downloads/
```

Chrome: `chrome://extensions` → Developer mode → **Load unpacked** → the `extension/` folder.
</details>

<details>
<summary><b>📱 Android app</b></summary>

```bash
node scripts/build-blocklist.mjs                 # also writes android/assets/known-phishing.txt
bash android/build.sh https://your-site.example  # plain SDK tools, no Gradle
```

The build runs the on-phone rule checks first and refuses to package if any fail.
</details>

<details>
<summary><b>✅ Tests</b></summary>

```bash
node --experimental-strip-types scripts/check-signals.mts
node --experimental-strip-types scripts/check-bot.mts
node --experimental-strip-types scripts/check-qr.mts
node --experimental-strip-types scripts/check-redact.mts
node --experimental-strip-types scripts/check-paid.mts
npx next build && node scripts/check-app.mjs   # Claude + Stripe flows against local stand-ins, no keys needed
node scripts/smoke.mjs http://localhost:3000   # end-to-end against a running server
node scripts/eval.mjs http://localhost:3000    # 60-message accuracy run
```
</details>

## ☁️ Deploy your own

1. Import this repository on [Vercel](https://vercel.com/new). No build settings to change.
2. Add the keys you have under **Settings > Environment Variables**, then redeploy.
3. Run `node scripts/smoke.mjs https://your-site.example` against it.

| Key | Turns on | Needed? |
|---|---|---|
| `ANTHROPIC_API_KEY` | Claude: checks, screenshots, case files, team reports | Recommended |
| `GROQ_API_KEY` | Voice notes, and the backup reader | Recommended |
| `STRIPE_SECRET_KEY` | The Team plan. Test keys only | Optional |
| `SUPABASE_URL`, `SUPABASE_KEY` | A Scam Radar that keeps its reports | Optional |
| `CLAUDE_DAILY_MAX`, `CLAUDE_MODEL` | A lower or higher daily limit, another Claude model | Optional |
| `TELEGRAM_BOT_TOKEN`, `TELEGRAM_WEBHOOK_SECRET` | The Telegram bot | Optional |
| `SAFE_BROWSING_KEY`, `ABUSECH_KEY` | Extra link and file checks | Optional |

With no keys at all, the site still runs on the rule engine.

<details>
<summary><b>📁 What's in the repo</b></summary>

```
src/app/            pages and API routes (check, share, teams, radar, accuracy)
src/components/     the checker, result, case file and Team desk
src/lib/            signals (rules), check + claude (AI), casefile, team, plan (Stripe), budget (limits), radar
extension/          Chrome MV3 extension, also built for Firefox
android/            native Android app in Java, built without Gradle
supabase/           Scam Radar schema
scripts/            tests, accuracy run, extension and blocklist builders
```
</details>

## 🔒 Privacy by design

- 📵 Screenshots are read **on the device** (the Telegram bot and Android app read them on the server).
- 🤖 Text you check goes to the AI provider (Claude, or Groq as backup) to be read.
- ✂️ Only *Scam* or *Be careful* verdicts reach the Radar, and only after phone numbers, OTPs, account numbers, emails and UPI IDs are stripped.
- 🧱 Link checks refuse private and internal addresses.
- 🔑 No accounts and no ads.

## 📚 Research

- Stajano, F. & Wilson, P. (2011). *Understanding scam victims: seven principles for systems security.* Communications of the ACM 54(3).
- Roozenbeek et al. (2022). *Psychological inoculation improves resilience against misinformation on social media.* Science Advances 8(34): explaining the trick builds resistance to the next one.
- MHA replies in the Lok Sabha, Jul–Aug 2026: 65.89 lakh complaints and ₹55,050 crore lost (2021–2025); ₹11,158 crore saved via 1930 (to 30 June 2026).

---

<div align="center">

### Lost money? Call **1930** now, or report at **[cybercrime.gov.in](https://cybercrime.gov.in)**

<sub>DECODR gives guidance, not a guarantee.</sub>

</div>
