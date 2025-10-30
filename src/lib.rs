use wasm_bindgen::prelude::*;
use serde::Serialize;

#[wasm_bindgen]
pub fn ema(prices: Vec<f64>, period: usize) -> Vec<f64> {
    let mut result = Vec::new();
    if period == 0 || prices.is_empty() {
        return result;
    }
    let k = 2.0 / (period as f64 + 1.0);
    let mut ema_prev = prices[0];
    for price in prices {
        ema_prev = price * k + ema_prev * (1.0 - k);
        result.push(ema_prev);
    }
    result
}

#[wasm_bindgen]
pub fn rsi(prices: Vec<f64>, period: usize) -> Vec<f64> {
    if period == 0 || prices.len() < 2 {
        return vec![];
    }
    let mut gains: Vec<f64> = Vec::with_capacity(prices.len());
    let mut losses: Vec<f64> = Vec::with_capacity(prices.len());
    gains.push(0.0);
    losses.push(0.0);
    for i in 1..prices.len() {
        let diff = prices[i] - prices[i - 1];
        if diff >= 0.0 {
            gains.push(diff);
            losses.push(0.0);
        } else {
            gains.push(0.0);
            losses.push(-diff);
        }
    }
    if gains.len() <= period {
        return vec![];
    }
    let mut avg_gain: f64 = gains[1..=period].iter().sum::<f64>() / period as f64;
    let mut avg_loss: f64 = losses[1..=period].iter().sum::<f64>() / period as f64;

    let mut rsi_values: Vec<f64> = Vec::with_capacity(prices.len());
    // seed with neutral values for first "period" slots
    for _ in 0..period {
        rsi_values.push(50.0);
    }

    for i in (period + 1)..gains.len() {
        avg_gain = (avg_gain * (period as f64 - 1.0) + gains[i]) / period as f64;
        avg_loss = (avg_loss * (period as f64 - 1.0) + losses[i]) / period as f64;

        let rs = if avg_loss == 0.0 { f64::INFINITY } else { avg_gain / avg_loss };
        let rsi = 100.0 - (100.0 / (1.0 + rs));
        rsi_values.push(rsi);
    }

    rsi_values
}

#[derive(Serialize)]
struct MacdOut {
    macd: Vec<f64>,
    signal: Vec<f64>,
    histogram: Vec<f64>,
}

#[wasm_bindgen]
pub fn macd(prices: Vec<f64>, fast: usize, slow: usize, signal: usize) -> JsValue {
    if prices.is_empty() || fast == 0 || slow == 0 || signal == 0 {
        return JsValue::from_serde(&MacdOut { macd: vec![], signal: vec![], histogram: vec![] }).unwrap();
    }
    // MACD line = EMA(fast) - EMA(slow)
    let ema_fast = ema(prices.clone(), fast);
    let ema_slow = ema(prices.clone(), slow);
    let len = ema_fast.len().min(ema_slow.len());
    let mut macd_line = Vec::with_capacity(len);
    for i in 0..len {
        macd_line.push(ema_fast[i] - ema_slow[i]);
    }
    let signal_line = ema(macd_line.clone(), signal);
    let len2 = macd_line.len().min(signal_line.len());
    let mut hist = Vec::with_capacity(len2);
    for i in 0..len2 {
        hist.push(macd_line[i] - signal_line[i]);
    }

    let out = MacdOut {
        macd: macd_line,
        signal: signal_line,
        histogram: hist,
    };
    JsValue::from_serde(&out).unwrap()
}
