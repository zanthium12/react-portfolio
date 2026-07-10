# Portfolio Setup — Paste Instructions

## 1. Install missing package (icons)
Framer Motion tumhare paas already hai. Icons ke liye ye ek package aur chahiye:

```bash
npm install lucide-react
```

## 2. Files replace karo (exact same path pe paste karo)

| File yahan se le lo                              | Paste karo yaha                              |
|---------------------------------------------------|-----------------------------------------------|
| tailwind.config.js                                 | root/tailwind.config.js (replace)             |
| src/style.css                                      | src/style.css (replace)                       |
| src/App.jsx                                        | src/App.jsx (replace)                         |
| src/pages/Home.jsx                                 | src/pages/Home.jsx (replace)                  |
| src/components/Layout/Container.jsx                | same path (replace)                           |
| src/components/Navbar/index.jsx                    | same path (replace)                           |
| src/components/Navbar/NavLinks.jsx                 | same path (replace)                           |
| src/components/Navbar/MobileMenu.jsx               | same path (replace)                           |
| src/components/Hero/index.jsx                      | same path (replace)                           |
| src/components/About/index.jsx                     | same path (replace)                           |
| src/components/Services/index.jsx                  | same path (replace)                           |
| src/components/Portfolio/index.jsx                 | same path (replace)                           |
| src/components/Contact/index.jsx                   | same path (replace)                           |
| src/components/Footer/index.jsx                    | same path (replace)                           |

## 3. tailwind.config.js check karo
Agar tumhare `tailwind.config.js` me already `content` array me kuch aur paths ya `plugins` hain jo tum use kar rahe ho (jaise daisyui), unhe merge kar lena — poora file overwrite mat karna agar customization hai.

## 4. Content edit karo
Har file me placeholder text hai (name "Prashant Ojha", email, phone, project titles). Apna actual data daal do — search karo:
- Hero/index.jsx → naam, tagline, stats
- About/index.jsx → bio, quick facts table
- Portfolio/index.jsx → projects array
- Contact/index.jsx → email, phone, location

## 5. Run
```bash
npm run dev
```

Fully responsive hai (mobile/tablet/desktop) aur Framer Motion se animated — scroll reveal, hover effects, floating hero cards, mobile menu slide-in sab included hai.
