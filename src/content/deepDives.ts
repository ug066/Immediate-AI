import type { LongFormBlock, RelatedLink } from "@/components/LongForm";

type DeepDive = {
  label: string;
  title: string;
  intro: string;
  blocks: LongFormBlock[];
  related: RelatedLink[];
};

/*
 * Long-form content for the inner pages. Each page targets a different
 * search intent so the pages do not compete with each other:
 *  - ai-trading-platform        → "what does an AI trading platform do / which one" (overview)
 *  - automated-trading-system   → "what is an automated trading system / how it works" (informational)
 *  - automated-trading-software → "which software / tools / how to choose" (commercial)
 *  - ai-trading-assistant       → "AI assistant for trading decisions" (use case)
 *  - ai-trading-chart-analysis  → "AI chart / technical analysis" (feature)
 */

export const PLATFORM_DEEP_DIVE: DeepDive = {
  label: "Platform Guide",
  title: "What An AI Trading Platform Actually Does (And What It Does Not)",
  intro:
    "An AI trading platform is a set of research tools in one place. It speeds up the slow parts of trading, such as scanning, charting and testing, and leaves the decisions to you. Here is how the pieces fit together and how to get real value from them.",
  blocks: [
    {
      heading: "From Raw Data To A Clear Read",
      paragraphs: [
        "Markets produce more data than any one person can watch. Price, volume, volatility and momentum change every second across thousands of instruments. An AI trading platform processes that stream and turns it into a short, plain language summary: what is moving, how strongly, and whether the move fits the conditions you care about.",
        "The value is not that the software knows the future. It does not. The value is time. Work that used to take an hour of flicking between charts is condensed into a read you can check in a few minutes, so you spend your attention on judgment instead of collection.",
      ],
    },
    {
      heading: "The Core Tools And When To Use Each",
      paragraphs: [
        "Each tool on the platform answers a different question. Using them in the right order is what turns a pile of features into a process.",
      ],
      bullets: [
        "AI market analysis: what is happening across my markets right now?",
        "AI chart analysis: where are the key levels and patterns on this chart?",
        "Strategy builder: what exactly are my entry, exit and risk rules?",
        "Backtesting: how would those rules have behaved in past conditions?",
        "Paper trading simulator: how do the rules behave live, without real money?",
        "Risk management: how much can I lose on this trade, and is that acceptable?",
        "AI trading signals: which current setups match the rules I already tested?",
      ],
    },
    {
      heading: "A Simple Weekly Workflow",
      paragraphs: [
        "Start the week with market analysis to see which markets are trending and which are range-bound. Write or adjust your rules in the strategy builder for the conditions you see. Backtest any change before using it, then run it in the paper trading simulator for at least a few weeks.",
        "Only when a strategy has a clear, tested logic and you understand its losing streaks should you consider real capital, and even then with small position sizes set by the risk tools. Review every closed trade at the end of the week and note whether you followed your plan. Discipline, not prediction, is the edge most traders are missing.",
      ],
    },
    {
      heading: "Honest Limits You Should Know",
      paragraphs: [
        "No platform can guarantee profits, and you should be wary of any that claims to. Backtests can look better than live results because of slippage, fees and changing market conditions. Signals can be wrong. AI summaries are only as good as the data behind them.",
        "Treat every output as research, not instruction. Trading can lose you money, including more than you expect in fast markets. Read the risk disclaimer and only trade with money you can afford to lose.",
      ],
    },
    {
      heading: "Who The Platform Is For",
      paragraphs: [
        "The platform suits beginners who want to learn with paper trading before risking money, and experienced traders who want to cut research time and test ideas faster. It is not built for people looking for a hands-off way to get rich. Every trade decision stays with you.",
      ],
    },
  ],
  related: [
    { label: "How to backtest a trading strategy", href: "/guides/how-to-backtest-a-trading-strategy" },
    { label: "Paper trading for beginners", href: "/guides/paper-trading-for-beginners" },
    { label: "How an automated trading system works", href: "/automated-trading-system" },
  ],
};

