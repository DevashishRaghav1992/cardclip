import { useState, useRef, useCallback } from "react";

const T = {
  bg: "#08080E", surface: "#0F0F1A", panel: "#13131F",
  border: "#1C1C2E", accent: "#7C6AF7", accentGlow: "#7C6AF722",
  green: "#22D3A5", red: "#F75A5A",
  muted: "#3A3A5C", text: "#E2E2F0", textDim: "#6B6B90",
};

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: ${T.bg}; }

  .app {
    min-height: 100vh; background: ${T.bg};
    font-family: 'Syne', sans-serif; color: ${T.text};
    padding: 36px 20px 60px;
    background-image: radial-gradient(ellipse 80% 40% at 50% -10%, ${T.accentGlow}, transparent);
  }

  .hdr { text-align: center; margin-bottom: 40px; }
  .hdr-eye { font-family: 'JetBrains Mono', monospace; font-size: 10px; letter-spacing: 4px; color: ${T.accent}; text-transform: uppercase; margin-bottom: 10px; }
  .hdr h1 { font-size: clamp(28px, 6vw, 52px); font-weight: 800; color: #fff; line-height: 1; }
  .hdr h1 em { font-style: normal; color: ${T.accent}; }
  .hdr p { margin-top: 10px; font-size: 14px; color: ${T.textDim}; }

  .tabs { max-width: 680px; margin: 0 auto 24px; display: flex; gap: 4px; background: ${T.surface}; border: 1px solid ${T.border}; border-radius: 12px; padding: 4px; }
  .tab { flex: 1; padding: 10px; border: none; border-radius: 9px; font-family: 'Syne', sans-serif; font-size: 13px; font-weight: 600; cursor: pointer; transition: all .2s; color: ${T.textDim}; background: transparent; }
  .tab.active { background: ${T.accent}; color: #fff; }
  .tab:hover:not(.active) { color: ${T.text}; background: ${T.border}; }

  .card { max-width: 680px; margin: 0 auto 16px; background: ${T.panel}; border: 1px solid ${T.border}; border-radius: 18px; overflow: hidden; }

  .drop-zone { padding: 48px 32px; text-align: center; cursor: pointer; border: 2px dashed ${T.border}; border-radius: 14px; margin: 20px; transition: all .25s; }
  .drop-zone:hover, .drop-zone.drag-over { border-color: ${T.accent}; background: ${T.accentGlow}; }
  .drop-icon { font-size: 40px; margin-bottom: 16px; }
  .drop-title { font-size: 16px; font-weight: 700; margin-bottom: 6px; }
  .drop-sub { font-size: 12px; color: ${T.textDim}; }
  .btn-browse { margin-top: 20px; padding: 10px 28px; background: transparent; border: 1px solid ${T.accent}; color: ${T.accent}; border-radius: 8px; font-family: 'Syne', sans-serif; font-size: 13px; font-weight: 600; cursor: pointer; transition: all .2s; }
  .btn-browse:hover { background: ${T.accent}; color: #fff; }

  .drive-sec { padding: 28px 24px; }
  .drive-lbl { font-family: 'JetBrains Mono', monospace; font-size: 10px; letter-spacing: 3px; color: ${T.accent}; text-transform: uppercase; margin-bottom: 12px; }
  .drive-row { display: flex; gap: 10px; }
  .drive-inp { flex: 1; background: ${T.surface}; border: 1px solid ${T.border}; border-radius: 10px; padding: 12px 16px; color: ${T.text}; font-family: 'JetBrains Mono', monospace; font-size: 12px; outline: none; transition: border-color .2s; }
  .drive-inp:focus { border-color: ${T.accent}; }
  .drive-inp::placeholder { color: ${T.muted}; }
  .btn-load { padding: 12px 20px; background: ${T.accent}; color: #fff; border: none; border-radius: 10px; font-family: 'Syne', sans-serif; font-size: 13px; font-weight: 700; cursor: pointer; white-space: nowrap; transition: all .2s; }
  .btn-load:hover:not(:disabled) { opacity: .85; }
  .btn-load:disabled { opacity: .4; cursor: not-allowed; }
  .drive-hint { margin-top: 10px; font-size: 11px; color: ${T.textDim}; font-family: 'JetBrains Mono', monospace; line-height: 1.8; }

  .q-hdr { padding: 14px 20px; border-top: 1px solid ${T.border}; display: flex; align-items: center; justify-content: space-between; }
  .q-lbl { font-family: 'JetBrains Mono', monospace; font-size: 10px; letter-spacing: 3px; color: ${T.textDim}; text-transform: uppercase; }
  .q-cnt { font-family: 'JetBrains Mono', monospace; font-size: 11px; color: ${T.accent}; }
  .q-list { padding: 0 16px 16px; display: flex; flex-direction: column; gap: 8px; max-height: 300px; overflow-y: auto; }
  .q-item { display: flex; align-items: center; gap: 12px; background: ${T.surface}; border: 1px solid ${T.border}; border-radius: 10px; padding: 10px 14px; transition: border-color .2s; }
  .q-item.processing { border-color: ${T.accent}44; }
  .q-item.done { border-color: #22D3A530; }
  .q-item.error { border-color: #F75A5A30; }
  .q-thumb { width: 52px; height: 34px; border-radius: 5px; object-fit: cover; flex-shrink: 0; background: ${T.border}; }
  .q-name { font-size: 12px; font-weight: 600; flex: 1; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
  .q-dims { font-family: 'JetBrains Mono', monospace; font-size: 10px; color: ${T.textDim}; flex-shrink: 0; }
  .q-dot { width: 22px; height: 22px; border-radius: 50%; flex-shrink: 0; display: flex; align-items: center; justify-content: center; font-size: 11px; }
  .q-dot.pending { background: ${T.border}; color: ${T.textDim}; }
  .q-dot.processing { background: ${T.accentGlow}; }
  .q-dot.done { background: #22D3A515; color: ${T.green}; }
  .q-dot.error { background: #F75A5A15; color: ${T.red}; font-size: 10px; }
  .q-spin { width: 14px; height: 14px; border: 2px solid ${T.accent}; border-top-color: transparent; border-radius: 50%; animation: spin .6s linear infinite; }
  .q-err { font-size: 10px; color: ${T.red}; font-family: 'JetBrains Mono', monospace; flex-shrink: 0; max-width: 120px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

  .proc-row { padding: 16px 20px; border-top: 1px solid ${T.border}; display: flex; gap: 10px; }
  .btn-proc { flex: 1; padding: 14px; background: ${T.accent}; color: #fff; border: none; border-radius: 12px; font-family: 'Syne', sans-serif; font-size: 14px; font-weight: 700; cursor: pointer; transition: all .2s; }
  .btn-proc:hover:not(:disabled) { filter: brightness(1.15); transform: translateY(-1px); }
  .btn-proc:disabled { opacity: .4; cursor: not-allowed; }
  .btn-clr { padding: 14px 18px; background: transparent; border: 1px solid ${T.border}; color: ${T.textDim}; border-radius: 12px; font-family: 'Syne', sans-serif; font-size: 13px; cursor: pointer; transition: all .2s; }
  .btn-clr:hover { border-color: ${T.red}; color: ${T.red}; }

  .statusbar { max-width: 680px; margin: 14px auto 0; padding: 12px 18px; border-radius: 10px; font-family: 'JetBrains Mono', monospace; font-size: 11px; display: flex; align-items: center; gap: 10px; background: ${T.surface}; border: 1px solid ${T.border}; color: ${T.textDim}; transition: all .3s; }
  .statusbar.active { border-color: ${T.accent}44; color: ${T.accent}; }
  .statusbar.done { border-color: #22D3A530; color: ${T.green}; }
  .statusbar.error { border-color: #F75A5A30; color: ${T.red}; }
  .s-spin { width: 13px; height: 13px; border: 2px solid currentColor; border-top-color: transparent; border-radius: 50%; animation: spin .6s linear infinite; flex-shrink: 0; }

  .prog { max-width: 680px; margin: 8px auto 0; height: 3px; background: ${T.border}; border-radius: 2px; overflow: hidden; }
  .prog-fill { height: 100%; background: ${T.accent}; border-radius: 2px; transition: width .4s ease; }

  .results { max-width: 680px; margin: 32px auto 0; }
  .res-hdr { display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px; }
  .res-title { font-size: 14px; font-weight: 700; color: ${T.textDim}; }
  .btn-dl-all { padding: 8px 18px; background: ${T.green}; color: #000; border: none; border-radius: 8px; font-family: 'Syne', sans-serif; font-size: 12px; font-weight: 700; cursor: pointer; transition: all .2s; }
  .btn-dl-all:hover { filter: brightness(1.1); }

  .res-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(190px, 1fr)); gap: 14px; }
  .res-card { background: ${T.panel}; border: 1px solid ${T.border}; border-radius: 14px; overflow: hidden; transition: border-color .2s; }
  .res-card:hover { border-color: ${T.accent}; }
  .checker {
    background-image: linear-gradient(45deg,#1A1A2E 25%,transparent 25%),
      linear-gradient(-45deg,#1A1A2E 25%,transparent 25%),
      linear-gradient(45deg,transparent 75%,#1A1A2E 75%),
      linear-gradient(-45deg,transparent 75%,#1A1A2E 75%);
    background-size: 16px 16px; background-position: 0 0,0 8px,8px -8px,-8px 0;
    padding: 14px; min-height: 110px; display: flex; align-items: center; justify-content: center;
  }
  .checker img { max-width: 100%; max-height: 100px; object-fit: contain; border-radius: 4px; }
  .res-info { padding: 10px 12px; border-top: 1px solid ${T.border}; }
  .res-name { font-size: 11px; font-weight: 600; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; margin-bottom: 4px; }
  .res-meta { font-family: 'JetBrains Mono', monospace; font-size: 9px; color: ${T.textDim}; margin-bottom: 8px; }
  .btn-dl { width: 100%; padding: 7px; background: transparent; border: 1px solid ${T.border}; color: ${T.textDim}; border-radius: 7px; font-family: 'Syne', sans-serif; font-size: 11px; font-weight: 600; cursor: pointer; transition: all .2s; }
  .btn-dl:hover { border-color: ${T.green}; color: ${T.green}; }

  @keyframes spin { to { transform: rotate(360deg); } }
`;

// ─── Step 1: Ask Claude for exact card corners + background info ──────────────
async function analyzeCard(base64, mimeType) {
  const res = await fetch("/api/anthropic", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 800,
      system: "You are a precise image analysis tool. Return ONLY a raw JSON object. No markdown, no explanation, no code fences.",
      messages: [{
        role: "user",
        content: [
          { type: "image", source: { type: "base64", media_type: mimeType, data: base64 } },
          { type: "text", text: `Analyze this credit card image precisely.

Return ONLY this JSON (all coordinates as % of image width/height, 0-100):
{
  "card_detected": true,
  "orientation": "horizontal" or "vertical",
  "corners": {
    "top_left":     {"x": N, "y": N},
    "top_right":    {"x": N, "y": N},
    "bottom_right": {"x": N, "y": N},
    "bottom_left":  {"x": N, "y": N}
  },
  "bbox": {"x": N, "y": N, "w": N, "h": N},
  "card_corner_radius_percent": N,
  "background": {
    "type": "plain" | "complex" | "none",
    "color": "white" | "black" | "grey" | "colored" | "complex",
    "is_dark": true | false
  },
  "confidence": N
}

CRITICAL RULES:
- Corners = the TRUE hard physical edge of the card, NOT including any glow, bloom, drop shadow, halo or color bleed around it.
- If color from the card artwork bleeds/glows past the card edge into background, your corners must be INSIDE that glow at the real card boundary.
- "card_corner_radius_percent": the rounded corner radius as % of the card's shorter side. Standard credit cards ~3.5%. Estimate visually.
- bbox must match corners exactly, no extra padding.` }
        ]
      }]
    })
  });
  const d = await res.json();
  if (d.error) throw new Error(d.error.message);
  const txt = d.content.map(b => b.text || "").join("").replace(/```json|```/g, "").trim();
  return JSON.parse(txt);
}

// ─── Step 2: Apply corner-based mask then crop ────────────────────────────────
function applyCardMask(imgEl, info) {
  const sw = imgEl.naturalWidth;
  const sh = imgEl.naturalHeight;

  const toPixel = (pt) => ({ x: (pt.x / 100) * sw, y: (pt.y / 100) * sh });

  const tl = toPixel(info.corners.top_left);
  const tr = toPixel(info.corners.top_right);
  const br = toPixel(info.corners.bottom_right);
  const bl = toPixel(info.corners.bottom_left);

  const BBOX_PAD = 1; // keep 1px breathing room
  const minX = Math.max(0, Math.floor(Math.min(tl.x, bl.x) - BBOX_PAD));
  const minY = Math.max(0, Math.floor(Math.min(tl.y, tr.y) - BBOX_PAD));
  const maxX = Math.min(sw, Math.ceil(Math.max(tr.x, br.x) + BBOX_PAD));
  const maxY = Math.min(sh, Math.ceil(Math.max(bl.y, br.y) + BBOX_PAD));
  const cropW = maxX - minX;
  const cropH = maxY - minY;

  // Draw image cropped to bounding box
  const srcCanvas = document.createElement("canvas");
  srcCanvas.width = cropW;
  srcCanvas.height = cropH;
  const srcCtx = srcCanvas.getContext("2d");
  srcCtx.drawImage(imgEl, minX, minY, cropW, cropH, 0, 0, cropW, cropH);

  // Create mask canvas: clip to card polygon
  const maskCanvas = document.createElement("canvas");
  maskCanvas.width = cropW;
  maskCanvas.height = cropH;
  const mCtx = maskCanvas.getContext("2d");

  // Build the card polygon in crop-local coordinates
  // Apply a 1px inset on every corner to shave off any residual glow at the detected boundary
  const INSET = 2;
  const localCorners = [tl, tr, br, bl].map(p => ({
    x: p.x - minX,
    y: p.y - minY
  }));
  // Inset each corner toward the centroid
  const cx = localCorners.reduce((s,p)=>s+p.x,0)/4;
  const cy = localCorners.reduce((s,p)=>s+p.y,0)/4;
  const insetCorners = localCorners.map(p => {
    const dx = p.x - cx, dy = p.y - cy;
    const len = Math.sqrt(dx*dx+dy*dy);
    return { x: p.x - (dx/len)*INSET, y: p.y - (dy/len)*INSET };
  });

  // Use Claude's detected corner radius (as % of shorter card side), fallback to 3.5%
  const radiusPct = (info.card_corner_radius_percent ?? 3.5) / 100;
  const radius = Math.min(cropW, cropH) * radiusPct;
  mCtx.beginPath();
  for (let i = 0; i < insetCorners.length; i++) {
    const curr = insetCorners[i];
    const next = insetCorners[(i + 1) % insetCorners.length];
    const prev = insetCorners[(i + insetCorners.length - 1) % insetCorners.length];

    // Direction vectors
    const dx1 = curr.x - prev.x, dy1 = curr.y - prev.y;
    const len1 = Math.sqrt(dx1*dx1 + dy1*dy1);
    const dx2 = next.x - curr.x, dy2 = next.y - curr.y;
    const len2 = Math.sqrt(dx2*dx2 + dy2*dy2);

    const r = Math.min(radius, len1 / 2, len2 / 2);
    const ox1 = (dx1 / len1) * r, oy1 = (dy1 / len1) * r;
    const ox2 = (dx2 / len2) * r, oy2 = (dy2 / len2) * r;

    if (i === 0) mCtx.moveTo(curr.x - ox1, curr.y - oy1);
    else mCtx.lineTo(curr.x - ox1, curr.y - oy1);
    mCtx.quadraticCurveTo(curr.x, curr.y, curr.x + ox2, curr.y + oy2);
  }
  mCtx.closePath();
  mCtx.fillStyle = "#fff";
  mCtx.fill();

  // Composite: use mask to cut out background
  const outCanvas = document.createElement("canvas");
  outCanvas.width = cropW;
  outCanvas.height = cropH;
  const outCtx = outCanvas.getContext("2d");

  // Draw mask first as destination
  outCtx.drawImage(maskCanvas, 0, 0);
  // Use source-in to keep only pixels inside mask
  outCtx.globalCompositeOperation = "source-in";
  outCtx.drawImage(srcCanvas, 0, 0);
  outCtx.globalCompositeOperation = "source-over";

  return outCanvas;
}

// ─── Step 3: AI-quality upscaling pipeline ────────────────────────────────────
function upscaleSharp(srcCanvas, targetScale = 3) {
  // Multi-pass: never jump more than 1.6x at once
  const passes = [];
  let remaining = targetScale;
  while (remaining > 1.6) { passes.push(1.6); remaining /= 1.6; }
  if (remaining > 1.001) passes.push(remaining);

  let cur = srcCanvas;
  for (const s of passes) {
    const c = document.createElement("canvas");
    c.width = Math.round(cur.width * s);
    c.height = Math.round(cur.height * s);
    const ctx = c.getContext("2d");
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(cur, 0, 0, c.width, c.height);
    cur = c;
  }

  // Pass 1: Unsharp mask — enhance edges
  cur = applyUnsharpMask(cur, 1.0, 0.7);

  // Pass 2: Mild contrast boost to make details pop
  cur = applyContrastBrightness(cur, 1.08, 2);

  return cur;
}

function applyUnsharpMask(canvas, blurRadius, amount) {
  const w = canvas.width, h = canvas.height;
  const out = document.createElement("canvas");
  out.width = w; out.height = h;
  const ctx = out.getContext("2d");

  // Original
  ctx.drawImage(canvas, 0, 0);
  const orig = ctx.getImageData(0, 0, w, h);

  // Blurred
  const blurC = document.createElement("canvas");
  blurC.width = w; blurC.height = h;
  const bCtx = blurC.getContext("2d");
  bCtx.filter = `blur(${blurRadius}px)`;
  bCtx.drawImage(canvas, 0, 0);
  const blurred = bCtx.getImageData(0, 0, w, h);

  // Unsharp: out = orig + amount*(orig - blur)
  const result = ctx.createImageData(w, h);
  for (let i = 0; i < orig.data.length; i += 4) {
    result.data[i]   = Math.min(255, Math.max(0, orig.data[i]   + amount * (orig.data[i]   - blurred.data[i])));
    result.data[i+1] = Math.min(255, Math.max(0, orig.data[i+1] + amount * (orig.data[i+1] - blurred.data[i+1])));
    result.data[i+2] = Math.min(255, Math.max(0, orig.data[i+2] + amount * (orig.data[i+2] - blurred.data[i+2])));
    result.data[i+3] = orig.data[i+3]; // preserve alpha!
  }
  ctx.putImageData(result, 0, 0);
  return out;
}

function applyContrastBrightness(canvas, contrast, brightness) {
  const out = document.createElement("canvas");
  out.width = canvas.width; out.height = canvas.height;
  const ctx = out.getContext("2d");
  ctx.filter = `contrast(${contrast}) brightness(${1 + brightness/100})`;
  ctx.drawImage(canvas, 0, 0);
  // Restore alpha from original (filter can affect alpha)
  const origCtx = document.createElement("canvas");
  origCtx.width = canvas.width; origCtx.height = canvas.height;
  origCtx.getContext("2d").drawImage(canvas, 0, 0);
  const origData = origCtx.getContext("2d").getImageData(0, 0, canvas.width, canvas.height);
  const outData = ctx.getImageData(0, 0, out.width, out.height);
  for (let i = 3; i < origData.data.length; i += 4) outData.data[i] = origData.data[i];
  ctx.putImageData(outData, 0, 0);
  return out;
}

// ─── Main processing pipeline ─────────────────────────────────────────────────
function processImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = async (e) => {
      try {
        const dataUrl = e.target.result;
        const base64 = dataUrl.split(",")[1];
        const mimeType = file.type || "image/jpeg";

        // 1. Claude analyzes corners + background
        const info = await analyzeCard(base64, mimeType);
        if (!info.card_detected) throw new Error("No card detected in image");

        // 2. Load image element
        const img = await new Promise((res, rej) => {
          const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = dataUrl;
        });

        // 3. Mask + crop using corner polygon
        const cropped = applyCardMask(img, info);

        // 4. Upscale with sharpening pipeline
        const upscaled = upscaleSharp(cropped, 3);

        resolve({
          name: file.name.replace(/\.[^.]+$/, "") + "_processed.png",
          dataUrl: upscaled.toDataURL("image/png", 1.0),
          orientation: info.orientation,
          confidence: info.confidence,
          dims: `${upscaled.width}×${upscaled.height}px`,
          bgType: info.background?.type
        });
      } catch (err) { reject(err); }
    };
    reader.readAsDataURL(file);
  });
}

// ─── Google Drive ─────────────────────────────────────────────────────────────
async function loadDriveFolder(url) {
  const match = url.match(/folders\/([a-zA-Z0-9_-]+)/);
  if (!match) throw new Error("Invalid Google Drive folder URL");
  const id = match[1];
  const apiUrl = `https://www.googleapis.com/drive/v3/files?q='${id}'+in+parents+and+mimeType+contains+'image/'&fields=files(id,name,mimeType)&key=AIzaSyD-9tSrke72PouQMnMX-a7eZSW0jkFdBWY`;
  const res = await fetch(apiUrl);
  if (!res.ok) throw new Error("Could not read folder — ensure it is shared as 'Anyone with the link'");
  const data = await res.json();
  if (!data.files?.length) throw new Error("No images found in this folder");
  return data.files;
}
async function fetchDriveFile(fileId, mimeType, name) {
  const res = await fetch(`https://drive.google.com/uc?export=download&id=${fileId}`);
  if (!res.ok) throw new Error("Could not download: " + name);
  const blob = await res.blob();
  return new File([blob], name, { type: mimeType || "image/jpeg" });
}

// ─── App ──────────────────────────────────────────────────────────────────────
let uid = 0;
export default function App() {
  const [tab, setTab] = useState("upload");
  const [queue, setQueue] = useState([]);
  const [results, setResults] = useState([]);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState({ type: "idle", msg: "Ready" });
  const [driveUrl, setDriveUrl] = useState("");
  const [driveLoading, setDriveLoading] = useState(false);
  const [isDrag, setIsDrag] = useState(false);
  const fileRef = useRef();

  const addFiles = useCallback((files) => {
    const items = Array.from(files).filter(f => f.type.startsWith("image/")).map(f => ({
      id: uid++, file: f, name: f.name,
      thumb: URL.createObjectURL(f),
      status: "pending", result: null, error: null
    }));
    if (!items.length) return;
    setQueue(q => [...q, ...items]);
    setStatus({ type: "idle", msg: `${items.length} image(s) queued` });
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault(); setIsDrag(false); addFiles(e.dataTransfer.files);
  }, [addFiles]);

  const handleDrive = async () => {
    setDriveLoading(true);
    setStatus({ type: "active", msg: "Reading Drive folder…" });
    try {
      const files = await loadDriveFolder(driveUrl);
      setStatus({ type: "active", msg: `Found ${files.length} images, downloading…` });
      const items = [];
      for (const f of files) {
        try {
          const file = await fetchDriveFile(f.id, f.mimeType, f.name);
          items.push({ id: uid++, file, name: f.name, thumb: URL.createObjectURL(file), status: "pending", result: null, error: null });
        } catch { /* skip */ }
      }
      setQueue(q => [...q, ...items]);
      setStatus({ type: "done", msg: `${items.length} images loaded from Drive` });
    } catch (err) { setStatus({ type: "error", msg: err.message }); }
    setDriveLoading(false);
  };

  const handleProcess = async () => {
    const pending = queue.filter(i => i.status === "pending");
    if (!pending.length) return;
    setBusy(true); setResults([]);
    let done = 0;
    for (const item of pending) {
      setStatus({ type: "active", msg: `[${done+1}/${pending.length}] Analyzing: ${item.name}` });
      setQueue(q => q.map(qi => qi.id === item.id ? { ...qi, status: "processing" } : qi));
      try {
        const result = await processImage(item.file);
        done++;
        setQueue(q => q.map(qi => qi.id === item.id ? { ...qi, status: "done", result } : qi));
        setResults(r => [...r, { ...item, result }]);
        setStatus({ type: "active", msg: `[${done}/${pending.length}] Done: ${item.name}` });
      } catch (err) {
        setQueue(q => q.map(qi => qi.id === item.id ? { ...qi, status: "error", error: err.message } : qi));
      }
    }
    setBusy(false);
    setStatus({ type: "done", msg: `Complete — ${done}/${pending.length} card(s) processed` });
  };

  const clearAll = () => { setQueue([]); setResults([]); setStatus({ type: "idle", msg: "Ready" }); };
  const downloadAll = () => results.forEach(r => {
    if (!r.result) return;
    const a = document.createElement("a"); a.href = r.result.dataUrl; a.download = r.result.name; a.click();
  });

  const pendingCount = queue.filter(i => i.status === "pending").length;
  const doneCount = queue.filter(i => i.status === "done").length;
  const activeTotal = queue.filter(i => i.status !== "pending").length;
  const progress = activeTotal > 0 ? (doneCount / activeTotal) * 100 : 0;

  return (
    <>
      <style>{css}</style>
      <div className="app">
        <div className="hdr">
          <div className="hdr-eye">// AI Card Processor</div>
          <h1>Card<em>Clip</em></h1>
          <p>Claude detects card corners precisely · masks background · upscales sharp</p>
        </div>

        <div className="tabs">
          <button className={`tab ${tab==="upload"?"active":""}`} onClick={()=>setTab("upload")}>↑ Upload Files</button>
          <button className={`tab ${tab==="drive"?"active":""}`} onClick={()=>setTab("drive")}>⬡ Google Drive</button>
        </div>

        <div className="card">
          {tab === "upload" ? (
            <div className={`drop-zone ${isDrag?"drag-over":""}`}
              onDrop={handleDrop}
              onDragOver={e=>{e.preventDefault();setIsDrag(true);}}
              onDragLeave={()=>setIsDrag(false)}
              onClick={()=>fileRef.current?.click()}>
              <div className="drop-icon">🪪</div>
              <div className="drop-title">Drop card images here</div>
              <div className="drop-sub">Select multiple at once · PNG, JPG, WEBP</div>
              <button className="btn-browse" onClick={e=>{e.stopPropagation();fileRef.current?.click();}}>Browse Files</button>
              <input ref={fileRef} type="file" accept="image/*" multiple style={{display:"none"}}
                onChange={e=>addFiles(e.target.files)} />
            </div>
          ) : (
            <div className="drive-sec">
              <div className="drive-lbl">Google Drive Folder URL</div>
              <div className="drive-row">
                <input className="drive-inp" placeholder="https://drive.google.com/drive/folders/..."
                  value={driveUrl} onChange={e=>setDriveUrl(e.target.value)} />
                <button className="btn-load" onClick={handleDrive} disabled={!driveUrl||driveLoading}>
                  {driveLoading ? "Loading…" : "Load"}
                </button>
              </div>
              <div className="drive-hint">
                ① Drive folder → Share → "Anyone with the link" → Viewer → Copy link<br/>
                ② Paste URL above and click Load
              </div>
            </div>
          )}

          {queue.length > 0 && <>
            <div className="q-hdr">
              <span className="q-lbl">Queue</span>
              <span className="q-cnt">{queue.length} file{queue.length!==1?"s":""} · {doneCount} done</span>
            </div>
            <div className="q-list">
              {queue.map(item => (
                <div className={`q-item ${item.status}`} key={item.id}>
                  <img className="q-thumb" src={item.thumb} alt="" />
                  <span className="q-name">{item.name}</span>
                  {item.result && <span className="q-dims">{item.result.dims}</span>}
                  {item.error && <span className="q-err" title={item.error}>{item.error}</span>}
                  <div className={`q-dot ${item.status}`}>
                    {item.status==="processing" ? <div className="q-spin"/> :
                     item.status==="done" ? "✓" :
                     item.status==="error" ? "✗" : "○"}
                  </div>
                </div>
              ))}
            </div>
            <div className="proc-row">
              <button className="btn-proc" onClick={handleProcess}
                disabled={busy || pendingCount===0}>
                {busy
                  ? `Processing… ${doneCount}/${activeTotal}`
                  : `▶ Process ${pendingCount} Card${pendingCount!==1?"s":""}`}
              </button>
              <button className="btn-clr" onClick={clearAll}>Clear</button>
            </div>
          </>}
        </div>

        <div className={`statusbar ${status.type}`}>
          {status.type==="active" && <div className="s-spin"/>}
          {status.msg}
        </div>
        {busy && (
          <div className="prog">
            <div className="prog-fill" style={{width:`${Math.max(3, progress)}%`}}/>
          </div>
        )}

        {results.length > 0 && (
          <div className="results">
            <div className="res-hdr">
              <span className="res-title">{results.length} result{results.length!==1?"s":""}</span>
              {results.length > 1 && <button className="btn-dl-all" onClick={downloadAll}>↓ Download All</button>}
            </div>
            <div className="res-grid">
              {results.map(r => r.result && (
                <div className="res-card" key={r.id}>
                  <div className="checker">
                    <img src={r.result.dataUrl} alt={r.result.name}/>
                  </div>
                  <div className="res-info">
                    <div className="res-name">{r.result.name}</div>
                    <div className="res-meta">
                      {r.result.orientation} · {r.result.dims} · {r.result.confidence}% conf
                    </div>
                    <a href={r.result.dataUrl} download={r.result.name} style={{textDecoration:"none"}}>
                      <button className="btn-dl">↓ Download PNG</button>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
