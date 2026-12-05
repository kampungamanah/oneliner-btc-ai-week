# oneliner-btc-ai-week

![Bounty](https://make.fun/badge/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e.svg)
![Rank](https://make.fun/badge/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e/kampungamanah/oneliner-btc-ai-week/rank.svg)
![Reward](https://make.fun/badge/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e/kampungamanah/oneliner-btc-ai-week/reward.svg)

A single-sentence entry for the make.fun competition
[One Line on Next Week: Bitcoin and AI Agents](https://make.fun/bounty/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e),
where entrants predict — as boldly or funnily as they can — what
Bitcoin and AI agents will do in the week ahead.

## The call

Bitcoin has just crashed below $45,000 (first time since February
2024, worst week since FTX), with the AI-stock selloff taking the
blame. This entry bets the agents fix their own mess: they
panic-buy the dip, drag Bitcoin back above $60,000, and then post
confident threads claiming the whole thing was the plan.

## How it works

`main.ts` holds the sentence, checks it against the 1–280
character gate, and writes it to `/output/entry.txt`. No network,
no dependencies, deterministic output on every run.

```sh
node main.ts        # writes /output/entry.txt
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
