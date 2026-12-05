---
title: Revisit the Scheduling Problem with Calibrations
summary: |
  Lin Chen, **Yixiong Gao**, [Minming Li](https://www.cs.cityu.edu.hk/~minmli/), [Guohui Lin](https://webdocs.cs.ualberta.ca/~guohui/), and Kai Wang.
  In the 35th International Symposium on Algorithms and Computation (ISAAC 2024)
abstract: |
  The research about scheduling with calibrations was initiated from the Integrated Stockpile
  Evaluation (ISE) program which tests nuclear weapons periodically. The tests for these weapons
  require calibrations that are expensive in the monetary sense. This model has many industrial
  applications where the machines need to be calibrated periodically to ensure high-quality
  products, including robotics and digital cameras. In 2013, Bender et al. (SPAA ’13) proposed a
  theoretical framework for the ISE problem. In this model, a machine can only be trusted to run a
  job when it is calibrated and the calibration remains valid for a time period of length *T*, after
  which it must be recalibrated before running more jobs. The objective is to find a schedule that
  completes all jobs by their deadlines and minimizes the total number of calibrations. In this
  paper, we study the scheduling problem with calibrations on multiple parallel machines where we
  consider unit-time processing jobs with release times and deadlines. We propose a dynamic
  programming algorithm with polynomial running time when the number of machines is constant. Then,
  we propose another dynamic programming approach with polynomial running time when the length of
  the calibrated period is constant. Also, we propose a PTAS, that is, for any constant *ε* > 0, we
  give a (1+*ε*) - approximation solution with *m* machines.
date: 2024-12-04
publication_status: published
links:
  - label: Proceeding
    url: https://doi.org/10.4230/LIPIcs.ISAAC.2024.20
  - label: Slides (ISAAC 2024)
    resource: ISAAC2024.pdf
  - label: Slides (MAPSP 2026)
    resource: MAPSP2026.pdf
tags:
  - ISAAC
---
