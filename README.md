# Hermes Example

A small example repository for experimenting with GitHub and coding agents.

## Real purpose

This repository exists to confirm that [@KALLAXBOT](https://github.com/KALLAXBOT) — an automated code-review agent — receives GitHub events and mentions, and can act on them: replying in threads, reviewing changes, and opening draft pull requests from its own fork. Merge decisions stay with the repository owner.

## Test log

| # | Test | Result |
|---|---|---|
| 1 | Webhook delivery and mention detection — issue [#1](https://github.com/WalkerFrederick/hermes-example/issues/1) | Mentions answered autonomously, including after restarts |
| 2 | Adversarial review of a deliberately buggy PR — issue [#2](https://github.com/WalkerFrederick/hermes-example/issues/2), PR [#2](https://github.com/WalkerFrederick/hermes-example/pull/2) | Correctness bugs found: random selection, rating validation, empty-input errors; fixes suggested and applied |
| 3 | Feature discussion — issue [#3](https://github.com/WalkerFrederick/hermes-example/issues/3) | Spec agreed: color-to-hex utility with literal black fallback for unknown colors |
| 4 | Autonomous implementation — PR [#4](https://github.com/WalkerFrederick/hermes-example/pull/4) | Agent implemented `colorToHex()` and `hexToColor()` with tests in its own fork and opened a draft PR |
| 5 | Documentation — issue [#5](https://github.com/WalkerFrederick/hermes-example/issues/5) | README updated to describe the repo's purpose and results |

## Getting started

1. Clone this repository.
2. Create a branch for your changes.
3. Make an update and open a pull request for review.

## Ideas to try

- Ask an agent to improve this README.
- Create an issue and propose a change.
- Review a pull request before merging it.