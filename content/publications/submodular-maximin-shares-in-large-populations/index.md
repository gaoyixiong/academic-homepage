---
title: 'A $(1-1/e-\varepsilon)$ Approximation for Submodular Maximin Shares in Large Populations'
summary: |
  **Yixiong Gao**, [Chenyang Xu](https://chenyang-1995.github.io/), and [Ruilong Zhang](https://ruilong-zhang.github.io/).
abstract: |
  An agent's maximin share (MMS) is the largest value she can guarantee by partitioning the goods into as many bundles as there are agents and receiving the least valuable bundle. We present a randomized algorithm that computes a $(1-1/e-\varepsilon)$-MMS allocation using polynomially many value queries when valuations are nonnegative, monotone, and submodular. Specifically, for every fixed $0<\varepsilon<1-1/e$, there exists a population threshold $n_0(\varepsilon)$, depending only on $\varepsilon$, such that given $n\ge n_0(\varepsilon)$ agents, $m$ indivisible goods, and a failure probability $0<\delta<1$, the algorithm returns pairwise disjoint bundles $X_1,\ldots,X_n$ satisfying $v_i(X_i)\ge (1-1/e-\varepsilon)\mu_i$ for all $i\in[n]$ with probability at least $1-\delta$, where $\mu_i$ denotes agent $i$'s maximin share. Its worst-case running time is polynomial in $n$, $m$, and $1+\log(1/\delta)$. Conversely, for every fixed integer $k\ge2$, we prove that achieving any fixed improvement over $1-(1-1/k)^k$ with success probability at least $2/3$ requires exponentially many value queries in $m$ for infinitely many $m$. This lower bound holds even for $k$ identical agents, for whom an exact MMS allocation always exists.

  The forest rounding technique of Chekuri, Kulkarni, Mehta, and Vondrák [APPROX'26] already achieves the desired approximation when all goods are small, since each agent loses at most her fractional share of a single good. At a high level, we reduce general instances to this small-goods regime. Our approach first assigns each agent a small integral bundle (her *base*) and then constructs a fractional completion over the remaining goods. To round the completion, we introduce a submodular proxy function that lower-bounds each agent's original valuation while capping every marginal value in the completion to be small, allowing forest rounding to be applied directly. We use hypergraph matching to select disjoint bases across agents; however, the accompanying fractional completions may still overload the supply of individual goods. We resolve these supply violations via configuration LP techniques, combining all of these components to obtain the $(1-1/e-\varepsilon)$-MMS guarantee.
date: 2026-12-30T17:01:39Z
publication_status: manuscript
links:
  - label: arXiv
    url: https://arxiv.org/abs/2612.48870
---
