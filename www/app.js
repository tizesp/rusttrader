import init, { ema, rsi, macd } from "./pkg/rusttrader.js";

const priceEl = document.getElementById("priceChart");
const rsiEl = document.getElementById("rsiChart");
const macdEl = document.getElementById("macdChart");
const btn = document.getElementById("refreshBtn");

const symbolEl = document.getElementById("symbol");
const intervalEl = document.getElementById("interval");
const emaEl = document.getElementById("emaPeriod");
const rsiElInput = document.getElementById("rsiPeriod");
const macdFastEl = document.getElementById("macdFast");
const macdSlowEl = document.getElementById("macdSlow");
const macdSignalEl = document.getElementById("macdSignal");

let priceChart, rsiChart, macdChart;

function destroyCharts() {
  [priceChart, rsiChart, macdChart].forEach(ch => ch && ch.destroy && ch.destroy());
}

async function fetchKlines(symbol, interval, limit = 500) {
  const url = `https://api.binance.com/api/v3/klines?symbol=${symbol}&interval=${interval}&limit=${limit}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Binance error: ${res.status}`);
  const data = await res.json();
  // kline format: [ openTime, open, high, low, close, volume, closeTime, ... ]
  const times = data.map(d => new Date(d[0]));
  const closes = data.map(d => parseFloat(d[4]));
  return { times, closes };
}

function lineDataset(label, data) {
  return { label, data, borderWidth: 2, tension: 0.15, pointRadius: 0 };
}

function barDataset(label, data) {
  return { type: 'bar', label, data };
}

async function render() {
  const symbol = symbolEl.value;
  const interval = intervalEl.value;
  const emaPeriod = parseInt(emaEl.value);
  const rsiPeriod = parseInt(rsiElInput.value);
  const macdFast = parseInt(macdFastEl.value);
  const macdSlow = parseInt(macdSlowEl.value);
  const macdSignal = parseInt(macdSignalEl.value);

  const { times, closes } = await fetchKlines(symbol, interval);

  const emaValues = ema(closes, emaPeriod);
  const rsiValues = rsi(closes, rsiPeriod);
  const macdObj = macd(closes, macdFast, macdSlow, macdSignal);
  const macdLine = macdObj.macd || [];
  const macdSignalLine = macdObj.signal || [];
  const macdHist = macdObj.histogram || [];

  const labels = times.map(t => t.toLocaleString());

  destroyCharts();

  priceChart = new Chart(priceEl.getContext('2d'), {
    type: 'line',
    data: {
      labels,
      datasets: [
        lineDataset('Close', closes),
        lineDataset(`EMA(${emaPeriod})`, emaValues),
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: { x: { display: false } }
    }
  });

  rsiChart = new Chart(rsiEl.getContext('2d'), {
    type: 'line',
    data: {
      labels,
      datasets: [ lineDataset(`RSI(${rsiPeriod})`, rsiValues) ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        y: { min: 0, max: 100, grid: { } },
        x: { display: false }
      },
      plugins: {
        annotation: {
          annotations: {}
        }
      }
    }
  });

  macdChart = new Chart(macdEl.getContext('2d'), {
    data: {
      labels,
      datasets: [
        lineDataset('MACD', macdLine),
        lineDataset('Signal', macdSignalLine),
        barDataset('Histogram', macdHist),
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: { x: { display: false } }
    }
  });
}

btn.addEventListener('click', () => render());

(async () => {
  await init(); // load wasm (expects ./pkg in /www)
  await render();
})();
