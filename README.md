# Position size calculator

A web page that works out how many lots to trade from your balance, the percentage you are willing to lose and the distance to your stop-loss.

```
lots = (balance × risk %) / (|entry − stop| × contract size)
```

The result is rounded **down** to 0.01 lots, so the loss at the stop stays within the limit. If even 0.01 lots is too much, the page says so.

## Run

Open `index.html` in a browser. There is nothing to install.

## Limits

It works for USD accounts and instruments priced in USD, such as XAUUSD and EURUSD. Pairs like USDJPY need a currency conversion that is not included. Spread, commission and slippage are not counted.

Not financial advice.
