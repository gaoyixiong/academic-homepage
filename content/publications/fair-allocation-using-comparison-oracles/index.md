---
title: Fair Allocation Using Comparison Oracles
summary: |
  **Yixiong Gao** and [Tianze Wei](https://tianzewei.github.io/).
  To appear in the 41st AAAI Conference on Artificial Intelligence (AAAI 2027), Oral Presentation
abstract: |
  In many fair-allocation settings, agents may find it difficult to report exact numerical values for bundles, while comparing two bundles according to their preferences is considerably easier. This naturally leads to the comparison-oracle model, in which an algorithm learns an agent's valuation only through pairwise bundle comparisons. Building on a recently developed general theory of comparison oracles for combinatorial optimization, we investigate the power of this model in the fair allocation of indivisible items. For each agent and each pair of bundles, the oracle reports whether the first bundle is strictly preferred, equally preferred, or less preferred than the second.  We focus on the polynomial-query regime, where interaction with agents is treated as the scarce resource, while computation between queries may be unrestricted.

  Our main result converts comparison-based verification into comparison-based search for additive valuations. Informally, suppose that a valid allocation always exists and that a proposed allocation can be verified using polynomially many agent-local bundle comparisons. We show that a valid allocation can then be found using polynomially many comparison queries. The algorithm searches directly for an allocation that passes such a verifier, rather than reproducing the potentially long or value-dependent execution of a full-information algorithm.

  We apply this framework to several central fair-allocation objectives, including simultaneous envy-based and share-based fairness, as well as fairness together with efficiency. These applications show that polynomially many bundle comparisons can recover strong guarantees that are usually studied under cardinal valuation access. We also establish complementary impossibility results that clarify the informational boundaries of the model.
date: 2026-12-01
publication_status: published
tags:
  - AAAI
---
