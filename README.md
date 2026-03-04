# CardClip — AI Credit Card Image Processor

Batch-process credit card images using Claude AI:
- **Detects** exact card corners (handles any background)
- **Masks** background with polygon clipping
- **Upscales** 3× with multi-pass sharpening + unsharp mask
- **Batch upload** or connect a **Google Drive folder**

---

## Deploy to Vercel (recommended, free)

### 1. Push to GitHub
```bash
git init
git add .
git commit -m "initial"
gh repo create cardclip --public --push
```

### 2. Import on Vercel
1. Go to [vercel.com/new](https://vercel.com/new)
2. Import your GitHub repo
3. Framework will be auto-detected as **Vite**
4. Add environment variable:
   - Key: `ANTHROPIC_API_KEY`
   - Value: your key from [console.anthropic.com](https://console.anthropic.com)
5. Click **Deploy** → you get a live URL like `cardclip.vercel.app`

---

## Deploy to Netlify

### Option A: Drag & drop
```bash
npm install
npm run build
```
Then drag the `dist/` folder to [netlify.com/drop](https://app.netlify.com/drop)

> ⚠️ Note: The `/api/anthropic` serverless proxy only works on Vercel.
> For Netlify, rename `api/anthropic.js` → `netlify/functions/anthropic.js`
> and update the fetch URL in `src/App.jsx` to `/.netlify/functions/anthropic`

---

## Local Development

```bash
npm install
cp .env.example .env.local
# Add your ANTHROPIC_API_KEY to .env.local
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

---

## Google Drive Integration

To load images from a Drive folder:
1. Open the folder in Google Drive
2. Click **Share** → **Anyone with the link** → **Viewer** → Copy link
3. Paste the URL in the Google Drive tab

---

## Tech Stack
- React 18 + Vite
- Claude claude-sonnet-4-20250514 (vision + JSON analysis)
- Canvas API (polygon masking, multi-pass upscaling, unsharp mask)
- Vercel Serverless Functions (API proxy)
