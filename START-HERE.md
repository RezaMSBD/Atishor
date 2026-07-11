# ATISHOR LMS — Local Editing Guide

এই ফোল্ডারটি ATISHOR LMS-এর editable source project।

## প্রয়োজনীয় সফটওয়্যার

1. Node.js 22 বা নতুন সংস্করণ
2. Visual Studio Code
3. Git (ঐচ্ছিক, কিন্তু সুপারিশকৃত)

## প্রথমবার চালু করা

VS Code দিয়ে এই ফোল্ডার খুলুন। Terminal থেকে চালান:

```text
npm install
npm run dev
```

তারপর terminal-এ দেখানো local address ব্রাউজারে খুলুন। সাধারণত এটি `http://localhost:3000` অথবা `http://localhost:5173` হবে।

Windows-এ যদি PowerShell script permission error দেখায়, VS Code Terminal-এর dropdown থেকে **Command Prompt** নির্বাচন করে একই দুটি command চালান। XAMPP চালু রাখা বাধ্যতামূলক নয়, কারণ websiteটি PHP নয়।

## XAMPP ও phpMyAdmin

বর্তমান Master Project specification অনুযায়ী মূল database হবে Supabase/PostgreSQL। তাই `http://localhost/phpmyadmin/` এখন website চালুর জন্য প্রয়োজন নেই। আপনি যদি ভবিষ্যতে Supabase-এর বদলে XAMPP MySQL ব্যবহার করতে চান, database layer আলাদাভাবে পরিবর্তন করতে হবে।

## কোথায় কী edit করবেন

- মূল homepage content: `app/ui/LMSApp.tsx`
- সমস্ত colour, spacing ও responsive design: `app/globals.css`
- page title ও SEO description: `app/layout.tsx`
- ATISHOR logo: `public/atishor-logo.jpeg`
- environment credentials: `.env.local` (Git-এ কখনো upload করবেন না)

## গুরুত্বপূর্ণ

Payment, authentication, Supabase এবং SMS credentials পাওয়া না যাওয়া পর্যন্ত সংশ্লিষ্ট feature-গুলো Integration Ready থাকবে। Secret key কখনো source file-এ লিখবেন না।
