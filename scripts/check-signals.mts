// Self-check for the rule engine. Run: node --experimental-strip-types scripts/check-signals.mts
import assert from "node:assert/strict";
import { detectSignals, findMatches, ruleScore } from "../src/lib/signals.ts";

const scam = "Dear SBI customer, your account will be BLOCKED today. Update KYC: http://sbi-kyc-update.xyz/verify or call 9876543210";
const hits = findMatches(scam).map((m) => scam.slice(m.start, m.end));
assert.ok(hits.some((h) => h.includes("sbi-kyc-update.xyz")), "spoofed link not highlighted");
assert.ok(hits.some((h) => /blocked/i.test(h)), "threat not highlighted");
assert.ok(ruleScore(detectSignals(scam)) >= 65, "classic KYC scam should score high on rules alone");

const otp = "483920 is your OTP for login to HDFC Bank NetBanking. Do not share this OTP with anyone. -HDFC Bank";
assert.ok(ruleScore(detectSignals(otp)) < 35, "genuine OTP should stay low on rules");

const hindi = "आपका बिजली कनेक्शन आज रात काट दिया जाएगा। तुरंत संपर्क करें 8123456789";
assert.ok(detectSignals(hindi).length >= 2, "Hindi rules should fire");

// A bank's toll-free 1800 number is not "an unknown mobile number"; a real mobile still is.
const callback = (t: string) => detectSignals(t).some((x) => x.id === "callback");
assert.ok(!callback("Not you? Call 18002586161 -SBI"), "toll-free number read as a mobile");
assert.ok(callback("call 9876543210 now"), "mobile callback missed");

console.log("signals: all checks passed;", hits.length, "highlights on KYC sample");

// Scripts that used to slip past the rules when no AI could read them (December 2026), and the genuine messages next to them.
const score = (t: string) => ruleScore(detectSignals(t));
assert.ok(score("This is Inspector Rajesh from Mumbai Cyber Crime. An arrest warrant is issued. Stay on the video call and do not tell your family. Transfer the amount to the RBI account now.") >= 65, "digital arrest is a scam on rules alone");
assert.ok(score("Dear vendor, our bank account has changed. Send this month's payment to the new account today itself.") >= 35, "changed bank account needs a warning");
assert.ok(score("I have paid Rs 12,000 by mistake to your UPI. Please approve the request I sent and return it urgently.") >= 35, "fake refund needs a warning");
assert.ok(score("Your electricity will be cut tonight at 9:30 PM as last month's bill is not updated. Call the officer immediately.") >= 35, "power-cut threat needs a warning");
assert.ok(score("Power will be cut in Rajajinagar from 10 AM to 4 PM on Sunday for maintenance. -BESCOM") < 35, "a planned power cut is not a scam");
assert.ok(score("Your account details have been updated. If this wasn't you, call the number on your card. -Axis Bank") < 35, "a genuine update alert stays low");
console.log("new rules: all passed");
