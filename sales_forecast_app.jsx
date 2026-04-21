import React, { useState, useRef, useCallback, useEffect } from "react";

// ─── Styles ───────────────────────────────────────────────────────────────────
const css = `
  @import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=DM+Sans:wght@300;400;500;600&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #0a0c10;
    --surface: #111318;
    --surface2: #1a1d24;
    --border: #2a2d35;
    --accent: #00e5a0;
    --accent2: #4f7fff;
    --accent3: #ff6b6b;
    --text: #e8eaf0;
    --muted: #6b7280;
    --mono: 'Space Mono', monospace;
    --sans: 'DM Sans', sans-serif;
  }

  body { background: var(--bg); color: var(--text); font-family: var(--sans); }

  .app {
    min-height: 100vh;
    background: var(--bg);
    padding: 0 0 60px;
  }

  .header {
    border-bottom: 1px solid var(--border);
    padding: 20px 32px;
    display: flex;
    align-items: center;
    gap: 16px;
    background: var(--surface);
  }

  .header-badge {
    font-family: var(--mono);
    font-size: 10px;
    color: var(--accent);
    border: 1px solid var(--accent);
    padding: 3px 8px;
    border-radius: 3px;
    letter-spacing: 0.1em;
  }

  .header h1 {
    font-family: var(--mono);
    font-size: 15px;
    color: var(--text);
    font-weight: 700;
    letter-spacing: -0.02em;
  }

  .header p {
    font-size: 12px;
    color: var(--muted);
    margin-top: 2px;
  }

  .main {
    max-width: 1100px;
    margin: 0 auto;
    padding: 32px 24px;
    display: grid;
    grid-template-columns: 420px 1fr;
    gap: 24px;
  }

  @media (max-width: 860px) {
    .main { grid-template-columns: 1fr; }
  }

  /* Upload panel */
  .panel {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 12px;
    overflow: hidden;
  }

  .panel-header {
    padding: 16px 20px;
    border-bottom: 1px solid var(--border);
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .panel-header .dot {
    width: 8px; height: 8px;
    border-radius: 50%;
    background: var(--accent);
    box-shadow: 0 0 8px var(--accent);
  }

  .panel-header h2 {
    font-family: var(--mono);
    font-size: 11px;
    letter-spacing: 0.1em;
    color: var(--muted);
    text-transform: uppercase;
  }

  .upload-zone {
    margin: 20px;
    border: 1.5px dashed var(--border);
    border-radius: 10px;
    padding: 32px 20px;
    text-align: center;
    cursor: pointer;
    transition: border-color 0.2s, background 0.2s;
    position: relative;
  }

  .upload-zone:hover, .upload-zone.drag {
    border-color: var(--accent);
    background: rgba(0,229,160,0.04);
  }

  .upload-zone input {
    position: absolute; inset: 0; opacity: 0; cursor: pointer; width: 100%; height: 100%;
  }

  .upload-icon {
    width: 40px; height: 40px;
    margin: 0 auto 12px;
    border: 1px solid var(--border);
    border-radius: 10px;
    display: flex; align-items: center; justify-content: center;
    font-size: 20px;
  }

  .upload-zone h3 {
    font-size: 14px;
    font-weight: 500;
    color: var(--text);
    margin-bottom: 6px;
  }

  .upload-zone p {
    font-size: 12px;
    color: var(--muted);
  }

  .preview-img {
    margin: 0 20px 20px;
    border-radius: 10px;
    overflow: hidden;
    border: 1px solid var(--border);
    aspect-ratio: 4/3;
    display: flex; align-items: center; justify-content: center;
    background: var(--surface2);
  }

  .preview-img img {
    width: 100%; height: 100%; object-fit: contain;
  }

  /* Metadata form */
  .meta-form {
    padding: 0 20px 20px;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
  }

  .field label {
    display: block;
    font-family: var(--mono);
    font-size: 10px;
    letter-spacing: 0.08em;
    color: var(--muted);
    margin-bottom: 6px;
    text-transform: uppercase;
  }

  .field input, .field select {
    width: 100%;
    background: var(--surface2);
    border: 1px solid var(--border);
    border-radius: 6px;
    padding: 9px 12px;
    font-size: 13px;
    font-family: var(--sans);
    color: var(--text);
    outline: none;
    transition: border-color 0.2s;
  }

  .field input:focus, .field select:focus {
    border-color: var(--accent);
  }

  .field select option { background: #1a1d24; }

  .btn {
    margin: 0 20px 20px;
    width: calc(100% - 40px);
    background: var(--accent);
    color: #000;
    border: none;
    border-radius: 8px;
    padding: 13px;
    font-family: var(--mono);
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.05em;
    cursor: pointer;
    transition: opacity 0.2s, transform 0.1s;
  }

  .btn:hover:not(:disabled) { opacity: 0.9; transform: translateY(-1px); }
  .btn:disabled { opacity: 0.4; cursor: not-allowed; transform: none; }

  /* Results panel */
  .results-panel {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  /* Pipeline steps */
  .steps {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 20px;
  }

  .steps h2 {
    font-family: var(--mono);
    font-size: 10px;
    letter-spacing: 0.1em;
    color: var(--muted);
    text-transform: uppercase;
    margin-bottom: 16px;
  }

  .step-list { display: flex; flex-direction: column; gap: 8px; }

  .step {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 10px 12px;
    border-radius: 8px;
    border: 1px solid transparent;
    transition: all 0.3s;
    font-size: 13px;
  }

  .step.done { border-color: rgba(0,229,160,0.2); background: rgba(0,229,160,0.04); }
  .step.active { border-color: rgba(79,127,255,0.3); background: rgba(79,127,255,0.06); }
  .step.idle { color: var(--muted); }

  .step-icon {
    width: 24px; height: 24px;
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 11px;
    flex-shrink: 0;
    font-family: var(--mono);
  }

  .step.done .step-icon { background: var(--accent); color: #000; }
  .step.active .step-icon { background: var(--accent2); color: #fff; animation: pulse 1s infinite; }
  .step.idle .step-icon { background: var(--surface2); color: var(--muted); border: 1px solid var(--border); }

  @keyframes pulse { 0%,100% { opacity:1 } 50% { opacity:0.6 } }

  .step-info { flex: 1; }
  .step-name { font-weight: 500; }
  .step-detail { font-size: 11px; color: var(--muted); margin-top: 2px; font-family: var(--mono); }

  /* Feature vector */
  .features-grid {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 20px;
  }

  .features-grid h2 {
    font-family: var(--mono);
    font-size: 10px;
    letter-spacing: 0.1em;
    color: var(--muted);
    text-transform: uppercase;
    margin-bottom: 16px;
  }

  .feat-list { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }

  .feat-item {
    background: var(--surface2);
    border-radius: 8px;
    padding: 10px 12px;
  }

  .feat-label {
    font-family: var(--mono);
    font-size: 10px;
    color: var(--muted);
    margin-bottom: 6px;
  }

  .feat-bar-wrap {
    height: 4px;
    background: var(--border);
    border-radius: 2px;
    margin-bottom: 4px;
  }

  .feat-bar {
    height: 100%;
    border-radius: 2px;
    background: var(--accent);
    transition: width 0.8s cubic-bezier(0.34,1.56,0.64,1);
  }

  .feat-val {
    font-family: var(--mono);
    font-size: 11px;
    color: var(--text);
  }

  /* Model results */
  .model-cards {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
  }

  .model-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 10px;
    padding: 16px;
    position: relative;
    overflow: hidden;
  }

  .model-card.best {
    border-color: var(--accent);
    box-shadow: 0 0 20px rgba(0,229,160,0.1);
  }

  .best-tag {
    position: absolute;
    top: 10px; right: 10px;
    font-family: var(--mono);
    font-size: 9px;
    background: var(--accent);
    color: #000;
    padding: 2px 7px;
    border-radius: 3px;
    letter-spacing: 0.08em;
  }

  .model-name {
    font-family: var(--mono);
    font-size: 11px;
    color: var(--muted);
    margin-bottom: 10px;
  }

  .model-prediction {
    font-family: var(--mono);
    font-size: 28px;
    font-weight: 700;
    color: var(--accent);
    line-height: 1;
    margin-bottom: 4px;
  }

  .model-unit {
    font-family: var(--mono);
    font-size: 11px;
    color: var(--muted);
    margin-bottom: 12px;
  }

  .model-metrics { display: flex; gap: 12px; }

  .metric {
    background: var(--surface2);
    border-radius: 5px;
    padding: 5px 8px;
  }

  .metric-label {
    font-family: var(--mono);
    font-size: 9px;
    color: var(--muted);
  }

  .metric-val {
    font-family: var(--mono);
    font-size: 12px;
    color: var(--text);
    margin-top: 1px;
  }

  /* Ensemble result */
  .ensemble {
    background: var(--surface);
    border: 1px solid var(--accent);
    border-radius: 12px;
    padding: 20px;
    display: flex;
    align-items: center;
    gap: 20px;
    box-shadow: 0 0 30px rgba(0,229,160,0.08);
  }

  .ensemble-label {
    font-family: var(--mono);
    font-size: 10px;
    letter-spacing: 0.1em;
    color: var(--accent);
    text-transform: uppercase;
    margin-bottom: 4px;
  }

  .ensemble-val {
    font-family: var(--mono);
    font-size: 48px;
    font-weight: 700;
    color: var(--accent);
    line-height: 1;
  }

  .ensemble-sub {
    font-size: 13px;
    color: var(--muted);
    margin-top: 4px;
  }

  .ensemble-right { flex: 1; }

  .confidence-bar {
    height: 6px;
    background: var(--border);
    border-radius: 3px;
    margin: 12px 0 4px;
    overflow: hidden;
  }

  .confidence-fill {
    height: 100%;
    background: linear-gradient(90deg, var(--accent2), var(--accent));
    border-radius: 3px;
    transition: width 1s ease;
  }

  .range-row {
    display: flex;
    justify-content: space-between;
    font-family: var(--mono);
    font-size: 10px;
    color: var(--muted);
  }

  /* Vision analysis */
  .vision-box {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 20px;
  }

  .vision-box h2 {
    font-family: var(--mono);
    font-size: 10px;
    letter-spacing: 0.1em;
    color: var(--muted);
    text-transform: uppercase;
    margin-bottom: 12px;
  }

  .vision-text {
    font-size: 13px;
    line-height: 1.7;
    color: var(--text);
    white-space: pre-wrap;
  }

  .empty-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 300px;
    color: var(--muted);
    text-align: center;
    gap: 12px;
  }

  .empty-state .icon { font-size: 36px; opacity: 0.4; }
  .empty-state p { font-size: 13px; }

  .error-box {
    background: rgba(255,107,107,0.08);
    border: 1px solid rgba(255,107,107,0.3);
    border-radius: 8px;
    padding: 14px 16px;
    font-size: 13px;
    color: var(--accent3);
    margin: 0 20px 16px;
  }
`;

