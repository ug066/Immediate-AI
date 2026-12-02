import type { LongFormBlock } from "@/components/LongForm";

export type Guide = {
  slug: string;
  /** Shown as the H1 */
  title: string;
  /** Page <title>, kept under ~45 characters (" | Immediate AI" is added) */
  metaTitle: string;
  description: string;
  published: string; // ISO date
  updated: string; // ISO date
  readingMinutes: number;
  intro: string[];
  sections: LongFormBlock[];
  takeaways: string[];
  related: Array<{ label: string; href: string }>;
};

export const GUIDES: Guide[] = [
  {
    slug: "how-to-backtest-a-trading-strategy",
    title: "How To Backtest A Trading Strategy (Without Fooling Yourself)",
    metaTitle: "How To Backtest A Trading Strategy",
    description:
      "A step-by-step guide to backtesting a trading strategy: writing clear rules, choosing data, including costs, avoiding overfitting and reading the results.",
    published: "2026-12-02",
    updated: "2026-12-02",
    readingMinutes: 9,
    intro: [
      "Backtesting means running a trading strategy over historical market data to see how it would have performed. Done well, it is the cheapest way to throw out bad ideas before they cost real money. Done badly, it produces beautiful charts that fall apart the moment you trade live.",
      "This guide walks through a practical process that works for stocks, crypto, forex or any other market, and highlights the traps that catch most beginners.",
    ],
    sections: [
      {
        heading: "Step 1: Write Rules A Computer Could Follow",
        paragraphs: [
          "A backtest can only test what is written down. \"Buy when it looks strong\" cannot be tested. \"Buy when the closing price crosses above the 50-day moving average and volume is above its 20-day average\" can.",
          "Write down your market filter, entry rule, stop loss, exit rule and position size. If any rule needs your judgment in the moment, the backtest will not reflect how you actually trade.",
        ],
        bullets: [
          "Market and timeframe: for example, large-cap US stocks on the daily chart.",
          "Entry: the exact condition that opens a trade.",
          "Stop loss: where you admit the idea is wrong.",
          "Exit: a target, a trailing stop or a time limit.",
          "Size: the percentage of the account risked per trade.",
        ],
      },
      {
        heading: "Step 2: Choose Enough Of The Right Data",
        paragraphs: [
          "Use data that covers different market conditions: rising, falling and sideways periods. A strategy tested only during a strong bull market tells you very little about how it handles a crash.",
          "Make sure the data matches how you will trade. If you trade the four-hour chart, test on four-hour data. For stocks, watch out for survivorship bias: testing only on companies that exist today ignores the ones that went bankrupt, which makes results look better than reality.",
        ],
      },
      {
        heading: "Step 3: Include Realistic Costs",
        paragraphs: [
          "Every real trade pays something: a spread, a commission, a funding fee or slippage when the price moves between your decision and your fill. Strategies that trade often are especially sensitive to these costs.",
          "Add a cost to every simulated trade. A useful habit is to run the test again with costs doubled. If a strategy only survives with perfect fills, it does not have much of an edge.",
        ],
      },
      {
        heading: "Step 4: Split Your Data To Avoid Overfitting",
        paragraphs: [
          "Overfitting happens when you tune a strategy so closely to past data that it learns the noise instead of a real pattern. The warning sign is a strategy with many parameters, each set to a very precise value, that only works on the exact period you tested.",
          "To guard against it, split your history in two. Build and adjust the strategy on the first part (in-sample). When you are finished, run it once on the second part (out-of-sample) without changing anything. If performance collapses, the strategy was probably overfitted.",
        ],
        bullets: [
          "Prefer fewer rules over more rules.",
          "Prefer parameter values that work across a range (for example 40 to 60 days) over one magic number.",
          "Test on more than one market if the logic should apply broadly.",
        ],
      },
      {
        heading: "Step 5: Read The Results Properly",
        paragraphs: [
          "Total return is the least useful number on its own. Look at how the return was earned and what it cost you along the way.",
        ],
        bullets: [
          "Maximum drawdown: the largest drop from a peak. Could you live through it without quitting?",
          "Number of trades: a few dozen trades is not enough to trust the results.",
          "Win rate and average win versus average loss: a low win rate can be fine if winners are much larger than losers.",
          "Longest losing streak: plan for a live streak at least as long as this.",
          "Consistency: are profits spread across years, or do one or two trades carry everything?",
        ],
      },
      {
        heading: "Step 6: Forward Test Before Using Real Money",
        paragraphs: [
          "A backtest is evidence, not proof. The next step is a forward test in a paper trading simulator, where the strategy meets live data it has never seen. Run it for several weeks or a meaningful number of trades and compare the results with your backtest.",
          "Some difference is normal. A large gap means something in the backtest was unrealistic, such as costs, fills or data quality. Fix the cause before going further.",
        ],
      },
    ],
    takeaways: [
      "Only clearly written rules can be backtested.",
      "Test across different market conditions and include realistic costs.",
      "Keep an out-of-sample period to catch overfitting.",
      "Judge results by drawdown and consistency, not just total return.",
      "Always forward test with paper trading before risking real money.",
    ],
    related: [
      { label: "Paper trading for beginners", href: "/guides/paper-trading-for-beginners" },
      { label: "How an automated trading system works", href: "/automated-trading-system" },
      { label: "Risk management and position sizing basics", href: "/guides/risk-management-position-sizing" },
    ],
  },
  {
    slug: "paper-trading-for-beginners",
    title: "Paper Trading For Beginners: Practice Trading Without Risking Money",
    metaTitle: "Paper Trading For Beginners",
    description:
      "What paper trading is, how to set up a paper trading account, how long to practise and how to move to real money safely. A practical guide for beginners.",
    published: "2026-12-02",
    updated: "2026-12-02",
    readingMinutes: 8,
    intro: [
      "Paper trading is simulated trading. You place trades on live market prices with virtual money, so you can learn how markets move, test a strategy and build habits without risking real capital.",
      "It is the single best first step for a new trader, as long as you treat it seriously. This guide explains how.",
    ],
    sections: [
      {
        heading: "Why Paper Trading Matters",
        paragraphs: [
          "Most beginners lose money for reasons that have nothing to do with their strategy: clicking the wrong button, sizing positions too large, moving a stop loss out of hope, or not understanding how a market behaves overnight. Paper trading lets you make those mistakes for free.",
          "It also gives you data. After a few weeks you have a record of real decisions on live prices, which tells you far more about a strategy than an idea in your head.",
        ],
      },
      {
        heading: "How To Set Up Your Practice Account",
        paragraphs: [
          "Set your virtual balance to the amount you would realistically start with. Practising with a million in virtual money and then trading a few hundred in real money teaches the wrong habits.",
        ],
        bullets: [
          "Use the same market and timeframe you plan to trade for real.",
          "Use the same position sizing rules, for example risking one percent per trade.",
          "Write down your rules before you start, so you are testing a plan, not improvising.",
          "Keep a trading journal: why you entered, where your stop was and what happened.",
        ],
      },
      {
        heading: "Treat Virtual Money Like Real Money",
        paragraphs: [
          "The biggest weakness of paper trading is that losses do not hurt. That makes it easy to take trades you would never take with real money, or to ignore your stop loss because nothing is at stake.",
          "Hold yourself to the same rules you will use live. If you break a rule, write it in your journal. Breaking rules on paper is a strong signal you will break them under real pressure too.",
        ],
      },
      {
        heading: "What To Measure",
        paragraphs: [
          "Measure the process as much as the result. A losing trade that followed your plan is a good trade. A winning trade that broke your plan is a warning.",
        ],
        bullets: [
          "Rule-following rate: what percentage of trades followed your written plan?",
          "Average win versus average loss.",
          "Largest drawdown on the account.",
          "How your results compare with your backtest of the same rules.",
        ],
      },
      {
        heading: "How Long Should You Paper Trade?",
        paragraphs: [
          "There is no magic number, but a useful target is enough trades to see both a winning and a losing streak, often several weeks to a few months depending on how often your strategy trades. Thirty or more trades is a reasonable minimum before drawing any conclusions.",
          "Move on when you have followed your rules consistently, understand your strategy's normal ups and downs, and your paper results are broadly in line with your backtest.",
        ],
      },
      {
        heading: "Moving To Real Money Safely",
        paragraphs: [
          "Real money changes how you feel, even when the trades are identical. Start with a smaller size than you used on paper and increase only after another stretch of rule-following.",
          "Remember that live trading includes costs and slippage that a simulator may not fully reflect. Only trade money you can afford to lose, and read the risk disclaimer before you begin.",
        ],
      },
    ],
    takeaways: [
      "Paper trading lets you learn and make mistakes without losing money.",
      "Use a realistic balance and the same rules you will use live.",
      "Judge yourself on following the plan, not just on profit.",
      "Aim for at least 30 trades before drawing conclusions.",
      "Start real trading small; emotions change when money is real.",
    ],
    related: [
      { label: "How to backtest a trading strategy", href: "/guides/how-to-backtest-a-trading-strategy" },
      { label: "Risk management and position sizing basics", href: "/guides/risk-management-position-sizing" },
      { label: "Explore the AI trading platform", href: "/ai-trading-platform" },
    ],
  },
  {
    slug: "risk-management-position-sizing",
    title: "Trading Risk Management: Position Sizing And Stop Losses Explained",
    metaTitle: "Risk Management & Position Sizing",
    description:
      "Learn trading risk management basics: the one percent rule, how to calculate position size, where to place stop losses and how to survive losing streaks.",
    published: "2026-12-02",
    updated: "2026-12-02",
    readingMinutes: 8,
    intro: [
      "Risk management decides how much you lose when you are wrong, and every trader is wrong often. It is the part of trading you control completely, which makes it the most important skill to learn first.",
      "This guide covers the basics: how much to risk, how to size a position, where to put a stop loss and how to think about losing streaks.",
    ],
    sections: [
      {
        heading: "Risk Per Trade: The One Percent Rule",
        paragraphs: [
          "A common guideline is to risk no more than one to two percent of your account on any single trade. Risk here means the amount you lose if your stop loss is hit, not the size of the position.",
          "Small risk per trade keeps you in the game. At one percent risk, ten losses in a row costs roughly ten percent of the account. At ten percent risk, the same streak can wipe out most of it.",
        ],
      },
      {
        heading: "How To Calculate Position Size",
        paragraphs: [
          "Position size comes from three numbers: your account size, your risk percentage and the distance between your entry and your stop loss.",
          "Formula: position size = (account size × risk %) ÷ (entry price − stop price).",
          "Example: with a 5,000 account and one percent risk, you are willing to lose 50. If you buy at 100 with a stop at 95, the distance is 5 per share, so the position is 50 ÷ 5 = 10 shares. A wider stop means a smaller position; a tighter stop allows a larger one. The money at risk stays the same.",
        ],
      },
      {
        heading: "Where To Place A Stop Loss",
        paragraphs: [
          "A stop loss should sit where your trade idea is proven wrong, not at a random distance chosen to make the position bigger.",
        ],
        bullets: [
          "Structure-based: just beyond a recent swing low (for a buy) or swing high (for a sell).",
          "Volatility-based: a multiple of the average true range (ATR), so the stop respects normal price noise.",
          "Time-based: exit if the trade has not worked within a set number of bars.",
        ],
      },
      {
        heading: "Risk Versus Reward",
        paragraphs: [
          "Compare the distance to your stop with the distance to a realistic target. A trade risking 1 to make 2 only needs to win about a third of the time to break even before costs. A trade risking 2 to make 1 needs to win about two thirds of the time.",
          "This does not mean every trade needs a big target. It means your win rate and your reward-to-risk ratio must work together, and your backtest should confirm they do.",
        ],
      },
      {
        heading: "Plan For Losing Streaks",
        paragraphs: [
          "Even a sound strategy will have runs of consecutive losses. Check the longest losing streak in your backtest and assume the live one could be longer.",
          "Many traders also set a daily or weekly loss limit. If the limit is hit, they stop trading and review. This prevents one bad day from turning into a disaster driven by frustration.",
        ],
      },
      {
        heading: "Total Exposure And Correlation",
        paragraphs: [
          "Five open trades at one percent risk each is five percent at risk, and if all five are in closely related markets, such as several tech stocks or several crypto coins, they may all lose together. Keep track of total open risk, not just risk per trade.",
          "Leverage magnifies both gains and losses. If you use it, size positions by the risk formula above, not by how much leverage is available.",
        ],
      },
    ],
    takeaways: [
      "Risk a small, fixed percentage of the account per trade.",
      "Calculate position size from your stop distance, not the other way round.",
      "Place stops where the trade idea is proven wrong.",
      "Expect losing streaks and set daily or weekly loss limits.",
      "Watch total exposure across related positions.",
    ],
    related: [
      { label: "How to backtest a trading strategy", href: "/guides/how-to-backtest-a-trading-strategy" },
      { label: "Paper trading for beginners", href: "/guides/paper-trading-for-beginners" },
      { label: "Read the risk disclaimer", href: "/risk-disclaimer" },
    ],
  },
];

export function getGuide(slug: string) {
  return GUIDES.find((g) => g.slug === slug);
}
