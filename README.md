> 📊 **free trading signals — daily picks** · [daily picks](https://194-242-56-10.sslip.io/m/gh)

# Trading Signals Monorepo

**A fully typed, modular TypeScript toolkit for building algorithmic trading bots — from technical indicators all the way to a live bot controlled via Telegram.**

This monorepo contains the widely used [`trading-signals`](https://www.npmjs.com/package/trading-signals) library (production-tested and trusted by [hundreds of projects](https://github.com/bennycode/trading-signals/network/dependents) around the world), plus everything you need to turn those signals into a working trading bot: strategies, an exchange abstraction, and a chatbot front end.

Each part can be used on its own. Choose a package and add it to your app, or run the entire stack and control your bot from your phone.

## Highlights

- **Indicators built for streaming** — SMA, EMA, RSI, MACD, Bollinger Bands, and many others, with replace mode and lazy evaluation for both backtests and live use.
- **Composable strategies** — a small `Strategy` interface (return an `OrderAdvice` for each candle) lets you concentrate on signal logic while the framework handles session state, order placement, fills, and broker quirks. It includes ready-to-use building blocks, and you can also write strategies as a list of rules that the engine evaluates against each candle’s facts.
- **Visual backtesting in your browser** — test any strategy against historical candles using interactive charts, trade markers, and P&L stats at **[typedtrader.com/backtest](https://typedtrader.com/backtest/)**. Adjust parameters and see results immediately, with no setup required.
- **Broker-agnostic execution** — a single exchange interface with type-safe schemas (Zod), WebSocket streaming, and paper-trading support. It works out of the box with [Alpaca Trading](https://alpaca.markets/), [Trading 212](https://www.trading212.com/), and [Interactive Brokers](https://www.interactivebrokers.com/), and is built so any other broker or exchange can plug in.
- **Control your bot from Telegram** — add accounts, create strategies with conversational wizards, watch prices, schedule recurring reports, and inspect live strategy state and configuration, all from a chat.
- **Modern TypeScript stack** — latest TypeScript version, ESM-native, Node LTS, Lerna-managed workspaces, tested with Vitest, and drizzle-backed persistence.

## Quickstart

```bash
npm install

# Run the full test matrix across all packages
npm test

# Launch the documentation site (Vocs)
npm run start:docs

# Start the Telegram bot (requires TELEGRAM_BOT_TOKEN in your env)
npm run start:bot
```

## Packages

The project uses [Lerna](https://lerna.js.org/) to manage a [monorepo](https://monorepo.tools/) with independent versioning.

| Package | Description |
| --- | --- |
| [**trading-signals**](./packages/trading-signals) | [Technical indicators](https://en.wikipedia.org/wiki/Technical_indicator) (SMA, EMA, RSI, MACD, Bollinger Bands, ...) for algorithmic trading, with streaming updates, replace mode, lazy evaluation, and memory efficiency. Battle-tested in production. |
| [**trading-signals-cli**](./packages/trading-signals-cli) | Terminal access to every indicator in the library. Pipe in candles or prices and get the indicator’s reading as JSON—no script needed for a quick check. |
| [**trading-strategies**](./packages/trading-strategies) | [Trading strategies](https://en.wikipedia.org/wiki/Trading_strategy) that combine indicators into actionable advice. Ships with a library of ready-to-use strategies, each written as a list of rules, and stop-loss and take-profit kill switches any of them can add. |
| [**@typedtrader/exchange**](./packages/exchange) | Unified exchange interface for different brokers ([Alpaca](https://alpaca.markets/), [Trading 212](https://www.trading212.com/) and [Interactive Brokers](https://www.interactivebrokers.com/)). Type-safe data transformation, WebSocket candles and order updates, paper- and live-trading environments behind a single API. |
| [**@typedtrader/exchange-cli**](./packages/exchange-cli) | Terminal access to the same broker clients. Check balances, search instruments, place and cancel orders, and stream candles or fills as NDJSON, with JSON on stdout for piping into `jq` or scripts. |
| [**@typedtrader/messaging**](./packages/messaging) | Remote-control layer for your personal trading bot via [Telegram](https://core.telegram.org/bots). Add accounts, run strategies, watch prices, schedule reports, and inspect live strategy state — all from chat. Persistence via SQLite + Drizzle ORM. |
| [**trading-signals-docs**](./packages/trading-signals-docs) | [Documentation site and visual backtester](https://typedtrader.com/) built with [Vocs](https://vocs.dev/). Explore every indicator in action, then [backtest strategies](https://typedtrader.com/backtest/) against real historical candles with charts, trade markers, and P&L stats. |

## How it fits together

At the foundation, **trading-signals** provides technical indicators like SMA, EMA, RSI, and Bollinger Bands. **trading-strategies** builds on top of them to produce actionable trading advice and ships kill-switch protection out of the box. **@typedtrader/exchange** abstracts away broker differences so strategies can run against any supported exchange. Finally, **@typedtrader/messaging** ties it all together into a chatbot that lets you operate your bot remotely.

```mermaid
graph TD
    messaging["@typedtrader/messaging (Chatbot)"]

    messaging --> session["AccountRuntime (online: runs strategies on a broker account)"]
    website["typedtrader.com (Visual Backtester)"] --> backtest["BacktestExecutor (offline: replays historical candles on an AccountRuntime)"]

    session --> strategies["trading-strategies"]
    session --> exchange["@typedtrader/exchange"]
    backtest --> strategies
    backtest --> exchange

    strategies --> signals["trading-signals"]

    signals --> SMA
    signals --> EMA
    signals --> BBANDS["Bollinger Bands"]
    signals --> more["..."]

    exchange --> Alpaca
    exchange --> T212["Trading 212"]
    exchange --> IBKR["Interactive Brokers"]
    exchange --> more-exchanges["..."]
```


---

### 📡 Daily signals

- free trading signals — daily picks → https://194-242-56-10.sslip.io/m/gh
- [Get the picks →](https://194-242-56-10.sslip.io/m/gh)