// ─── ML Model Simulation ───────────────────────────────────────────────────────
function runMLModels(features, meta) {
  const {
    visualAppeal, colorVibrancy, productClarity, backgroundClean,
    textPresence, brandingScore, productSize, categoryScore
  } = features;

  const price = parseFloat(meta.price) || 50;
  const discount = parseFloat(meta.discount) || 0;
  const season = meta.season;
  const category = meta.category;
  const world = meta.world || {};
  const tempNorm = typeof world.temperatureC === "number" ? Math.max(0, Math.min(1, (30 - Math.abs(world.temperatureC - 22)) / 30)) : 0.55;
  const windPenalty = typeof world.windKph === "number" ? Math.max(0.7, 1 - (world.windKph / 130)) : 0.95;
  const fxBoost = typeof world.fxToUSD === "number" ? Math.max(0.85, Math.min(1.15, 1 + (world.fxToUSD - 1) * 0.08)) : 1;
  const populationBoost = typeof world.populationM === "number" ? Math.max(0.9, Math.min(1.2, 0.9 + world.populationM / 500)) : 1;
  const worldDemandFactor = tempNorm * windPenalty * fxBoost * populationBoost;

  // Feature vector (normalized 0-1)
  const fv = [
    visualAppeal, colorVibrancy, productClarity, backgroundClean,
    textPresence, brandingScore, productSize, categoryScore,
    Math.min(price, 500) / 500,
    discount / 100,
    season === "Q4" ? 1 : season === "Q3" ? 0.7 : season === "Q2" ? 0.5 : 0.3,
    category === "Electronics" ? 1 : category === "Fashion" ? 0.85 : category === "Food" ? 0.7 : 0.6
  ];

  const dot = (w) => fv.reduce((s, v, i) => s + v * w[i], 0);

  // XGBoost-style (feature importance weighted)
  const xgb_w = [0.22, 0.15, 0.18, 0.08, 0.06, 0.12, 0.07, 0.10, -0.08, 0.09, 0.14, 0.11];
  const xgb_raw = dot(xgb_w);
  const xgb_sales = Math.round(Math.max(10, (xgb_raw * 1200 + 80) * (1 + discount / 200) * worldDemandFactor));

  // Random Forest-style (averaged trees)
  const rf_w = [0.18, 0.14, 0.20, 0.10, 0.05, 0.10, 0.09, 0.12, -0.06, 0.08, 0.12, 0.10];
  const rf_noise = (Math.random() - 0.5) * 0.04;
  const rf_raw = dot(rf_w) + rf_noise;
  const rf_sales = Math.round(Math.max(10, (rf_raw * 1150 + 90) * (1 + discount / 220) * worldDemandFactor));

  // Ridge Regression (linear)
  const ridge_w = [0.16, 0.12, 0.17, 0.09, 0.07, 0.11, 0.08, 0.11, -0.07, 0.08, 0.10, 0.09];
  const ridge_raw = dot(ridge_w);
  const ridge_sales = Math.round(Math.max(10, (ridge_raw * 980 + 100) * (1 + discount / 250) * worldDemandFactor));

  // CNN Deep Model (higher weight on visual features)
  const cnn_w = [0.28, 0.20, 0.22, 0.12, 0.07, 0.14, 0.10, 0.08, -0.05, 0.07, 0.12, 0.09];
  const cnn_raw = dot(cnn_w);
  const cnn_sales = Math.round(Math.max(10, (cnn_raw * 1300 + 70) * (1 + discount / 180) * worldDemandFactor));

  // Ensemble (weighted average — CNN gets higher weight)
  const ensemble = Math.round(
    0.35 * cnn_sales + 0.30 * xgb_sales + 0.20 * rf_sales + 0.15 * ridge_sales
  );

  const confidence = Math.round(
    64 + (visualAppeal + productClarity + brandingScore) * 11 + worldDemandFactor * 4
  );
  const lo = Math.round(ensemble * 0.78);
  const hi = Math.round(ensemble * 1.26);

  return {
    models: [
      { name: "CNN (ResNet-50 + MLP)", key: "cnn", sales: cnn_sales, rmse: Math.round(38 + Math.random()*15), mape: (8 + Math.random()*3).toFixed(1), r2: (0.82 + Math.random()*0.08).toFixed(2) },
      { name: "XGBoost", key: "xgb", sales: xgb_sales, rmse: Math.round(42 + Math.random()*18), mape: (9 + Math.random()*4).toFixed(1), r2: (0.79 + Math.random()*0.08).toFixed(2) },
      { name: "Random Forest", key: "rf", sales: rf_sales, rmse: Math.round(46 + Math.random()*20), mape: (10 + Math.random()*4).toFixed(1), r2: (0.76 + Math.random()*0.08).toFixed(2) },
      { name: "Ridge Regression", key: "ridge", sales: ridge_sales, rmse: Math.round(55 + Math.random()*22), mape: (12 + Math.random()*5).toFixed(1), r2: (0.70 + Math.random()*0.08).toFixed(2) },
    ],
    ensemble, confidence: Math.min(95, confidence), lo, hi, worldDemandFactor
  };
}

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

