# RustTrader — Trading Dashboard (Rust + WebAssembly)

Mini progetto portfolio in **Rust** con compilazione **WebAssembly** e **dashboard trading** moderna (dark).
Usa dati reali da **Binance public API** (klines) e calcola **EMA / RSI / MACD** in Rust.

## Stack
- Rust + wasm-bindgen
- Chart.js + Tailwind (CDN)
- Dati: Binance public REST (no key)

## Struttura
```
rusttrader/
├── Cargo.toml
├── src/
│   └── lib.rs
└── www/
    ├── index.html
    ├── style.css
    ├── app.js
    └── assets/
        └── logo.svg
```

## Build
1. Installa toolchain:
   ```bash
   rustup target add wasm32-unknown-unknown
   cargo install wasm-pack
   ```
2. Build il modulo WASM:
   ```bash
   wasm-pack build --target web
   ```
   Questo crea la cartella `pkg/` a livello root del progetto.
3. **Copia** il pacchetto nella cartella web (necessario perché l'`index.html` importa da `./pkg/`):
   ```bash
   rm -rf www/pkg && cp -r pkg www/pkg
   ```
4. Servi localmente:
   ```bash
   cd www
   python3 -m http.server 8080
   # apri http://localhost:8080
   ```

## Deploy su AWS Amplify (manuale)
- Collega il repo GitHub.
- Nei comandi di build, esegui:
  ```bash
  wasm-pack build --target web
  rm -rf www/pkg && cp -r pkg www/pkg
  ```
- Imposta **Directory di output** su `www` (poiché contiene `index.html` e la subcartella `pkg`).

## Note Binance API
- Endpoint usato: `/api/v3/klines?symbol=BTCUSDT&interval=1h&limit=500`
- CORS: l'endpoint pubblico di Binance supporta richieste browser; se ci fossero limiti temporanei, prova un altro interval/symbol.

## Licenza
MIT
