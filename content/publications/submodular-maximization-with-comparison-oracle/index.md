---
title: 'Submodular Maximization with Comparison Oracle: Continuous Greedy without Values'
summary: |
  **Yixiong Gao**, [Zongqi Wan](https://zongqiwan.com/), and [Ruilong Zhang](https://ruilong-zhang.github.io/).
abstract: |
  We study the maximization of a nonnegative monotone submodular function $f\colon 2^E\to\mathbb{R}_{\ge0}$ given only a *comparison oracle* that answers whether $f(S)\le f(T)$ for any two (possibly infeasible) subsets $S,T\subseteq E$.
  For every fixed $\varepsilon>0$, we give randomized polynomial-time algorithms achieving an expected $(1-1/e-\varepsilon)$-approximation for a matroid constraint and a constant number of knapsack constraints, matching the value-oracle hardness up to an additive $\varepsilon$.
  More generally, suppose we are given an $\alpha$-approximate additive optimization oracle for a down-closed polytope $P\subseteq[0,1]^E$ containing the incidence vectors of all feasible sets.
  Our algorithm produces a polynomial-size list of points in $P$ such that, with high probability, the multilinear extension of $f$ at some point in the list is at least $(1-e^{-\alpha}-\varepsilon)$ times the *integral* optimum.
  To obtain an integral solution, we simply round each point in the list using a variant of classical contention resolution or swap rounding, and then compare the resulting feasible sets.

  Our algorithm builds on the observation that although continuous greedy estimates the expected marginal gain of each element, its analysis compares only two sums of these gains: one for the chosen direction and one for an optimal solution.
  To replicate this comparison without numerical values, we use *self-generated thresholds* produced by $f$ itself.
  Sampling two sets $S$ and $R$ over a common random background, we score each small block $T$ by how often $f(S)\le f(R) < f(S\cup T)$, use these scores to update how frequently each block is probed, and simultaneously maintain element prices that steer the additive oracle toward feasible directions.
  We establish an *aggregate comparison inequality* showing that these directions close a sufficiently large fraction of the optimality gap *on average* to recover the classical approximation ratio.
date: 2026-12-30T09:00:24Z
publication_status: manuscript
links:
  - label: arXiv
    url: https://arxiv.org/abs/2612.48037
---