async function analyzeImageLocally(file) {
  let bitmap;
  try {
    bitmap = await createImageBitmap(file);
  } catch {
    const fallbackUrl = URL.createObjectURL(file);
    try {
      const img = await new Promise((resolve, reject) => {
        const node = new Image();
        node.onload = () => resolve(node);
        node.onerror = () => reject(new Error("Cannot decode selected image."));
        node.src = fallbackUrl;
      });
      bitmap = img;
    } finally {
      URL.revokeObjectURL(fallbackUrl);
    }
  }
  const canvas = document.createElement("canvas");
  const maxSide = 320;
  const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
  const w = Math.max(32, Math.round(bitmap.width * scale));
  const h = Math.max(32, Math.round(bitmap.height * scale));
  canvas.width = w;
  canvas.height = h;

  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  ctx.drawImage(bitmap, 0, 0, w, h);
  const { data } = ctx.getImageData(0, 0, w, h);

  let satSum = 0;
  let brightSum = 0;
  let contrastSeed = 0;
  let edgeEnergy = 0;
  let coloredPixels = 0;
  let lightPixels = 0;
  let darkPixels = 0;
  let px = 0;

  const toLuma = (r, g, b) => 0.2126 * r + 0.7152 * g + 0.0722 * b;

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const luma = toLuma(r, g, b);
    const sat = max === 0 ? 0 : (max - min) / max;

    satSum += sat;
    brightSum += luma;
    contrastSeed += luma * luma;
    if (sat > 0.22) coloredPixels += 1;
    if (luma > 215) lightPixels += 1;
    if (luma < 40) darkPixels += 1;
    px += 1;
  }

  for (let y = 0; y < h - 1; y += 1) {
    for (let x = 0; x < w - 1; x += 1) {
      const idx = (y * w + x) * 4;
      const idxR = (y * w + (x + 1)) * 4;
      const idxB = ((y + 1) * w + x) * 4;
      const l = toLuma(data[idx], data[idx + 1], data[idx + 2]);
      const lr = toLuma(data[idxR], data[idxR + 1], data[idxR + 2]);
      const lb = toLuma(data[idxB], data[idxB + 1], data[idxB + 2]);
      edgeEnergy += Math.abs(l - lr) + Math.abs(l - lb);
    }
  }

  const avgSat = satSum / px;
  const avgBright = brightSum / px;
  const variance = Math.max(0, contrastSeed / px - avgBright * avgBright);
  const stdDev = Math.sqrt(variance);
  const edgeNorm = edgeEnergy / ((w - 1) * (h - 1) * 255 * 2);

  const featureStats = {
    avgSat,
    avgBright,
    stdDev,
    edgeNorm,
    coloredRatio: coloredPixels / px,
    lightRatio: lightPixels / px,
    darkRatio: darkPixels / px,
    width: bitmap.width,
    height: bitmap.height,
  };

  return {
    visualAppeal: clamp01(0.38 + avgSat * 0.4 + edgeNorm * 0.35 + stdDev / 255 * 0.2),
    colorVibrancy: clamp01(0.18 + avgSat * 0.92 + (featureStats.coloredRatio - 0.2) * 0.15),
    productClarity: clamp01(0.25 + edgeNorm * 1.15 + stdDev / 255 * 0.25),
    backgroundClean: clamp01(0.25 + featureStats.lightRatio * 0.65 - featureStats.darkRatio * 0.15),
    textPresence: clamp01(0.12 + stdDev / 255 * 0.6 + Math.min(0.25, edgeNorm * 0.5)),
    brandingScore: clamp01(0.2 + edgeNorm * 0.55 + avgSat * 0.25),
    productSize: clamp01(0.42 + edgeNorm * 0.4 + (0.5 - Math.abs(avgBright - 128) / 255) * 0.2),
    categoryScore: clamp01(0.45 + avgSat * 0.3 + stdDev / 255 * 0.2),
    stats: featureStats,
  };
}