export const SYSTEM_DEEP_DIVE: DeepDive = {
  label: "In Depth",
  title: "How To Design An Automated Trading System That Holds Up",
  intro:
    "Any automated trading system is only as good as the rules inside it. The software is the engine, but you decide where it goes. This section walks through how a rule-based system is built, tested and kept honest over time.",
  blocks: [
    {
      heading: "Rule-Based Versus Discretionary Trading",
      paragraphs: [
        "Discretionary traders decide case by case, using experience and feel. Systematic traders write their decisions down as rules in advance: if these conditions are met, enter; if this happens, exit. An automated trading system is simply a systematic approach where software checks the conditions for you.",
        "The big advantage of rules is consistency. A rule does not get scared after three losses or greedy after three wins. The big disadvantage is rigidity: rules built for one kind of market can struggle when conditions change. Good system design is about balancing the two.",
      ],
    },
    {
      heading: "The Four Rules Every System Needs",
      paragraphs: [
        "Whatever market you trade, a complete system answers four questions clearly enough that two people reading the rules would take the same trade.",
      ],
      bullets: [
        "Market filter: which instruments and conditions does the system trade, and which does it ignore?",
        "Entry rule: exactly what has to happen before a position is opened?",
        "Exit rules: where is the stop loss, and what closes a winning trade?",
        "Position sizing: how much capital is at risk per trade, usually a small fixed percentage of the account?",
      ],
    },
    {
      heading: "Testing: Backtest, Then Forward Test",
      paragraphs: [
        "Backtesting replays your rules over historical data to see how they would have behaved. It is the fastest way to find a broken idea, but it is easy to fool yourself. If you keep adjusting the rules until the past looks perfect, you are fitting the noise, not finding an edge. This is called overfitting.",
        "To guard against it, keep a slice of history aside that you never tune on and check the finished rules against it once. Then forward test in a paper trading simulator, where the system meets data it has never seen. If live paper results are far worse than the backtest, the system is not ready.",
      ],
    },
    {
      heading: "Why Most Automated Systems Fail",
      paragraphs: [
        "Systems rarely fail because the software breaks. They fail because of the assumptions behind them.",
      ],
      bullets: [
        "Ignoring costs: spreads, fees and slippage can turn a small paper edge into a real loss.",
        "Too many rules: every extra condition makes a backtest look better and live results worse.",
        "Position sizes that are too large: a normal losing streak wipes out the account.",
        "Switching systems after a few losses, before the results mean anything.",
        "Running fully on autopilot and not noticing when market conditions change.",
      ],
    },
    {
      heading: "Keeping A Human In The Loop",
      paragraphs: [
        "That is why Immediate AI automates scanning, testing and risk calculation, but asks you to approve every trade. You keep the consistency of rules and the judgment to step aside when something looks wrong, such as a major news event the rules were never built for.",
        "Review your system on a schedule, for example once a month, rather than after every trade. Compare live results with what your testing said to expect. If the gap keeps growing, pause and investigate instead of adding more rules.",
      ],
    },
  ],
  related: [
    { label: "See the automated trading software and tools", href: "/automated-trading-software" },
    { label: "How to backtest a trading strategy", href: "/guides/how-to-backtest-a-trading-strategy" },
    { label: "Risk management and position sizing basics", href: "/guides/risk-management-position-sizing" },
  ],
};

