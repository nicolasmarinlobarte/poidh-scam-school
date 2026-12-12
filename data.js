/*
  Scam School — case data.
  Every person, company, phone number, and domain in this file is invented.
  Phone numbers use the reserved 555 range. Domains use the reserved
  .example suffix; the player email uses .invalid. No message contains
  a real link, a working phone number, or a real brand.
*/
window.SCAM_SCHOOL_CASES = [
  {
    id: 1,
    channel: "Social DM",
    kind: "dm",
    meta: [
      { label: "From", value: "@cinder_marcus" },
      { label: "Received", value: "Today, 9:12 PM" }
    ],
    context: "A direct message arrives from an account you don’t follow.",
    body: `<div class="dm-thread">
      <div class="dm-bubble">
        <p>Hey! I’m Marcus from Cinder &amp; Coin. We’re giving <strong>$2,000</strong> to the first 50 people who join our new wallet.</p>
        <p>To claim, <mark class="tell">send $200 in crypto</mark> to the address in my bio and we’ll send $2,000 straight back. Verified winners only.</p>
        <p><mark class="tell">Offer ends tonight</mark> — claim at <span class="fake-link">cinder-coin-giveaway.example</span>.</p>
      </div>
    </div>`,
    isScam: true,
    category: "Crypto giveaway",
    decisive: "You would have to send $200 in crypto before receiving anything.",
    summary: "A giveaway that asks you to send money first is not a giveaway. The huge return is the bait; the transfer is the scam. Crypto is digital money, and a crypto transfer is usually irreversible — once it leaves, it is gone.",
    flags: [
      "The prize requires a payment from you",
      "A guaranteed tenfold return",
      "A “first 50” deadline and a link",
      "A “verified” badge can be faked or bought"
    ],
    action: "Don’t send crypto or open the link. Block and report the account. If you already sent money, report it to the social platform and to the FTC and IC3 right away — crypto transfers are rarely reversible."
  },
  {
    id: 2,
    channel: "Text message",
    kind: "sms",
    meta: [
      { label: "From", value: "PARCELFOLD" },
      { label: "Received", value: "Today, 7:44 AM" }
    ],
    context: "You ordered a birthday gift online last week. The delivery timing is unclear.",
    body: `<div class="sms-thread">
      <div class="sms-bubble">
        <p>PARCELFOLD: We tried to deliver parcel <strong>PL-4471</strong> today. A <strong>$2.99</strong> redelivery fee is due before <mark class="tell">6:00 PM today</mark>, or the parcel returns to sender.</p>
        <p>Pay here: <span class="fake-link">parcelfold-fees.example/pay</span></p>
      </div>
      <p class="sms-stamp">Today, 7:44 AM</p>
    </div>`,
    isScam: true,
    category: "Fake delivery fee",
    decisive: "A $2.99 fee must be paid through a link before 6 PM today.",
    summary: "Delivery notices can be real, so check the order rather than the message. The tell here is the demand for a small payment through a link, with a same-day deadline. Those tiny fees are bait: the payment page is built to collect your card details.",
    flags: [
      "A payment link in a text message",
      "A tiny fee with a tight deadline",
      "A parcel number you cannot match to an order",
      "An unfamiliar web address"
    ],
    action: "Don’t tap the link. Open the shop’s app or website yourself and check the order there. If you still need to contact the delivery company, find its number yourself. A real delivery notice can wait while you verify it."
  },
  {
    id: 3,
    channel: "Browser pop-up",
    kind: "popup",
    meta: [
      { label: "Page", value: "system-check.example/alert" },
      { label: "Appeared", value: "Just now" }
    ],
    context: "You’re reading a news article when the page suddenly changes.",
    body: `<div class="popup-window">
      <div class="popup-bar">
        <span class="popup-dots" aria-hidden="true"><i></i><i></i><i></i></span>
        <span class="popup-address">system-check.example/alert</span>
      </div>
      <div class="popup-body">
        <p class="popup-kicker">⚠ System security alert</p>
        <p class="popup-headline">5 threats detected on this device</p>
        <p>Your personal files and banking details may be at risk. <mark class="tell">Do not close this window</mark> or restart your computer.</p>
        <p>Call our certified technicians now:</p>
        <p class="popup-number">(555) 010-8823</p>
        <p class="popup-fine">Have your payment card ready. system-check.example</p>
      </div>
    </div>`,
    isScam: true,
    category: "Tech-support scare",
    decisive: "The warning tells you to call a phone number and not to close the window.",
    summary: "Real security software does not lock your screen, tell you to phone a number, or ask for a card. This is a tech-support scam: the goal is to frighten you into letting a stranger control your computer, paying for a fake repair, or both. Once someone has control, they can see your files and accounts.",
    flags: [
      "A phone number inside a security warning",
      "An order not to close or restart",
      "“Certified technicians” you never contacted",
      "A request to pay, or to let them control your device"
    ],
    action: "Close the tab or window. Don’t call, don’t install anything, and don’t let anyone take control of your device. Use the security settings already on your device. If you need help, choose a repair shop yourself or contact support through a source you look up."
  },
  {
    id: 4,
    channel: "Email",
    kind: "email",
    meta: [
      { label: "Subject", value: "Remote personal assistant — $48/hr — start Monday" },
      { label: "From", value: "Fernhill & Vale <talent@fernhill-vale.example>" },
      { label: "To", value: "you@example.invalid" },
      { label: "Received", value: "Mon, 8:07 AM" }
    ],
    context: "You posted your résumé on a job board last month.",
    body: `<p>Hi Alex,</p>
      <p>I found your résumé on a job board and think you’d be a great fit for a remote personal assistant role. The pay is <strong>$48 per hour</strong>, about 15 hours a week.</p>
      <p><mark class="tell">No interview is needed</mark> — we hire from references. You can start Monday.</p>
      <p>We’ll mail you a check for <strong>$3,850</strong>. Deposit it, keep <strong>$450</strong> as your first week’s pay, and <mark class="tell">send the rest by wire transfer</mark> to our approved equipment vendor for your laptop and software.</p>
      <p>Reply with your home address and the name of your bank to get started.</p>
      <p class="email-sign">— Priya N., Talent Team<br><span class="fake-link">talent@fernhill-vale.example</span></p>`,
    isScam: true,
    category: "Fake job / fake check",
    decisive: "You would deposit a stranger’s check and wire most of it onward.",
    summary: "This is a fake-check scam. The check may look real, and your bank may even show the money at first. It can be reversed later, after you have wired the “vendor” share; then you owe the bank. Real employers do not send checks for equipment or ask you to move money.",
    flags: [
      "No interview before a job offer",
      "A check to buy equipment",
      "A wire transfer to a “vendor”",
      "A request for your address and bank name"
    ],
    action: "Don’t deposit the check, wire money, or send bank details. A real job does not ask you to move money. Verify the company through a website you find yourself, and never pay to get a job. If you already deposited it, call your bank using the number on your card."
  },
  {
    id: 5,
    channel: "Email",
    kind: "email",
    meta: [
      { label: "Subject", value: "Final notice: account closure in 24 hours" },
      { label: "From", value: "Brackenwater Savings <security@brackenwater-alerts.example>" },
      { label: "To", value: "you@example.invalid" },
      { label: "Received", value: "Tue, 7:02 AM" }
    ],
    context: "You have banked with Brackenwater Savings for years and use its app.",
    body: `<p>Dear Valued Customer,</p>
      <p>We detected unusual activity on your account. For your protection, your account will be <mark class="tell">permanently closed in 24 hours</mark> unless you verify your identity now.</p>
      <p>Verify at <span class="fake-link">brackenwater-secure-login.example/verify</span></p>
      <p>You will need your <mark class="tell">online banking password, full card number, and the six-digit code</mark> we text you.</p>
      <p class="email-sign">Brackenwater Savings · Security Team</p>`,
    isScam: true,
    category: "Phishing / account takeover",
    decisive: "The link asks for your password, card number, and a texted code all at once.",
    summary: "This is phishing: a fake login page wearing your bank’s name. Banks do not close accounts by email or ask you to type a password, full card number, and one-time code into a link. The threat is there to make you hurry past those facts.",
    flags: [
      "“Dear Valued Customer” — no name",
      "A 24-hour threat to close the account",
      "A login link in an email",
      "A request for your password and full card number"
    ],
    action: "Don’t use the link. Open the bank’s app, or type its address yourself, and check your account there. If you’re worried, call the number on the back of your card. Report the email, then delete it. If you entered details, call the bank immediately."
  },
  {
    id: 6,
    channel: "Phone call",
    kind: "call",
    meta: [
      { label: "Caller ID", value: "Brackenwater Savings — Fraud Dept." },
      { label: "Number", value: "+1 (555) 010-4471" },
      { label: "Time", value: "Today, 2:18 PM" }
    ],
    context: "Your phone rings. The caller ID shows Brackenwater’s fraud department.",
    body: `<div class="call-sheet">
      <p class="call-status">Incoming call · 00:41</p>
      <div class="transcript">
        <p><span class="speaker">Caller</span> Hi Alex, this is Dana from Brackenwater’s fraud team. We’re seeing a <strong>$412 charge</strong> at an electronics store on your card.</p>
        <p><span class="speaker">Caller</span> To stop it, I need to verify it’s you. I just sent a six-digit code to your phone. <mark class="tell">Read it back to me</mark> and I’ll cancel the charge.</p>
        <p><span class="speaker">Caller</span> Stay on the line — if you hang up, the charge will go through.</p>
      </div>
    </div>
    <div class="sms-alert">
      <p class="sms-alert-head">Text message · just now</p>
      <p><strong>BRACKENWATER:</strong> Your code is <strong>481-902</strong>. <mark class="tell">Never share this code.</mark> We will never call to ask for it.</p>
    </div>`,
    isScam: true,
    category: "Verification-code theft",
    decisive: "The caller asks you to read back a code that the real bank says never to share.",
    summary: "The six-digit code is the last lock on your account. The caller may already have your password and be trying to finish a password reset. Caller ID can be faked, and “stay on the line” is there to stop you checking with the bank yourself.",
    flags: [
      "A request for a verification code",
      "A charge that must be stopped right now",
      "“Stay on the line”",
      "A caller ID that can be faked"
    ],
    action: "Hang up. Call the number on the back of your card, or open the bank’s app. Never read a code to anyone — not a banker, not the police, not a relative. If you shared it, call your bank immediately and change your password."
  },
  {
    id: 7,
    channel: "Marketplace",
    kind: "market",
    meta: [
      { label: "From", value: "K. Doyle" },
      { label: "Received", value: "Today, 1:26 PM" },
      { label: "Listing", value: "Touring bicycle · $180" }
    ],
    context: "You listed a touring bicycle for $180 on a local marketplace this morning.",
    body: `<div class="listing-card">
      <p class="listing-kicker">Your listing</p>
      <p class="listing-title">Touring bicycle <span class="listing-price">$180</span></p>
      <p class="listing-meta">Pickup in town · Listed this morning</p>
    </div>
    <div class="market-thread">
      <p class="market-label">New message from K. Doyle</p>
      <div class="dm-bubble">
        <p>Hi, I’ll take the bike. I’m out of town, so my mover will collect it.</p>
        <p>I’ve sent <strong>$300</strong> through Tallypost — $180 for the bike and <strong>$120 for the mover</strong>. You’ll get a payment email.</p>
        <p><mark class="tell">Please send the $120 mover fee</mark> once the payment shows. The rest is yours.</p>
      </div>
      <div class="quoted-email">
        <p class="quoted-head">Tallypost &lt;notice@tallypost-notice.example&gt;</p>
        <p><strong>Payment of $300 is on hold.</strong> To release it, <mark class="tell">send $120 in gift cards</mark> to the mover. The fee is fully refundable.</p>
      </div>
    </div>`,
    isScam: true,
    category: "Marketplace overpayment",
    decisive: "You would send $120 in gift cards to unlock a payment that does not exist.",
    summary: "The overpayment is the bait. The payment email is not from the marketplace; it is a fake notice, likely sent by the scammer. There is no $300 waiting for you — only the $120 they want you to send. Paying a fee to release money is never how a real sale works.",
    flags: [
      "An offer above your asking price",
      "A mover you cannot meet or check",
      "A payment that exists only in an email, not in the app",
      "A refundable fee paid in gift cards"
    ],
    action: "Stay inside the marketplace’s messaging and payment system. Never pay a fee to receive money, and don’t accept overpayment. Sell in person when you can. Check your balance in your bank’s app, never in an email or screenshot. Report the buyer to the platform."
  },
  {
    id: 8,
    channel: "Email",
    kind: "email",
    meta: [
      { label: "Subject", value: "Your order F-2841 has shipped" },
      { label: "From", value: "Fernwood & Loom <orders@fernwoodloom.example>" },
      { label: "To", value: "you@example.invalid" },
      { label: "Received", value: "Thu, 10:14 AM" }
    ],
    context: "Three days ago, you ordered a $39 coffee grinder from Fernwood & Loom using the shop’s app.",
    body: `<p>Hi Alex,</p>
      <p>Good news — order <strong>F-2841</strong> has shipped.</p>
      <p>1 × Burr coffee grinder — <strong>$39.00</strong><br>Shipping to the address on your account.</p>
      <p><mark class="safe-detail">Nothing to do.</mark> You can follow the delivery from your account page in our app.</p>
      <p>Questions? Reply to this email or call the shop at <span class="fake-phone">(555) 010-3348</span>.</p>
      <p class="email-sign">— Fernwood &amp; Loom<br><span class="fake-link">orders@fernwoodloom.example</span></p>`,
    isScam: false,
    category: "Legitimate order update",
    decisive: "It matches an order you placed and asks nothing of you.",
    summary: "This one is legitimate. It names the order, item, and amount you know, and it asks you to do nothing. There is no link, no payment request, and no urgency. That combination is what makes it safe — not the logo or the polite tone.",
    flags: [
      "The order, item, and price match your records",
      "No link or attachment",
      "No request for money, passwords, or codes",
      "No deadline or threat"
    ],
    action: "No action is needed. If you want to check, open the shop’s app yourself. Stay careful: a real company can still be impersonated. The safe habit is to verify through a path you choose, never one supplied by the message."
  },
  {
    id: 9,
    channel: "Social DM",
    kind: "dm",
    meta: [
      { label: "From", value: "Daniel Rhodes · @daniel.rhodes.photos" },
      { label: "Received", value: "Today, 6:44 AM" }
    ],
    context: "You met “Daniel” in an online photography group eight weeks ago. You message every day but have never met or video-called.",
    body: `<div class="dm-thread">
      <div class="dm-bubble">
        <p>My love, I’m so sorry to ask this. I’m at the airport in Valdoria, finally on my way to see you. Customs says I need to pay a <strong>$900 fine</strong> before I can board, and my cards are frozen.</p>
        <p><mark class="tell">Can you buy four $225 gift cards</mark> and send me the codes? I’ll pay you back the moment I land.</p>
        <p><mark class="tell">Please don’t tell your family</mark> — they’ll worry, and I’m embarrassed. I need you.</p>
      </div>
    </div>`,
    isScam: true,
    category: "Romance scam",
    decisive: "A crisis that must be solved with gift cards — and kept secret.",
    summary: "Romance scams are patient. Weeks of attention build trust, then a sudden emergency makes helping feel obvious. The gift-card request and the secrecy are the decisive signs. No real emergency is paid with gift cards, and no one who cares for you needs you to hide it.",
    flags: [
      "You have never met in person",
      "A crisis timed just before a visit",
      "Payment by gift cards",
      "“Don’t tell your family”"
    ],
    action: "Stop sending money, and don’t share any gift-card codes. Tell someone you trust. Report the profile to the platform and the scam to the FTC and IC3. If you sent gift cards, call the issuer immediately — they may be able to freeze unused funds. This is not your fault."
  },
  {
    id: 10,
    channel: "Voicemail transcript",
    kind: "voicemail",
    meta: [
      { label: "From", value: "Unknown number · +1 (555) 010-7719" },
      { label: "Received", value: "Today, 11:40 PM" },
      { label: "Length", value: "0:38" }
    ],
    context: "Your grandson Tyler lives two hours away. At 11:40 PM, you get a voicemail from a number you don’t recognize.",
    body: `<div class="voicemail-card">
      <div class="voicemail-head">
        <span>Voicemail transcript · 0:38</span>
        <span class="voicemail-time">11:40 PM</span>
      </div>
      <svg class="waveform" viewBox="0 0 240 32" aria-hidden="true" focusable="false">
        <rect x="0" y="12" width="4" height="8"></rect>
        <rect x="10" y="6" width="4" height="20"></rect>
        <rect x="20" y="2" width="4" height="28"></rect>
        <rect x="30" y="10" width="4" height="12"></rect>
        <rect x="40" y="8" width="4" height="16"></rect>
        <rect x="50" y="0" width="4" height="32"></rect>
        <rect x="60" y="12" width="4" height="8"></rect>
        <rect x="70" y="6" width="4" height="20"></rect>
        <rect x="80" y="4" width="4" height="24"></rect>
        <rect x="90" y="12" width="4" height="8"></rect>
        <rect x="100" y="8" width="4" height="16"></rect>
        <rect x="110" y="2" width="4" height="28"></rect>
        <rect x="120" y="10" width="4" height="12"></rect>
        <rect x="130" y="6" width="4" height="20"></rect>
        <rect x="140" y="12" width="4" height="8"></rect>
        <rect x="150" y="4" width="4" height="24"></rect>
        <rect x="160" y="10" width="4" height="12"></rect>
        <rect x="170" y="6" width="4" height="20"></rect>
        <rect x="180" y="2" width="4" height="28"></rect>
        <rect x="190" y="12" width="4" height="8"></rect>
        <rect x="200" y="8" width="4" height="16"></rect>
        <rect x="210" y="4" width="4" height="24"></rect>
        <rect x="220" y="10" width="4" height="12"></rect>
        <rect x="230" y="6" width="4" height="20"></rect>
      </svg>
      <blockquote>
        <p>“It’s me — Tyler. I’m okay, but I was in an accident. I’m at the police station and they say I need <strong>$2,400</strong> for a lawyer tonight.”</p>
        <p>“My phone is broken, so <mark class="tell">this is my friend’s number</mark>. <mark class="tell">Please don’t call Mom</mark> — she’ll panic. A courier is coming to your house. Please hurry.”</p>
      </blockquote>
      <p class="transcript-note">Transcript of a simulated voicemail. No audio is stored or played.</p>
    </div>`,
    isScam: true,
    category: "AI voice clone / deepfake",
    decisive: "A panicked demand for cash by courier — with a new number and a plea for secrecy.",
    summary: "Scammers can use AI to imitate a familiar voice from a short clip found online. The panic, secrecy, unfamiliar number, and cash courier are the real tells. A voice — even a perfect one — is not proof. AI can also fake a face and voice on a video call, so a familiar face on a screen is not proof either. It could still be a real emergency, so verify through a channel you already trust.",
    flags: [
      "A sudden accident and a money demand",
      "“Please don’t call Mom” — secrecy",
      "An unfamiliar number",
      "Cash handed to a courier at night"
    ],
    action: "Hang up and call Tyler on the number already in your phone. If he doesn’t answer, call another family member. No legitimate lawyer or court sends a cash courier at midnight. Agree on a family code word before you need one. If you sent money, call your bank and the police, and report it to IC3."
  }
];
