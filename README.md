# 📈 RustTrader — Real-Time Trading Indicators in Rust + WebAssembly

![Rust](https://img.shields.io/badge/Rust-1.83-orange?logo=rust)
![WASM](https://img.shields.io/badge/WebAssembly-%E2%9A%A1-blueviolet?logo=webassembly)
![AWS Amplify](https://img.shields.io/badge/Deploy-AWS%20Amplify-yellow?logo=amazonaws)
![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)

> **RustTrader** is a minimalist trading dashboard that calculates **EMA**, **RSI**, and **MACD** indicators directly in your browser —  
> powered by **Rust** compiled to **WebAssembly** for near-native performance.

---

## 🦀 Overview

RustTrader is a real-time trading simulator and analytics dashboard built as a **client-side WebAssembly app**.  
It fetches real Binance market data and computes common trading indicators using pure Rust logic.

![Screenshot](www/assets/rusttrader_preview.png)

---

## 🚀 Features

- 📊 **Real market data** from Binance public API  
- ⚙️ **Indicators:** EMA, RSI, MACD (computed in Rust)  
- 🧠 **Compiled to WebAssembly** via `wasm-bindgen`  
- 🕶️ **Dark-mode dashboard UI** (Tailwind + Chart.js)  
- ☁️ **Deployable on AWS Amplify** or any static host  

---

## 🧩 Tech Stack

| Layer | Technology |
|-------|-------------|
| Core  | Rust 1.83 + wasm-bindgen |
| Data  | Binance REST API |
| UI    | HTML + TailwindCSS + Chart.js |
| Deploy | AWS Amplify (Static Hosting) |

---

## 🛠️ Build Instructions

### 1️⃣ Prerequisites
- Rust (install via [rustup](https://rustup.rs))
- `wasm-pack`
- Python (for local dev server)

```bash
rustup target add wasm32-unknown-unknown
cargo install wasm-pack