export const SOFTWARE_DEEP_DIVE: DeepDive = {
  label: "Buyer's Guide",
  title: "How To Choose Automated Trading Software",
  intro:
    "There are hundreds of automated trading software products, and many make big promises. This checklist helps you compare tools on what actually matters: transparency, testing, risk controls and who stays in charge of your money.",
  blocks: [
    {
      heading: "Features Worth Paying Attention To",
      paragraphs: [
        "Good software helps you understand and test your decisions. Look for these capabilities before anything else.",
      ],
      bullets: [
        "Explanations: every alert or signal should say why it fired, in words you can check.",
        "Backtesting with costs: tests should include spreads and fees, not just raw price moves.",
        "A paper trading mode: you should be able to run strategies on live data without real money.",
        "Risk tools: position size, stop loss and total exposure calculated before you place a trade.",
        "Control: you decide when trades are placed, and you can switch automation off at any time.",
        "Data clarity: the software should tell you where its market data comes from.",
      ],
    },
    {
      heading: "Red Flags To Avoid",
      paragraphs: [
        "Some warning signs show up again and again in poor or fraudulent trading products. Regulators such as the CFTC have published warnings about AI trading scams. Walk away if you see any of the following.",
      ],
      bullets: [
        "Guaranteed returns, fixed daily profits or win rates that sound too good to be true.",
        "Pressure to deposit quickly, or to deposit more to unlock withdrawals.",
        "No clear explanation of how signals are generated.",
        "Celebrity endorsements you cannot verify on the celebrity's own channels.",
        "Requests for remote access to your computer or for your exchange passwords.",
      ],
    },
    {
      heading: "Software Versus A Full Trading System",
      paragraphs: [
        "Software is the toolkit. A trading system is the set of rules you run with that toolkit. Buying better software will not fix a system with no edge or with risk that is too large. Decide your rules first, then choose software that lets you express, test and monitor those rules clearly.",
        "If you are new to systematic trading, start with how an automated trading system works and come back to the tools once your rules are written down.",
      ],
    },
    {
      heading: "Questions To Ask Before You Start",
      paragraphs: [
        "Before using any trading software with real money, you should be able to answer yes to each of these questions.",
      ],
      bullets: [
        "Have I tested the strategy over a long period, including bad markets?",
        "Have I paper traded it for several weeks and compared results with the backtest?",
        "Do I know the most I can lose on a single trade and in a bad month?",
        "Can I explain every rule in one sentence?",
        "Am I only using money I can afford to lose?",
      ],
    },
  ],
  related: [
    { label: "What is an automated trading system and how it works", href: "/automated-trading-system" },
    { label: "Paper trading for beginners", href: "/guides/paper-trading-for-beginners" },
    { label: "Read the risk disclaimer", href: "/risk-disclaimer" },
  ],
};

export const ASSISTANT_DEEP_DIVE: DeepDive = {
  label: "Using The Assistant",
  title: "How To Work With An AI Trading Assistant",
  intro:
    "An AI trading assistant is most useful when you treat it like a sharp research partner, not an oracle. Ask clear questions, check its reasoning and keep the final decision for yourself.",
  blocks: [
    {
      heading: "What The Assistant Is Good At",
      paragraphs: [
        "The assistant is fast at the tasks that wear traders down: summarising price action across many markets, describing what an indicator is showing, listing the levels that matter on a chart and calculating the size of a position for a given stop loss.",
        "It is also useful for learning. Ask it to explain a term, such as average true range or a moving average crossover, and it will describe it in plain language using the chart you are looking at.",
      ],
    },
    {
      heading: "Good Questions Get Good Answers",
      paragraphs: [
        "Specific questions lead to specific, checkable answers. Vague questions lead to vague answers. A few examples of questions that work well:",
      ],
      bullets: [
        "Which of my watchlist markets moved more than usual today, and on what volume?",
        "Where are the nearest support and resistance levels on this four-hour chart?",
        "Does today's setup match the entry rules of my saved strategy? Which rule fails?",
        "If my stop is below the last swing low, what position size keeps my risk at one percent?",
      ],
    },
    {
      heading: "Where It Can Go Wrong",
      paragraphs: [
        "AI can be confidently wrong. It can miss breaking news, misread thin or unusual markets, or describe a pattern that does not hold up. Always check the chart yourself before acting on a summary, and be extra careful around major economic releases and earnings dates.",
        "The assistant never places trades on its own, and it is not financial advice. It does not know your full financial situation, so decisions about how much to invest, and whether to trade at all, stay with you.",
      ],
    },
    {
      heading: "Markets The Assistant Covers",
      paragraphs: [
        "The assistant works across the markets you follow on the platform, including major stocks and indices, crypto, forex pairs and commodities. Each market behaves differently: crypto trades around the clock, forex is driven heavily by interest rates, and single stocks react sharply to company news. Ask the assistant how a market usually behaves before you apply a strategy that was built for a different one.",
      ],
    },
  ],
  related: [
    { label: "AI trading chart analysis in plain English", href: "/ai-trading-chart-analysis" },
    { label: "Risk management and position sizing basics", href: "/guides/risk-management-position-sizing" },
    { label: "Explore the full AI trading platform", href: "/ai-trading-platform" },
  ],
};