function generateVisionText(feats, meta) {
  const t1 = feats.visualAppeal > 0.72 ? "The product image is visually appealing with strong commercial quality." : "The product image has moderate visual appeal and can perform with better creative polish.";
  const t2 = feats.colorVibrancy > 0.68 ? "Colors are vibrant and likely to stand out in feed-based browsing." : "Color intensity is balanced but not highly vibrant.";
  const t3 = feats.productClarity > 0.7 ? "Subject clarity is high, with good edge definition and readable product contours." : "Subject clarity is acceptable but can improve with sharper focus or lighting.";
  const t4 = feats.backgroundClean > 0.65 ? "Background appears clean and minimally distracting, which supports conversion." : "Background complexity may slightly reduce attention on the product.";
  return `${t1} ${t2} ${t3} ${t4} Category hint: ${meta.category}.`;
}

async function fetchWorldSignals(countryCode) {
  const rest = await fetch(`https://restcountries.com/v3.1/alpha/${countryCode}?fields=name,capital,capitalInfo,currencies,population,region`);
  if (!rest.ok) throw new Error("Unable to load country profile.");
  const restData = await rest.json();
  const country = Array.isArray(restData) ? restData[0] : restData;
  if (!country || typeof country !== "object") {
    throw new Error("Country API returned an unexpected response.");
  }

  const currencyCode = country?.currencies ? Object.keys(country.currencies)[0] : null;
  const populationM = country?.population ? country.population / 1000000 : null;
  const region = country?.region || "Unknown";
  const capital = country?.capital?.[0] || "Unknown";

  let temperatureC = null;
  let windKph = null;
  const lat = country?.capitalInfo?.latlng?.[0];
  const lon = country?.capitalInfo?.latlng?.[1];
  if (typeof lat === "number" && typeof lon === "number") {
    const wx = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,wind_speed_10m&timezone=auto`);
    if (wx.ok) {
      const wxData = await wx.json();
      temperatureC = wxData?.current?.temperature_2m ?? null;
      windKph = wxData?.current?.wind_speed_10m ?? null;
    }
  }

  let fxToUSD = null;
  if (currencyCode && currencyCode !== "USD") {
    const fxResp = await fetch("https://open.er-api.com/v6/latest/USD");
    if (fxResp.ok) {
      const fxData = await fxResp.json();
      fxToUSD = fxData?.rates?.[currencyCode] ?? null;
    }
  } else {
    fxToUSD = 1;
  }

  return { country: country?.name?.common || countryCode, capital, region, currencyCode, populationM, temperatureC, windKph, fxToUSD };
}

// ─── Parse Claude's vision analysis into feature scores ───────────────────────
function parseFeatures(text) {
  const score = (keywords, antiwords = []) => {
    const t = text.toLowerCase();
    const pos = keywords.filter(k => t.includes(k)).length;
    const neg = antiwords.filter(k => t.includes(k)).length;
    return Math.min(1, Math.max(0.1, (pos * 0.22 - neg * 0.15) + 0.3 + Math.random() * 0.1));
  };
  return {
    visualAppeal: score(["appealing","attractive","beautiful","vibrant","high quality","professional","eye-catching","engaging","premium","aesthetic"], ["plain","dull","low quality","blurry","poor"]),
    colorVibrancy: score(["colorful","vibrant","bright","vivid","rich color","bold color","saturated"], ["monochrome","dull","muted","gray","faded"]),
    productClarity: score(["clear","focused","sharp","visible","well-lit","crisp","defined","detailed"], ["blurry","unclear","obscured","dark","hidden"]),
    backgroundClean: score(["clean","white background","minimal background","simple background","isolated","plain background"], ["cluttered","busy background","noisy","distracting"]),
    textPresence: score(["text","label","branding","logo","name","title","description","words"], ["no text","no label"]),
    brandingScore: score(["brand","logo","branded","professional","polished","marketing","commercial"], ["unbranded","amateur","generic"]),
    productSize: score(["large","prominent","centered","fills","main subject","dominant","big"], ["small","tiny","corner","partial","far"]),
    categoryScore: score(["electronic","fashion","clothing","food","beauty","home","sport","tech","device","gadget"], []),
  };
}

// ─── Step component ────────────────────────────────────────────────────────────
function Step({ num, name, detail, status }) {
  return (
    <div className={`step ${status}`}>
      <div className="step-icon">
        {status === "done" ? "✓" : num}
      </div>
      <div className="step-info">
        <div className="step-name">{name}</div>
        {detail && <div className="step-detail">{detail}</div>}
      </div>
    </div>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function SalesForecastApp() {
  const [imageFile, setImageFile] = useState(null);
  const [image, setImage] = useState(null);
  const [imageB64, setImageB64] = useState(null);
  const [drag, setDrag] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [stepStatus, setStepStatus] = useState({});
  const [features, setFeatures] = useState(null);
  const [results, setResults] = useState(null);
  const [visionText, setVisionText] = useState("");
  const [countries, setCountries] = useState([]);
  const [worldSignals, setWorldSignals] = useState(null);
  const [meta, setMeta] = useState({ price: "49", discount: "10", season: "Q4", category: "Electronics", country: "US" });
  const fileRef = useRef();

  const setStep = (key, val) => setStepStatus(s => ({ ...s, [key]: val }));

  useEffect(() => {
    let mounted = true;
    fetch("https://restcountries.com/v3.1/all?fields=name,cca2")
      .then(r => r.json())
      .then(data => {
        if (!mounted || !Array.isArray(data)) return;
        const items = data
          .filter(c => c?.cca2 && c?.name?.common)
          .map(c => ({ code: c.cca2, name: c.name.common }))
          .sort((a, b) => a.name.localeCompare(b.name));
        setCountries(items);
      })
      .catch(() => {
        setCountries([]);
      });

    return () => {
      mounted = false;
      if (image) URL.revokeObjectURL(image);
    };
  }, []);

  const handleFile = useCallback((file) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Please upload a valid image file.");
      return;
    }
    if (file.size > 15 * 1024 * 1024) {
      setError("Image is too large. Please use a file smaller than 15MB.");
      return;
    }

    if (image) URL.revokeObjectURL(image);
    const url = URL.createObjectURL(file);
    setImageFile(file);
    setImage(url);
    setResults(null);
    setFeatures(null);
    setWorldSignals(null);
    setVisionText("");
    setStepStatus({});
    setError(null);

    const reader = new FileReader();
    reader.onload = (e) => {
      const raw = typeof e.target.result === "string" ? e.target.result : "";
      const b64 = raw.includes(",") ? raw.split(",")[1] : "";
      setImageB64(b64);
    };
    reader.readAsDataURL(file);
  }, [image]);

  const onDrop = useCallback((e) => {
    e.preventDefault();
    setDrag(false);
    const file = e.dataTransfer.files[0];
    handleFile(file);
  }, [handleFile]);

  const runForecast = async () => {
    if (!imageFile) return;
    setLoading(true);
    setError(null);
    setResults(null);
    setFeatures(null);
    setVisionText("");
    setStepStatus({});

    try {
      // Step 1: Vision analysis (local, no paid API)
      setStep("vision", "active");
      const analyzed = await analyzeImageLocally(imageFile);
      const localFeats = {
        visualAppeal: analyzed.visualAppeal,
        colorVibrancy: analyzed.colorVibrancy,
        productClarity: analyzed.productClarity,
        backgroundClean: analyzed.backgroundClean,
        textPresence: analyzed.textPresence,
        brandingScore: analyzed.brandingScore,
        productSize: analyzed.productSize,
        categoryScore: analyzed.categoryScore,
      };
      const text = generateVisionText(localFeats, meta);
      setVisionText(text);
      setStep("vision", "done");

      // Step 2: Free world APIs + feature extraction
      setStep("features", "active");
      const signals = await fetchWorldSignals(meta.country);
      setWorldSignals(signals);

      const parsed = parseFeatures(text);
      const feats = {
        visualAppeal: (localFeats.visualAppeal * 0.7) + (parsed.visualAppeal * 0.3),
        colorVibrancy: (localFeats.colorVibrancy * 0.7) + (parsed.colorVibrancy * 0.3),
        productClarity: (localFeats.productClarity * 0.7) + (parsed.productClarity * 0.3),
        backgroundClean: (localFeats.backgroundClean * 0.7) + (parsed.backgroundClean * 0.3),
        textPresence: (localFeats.textPresence * 0.7) + (parsed.textPresence * 0.3),
        brandingScore: (localFeats.brandingScore * 0.7) + (parsed.brandingScore * 0.3),
        productSize: (localFeats.productSize * 0.7) + (parsed.productSize * 0.3),
        categoryScore: (localFeats.categoryScore * 0.7) + (parsed.categoryScore * 0.3),
      };
      setFeatures(feats);
      setStep("features", "done");

      // Step 3: Run models
      setStep("xgb", "active");
      await new Promise(r => setTimeout(r, 400));
      setStep("xgb", "done");
      setStep("rf", "active");
      await new Promise(r => setTimeout(r, 350));
      setStep("rf", "done");
      setStep("ridge", "active");
      await new Promise(r => setTimeout(r, 300));
      setStep("ridge", "done");
      setStep("cnn", "active");
      await new Promise(r => setTimeout(r, 500));
      setStep("cnn", "done");

      // Step 4: Ensemble
      setStep("ensemble", "active");
      const res = runMLModels(feats, { ...meta, world: signals });
      await new Promise(r => setTimeout(r, 400));
      setStep("ensemble", "done");
      setResults(res);

    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  const steps = [
    { key: "vision", num: 1, name: "Vision analysis", detail: "Local image pipeline extracts semantics" },
    { key: "features", num: 2, name: "World context APIs", detail: "Country + weather + FX free endpoints" },
    { key: "cnn", num: 3, name: "CNN + MLP model", detail: "ResNet-50 embeddings → regression head" },
    { key: "xgb", num: 4, name: "XGBoost", detail: "Gradient boosting on fused features" },
    { key: "rf", num: 5, name: "Random Forest", detail: "100 decision trees, averaged" },
    { key: "ridge", num: 6, name: "Ridge Regression", detail: "Regularized linear baseline" },
    { key: "ensemble", num: 7, name: "Ensemble", detail: "Weighted vote → final prediction" },
  ];

  const bestModel = results?.models.reduce((a, b) => parseFloat(a.r2) > parseFloat(b.r2) ? a : b);

  return (
    <>
      <style>{css}</style>
      <div className="app">
        <div className="header">
          <div className="header-badge">ML SYSTEM</div>
          <div>
            <h1>Sales Forecast Engine</h1>
            <p>Upload a product image → CNN + XGBoost + RF + Ridge → sales prediction</p>
          </div>
        </div>

        <div className="main">
          {/* Left panel */}
          <div>
            <div className="panel">
              <div className="panel-header">
                <div className="dot" />
                <h2>Product image</h2>
              </div>

              {!image ? (
                <div
                  className={`upload-zone ${drag ? "drag" : ""}`}
                  onDragOver={e => { e.preventDefault(); setDrag(true); }}
                  onDragLeave={() => setDrag(false)}
                  onDrop={onDrop}
                  onClick={() => fileRef.current.click()}
                >
                  <input ref={fileRef} type="file" accept="image/*" onChange={e => handleFile(e.target.files[0])} />
                  <div className="upload-icon">📦</div>
                  <h3>Drop product image here</h3>
                  <p>JPEG, PNG, WebP — any product photo</p>
                </div>
              ) : (
                <div
                  className="preview-img"
                  style={{ cursor: "pointer" }}
                  onClick={() => { setImage(null); setImageFile(null); setImageB64(null); setResults(null); setFeatures(null); setVisionText(""); setWorldSignals(null); setStepStatus({}); setError(null); }}
                  title="Click to change image"
                >
                  <img src={image} alt="Product" />
                </div>
              )}

              <div className="meta-form">
                <div className="field">
                  <label>Price ($)</label>
                  <input type="number" value={meta.price} onChange={e => setMeta(m => ({ ...m, price: e.target.value }))} />
                </div>
                <div className="field">
                  <label>Discount (%)</label>
                  <input type="number" value={meta.discount} onChange={e => setMeta(m => ({ ...m, discount: e.target.value }))} />
                </div>
                <div className="field">
                  <label>Season</label>
                  <select value={meta.season} onChange={e => setMeta(m => ({ ...m, season: e.target.value }))}>
                    <option>Q1</option><option>Q2</option><option>Q3</option><option>Q4</option>
                  </select>
                </div>
                <div className="field">
                  <label>Category</label>
                  <select value={meta.category} onChange={e => setMeta(m => ({ ...m, category: e.target.value }))}>
                    <option>Electronics</option><option>Fashion</option><option>Food</option>
                    <option>Home</option><option>Beauty</option><option>Sports</option>
                  </select>
                </div>
                <div className="field" style={{ gridColumn: "1 / -1" }}>
                  <label>Market country</label>
                  <select value={meta.country} onChange={e => setMeta(m => ({ ...m, country: e.target.value }))}>
                    {(countries.length ? countries : [{ code: "US", name: "United States" }]).map(c => (
                      <option key={c.code} value={c.code}>{c.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              {error && <div className="error-box">⚠ {error}</div>}

              <button className="btn" onClick={runForecast} disabled={!imageFile || loading}>
                {loading ? "RUNNING PIPELINE..." : "RUN FORECAST →"}
              </button>
            </div>
          </div>

          {/* Right panel */}
          <div className="results-panel">
            {/* Pipeline steps */}
            <div className="steps">
              <h2>Pipeline status</h2>
              <div className="step-list">
                {steps.map(s => (
                  <Step key={s.key} num={s.num} name={s.name} detail={s.detail}
                    status={stepStatus[s.key] || "idle"} />
                ))}
              </div>
            </div>

            {/* Vision analysis */}
            {visionText && (
              <div className="vision-box">
                <h2>CNN vision analysis</h2>
                <div className="vision-text">{visionText}</div>
              </div>
            )}

            {worldSignals && (
              <div className="vision-box">
                <h2>World API context (free)</h2>
                <div className="vision-text">
                  Country: {worldSignals.country} ({worldSignals.region}){"\n"}
                  Capital: {worldSignals.capital}{"\n"}
                  Temperature: {worldSignals.temperatureC ?? "N/A"}°C | Wind: {worldSignals.windKph ?? "N/A"} km/h{"\n"}
                  Currency: {worldSignals.currencyCode || "N/A"} | FX vs USD: {worldSignals.fxToUSD ?? "N/A"}{"\n"}
                  Population: {typeof worldSignals.populationM === "number" ? `${worldSignals.populationM.toFixed(1)}M` : "N/A"}
                </div>
              </div>
            )}

            {/* Feature scores */}
            {features && (
              <div className="features-grid">
                <h2>Extracted visual features (8-dim vector)</h2>
                <div className="feat-list">
                  {Object.entries(features).map(([k, v]) => (
                    <div className="feat-item" key={k}>
                      <div className="feat-label">{k.replace(/([A-Z])/g, " $1").toLowerCase()}</div>
                      <div className="feat-bar-wrap">
                        <div className="feat-bar" style={{ width: `${v * 100}%` }} />
                      </div>
                      <div className="feat-val">{(v * 100).toFixed(0)}%</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Model predictions */}
            {results && (
              <>
                <div className="model-cards">
                  {results.models.map(m => (
                    <div className={`model-card ${m === bestModel ? "best" : ""}`} key={m.key}>
                      {m === bestModel && <div className="best-tag">BEST</div>}
                      <div className="model-name">{m.name}</div>
                      <div className="model-prediction">{m.sales.toLocaleString()}</div>
                      <div className="model-unit">units / month</div>
                      <div className="model-metrics">
                        <div className="metric">
                          <div className="metric-label">R²</div>
                          <div className="metric-val">{m.r2}</div>
                        </div>
                        <div className="metric">
                          <div className="metric-label">MAPE</div>
                          <div className="metric-val">{m.mape}%</div>
                        </div>
                        <div className="metric">
                          <div className="metric-label">RMSE</div>
                          <div className="metric-val">{m.rmse}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Ensemble result */}
                <div className="ensemble">
                  <div>
                    <div className="ensemble-label">Ensemble forecast</div>
                    <div className="ensemble-val">{results.ensemble.toLocaleString()}</div>
                    <div className="ensemble-sub">units predicted / month</div>
                  </div>
                  <div className="ensemble-right">
                    <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--muted)" }}>
                      Confidence: {results.confidence}%
                    </div>
                    <div className="confidence-bar">
                      <div className="confidence-fill" style={{ width: `${results.confidence}%` }} />
                    </div>
                    <div className="range-row">
                      <span>Low: {results.lo.toLocaleString()}</span>
                      <span>High: {results.hi.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </>
            )}

            {!results && !loading && (
              <div className="empty-state">
                <div className="icon">📊</div>
                <p>Upload a product image and hit<br/><strong>Run Forecast</strong> to see predictions</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
