---
title: 'Submodular Maximization with Comparison Oracle: Continuous Greedy without Values'
summary: |
  **Yixiong Gao**, [Zongqi Wan](https://zongqiwan.com/), and [Ruilong Zhang](https://ruilong-zhang.github.io/).
abstract: |
  We study the maximization of a nonnegative monotone submodular function $f\colon 2^E\to\mathbb{R}_{\ge 0}$ given only a comparison oracle that answers whether $f(S)\le f(T)$ for any two (possibly infeasible) subsets $S,T\subseteq E$. For every fixed $\epsilon>0$, we give randomized polynomial-time algorithms achieving an expected $(1-1/e-\epsilon)$-approximation for a matroid and a constant number of knapsack constraints, matching value-oracle hardness up to an additive $\epsilon$. More generally, given an $\alpha$-approximate additive optimization oracle for a down-closed polytope $P\subseteq[0,1]^E$ containing all feasible incidence vectors, our algorithm produces a polynomial-size list of points in $P$; with high probability, the multilinear extension of $f$ at some point is at least $(1-e^{-\alpha}-\epsilon)$ times the integral optimum. We obtain an integral solution by rounding each point using a variant of classical contention resolution or swap rounding, then comparing the resulting feasible sets.

  Although continuous greedy estimates each element's expected marginal gain, its analysis compares only two sums of these gains: one for the chosen direction and one for an optimal solution. To replicate this comparison without numerical values, we use self-generated thresholds produced by $f$ itself. Sampling two sets $S$ and $R$ over a common random background, we score each small block $T$ by how often $f(S)\le f(R) < f(S\cup T)$. These scores update each block's probing frequency while element prices steer the additive oracle toward feasible directions. An aggregate comparison inequality shows that these directions close a sufficiently large fraction of the optimality gap on average to recover the classical approximation ratio.
date: 2026-12-30T09:00:24Z
publication_status: manuscript
links:
  - label: arXiv
    url: https://arxiv.org/abs/2612.48037
---