export const CHART_DEEP_DIVE: DeepDive = {
  label: "Chart Reading 101",
  title: "How AI Chart Analysis Works And How To Read It",
  intro:
    "Technical analysis is the study of price and volume to understand how buyers and sellers are behaving. AI chart analysis does the scanning and marking for you. Knowing the basics behind it helps you judge when to trust a reading and when to question it.",
  blocks: [
    {
      heading: "Support, Resistance And Trend",
      paragraphs: [
        "Support is a price area where buying has repeatedly stopped a fall. Resistance is an area where selling has repeatedly stopped a rise. A trend is a series of higher highs and higher lows (uptrend) or lower highs and lower lows (downtrend).",
        "The AI marks these areas by finding where price has turned multiple times and where volume clustered. Treat them as zones, not exact lines. Price often pokes through a level briefly before reversing.",
      ],
    },
    {
      heading: "Common Patterns The Analysis Looks For",
      paragraphs: [
        "Chart patterns are repeated shapes that show a shift in the balance between buyers and sellers. None of them works every time, which is why the analysis also reports how clean the pattern is and what would invalidate it.",
      ],
      bullets: [
        "Breakouts and breakdowns through well-tested support or resistance.",
        "Double tops and double bottoms near major levels.",
        "Triangles and flags, which often appear as pauses inside a trend.",
        "Divergence, where price makes a new high or low but momentum does not.",
      ],
    },
    {
      heading: "Indicators In Plain English",
      paragraphs: [
        "Indicators are formulas applied to price and volume. The analysis translates the most common ones into simple statements so you know what they are saying without memorising formulas.",
      ],
      bullets: [
        "Moving averages smooth price to show direction; price above a rising average suggests an uptrend.",
        "RSI measures the speed of recent moves; very high or low readings suggest a move is stretched.",
        "MACD compares two moving averages to show changes in momentum.",
        "Average true range (ATR) measures typical volatility and helps place sensible stops.",
      ],
    },
    {
      heading: "Timeframes Change The Story",
      paragraphs: [
        "A chart can be in an uptrend on the daily timeframe and a downtrend on the fifteen-minute timeframe at the same time. Neither is wrong; they answer different questions. Decide which timeframe your strategy trades on and check one higher timeframe for context before acting on any reading.",
      ],
    },
    {
      heading: "Using The Analysis Responsibly",
      paragraphs: [
        "Chart analysis describes probabilities, not certainties. Use it to build a plan with a clear entry, a stop loss and a reason, then test that plan with backtesting and paper trading before using real money. If a reading and your own view of the chart disagree, that is a signal to slow down, not to trade bigger.",
      ],
    },
  ],
  related: [
    { label: "How to backtest a trading strategy", href: "/guides/how-to-backtest-a-trading-strategy" },
    { label: "Meet the AI trading assistant", href: "/ai-trading-assistant" },
    { label: "Explore the full AI trading platform", href: "/ai-trading-platform" },
  ],
};
