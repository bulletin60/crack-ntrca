# Crack NTRCA — GitHub + Firebase সেটআপ গাইড

মোট সময়: প্রায় ৩০ মিনিট। কোনো কোডিং বা কমান্ড লাইন লাগবে না (ধাপ ৫-এর বিকল্প B ছাড়া)।

---

## ধাপ ১ — Firebase প্রজেক্ট তৈরি
1. https://console.firebase.google.com → **Create a project** → নাম `crack-ntrca` → Google Analytics বন্ধ রাখুন → Create।
2. **Build → Authentication → Get started → Sign-in method → Google → Enable** → সাপোর্ট ইমেইল দিন → **Save**।
3. **Build → Firestore Database → Create database** → লোকেশন **asia-south1 (Mumbai)** → **Start in production mode** → Create।
4. **Project settings (⚙️) → General → Your apps → Web (`</>`)** → অ্যাপের নাম দিন → **Register app** → যে `firebaseConfig` দেখাবে সেটি কপি করে রাখুন।

## ধাপ ২ — দুটি ফাইলে নিজের তথ্য বসান
**config.js** খুলে:
```js
window.CNT_CONFIG = {
  firebase: {
    apiKey: "…",              // ধাপ ১-এর firebaseConfig থেকে হুবহু
    authDomain: "…",
    projectId: "…",
    storageBucket: "…",
    messagingSenderId: "…",
    appId: "…"
  },
  admins: ["আপনার-জিমেইল@gmail.com"]
};
```
**firestore.rules** খুলে `your-admin-email@gmail.com` বদলে একই জিমেইল দিন (একাধিক অ্যাডমিন হলে কমা দিয়ে)।

> apiKey পাবলিক থাকলে সমস্যা নেই — নিরাপত্তা আসে firestore.rules থেকে।

## ধাপ ৩ — Firestore Rules চালু করুন
Firebase Console → **Firestore Database → Rules** → `firestore.rules`-এর পুরো লেখা পেস্ট করুন → **Publish**।

## ধাপ ৪ — GitHub-এ কোড তুলুন
1. https://github.com → **New repository** → নাম `crack-ntrca` → **Public** → Create।
2. **uploading an existing file** লিংকে চাপুন → zip খুলে **ভেতরের সব ফাইল** (index.html, app.js, data.js… সহ) একসাথে টেনে আনুন → **Commit changes**।
   - ফাইলগুলো সরাসরি রিপোজিটরির মূলে থাকবে, কোনো ফোল্ডারের ভেতরে নয়।

## ধাপ ৫ — সাইট লাইভ করুন (যেকোনো একটি)

### বিকল্প A: GitHub Pages (সবচেয়ে সহজ, ফ্রি)
1. রিপোজিটরি → **Settings → Pages** → Source: **Deploy from a branch** → Branch: **main**, ফোল্ডার **/ (root)** → Save।
2. ১–২ মিনিট পর সাইট চালু: `https://আপনার-ইউজারনেম.github.io/crack-ntrca/`
3. Firebase Console → **Authentication → Settings → Authorized domains → Add domain** → `আপনার-ইউজারনেম.github.io` যোগ করুন।
4. পরে কোনো ফাইল বদলাতে GitHub-এ ফাইল খুলে ✏️ এডিট বা নতুন করে আপলোড করলেই সাইট আপডেট হবে।

### বিকল্প B: Firebase Hosting (নিজস্ব .web.app ঠিকানা)
কম্পিউটারে Node.js থাকলে, রিপোজিটরির ফোল্ডারে:
```
npm install -g firebase-tools
firebase login
firebase use --add            (আপনার প্রজেক্ট বেছে নিন)
firebase deploy
```
সাইট চালু হবে `https://প্রজেক্ট-আইডি.web.app` ঠিকানায় (এই ডোমেইন আগে থেকেই Authorized)।
GitHub-এ push করলে নিজে থেকে deploy চাইলে: `firebase init hosting:github` চালিয়ে নির্দেশনা মানুন।

### নিজের ডোমেইন (ঐচ্ছিক)
GitHub Pages: Settings → Pages → Custom domain। Firebase Hosting: Hosting → Add custom domain।
যে ডোমেইনই দিন, সেটি **Authentication → Authorized domains**-এ যোগ করতে ভুলবেন না।

## ধাপ ৬ — প্রথমবার ডেটা তুলুন (এক ক্লিক)
1. `সাইটের-ঠিকানা/admin.html` খুলুন → অ্যাডমিন জিমেইল দিয়ে Google লগইন।
2. ওভারভিউতে **"ডাটাবেস এখনও খালি"** বার্তা আসবে → **স্টার্টার ডেটা ইমপোর্ট করুন** চাপুন।
   - ৩,৫০০ প্রশ্ন, রুটিন টেস্ট, ম্যাটেরিয়ালস, তথ্য, টিম ও সেটিংস Firestore-এ চলে যাবে (১–২ মিনিট)।
   - Firestore-এর ফ্রি প্ল্যানে দিনে ২০,০০০ লেখা চলে — এই ইমপোর্টে প্রায় ৩,৬০০টি লাগে।
3. **সেটিংস** → প্রিমিয়াম মূল্য, bKash নম্বর, যোগাযোগ দিয়ে সেভ করুন। **হোমপেজ ব্যানার** নিজের মতো সাজান।

এরপর থেকে সব প্রশ্ন, রুটিন টেস্ট, ম্যাটেরিয়ালস ও তথ্য অ্যাডমিন প্যানেল থেকেই যোগ/বদল করুন — GitHub-এ আর হাত দিতে হবে না।

---

## প্রতিদিনের কাজ
- **পেমেন্ট**: নতুন bKash পেমেন্ট → bKash অ্যাপে TrxID মিলিয়ে **অনুমোদন** → শিক্ষার্থীর প্রিমিয়াম চালু।
- **রুটিন টেস্ট**: সূচি অনুযায়ী নতুন টেস্ট বানান।
- **টিমে আবেদন**: নতুন আবেদন দেখুন।

## CSV দিয়ে প্রশ্ন যোগ
কলাম: `বিষয়,অধ্যায়,প্রশ্ন,ক,খ,গ,ঘ,উত্তর,ব্যাখ্যা,পরীক্ষা,পর্যায়`
- বিষয়: বাংলা / English / গণিত / সাধারণ জ্ঞান · উত্তর: ক / খ / গ / ঘ
- পরীক্ষা ও পর্যায় শুধু বিগত প্রশ্নে (যেমন `১৮`, `কলেজ`)। Excel থেকে **CSV UTF-8** হিসেবে সেভ করুন।

## সমস্যা হলে
- **Google লগইনে "unauthorized domain"** → ঠিকানাটি Authorized domains-এ যোগ হয়নি।
- **অ্যাডমিনে "অনুমতি নেই"** → config.js-এর admins আর firestore.rules-এর ইমেইল এক কিনা দেখুন।
- **"Missing or insufficient permissions"** → firestore.rules Publish করা হয়নি বা ইমেইল ভুল।
- **হেডারের নিচে "ডেমো মোড" দেখাচ্ছে** → config.js-এ firebase কনফিগ বসানো হয়নি।
