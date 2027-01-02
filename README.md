<!-- This file is generated from lib/papers.ts. Edit the data source, then run npm run artifacts. -->
<a id="top"></a>

<p align="center"><strong>English</strong>&nbsp;&nbsp;·&nbsp;&nbsp;<a href="README.zh-CN.md">简体中文</a></p>

<p align="center"><a href="#start-here"><img src="public/readme-hero.png" alt="Awesome Loop Transformers: a shared Transformer block updates a latent state over repeated steps before readout." width="100%" /></a></p>

<h1 align="center">Awesome Loop Transformers</h1>

<p align="center">Explore how Transformers reuse layers and how related models reason in latent space. Find original papers, bilingual summaries, and links to the authors’ code.</p>

<p align="center"><strong><a href="https://arxiv.org/abs/2612.21644">Looped Transformers: From Parameter Efficiency to Inference-Time Scaling</a></strong><br>Companion survey · <a href="https://arxiv.org/pdf/2612.21644">PDF</a> · <a href="#citation">BibTeX</a></p>

<p align="center"><strong><a href="#essential-reading">8 key papers</a></strong> · <a href="#complete-catalog">All 444 papers</a> · <a href="#tutorial">Tutorial</a></p>

<p align="center"><sub>10 topics · Updated 2026-12-31 · <a href="#sources">Paper sources</a></sub></p>

<p align="center"><a href="https://github.com/Mrkkew/Awesome-Loop-Transformers/actions/workflows/ci.yml"><img alt="Data and build" src="https://img.shields.io/github/actions/workflow/status/Mrkkew/Awesome-Loop-Transformers/ci.yml?style=flat-square&label=build&labelColor=080b18"></a>&nbsp;<a href="LICENSE"><img alt="License: CC BY 4.0" src="https://img.shields.io/badge/license-CC%20BY%204.0-a78bfa?style=flat-square&labelColor=080b18"></a>&nbsp;<a href="data/papers.json"><img alt="JSON catalog" src="https://img.shields.io/badge/data-JSON-c6ff4a?style=flat-square&labelColor=080b18"></a></p>

---

<a id="start-here"></a>

## Start here

- **Understand the architecture** — [Universal Transformers](https://arxiv.org/abs/1807.03819) → [programmable loops](https://proceedings.mlr.press/v202/giannou23a.html) → [foundations and theory](#foundations--theory).
- **Study reasoning and scaling** — [Huginn](https://arxiv.org/abs/2502.05171) → [Ouro](https://arxiv.org/abs/2510.25741) → [Xiaomi’s MiMiMo (700B MoE)](https://arxiv.org/abs/2612.13385). Then explore [adaptive compute](#adaptive-compute) and [parallel loops](https://arxiv.org/abs/2510.24824).
- **Explore related methods** — [Coconut](https://arxiv.org/abs/2412.06769), [HRM](https://arxiv.org/abs/2506.21734), and [TRM](https://arxiv.org/abs/2510.04871) → [broader latent reasoning](#broader-latent-reasoning).

→ [Compare the mechanisms and learn what to measure](docs/reading-guide.md): recurrent depth, continuous thoughts, routing, and parallel loops.

<a id="tutorial"></a>

## Hands-on tutorial

Train a Transformer with one shared block and measure when extra passes help or hurt. The [seven-chapter tutorial](tutorials/) uses synthetic data and needs about a minute of training on CPU.

- **English** · [Read the notebook](tutorials/loop-transformers.ipynb) · [Run in Colab](https://colab.research.google.com/github/Mrkkew/Awesome-Loop-Transformers/blob/main/tutorials/loop-transformers.ipynb)
- **简体中文** · [Read the notebook](tutorials/loop-transformers.zh-CN.ipynb) · [Run in Colab](https://colab.research.google.com/github/Mrkkew/Awesome-Loop-Transformers/blob/main/tutorials/loop-transformers.zh-CN.ipynb)

<details>
<summary>Example results</summary>

- Parameters stay flat while effective depth grows: 205,255 for the looped model at any number of passes, versus 402,951 for a fixed stack at depth 8.
- Accuracy follows `min(T, k)` and then *degrades* with extra passes: `k = 1` scores 1.00 at `T = 1` and 0.15 at `T = 6` — extra passes reopen a state that already holds the answer.
- A halting head spends 1.4 / 2.5 / 3.7 / 5.4 loops for `k = 1…4` — 3.25 on average against a fixed four — at 0.98 mean accuracy, where four passes score 0.78.

</details>

<a id="essential-reading"></a>

## Essential reading

Eight entry points, from shared-depth architectures to latent reasoning. Short names link to the original papers; this is a reading selection, not a ranking.

| Paper / model | Research question |
| --- | --- |
| **[Universal Transformers](https://arxiv.org/abs/1807.03819)**<br><sub>2018</sub> | How can one shared Transformer transition replace a fixed stack of layers? |
| **[Programmable Looped Transformers](https://proceedings.mlr.press/v202/giannou23a.html)**<br><sub>2023</sub> | What kinds of iterative algorithms can a looped Transformer execute? |
| **[Huginn](https://arxiv.org/abs/2502.05171)**<br><sub>2025</sub> | Can additional recurrent depth improve reasoning without generating more tokens? |
| **[Ouro](https://arxiv.org/abs/2510.25741)**<br><sub>2025</sub> | How can looped language models be pretrained and their depth allocation learned? |
| **[Mixture-of-Recursions](https://arxiv.org/abs/2507.10524)**<br><sub>2025</sub> | How can a shared model assign different recursion depths to individual tokens? |
| **[Parallel Loop Transformer](https://arxiv.org/abs/2510.24824)**<br><sub>2025</sub> | How can loop execution reduce sequential latency and KV-cache overhead? |
| **[Coconut](https://arxiv.org/abs/2412.06769)**<br><sub>2024</sub> | How can hidden states serve as intermediate thoughts? · Broader latent reasoning |
| **[Tiny Recursive Model (TRM)](https://arxiv.org/abs/2510.04871)**<br><sub>2025</sub> | How can a small shared network alternately refine latent states and candidate answers? · Broader latent reasoning |

<a id="scope"></a>

## What this list covers

**Looped Transformers:** models that reuse a learned Transformer layer, block, or stack through depth within a forward pass, alongside related theory, training, systems, and applications.

**Broader latent reasoning:** selected work on continuous thoughts, implicit CoT, and recursive reasoning, including Coconut, HRM, and TRM. These methods need not use a looped Transformer and are listed separately.

Of the **438 works from 2024 onward**, **388** belong to the core track and **50** to broader latent reasoning. Earlier foundations are also included.

<a id="complete-catalog"></a>

## Complete catalog

Choose a topic, then expand a year. Papers are listed newest first.

| Topic (papers) | What it covers |
| --- | --- |
| **[Foundations & Theory (43)](#foundations--theory)** | Expressivity, programmability, in-context optimization, length and depth generalization. |
| **[Surveys & Overviews (6)](#surveys--overviews)** | Roadmaps and conceptual overviews that map the field rather than propose a new block. |
| **[Architectures & Scaling (79)](#architectures--scaling)** | Weight sharing, recurrent cores, MoE, multi-resolution designs, and scaling laws. |
| **[Latent Reasoning (35)](#latent-reasoning)** | Test-time depth, silent multi-step computation, Huginn, Ouro, and latent CoT. |
| **[Adaptive Compute (37)](#adaptive-compute)** | Token routing, learned halting, early exit, and budget-conditioned depth. |
| **[Training & Analysis (56)](#training--analysis)** | Optimization, stability, residual scaling, fixed points, and mechanistic studies. |
| **[Systems & Applications (80)](#systems--applications)** | Serving, KV memory, parallel loops, code, and tool use. |
| **[Looped Vision, Diffusion & Multimodal (42)](#looped-vision,-diffusion--multimodal)** | Diffusion, video, vision-language, retrieval, robotics, and scientific imaging built on repeated depth. |
| **[Safety & Monitoring (15)](#safety--monitoring)** | Depth-dependent jailbreaks, latent monitoring, steering, and depth-robust alignment. |
| **[Broader Latent Reasoning (51)](#broader-latent-reasoning)** | Continuous thoughts, implicit CoT, hierarchical recurrence, HRM, and TRM. |

<a id="foundations--theory"></a>

### Foundations & Theory

<details>
<summary><strong>2026</strong> · 27 papers</summary>

- **[Equivariance and Minimum Head Counts in Looped Self-Attention](https://arxiv.org/abs/2612.43344)**<br>
  Yihang Chen, Jiahe Wang · *arXiv 2026*<br>
  The authors derive conditions under which the input-output function of looped self-attention determines both the effective layer and the number of passes. They also study the fewest heads needed to realize an equivariant function at a fixed value width.<br>
  [Paper](https://arxiv.org/abs/2612.43344) · [Code](https://github.com/yhangchen/looped-equivariance)

- **[Infinite-Width Limit of Transformers via Tensor Programs](https://arxiv.org/abs/2612.43392)**<br>
  Tansheng Zhu, Jian Li · *arXiv 2026*<br>
  The authors derive the joint distribution of Transformer states at initialization in the infinite-width limit. Their comparison of 32 independent layers with 32 passes through a shared block shows stronger correlations between later states in the looped model.<br>
  [Paper](https://arxiv.org/abs/2612.43392)

- **[Looped Weight-Space Programming: LLM-Written Transformers for Long Algorithmic Reasoning](https://arxiv.org/abs/2612.41432)**<br>
  Abdelrahman Elsayed, Ahmed Heakl, Abdelrahman Shaker, Fahad Khan, Salman Khan · *arXiv 2026*<br>
  An LLM writes the weights for one step of an algorithm, then a looped Transformer repeats that step on larger inputs. The resulting maze solver gives a known solution against which to test whether training can find the same algorithm.<br>
  [Paper](https://arxiv.org/abs/2612.41432) · [Code](https://github.com/mbzuai-oryx/LoopedWSP)

- **[When Looping Breaks Benign Overfitting: Spectral Sharpening and Statistical Overthinking in Looped Transformers](https://arxiv.org/abs/2612.33405)**<br>
  Haonan Xiao, Chunlin Li · *arXiv 2026*<br>
  Even a stable recurrent state can yield worse predictions with more loops. In linear in-context regression, the authors show how training at two passes can suppress weak spectral directions that would otherwise absorb label noise at greater test depth.<br>
  [Paper](https://arxiv.org/abs/2612.33405) · [Code](https://github.com/haonan-xiao/looped-overthinking)

- **[Beyond Stability: Attention-to-MLP Interaction in Infinite-Depth Transformers](https://arxiv.org/abs/2612.26055)**<br>
  Zihan Yao, Ruoyu Wu, Tianxiang Gao · *arXiv 2026*<br>
  The depth scaling that stabilises residual accumulation can make the attention-to-MLP interaction vanish as depth grows, even though the architecture itself stays sequential. Under Depth-μP and CompleteP residual scalings the authors control representation moments and weight-reuse responses jointly and give sufficient stability conditions under which the interaction coefficient stays order one independently of the residual scaling, while the standard tied choice decays as L^-1/2 for Depth-μP and L^-1 for CompleteP. Experiments confirm the predicted depth trends, show independent coefficients retain interaction and improve learning, and find that input-dependent gates help further, with signed SiLU and linear gates outperforming positive-only sigmoid gates.<br>
  [Paper](https://arxiv.org/abs/2612.26055)

- **[Structural Limits of Parallel Search in Continuous Chain-of-Thought](https://arxiv.org/abs/2612.26327)**<br>
  Dinh Minh Hai, Pham Tien Kha · *arXiv 2026*<br>
  A unified theory of single-vector continuous-thought recurrence that reconciles constructive proofs of parallel search with empirical reports of single-threaded collapse. It identifies two walls: a geometric capacity ceiling of order d/ln n with absorbing false positives, and three coupled laws of the column-centred bilinear attention operator. Law I gives a shift-invariant coverage–interference conservation showing H heads with Hh = d cannot remove interference whenever the vocabulary exceeds d + H; Law II bounds the effective support k_eff/k by e^{-c²} on uniform spherical codes and closes the softmax filtering window under bounded kurtosis; Law III shows that once the vocabulary exceeds h + 1, answer-level supervision drives β(t) to infinity and k_eff(t) to 1, full-frontier supervision stalls at a finite Pareto equilibrium, and bypassing condensation through depth needs L = Ω(k) serial peeling layers. Measurements on shortcut-free graphs, permuted-label ProsQA and pretrained Pythia and Qwen2.5 models (r_eff between 15 and 24) match all three laws.<br>
  [Paper](https://arxiv.org/abs/2612.26327)

- **[Expressivity Gains and Frozen-KV Bottlenecks in Looped Transformers](https://arxiv.org/abs/2612.12433)**<br>
  Qizhuo Xie et al. · *arXiv 2026*<br>
  Freezing context keys and values saves work on later loops but limits how positions can exchange information. Under the paper’s finite-precision attention model, following a chain of k pointers takes at least k loops when the cache is frozen at the input. Updating the whole context in parallel reduces the required loop count to logarithmic in k.<br>
  [Paper](https://arxiv.org/abs/2612.12433)

- **[Depth Is Not Enough: Compositional Generalization in Looped Transformers](https://arxiv.org/abs/2612.12889)**<br>
  Quentin Guilhot, Hugh Blayney, Xiaowen Dong · *arXiv 2026*<br>
  Tests whether a looped Transformer can find the right operands when scans and arithmetic trees grow beyond their training sizes. Extra iterations bring little benefit once accuracy plateaus. Restricting attention to the correct operand positions restores extrapolation on scans and recovers most of it on trees one level deeper than those seen in training.<br>
  [Paper](https://arxiv.org/abs/2612.12889)

- **[Turing Equivalence and Characterizing P with Chain of Continuous Thought Softmax Transformers](https://arxiv.org/abs/2612.05083)**<br>
  Peng Yin et al. · *arXiv 2026*<br>
  Whether continuous thought can carry real computation has been an expressiveness question without an answer. This paper answers it for a fixed-width, fixed-depth causal softmax transformer that feeds its final hidden vector back as the next input: for every deterministic Turing machine there is a transformer that simulates it on every binary input, and with a polynomial feedback deadline the recognised class is exactly P, while with no deadline it is exactly RE. Two positional-encoding settings are covered, geometric common-mode and none at all, so the result is not an artefact of how positions are encoded. It also sets the ceiling for latent recursion: polynomially many feedback steps buy exactly the first level of the polynomial hierarchy, and nothing cheaper is free.<br>
  [Paper](https://arxiv.org/abs/2612.05083)

- **[What Extra Euler Steps Reveal About Residual Networks: Feature Dynamics in Weight-Tied and Untied Stages](https://arxiv.org/abs/2612.06303)**<br>
  Jaume Ivars Grimalt · *arXiv 2026*<br>
  Instead of arguing about whether a residual network is an ODE solver, this paper probes trained networks at inference without retraining: each block is applied R times with step 1/R, which refines resolution while keeping the integration horizon fixed. On ConvNeXt, Swin and ResNet, 128-fold refinement costs under one ImageNet point, whereas changing the horizon drops accuracy to about 1% and interpolating weights between consecutive blocks costs 8 to 23 points. A trained stage is therefore a sequence of per-block ODEs, not one smooth ODE in depth. Then the part that matters here: make the nine blocks of ConvNeXt-T's third stage share weights and the stage becomes a single smooth flow, 34% fewer parameters for 1.40 points, and frozen later layers already read its state at 72.2% after three of the nine blocks, against 32.5% for the standard model. Weight tying is cheap in this setting, and the paper names looped language models as the natural next test.<br>
  [Paper](https://arxiv.org/abs/2612.06303)

- **[How to build and train your recurrent-depth model: A fixed-point perspective](https://arxiv.org/abs/2611.31513)**<br>
  Thomas Pethick · *arXiv 2026*<br>
  Reads the input injection that recurrent-depth models rely on as a Halpern iteration, and proves that a slowly vanishing step size converges with a backpropagation window polylogarithmic in depth. The guarantees need a Lipschitz operator, which for SwiGLU means constraining both row and spectral norms (row norm alone for gates); the resulting per-parameter-group optimizer, Sparrow, is a drop-in replacement for Muon/MuonH with no overhead that also speeds up training of non-recurrent models.<br>
  [Paper](https://arxiv.org/abs/2611.31513)

- **[What Makes Recurrence Generalize Across Lengths?](https://arxiv.org/abs/2611.29171)**<br>
  Yoonsung Jung, Sunghun Jung, Louise Nayeong Koh, Yongjun Choi · *NeurIPS 2026 AXIOM Workshop*<br>
  A controlled state-tracking study of what makes repeated blocks extrapolate. Recurrence alone is not enough: multi-token template encodings and absolute positional encoding hurt badly, atomic operation representations help, and periodic positions win at greater recurrent depth. Scaling the recurrent operator extends the horizon, reaching 35.1% exact match on 20-40 operations after training on only 2-10, where much larger fixed-depth Transformers stay at 0%. Extra loops at test time widen the range without removing failure on much longer sequences.<br>
  [Paper](https://arxiv.org/abs/2611.29171)

- **[Circular Predictive Coding Unlocks Effective Depth](https://arxiv.org/abs/2611.27610)**<br>
  Tommaso Salvatori, Matteo Forasassi · *arXiv 2026*<br>
  Argues that predictive coding stops scaling because its depth comes from stacked layers, and replaces stacking with circular networks whose depth comes from energy minimisation: convergence to an equilibrium of the circular energy is proved to approximate the fixed-point iteration of a deep equilibrium model. Circular models beat same-size predictive coding networks on image classification with far fewer parameters, reach 99.3% on Sudoku-hard through nested energy loops, and train a circular Transformer on TinyStories and WikiText-103.<br>
  [Paper](https://arxiv.org/abs/2611.27610)

- **[Predictive Latents for Autoregressive Language Models: Possibility, Gauge, and Obstruction](https://arxiv.org/abs/2610.28540)**<br>
  Yuzhou Hong · *arXiv 2026*<br>
  Separates token, teacher-forced and open-loop risks for iterated latents, showing that under a full-rank-covariance statistic, a linear least-squares transition and a refit unembedding a width-k latent matches the Bayes token predictor up to an invertible gauge, and that small one-step losses do not certify token prediction or free rollout unless a rank/injectivity condition is stated.<br>
  [Paper](https://arxiv.org/abs/2610.28540)

- **[Internalizing Chain-of-thought into Looped Transformers](https://arxiv.org/abs/2610.25998)**<br>
  Kehang Zhou, Pinyan Lu · *arXiv 2026*<br>
  Constructs constant-bit-size looped Transformers that interpolate between explicit chain-of-thought and latent thought, proving that L loops cut a time-t, space-s Turing-machine simulation's context and emitted-token counts by a factor of L (given s(n)^{1/k}=Ω(L)) relative to the unlooped queue-machine baseline.<br>
  [Paper](https://arxiv.org/abs/2610.25998)

- **[Looped Reasoning Finishes Earlier Than You Think](https://arxiv.org/abs/2610.18174)**<br>
  Sumin Park, T. Konstantin Rusch · *arXiv 2026*<br>
  Shows that slowly decaying oscillatory modes can impose their convergence rate on coupled latent dynamics, then introduces QRR, a gauge-equivariant recurrent reasoner with exact per-token phase-rotation symmetry that avoids forming a dominant slow oscillatory bottleneck while leaving reasoning-relevant quotient dynamics decoupled, converging faster on Sudoku, Maze and Mini-ARC.<br>
  [Paper](https://arxiv.org/abs/2610.18174)

- **[Learning to Extrapolate in Depth with Looped Transformers](https://arxiv.org/abs/2610.14456)**<br>
  Huitao Yang et al. · *arXiv 2026*<br>
  Analyses depth extrapolation on all-pairs graph connectivity and shows that, under exchangeability and symmetric positive initialization, population training at depth K converges to an update rule governed by a single propagation-versus-fitting parameter, yielding a finite window of safe test depths with explicit endpoints and a certified depth gain that grows exponentially as training depth outpaces training hardness.<br>
  [Paper](https://arxiv.org/abs/2610.14456)

- **[Invariant-Measure Reasoners: Stable Representations for Latent Reasoning](https://arxiv.org/abs/2610.10996)**<br>
  Yuto Inui, Takuya Konishi, Yoshinobu Kawahara · *arXiv 2026*<br>
  Observes that recurrently updated latents can settle on a compact set without reaching a fixed point, and predicts from the invariant measure over that set, stabilising answers across depths and sometimes exploiting non-fixed-point dynamics rather than suppressing them.<br>
  [Paper](https://arxiv.org/abs/2610.10996)

- **[Universal interpolation for deep residual self-attention networks](https://arxiv.org/abs/2610.01981)**<br>
  Sibylle Marcotte, Joan Bruna · *arXiv 2026*<br>
  Asks how much a depth-only, heavily weight-tied attention stack can represent and proves that two frozen single-head residual softmax blocks with Gaussian-initialized projections can interpolate any collection of N token sequences of length n to any other such collection at continuous or finite depth, while characterizing the restrictions imposed by causal masking.<br>
  [Paper](https://arxiv.org/abs/2610.01981)

- **[Looped Transformers as Optimizers](https://arxiv.org/abs/2609.37379)**<br>
  Yulong Huang et al. · *arXiv 2026*<br>
  Treats the looped hidden state as fast weights and derives loop transitions in closed form from a projection, a local objective and an optimizer rule; aligning existing transitions' input maps reduces training loss and improves commonsense accuracy, and the derived OperLoop improves generative performance at matched training FLOPs.<br>
  [Paper](https://arxiv.org/abs/2609.37379)

- **[Beyond the Training Horizon: Mechanisms and Limits of Length Generalization in Looped Transformers](https://arxiv.org/abs/2609.33144)**<br>
  Jia Liang, Xi Jin, Liangming Pan · *arXiv 2026*<br>
  Contrasts two looped-Transformer recurrence schemes on polynomial iteration, finite-state composition and graph traversal, finding both generalize past the training horizon yet degrade at greater depth, and that recurrent states encode computational status as well as content.<br>
  [Paper](https://arxiv.org/abs/2609.33144)

- **[Statistical Gains from Looped Estimation under Parameter Budgets](https://arxiv.org/abs/2609.25778)**<br>
  Xinyu Tian, Xiaotong Shen · *arXiv 2026*<br>
  Compares looped and untied estimators under a common parameter budget: a squared-Hellinger risk bound for looped sieve MLE and a minimax lower bound for untied families, with looped nets reaching the minimax rate up to log factors for Hölder-smooth targets and untied risk staying positive at sufficiently large fixed budgets.<br>
  [Paper](https://arxiv.org/abs/2609.25778)

- **[Right Direction, Wrong Step: Geometric Analysis of Finite-Step Failure in Looped Transformers](https://arxiv.org/abs/2609.16665)**<br>
  Zhihao Guo et al. · *arXiv 2026*<br>
  Decomposes looped-Transformer update steps with a pathwise curvature decomposition to explain how a locally improving direction can still hurt when applied in full, and finds that a fixed quarter step yields positive reference-utility gains for 72.2-83.2% of selected failures across four settings.<br>
  [Paper](https://arxiv.org/abs/2609.16665)

- **[When Does Recurrence Become an Algorithm? Convergence Selection in Weight-Tied Looped Transformers](https://arxiv.org/abs/2607.20594)**<br>
  Tong Zhang et al. · *arXiv 2026*<br>
  Uses controlled group-word tasks to show how weight tying and training budgets select serial computation frontiers, and introduces convergence-time scaling as a mechanistic diagnostic.<br>
  [Paper](https://arxiv.org/abs/2607.20594)

- **[Looped Transformers with Layer Normalization Provably Learn the Power Method](https://arxiv.org/abs/2606.00605)**<br>
  Lyumin Wu, Chenyang Zhang, Yuan Cao · *arXiv 2026*<br>
  Proves that gradient descent selects a looped, layer-normalized solution implementing one power iteration per attention application.<br>
  [Paper](https://arxiv.org/abs/2606.00605)

- **[Chain-of-Thought and Compressed Looped Transformers: A Memory-Budget Separation](https://arxiv.org/abs/2605.30757)**<br>
  Haozhou Zhang · *arXiv 2026*<br>
  Formalizes a memory-capacity separation: extra iterations do not give compressed latent loops the growing scratchpad available to polynomial-length chain of thought.<br>
  [Paper](https://arxiv.org/abs/2605.30757)

- **[Stability and Generalization in Looped Transformers](https://arxiv.org/abs/2604.15259)**<br>
  Asher Labovich · *arXiv 2026*<br>
  Characterizes how recall connections and normalization affect reachable, input-dependent fixed points and depth generalization.<br>
  [Paper](https://arxiv.org/abs/2604.15259) · [Code](https://github.com/ashlab11/generalization)

</details>

<details>
<summary><strong>2025</strong> · 4 papers</summary>

- **[To CoT or To Loop? A Formal Comparison Between Chain-of-Thought and Looped Transformers](https://arxiv.org/abs/2505.19245)**<br>
  Kevin Xu, Issei Sato · *arXiv 2025*<br>
  Separates the strengths of the two compute axes: loops efficiently simulate parallel deterministic computation, while stochastic CoT favors some self-reducible problems.<br>
  [Paper](https://arxiv.org/abs/2505.19245)

- **[A Little Depth Goes a Long Way: The Expressive Power of Log-Depth Transformers](https://openreview.net/forum?id=njycONK0JG)**<br>
  William Merrill, Ashish Sabharwal · *ICLR 2025*<br>
  Shows that a universally shared block unrolled only logarithmically with input length can recognize regular languages and solve graph connectivity beyond fixed-depth limits.<br>
  [Paper](https://openreview.net/forum?id=njycONK0JG)

- **[Transformers Learn to Implement Multi-step Gradient Descent with Chain of Thought](https://arxiv.org/abs/2502.21212)**<br>
  Jianhao Huang, Zixuan Wang, Jason D. Lee · *arXiv 2025*<br>
  Analyzes how CoT training induces multi-step in-context gradient descent and uses the same tools to show a performance gain from looping.<br>
  [Paper](https://arxiv.org/abs/2502.21212)

- **[Neural Algorithmic Reasoning for Hypergraphs with Looped Transformers](https://arxiv.org/abs/2501.10688)**<br>
  Zekai Huang et al. · *arXiv 2025*<br>
  Extends constructive looped-Transformer simulations from graphs to hypergraphs through graph reductions and hyperedge-aware encodings for algorithms such as Dijkstra and Helly.<br>
  [Paper](https://arxiv.org/abs/2501.10688)

</details>

<details>
<summary><strong>2024</strong> · 7 papers</summary>

- **[On the Role of Depth and Looping for In-Context Learning with Task Diversity](https://arxiv.org/abs/2410.21698)**<br>
  Khashayar Gatmiry et al. · *arXiv 2024*<br>
  Establishes depth requirements for diverse in-context regression tasks and argues that weight-tied looping retains expressivity while improving robustness and monotonicity across depth.<br>
  [Paper](https://arxiv.org/abs/2410.21698)

- **[Bypassing the Exponential Dependency: Looped Transformers Efficiently Learn In-context by Multi-step Gradient Descent](https://arxiv.org/abs/2410.11268)**<br>
  Bo Chen et al. · *arXiv 2024*<br>
  Proves that linear looped Transformers can implement multi-step gradient descent for in-context learning without requiring exponentially many demonstrations.<br>
  [Paper](https://arxiv.org/abs/2410.11268)

- **[Looped ReLU MLPs May Be All You Need as Practical Programmable Computers](https://arxiv.org/abs/2410.09375)**<br>
  Yingyu Liang et al. · *arXiv 2024*<br>
  Shows that a compact looped ReLU MLP can implement the primitive operations of a programmable computer, providing a non-attention comparison point for looped Transformer expressivity.<br>
  [Paper](https://arxiv.org/abs/2410.09375)

- **[Can Looped Transformers Learn to Implement Multi-step Gradient Descent for In-context Learning?](https://arxiv.org/abs/2410.08292)**<br>
  Khashayar Gatmiry et al. · *arXiv 2024*<br>
  Moves beyond construction results by analyzing optimization: population-risk minimizers and gradient flow learn a data-adapted multi-step preconditioned gradient method.<br>
  [Paper](https://arxiv.org/abs/2410.08292)

- **[On Expressive Power of Looped Transformers: Theoretical Analysis and Enhancement via Timestep Encoding](https://proceedings.mlr.press/v267/xu25x.html)**<br>
  Kevin Xu, Issei Sato · *ICML 2025*<br>
  Derives approximation guarantees and a loop-specific limitation, then uses timestep-conditioned scaling to give repeated blocks distinct behavior.<br>
  [Paper](https://proceedings.mlr.press/v267/xu25x.html) · [Code](https://github.com/kevin671/tmlt)

- **[Looped Transformers for Length Generalization](https://openreview.net/forum?id=2edigk8yoU)**<br>
  Ying Fan et al. · *ICLR 2025*<br>
  Trains a decoder-only looped Transformer to match iteration count to problem length, enabling strong extrapolation on iterative algorithmic tasks.<br>
  [Paper](https://openreview.net/forum?id=2edigk8yoU) · [Code](https://github.com/UW-Madison-Lee-Lab/looped-tf)

- **[Simulation of Graph Algorithms with Looped Transformers](https://arxiv.org/abs/2402.01107)**<br>
  Artur Back de Luca, Kimon Fountoulakis · *arXiv 2024*<br>
  Constructs looped Transformers that execute shortest-path, traversal, and connectivity algorithms on arbitrary-size graphs, while making finite-precision limits explicit.<br>
  [Paper](https://arxiv.org/abs/2402.01107) · [Code](https://github.com/watcl-lab/graphalgosimulation)

</details>

<details>
<summary><strong>2023</strong> · 2 papers</summary>

- **[Looped Transformers are Better at Learning Learning Algorithms](https://openreview.net/forum?id=HHbRxoDTxE)**<br>
  Liu Yang et al. · *ICLR 2024*<br>
  Shows that repeatedly applying a small shared Transformer can learn iterative in-context fitting algorithms with far fewer parameters than a deep untied model.<br>
  [Paper](https://openreview.net/forum?id=HHbRxoDTxE) · [Code](https://github.com/Leiay/looped_transformer)

- **[Looped Transformers as Programmable Computers](https://proceedings.mlr.press/v202/giannou23a.html)**<br>
  Angeliki Giannou et al. · *ICML 2023*<br>
  Constructs constant-size Transformer blocks that execute iterative programs when looped, making the computational role of recurrent depth explicit.<br>
  [Paper](https://proceedings.mlr.press/v202/giannou23a.html) · [Code](https://github.com/jysohn1108/Looped-Transformer)

</details>

<details>
<summary><strong>2019</strong> · 1 paper</summary>

- **[Deep Equilibrium Models](https://arxiv.org/abs/1909.01377)**<br>
  Shaojie Bai, J. Zico Kolter, Vladlen Koltun · *NeurIPS 2019*<br>
  Treats infinitely deep weight-tied networks as fixed-point systems, providing an implicit-depth counterpart to explicitly unrolled loops.<br>
  [Paper](https://arxiv.org/abs/1909.01377) · [Code](https://github.com/locuslab/deq)

</details>

<details>
<summary><strong>2018</strong> · 1 paper</summary>

- **[Universal Transformers](https://arxiv.org/abs/1807.03819)**<br>
  Mostafa Dehghani et al. · *ICLR 2019*<br>
  Establishes the canonical depth-recurrent Transformer: one shared transition repeatedly refines every token, optionally with adaptive halting.<br>
  [Paper](https://arxiv.org/abs/1807.03819) · [Code](https://github.com/tensorflow/tensor2tensor)

</details>

<details>
<summary><strong>2016</strong> · 1 paper</summary>

- **[Adaptive Computation Time for Recurrent Neural Networks](https://arxiv.org/abs/1603.08983)**<br>
  Alex Graves · *arXiv 2016*<br>
  Introduces a differentiable halting mechanism that lets recurrent models spend different amounts of computation on different inputs.<br>
  [Paper](https://arxiv.org/abs/1603.08983)

</details>

[↑ Back to catalog](#complete-catalog)

<a id="surveys--overviews"></a>

### Surveys & Overviews

<details>
<summary><strong>2026</strong> · 2 papers</summary>

- **[Looped Transformers: From Parameter Efficiency to Inference-Time Scaling](https://arxiv.org/abs/2612.21644)**<br>
  Yulin Li · *arXiv 2026*<br>
  When can a model solve harder problems by running a shared block more times than it did during training? The survey compares how models retain and reuse intermediate results across language, vision, and embodied control. It also examines why a stable prediction can be a poor signal to stop and when fewer passes reduce latency.<br>
  [Paper](https://arxiv.org/abs/2612.21644)

- **[Looped Transformers: Architecture, Training, and Inference](https://arxiv.org/abs/2611.35712)**<br>
  Minh Le et al. · *arXiv 2026*<br>
  A survey of the looped-Transformer literature along three axes: architecture, training, inference. Rather than cataloguing designs, it asks when recurrence actually pays, and argues that the value of parameter sharing depends on the resource budget and on the metric being optimised, while cutting a model's recurrent computation does not by itself buy wall-clock efficiency. It closes with a framework for choosing and evaluating looped Transformers under application-specific constraints.<br>
  [Paper](https://arxiv.org/abs/2611.35712)

</details>

<details>
<summary><strong>2025</strong> · 4 papers</summary>

- **[Implicit Reasoning in Large Language Models: A Comprehensive Survey](https://arxiv.org/abs/2509.02350)**<br>
  Jindong Li et al. · *arXiv 2025*<br>
  Organizes implicit reasoning by execution paradigm rather than by representation: latent optimization, signal-guided control, and layer-recurrent execution, the last being the looped-Transformer family. It also collects the structural, behavioural and representation evidence that implicit reasoning happens at all, plus the metrics and benchmarks used to measure it, which most method papers leave out. Overlaps with the latent-CoT survey above but cuts the field on a different axis, so the two work as complements.<br>
  [Paper](https://arxiv.org/abs/2509.02350)

- **[A Survey on Latent Reasoning](https://arxiv.org/abs/2507.06203)**<br>
  Rui-Jie Zhu et al. · *arXiv 2025*<br>
  Surveys activation recurrence, hidden-state propagation, compressed reasoning, and implicit-depth approaches across the broader latent-reasoning landscape.<br>
  [Paper](https://arxiv.org/abs/2507.06203) · [Code](https://github.com/multimodal-art-projection/LatentCoT-Horizon)

- **[Reasoning Beyond Language: A Comprehensive Survey on Latent Chain-of-Thought Reasoning](https://arxiv.org/abs/2505.16782)**<br>
  Xinghao Chen et al. · *EMNLP 2026 Findings*<br>
  A taxonomy of latent CoT along two axes: token-wise horizontal methods that keep the computation inside the last hidden state, and layer-wise vertical methods that reuse blocks through depth. Each axis lists representative work, compares what the designs trade away in interpretability, speed and training cost, and closes with the design principles and open problems the field has not settled. The quickest way to see how this list's Latent Reasoning and Architectures tracks connect.<br>
  [Paper](https://arxiv.org/abs/2505.16782)

- **[Stop Overthinking: A Survey on Efficient Reasoning for Large Language Models](https://arxiv.org/abs/2503.16419)**<br>
  Yang Sui et al. · *TMLR 2025*<br>
  The survey for the overthinking problem this list keeps running into: longer CoT buys accuracy and then starts paying for redundant steps. Methods are sorted into model-based (distil or train a shorter reasoner), output-based (decide at inference how many steps to take) and prompt-based (control by difficulty or length), with a separate pass over training data, small models and benchmarking. Scope note: it is about reasoning length and when to stop, not about architectural depth, so it pairs with the Adaptive Compute track instead of replacing it.<br>
  [Paper](https://arxiv.org/abs/2503.16419)

</details>

[↑ Back to catalog](#complete-catalog)

<a id="architectures--scaling"></a>

### Architectures & Scaling

<details>
<summary><strong>2026</strong> · 72 papers</summary>

- **[Folding Pretrained Tabular Foundation Models](https://arxiv.org/abs/2612.42556)**<br>
  Abdoul Majid Ousseini Thiombiano, Abdelhak Bentaleb · *arXiv 2026*<br>
  Folding a pretrained tabular Transformer into a loop can leave the final hidden state too small for its readout layer. Rondo learns to restore that scale before readout and uses a step-dependent gate to adapt the shared block across passes.<br>
  [Paper](https://arxiv.org/abs/2612.42556)

- **[U-Loop: Rethinking Recurrent Computation in Looped Transformers](https://arxiv.org/abs/2612.41726)**<br>
  Yanzuo Jiang, Tonghan Wang · *arXiv 2026*<br>
  U-Loop keeps the last layer of a repeated span fixed but varies where each pass begins. An offline search ranks these schedules by how much they improve predictions on tokens that a frozen model finds uncertain.<br>
  [Paper](https://arxiv.org/abs/2612.41726)

- **[Polyphase Looped Language Models](https://arxiv.org/abs/2612.39608)**<br>
  Zekun Wang et al. · *arXiv 2026*<br>
  A polyphase model uses phase embeddings to construct several nearby versions of the state reached by a shared loop. It decodes them in parallel and trains on their average next-token distribution, avoiding an independent loop run for each alternative.<br>
  [Paper](https://arxiv.org/abs/2612.39608) · [Code](https://github.com/ndrsn0208/Polyphase-Looped-Language-Models)

- **[Basil 1B: Building a Reasoning Diffusion Language Model with Resource-Efficient Training](https://arxiv.org/abs/2612.37545)**<br>
  Andrea Miele et al. · *arXiv 2026*<br>
  Basil separates two kinds of repetition in a block diffusion language model. Within a denoising step it reuses the middle Transformer layers. Between steps it feeds back an earlier prediction to refine the same block of 32 tokens.<br>
  [Paper](https://arxiv.org/abs/2612.37545) · [Code](https://github.com/Rhine-AI-Lab/basil) · [Project](https://basil.rhinelab.ai/)

- **[Post-Training Loops Work in Hybrid LLMs](https://arxiv.org/abs/2612.35102)**<br>
  Binghui Xie et al. · *arXiv 2026*<br>
  A gate connects two passes through the middle layers of pretrained hybrid models while the outer layers stay frozen. At a fixed length of 1,024 thinking tokens, the two-pass models solve more math and science problems than matched single-pass models.<br>
  [Paper](https://arxiv.org/abs/2612.35102)

- **[OmegaLoop: Towards Scalable Deep Looping in Language Models](https://arxiv.org/abs/2612.35519)**<br>
  Jingbo Zhou et al. · *arXiv 2026*<br>
  OmegaLoop extends the residual stream across passes and trains several loop depths in each batch. Its decoder uses shallow passes to check proposed tokens early, so the next draft can incorporate corrections before the deepest pass finishes.<br>
  [Paper](https://arxiv.org/abs/2612.35519)

- **[Graph-Looped Transformer](https://arxiv.org/abs/2612.23876)**<br>
  Michael K. Chen, Samip Dahal, Akshay Vegesna · *arXiv 2026*<br>
  Graph-Looped Transformer arranges decoder blocks in a complete graph: every block has a learned residual connection to every block, itself included, and the same blocks and edges are reused for several cycles. Motivated by a data-constrained, compute-abundant regime rather than compute-optimality, it lowers validation loss by about 0.14 to 0.16 nats at every size on a fixed token budget and matched parameter cap, and a 180M GLT scores below a 1.11B sequential baseline and below the recurrent-depth baseline at every size.<br>
  [Paper](https://arxiv.org/abs/2612.23876)

- **[Orthogonal Looped Transformer](https://arxiv.org/abs/2612.24410)**<br>
  Zijie Yu, Teng Long, Yue Song · *arXiv 2026*<br>
  Orthogonal Looped Transformer constrains each attention and MLP update to be orthogonal to the hidden state entering that branch, so every loop writes into directions the current state does not already cover. At matched training tokens it lowers validation perplexity at 4 and 8 loops on four backbones from 81M to 330M parameters and at 8 loops it also improves mean five-shot accuracy over 11 downstream tasks on every backbone; with 4 loops it matches the perplexity of an 8-loop baseline while decoding 65 to 67% faster.<br>
  [Paper](https://arxiv.org/abs/2612.24410)

- **[HelixLoop: Scaling Looped Transformers with Loop Transition Blocks](https://arxiv.org/abs/2612.24497)**<br>
  Muhan Xiao, Shijian Li · *arXiv 2026*<br>
  HelixLoop keeps an intact standard-attention core between unshared prelude and coda layers, and adds a lightweight Loop Transition Block at each pass exit. Together with Attention Residuals that block forms a read-write dual stream: each pass increment and trajectory summary rescale the completed blocks and refine the final block while every entry stays individually readable, which costs no exact associative recall. In 140M and 370M pretraining it beats uniform looped baselines at comparable parameter counts and keeps 100% four-pass 2k Passkey recall; at 370M a 36-layer local variant nearly matches the strongest 48-layer ARLoop-SW baseline's validation loss while cutting FLOPs by 22.6%, KV cache by 25% and decode latency by 14.4%, and the authors find compact cores favour a recurrent boundary kernel while deeper cores are better served by local zero-state updates.<br>
  [Paper](https://arxiv.org/abs/2612.24497)

- **[DeltaLoop: Controlling Residual Writes in Looped Transformers](https://arxiv.org/abs/2612.22671)**<br>
  Yunkai Chai et al. · *arXiv 2026*<br>
  Under weight sharing, repeated passes through the same attention layers produce highly aligned updates, and when combined with selective residual routing those updates show norm spikes and directional collapse across unrelated inputs. DeltaLoop pairs single-stream depth routing with a write-control block costing under 0.1% extra parameters: before each shared output projection it normalises the attention context, softly erases overlap with the previous pass, and applies a bounded gate conditioned on per-head norms. At matched FLOPs it beats standard looped and multi-stream residual baselines, matches a 1.5×-compute standard looped model, improves downstream accuracy, and also helps plain additive loops.<br>
  [Paper](https://arxiv.org/abs/2612.22671)

- **[PoFormer: Recurrent Pointer Addressing for Length Generalization](https://arxiv.org/abs/2612.19518)**<br>
  Entang Wang, Tianze Chang, Michael Hahn · *arXiv 2026*<br>
  PoFormer splits a recurrent Transformer's state into a controller that carries intermediate computation and a pointer that tracks the active memory location, with chosen attention heads acting as pointer heads that can shift locally or jump by content. A recurrent extension of RASP (P-RASP) formalises the pointer programs PoFormer can simulate over finite horizons. On controlled algorithmic tasks it improves out-of-distribution length generalization over standard and looped baselines, and its pointer trajectories expose failures such as pointer drift and stalled reads.<br>
  [Paper](https://arxiv.org/abs/2612.19518)

- **[Scaling Latent Width: Dynamic-Width Looped Transformers for Non-Monotonic Constraint Satisfaction](https://arxiv.org/abs/2612.14915)**<br>
  Yixin Wu, Haipeng Li, Jin Ning · *arXiv 2026*<br>
  The Dynamic-Width Looped Block updates several candidate solutions in parallel with shared weights. Attention lets the candidates exchange information, and each variable can draw its answer from a different candidate. Experiments on hard Sudoku, graph coloring and 3-SAT show where preserving alternatives helps after more iterations on one candidate yield diminishing returns.<br>
  [Paper](https://arxiv.org/abs/2612.14915)

- **[Scaling Looped Language Models: Regularization and Efficiency in Depth](https://arxiv.org/abs/2612.13385)**<br>
  Boyi Zeng et al. · *arXiv 2026*<br>
  Xiaomi and Shanghai Jiao Tong University’s MiMiMo runs a 22-layer block twice in a 700B HySparse2 model. The passes share the routed experts and have separate attention weights and routers. This adds 0.74% to the parameter count and yields results similar to duplicating the block (+38%) on three agent benchmarks. After fine-tuning on trajectories seen up to eight times, validation loss is 11% lower than for the single-pass model.<br>
  [Paper](https://arxiv.org/abs/2612.13385)

- **[DLA: Decomposed Latent Attention for Looped Language Models](https://arxiv.org/abs/2612.02990)**<br>
  Zhenhe Wu et al. · *arXiv 2026*<br>
  Storing every loop's KV states is what makes looped inference expensive. DLA keeps the full-dimensional mean across loops and compresses the rest of the variation into low-dimensional contrast codes that each loop decodes on demand; DLA-SW keeps exact states for recent tokens and completed codes for distant history, which lets block-parallel training reproduce the cache dependencies of tokenwise decoding. Trained with the task loss only, with no reconstruction objective, it cuts resident memory by 23.5% over LLA (DLA-SW 15.2% over HLA) on Ouro-1.4B-Thinking and Huginn-3.5B, and improves task scores by 2.29 points on average across twelve paired comparisons.<br>
  [Paper](https://arxiv.org/abs/2612.02990)

- **[Recurloop Transformer: Superposition Across Depth and Tokens](https://arxiv.org/abs/2612.03907)**<br>
  Wenjun Feng et al. · *arXiv 2026*<br>
  Looped Transformers reuse a shared core along depth; cross-token feedback models pass a position's final state to the next token. Doing both at once sounds free, but the naive single-stream version loses to a plain looped baseline at matched compute, because one state has to carry both the current token's identity and the history behind it. Recurloop separates the two streams, rescales the gated feedback with RMS, and schedules periodic multi-pass updates. From 113M to 1.3B parameters it beats standard and looped baselines at matched tokens and FLOPs, up to 2.39x FLOP efficiency (2.0x without data repetition) and 1.64-1.85x faster H100 training; at 1.3B it also beats Qwen3.5-2B-Base on the ten-task mean and on all four maths and coding benchmarks. Full-prefix decoding with a parallel KV cache adds 7.6 points while keeping 87-93% of single-pass decode speed. Models, data and code are released.<br>
  [Paper](https://arxiv.org/abs/2612.03907) · [Code](https://github.com/zgcagi/Recurloop)

- **[Loop Deeper or Branch Wider? Final-Loop Mixtures for Looped Language Models](https://arxiv.org/abs/2612.04683)**<br>
  Jonathan Williams et al. · *arXiv 2026*<br>
  Each extra loop helps less as the model grows: going from two to three loops cuts perplexity by 4.9% at 150M but only 1.1% at 500M. So the paper spends the same compute branching instead of looping, running the final loop twice in parallel from the hidden state and from a learned offset and gating the two predictions. Trained on the same 10B tokens, the mixture wins 5 of 6 in-distribution and all 6 out-of-distribution settings between 150M and 500M, beats a plain L+1-loop model grown from the same checkpoint, and costs 14-29% less time per generated token at batch size one with the same KV cache. The gains concentrate on rare, hard-to-predict words.<br>
  [Paper](https://arxiv.org/abs/2612.04683)

- **[Closing the Loop with Fixed-Point Self-Attention](https://arxiv.org/abs/2611.40535)**<br>
  Mrinal Mathur et al. · *arXiv 2026*<br>
  Moves the loop inside the layer: values are fixed from the layer input while queries and keys are recomputed from an evolving state until it approaches an equilibrium, Z* = f(Z*). Parameter count is unchanged and the module drops into existing architectures. Easy inputs settle in 2-3 iterations, and a median of 3-6 steps per layer costs about 1.6x GFLOPs and 1.3-1.4x wall-clock over a size-matched BERT-Base; that buys +10.1 GLUE and +15.1 SQuAD F1 over the reproduced encoder baseline, with further gains on vision, vision-language and matched-LoRA 7B decoders.<br>
  [Paper](https://arxiv.org/abs/2611.40535)

- **[What Survives a Loop? A Shared Decision Model for Encoders and Decoders](https://arxiv.org/abs/2611.40948)**<br>
  Yixin Peng et al. · *arXiv 2026*<br>
  With additive residuals every pass sees a single accumulated state, so a looped model cannot reweight the individual sublayer updates that built it. Looped Attention Residuals lets each sublayer weight the earlier outputs of the current pass and read a separate tokenwise sum from each completed pass. Eight variants are pretrained on the same 3B FineWeb-Edu tokens, varying backbone, number of passes and residual type, and scored with one CommonsenseQA decision rule: with four passes and direct fine-tuning, replacing additive residuals with depth reads lifts held-out accuracy by 10.23 points for the encoder, while the decoder gains far less.<br>
  [Paper](https://arxiv.org/abs/2611.40948)

- **[Mixture of Looped Modalities](https://arxiv.org/abs/2611.41582)**<br>
  Pedro M. P. Curvo et al. · *arXiv 2026*<br>
  Every modality gets its own loop count. MoLo reuses each modality's core weights on an independent depth grid, and joint attention lets whichever modality is advancing read the others' latest state. Training samples the grids independently and supervises every pass of the generated modality, so one 188M-parameter checkpoint runs any number of loops per modality without retraining. Text-to-image and image-to-text show the same asymmetry: the generated modality keeps improving with more loops, while the conditioning modality needs at most one.<br>
  [Paper](https://arxiv.org/abs/2611.41582)

- **[MoTA: Moment-Tilted Attention for Looped Transformers](https://arxiv.org/abs/2611.39477)**<br>
  Long Qian et al. · *arXiv 2026*<br>
  Standard looped Transformers leave the next retrieval goal implicit: the hidden state says "read again" but not what to look for. MoTA makes the same attention weights do both jobs — retrieve content and write a compact target for the next loop — then uses soft moment matching to move the attention-weighted mean of learned source features toward that target while staying close to the original attention distribution. The correction direction comes from the source covariance and the step size from the range of projected scores, with a descent guarantee for the dual objective; consistent pretraining gains at four model sizes, and maths after lightweight adaptation.<br>
  [Paper](https://arxiv.org/abs/2611.39477)

- **[Language Models Can Manufacture and Scale Looped Transformers via Weight Rewriting](https://arxiv.org/abs/2611.38273)**<br>
  Jiajun Fan et al. · *arXiv 2026*<br>
  Explains why looping past the trained depth fails: the model starts hesitating ("Wait", "Hmm") until it runs out of tokens, and the answers it does finish are more often wrong; uniform gain scaling helps accuracy but worsens the hesitation. Instead of retraining, Altum gives a frontier language model the looped model's weights in a sandbox plus a fixed budget of forward requests, and has it diagnose the failure loop by loop and write the fix back into the weights. Told nothing about hesitation, it finds the markers itself and adds a small, readable readout edit on five hesitation tokens; the manufactured Ouro looped model scales better with depth.<br>
  [Paper](https://arxiv.org/abs/2611.38273)

- **[Loo-P beyond Language: Scaling Looped Transformers with Structured Residuals](https://arxiv.org/abs/2611.36567)**<br>
  Yiran Xu et al. · *arXiv 2026*<br>
  A pretraining recipe rather than a new block: normalized module-wise and visit-wise residual coefficients (no learned parameters) spread computation across attention, feed-forward and recurrent visits, while coordinated residual and optimizer scaling carry learning rates across recurrence counts and unique depths. It beats prior looped baselines on validation cross-entropy in language pretraining and keeps its effective learning rate as recurrence and depth grow. It also reports where sharing stops paying: across language pretraining, 3D reconstruction, class-to-image and text-to-image, parameter sharing buys a better parameter-performance trade-off in vision than in language.<br>
  [Paper](https://arxiv.org/abs/2611.36567)

- **[Scaling Looped MoE Language Models under Matched Budgets: Information Flow and Parameter Allocation](https://arxiv.org/abs/2611.34276)**<br>
  Shipeng Bai et al. · *arXiv 2026*<br>
  Improves information flow in looped MoE models with gated inner-loop state updates and a cross-stage residual, then searches configurations under strict iso-parameter and iso-FLOP budgets: a single-pass core of 25-35% of the total unrolled depth, with the saved parameters reallocated into more routed experts, wins at no extra compute. After 1T pre-training tokens, a 69B MLA and a 51B KDA MoE beat budget-matched non-recurrent baselines by 1.16 and 2.29 points on four benchmarks, and a 200B-token reproduction reaches lower perplexity than other looped designs.<br>
  [Paper](https://arxiv.org/abs/2611.34276)

- **[Unlocking the Power of Loops in Pretrained LLMs with Loop Residuals](https://arxiv.org/abs/2611.31094)**<br>
  Xuanlei Zhao et al. · *arXiv 2026*<br>
  LoopRes turns loops into large gains for LLMs that were not pretrained with them. Each looped layer attends directly to the outputs of earlier loops through a trainable loop-aware key, which matters because iterates of the same layers grow hard to tell apart, and a residual window over the latest W loops forces every pass to build incrementally on recent ones. Across 6 pretrained LLMs from 3 families and 9 benchmarks, at 2x compute it improves Qwen3-1.7B-Base by 29.1% over SFT, more than double the gain of the strongest baseline, holds up to 30B, and scales more steeply than SFT as compute grows.<br>
  [Paper](https://arxiv.org/abs/2611.31094)

- **[Attention Latent Feedback](https://arxiv.org/abs/2611.31154)**<br>
  Xuyuan Xiong et al. · *arXiv 2026*<br>
  Lets every sublayer attend to the deeper layers at the previous position, which standard self-attention cannot reach because it only connects tokens at the same depth. Training unrolls this cross-position recurrence into two parallel passes while decoding stays single-pass on cached states: across MoE models up to 4.0B it lowers held-out loss by 0.022-0.024 nats at about 1.1% extra decoding FLOPs, lifts MoE-4.0B average accuracy over 17 benchmarks from 45.1% to 47.0%, and a fixed nearest-window variant keeps 89-94% of the gain at linear read cost.<br>
  [Paper](https://arxiv.org/abs/2611.31154)

- **[Model Carving: Training Transformers That Optimize Their Own Topology](https://arxiv.org/abs/2611.27962)**<br>
  Kaden Zheng, Pratyusha Sharma · *arXiv 2026*<br>
  Learns architecture and weights in a single pretraining run: a learnable scalar gate on every attention and MLP sublayer lets the training loss delete the model's own components, exposing a smaller heterogeneous network inside. At equal training compute, carved Transformers from 140M to 2.7B and looped Transformers from 140M to 1.3B reach lower validation loss than dense models given up to 1.7x more compute, and beat size-matched pruning or distillation with up to 34% fewer FLOPs per token.<br>
  [Paper](https://arxiv.org/abs/2611.27962)

- **[InfuseLoop: Cross-Trajectory Latent Injection for Scalable Parallel Looped Transformers](https://arxiv.org/abs/2611.22426)**<br>
  Zhaofeng Sun, Lanxiang Hu, Yu-Yang Qian et al. · *arXiv 2026*<br>
  Diagnoses why parallel looped Transformers stop improving as loops are added: each iteration only receives the state of its own trajectory, even though completed neighbouring trajectories already carry usable representations. InfuseLoop aggregates those causally available hidden states with lightweight attention residuals, removing training-loss spikes and keeping validation loss improving up to eight loops, which cuts perplexity by 3.4-17.1% against vanilla parallel loops for 0.3% extra decoding time.<br>
  [Paper](https://arxiv.org/abs/2611.22426)

- **[Latent Lattice Language Models](https://arxiv.org/abs/2611.21608)**<br>
  Shivam Duggal, Zongze Wu, William T. Freeman, Antonio Torralba, Richard Zhang, Eli Shechtman · *arXiv 2026*<br>
  Instead of adding depth or more latent reasoning steps, adds active computational states: per-layer horizontal latent streams that recur along time alongside the vertical residual stream, and that condition attention, KV writes, MLP computation and decoding. A 406M Lattice Transformer lowers validation perplexity from 15.41 to 14.40 on 20B FineWeb-Edu tokens, composes with hyper-connections and input residuals down to 13.61, and improves Mamba-2 and Gated DeltaNet hybrids at every tested native state size.<br>
  [Paper](https://arxiv.org/abs/2611.21608)

- **[Architectures and KV Replay for Depth-Recurrent Language Models](https://arxiv.org/abs/2611.19446)**<br>
  Lucia Licakova, Niklas Schmidinger, Lukas Hauzenberger, Sebastian Böck, Sepp Hochreiter · *NeurIPS 2026 LIGHT Workshop*<br>
  Compares ways of cutting loop-time KV memory inside one depth-recurrent framework: repeating a stack whose attention layers are mostly replaced by mLSTM or Gated DeltaNet blocks with periodic attention anchors kept, restricting recurrence to a dedicated workspace, and recurrent KV replay, where only selected iterations write KV states that later iterations reuse. Attention anchors must be frequent enough, and training the loop under the shared KV topology used at inference keeps quality close to a looped Transformer that caches every iteration separately.<br>
  [Paper](https://arxiv.org/abs/2611.19446)

- **[Rectified Looped Transformer](https://arxiv.org/abs/2611.16265)**<br>
  Musheng Li, Jiawei Zhang, Ziyuan Liu, Yuantao Gu · *arXiv 2026*<br>
  Replaces the usual loop feedback, next input equal to this loop output, with a linear interpolation between the current state and its prediction, spreading each state change across several loops. The authors prove uniformly bounded state magnitudes and reduced worst-case perturbation amplification, and at matched depths RLT reaches lower perplexity with no extra parameters or block evaluations, which also makes extrapolating over inference depth more stable.<br>
  [Paper](https://arxiv.org/abs/2611.16265)

- **[Loopback Transformer: Towards a Unified View of Residual Looped Transformers](https://arxiv.org/abs/2611.07226)**<br>
  Xuan Ouyang, Zefan Cai, Chenlong Zhang, Cheng Luo, Ke Wan, Junjie Hu · *arXiv 2026*<br>
  Reads the residual stream of a looped Transformer as a depth memory and argues that parameter sharing alone does not decide how repeated computation is reused: weighting a whole block output also reweights the history its input already carried. Reading individual updates while keeping the shared stack input on a separate path separates three controls, input strength, total update weight, and allocation across updates; geometric decay fixes the total weight and supplies a recency prior, and attention learns the allocation. On ClimbMix it reaches lower validation loss than standard Transformer baselines while using 40-75% of their Transformer parameters, excluding token embeddings and the output head, at reference scales of 191M-3B with training tokens and executed depth matched. At 1.4B and 3B its mean accuracy over thirteen downstream tasks is higher, which is a claim about the task mean rather than about every task. At 191M, 374M and 778M it has both the lowest validation loss and the highest thirteen-task mean among the standard Transformer and seven looped residual designs.<br>
  [Paper](https://arxiv.org/abs/2611.07226) · [Code](https://github.com/yancyou/Loopback)

- **[ARLoop: Fully-Open Pre-trained Looped Transformers with Attention Residuals](https://arxiv.org/abs/2611.05234)**<br>
  Yuekun Yao, Yupei Du, Dawei Zhu, Huan Sun · *arXiv 2026*<br>
  Replaces the single summed residual stream of a looped Transformer with attention over depth: each layer aggregates the outputs of preceding iterations by attention, so the model decides which intermediate representations to reuse instead of inheriting all of them. Sliding-window depth attention over a few recent iterations matches or beats full-history attention once recurrent depth grows. Across 140M/370M control runs with one to five recurrences and 0.6B/1.2B pretraining it beats earlier residual designs for looped models; the 1.2B model, trained on 0.5T tokens with three recurrences, outperforms the fully-open Huginn-3.5B on every evaluated task and rivals Qwen3.5-2B on far less data.<br>
  [Paper](https://arxiv.org/abs/2611.05234) · [Code](https://github.com/OSU-NLP-Group/ARLoop)

- **[StateLoop: Persistent State for Looped Transformers](https://arxiv.org/abs/2610.35544)**<br>
  Feichen Song et al. · *arXiv 2026*<br>
  StateLoop keeps one additional persistent state per token across loop iterations: a learned gate decides how much of the previous state to retain and how much of the current backbone output to write, and the updated state is projected back into the next iteration and final prediction. It lowers Pile perplexity and improves average accuracy on eight zero-shot tasks over a vanilla looped Transformer, with the perplexity advantage growing with trained loop depth.<br>
  [Paper](https://arxiv.org/abs/2610.35544)

- **[Recursive CLIP: Vision-Language Distillation with Looped Transformer Blocks](https://arxiv.org/abs/2610.34563)**<br>
  Szymon Mazurek, Alberto Presta, Michał Byra · *arXiv 2026*<br>
  Studies recursive CLIP backbones that apply N transformer blocks M times with N × M fixed to ViT-B depth, in two variants: rCLIP with a recursive vision encoder only and r2CLIP with both encoders recursive, under direct contrastive training and distillation from a DFN-2B ViT-B/16 teacher on CC3M/CC12M. CLIP tolerates substantial recurrent block reuse on zero-shot classification, retrieval, few-shot learning, grounding and concept unlearning, with effects depending on the encoder and task, while storing and adapting far fewer distinct blocks.<br>
  [Paper](https://arxiv.org/abs/2610.34563)

- **[Accordion: Elastic-Depth Inference via Fixed-Prefix Layer Looping](https://arxiv.org/abs/2610.32492)**<br>
  Yudong Zhang et al. · *arXiv 2026*<br>
  Accordion is a mixture-of-experts model that exposes five inference budgets through fixed-prefix layer looping, with the smallest budget equal to the unlooped model; one budget is sampled per micro-batch during joint pretraining, and the budgets are preserved through supervised fine-tuning and reinforcement learning with parameter-group merging and budget-matched multi-teacher distillation. After 3.6T pretraining tokens, deeper inference raises the five-category macro-average over 37 tasks by 3.01 points for Accordion-6B-A0.5B, with the middle budget capturing 89% of the gain at half the additional layer executions.<br>
  [Paper](https://arxiv.org/abs/2610.32492)

- **[LSTM-Style Looped Transformers with Shared KV Caches](https://arxiv.org/abs/2610.33360)**<br>
  Andreas Kirsch · *arXiv 2026*<br>
  An LSTM-style looped Transformer shares one KV cache across its recurrent core. At width 1024 it uses 40.4% fewer parameters than an untied control at nearly matched forward FLOPs and cuts persistent cache sets from fifteen to four; a consistency loss over the final 10% of training aligns cache entries from parallel and recursive passes, removing 81-89% of the continuation-loss penalty across three widths on FineWeb, while the loss cost of weight tying is smallest at lower token budgets.<br>
  [Paper](https://arxiv.org/abs/2610.33360)

- **[Looped Uniform Diffusion Language Models](https://arxiv.org/abs/2610.30066)**<br>
  Saiteja Utpala et al. · *arXiv 2026*<br>
  Adds selective looping inside each denoising step of uniform diffusion language models, cutting training FLOPs by up to 3.3x at matched validation NLL and lowering generation perplexity at a fixed denoising budget, with loop-count distributions favoring smaller counts.<br>
  [Paper](https://arxiv.org/abs/2610.30066)

- **[Asymmetric Looped Transformers: Fixed Global Representations for an Iterative Decoder](https://arxiv.org/abs/2610.28489)**<br>
  Cheng Liang et al. · *arXiv 2026*<br>
  Separates context construction from state refinement: a single-pass encoder writes global KV caches that stay fixed while a weight-tied recurrent decoder attends to them jointly with its own local KV, improving perplexity and zero-shot accuracy up to 1B.<br>
  [Paper](https://arxiv.org/abs/2610.28489)

- **[Block Recursive Transformers for Structured Parameter Sharing](https://arxiv.org/abs/2610.24998)**<br>
  Josep Marques et al. · *EMNLP Findings 2026*<br>
  Shows that sharing granularity is a key factor alongside sharing amount: partitioning layers into contiguous blocks that are each reused before advancing balances local refinement against depth-wise differentiation, beating layer-wise and whole-stack recursive sharing up to 1.7B parameters.<br>
  [Paper](https://arxiv.org/abs/2610.24998) · [Project](https://aim-skku.github.io/BRT/)

- **[UpLoop: Upcycling Large Language Models with Gated Loop](https://arxiv.org/abs/2610.25004)**<br>
  Tieyuan Chen et al. · *arXiv 2026*<br>
  Upcycles a pretrained LLM into a looped one by recurring each selected layer locally and adding hidden-wise gates on the attention and MLP residual branches, breaking the two-loop saturation of prior looped models and gaining 6.17 points across 20 benchmarks at three loops.<br>
  [Paper](https://arxiv.org/abs/2610.25004)

- **[Dual-Slot: From Serial Loops to Parallel Slots in Language Models](https://arxiv.org/abs/2610.25086)**<br>
  Yiqin Hao et al. · *arXiv 2026*<br>
  Removes the serial dependency between loop iterations by splitting computation into a latent slot and a prediction slot, so the current token consumes the previous token's deep state and paired invocations replace sequential ones, retaining 93.1-96.5% (dense) and 98.1-99.6% (MoE) of vanilla decoding throughput.<br>
  [Paper](https://arxiv.org/abs/2610.25086)

- **[Towards Looped Models Done Right, Part I: Topology, Input Injection, Recurrent-State Design](https://arxiv.org/abs/2610.23036)**<br>
  Benhao Huang et al. · *arXiv 2026*<br>
  Isolates three design axes of looped LMs - where recurrence sits, how inputs are injected, and how recurrent state is organized - and finds the complete Huginn-style design, built on a prelude-recurrent block-coda sandwich, beats Ouro at 730M and transfers to MoE at 8B-A0.8B (32B-A3B unrolled).<br>
  [Paper](https://arxiv.org/abs/2610.23036) · [Code](https://github.com/ifm-ai/xllm-loop)

- **[LoopREG: Representation Supervision Enables Test-Time Recurrent Depth in Diffusion Transformers](https://arxiv.org/abs/2610.17877)**<br>
  Zipeng Wang et al. · *arXiv 2026*<br>
  Supervises a recurrent diffusion Transformer's shared block with a pretrained visual encoder's representation, so extra inference visits extrapolate beyond training depth, cutting a SiT-B/2 local-REG baseline's FID from 15.08 to 4.91, with a third visit improving a two-visit checkpoint from 14.71 to 5.34.<br>
  [Paper](https://arxiv.org/abs/2610.17877)

- **[Scaling to Tens of Thousands of Test-Time Iterations with Loop-Native Attention Residuals](https://arxiv.org/abs/2610.11570)**<br>
  Pengxiang Li et al. · *arXiv 2026*<br>
  Argues looped Transformers need loop-native residuals: content-weighted, temporally decayed aggregation of past recurrent states suppresses unreliable updates and lets a 7M model keep improving beyond 20,000 test-time iterations on Sudoku-Extreme.<br>
  [Paper](https://arxiv.org/abs/2610.11570) · [Project](https://huggingface.co/pengxiang/InfiLoop-Sudoku)

- **[One Block, Multiple Depths: Recurrent Vision Transformers with Depth-Programmed Experts](https://arxiv.org/abs/2610.12448)**<br>
  Adrian Bulat, Yassine Ouali, Georgios Tzimiropoulos · *arXiv 2026*<br>
  Applies a single ViT block repeatedly and restores depth-specific FFNs through a continuous depth coordinate that mixes a small shared expert bank, matching full-depth encoders with about 70% fewer stored parameters and supporting resampled elastic deployment depths.<br>
  [Paper](https://arxiv.org/abs/2610.12448)

- **[Recurrent Looped Transformer](https://arxiv.org/abs/2610.07591)**<br>
  Yifan Zhang et al. · *arXiv 2026*<br>
  Splits layers into a parallel causal encoder and a recurrent decoder that merges each token's encoder output with the previous token's decoder state, so computation depth grows with sequence length at fixed per-token cost and parity generalizes to 256 bits.<br>
  [Paper](https://arxiv.org/abs/2610.07591) · [Code](https://github.com/yifanzhang-pro/recurrent-looped-tranformer)

- **[Looping Beyond Twice: A Scalable Recipe for Looped Mixture-of-Experts](https://arxiv.org/abs/2610.01153)**<br>
  Di He et al. · *arXiv 2026*<br>
  Diagnoses why looped MoE stops paying off past two passes - residual variance growth and expert-selection collapse - then stabilizes recurrence with scaled residual updates, input re-injection, per-loop routers and a looping residual to reach 9-12 stable loops from 100M to 1.7B.<br>
  [Paper](https://arxiv.org/abs/2610.01153)

- **[The Surprising Effectiveness of Shared Memory in Looped Transformers](https://arxiv.org/abs/2610.02383)**<br>
  Giovanni Monea et al. · *arXiv 2026*<br>
  Pretrains looped LMs so only the first recursion writes a KV cache while later recursions read it plus a short local window; sharing memory improves quality instead of costing it, cutting context memory 76-79% at five recursions from 150M to 1B.<br>
  [Paper](https://arxiv.org/abs/2610.02383)

- **[Scaling Laws for Looped Mixture of Experts](https://arxiv.org/abs/2609.40316)**<br>
  Yanbei Chen, Anirudh Goyal, Raghuraman Krishnamoorthi · *arXiv 2026*<br>
  Derives a joint scaling law over model size, data, sparsity and loop count through a bounded sparsity-conditional recurrence mapping, finding that sparsity buys roughly 3x active-parameter efficiency while recurrence buys roughly 2x total-parameter efficiency on reasoning.<br>
  [Paper](https://arxiv.org/abs/2609.40316)

- **[How to Loop MoE: Flatten the Experts, Untie the Attention](https://arxiv.org/abs/2609.35751)**<br>
  Shouren Wang et al. · *arXiv 2026*<br>
  Asks how an MoE should be looped and answers with Foil: flatten expert layers so each pass routes over twice as many experts, and untie attention per pass while experts and routers stay shared, lowering loss and balancing routing at 100B tokens.<br>
  [Paper](https://arxiv.org/abs/2609.35751) · [Code](https://github.com/SR-A-W/how-to-loop-moe)

- **[LSTM-UT and Bounded Gated Memory for Looped Transformers](https://arxiv.org/abs/2609.19521)**<br>
  Aras Kavuncu, Muhammad Burhan Hafez · *arXiv 2026*<br>
  Treats looped depth as a rollout of a dynamical system on Rule 30 and separates the two abilities that LSTM-UT bundles together: a fixed decay on the residual stream is enough to keep rolling out beyond the trained depth, and an input-dependent gate is enough to recall earlier rows, while stacking the two naively does neither reliably. Trained to depth 12 it reaches 99.67±0.56 at depth 60 over five seeds, but depth 1,000 depends on the seed and spans 4.74% to 99.98%, so the headline number is a best-seed result.<br>
  [Paper](https://arxiv.org/abs/2609.19521)

- **[MoRE: Mixture of Reused Experts](https://arxiv.org/abs/2609.18176)**<br>
  Eric S. Qiu et al. · *COLM 2026*<br>
  Shares expert pools across groups of adjacent layers while keeping a router per layer and adding lightweight depth embeddings, expanding routing combinations without extra parameters and outperforming standard MoE and weight-sharing baselines from 114M to 1.15B.<br>
  [Paper](https://arxiv.org/abs/2609.18176)

- **[How Model Growth, Recursion, and Boundary Operators Influence Scaling Exponents](https://arxiv.org/abs/2609.19107)**<br>
  Zixi Chen et al. · *arXiv 2026*<br>
  Shows architectural interventions can move scaling exponents, not just constants: model growth with or without weight sharing gives the largest exponent gains, a 7.4B model-growth architecture matches GPT-3 13B on CORE with roughly 20x less compute, and loop count should rise with scale in data-constrained multi-epoch regimes.<br>
  [Paper](https://arxiv.org/abs/2609.19107) · [Code](https://github.com/qlabs-eng/scaling-exponents)

- **[SMELT: Scaling Laws for Compute-Matched MoE Looped Transformers](https://arxiv.org/abs/2609.01343)**<br>
  Shaowen Wang et al. · *arXiv 2026*<br>
  Evaluates looped MoE models while jointly matching FLOPs, non-embedding parameters, and KV cache, separating architectural effects from extra compute.<br>
  [Paper](https://arxiv.org/abs/2609.01343)

- **[Squeezing More from Limited Data with Recursive Transformers](https://arxiv.org/abs/2608.26973)**<br>
  Serdar Gülbahar et al. · *arXiv 2026*<br>
  Studies recursive weight sharing when pretraining data are scarce, coupling it with factorized embeddings to spend compute without over-expanding parameter capacity.<br>
  [Paper](https://arxiv.org/abs/2608.26973)

- **[Allocating Recurrent Compute in Looped Language Models](https://arxiv.org/abs/2608.18230)**<br>
  Ruhai Lin et al. · *arXiv 2026*<br>
  Asks which sublayer should recur and finds that repeatedly applying the sequence mixer can retain much of the loop benefit without repeating every FFN.<br>
  [Paper](https://arxiv.org/abs/2608.18230)

- **[Gated Recurrent Transformers: Expressive Depth through Recurrent Modulation](https://arxiv.org/abs/2608.15062)**<br>
  Amr Hegazy et al. · *arXiv 2026*<br>
  Modulates a shared recurrent core with a learned update gate and fresh noise, allowing repeated applications to specialize by step.<br>
  [Paper](https://arxiv.org/abs/2608.15062)

- **[Looped Transformers with Source-Centered State Evolution](https://arxiv.org/abs/2607.27656)**<br>
  Bum Jun Kim et al. · *arXiv 2026*<br>
  Defines recurrence around a learned input-conditioned anchor whose zero deviation is exactly invariant, removing the forcing bias created by repeated additive input injection.<br>
  [Paper](https://arxiv.org/abs/2607.27656)

- **[Mobius Learning: Cyclic Depth Folding in Transformers](https://arxiv.org/abs/2607.17843)**<br>
  Tongtian Zhu · *arXiv 2026*<br>
  Rotates block order across data streams so each shared group learns both shallow and deep roles, exploring cyclic depth folding beyond a fixed loop order.<br>
  [Paper](https://arxiv.org/abs/2607.17843)

- **[Loop the Loopies!](https://arxiv.org/abs/2607.16051)**<br>
  Zitian Gao et al. · *arXiv 2026*<br>
  Develops a large-scale looped MoE recipe that reinvests parameter-memory savings while comparing against compute-matched sparse baselines.<br>
  [Paper](https://arxiv.org/abs/2607.16051)

- **[LoopMoE: Unifying Iterative Computation with Mixture-of-Experts for Language Modeling](https://arxiv.org/abs/2606.04438)**<br>
  Wenkai Chen et al. · *arXiv 2026*<br>
  Couples repeated shared computation with sparse expert routing, seeking both iterative refinement and expandable parameter capacity.<br>
  [Paper](https://arxiv.org/abs/2606.04438)

- **[CART: Context-Anchored Recurrent Transformer -- A Parameter-Efficient Architecture with Learned Stability](https://arxiv.org/abs/2606.01495)**<br>
  Chad A. Capps · *arXiv 2026*<br>
  Cross-attends a recurrent core to frozen context keys and values under a learned stability gate; controlled experiments also document where this recipe fails to beat dense baselines or extrapolate in depth.<br>
  [Paper](https://arxiv.org/abs/2606.01495)

- **[A Dual-Path Architecture for Scaling Compute and Capacity in LLMs](https://arxiv.org/abs/2605.30202)**<br>
  Markus Frey et al. · *arXiv 2026*<br>
  Pairs a repeatedly applied deep sublayer with a single-pass wide feed-forward path, allowing token-wise gates to trade iterative compute against one-step parameter capacity.<br>
  [Paper](https://arxiv.org/abs/2605.30202)

- **[Latent Recurrent Transformer: Architecture Exploration, Training Strategies, and Scaling Behavior](https://arxiv.org/abs/2605.26797)**<br>
  Zeyi Huang et al. · *arXiv 2026*<br>
  Carries a high-level hidden state from one token into the next while preserving the standard KV-cache interface, and introduces interleaved parallel training for the cross-token recurrence.<br>
  [Paper](https://arxiv.org/abs/2605.26797)

- **[LoopUS: Recasting Pretrained LLMs into Looped Latent Refinement Models](https://arxiv.org/abs/2605.11011)**<br>
  Taekhyun Park et al. · *arXiv 2026*<br>
  Transforms an existing pretrained LLM into a looped latent-refinement model instead of training recurrent depth entirely from scratch.<br>
  [Paper](https://arxiv.org/abs/2605.11011) · [Code](https://github.com/Thrillcrazyer/LoopUS) · [Project](https://thrillcrazyer.github.io/LoopUS)

- **[Sparse Layers are Critical to Scaling Looped Language Models](https://arxiv.org/abs/2605.09165)**<br>
  Ryan Lee et al. · *arXiv 2026*<br>
  Finds that adding sparse capacity is especially important when scaling recurrent language models, improving their quality–memory trade-off and exit behavior.<br>
  [Paper](https://arxiv.org/abs/2605.09165)

- **[Hyperloop Transformers](https://arxiv.org/abs/2604.21254)**<br>
  Abbas Zeitoun et al. · *arXiv 2026*<br>
  Loops only a middle layer block and adds hyper-connections between visits, targeting strong language modeling under model-memory constraints and quantization.<br>
  [Paper](https://arxiv.org/abs/2604.21254)

- **[How Much Is One Recurrence Worth? Iso-Depth Scaling Laws for Looped Language Models](https://arxiv.org/abs/2604.21106)**<br>
  Kristian Schwethelm et al. · *arXiv 2026*<br>
  Quantifies the quality value of a repeated layer relative to a unique layer under matched effective depth and training compute.<br>
  [Paper](https://arxiv.org/abs/2604.21106) · [Code](https://github.com/kschwethelm/looped-lm-scaling)

- **[Ouroboros: Dynamic Weight Generation for Recursive Transformers via Input-Conditioned LoRA Modulation](https://arxiv.org/abs/2604.02051)**<br>
  Jaber Jaber, Osama Jaber · *arXiv 2026*<br>
  Uses a compact controller to generate input- and step-conditioned modulation over shared LoRA bases, giving a recursive block different effective transformations at each visit.<br>
  [Paper](https://arxiv.org/abs/2604.02051) · [Code](https://github.com/RightNow-AI/ouroboros)

- **[Adaptive Loops and Memory in Transformers: Think Harder or Know More?](https://arxiv.org/abs/2603.08391)**<br>
  Markus Frey et al. · *arXiv 2026*<br>
  Combines learned per-layer looping with gated memory banks, separating extra iterative computation from additional learned storage and revealing different benefits across task types.<br>
  [Paper](https://arxiv.org/abs/2603.08391)

- **[SpiralFormer: Looped Transformers Can Learn Hierarchical Dependencies via Multi-Resolution Recursion](https://arxiv.org/abs/2602.11698)**<br>
  Chengting Yu et al. · *arXiv 2026*<br>
  Runs successive recurrences at multiple sequence resolutions, turning resolution into another axis for efficient hierarchical computation.<br>
  [Paper](https://arxiv.org/abs/2602.11698)

- **[Depth-Recurrent Attention Mixtures: Giving Latent Reasoning the Attention it Deserves](https://arxiv.org/abs/2601.21582)**<br>
  Jonas Knupp et al. · *arXiv 2026*<br>
  Diversifies the attention transformations available across repeated depth while preserving a recurrent core.<br>
  [Paper](https://arxiv.org/abs/2601.21582)

</details>

<details>
<summary><strong>2025</strong> · 4 papers</summary>

- **[Improving Recursive Transformers with Mixture of LoRAs](https://arxiv.org/abs/2512.12880)**<br>
  Mohammadmahdi Nouriborji et al. · *arXiv 2025*<br>
  Restores some layer-wise expressivity lost to recursive weight sharing by inserting token-conditioned LoRA experts into a shared feed-forward network.<br>
  [Paper](https://arxiv.org/abs/2512.12880)

- **[Teaching Pretrained Language Models to Think Deeper with Retrofitted Recurrence](https://arxiv.org/abs/2511.07384)**<br>
  Sean McLeish et al. · *arXiv 2025*<br>
  Converts dense pretrained models into recurrent-depth models through continued training, testing how much loop behavior can be installed after pretraining.<br>
  [Paper](https://arxiv.org/abs/2511.07384) · [Code](https://github.com/mcleish7/retrofitting-recurrence)

- **[MeSH: Memory-as-State-Highways for Recursive Transformers](https://arxiv.org/abs/2510.07739)**<br>
  Chengting Yu et al. · *arXiv 2025*<br>
  Adds an explicit memory buffer and lightweight routers to separate long-lived from transient state and encourage distinct computation at different recursive steps.<br>
  [Paper](https://arxiv.org/abs/2510.07739) · [Code](https://github.com/LivingFutureLab/MeSH)

- **[Two-Scale Latent Dynamics for Recurrent-Depth Transformers](https://arxiv.org/abs/2509.23314)**<br>
  Francesco Pappone et al. · *arXiv 2025*<br>
  Introduces fast and slow latent dynamics so a recurrent-depth model can separate local refinement from longer-horizon state evolution.<br>
  [Paper](https://arxiv.org/abs/2509.23314)

</details>

<details>
<summary><strong>2024</strong> · 3 papers</summary>

- **[Relaxed Recursive Transformers: Effective Parameter Sharing with Layer-wise LoRA](https://openreview.net/forum?id=WwpYSOkkCt)**<br>
  Sangmin Bae et al. · *ICLR 2025*<br>
  Folds pretrained Transformers into repeated blocks and restores depth-specific flexibility with small LoRA adapters, while motivating continuous depth-wise batching.<br>
  [Paper](https://openreview.net/forum?id=WwpYSOkkCt)

- **[MoEUT: Mixture-of-Experts Universal Transformers](https://proceedings.neurips.cc/paper_files/paper/2024/hash/321387ba926b8e58d3591c0aeb52ffc2-Abstract-Conference.html)**<br>
  Róbert Csordás et al. · *NeurIPS 2024*<br>
  Adds sparse expert capacity and improved recurrent dynamics to Universal Transformers, narrowing the quality gap with standard language models.<br>
  [Paper](https://proceedings.neurips.cc/paper_files/paper/2024/hash/321387ba926b8e58d3591c0aeb52ffc2-Abstract-Conference.html) · [Code](https://github.com/robertcsordas/moeut)

- **[AlgoFormer: An Efficient Transformer Framework with Algorithmic Structures](https://openreview.net/forum?id=oYP2Pd5aQt)**<br>
  Yihang Gao et al. · *TMLR 2025*<br>
  Combines task-specific pre- and post-processing blocks with a reusable middle block, injecting an iterative algorithmic prior into Transformer learning.<br>
  [Paper](https://openreview.net/forum?id=oYP2Pd5aQt) · [Code](https://github.com/chuanyang-Zheng/Algoformer)

</details>

[↑ Back to catalog](#complete-catalog)

<a id="latent-reasoning"></a>

### Latent Reasoning

<details>
<summary><strong>2026</strong> · 30 papers</summary>

- **[The Watermelon Game: Can Looped Transformers Compose What They Learn Apart?](https://arxiv.org/abs/2612.43807)**<br>
  Jiaheng Chen · *arXiv 2026*<br>
  Two copies of a looped model learn different skills and exchange hidden states between passes. The receiving model can use a fact supplied in the sender's prompt more readily than the same fact recalled from the sender's weights.<br>
  [Paper](https://arxiv.org/abs/2612.43807)

- **[Reversal Blocking: Which Steps Must Stay in a Transformer's Chain of Thought?](https://arxiv.org/abs/2612.38583)**<br>
  Boxuan Jiang et al. · *arXiv 2026*<br>
  Reversing the order of a lookup and an addition reveals which intermediate results another pass can use. In the looped models examined, a correct sum may become available too late for the next operation, even when the model can chain several lookups internally.<br>
  [Paper](https://arxiv.org/abs/2612.38583) · [Code](https://github.com/smart-pigsy/reversal-blocking-cot)

- **[Marlin: Recurrent KV Memory for Looped Language Models](https://arxiv.org/abs/2612.39723)**<br>
  Konstantinos Sarantinos, Gregory Sarantinos · *arXiv 2026*<br>
  Marlin projects a hidden state onto a weighted mixture of token embeddings and stores it in prefix KV slots for later passes. On two-hop questions, replacing the stored intermediate entity lets the authors test whether the next pass actually uses it.<br>
  [Paper](https://arxiv.org/abs/2612.39723) · [Code](https://github.com/simeronAI/marlin)

- **[Loop or Ask? Where Decision Models Should Spend Extra Compute](https://arxiv.org/abs/2612.40766)**<br>
  Peize Ding · *arXiv 2026*<br>
  The study separates retrieving facts from combining them in decision tasks. Extra loops help models read individual facts, but the gains shrink or disappear on tasks that require applying priority rules or planning a route.<br>
  [Paper](https://arxiv.org/abs/2612.40766)

- **[Rethinking Latent Reasoning Methods: Latent Reasoning LLMs Have Not Taken Advantage of Token Continuity](https://arxiv.org/abs/2612.26220)**<br>
  Zhi Zheng, Wei Liu, Wee Sun Lee · *arXiv 2026*<br>
  Tests whether latent reasoning methods use the continuity of their latent states by forcing each state through a small position-specific vector-quantization codebook, on CODI, Coconut and SIM-CoT-supervised variants. The codebooks collapse almost immediately to a single active vector per position, so every input receives the same latent tokens, yet the quantized models keep most of the accuracy (41.56 vs 41.94 average for CODI on Llama-3.2-1B, within 0.7 points on three other backbones); collapse survives standard anti-collapse remedies and larger codebooks bring no monotonic benefit. The latent rollout matters during training rather than as an input-dependent channel at inference, which yields Q-Latent: injecting the learned states as a deterministic prefix instead of rolling them out reproduces accuracy exactly at 0.67× end-to-end time on Llama-3.2-1B.<br>
  [Paper](https://arxiv.org/abs/2612.26220)

- **[Think Silently, Zoom-In Out Loud: Hybrid Latent Reasoning for Long-Video Agents](https://arxiv.org/abs/2612.24034)**<br>
  Ines Riahi, Abduljalil Radman, Jorma Laaksonen · *arXiv 2026*<br>
  SilentZoom reasons hybrid: it writes out in text only the steps behind each zoom action and the decisive evidence, and carries the rest as latent states. Training trajectories label every reasoning sentence by role, and a sentence is moved to latent reasoning only when its role allows it and the base model predicts it with high confidence. After supervised fine-tuning and answer-only RL, it improves its base model by 11.1 points across seven long-video and video-reasoning benchmarks, and training on hybrid trajectories beats fully textual ones by 1.8 points when a small share of reasoning is latent.<br>
  [Paper](https://arxiv.org/abs/2612.24034)

- **[Wander, Don't Drift: Controlling Radial Excess in Latent Reasoning](https://arxiv.org/abs/2612.10208)**<br>
  Yuwen Hao et al. · *arXiv 2026*<br>
  Implicit reasoning drifts as the latent-token budget grows: intermediate states wander away from the trajectory they should follow. Wander treats the latent tokens of one sample as a trajectory and constrains deviation from its own centroid with a hinge-style trust region, so states inside the region are left alone and only outliers that could destabilise recursion are pulled back. That keeps latent exploration while removing the runaway drift that appears at larger budgets. It needs no auxiliary decoder, changes no inference procedure and adds no decoding overhead; on reasoning benchmarks such as GSM8K and SVAMP it improves stability and accuracy, with the gains concentrated at larger latent-token budgets, which is exactly where unconstrained latents fall apart.<br>
  [Paper](https://arxiv.org/abs/2612.10208)

- **[Unleashing the Intuition Potential of Looped Reasoning Models with Memory-Based Steering](https://arxiv.org/abs/2612.08401)**<br>
  Yourong Zang et al. · *arXiv 2026*<br>
  A failing attempt in a looped reasoner often stops refining: the answer keeps the same wrong tokens while the latent state either wanders with local stretching or contracts onto a wrong state. Borrowing escape theory from open dynamical systems, the push steers each attempt away from its own recent answers, training-free and label-free, and repairs many failures. The obvious worry is that steering in ten-thousand dimensions should scramble the answer; it does not, because the model knows where it is wrong before it knows how to be right: even at checkpoints that solve almost no puzzles, the logit margin is larger on right tokens than on wrong ones, a separation the paper calls intuition potential, which lets the push flip wrong tokens first. Across 45 checkpoints of three looped architectures on Sudoku-Extreme and Maze-Unique, a single pushed attempt beats a random-direction push on 42 and beats RoFB on 33 of the 36 checkpoints where RoFB applies, with gains up to 41 points early in training.<br>
  [Paper](https://arxiv.org/abs/2612.08401)

- **[When Continuous Latent Reasoning Fails: A Controlled Study of Representation Collapse](https://arxiv.org/abs/2612.06444)**<br>
  Khashayar Alavi et al. · *arXiv 2026*<br>
  The most useful negative result on latent reasoning in a while. Continuous-reasoning methods are sorted by strategy (compression, superposition, recurrence), four collapse modes are named, and the paper predicts which strategy should show which mode before testing the predictions by fine-tuning GPT-2 on synthetic arithmetic with four and six steps. Compression with a loss on every latent keeps 99% on four steps and runs up to 3.2x faster than chain-of-thought. Without that per-latent signal, compression and recurrence through a learned projection collapse: the model ignores its latents and does no better than pause tokens, which carry no input-specific content. Recurrence on raw hidden states learns slowly, reaching 61% on four steps and 35% on six with four times the training. It also shows that superposition makes latents look alike only because averaging keeps the direction every embedding shares, and that simple unlabelled batch statistics detect collapse, which matters because a collapsed latent cannot be read as text.<br>
  [Paper](https://arxiv.org/abs/2612.06444)

- **[Characterizing Latent Reasoning Dynamics in LLMs](https://arxiv.org/abs/2612.02425)**<br>
  Prateek Humane et al. · *arXiv 2026*<br>
  Asks what an ordinary token-by-token model is doing internally, by treating reasoning as state transitions over KV-cache prefixes and compressing that space with a KV-cache VAE. The trajectories look like descent over error basins: some tokens exploit the local error gradient quickly, others escape local minima and explore. They are also stable, recovering the descent path after off-policy perturbations. That reading gives a usable knob, a token-budget trade-off between trajectory depth and breadth, and diverse latent seeds steer trajectories toward different basins the way initialization does in gradient descent.<br>
  [Paper](https://arxiv.org/abs/2612.02425)

- **[Rectifying Latent Dynamics inside Looped Transformers](https://arxiv.org/abs/2611.37814)**<br>
  Jizhihui Liu et al. · *arXiv 2026*<br>
  Diagnoses overthinking inside the loop instead of blaming "too many iterations": the first loop can jump so far that tokens land in the wrong region, and a persistent stochastic drift in late loops pushes correct tokens wrong. Rectifying Latent Dynamics fixes both with under 5M trainable parameters — a Recurrent Depth Modulator that injects the depth signal and scales the update by token difficulty and iteration, a Latent Residual Rectifier that smooths distorted update traces, and update clipping that slows runaway steps — and generalises across models and tasks.<br>
  [Paper](https://arxiv.org/abs/2611.37814)

- **[DLaR: Dynamic Stochasticity Control for Latent Reasoning in Large Language Models](https://arxiv.org/abs/2611.33962)**<br>
  Xiaocheng Luo, Peng Xu, Zaifu Zhan, Xiangyu Duan · *arXiv 2026*<br>
  Argues that the noise injected into latent reasoning fails for two reasons, since the amount is uniform across steps and unconstrained perturbations break coherence, and fixes both inside GRPO. Adaptive stochasticity modulation sets the perturbation at each latent step from a confidence-entropy signal, exploring when the model is uncertain and holding steady when it is confident, while training-aware stochasticity tuning decays the base level on a curriculum. Across four in-distribution and three out-of-distribution maths benchmarks it gives the best average at every scale, 27.9%/50.6% Pass@1/Pass@8 on Llama-3.2-1B and 46.8%/68.2% on Qwen2.5-1.5B.<br>
  [Paper](https://arxiv.org/abs/2611.33962) · [Code](https://github.com/xiaocen-luo/DLaR)

- **[Latent Fact Composition under Next-Token Training](https://arxiv.org/abs/2611.21921)**<br>
  Tianyi Zhang, Feiying Chen · *arXiv 2026*<br>
  Asks whether a looped Transformer trained to predict every token can compose two facts whose intermediate entity appears in no two-hop training example: a looped, a standard and a DiscoLoop model answer almost none. The Baton family passes the intermediate entity into the second loop as a token embedding, which answers such questions almost perfectly when trained on the answer alone, and the paper reduces success and failure to three design conditions; under full next-token training accuracy rises and then declines, with the drop located in the second hop.<br>
  [Paper](https://arxiv.org/abs/2611.21921)

- **[Energy-Based Reasoners: Your Recurrent Reasoner Should Be an Energy-Based Model](https://arxiv.org/abs/2611.08977)**<br>
  William Xingxu Chen, Alexi Gladstone, Zeyu Michael Li, Heng Ji, Yilun Du · *arXiv 2026*<br>
  Learns an energy over latent reasoning states and casts each looped update as a gradient-descent step on it, so the energy both scores the current state and supplies a stopping signal; exploration-based training widens the landscape the model sees. Across four algorithmic reasoning benchmarks EBRs match or beat prior recurrent reasoners, reaching 99.9% on Sudoku-Extreme with 345x less inference compute, and on multi-solution tasks they cover more distinct valid solutions at near-100% single-sample accuracy.<br>
  [Paper](https://arxiv.org/abs/2611.08977)

- **[Present but Hard to Read: Probing Latent Reasoning with Minimal Pairs](https://arxiv.org/abs/2610.28498)**<br>
  Aur Shalev Merin · *arXiv 2026*<br>
  Minimal-pair probing of Ouro-1.4B and Qwen 2.5-1.5B finds a copied digit in a code shared across questions (readout about 0.9), while a one-prompt-at-a-time probe barely reads it; a small signal for the unwritten intermediate sum is readable but not used.<br>
  [Paper](https://arxiv.org/abs/2610.28498)

- **[Causal Latent Workspaces for Looped Transformers](https://arxiv.org/abs/2610.22796)**<br>
  Ilia Zaznov · *arXiv 2026*<br>
  Adds a causal, content-addressable prefix workspace to an anchored four-round shared-depth Transformer: each position writes gated vectors into prefix-specific latent slots and retrieves a summary before the next block application, achieving the best mean held-out perplexity in five of six settings against five Transformer controls.<br>
  [Paper](https://arxiv.org/abs/2610.22796)

- **[Learning to Compute Is Not Learning to Retain or Reuse in Looped Transformers](https://arxiv.org/abs/2610.19768)**<br>
  Peilong Zhou et al. · *arXiv 2026*<br>
  Separates failed computation, lost retention, and non-reusable states in looped Transformers using in-context Mealy machines with exact hidden-state counterfactuals: models trained to answer at loop 32 keep only 22% of those answers at loop 64, while random-position supervision keeps 99.8%.<br>
  [Paper](https://arxiv.org/abs/2610.19768)

- **[From Chain-of-Thought to Loops: Non-Autoregressive Latent Reasoning via Looped Transformers](https://arxiv.org/abs/2610.11472)**<br>
  Gerard Grau García et al. · *arXiv 2026*<br>
  Replaces left-to-right latent generation with iterative refinement of a compact latent workspace: a shared Transformer is reapplied several times, a probabilistic head samples latent tokens in parallel, and those condition an autoregressive decoder. Matches explicit-CoT accuracy on HumanEval and MBPP at 42x lower reasoning-phase latency.<br>
  [Paper](https://arxiv.org/abs/2610.11472)

- **[What Matters for Latent Reasoning with Flow Matching](https://arxiv.org/abs/2610.06666)**<br>
  Yassine Ouali, Adrian Bulat, Georgios Tzimiropoulos · *arXiv 2026*<br>
  Derives FLaRe from five requirements for a latent thought (useful, diverse, explainable, refinable, efficient): a flow-matching recipe covering what the latent encodes, where to train the flow and how to read out, reaching 97% of explicit-CoT accuracy at a quarter of the latency.<br>
  [Paper](https://arxiv.org/abs/2610.06666)

- **[Shared Weights, Selected Computations: How Looped Transformers Route What Each Loop Does](https://arxiv.org/abs/2609.39892)**<br>
  Jiaju Wu, Yi Hu, Muhan Zhang · *arXiv 2026*<br>
  Asks whether every loop of a looped Transformer performs the same computation. On graph walks, loops can advance by different numbers of steps, and a learned linear map acting on the entering hidden state selects which learned transition the shared block executes.<br>
  [Paper](https://arxiv.org/abs/2609.39892)

- **[What Makes Recurrence Effective in Looped Language Models?](https://arxiv.org/abs/2609.36636)**<br>
  Xinlin Zhuang et al. · *arXiv 2026*<br>
  Controlled study of when extra recurrence helps looped language models: reasoning improves beyond the training horizon while knowledge degrades, effective depth alone does not predict performance, and channel-wise history-state injection with timestep conditioning is more robust than conventional initial-state injection.<br>
  [Paper](https://arxiv.org/abs/2609.36636)

- **[Principled Thoughts for Latent Recursive LLM Systems](https://arxiv.org/abs/2609.36159)**<br>
  Fahd Seddik, Fatemeh Fard · *arXiv 2026*<br>
  Argues that cross-entropy-only training leaves continuous thoughts unconstrained, proves four resulting failure modes, and turns causality, minimality, separability and stability into differentiable auxiliary losses. REST gains up to 7.5 points in single-agent and multi-agent latent recursion.<br>
  [Paper](https://arxiv.org/abs/2609.36159) · [Project](https://fard-lab.github.io/REST)

- **[Trading Depth for Time in Recurrent Transformers](https://arxiv.org/abs/2609.21605)**<br>
  Zeyi Huang et al. · *arXiv 2026*<br>
  Inserts a latent thought token between vocabulary tokens so a shared backbone refines the hidden state before predicting. Under matched training FLOPs it beats PonderLM-2 and overtakes a two-loop Transformer as compute rises, recovering 89% of the LRT depth-doubling gain at about half the parameters.<br>
  [Paper](https://arxiv.org/abs/2609.21605)

- **[Penelope: Localized Latent Recurrence for Efficient Structured Reasoning](https://arxiv.org/abs/2607.25915)**<br>
  Yutong Chen et al. · *arXiv 2026*<br>
  Restricts recurrent refinement to a middle decoder interval anchored by a cached prefix, reducing the cost of latent reasoning without repeatedly running the full model.<br>
  [Paper](https://arxiv.org/abs/2607.25915)

- **[T^2MLR: Transformer with Temporal Middle-Layer Recurrence](https://arxiv.org/abs/2607.15178)**<br>
  Ziyang Cai et al. · *arXiv 2026*<br>
  Feeds a cached middle-layer representation from the previous token into an earlier layer of the current token, preserving latent computation across decoding steps with localized recurrence.<br>
  [Paper](https://arxiv.org/abs/2607.15178)

- **[DiscoLoop: Looping Discrete Embeddings and Continuous Hidden States for Multi-hop Reasoning](https://arxiv.org/abs/2607.00341)**<br>
  Hengyu Fu et al. · *arXiv 2026*<br>
  Carries both a discrete embedding channel and a continuous hidden-state channel through recurrence, addressing a gap between decodable bridge entities and token-aligned representations.<br>
  [Paper](https://arxiv.org/abs/2607.00341)

- **[Bridging the Gap Between Latent and Explicit Reasoning with Looped Transformers](https://arxiv.org/abs/2606.31779)**<br>
  Ying Fan, Anej Svete, Kangwook Lee · *arXiv 2026*<br>
  LOTUS supervises parallel latent slots against explicit reasoning steps, bringing latent looped reasoning closer to chain-of-thought quality with lower thought latency.<br>
  [Paper](https://arxiv.org/abs/2606.31779)

- **[Solve the Loop: Attractor Models for Language and Reasoning](https://arxiv.org/abs/2605.12466)**<br>
  Jacob Fein-Ashley, Paria Rashidinejad · *arXiv 2026*<br>
  Replaces fixed unrolling with an attractor module solved to convergence and trained by implicit differentiation, enabling adaptive effective depth with constant training memory.<br>
  [Paper](https://arxiv.org/abs/2605.12466)

- **[Latent Chain-of-Thought Improves Structured-Data Transformers](https://arxiv.org/abs/2605.11262)**<br>
  Carson Dudley, Samet Oymak · *arXiv 2026*<br>
  Feeds compressed query-position states back as extra tokens for repeated processing, extending latent test-time computation to tabular prediction and time-series forecasting.<br>
  [Paper](https://arxiv.org/abs/2605.11262)

- **[Thinking Deeper, Not Longer: Depth-Recurrent Transformers for Compositional Generalization](https://arxiv.org/abs/2603.21676)**<br>
  Hung-Hsuan Chen · *arXiv 2026*<br>
  Tests whether recurrent latent depth, rather than longer decoded rationales, improves systematic composition outside the training distribution.<br>
  [Paper](https://arxiv.org/abs/2603.21676)

</details>

<details>
<summary><strong>2025</strong> · 5 papers</summary>

- **[Closed-Loop Transformers: Autoregressive Modeling as Iterative Latent Equilibrium](https://arxiv.org/abs/2511.21882)**<br>
  Akbar Anbar Jafari, Gholamreza Anbarjafari · *arXiv 2025*<br>
  Proposes refining each token’s latent state toward a learned energy-based equilibrium before generation, framing autoregressive prediction as a closed-loop correction process.<br>
  [Paper](https://arxiv.org/abs/2511.21882)

- **[Scaling Latent Reasoning via Looped Language Models](https://arxiv.org/abs/2510.25741)**<br>
  Rui-Jie Zhu et al. · *arXiv 2025*<br>
  Introduces Ouro, pretrained looped language models with entropy-regularized depth allocation, and studies recurrent depth as a distinct scaling direction.<br>
  [Paper](https://arxiv.org/abs/2510.25741) · [Project](https://ouro-llm.github.io/)

- **[Reasoning with Latent Thoughts: On the Power of Looped Transformers](https://openreview.net/forum?id=din0lGfZFd)**<br>
  Nikunj Saunshi et al. · *ICLR 2025*<br>
  Connects recurrence to latent multi-step reasoning theoretically and empirically, showing that effective depth can matter more than unique parameter depth.<br>
  [Paper](https://openreview.net/forum?id=din0lGfZFd)

- **[Enhancing Auto-regressive Chain-of-Thought through Loop-Aligned Reasoning](https://arxiv.org/abs/2502.08482)**<br>
  Qifan Yu et al. · *arXiv 2025*<br>
  RELAY aligns visible reasoning steps with loop iterations, using intermediate supervision to generate length-generalizing rationales that then improve an autoregressive model.<br>
  [Paper](https://arxiv.org/abs/2502.08482) · [Code](https://github.com/qifanyu/RELAY)

- **[Scaling up Test-Time Compute with Latent Reasoning: A Recurrent Depth Approach](https://arxiv.org/abs/2502.05171)**<br>
  Jonas Geiping et al. · *NeurIPS 2025*<br>
  Scales recurrent depth to a 3.5B-parameter, 800B-token language model and shows that extra test-time loops can improve reasoning without emitting more tokens.<br>
  [Paper](https://arxiv.org/abs/2502.05171) · [Code](https://github.com/seal-rg/recurrent-pretraining) · [Project](https://huggingface.co/tomg-group-umd/huginn-0125)

</details>

[↑ Back to catalog](#complete-catalog)

<a id="adaptive-compute"></a>

### Adaptive Compute

<details>
<summary><strong>2026</strong> · 34 papers</summary>

- **[The Depth Tax: How Looped Language Models Spend Recurrence Across Languages](https://arxiv.org/abs/2612.35043)**<br>
  Harshitha Chollangi, Sri Surya Sameer Vaddhiparthy, SVSLN Surya Suhas Vaddhiparthy · *arXiv 2026*<br>
  In a study of 29 languages, Huginn reached 90% of its full reduction in prediction loss after six passes in English but needed twelve in Zulu. Language-specific exit thresholds narrowed the gap between language groups.<br>
  [Paper](https://arxiv.org/abs/2612.35043)

- **[Expanding Language Models: An Alternative Path for Test-Time Scaling](https://arxiv.org/abs/2612.33003)**<br>
  Siddhartha Datta, Ashton Anderson, Richard Zemel · *arXiv 2026*<br>
  Expanding Language Models add a shared layer that generates weights for extra computation between existing layers. A router decides how often each token revisits this module, so successive updates can use different weights.<br>
  [Paper](https://arxiv.org/abs/2612.33003)

- **[Beyond Recursion Depth: Understanding and Learning Update Strength in Token-Routed Recursive Transformers](https://arxiv.org/abs/2612.32628)**<br>
  Yihao Fang, Boxing Chen · *arXiv 2026*<br>
  Routing determines how often a token revisits a layer. The authors add residual gates to control how far each visit moves its representation. Starting the extra passes at the identity improves validation loss over full updates in their Mixture-of-Recursions experiments.<br>
  [Paper](https://arxiv.org/abs/2612.32628)

- **[Direct Mixture Optimization: Your Looped Language Model is Secretly a Finite Mixture Model](https://arxiv.org/abs/2612.14712)**<br>
  Ziqi Wei et al. · *arXiv 2026*<br>
  A token can exit a looped model at several depths, each with a different next-token prediction. Direct Mixture Optimization weights those predictions by their exit probabilities and trains on the likelihood of the resulting mixture. On 80M- and 135M-parameter models this improves language modeling and makes the number of passes more responsive to the input.<br>
  [Paper](https://arxiv.org/abs/2612.14712)

- **[Now, Not Next: Current-Correctness Supervision for Adaptive Computation](https://arxiv.org/abs/2612.09641)**<br>
  Yan Mu et al. · *arXiv 2026*<br>
  Adaptive stopping usually assumes the model must predict whether more compute would help. This paper tests the opposite: supervise on whether the current answer is already correct. Across two axes, network depth for direct answering and generation length for chain-of-thought, current-correctness supervision gives the better accuracy-latency trade-off, cutting latency by 38.45% for a 0.88-point loss against fixed 24-layer inference, and adding 3.04 points while cutting latency by 26.73% against fixed 64-token generation. At matched latency it generally beats future-gain supervision, whose signal is too uncertain to steer the decision. The practical reading is that a stopping head does not need to know what the next pass would buy, only whether the current pass has already converged on an answer.<br>
  [Paper](https://arxiv.org/abs/2612.09641)

- **[Fast and Slow Thinking in AI](https://arxiv.org/abs/2612.06928)**<br>
  GuangYang Wu · *arXiv 2026*<br>
  Fast-Slow Loop-MoE repeats a shared block and lets tokens skip expert computation on a pass. At a fixed compute budget, the saved feed-forward work pays for 22.4% more training tokens and optimizer updates. Across three seeds, this design has the lowest validation loss of the twelve architectures tested at that budget.<br>
  [Paper](https://arxiv.org/abs/2612.06928) · [Code](https://github.com/JoeyMonki/Fast-and-Slow-Thinking-in-AI)

- **[Thinking Deeper, Not Longer: Adaptive Looped Latent Reasoning for Video](https://arxiv.org/abs/2611.40542)**<br>
  Joungbin An et al. · *arXiv 2026*<br>
  Video models usually think longer — more rationale tokens, more appended latent tokens. VLoop thinks deeper: the video is encoded once, then the hidden states of the question and a few latent slots are looped through the core layers, revisiting the cached frames each time, so one extra loop adds only 1.2% to inference FLOPs. ALDER rewards correct answers at every depth, which teaches the model when to stop. Across six video benchmarks: up to +7.2 points on temporal reasoning, +3.9 on average — more than four times the gain of text-CoT or latent expansion with the same backbone — and 5x faster than text-CoT.<br>
  [Paper](https://arxiv.org/abs/2611.40542)

- **[Practice Makes Fluent: Learning to Use Earlier Predictions in Looped Models](https://arxiv.org/abs/2611.33722)**<br>
  Minseok seo, Hee-Seon Kim, Changick Kim · *arXiv 2026*<br>
  Trains looped models to spend fewer iterations by practice rather than by adding a halting loss, which is hard because shared-weight updates can improve early predictions while damaging the final one, and because the exit gate has to track early predictions whose quality keeps moving. FLUENT needs no extra labels or rewards: it distils the initial model's final-loop prediction into the early predictions, anchors the current final-loop prediction to that same frozen teacher, and trains the exit gate to trade disagreement with the current final-loop prediction against computation cost. It improves performance at shallower depth in unseen Crafter worlds, raises LIBERO success with fewer action-head iterations, keeps language-model accuracy at lower selected depth, and on a real robot lifts success from 62.3% to 74.6% while cutting mean time over successful episodes from 69 s to 31 s.<br>
  [Paper](https://arxiv.org/abs/2611.33722) · [Code](https://msseok96-cpu.github.io/FLUENT/)

- **[SwiftLoop: Selective Refinement for Adaptive Implicit Reasoning in Looped Transformers](https://arxiv.org/abs/2611.31481)**<br>
  Tianyi Zhao, Ke Wan, Chen Chen · *arXiv 2026*<br>
  Freezes work rather than whole loops. Lightweight per-position policies decide from the hidden state which latent positions can stop being refined at the next iteration, so compute is allocated across recurrent depth and active width at once. The policies are learned with hindsight-guided supervision from two signals, K/V reusability inside the representation and functional impact on the output, and at inference they adapt to the states actually observed. The result is a better accuracy-computation trade-off than fixed-loop inference and adaptive baselines with measured speedup, and the same idea transfers to recurrent prompt prefilling in general looped models.<br>
  [Paper](https://arxiv.org/abs/2611.31481)

- **[Rethinking Fixed-Horizon Latent Reasoning](https://arxiv.org/abs/2611.24001)**<br>
  Tianxiang Chen, Jingyuan Zhou, Weiming Yang, Kaidi Yang · *arXiv 2026*<br>
  Shows that running latent chain-of-thought to the full preset horizon can hurt: early loops build frontier reasoning states, while later loops mainly reorganise existing candidates and can weaken support for the gold one. The paper scores latent CoT by realised versus remaining constructive progress and estimates the latter online to adjust the horizon, gaining up to 7.2 accuracy points while cutting latent compute by up to 29.0% without retraining the model.<br>
  [Paper](https://arxiv.org/abs/2611.24001)

- **[Late Entry in Looped Language Models](https://arxiv.org/abs/2611.24576)**<br>
  Ziqi Jin, Jiaxi Li, Weiwen Xu, Aixin Sun · *arXiv 2026*<br>
  Inverts early exit: instead of halting shallow, new tokens skip the first passes and enter directly into the final K of T passes over a deep context cache, once a light fine-tune repairs the hidden-state norm mismatch at the entry boundary. Wake verification folds the finished full-depth states of earlier tokens into the existing output GEMM, so greedy-exact decoding at tau = 0 matches block decoding, and on Huginn-3.5B its speedup grows to 8.4x at T = 64.<br>
  [Paper](https://arxiv.org/abs/2611.24576)

- **[Depth as a Candidate Source: Portfolio Allocation for Recurrent Test-Time Scaling in Large Language Models](https://arxiv.org/abs/2611.12293)**<br>
  Chaoyuan Hao, Wentao Yue, Yanyan Wu et al. · *arXiv 2026*<br>
  Finds that deeper recurrence can discard correct solutions already found at shallower depths, and that the success sets of different depths are broadly non-nested, so depth decides which candidates are reachable rather than only how much compute is spent. Depth Portfolio Allocation therefore treats recurrent test-time scaling as budgeted allocation across depth-specific candidate sources; mixed-depth portfolios widen oracle coverage at matched candidate counts on GSM8K, SVAMP, MultiArith and MBPP.<br>
  [Paper](https://arxiv.org/abs/2611.12293)

- **[Do Halting Heads Really Save Compute in Looped Language Models?](https://arxiv.org/abs/2610.32246)**<br>
  Tsung-Han Wu, Minsuk Heo, Kenny Tan · *arXiv 2026*<br>
  Pretraining looped language models from scratch up to 1.3B parameters, the authors find that halting heads trained on a mix of all iterations predict tokens need under half the iterations, yet the standard stopping rule still runs almost every iteration because training never scores the single iteration where a token stops. Scoring every iteration fixes this only with a strong early-stop penalty, and average iterations per token overstate savings because batched generation runs until the slowest token stops; they recommend reporting actual iterations with the stopping threshold and batch size, plus a pre-training test that bounds a head's gain.<br>
  [Paper](https://arxiv.org/abs/2610.32246)

- **[Loop to Look Better: Learning Adaptive Depth for Question-Guided Perception in Vision-Language Models](https://arxiv.org/abs/2610.30824)**<br>
  Wencheng Ye et al. · *arXiv 2026*<br>
  LoopLook gives pretrained VLMs encoder-side recurrent perception: a middle-to-late vision-encoder window is revisited with question injection, a learned stopping mechanism sets visual depth, and a token-wise Mixture-of-Looks merges loop representations, gaining up to 8.6% for 5.1-6.5% TTFT overhead.<br>
  [Paper](https://arxiv.org/abs/2610.30824)

- **[Think Harder Where It Matters: Item-Level Adaptive Recursion for Sequential Recommendation](https://arxiv.org/abs/2610.30128)**<br>
  Zhanshuo Cao et al. · *arXiv 2026*<br>
  LoopRec applies one weight-shared block recurrently in sequential recommendation and puts a lightweight binary exit-or-continue gate at each recursion boundary, turning fixed depth into a per-item property; learned allocation sends deeper computation to lower-frequency items and recent interactions.<br>
  [Paper](https://arxiv.org/abs/2610.30128) · [Code](https://github.com/Elpmis117/LoopRec)

- **[Spherical Fixed-Point Reasoners: Adaptive Loop Halting on the Hypersphere](https://arxiv.org/abs/2610.25646)**<br>
  Arber Zela et al. · *arXiv 2026*<br>
  SFPRM moves the damped fixed-point loop of FPRM onto the unit hypersphere, turning input injection, damping, and halting into geodesic operations that are bounded by construction; it beats FPRM on Sudoku-Extreme, Maze-Hard, and Mini-ARC while allocating test-time compute more effectively.<br>
  [Paper](https://arxiv.org/abs/2610.25646) · [Code](https://github.com/arberzela/sfprm)

- **[recAMPLIFY: Large-Scale Pretraining of Recursive Protein Language Models](https://arxiv.org/abs/2610.26747)**<br>
  Saurav Jha et al. · *arXiv 2026*<br>
  recAMPLIFY pretrains a weight-tied protein language model whose core refines residues over an adjustable number of cycles, then adds Gated Mixture Recurrence, a learned residual gate unifying halting and gating that cuts expected layer depth by up to 37% while halt depth tracks biological properties.<br>
  [Paper](https://arxiv.org/abs/2610.26747) · [Code](https://github.com/chandar-lab/AMPLIFY/tree/recamplify)

- **[One Model to Loop Them All: Elastic Latent Recurrence for Language Models](https://arxiv.org/abs/2610.12582)**<br>
  Faisal Ladhak et al. · *arXiv 2026*<br>
  Elastic Latent Recurrence trains looped LMs so one checkpoint reaches near-parity with a non-recurrent model at a single loop and gains accuracy with each extra loop, using gated state updates, mixed loop counts, and loop-index/budget conditioning; the 4B model adds 7.25 points at four loops.<br>
  [Paper](https://arxiv.org/abs/2610.12582)

- **[Enabling Dynamic Computation in Looped LMs](https://arxiv.org/abs/2610.09013)**<br>
  Aayush Mishra et al. · *arXiv 2026*<br>
  Ouro-style looped LMs do not realize dynamic computation in practice because every loop needs its own KV cache; a best-available KV caching scheme cuts FLOPs and KV memory by up to 30% at full-depth performance, and a corrected early-exit prior lets tokens exit at heterogeneous depths.<br>
  [Paper](https://arxiv.org/abs/2610.09013)

- **[ALoDLM: Adaptively Looped Diffusion Language Models](https://arxiv.org/abs/2610.04198)**<br>
  Liancheng Fang et al. · *arXiv 2026*<br>
  ALoDLM replaces the uniform denoising depth of diffusion language models with token-adaptive latent recurrence: ready positions commit early while unresolved ones keep refining, and a token-wise schedule learned through a conditional NELBO improves quality-efficiency at 1.7B and 8B.<br>
  [Paper](https://arxiv.org/abs/2610.04198) · [Code](https://github.com/amazon-science/ALoDLM) · [Project](https://alo-dlm.github.io)

- **[AdaLoop: Adaptive-Depth Latent Reasoning for Audio Language Models](https://arxiv.org/abs/2610.06949)**<br>
  Lee Seung-woo, Bowen Qi · *arXiv 2026*<br>
  AdaLoop adds a lightweight recurrent module that iterates a shared Transformer block over an audio representation and learns when to halt per audio-question pair, adding under 3% parameters and improving three audio LLMs by 2.9 to 3.8 points, with the largest gains on perception-heavy subtasks.<br>
  [Paper](https://arxiv.org/abs/2610.06949)

- **[Scheduling Recursive Reasoning in Looped Transformers](https://arxiv.org/abs/2609.36653)**<br>
  Boyuan Wang et al. · *arXiv 2026*<br>
  TAPS decomposes the sensitivity of terminal loss to recurrent update scale into persistent-progress and centered-fluctuation terms and adapts the step size online; it improves terminal accuracy without retraining and, when folded into training, yields further gains with up to 1.56x wall-clock speedup at matched baseline accuracy.<br>
  [Paper](https://arxiv.org/abs/2609.36653)

- **[Looped Actor: Depth-Recurrent Reasoning Models for Reinforcement Learning](https://arxiv.org/abs/2609.37432)**<br>
  T. Konstantin Rusch et al. · *arXiv 2026*<br>
  Looped Actor is a depth-recurrent policy that refines a latent state toward a fixed point and varies its loop count with the state; it matches an untied baseline with 16x more parameters, and on Boxoban loop counts grow with the number of remaining pushes.<br>
  [Paper](https://arxiv.org/abs/2609.37432) · [Code](https://github.com/camail-official/LoopedActor)

- **[Improving Test-Time Scaling with Adaptive Looped Transformers](https://arxiv.org/abs/2609.35748)**<br>
  Yichen You et al. · *arXiv 2026*<br>
  TaH2 jointly post-trains a looped backbone and an iteration decider supervised by lookahead labels marking whether another loop helps, concentrating extra iterations on tokens that benefit and raising the AIME accuracy-compute slope by 53% over the non-looped baseline.<br>
  [Paper](https://arxiv.org/abs/2609.35748) · [Code](https://github.com/thu-nics/TaH)

- **[MoR-MLLM: Mixture of Recursions for Efficient Multimodal Large Language Models](https://arxiv.org/abs/2610.08830)**<br>
  Pengcheng Zheng et al. · *arXiv 2026*<br>
  MoR-MLLM brings Mixture-of-Recursions to multimodal LLMs, giving each token a learned recursive depth so visually or linguistically hard tokens get more computation while easy ones skip it, stabilized by three-stage tuning and an entropy-regularized routing loss.<br>
  [Paper](https://arxiv.org/abs/2610.08830)

- **[T-LoopFormer: Token-Level Elastic-Depth Looped Transformers with Dynamic Routing](https://arxiv.org/abs/2609.15160)**<br>
  Mingqian Yu et al. · *arXiv 2026*<br>
  T-LoopFormer lets every token pick its own loop count through a dynamic token-choice router and pairs it with a per-recursion KV cache so tokens at different depths attend only to matching states, lowering decoding latency while holding language-modeling and zero-shot reasoning accuracy.<br>
  [Paper](https://arxiv.org/abs/2609.15160) · [Code](https://github.com/YuMingQian1234/T-LoopFormer)

- **[RecurTrace: Adaptive Latent Reasoning with Loop-Time Memory](https://arxiv.org/abs/2609.03379)**<br>
  Yuxiang Wang et al. · *arXiv 2026*<br>
  Lets each repeated layer attend over its own prior loop states and trains a halting head from loss-improvement supervision, combining loop-time memory with input-adaptive depth.<br>
  [Paper](https://arxiv.org/abs/2609.03379)

- **[Per-Token Fixed-Point Convergence in Depth-Recurrent Transformers](https://arxiv.org/abs/2607.14427)**<br>
  Joe Logan · *arXiv 2026*<br>
  Measures token-specific convergence depths and shows that a training-free stability rule can halt settled tokens earlier than a learned router at the studied scale.<br>
  [Paper](https://arxiv.org/abs/2607.14427)

- **[Adaptive Depth in Looped Transformers: Diagnosing Learned Halting Gates and Trajectory Readouts](https://arxiv.org/abs/2607.20519)**<br>
  Andrei Cristian Popescu et al. · *arXiv 2026*<br>
  Separates trajectory formation from exit readout and finds that simple post-hoc confidence rules can rival learned gates when the recurrent trajectory is shaped independently.<br>
  [Paper](https://arxiv.org/abs/2607.20519)

- **[Stabilizing Extrapolation in Looped Transformers via Learned Stochastic Stopping](https://arxiv.org/abs/2606.29983)**<br>
  Hsun-Yu Kuo et al. · *arXiv 2026*<br>
  Randomizes supervised stopping depth and learns when to halt, reducing sensitivity to a single training horizon on length-generalization tasks.<br>
  [Paper](https://arxiv.org/abs/2606.29983)

- **[Fixed-Point Reasoners: Stable and Adaptive Deep Looped Transformers](https://arxiv.org/abs/2606.18206)**<br>
  Sajad Movahedi et al. · *arXiv 2026*<br>
  Trains deep looped Transformers around stable attractors so inference can stop by convergence rather than a fixed iteration count.<br>
  [Paper](https://arxiv.org/abs/2606.18206) · [Code](https://github.com/nilskiKonjIzDunava/fprm)

- **[Skip a Layer or Loop It? Learning Program-of-Layers in LLMs](https://arxiv.org/abs/2606.06574)**<br>
  Ziyue Li, Yang Li, Tianyi Zhou · *ICML 2026*<br>
  Learns input-conditioned programs that can traverse, skip, or revisit modules from a pretrained Transformer stack.<br>
  [Paper](https://arxiv.org/abs/2606.06574) · [Code](https://github.com/tianyi-lab/PoLar)

- **[AdaPonderLM: Gated Pondering Language Models with Token-Wise Adaptive Depth](https://arxiv.org/abs/2603.01914)**<br>
  Shixiang Song et al. · *arXiv 2026*<br>
  Learns token-wise pondering gates so a shared language-model block can stop easy tokens early and continue refining harder ones.<br>
  [Paper](https://arxiv.org/abs/2603.01914)

- **[LoopFormer: Elastic-Depth Looped Transformers for Latent Reasoning via Shortcut Modulation](https://openreview.net/forum?id=RzYXb5YWBs)**<br>
  Ahmadreza Jeddi et al. · *ICLR 2026*<br>
  Trains loop trajectories of different lengths to agree, enabling one model to operate smoothly across inference budgets.<br>
  [Paper](https://openreview.net/forum?id=RzYXb5YWBs) · [Code](https://github.com/armenjeddi/loopformer) · [Project](https://loopformer.github.io/)

</details>

<details>
<summary><strong>2025</strong> · 3 papers</summary>

- **[Think-at-Hard: Selective Latent Iterations to Improve Reasoning Language Models](https://openreview.net/forum?id=eQaJSRZiGn)**<br>
  Tianyu Fu et al. · *ICML 2026*<br>
  Uses a lightweight decider to select hard tokens for additional latent iterations, with depth-aware LoRA and duo-causal attention supporting targeted refinement.<br>
  [Paper](https://openreview.net/forum?id=eQaJSRZiGn) · [Code](https://github.com/thu-nics/TaH)

- **[Mixture-of-Recursions: Learning Dynamic Recursive Depths for Adaptive Token-Level Computation](https://arxiv.org/abs/2507.10524)**<br>
  Sangmin Bae et al. · *NeurIPS 2025*<br>
  Routes each token to a learned recursion depth inside a shared Transformer stack, coupling parameter reuse with token-level sparse computation.<br>
  [Paper](https://arxiv.org/abs/2507.10524) · [Code](https://github.com/raymin0223/mixture_of_recursions)

- **[Skip a Layer or Loop it? Test-Time Depth Adaptation of Pretrained LLMs](https://arxiv.org/abs/2507.07996)**<br>
  Ziyue Li, Yang Li, Tianyi Zhou · *arXiv 2025*<br>
  Studies inference-time layer skipping and repetition in pretrained LLMs, treating the existing stack as a flexible depth program rather than a fixed path.<br>
  [Paper](https://arxiv.org/abs/2507.07996)

</details>

[↑ Back to catalog](#complete-catalog)

<a id="training--analysis"></a>

### Training & Analysis

<details>
<summary><strong>2026</strong> · 54 papers</summary>

- **[Shortcut Learning Across Recurrent Depths in Language Models](https://arxiv.org/abs/2612.44395)**<br>
  Qunbo Zhou · *arXiv 2026*<br>
  Swapping answer labels and their definitions reveals whether a model follows the wording of an option or its meaning. In SanSi, shortcuts learned by the recurrent backbone can persist through extra passes even when ordinary accuracy looks unchanged.<br>
  [Paper](https://arxiv.org/abs/2612.44395)

- **[ReDAPT: Recurrent Depth Adaptation for Large Reasoning Models](https://arxiv.org/abs/2612.44397)**<br>
  Yecheng Wu, Song Han, Han Cai · *arXiv 2026*<br>
  ReDAPT turns a trained reasoning model into a looped model by running its middle layers three times. Supervised fine-tuning prepares it for these extra passes. During on-policy distillation, a teacher then gives token-level feedback on the solutions the model generates.<br>
  [Paper](https://arxiv.org/abs/2612.44397) · [Code](https://github.com/jet-ai-projects/ReDAPT)

- **[Where to Place a Rank-One Update in a Frozen Looped Language Model](https://arxiv.org/abs/2612.39444)**<br>
  Haoyuan Zhu, Jie Zhang · *arXiv 2026*<br>
  With Ouro-1.4B frozen, a rank-one update between passes took longer to train than an equal-sized update just before readout. On 1,000 held-out addition problems, the two placements averaged 90.33% and 81.73% exact match under teacher forcing.<br>
  [Paper](https://arxiv.org/abs/2612.39444)

- **[Looping Can Improve LLM Self-Assessment](https://arxiv.org/abs/2612.36998)**<br>
  Shiyu Ni, Minghao Tang, Sunhao Dai, Jiafeng Guo, Keping Bi · *arXiv 2026*<br>
  The authors vary recurrent depth and the length of written reasoning separately in Inkling 2 Mini. Extra passes tend to lower confidence on wrong answers, whereas longer written explanations can raise confidence on both right and wrong answers.<br>
  [Paper](https://arxiv.org/abs/2612.36998) · [Code](https://github.com/Trustworthy-Information-Access/LoopConf)

- **[Where Does Capability Go? Decomposing the Cost of Compressing LLMs into Recurrent-Depth Students](https://arxiv.org/abs/2612.34239)**<br>
  Da-Yi Wu, Xuyang Wu · *arXiv 2026*<br>
  Progressive Fold Compression turns a group of Qwen3 middle layers into a recurrent block. A sequence of controlled comparisons separates the effects of distillation, fewer stored parameters, and fewer layer evaluations on the student's performance.<br>
  [Paper](https://arxiv.org/abs/2612.34239)

- **[SelfLoop-RL: Separating Accuracy Gains from Token Savings in Looped Language Models](https://arxiv.org/abs/2612.28220)**<br>
  Ming Xu et al. · *arXiv 2026*<br>
  SelfLoop-RL rewards shorter correct solutions at a fixed loop count. On MATH-500 with a 4,096-token budget, 390 problems accounted for 72% of the tokens Ouro-2.6B saved. Almost all of the accuracy gain came from the other 110.<br>
  [Paper](https://arxiv.org/abs/2612.28220) · [Code](https://github.com/shibing624/selfloop-rl)

- **[Trading Loops for Layers: Distilling Recurrent-Depth Transformers into Feed-Forward Students](https://arxiv.org/abs/2612.26865)**<br>
  James O' Neill, Fergal Reid · *arXiv 2026*<br>
  Pushes the trade in the other direction: unroll t loops of a pretrained looped model into t untied copies of its block, an ordinary feed-forward transformer with the same layer evaluations as the teacher at t loops, and train it towards the teacher's full-loop behaviour with a rank-32 adapter per block fitted on gold-labelled multiple-choice data and merged at scale 0.7. When the copy cannot reproduce the teacher, as for Ouro beyond one loop, the student is first distilled on a few billion tokens. The authors show that if per-loop updates shrink at rate ρ the teacher's output at t loops is within O(ρ^{2t}) nats per token of any larger loop count, so student depth need not grow with loops replaced (ρ ≈ 0.85 for Huginn). Ouro-1.4B students with 24 and 48 layers beat the teacher at the same number of layer evaluations by 11.1 and 3.3 points; Huginn-3.5B students beat it by 6.7 to 10.5 points on six multiple-choice tasks; a 12-step student trained label-free on a 32-step teacher's outputs matches the teacher at 32 steps, while a looped control with one shared adapter of the same size falls 2.9 points behind at 12 steps.<br>
  [Paper](https://arxiv.org/abs/2612.26865)

- **[Do Loops Count as Reasoning Steps? On the Nature of Recurrence in Pretrained Looped Language Models](https://arxiv.org/abs/2612.25599)**<br>
  Siqi Zhu et al. · *arXiv 2026*<br>
  Examines what one loop actually computes in pretrained looped language models by tracking next-token predictions and hidden states after each loop and intervening on them. Loops are not one-to-one with reasoning steps: a later loop keeps the top-ranked token and raises its probability for 42% to 68% of generated tokens while replacing it for only 3% to 22%, and the most likely next token stabilises whether the hidden state converges, drifts or cycles. Reasoning accuracy saturates near the default loop count, late loops still build representations for later tokens that non-looped models build in early layers, and at matched compute extending a chain of thought raises accuracy more than adding loops — though recurrence still helps when reasoning length is constrained and yields fewer tokens at equal accuracy. Because predictions stabilise early, speculative decoding from early loops cuts latency and cross-loop KV sharing raises throughput under a memory limit.<br>
  [Paper](https://arxiv.org/abs/2612.25599)

- **[The Dynamics of Channel Dominance in Looped Transformers](https://arxiv.org/abs/2612.21667)**<br>
  Tianyi Wang, Shengjie Xu · *arXiv 2026*<br>
  Tracks which hidden channel holds the largest absolute activation across six looped Transformer checkpoints and two feed-forward controls. In Huginn the shared block cuts a channel's median peak magnitude by at least 74% on three successive passes, yet the channel loses its majority only on the first; in Parcae, blocking two contributions from the runner-up reverses all 72 wins by its competitor among 128 inputs and restoring either recovers all 72. In Ouro, two states that agree on the global peak and on every entry of a recurrently dominant channel still differ elsewhere: editing one direction in the remaining coordinates lowers prediction loss against matched random edits in all 64 pairs four loops later, and flips the sign at the original target coordinate in 13.<br>
  [Paper](https://arxiv.org/abs/2612.21667)

- **[LoopDistill: Student-Aware Knowledge Distillation for Looped Language Models](https://arxiv.org/abs/2612.12385)**<br>
  Yucheng Zhang et al. · *arXiv 2026*<br>
  LoopDistill builds a teaching target for each selected loop from the reasoning traces the student produces at that depth. It aligns the training gradients with the final loop to reduce interference between readouts. On Ouro-2.6B, the mean gain over the strongest baseline across four mathematics benchmarks and one coding benchmark was 12.7 points with the Qwen teacher and 3.5 with gpt-oss.<br>
  [Paper](https://arxiv.org/abs/2612.12385)

- **[Latent Depth Recursion Reveals Post-Training Dynamics in Multimodal LLMs](https://arxiv.org/abs/2612.11435)**<br>
  Sanghwan Kim et al. · *arXiv 2026*<br>
  Which wrong answers can a frozen model fix by running some layers again? Testing every route in a bounded family shows that fewer errors remain correctable after post-training, and test-time routing captures little of what remains. Building a fixed route into post-training improves reasoning and perception, but requires a separate model for each task category.<br>
  [Paper](https://arxiv.org/abs/2612.11435)

- **[Shallow Training, Deep Gains: Scaling Reward Fine-Tuning Across Depths in Looped Models](https://arxiv.org/abs/2612.03067)**<br>
  Boshi Zhang et al. · *arXiv 2026*<br>
  Reward fine-tuning a looped model normally pays for every pass it will use at deployment. This paper shows the bill can be smaller: training only at shallow depths still improves deeper deployment, because the shared weights carry the improvement outward. Across Looped-DiT, Ouro, Dory, Huginn, SenseNova-Loop and LoopVL, under matched training-time budgets, shallow training wins almost all primary image and language comparisons and stays competitive across seeds and reward types; reusing the trained core at every deployment pass beats substituting any single position. The catch is stated plainly: shallow outputs have to carry an informative reward signal, or the depth gain does not appear.<br>
  [Paper](https://arxiv.org/abs/2612.03067)

- **[When Gradient Disagreement Improves Prediction in Looped Networks](https://arxiv.org/abs/2611.35881)**<br>
  Xinyu Tian et al. · *arXiv 2026*<br>
  In a looped network the shared parameters receive a sum of gradients over repeated applications, and the sum hides whether those contributions agree. LoopAda keeps the summed gradient, pools the squared per-application contributions into an estimate of the second moment, and picks the step size from the minibatch loss. An exact moment decomposition shows how gradient dispersion rotates the update, and for smooth least-squares predictors it proves LoopAda attains lower expected excess risk than Adam at its best fixed rate, uniformly over a bounded range of rates, with the separation surviving small perturbations of the shared block.<br>
  [Paper](https://arxiv.org/abs/2611.35881)

- **[Beyond the Last Loop: Reinforcement Learning with a Teacher Extrapolated from the Model Itself](https://arxiv.org/abs/2611.31939)**<br>
  Linghua Zhang · *arXiv 2026*<br>
  Argues that verifiable-reward RL on looped LMs is starved of signal, since the outcome carries one bit per response and spreading it over loops trains intermediate loops on tokens sampled from the last. ELGO adds a dense per-token distillation term to GRPO toward the distribution extrapolated from the first loop through the last, computed from a frozen anchor copy that is swapped for the current model once the student's KL to it falls below a threshold, so the teacher tracks the student without chasing its own extrapolation; inside a batch the outcome reward splits probability between correct and incorrect responses while the teacher decides which tokens are preferred. On Ouro-1.4B-Thinking it raises avg@8 across five maths benchmarks from 62.32 with GRPO to 64.20, best on every benchmark, whereas spreading the reward over loops lands below the base model.<br>
  [Paper](https://arxiv.org/abs/2611.31939)

- **[The Teacher Is Already Inside: Self-Distilling Looped Language Models Beyond Their Last Loop](https://arxiv.org/abs/2611.32452)**<br>
  Linghua Zhang · *arXiv 2026*<br>
  Post-training looped LMs is awkward: reward-only RL needs a verifier and only one bit per response, spreading that reward over loops collapses every loop's entropy, and cross-loop self-distillation can only teach intermediate loops because the last loop cannot learn from its own frozen copy. ELPSD instead exploits a policy the model already contains, the next-token distribution extrapolated from the first loop through the last, and distils the last loop towards it on its own rollouts with exact reverse KL at every visited prefix. Teacher and student are the same frozen model, so no reward, external teacher or privileged context is needed, and the objective provably pulls the last loop towards the base model's last loop with weight 1+w and away from its first loop with weight w. On Ouro-1.4B-Thinking it lifts avg@8 from 61.15 to 63.69 over five maths benchmarks, ahead of GRPO at 62.32, which uses a verifier.<br>
  [Paper](https://arxiv.org/abs/2611.32452)

- **[Loop-Count Schedules in Looped Transformers: An Empirical Study](https://arxiv.org/abs/2611.29704)**<br>
  Konstantin Kolokolov · *arXiv 2026*<br>
  Trains 46M-110M looped models with a learned residual gate on every pass and three loop-count schedules, and finds the lower bound of the sampling range decides what a pass is worth. Sampling R from {1..6} collapses the gates to 0.1-0.5 and turns each pass into a small correction; starting at R=2 keeps them at 0.6-0.9 and each pass keeps the strength of a full layer, with loss still within a few hundredths of a nat at twice the trained depth. The {2,3,4} schedule reaches 2.909 nats against 2.951 for a parameter-matched plain model, and reusing first-pass keys and values costs 0.01-0.03 nats while making each iteration contractive and halving the inference cache.<br>
  [Paper](https://arxiv.org/abs/2611.29704)

- **[Bridging Teacher-Student Capability Gaps with Recurrent Computation](https://arxiv.org/abs/2611.28603)**<br>
  Zeyi Huang, Jiuxiang Gu, Eli Shechtman, Yong Jae Lee, Zongze Wu · *arXiv 2026*<br>
  Blames the saturation of knowledge distillation on student capacity and buys capacity back with computation rather than parameters. Under teacher-forced KD, weight-shared looping helps but still saturates as the teacher grows, whereas cross-token recurrence avoids the reversal. In maths post-training with on-policy distillation, recurrent students scale better with teacher size, and a pretrained LLM can be converted into a recurrent architecture jointly with distillation, skipping a separate conversion stage while keeping near-vanilla inference latency.<br>
  [Paper](https://arxiv.org/abs/2611.28603)

- **[When do stored facts become available in looped transformers?](https://arxiv.org/abs/2611.28808)**<br>
  Fabio Valerio Massoli, Arnau Padrés Masdemont, Jordi Ros Giralt, Arash Behboodi · *arXiv 2026*<br>
  Measures how readable stored facts are at each loop, using native readouts and tuned lenses. Under final-loop supervision single-hop retrieval arrives progressively and heavier memorisation delays it, while looped models expose facts earlier than untied stacks of the same unrolled depth; supervising every loop makes near-final information readable after the first pass. In multi-hop chains whose facts sit in the weights, intermediate entities become decodable in chain order, and replacing a probe-defined entity component at one position redirects downstream bridge entities and the final answer, while swaps that keep the relation suffix preserve the answer in over 99.5% of cases.<br>
  [Paper](https://arxiv.org/abs/2611.28808)

- **[When Wrong Answers Remain Unsettled: Failure Dynamics in Recurrent Reasoners](https://arxiv.org/abs/2611.28971)**<br>
  Jiucheng Zang, Congkai Peng, Yankai Wei · *arXiv 2026*<br>
  Asks whether a wrong answer from a recurrent reasoner is finished or merely stopped, by handing the recurrence one more inference budget. Solved endpoints persist 95% of the time, near-miss wrong answers only 42% and all wrong endpoints 18%, and perturbations from 0.05x to 20x the terminal update barely move those rates, so the effect is continued computation rather than noise sensitivity. Perturb-and-reselect gains 4.8 points, but compute-matched extra depth gains 5.6 and Sudoku symmetry augmentation 34.6.<br>
  [Paper](https://arxiv.org/abs/2611.28971)

- **[Proximal Targets: Training Looped Refiners on Problems with Many Correct Answers](https://arxiv.org/abs/2611.22737)**<br>
  Syed Affan Daimi · *arXiv 2026*<br>
  Shows that training every pass of a looped refiner toward one stored answer imposes a loss floor no capacity can remove when a puzzle has many correct answers, and that the minimising pass blends them into an invalid grid. The proximal target instead trains each pass toward the correct answer nearest to its own input, which makes correct answers fixed points; with the same 1.7M-parameter network it solves 98.8% of Sudoku with 2-64 answers instead of 2.5%, 93.8% of puzzles with more than 10,000 answers, and 90.9% of 200-node 3-colourings after training on at most 50 nodes.<br>
  [Paper](https://arxiv.org/abs/2611.22737)

- **[Latent Feedback Is a Compute and Data Amplifier](https://arxiv.org/abs/2611.20404)**<br>
  Benhao Huang, Chaitanya Dwivedi, Xuezhe Ma, Alexander Moreno, Hector Liu · *arXiv 2026*<br>
  Tests latent feedback, which feeds the top-layer state of one token into the next token input, against a vanilla Transformer that spends the same compute on extra epochs, across a grid of model sizes, unique data and repetitions. Latent feedback makes every FLOP and every token count for more except when unique data is scarce relative to model size; one scaling law fitted from 60M to 271M predicts a held-out 778M loss within 0.3%, with savings of up to 48% of compute and 47% of unique data.<br>
  [Paper](https://arxiv.org/abs/2611.20404)

- **[Best-of-Depth: Learning Exploratory Dynamics in Looped Transformers](https://arxiv.org/abs/2611.04663)**<br>
  Shota Takashiro, Takeshi Kojima, Masanori Koyama, Kohei Hayashi, Yusuke Iwasawa · *arXiv 2026*<br>
  Trains the trajectory of a looped Transformer as a candidate set instead of supervising only its last iteration: the loss takes the best prediction at any depth, so intermediate loops are rewarded for holding different partial solutions rather than all converging on one answer. On N-Queens it lifts solution coverage from 45.75% at the final depth to 91.03% across the trajectory, and fine-tuning a pretrained looped model with this objective also improves code generation.<br>
  [Paper](https://arxiv.org/abs/2611.04663)

- **[Cross-Loop Query Handoff: How Later Loops Redirect Two-Hop Retrieval in the Ouro Looped Language Models](https://arxiv.org/abs/2610.34639)**<br>
  Ziyu Mu, Zehua Wang · *arXiv 2026*<br>
  Transplanting attention queries between loops at the same layer, head and final prompt position in Ouro-1.4B and Ouro-2.6B, the authors show that injecting loop-3 queries into loop 1 rescues 90% and 97% of synthetic two-hop questions answered incorrectly at loop 1 but correctly at loop 3, versus 24% and 21% for shuffled donors. Late keys and values rescue far fewer targets, and on natural questions the effect is smaller and replicates only in Ouro-2.6B, identifying a transferable late-loop query collection rather than a single-vector handoff.<br>
  [Paper](https://arxiv.org/abs/2610.34639) · [Code](https://github.com/Muuzzziiy/cql-handoff)

- **[One Model, Two Paths: Balancing Single-Pass and Looped Performance in Language Models](https://arxiv.org/abs/2610.33517)**<br>
  Jiarun Shen, Lei Zhao, Xiao Li · *arXiv 2026*<br>
  A pretrained model can support both single-pass and looped inference by reusing middle-layer weights for extra computation, but looped-only training degrades the single-pass path. Jointly supervising both outputs with weighted losses, plus guidance from the frozen original model, largely removes that degradation while preserving looped gains over ordinary continued training; most of the benefit comes from tuning the single-pass loss weight.<br>
  [Paper](https://arxiv.org/abs/2610.33517)

- **[How Much Gradient Does Truncated Backprop Lose in Looped Transformers?](https://arxiv.org/abs/2610.28871)**<br>
  Aur Shalev Merin · *arXiv 2026*<br>
  Measures, exactly and for every truncation length from one backward pass, the weight gradient discarded by last-k-loop training on nine looped language models: it sits near the output, shrinks during fine-tuning, and shows no demonstrated advantage over simple rules in predicting truncation's training cost.<br>
  [Paper](https://arxiv.org/abs/2610.28871)

- **[Truncate or Not? A Scaling Study of Looped Transformers with Truncated Backpropagation](https://arxiv.org/abs/2610.26030)**<br>
  Xuyuan Xiong et al. · *arXiv 2026*<br>
  Varies model size, tokens, and forward/backward loop counts across nearly 600 runs and fits one scaling law in effective parameters; at matched compute, full BPTT through fewer loops beats truncated training, and two trained loops is the best looped setting.<br>
  [Paper](https://arxiv.org/abs/2610.26030)

- **[Inside the Loop: A Mechanistic Study of Weight-Tied Transformers on Depth-Bound Algorithmic Tasks](https://arxiv.org/abs/2610.24135)**<br>
  Magnus Sesodia et al. · *NeurIPS 2026*<br>
  On directed permutation traversal with per-hop ground truth, a four-layer block iterated eight times solves every seed, whereas an identically trained untied model of equal effective depth fails unless given a lower learning rate or intermediate-layer supervision; probing and interventions show an iteration-budget-aware staircase.<br>
  [Paper](https://arxiv.org/abs/2610.24135) · [Code](https://github.com/magnus-sesodia/insidetheloop)

- **[Adaptive-Depth Is a Finishing Stage](https://arxiv.org/abs/2610.14252)**<br>
  Andrei Piterbarg et al. · *NeurIPS 2026 AXIOM Workshop*<br>
  Fixed-first training holds a fixed shallow depth for most of the run and varies depth only in a short final phase, cutting modeled training compute by 45% at 200M and 31-37% at 1B parameters while keeping NLL within 0.5% and 0.8% respectively.<br>
  [Paper](https://arxiv.org/abs/2610.14252)

- **[Recurrent Self-Improvement: Dynamic Cross-Loop On-Policy Distillation for Looped Language Models](https://arxiv.org/abs/2610.10623)**<br>
  Yi Wang et al. · *arXiv 2026*<br>
  Uses a looped model's own frozen terminal loop as a compute-privileged teacher for its intermediate loops on student-generated rollouts, giving dense cross-loop supervision without external teachers; a dynamic variant refreshes the teacher as shared weights update.<br>
  [Paper](https://arxiv.org/abs/2610.10623)

- **[Towards Looped Models Done Right, Part II: Rethinking at Fixed Points](https://arxiv.org/abs/2610.06833)**<br>
  Benhao Huang et al. · *arXiv 2026*<br>
  Argues that near-fixed-point recurrent states license truncated backprop, terminal KV sharing, faster distilled prefill, and replay-based RL, then improves the two ingredients shaping those fixed points: a learned entropy-regularized depth prior and orthogonal input injection.<br>
  [Paper](https://arxiv.org/abs/2610.06833)

- **[Closing the Loop: Practical Training Recipes for Looped Language Models](https://arxiv.org/abs/2610.00673)**<br>
  Andrei Marchenko et al. · *arXiv 2026*<br>
  Cuts from-scratch looped-LM training from 7.7T to 310B tokens with mid-training, warmup and stronger exit-gate regularization; a 1.4B looped model beats a parameter-matched dense baseline on all 12 benchmarks, and a single learned input-mixing scalar plus a smoothed exit loss converts a pretrained dense checkpoint.<br>
  [Paper](https://arxiv.org/abs/2610.00673)

- **[Loop Dropout: Regularizing Shared Updates in Looped Language Models](https://arxiv.org/abs/2609.34218)**<br>
  Zirui Zhu et al. · *arXiv 2026*<br>
  Identifies a late-loop bias in LoRA on looped LMs, where early loops receive little adaptation, and fixes it with stochastic masking of adapter applications plus inverse-survival rescaling, improving math, instruction tuning, and code at no inference cost.<br>
  [Paper](https://arxiv.org/abs/2609.34218) · [Code](https://github.com/NUS-HPC-AI-Lab/loop-dropout)

- **[Prediction Dynamics in Depth-Recurrent Language Models](https://arxiv.org/abs/2609.21383)**<br>
  Xinyue Luo, Fei Yu · *arXiv 2026*<br>
  Derives a margin decomposition of why intermediate loop answers already match the final one while their scores keep moving; on Huginn-3.5B and Ouro-1.4B, accounting for update direction and competitor pairing lowers mean earliest qualifying depth by a further 22.5-34.4% of total depth beyond translation removal.<br>
  [Paper](https://arxiv.org/abs/2609.21383)

- **[Looped Transformers under the Jacobian Lens: Does the Global Workspace Survive Recurrence?](https://arxiv.org/abs/2609.01924)**<br>
  Wenlong Wang, Fergal Reid · *arXiv 2026*<br>
  Extends Jacobian-lens interventions to virtual unrollings of Ouro and Huginn, finding that both form workspace-like representations but transport and expose them differently across recurrence.<br>
  [Paper](https://arxiv.org/abs/2609.01924)

- **[Dynamical phase selection controls compute scaling in looped transformers](https://arxiv.org/abs/2608.26556)**<br>
  Gunn Kim · *arXiv 2026*<br>
  Shows that identically trained looped architectures can settle into distinct bifurcation regimes whose relaxation dynamics determine test-time compute scaling.<br>
  [Paper](https://arxiv.org/abs/2608.26556)

- **[Think Shallow, Solve Deep: Controlling Recurrent Dynamics for Reliable Test-Time Depth](https://arxiv.org/abs/2608.18222)**<br>
  Ivan Viakhirev et al. · *arXiv 2026*<br>
  Classifies recurrent dynamics and introduces a terminal fixed-point objective to make extra test-time depth safer and more reliable.<br>
  [Paper](https://arxiv.org/abs/2608.18222)

- **[LoopMTP: A Looped Transformer Guided by Latent Multi-Token Prediction](https://arxiv.org/abs/2608.03624)**<br>
  Behzad Shomali et al. · *arXiv 2026*<br>
  Aligns each loop state with progressively farther future tokens, adding dense guidance intended to reduce undirected refinement and overthinking.<br>
  [Paper](https://arxiv.org/abs/2608.03624)

- **[Operational Proto-Introspection in Looped Language Models: Process-Quality Taps, Executable Branching, and the Readout-Control Boundary](https://arxiv.org/abs/2607.18553)**<br>
  Jan Kirin · *arXiv 2026*<br>
  Tests whether Ouro and Huginn states reveal ongoing solution quality, finding useful decision-level readouts while reporting that direct generative steering does not reliably convert.<br>
  [Paper](https://arxiv.org/abs/2607.18553)

- **[DeepLoop: Depth Scaling for Looped Transformers](https://arxiv.org/abs/2607.13491)**<br>
  Shuzhen Li et al. · *arXiv 2026*<br>
  Derives residual initialization rules based on how often shared parameters are revisited, stabilizing deeply unrolled post-LN Transformers.<br>
  [Paper](https://arxiv.org/abs/2607.13491) · [Code](https://github.com/lszshu/DeepLoop)

- **[LayerNorm as Implicit Gain Control in Looped Transformers](https://arxiv.org/abs/2607.10681)**<br>
  Matthias M. M. Buehlmaier · *arXiv 2026*<br>
  Analyzes pre-LayerNorm as an implicit gain controller for recurrent dynamics, distinguishing spectral stability from operator-norm bounds and stabilization from memory.<br>
  [Paper](https://arxiv.org/abs/2607.10681)

- **[Repeated Shared Access Enables Grokking, but Edit Propagation Depends on an Addressable Memory](https://arxiv.org/abs/2606.20737)**<br>
  Yanan Niu · *arXiv 2026*<br>
  Separates recurrence from shared-memory access in a controlled grid, finding that either can enable grokking but reliable multi-hop edit propagation follows addressable memory rather than looping alone.<br>
  [Paper](https://arxiv.org/abs/2606.20737)

- **[On the Residual Scaling of Looped Transformers: Stability and Transferability](https://arxiv.org/abs/2606.18524)**<br>
  Shaowen Wang et al. · *arXiv 2026*<br>
  Shows that correlated reuse changes residual-growth laws and derives loop-aware scaling that supports stable depth and hyperparameter transfer.<br>
  [Paper](https://arxiv.org/abs/2606.18524)

- **[Dense Supervision Is Not Enough: The Readout Blind Spot in Looped Language Models](https://arxiv.org/abs/2606.24898)**<br>
  Rituraj Sharma, Tu Vu · *arXiv 2026*<br>
  Shows that per-loop cross-entropy can train usable exits while leaving recurrent-state scale uncontrolled when normalized readouts hide radial information, motivating explicit scale control.<br>
  [Paper](https://arxiv.org/abs/2606.24898)

- **[Stabilizing Recurrent Dynamics for Test-Time Scalable Latent Reasoning in Looped Language Models](https://arxiv.org/abs/2605.26733)**<br>
  Xiao-Wen Yang et al. · *ICML 2026*<br>
  Regularizes the loop Jacobian while sampling depths during training, targeting stable improvement when inference uses more iterations than training.<br>
  [Paper](https://arxiv.org/abs/2605.26733) · [Code](https://github.com/njuyxw/STARS)

- **[Simply Stabilizing the Loop via Fully Looped Transformer](https://arxiv.org/abs/2605.18797)**<br>
  Rao Fu et al. · *arXiv 2026*<br>
  Studies a fully recurrent design and a simplified stabilization recipe intended to avoid fragile partial-loop dynamics.<br>
  [Paper](https://arxiv.org/abs/2605.18797) · [Code](https://github.com/FuRuF-11/FullyLoopedTransformer)

- **[Parcae: Scaling Laws For Stable Looped Language Models](https://arxiv.org/abs/2604.12946)**<br>
  Hayden Prairie et al. · *ICLR 2026 LIT Workshop*<br>
  Diagnoses residual instability through the loop’s dynamical system and constrains injection operators to obtain more predictable training and test-time scaling.<br>
  [Paper](https://arxiv.org/abs/2604.12946)

- **[A Mechanistic Analysis of Looped Reasoning Language Models](https://arxiv.org/abs/2604.11791)**<br>
  Hugh Blayney et al. · *arXiv 2026*<br>
  Tracks representations through repeated blocks in models such as Ouro and Huginn, identifying recurring inference stages and convergence patterns.<br>
  [Paper](https://arxiv.org/abs/2604.11791)

- **[Relational Preference Encoding in Looped Transformer Internal States](https://arxiv.org/abs/2604.09870)**<br>
  Jan Kirin · *arXiv 2026*<br>
  Studies preference readout across Ouro iterations; its appended audit retracts inflated headline results but preserves a smaller relational-over-pointwise decoding effect and useful evaluation warnings.<br>
  [Paper](https://arxiv.org/abs/2604.09870)

- **[LoopRPT: Reinforcement Pre-Training for Looped Language Models](https://arxiv.org/abs/2603.19714)**<br>
  Guo Tang et al. · *arXiv 2026*<br>
  Applies reinforcement signals directly to intermediate latent steps during pretraining, aiming to improve hard-token representations earlier in Ouro-style computation.<br>
  [Paper](https://arxiv.org/abs/2603.19714)

- **[Prioritize the Process, Not Just the Outcome: Rewarding Latent Thought Trajectories Improves Reasoning in Looped Language Models](https://arxiv.org/abs/2602.10520)**<br>
  Jonathan Williams, Esin Tureci · *arXiv 2026*<br>
  RLTT distributes reinforcement credit across Ouro’s entire latent trajectory instead of rewarding only the final recurrent state, directly training the hidden reasoning process.<br>
  [Paper](https://arxiv.org/abs/2602.10520) · [Code](https://github.com/jonwill8/RLTT)

- **[Step-resolved data attribution for looped transformers](https://arxiv.org/abs/2602.10097)**<br>
  Georgios Kaissis et al. · *arXiv 2026*<br>
  Decomposes training-example influence across individual recurrent steps and uses TensorSketch to make per-loop attribution practical without materializing full per-example gradients.<br>
  [Paper](https://arxiv.org/abs/2602.10097)

- **[Understanding Dynamic Compute Allocation in Recurrent Transformers](https://arxiv.org/abs/2602.08864)**<br>
  Ibraheem Muhammad Moosa et al. · *arXiv 2026*<br>
  Uses controlled algorithmic tasks to measure whether learned token-wise depth tracks difficulty and whether the routing policy extrapolates.<br>
  [Paper](https://arxiv.org/abs/2602.08864)

- **[Loop as a Bridge: Can Looped Transformers Truly Link Representation Space and Natural Language Outputs?](https://arxiv.org/abs/2601.10242)**<br>
  Guanxu Chen et al. · *arXiv 2026*<br>
  Tests whether extra loops improve access to internal knowledge and finds that some apparent bridging gains instead reflect degraded representations, exposing a limit of current looped models.<br>
  [Paper](https://arxiv.org/abs/2601.10242)

- **[Energy-Entropy Regularization: The True Power of Minimal Looped Transformers](https://arxiv.org/abs/2601.09588)**<br>
  Wai-Lun Lam · *arXiv 2026*<br>
  Uses Tsallis-entropy and Hamiltonian-inspired optimization to train an unusually small single-head looped Transformer on a long-range induction task.<br>
  [Paper](https://arxiv.org/abs/2601.09588)

</details>

<details>
<summary><strong>2025</strong> · 2 papers</summary>

- **[What Makes Looped Transformers Perform Better Than Non-Recursive Ones](https://arxiv.org/abs/2510.10089)**<br>
  Zixuan Gong et al. · *arXiv 2025*<br>
  Uses loss-landscape geometry to explain an optimization advantage of recurrent attention and turns the analysis into a staged training strategy.<br>
  [Paper](https://arxiv.org/abs/2510.10089)

- **[Latent Chain-of-Thought? Decoding the Depth-Recurrent Transformer](https://openreview.net/forum?id=roIQdXMuEj)**<br>
  Wenquan Lu et al. · *COLM 2025 Workshop*<br>
  Probes Huginn across recurrent steps to test whether its hidden-state trajectory behaves like a decodable latent chain of thought.<br>
  [Paper](https://openreview.net/forum?id=roIQdXMuEj) · [Code](https://github.com/wenquanlu/huginn-latent-cot)

</details>

[↑ Back to catalog](#complete-catalog)

<a id="systems--applications"></a>

### Systems & Applications

<details>
<summary><strong>2026</strong> · 79 papers</summary>

- **[Read Once, Loop Many: Fast Long-Context Decoding for Looped Language Models](https://arxiv.org/abs/2612.46794)**<br>
  Zhixu Du et al. · *arXiv 2026*<br>
  Looped models read the whole KV cache again at every loop, which dominates long-context decoding. ROLM treats context chunks as the experts of an MoE layer: a few full-read loops store each chunk's output, log-mass and gradient, and the remaining loops route with one dot product per chunk and re-read only the top chunk. Training-free with a proven error bound; in vLLM, decode steps are 3.3x faster on Huginn and 4.4x on recurrent Llama-3.2 at 32K, within one point of exact attention.<br>
  [Paper](https://arxiv.org/abs/2612.46794) · [Code](https://github.com/ZhixuDu/ROLM) · [Project](https://zhixudu.github.io/projects/rolm/)

- **[ShiftMind: Dual-System Reinforcement Learning for NMR Structure Elucidation](https://arxiv.org/abs/2612.44685)**<br>
  Jiarun Liu et al. · *arXiv 2026*<br>
  ShiftMind uses a recurrent language model to assess candidate molecular structures against NMR spectra. Layers 17–28 run twice. Each expert shares its gate and up projections across passes but keeps a separate down projection for each.<br>
  [Paper](https://arxiv.org/abs/2612.44685)

- **[FastLoop: Accelerating Inference of Looped Language Models](https://arxiv.org/abs/2612.43564)**<br>
  David Berghaus, Rafet Sifa, Volkan Cevher, Arber Zela · *arXiv 2026*<br>
  FastLoop overlaps passes for consecutive tokens. Its parallel decoder preserves sequential decoding in exact arithmetic. Two optional approximations save more work by prefilling at one pass and keeping separate per-pass caches only for recent tokens.<br>
  [Paper](https://arxiv.org/abs/2612.43564) · [Code](https://github.com/David-Berghaus/fastloop)

- **[The Generalist Edge: Revisiting Speculative Decoding for Looped Transformers](https://arxiv.org/abs/2612.41996)**<br>
  Shengyin Sun et al. · *arXiv 2026*<br>
  Across math and code workloads, the authors compare four general drafting methods with five designed for looped models. A trained parallel drafter wins their speed comparisons because early predictions alone cannot remove dependencies between successive drafts.<br>
  [Paper](https://arxiv.org/abs/2612.41996) · [Code](https://github.com/sunshy-1/LoopedSpec-Bench)

- **[ACE Music v1 Flash: Loop Is All You Need for SOTA Music Generation](https://arxiv.org/abs/2612.40640)**<br>
  Junmin Gong et al. · *arXiv 2026*<br>
  ACE Music reuses eight middle Transformer layers while predicting a song plan and semantic audio tokens. Training with variable loop counts lets the same checkpoint run the shared layers once, twice, or three times before a separate model renders the audio.<br>
  [Paper](https://arxiv.org/abs/2612.40640) · [Code](https://github.com/ACE-Music/ACE-Music-V1-Flash) · [Project](https://acemusic.ai/acemusic-v1-flash/)

- **[Good Readers Can Be Poor Writers: KV Cache Reuse in Looped Language Models](https://arxiv.org/abs/2612.41143)**<br>
  Mengqi Li, Xiao Li · *arXiv 2026*<br>
  Two cache reuse policies switched rank on 1,280 MMLU-Pro questions. The policy that led by 4.4 points when both read Ouro-1.4B's native cache fell 8.0 points behind when each built its own. Even discarded passes can affect later cache writes.<br>
  [Paper](https://arxiv.org/abs/2612.41143) · [Code](https://github.com/ElementQi/looped-kv)

- **[LoopSlice-CIM: Cross-Loop Incremental Compute-in-Memory for Looped LLMs](https://arxiv.org/abs/2612.38614)**<br>
  Junyi Chen · *arXiv 2026*<br>
  LoopSlice-CIM exploits small changes in activations between passes to reduce weight transfers in a simulated compute-in-memory accelerator. When the changes are large, it switches to an exact column-wise update instead of reusing approximate low-bit results.<br>
  [Paper](https://arxiv.org/abs/2612.38614)

- **[Improving Speech Recognition with Deep Cross-Layer Attention and Encoder Looping](https://arxiv.org/abs/2612.39586)**<br>
  Amit Kumar Singh Yadav, Kratika Bhagtani, Robert Xu · *arXiv 2026*<br>
  The authors give later speech encoder blocks access to earlier acoustic features and repeat the final blocks when predictions are uncertain. Their tests separate the effects of recovering acoustic detail and spending more depth on difficult speech.<br>
  [Paper](https://arxiv.org/abs/2612.39586) · [Code](https://github.com/aksy1999/speech-dca-loop)

- **[Enabling DRAM- and Energy-Efficient Pipelined Self-Speculative Decoding of Looped Transformers on an Edge GPU](https://arxiv.org/abs/2612.34918)**<br>
  Stef Cuyckens, Robin Geens, Chao Fang, Marian Verhelst · *arXiv 2026*<br>
  Sharing weights across loops still leaves a separate KV cache for each pass. The authors fine-tune four models to use one cache, then measure how selective cache reads and energy-aware drafting affect memory demand and energy per accepted token on a Jetson AGX Thor.<br>
  [Paper](https://arxiv.org/abs/2612.34918)

- **[Pipelining the Loop Lattice: Exact Block-Speculative Decoding for Looped Language Models](https://arxiv.org/abs/2612.33353)**<br>
  Runguo Li, Zixiang Ni · *arXiv 2026*<br>
  LoopLattice overlaps drafting with verification across loop depths. Intermediate stages can correct tentative tokens, but only the final stage commits them in order. In exact arithmetic this preserves the output of greedy decoding.<br>
  [Paper](https://arxiv.org/abs/2612.33353)

- **[Loop.xpu: Efficient Looped Language Model Inference on Heterogeneous Mobile SoCs](https://arxiv.org/abs/2612.32117)**<br>
  Hailong Zou et al. · *arXiv 2026*<br>
  On a phone, verifying more draft tokens can make each decoding step slower. Loop.xpu adjusts the draft budget to measured NPU costs and recent verification results, shares memory across branches, and uses the GPU to rank cache blocks for sparse attention.<br>
  [Paper](https://arxiv.org/abs/2612.32117)

- **[LoopFlash: Multi-Token Self-Drafting and History Reuse for Looped Language Models](https://arxiv.org/abs/2612.26350)**<br>
  Wenshuai Yao et al. · *arXiv 2026*<br>
  LoopFlash is a self-speculative decoder for looped language models that applies trained low-rank adapters only at temporary noise positions, so the target model's own shallow loops predict several future tokens in parallel; when a suffix repeats, it instead copies that suffix's earlier continuation from the request history. The frozen target verifies both kinds of draft at full depth. On Ouro-1.4B with no history match the shallow drafter predicts on average 4.56 consecutive tokens beyond the first prediction, out of seven additional tokens, and across five models and five benchmarks LoopFlash reaches geometric-mean speedups of 5.56–13.24× over greedy autoregression and 2.03–2.51× over the dual-proposal LoopSpec.<br>
  [Paper](https://arxiv.org/abs/2612.26350)

- **[SinkLoop: Aligned Shallow-Prefill KV Reuse for Long-Context Recurrent-Depth Language Models](https://arxiv.org/abs/2612.26528)**<br>
  Zuowei Zhang et al. · *arXiv 2026*<br>
  Prefilling a long context with only a shallow loop and substituting cheap approximations for the deeper loops fails for a specific reason: aligned shallow keys displace the attention sink, draining the first position's attention mass 21× and spilling it onto neighbouring positions. SinkLoop pins the first four positions at full depth, maps the remaining background KV to deeper loops with a per-head pre-RoPE scale-and-shift applied inside a three-block Triton kernel and never materialised, and lazily deepens only the 10% of tokens the question attends to. On Ouro-1.4B/2.6B/2.6B-Thinking and Huginn-3.5B it removes 63–68% of prefix KV and prefill FLOPs, matches full-depth LongBench multi-hop F1 within paired 95% confidence intervals, beats shallow copying by up to 22.5 points on 8K variable tracking, and serves 4× more concurrent 8K requests than full-depth inference on one 40 GB GPU; the authors also locate a copy-compatibility boundary at a relative key drift of 0.24–0.27 shared by all four models.<br>
  [Paper](https://arxiv.org/abs/2612.26528)

- **[Where Does More Computation Help? Investigating Spatial Heterogeneity in Geospatial Forecasting with Looped Transformers](https://arxiv.org/abs/2612.23966)**<br>
  Kaiqi Chen, Min Deng · *arXiv 2026*<br>
  Asks whether different locations need different amounts of computation, using two looped Transformer forecasters (Mid-Loop and Tail-Loop) that repeat the middle or final spatial blocks across eight geospatial datasets. Gains saturate fast: 25 of 32 configurations reach near-optimal accuracy at depth two. Saturation is spatially heterogeneous and moves with forecast horizon — in New York taxi data the share of locations saturated at depth four rises from 2.3% at 30 minutes to 55.5% at three hours, then falls to 3.8% at six hours. Fixed per-location depths improve MAE by at most 0.324%, while spatially adaptive allocation would cut recurrent node updates in 15 of 32 configurations, nearly 50% in New York taxi at a 0.2% error tolerance.<br>
  [Paper](https://arxiv.org/abs/2612.23966)

- **[LoopDelta: Internal Bit Allocation for Cross-Loop Residual KV Codecs](https://arxiv.org/abs/2612.21564)**<br>
  Yihan Xia et al. · *arXiv 2026*<br>
  Looped models cache a separate key and value set for every loop, and LoopDelta compresses that cache by storing a shared anchor plus per-loop residuals. Because lowering anchor precision frees bits for the residuals, it perturbs each loop to measure how sensitive the output distribution is to cache error, then weights each candidate's reconstruction error by that sensitivity instead of rerunning the model per candidate. Across two Ouro models and five budgets it picks the same allocation as exhaustive evaluation in all ten cases and minimises held-out KL in seven; on Ouro-1.4B moving one bit from the anchor to the first loop cuts KL by a third, though equal-storage KL gains do not consistently improve reasoning accuracy.<br>
  [Paper](https://arxiv.org/abs/2612.21564)

- **[Nanbeige4.3-3B: Effective On-Policy Distillation for Strong Compact Agents](https://arxiv.org/abs/2612.22025)**<br>
  Nanbeige Lab et al. · *arXiv 2026*<br>
  Nanbeige4.3-3B is a compact agentic model built on a looped Transformer with 3B non-embedding parameters, trained by on-policy distillation from a 33B teacher placed between supervised fine-tuning and RL. The objective mixes dense token-level supervision on the student's own turns with a response-level reward weight that concentrates distillation where the student has the most to learn, and the data pipeline upsamples critical decisions, hard turns and student errors while dropping turns with unreliable teacher supervision. Across 41 benchmarks in coding, tool use, office work, deep search and reasoning it beats all baselines at or below 4B and leads larger 9B and 15B models overall, including in all nine benchmark-harness combinations.<br>
  [Paper](https://arxiv.org/abs/2612.22025)

- **[LoopChem: Addressing Representation Alignment and Derivation-State Decay across Loops in Molecular String Generation](https://arxiv.org/abs/2612.14519)**<br>
  Farshad Noravesh et al. · *arXiv 2026*<br>
  LoopChem applies a shared Transformer block several times before predicting the next token in a molecular string. A training loss keeps loop representations aligned with the initial token states, and the model can stop looping when its representations stabilize. On QM9, up to 99.2% of the generated strings are valid.<br>
  [Paper](https://arxiv.org/abs/2612.14519)

- **[LoopDAS: Delta-Guided Activation Sparsity for Efficient Inference in Looped Language Models](https://arxiv.org/abs/2612.15005)**<br>
  Zhaoxu Ding et al. · *arXiv 2026*<br>
  LoopDAS reuses the result of a shared projection and updates selected input channels according to how much they have changed since the previous loop. On Huginn at 60% activation sparsity, eight-task mean accuracy is 62.77% versus 62.80% for dense execution. The authors report 1.23–1.46× faster decoding on an A100 using custom kernels.<br>
  [Paper](https://arxiv.org/abs/2612.15005)

- **[MixLoop: Mixed-Depth Serving of Looped Language Models via Model-System Co-Design](https://arxiv.org/abs/2612.15467)**<br>
  Yongjun He et al. · *arXiv 2026*<br>
  MixLoop serves requests that ask the same looped model to run at different depths. It trains a low-rank adapter for each target depth, schedules work one loop at a time, and manages the KV cache according to depth. On a mix of compute budgets the authors report up to 2.36× the throughput of their serving baselines, with lower latency.<br>
  [Paper](https://arxiv.org/abs/2612.15467)

- **[RiboLoop: A parameter-efficient and interpretable RNA foundation Model](https://arxiv.org/abs/2612.12434)**<br>
  Jiahao Zhang et al. · *arXiv 2026*<br>
  RiboLoop repeatedly applies the same Transformer layers to encode RNA. Probing each pass reveals that features used for function prediction reach nearly their final performance early, while secondary-structure predictions improve more gradually. The comparison shows which tasks still benefit from additional depth within the same model.<br>
  [Paper](https://arxiv.org/abs/2612.12434) · [Code](https://github.com/mbzuai-pai/RiboLoop) · [Project](https://pa-interp.github.io/riboloop/)

- **[LoopSeer: Budgeted Forest Verification for Looped Mixture-of-Experts Language Models](https://arxiv.org/abs/2612.10513)**<br>
  Muhan Xiao et al. · *arXiv 2026*<br>
  Looped MoE decoding is bound by expert memory bandwidth, because every pass loads the experts activated across all candidate tokens. LoopSeer is a lossless, training-free speculative decoder that fixes three things at once: drafter features are aligned to the matching prelude, core and coda stages across loop counts; the draft forest is capped at a hardware-matched budget and its slots are allocated globally across requests by survival score, because wide trees stop paying once expert loading outweighs the extra accepted tokens; and all passes are verified synchronously with causal short-convolution windows along each token's root-to-node path, which prevents sibling corruption in flat buffers. On two Inkling 2 Mini checkpoints across four reasoning and coding benchmarks it gives up to 2.37x single-request speedup with an external drafter, over 2x with no external weights, and 1.47-2.22x batched up to 1,837 tok/s.<br>
  [Paper](https://arxiv.org/abs/2612.10513)

- **[LoopMax: Aggressive Speculative Decoding for Looped Transformers](https://arxiv.org/abs/2612.11533)**<br>
  Haiquan Lu, Zigeng Chen, Xinchao Wang · *arXiv 2026*<br>
  Speculative decoding for looped transformers runs a separate fast draft model, and the mismatch between its predictions and the full-depth target shortens the accepted prefix. LoopMax drafts from the target itself: it reuses the pretrained weights and the final loop's prefix KV cache to propose several tokens in parallel at shallow depth, then verifies across recurrent depths, so the drafter can submit several blocks for one full-depth verification pass instead of one block at a time. Across three looped transformers and seven benchmarks it averages 9.9x over autoregressive decoding, 1.9x the speedup of DFlash and 2.8x that of LoopSpec, with a mean acceptance length above 16 tokens, 2.8x and 3.5x theirs. The gap LoopMax closes is the one between a shallow drafter and the full-depth target.<br>
  [Paper](https://arxiv.org/abs/2612.11533)

- **[RecScale: Stack Less, Loop More for Parameter-Efficient Scaling in Sequential Recommendation](https://arxiv.org/abs/2612.12107)**<br>
  Yuqing Liu et al. · *arXiv 2026*<br>
  RecScale builds a 16-layer sequential recommender by running two encoder blocks eight times and studies how much quality depth-specific low-rank updates can recover. Across four Amazon datasets, the specialized attention-based HSTU model cuts encoder parameters by at least 57.7% with a 0.94% average relative loss in NDCG@10. The study also tests the same idea on Mamba-2.<br>
  [Paper](https://arxiv.org/abs/2612.12107) · [Code](https://github.com/KevinC2015/RecScale)

- **[GALA: Global Amortized Latent Attention for KV Cache Compression](https://arxiv.org/abs/2612.10105)**<br>
  Guang Yang, Fengchen Liu · *arXiv 2026*<br>
  GALA encodes a common KV base on the first full-attention pass and stores a compact residual for each visit. On a 26.4B looped MoE, the FP8 cache payload for full attention falls eightfold to 2.25 KiB per token. After distillation and post-training, mean accuracy across six benchmarks is 0.71 percentage points below the uncompressed model.<br>
  [Paper](https://arxiv.org/abs/2612.10105)

- **[LoopTransX: Lossless Acceleration of Looped Transformer Decoding on Mobile NPUs](https://arxiv.org/abs/2612.08874)**<br>
  Taehwan Park et al. · *arXiv 2026*<br>
  On a phone NPU the sequential rounds of a looped model, not the weights, are the bottleneck, and the existing self-speculative tricks lose their parallelism: draft tokens depend on each other, and executing different loop depths in one NPU call multiplies KV reads. LoopTransX reuses earlier tokens and intermediate-loop predictions to draft several tokens without successive model calls, and defers the remaining loops of confident tokens so they are computed later at the same depth, which keeps the memory access pattern regular. Across three models, four benchmarks and two commercial phones it gives 3.30-5.72x over vanilla autoregressive decoding and 2.22-3.88x over the strongest self-speculative baselines, with token-identical output.<br>
  [Paper](https://arxiv.org/abs/2612.08874)

- **[CED-Loop: Depth Looping for Memory-Bound Decoder Inference](https://arxiv.org/abs/2612.07005)**<br>
  Xinyu Nan et al. · *arXiv 2026*<br>
  Prefill-decode disaggregation leaves a bandwidth-bound prefill tail where full weights are read for very few tokens, and the causal encoder-decoder architecture makes that tail relatively worse because it halves prefill work. CED-Loop attacks the memory movement instead of the schedule: independent decoder layers are consolidated into fewer physical blocks executed in place r times, so distinct decoder parameters drop roughly r-fold while logical depth and per-token FLOPs stay unchanged, and one global KV projection computed at the encoder-decoder boundary collapses the cache into a single global cache plus bounded local windows, which makes KV memory invariant to r. Per-step normalisation, residual scalers and a shared loop embedding keep the iterations from collapsing into uniform repetition. Training behaviour and evaluation match the dense baseline.<br>
  [Paper](https://arxiv.org/abs/2612.07005)

- **[Loop2Vec: Depth-Recurrent LLMs as Reasoning Retrievers](https://arxiv.org/abs/2612.07682)**<br>
  Jakob Sturm et al. · *arXiv 2026*<br>
  Reasoning-intensive retrieval is usually bought with thinking tokens, which lay the reasoning out along the sequence. This asks whether loop passes can carry that computation instead: four looped LLMs are converted into embedders by contrastive training, optionally with reasoning traces distilled into the loop passes. All four land in the range of conventional LLM-based retrievers, and on the three that were pretrained to recur the loop survives conversion and accounts for a large share of the score; trace distillation adds a gain on two of them. Within one model, loop passes and thinking tokens score the same and combining them adds nothing, but loop passes do not benefit from reasoning-expanded queries the way thinking tokens do. On BRIGHT, Ouro-1.4B converted this way matches LaSER at 4B and 8B parameters with 3.70-5.34x less GPU memory, at 8-33% lower throughput.<br>
  [Paper](https://arxiv.org/abs/2612.07682)

- **[LoopD: Diffusion Drafting for Looped Language Models](https://arxiv.org/abs/2612.03418)**<br>
  Wanqi Yang et al. · *arXiv 2026*<br>
  LoopD turns a single shallow loop of the target model, adapted with low-rank parameters, into a diffusion drafter that proposes a block of future tokens in parallel. A token-tree scheduler drafts each block in the same forward step that advances earlier tokens at deeper depths and keeps early-exit predictions as fallback branches, so drafting adds no sequential step and a rejected draft does not stall the pipeline. On Ouro-1.4B under greedy decoding it reaches 5.76x speedup over autoregressive decoding with bitwise-identical outputs, beats LoopSpec and LoopAhead on all five benchmarks, and cuts sequential recurrence steps per token by up to 8.7x.<br>
  [Paper](https://arxiv.org/abs/2612.03418)

- **[Speculative Loop: An Empirical Analysis of Draft Depth for Loop Transformers](https://arxiv.org/abs/2612.00989)**<br>
  Peihao Yang et al. · *arXiv 2026*<br>
  A measurement paper rather than a new decoder: it asks how draft depth interacts with draft window and workload in native self-speculation, where fewer loop iterations propose and full-depth verification preserves the target distribution. More draft iterations keep longer prefixes but cost throughput, and on HumanEval and MT-Bench a trained EAGLE-1 drafter is faster than native drafting at depth 8, even though native drafting keeps longer prefixes for free. Across three checkpoints and four benchmarks, mean vLLM speedups are 1.85x on Huginn, 1.93x on Parcae and 1.83x on Ouro at target depths from 4 to 32, plus a sufficient condition for reusing draft states.<br>
  [Paper](https://arxiv.org/abs/2612.00989)

- **[Intelligence per Iteration: Auditing the Cost of Looped Models on Edge Devices](https://arxiv.org/abs/2611.39471)**<br>
  Steven Kolawole et al. · *arXiv 2026*<br>
  Seven looped models on 47 devices, from microcontroller NPUs to datacenter GPUs, show why the three usual measures fail: parameter count ignores how many iterations run, FLOPs ignore the device (off by up to 97x), and a compiled model that runs is quietly assumed correct — 94 of 280 builds execute without error and compute wrong answers. Intelligence per joule rests on the energy, count and correctness of iterations, and a few iterations on the device reveal all three: one iteration's energy predicts the cost of every run, its duration predicts accuracy within a latency budget, and comparing the hidden state with the host after two iterations catches every broken build.<br>
  [Paper](https://arxiv.org/abs/2611.39471)

- **[Breaking the KV Cache Bottleneck in Looped Transformers with Shared Token Latents](https://arxiv.org/abs/2611.39694)**<br>
  Dehong Zheng et al. · *arXiv 2026*<br>
  Looped attention makes the KV cache grow linearly with recursion depth even though every recursion reads the same sequence. Learning memory-sharing policies under simulated storage pressure shows early KV is broadly reusable while intermediate representations stay useful, so the cache is split into a shared base latent per token plus compact stage latents, and base sharing is extended across physical layers. Token-Anchored Latent Attention decodes base and stage into keys and values and adds them before attention; at equal tokens it reports about 12x KV compression, 28.4% fewer training FLOPs and lower loss than a vanilla looped Transformer.<br>
  [Paper](https://arxiv.org/abs/2611.39694)

- **[Towards One-Loop Inference for Looped Language Models](https://arxiv.org/abs/2611.37142)**<br>
  Yifei Zhao et al. · *arXiv 2026*<br>
  Asks whether many loops can be replaced by a predictor: a lightweight module maps the first native loop's output directly to the final state for readout, or to the penultimate state so one real loop can finish the job. On Looped GPT-BERT keeping only the first and final loops lowers WikiText-2 loss and gives roughly 5x GPU forward speedup over twelve loops; across four architectures, at most two native loops stay within three points of the three-loop baseline in all 12 settings, and a predicted state plus one real loop raises a synthetic chain-of-thought task from 77 to 115 correct out of 128.<br>
  [Paper](https://arxiv.org/abs/2611.37142)

- **[FlyingStart: Learned Cross-Token Warm Starts for Fixed-Point Decoding in Recurrent-Depth Language Models](https://arxiv.org/abs/2611.34492)**<br>
  Runguo Li, Dezhen Lu, Zixiang Ni · *arXiv 2026*<br>
  Treats where the iteration starts as a lever independent of when it stops. A token's fixed point is predictable from the state at which the previous token stopped, after a learned change of coordinates, so a linear warm start fitted in closed form on the frozen model, at under 5% of one loop, removes loops. Because the exit criterion certifies the same distance to the fixed point from any start, accuracy is unchanged: on Huginn-0125 it matches the strongest training-free baseline with 14-19% fewer decoding layers, adds 16-18% batched throughput in two serving engines and a further 10-14% on top of self-speculative decoding, and a contraction analysis predicts the savings on all four models studied.<br>
  [Paper](https://arxiv.org/abs/2611.34492)

- **[PackLoop: Row-Packed Self-Speculative Decoding for Looped Language Models under Concurrency](https://arxiv.org/abs/2611.30205)**<br>
  Runguo Li, Dezhen Lu · *arXiv 2026*<br>
  Under concurrency the unit of cost in looped decoding is the row, one request advancing on one loop, which reads that loop's key-value cache once, while extra positions inside a row are nearly free. PackLoop speculates only inside rows that are read anyway: deep loops accumulate positions, context-copy proposals join the row the first loop already reads, and a closed-form admission rule borrowed from inventory theory sets how long to accumulate. Its output is token-for-token identical to autoregressive decoding even under sampling and early exit, and across 164 load points on three GPUs and four Ouro models it beats the best per-point baseline at 161 of them, median 1.25x and up to 1.76x.<br>
  [Paper](https://arxiv.org/abs/2611.30205)

- **[A Pipeline-Parallel System for Depth-Recurrent Models](https://arxiv.org/abs/2611.30581)**<br>
  Yunjia Xi, Jiarui Qin, Di Yin, Xing Sun · *arXiv 2026*<br>
  Interleaved 1F1B assumes an acyclic stage graph, so it has no slot for the extra visits a depth-recurrent model makes and no back edge from later stages to the first. Loop-PP rebuilds the timetable and the communication for this cyclic layout: it schedules the iterations of a stage separately, specialises a 1F1B skeleton into a globally consistent order over those visits, and emits a per-rank instruction stream that separates posting from waiting so communication overlaps local compute. It is bit-identical to a single-stage reference, and on 8B-60B MoE models it lowers peak memory by up to 32.8% and raises best throughput by 12.7% at fixed compute.<br>
  [Paper](https://arxiv.org/abs/2611.30581)

- **[LoopCache: Accelerating Long-Context Self-Speculative Decoding for Looped Transformers](https://arxiv.org/abs/2611.24301)**<br>
  Zizhuo Fu, Haochen Huang, Shengxuan Qiu et al. · *arXiv 2026*<br>
  Targets two weaknesses of wave-style self-speculative decoding for looped Transformers: drafts fixed at a few loops go stale, and batching tokens from different loops multiplies KV traffic in long contexts. LoopCache refreshes drafts at intermediate loops using the correlation between prediction switches and output confidence, and rotates through loop-specific KV caches so each step touches one loop cache while still verifying losslessly at the nearest matching cycle, averaging 10.25x and 14.56x speedups over WaveFront Decoding and LoopSpec.<br>
  [Paper](https://arxiv.org/abs/2611.24301)

- **[LoopFill: Pipelined Multi-Token Speculative Decoding for Looped Transformers](https://arxiv.org/abs/2611.19649)**<br>
  Siqi Zhu, Suozhi Huang, Yi Zhao, Jiaxuan You · *arXiv 2026*<br>
  Merges the two drafters that pipelined self-speculative decoding usually keeps apart: a suffix lookup can extend a shallow-loop prediction inside the same draft tree, so several future tokens enter the loop pipeline together instead of waiting for one token to reach drafting depth. Verification still runs at full depth, and across seven benchmarks LoopFill averages 5.85x over greedy decoding on Ouro-2.6B and 5.13x on Huginn-3.5B, 40% and 25% above LoopAhead.<br>
  [Paper](https://arxiv.org/abs/2611.19649)

- **[Looping Deeper Without Growing the KV Cache: Recurrent Depth for Causal Encoder-Decoders](https://arxiv.org/abs/2611.13378)**<br>
  Jiaqi Leng, Minshen Zhang, Zhaofeng Sun et al. · *arXiv 2026*<br>
  Puts the recurrence in the encoder of a causal encoder-decoder so that global KV representations are refined across rounds instead of re-read from static decoder projections, and trains the loop under stochastic recurrence depth so every round can reuse the last round KV cache. The model matches an unlooped one in memory while recovering 86-93% of a looped Transformer gain with one sixth of its global KV; looping 552B DeepSeek-V4.1-Flash eight rounds on one 4xGB200 node fits 38 requests of 128K tokens and serves 3.6x higher throughput on 8K-token prompts.<br>
  [Paper](https://arxiv.org/abs/2611.13378)

- **[LoopFold: Parallelizing Recurrent Depth in Looped Transformers](https://arxiv.org/abs/2610.35556)**<br>
  Feichen Song et al. · *arXiv 2026*<br>
  LoopFold folds computation at multiple recurrent depths into parallel batches for the same token prefix: a lightweight predictor estimates inputs for later loops so they can start before earlier loops finish, and a corrector refines their outputs with newly available earlier-loop results, with all components trained only by the final next-token loss. At 1.4B parameters, deeper configurations raise average zero-shot accuracy across eight tasks from 53.41% to 56.38%, and a nine-loop model runs in five sequential stages with 46% lower decoding latency.<br>
  [Paper](https://arxiv.org/abs/2610.35556)

- **[LoopGR: Parameter-Efficient Scaling for Generative Recommendation via Recurrent Depth](https://arxiv.org/abs/2610.34157)**<br>
  Huizhe Zhang et al. · *arXiv 2026*<br>
  LoopGR scales generative recommendation along recurrent depth: a shared generative decoder alternates with a lightweight context updater, and recurrent trajectory self-distillation distills a low-budget student from a high-budget teacher by matching both predictive distributions and evolution directions. It consistently beats strong generative-recommendation baselines and, versus a representative encoder-decoder baseline, achieves better performance with up to 52% fewer parameters.<br>
  [Paper](https://arxiv.org/abs/2610.34157)

- **[ScaleRLT: Exact Log-Probabilities and Fast Deferred Rollouts for Reinforcement Learning on Looped Transformers](https://arxiv.org/abs/2610.34427)**<br>
  Dezhen Lu, Zixiang Ni, Runguo Li · *arXiv 2026*<br>
  ScaleRLT makes deferred rollouts for looped models exact for on-policy RL: a hybrid log-probability takes its value from a no-grad replay through the rollout schedule and its gradient from the dense learner, reproducing rollouts bit for bit across 167 FP32 and 28 bf16 cells and matching a float64 GRPO loss to 3.1e-4. On one GPU deferral raises rollout throughput by 1.47-1.56x, and in a two-node GRPO loop one-wave KV admission and CUDA graphs shorten an update by 2.71x; over 100 updates held-out GSM8K accuracy rises from 23% to 82% with the mixed-depth readout.<br>
  [Paper](https://arxiv.org/abs/2610.34427)

- **[BeNice! Closing Looping's Inference-Memory Gap via KV-Sharing](https://arxiv.org/abs/2610.31633)**<br>
  Hayden Prairie et al. · *arXiv 2026*<br>
  Looped models build a separate KV cache per recurrence, so inference memory grows with depth. A two-stage recipe uses stochastic-depth pretraining to induce contractive residual dynamics, then BeNice! broadcasts the final loop's cache into the first, matching unshared finetuning perplexity without per-loop caches.<br>
  [Paper](https://arxiv.org/abs/2610.31633)

- **[Exploring Recurrent-Depth Language Models for Multitask Clinical Text Processing](https://arxiv.org/abs/2610.27559)**<br>
  Xi Yang et al. · *arXiv 2026*<br>
  Jointly fine-tuning Ouro-1.4B-Thinking, Ouro-2.6B-Thinking, HRM-Text-1B and Qwen3 baselines on nine clinical datasets, the authors evaluate on four held-out sets (13 total): Ouro-1.4B-Thinking beats Qwen3-1.7B on 11 datasets, Ouro-2.6B-Thinking is competitive with Qwen3-8B on most tasks, and HRM-Text-1B is mixed, with the largest gains on inference and question answering.<br>
  [Paper](https://arxiv.org/abs/2610.27559)

- **[HistoLoop: Iterative Contextual Inference with a Looped Transformer for Histology-Based Spatial Gene Expression Prediction](https://arxiv.org/abs/2610.28339)**<br>
  Ziang Liu et al. · *arXiv 2026*<br>
  HistoLoop casts spatial gene-expression prediction as iterative contextual inference: a shared spatial Transformer aggregates spot states into multi-resolution context tokens, cross-attention retrieves spot-specific context, and a memory-mediated update carries state to the next resolution, giving the highest macro-average under HEST-Bench HVG50.<br>
  [Paper](https://arxiv.org/abs/2610.28339)

- **[LoopAhead: Speculating Ahead for Faster Decoding in Looped Language Models](https://arxiv.org/abs/2610.21594)**<br>
  Zixuan Liu et al. · *arXiv 2026*<br>
  LoopAhead adds a lightweight lookahead drafter that predicts several future tokens from early-loop states, lets deeper loops decide which speculative branches to continue or pause, and keeps the full-depth model as final arbiter, reaching up to 7.82x decoding speedup over autoregressive decoding.<br>
  [Paper](https://arxiv.org/abs/2610.21594)

- **[Retrofitting Recurrent Vision-Language Models from Pretrained Backbones](https://arxiv.org/abs/2610.22075)**<br>
  Madhav Iyengar, Andreas Geiger, Hilde Kühne · *arXiv 2026*<br>
  The authors prune layers from a pretrained VLM's language backbone, loop over a subset of survivors with a linear adapter that fuses preceding-layer tokens, and recover quality through language-only pretraining, projector alignment and visual instruction tuning, outperforming the unpruned baseline with 23.3% fewer language parameters.<br>
  [Paper](https://arxiv.org/abs/2610.22075) · [Project](https://madhavesdios.github.io/recurrent-vlms)

- **[LoopQuant: Accurate and Efficient Post-Training Quantization for Looped Transformers](https://arxiv.org/abs/2610.16368)**<br>
  Zhixiong Zhao et al. · *arXiv 2026*<br>
  LoopQuant canonicalizes activations across recurrent states, allocates per-loop activation precision under a fixed bit budget, and calibrates in task space so quantized inference follows the low-bit recurrent trajectory; on Ouro-2.6B its W4A4 setting outperforms all W4A8 baselines.<br>
  [Paper](https://arxiv.org/abs/2610.16368)

- **[RAMP: Recurrent Adaptive Mixed Precision for Efficient Prefill in Recurrent-Depth Language Models](https://arxiv.org/abs/2610.13041)**<br>
  Ke Wan, Chen Chen · *arXiv 2026*<br>
  Quantization error injected early in a recurrent trajectory is attenuated by later loops, so RAMP runs early refinement in low-precision weight-activation arithmetic and restores full precision for terminal loops, keeping prefill quality with up to 1.16x first-prefill speedup at 4K context.<br>
  [Paper](https://arxiv.org/abs/2610.13041)

- **[Scaling RNA Foundation Models through Iterative Refinement](https://arxiv.org/abs/2610.13106)**<br>
  Pengan Chen et al. · *arXiv 2026*<br>
  Eco-RNA is an 80M-parameter RNA foundation model whose shared, input-conditioned Transformer core is applied repeatedly, making inference depth a post-training knob; increasing refinement from one to four iterations improves RNAGym fitness prediction at fixed parameters.<br>
  [Paper](https://arxiv.org/abs/2610.13106)

- **[ResidualQuant: KV Cache Quantization for Looped Transformers with 2-Bit Residuals](https://arxiv.org/abs/2610.10381)**<br>
  Heejun Kim et al. · *arXiv 2026*<br>
  KV states in looped Transformers repeat across loops. ResidualQuant stores the final loop at higher precision and encodes earlier loops as INT2 residuals with least-squares scaling and rotations, plus loop-wise mixed precision, cutting KV storage 80.7% while keeping accuracy near BF16.<br>
  [Paper](https://arxiv.org/abs/2610.10381)

- **[Looped Diffusion Transformer](https://arxiv.org/abs/2609.40305)**<br>
  Yong Xien Chng et al. · *arXiv 2026*<br>
  Looped-DiT repeats shared Transformer blocks inside each denoising step and stabilizes the extra depth with deep supervision across loops plus self-modulating attention. A 260M looped model surpasses a 6.5x larger baseline while using 4.9x less inference compute.<br>
  [Paper](https://arxiv.org/abs/2609.40305)

- **[Depth through recurrence: Looped transformers for flow-matching TTS](https://arxiv.org/abs/2609.29768)**<br>
  Jiabao Ai et al. · *arXiv 2026*<br>
  A controlled study of weight reuse in flow-matching TTS: seven loop layouts all execute 18 block calls per evaluation, and applying each of nine blocks twice preserves intelligibility and speaker similarity while using 47.1% fewer parameters than the unshared baseline.<br>
  [Paper](https://arxiv.org/abs/2609.29768)

- **[FlashLoop: Fast and Memory-Efficient Looped Transformers via Lazy Updates](https://arxiv.org/abs/2609.29812)**<br>
  Wanqi Yang, Shiwei Liu · *arXiv 2026*<br>
  Most loop-time work is redundant: state changes concentrate on few tokens, attention-output differences on a sparse stable set of key columns, and inter-loop KV residuals quantize well. FlashLoop exploits these with lazy updates to cut loop FLOPs and KV memory while preserving accuracy.<br>
  [Paper](https://arxiv.org/abs/2609.29812) · [Code](https://github.com/Superone77/FlashLoop) · [Project](https://superone77.github.io/FlashLoop/)

- **[Attention Routing Stabilizes Early: Working-Set Inference for Recurrent Language Models](https://arxiv.org/abs/2609.27373)**<br>
  Ke Wan, Chen Chen · *arXiv 2026*<br>
  Attention routing in looped LMs stabilizes well before hidden states do. WISE discovers a block-structured working set with full attention in early loops, then reuses that support while keeping attention weights and recurrent refinement dynamic, reaching 1.76x late-step attention speedup at 4K context.<br>
  [Paper](https://arxiv.org/abs/2609.27373)

- **[WaveFront Decoding: Parallelized Self-Speculative Decoding for Looped Language Models](https://arxiv.org/abs/2609.23033)**<br>
  Hyeongju Ha, Jae-Joon Kim · *arXiv 2026*<br>
  Wavefront Decoding packs token states from mixed recurrence depths into a single recurrent-block call, arranging them as a diagonal wavefront so shallow-depth drafting and full-depth verification run concurrently and the draft-then-verify phases of self-speculation disappear.<br>
  [Paper](https://arxiv.org/abs/2609.23033)

- **[LoopSpec: Pipelined Self-Speculative Decoding for Looped Transformers](https://arxiv.org/abs/2609.17184)**<br>
  SangLyul Cho et al. · *arXiv 2026*<br>
  LoopSpec drafts tokens from early recurrent states and verifies them at full depth, pipelining future-token drafting with current-token verification and adding a selective second proposal from deeper loops, giving lossless self-speculative decoding without any auxiliary draft model.<br>
  [Paper](https://arxiv.org/abs/2609.17184)

- **[Recirculation](https://arxiv.org/abs/2608.17981)**<br>
  Michael C. Mozer et al. · *arXiv 2026*<br>
  Adds a distinct inference-time recurrence to frozen foundation models during prefill, targeting belief-state tracking without generation-time latency.<br>
  [Paper](https://arxiv.org/abs/2608.17981)

- **[Looped Language Models Improve Compositional Tool Calling](https://arxiv.org/abs/2608.18171)**<br>
  Andrei Cristian Popescu et al. · *arXiv 2026*<br>
  Evaluates recurrent depth on tool-use tasks and finds its clearest gains when calls have compositional or dependency structure.<br>
  [Paper](https://arxiv.org/abs/2608.18171)

- **[Nanbeige4.2-3B on Apple Silicon: Fixing Deployment Bugs and Decreasing Looped Transformer Memory Overhead](https://arxiv.org/abs/2608.13987)**<br>
  John T. Halloran · *arXiv 2026*<br>
  Audits practical deployment failures of a looped agentic model on Apple Silicon and uses chunked prefill to reduce the peak attention-memory penalty from its second stack pass.<br>
  [Paper](https://arxiv.org/abs/2608.13987) · [Code](https://github.com/johnhalloran321/Nanbeige4.2-3B-mps-fix)

- **[MergeOver: Post-Training Token Merging for Recursive Vision Transformers](https://arxiv.org/abs/2608.13141)**<br>
  Junseo Kim et al. · *arXiv 2026*<br>
  Adds retraining-free token merging to a recursively weight-shared vision Transformer while tracking spatial unmerging constraints across repeated stages.<br>
  [Paper](https://arxiv.org/abs/2608.13141)

- **[Depth-Adaptive Inference of Looped Language Models via Continuous Depth Batching](https://arxiv.org/abs/2608.09444)**<br>
  Kristian Schwethelm et al. · *arXiv 2026*<br>
  Turns variable recurrent depth into a serving primitive by continuously batching examples that enter and leave at different loop counts.<br>
  [Paper](https://arxiv.org/abs/2608.09444)

- **[bioMoR: Biology-Guided Mixture-of-Recursions for Effective Genomic Learning](https://arxiv.org/abs/2608.06727)**<br>
  Koushik Howlader et al. · *arXiv 2026*<br>
  Injects biological graphs into token embeddings, attention bias, and the recursion router, allocating deeper computation to genes and pathways according to structured knowledge.<br>
  [Paper](https://arxiv.org/abs/2608.06727)

- **[Nanbeige4.2-3B: Unlocking Agentic Capabilities in a Compact Model](https://arxiv.org/abs/2607.22083)**<br>
  Nanbeige Lab et al. · *arXiv 2026*<br>
  Pretrains a compact 3B agentic model on a looped Transformer that reuses its layer stack, pairing recurrent depth with a large-scale agentic post-training pipeline.<br>
  [Paper](https://arxiv.org/abs/2607.22083)

- **[Looped Latent Attention: Cross-Loop KV Compression for Looped Transformers](https://arxiv.org/abs/2607.15456)**<br>
  James O'Neill, Fergal Reid · *arXiv 2026*<br>
  Compresses the trajectory of keys and values across loop iterations into a compact latent representation for higher serving capacity.<br>
  [Paper](https://arxiv.org/abs/2607.15456)

- **[LoopCoder: Scaling Code Intelligence via Looped Language Models](https://aclanthology.org/2026.findings-acl.796/)**<br>
  Jian Yang et al. · *Findings of ACL 2026*<br>
  Scales looped pretraining and post-training to a 40B-total/8B-active coding model, using dense-to-loop initialization for stability.<br>
  [Paper](https://aclanthology.org/2026.findings-acl.796/) · [Code](https://github.com/CSJianYang/LoopCoder)

- **[Soft Mixture-of-Recursions: Going Deeper with Recursive Vision Transformers](https://arxiv.org/abs/2607.00774)**<br>
  Sang In Lee, Jihun Park · *arXiv 2026*<br>
  Learns token-wise mixtures over every recursion output so recursive vision Transformers can exploit intermediate states instead of reading only the final visit.<br>
  [Paper](https://arxiv.org/abs/2607.00774)

- **[LoopCoder-v2: Only Loop Once for Efficient Test-Time Computation Scaling](https://arxiv.org/abs/2606.18023)**<br>
  Jian Yang et al. · *arXiv 2026*<br>
  Compares parallel-loop counts at 7B scale and finds a non-monotonic trade-off: one repeated pass captures most gains before positional mismatch dominates.<br>
  [Paper](https://arxiv.org/abs/2606.18023) · [Code](https://github.com/CSJianYang/LoopCoder)

- **[Rethinking Depth: A study of the Recursive-Transformer for Speech Recognition](https://arxiv.org/abs/2606.09357)**<br>
  Thomas Rolland et al. · *arXiv 2026*<br>
  Systematically studies where and how much recursion to use in speech encoders, finding competitive recognition with substantially fewer unique parameters in limited-loop regimes.<br>
  [Paper](https://arxiv.org/abs/2606.09357)

- **[Test-Time Compute Scaling for ASR with Depth-Conditioned Looped Transformers](https://arxiv.org/abs/2606.04678)**<br>
  Yacouba Kaloga et al. · *arXiv 2026*<br>
  Turns recurrent encoder depth into an inference budget for speech recognition using sparse CTC checkpoints, depth conditioning, and delayed posterior feedback.<br>
  [Paper](https://arxiv.org/abs/2606.04678)

- **[Déjà View: Looping Transformers for Multi-View 3D Reconstruction](https://arxiv.org/abs/2605.30215)**<br>
  Alessandro Burzio et al. · *arXiv 2026*<br>
  Makes progressive multi-view reconstruction explicit by recurrently applying one Transformer block, exposing refinement count as an inference-time compute knob.<br>
  [Paper](https://arxiv.org/abs/2605.30215)

- **[Training-Free Looped Transformers](https://arxiv.org/abs/2605.23872)**<br>
  Lizhang Chen et al. · *arXiv 2026*<br>
  Loops frozen mid-stack layers at inference as damped numerical refinement steps, showing that useful recurrence can sometimes be added without training.<br>
  [Paper](https://arxiv.org/abs/2605.23872)

- **[LT2: Linear-Time Looped Transformers](https://arxiv.org/abs/2605.20670)**<br>
  Chunyuan Deng et al. · *arXiv 2026*<br>
  Combines recurrent depth with linear-time sequence mixing to prevent long-context attention cost from multiplying across loops.<br>
  [Paper](https://arxiv.org/abs/2605.20670)

- **[Memory-Efficient Looped Transformer: Decoupling Compute from Memory in Looped Language Models](https://arxiv.org/abs/2605.07721)**<br>
  Victor Conchello Vendrell et al. · *arXiv 2026*<br>
  Redesigns recurrent inference so adding loop computation does not force proportional growth in stored intermediate state.<br>
  [Paper](https://arxiv.org/abs/2605.07721)

- **[LoopQ: Quantization for Recursive Transformers](https://arxiv.org/abs/2605.16343)**<br>
  Rui Fang et al. · *arXiv 2026*<br>
  Identifies loop-specific post-training quantization failures and combines scaling, state alignment, and trajectory-aware optimization to limit recursively accumulated error.<br>
  [Paper](https://arxiv.org/abs/2605.16343)

- **[ELT: Elastic Looped Transformers for Visual Generation](https://arxiv.org/abs/2604.09168)**<br>
  Sahil Goyal et al. · *arXiv 2026*<br>
  Trains recurrent image and video generators with intra-loop self-distillation so one checkpoint supports elastic compute-quality trade-offs at inference.<br>
  [Paper](https://arxiv.org/abs/2604.09168)

- **[LA-Sign: Looped Transformers with Geometry-aware Alignment for Skeleton-based Sign Language Recognition](https://arxiv.org/abs/2603.29057)**<br>
  Muxin Pu et al. · *arXiv 2026*<br>
  Uses encoder-decoder recurrence to refine skeletal motion representations and adds geometry-aware cross-modal alignment for isolated sign-language recognition.<br>
  [Paper](https://arxiv.org/abs/2603.29057)

- **[Looping Back to Move Forward: Recursive Transformers for Efficient and Flexible Large Multimodal Models](https://arxiv.org/abs/2602.09080)**<br>
  Ruihan Xu et al. · *arXiv 2026*<br>
  Builds a multimodal recursive Transformer with modality-aware state alignment and supervision that encourages quality to improve with each loop.<br>
  [Paper](https://arxiv.org/abs/2602.09080)

- **[Recurrent-Depth VLA: Implicit Test-Time Compute Scaling of Vision-Language-Action Models via Latent Iterative Reasoning](https://arxiv.org/abs/2602.07845)**<br>
  Yalcin Tur et al. · *arXiv 2026*<br>
  Applies recurrent-depth latent refinement to embodied vision-language-action policies so inference compute can scale without longer action traces.<br>
  [Paper](https://arxiv.org/abs/2602.07845) · [Code](https://github.com/rd-vla/rd-vla) · [Project](https://rd-vla.github.io/)

- **[LoopViT: Scaling Visual ARC with Looped Transformers](https://arxiv.org/abs/2602.02156)**<br>
  Wen-Jie Shu et al. · *arXiv 2026*<br>
  Builds an 18M-parameter recurrent vision Transformer for ARC-AGI and uses predictive entropy as a parameter-free stopping signal for adaptive visual reasoning depth.<br>
  [Paper](https://arxiv.org/abs/2602.02156) · [Code](https://github.com/WenjieShu/LoopViT)

</details>

<details>
<summary><strong>2025</strong> · 1 paper</summary>

- **[Parallel Loop Transformer for Efficient Test-Time Computation Scaling](https://arxiv.org/abs/2510.24824)**<br>
  Bohong Wu et al. · *arXiv 2025*<br>
  Overlaps loop steps across tokens and combines first-loop KV sharing with gated sliding-window attention to reduce sequential latency and cache overhead.<br>
  [Paper](https://arxiv.org/abs/2510.24824)

</details>

[↑ Back to catalog](#complete-catalog)

<a id="looped-vision,-diffusion--multimodal"></a>

### Looped Vision, Diffusion & Multimodal

<details>
<summary><strong>2026</strong> · 42 papers</summary>

- **[GameLoop: Recurrent Decision Model for Real-Time Visual Game Control](https://arxiv.org/abs/2612.44595)**<br>
  Jiacheng Sui et al. · *arXiv 2026*<br>
  GameLoop predicts a sequence of game controls in parallel. After the first pass it fixes high-confidence actions individually and feeds them back to the shared Transformer so the second pass can refine the choices that remain uncertain.<br>
  [Paper](https://arxiv.org/abs/2612.44595)

- **[EmoLoop: A Looped Vision-Language Model for Emotion Recognition and Understanding](https://arxiv.org/abs/2612.40991)**<br>
  Zijia Song et al. · *arXiv 2026*<br>
  EmoLoop repeats selected layers in both the image encoder and the language decoder. Gates regulate each update, and a confidence head lets individual tokens exit once the model has enough evidence to interpret an expression in context.<br>
  [Paper](https://arxiv.org/abs/2612.40991)

- **[ChromaMirrorHub and CycleARC: Geometric, Chromatic, and Forward-Inverse Inductive Biases for Pure-Scratch Visual Abstract Reasoning](https://arxiv.org/abs/2612.39531)**<br>
  Harish Santhanalakshmi Ganesan · *arXiv 2026*<br>
  A four-block Transformer core runs three times over grid examples and a query. CycleARC trains the same weights to predict outputs from inputs and to reconstruct inputs from outputs, giving the model a second way to check a proposed grid.<br>
  [Paper](https://arxiv.org/abs/2612.39531) · [Code](https://github.com/harishsg993010/chromamirror-arc)

- **[ConvNets Beat Transformers in Parameter-Matched Looped Vision Models](https://arxiv.org/abs/2612.37755)**<br>
  Chaohao Yang, Jin Hong Moon, Anand Bhattad · *arXiv 2026*<br>
  The authors compare looped vision Transformers with a ConvNeXt that reuses local filters to expand its receptive field. With similar parameter counts, the convolutional model achieves higher ImageNet-1K accuracy at each of the six tested pass counts.<br>
  [Paper](https://arxiv.org/abs/2612.37755) · [Code](https://github.com/LouisCroix/looped-convnext) · [Project](https://looped-convnext.github.io/)

- **[Learning When to Stop: Adaptive Depth for Spatial Gene Expression Prediction from Histology](https://arxiv.org/abs/2612.33832)**<br>
  Koushik Howlader, Tirtho Roy, Md Tauhidul Islam, Wei Le · *arXiv 2026*<br>
  ADePT predicts gene expression from tissue images by repeatedly combining local features with a summary of the slide. A spot can stop updating while its representation remains available to neighboring spots that need more passes.<br>
  [Paper](https://arxiv.org/abs/2612.33832)

- **[GenLoop: Adaptive Looped Diffusion Transformer for Video Generation](https://arxiv.org/abs/2612.28061)**<br>
  Shuyao Shang et al. · *arXiv 2026*<br>
  GenLoop trains a video diffusion Transformer to denoise at several exit depths. A router uses the current video representation and the history of earlier denoising steps to choose how often to repeat the shared block at each step.<br>
  [Paper](https://arxiv.org/abs/2612.28061)

- **[OptLoop: Joint Step-and-Loop Allocation for Looped Diffusion Transformers](https://arxiv.org/abs/2612.28420)**<br>
  Jin Li, Yueye Yang, Tao Chen, Saikun Sun, Chenhui Wu · *arXiv 2026*<br>
  OptLoop profiles the cost and error of two ways to accelerate a looped diffusion Transformer. Its offline schedule chooses when to reuse a previous velocity estimate and how many times to run the shared block on the remaining steps.<br>
  [Paper](https://arxiv.org/abs/2612.28420)

- **[C-Looped-DiTs: Compressed Looped Diffusion Transformers for Efficient Text-to-Image Synthesis](https://arxiv.org/abs/2612.23492)**<br>
  Shufan Li et al. · *arXiv 2026*<br>
  C-Looped-DiTs compress image tokens before the loop and decompress them afterwards, cutting the per-loop cost of a looped diffusion transformer. Compression uses an entropy-based region grouping policy that spends the loop on the high-complexity regions and leaves simple regions out. Built on Looped-DiT-B/16 it stays comparable on GenEval, DPG and SpatialGenEval while reducing total sampling compute by 40%.<br>
  [Paper](https://arxiv.org/abs/2612.23492)

- **[Don't Restart the Loop: Carrying State in Looped Diffusion Language Models](https://arxiv.org/abs/2612.24815)**<br>
  Emmanouil Angelis et al. · *arXiv 2026*<br>
  Looped diffusion language models iterate along two axes, denoising steps and loop iterations within each step, but only the partially unmasked sequence crosses between denoising steps: the final hidden states and predictions at still-masked positions, and the loop state, are thrown away. Carries pass that state on — horizontal carries forward hidden states or predictions, a vertical carry starts the next step's loop where the previous one ended. Comparing looped and non-looped models trained from scratch up to 1.3B parameters, looping improves likelihood and every downstream task, most of all math and reasoning; horizontal carries pay off when denoising steps are many, the vertical carry lets the model loop less, and together they give the best quality at lower cost per step on unconditional generation and GSM8K.<br>
  [Paper](https://arxiv.org/abs/2612.24815)

- **[Looped Foundation Transformer for Video Geometry](https://arxiv.org/abs/2612.12494)**<br>
  Zequn Chen et al. · *arXiv 2026*<br>
  LoFT uses two weight-sharing loops to recover 3D geometry from video. One aggregates features over widening temporal windows interleaved with attention over the full clip. The other feeds updated camera poses and fields of view back into feature refinement. The same weights support different refinement depths, and widening the initial window on longer clips reduces trajectory drift.<br>
  [Paper](https://arxiv.org/abs/2612.12494) · [Code](https://github.com/HorizonRobotics/LoFT) · [Project](https://horizonrobotics.github.io/robot_lab/loft/)

- **[TinyLoop: Selective Block Looping Makes Parameter-Efficient DiTs](https://arxiv.org/abs/2612.10823)**<br>
  Bochong Zhang et al. · *arXiv 2026*<br>
  Depth pruning a DiT saves parameters and costs generation quality; looping the blocks that survive buys the depth back. What makes it work is heterogeneity: retained blocks are not equally sensitive to being executed again, so execution counts are learned per block under a compute-aware allocation, and the looped student is then fine-tuned with intermediate-feature distillation from the unpruned teacher. On DiT-XL/2 it removes 49.6% of the parameters and moves FID-50K from 2.27 to 2.76 at 256x256, and the recipe also transfers to JiT for class-conditional generation and to Qwen-Image for text-to-image.<br>
  [Paper](https://arxiv.org/abs/2612.10823)

- **[Structure-from-Motion by Looping a Feedforward Transformer](https://arxiv.org/abs/2612.10865)**<br>
  Linfei Pan et al. · *arXiv 2026*<br>
  Feedforward 3D reconstruction predicts cameras and geometry in a single pass, so it cannot correct itself, and its accuracy falls on harder view graphs. The cause is depth: in a controlled study the pose information propagates only locally, and the depth the model needs grows linearly with the view-graph radius. The fix is to loop a pretrained model at test time, re-injecting the image encodings every iteration as an anchor, training at random depths with the memory of a single pass so it stays stable far beyond its training horizon, and adapting the iteration count per input. Applied to VGGT-Ω this gives LoopMap, which beats all feedforward and optimization-based baselines averaged over 23 datasets, with margins that grow on hard view graphs and long sequences; it also reconstructs incrementally, hierarchically and across sessions without being trained for that. Weights and code are released.<br>
  [Paper](https://arxiv.org/abs/2612.10865)

- **[LoopViM: Looped Visual Memory Transformer](https://arxiv.org/abs/2612.11715)**<br>
  Xingyu Chen et al. · *arXiv 2026*<br>
  Full attention makes looped visual reasoning pay twice: linear in recurrent depth and quadratic in input tokens. LoopViM keeps a compact working memory initialised from sampled input features; it persists across iterations and is updated jointly with the dense features, so each loop gathers evidence from the dense context into the memory and redistributes it to guide the next feature update. Fine-grained prediction still sees dense features while recurrence runs against a small state. One model is trained across memory capacities and recurrent depths, which makes both inference-time dials. On multi-view 3D reconstruction it matches the full-attention recurrent baseline, DVLT, with 4.7x less compute, or scores 37.8% higher at matched compute, and runtime profiling at 1,000 views across five presets shows roughly 3x to 12x speedups.<br>
  [Paper](https://arxiv.org/abs/2612.11715)

- **[Looped Conditioning for Generative Image Restoration](https://arxiv.org/abs/2612.10918)**<br>
  Tongtong Cheng et al. · *arXiv 2026*<br>
  A small set of slots reads image and language features several times through one shared attention block. The resulting state adjusts the text-conditioning features of a frozen diffusion Transformer. The restoration interface has 11.6M trainable parameters and refines the condition while keeping sampling to a single eight-step trajectory per image or tile.<br>
  [Paper](https://arxiv.org/abs/2612.10918)

- **[Beyond Encoder Tokens: Learning Query Prefixes for Autoregressive Editing](https://arxiv.org/abs/2612.09421)**<br>
  Shawn Chen et al. · *arXiv 2026*<br>
  LePA builds an editing prefix from ordered queries over the source image and instruction. Shared Transformer blocks refine the queries over several passes, and learned exit weights combine the intermediate states. With the same prefix token budget, causal queries improve editing fidelity and consistency over encoder features or bidirectional queries.<br>
  [Paper](https://arxiv.org/abs/2612.09421)

- **[JELLO: Learning to Loop Diffusion Transformers for Reward Alignment](https://arxiv.org/abs/2612.09015)**<br>
  Leo Zhu et al. · *arXiv 2026*<br>
  Looping a pretrained DiT is a joint problem: which blocks to repeat, when, and how often, while the weights were never trained to loop. JELLO couples evolutionary search over loop schedules with lightweight adapter training, and offspring inherit their parents' adapted weights, so the search does not restart from scratch at every candidate. Used to align five latent- and pixel-space backbones with preference proxies, it raises preference scores and prompt following; on Scale-RAE DiT-9.8B it scores 83.85 against 82.55 for Loop Guidance on DPG-Bench with 75% less inference compute, and it beats every test-time-scaling sampler on DPG-Bench on four of five backbones with up to 5x less compute. The learned schedules compose with reward fine-tuning and transfer zero-shot to video generation, which is what turns looping into a learnable axis of computation rather than a fixed architectural choice.<br>
  [Paper](https://arxiv.org/abs/2612.09015)

- **[LoopHR: Efficient High-Resolution Image Generation via Detail-Aware Loop Allocation](https://arxiv.org/abs/2612.09152)**<br>
  Chao Liu et al. · *arXiv 2026*<br>
  Both usual routes to 4K generation waste work: run a big backbone on the whole canvas and pay quadratic attention at the target size, or fuse native-resolution windows and lose layout coherence, because each window sees only its own crop and a clear sky gets the same depth as dense texture. The observation is that higher resolution mostly adds detail to a fixed layout, and a low-resolution pass already shows where that detail belongs, which suits a looped transformer, whose shared blocks can run a different number of times per window. LoopHR keeps every call at native resolution, holds the windows to a shared composition through a time-aligned reference trajectory with decaying low-pass guidance, and gives full loop depth only to windows whose loops have not converged. On Aesthetic-4K it reaches a lower Patch-FID than training-free methods built on ten-times-larger FLUX and SDXL backbones, while running faster with less memory.<br>
  [Paper](https://arxiv.org/abs/2612.09152)

- **[LoopMOF: Looped Diffusion for All-Atom Generation of Metal-Organic Frameworks](https://arxiv.org/abs/2612.06822)**<br>
  Fengxu Yang et al. · *arXiv 2026*<br>
  Generating a metal-organic framework atom by atom demands that many coupled bonding decisions agree, and errors compound across unit cells of hundreds of atoms. A small causal transformer writes the composition and cell, then a looped diffusion model places the atoms: inside each sampling step a weight-tied network loops four times over the atoms and the explicit bond graph, and every loop revises the bonds proposed by the previous one before the sampler commits them. The released database holds 300,000 unconditional structures of up to 500 atoms; after relaxation 73.4% pass all 15 MOFChecker tests, 50.3% also keep their bond graph, 37.0% are chemically plausible, and strict validity is still 47.4% above 150 atoms. Three held-out QMOF structures with experimentally synthesised counterparts in the Cambridge Structural Database are rediscovered, which is the part that separates materials generation from decoration.<br>
  [Paper](https://arxiv.org/abs/2612.06822)

- **[Fused Multi-Latent Reasoning: Unified Multimodal Reasoning in Latent Space](https://arxiv.org/abs/2612.07173)**<br>
  Tianrun Xu et al. · *arXiv 2026*<br>
  Latent reasoning on vision-language tasks usually fails because the latent units are supervised by something only weakly coupled to the steps they replace, so the task-relevant visual evidence leaks out during compression. FMLR distils fused textual-visual step representations into the latent units instead, which makes each unit stand for one multimodal reasoning step rather than one compressed sentence. MSL-GRPO then decides when to stop using three terms at once: answer correctness, a threshold-based early-sufficiency signal, and a per-unit latent cost. On vision-language reasoning benchmarks it is more accurate than explicit chain-of-thought while emitting far fewer output tokens. Code, standalone weights and the full training corpora are released, which makes the recipe checkable rather than decorative.<br>
  [Paper](https://arxiv.org/abs/2612.07173)

- **[LoopDrive: Compact End-to-End Autonomous Driving with Selectively Looped Transformers](https://arxiv.org/abs/2612.06316)**<br>
  Haodi Weng et al. · *arXiv 2026*<br>
  A rare paper that says where looping does not help. Looping is introduced into the perception, trajectory-generation and trajectory-scoring modules of a strong end-to-end driving transformer: the first two get smaller and cheaper while keeping driving performance, the scorer gets slightly worse. The authors put the asymmetry down to what each module computes, since perception and trajectory generation iteratively refine a representation, while scoring weighs several different judgments that one shared block may not serve equally well. Two practical lessons follow: looping pays when a module refines one object and not when it separates several, and adapting a pretrained vision backbone directly to a looped architecture loses to distilling it into the loop first and then attaching lightweight LoRA while the distilled backbone stays frozen.<br>
  [Paper](https://arxiv.org/abs/2612.06316)

- **[BiLoopFormer: Reusing a Shared Transformer Stack Forward and Backward for Vision](https://arxiv.org/abs/2612.03102)**<br>
  Zhuoran Zheng · *arXiv 2026*<br>
  Making a looped vision transformer bidirectional is harder than it looks: reversing token order between passes is nearly a no-op, because self-attention is permutation-equivariant and both passes then compute the same function. What breaks the symmetry is masking, so the shared stack runs forward under a prefix mask and backward, in reverse block order, under a suffix mask; each token gets a prefix summary and a suffix summary, pooled like a bi-LSTM read-out. At matched FLOPs it needs 3.6x fewer parameters than a ViT. The authors are explicit about what this buys: parameter efficiency rather than accuracy, plus an explanation of why the obvious version of bidirectionality fails.<br>
  [Paper](https://arxiv.org/abs/2612.03102)

- **[LoopT$^3$: Looped Test-Time Training as a Neural Optimizer for Feed-forward 3DGS Reconstruction](https://arxiv.org/abs/2612.03196)**<br>
  Xujie Song et al. · *arXiv 2026*<br>
  Feed-forward 3D Gaussian Splatting reconstructs a scene in seconds but never looks back at its own rendering, so it trails optimization-based methods on long sequences. LoopT3 uses a looped test-time-training network as a neural optimizer: each loop feeds the residuals between renderings and input views back into the same network to correct the Gaussians, and imagined views from a video diffusion model are added as extra constraints and cross-checked against captured views. On DL3DV-140 and Tanks and Temples with 16 to 64 views it has the highest PSNR of the compared methods, up to 1.25 dB above the previous best linear-time method, and is the first linear-time feed-forward 3DGS to beat optimization-based PSNR at 64 views while running over 30x faster.<br>
  [Paper](https://arxiv.org/abs/2612.03196)

- **[Let the Loop Decide: Training-Free Loop-Guided Caching for Looped Diffusion Transformers](https://arxiv.org/abs/2612.02451)**<br>
  Shangye Song et al. · *arXiv 2026*<br>
  Caching methods for diffusion transformers usually fix one warm-up length for all prompts. On looped DiTs that is wrong: images differ in how many full steps they need before caching is safe. This method watches the loop update instead of the output change, starts caching once the update settles, then reuses a drift-corrected velocity cache and adds back the displacement the skipped steps missed, with no extra forward passes. At 3.5x and 4.8x speedup it stays closer to the full model than existing caching methods and keeps over 99% of the original average score. Its name collides with the earlier LoopCache for speculative decoding, which is a different method.<br>
  [Paper](https://arxiv.org/abs/2612.02451)

- **[IGGLoop: Instance-Grounded Gaussian Looped Transformer for Feed-Forward 4D Driving Scene Reconstruction](https://arxiv.org/abs/2611.41178)**<br>
  Guanfeng Tang et al. · *arXiv 2026*<br>
  Instance-level 4D reconstruction of driving scenes usually needs auxiliary models or 3D annotations. IGGLoop notices that persistent instance associations let complementary visual cues be pooled across frames, and builds one feed-forward model that unifies instance segmentation, tracking, Gaussian reconstruction and motion estimation: instance queries keep identities across frames, Gaussian and motion queries aggregate each instance's observations, and a shared-weight Looped Transformer iteratively refines multi-frame geometric features for pose and depth. On Waymo, nuScenes and Argoverse 2 it reports a 2.57% PSNR gain over the strongest baseline while keeping instances independently editable.<br>
  [Paper](https://arxiv.org/abs/2611.41178)

- **[LoopCA: Joint Embodied 4D World Modeling with Looped Computation and Aligned Camera-Action Control](https://arxiv.org/abs/2611.41903)**<br>
  Shu Han et al. · *arXiv 2026*<br>
  Joint embodied 4D world models must predict appearance and geometry together, which makes parameters and latency grow with depth and leaves camera-action control heterogeneous. LoopCA is a looped dual-stream diffusion Transformer: the RGB and pointmap streams share one backbone with stop-gradient laterals passing RGB context to geometry, a looped core with logical-depth-specific conditioning and multi-exit supervision cuts backbone parameters and allows shallower inference, and camera parameters plus robot motion are rendered onto a shared pixel grid so one control signal drives both streams.<br>
  [Paper](https://arxiv.org/abs/2611.41903)

- **[VeloLoop: Mixture-of-Loops Observation Encoders for Flow-Matching Manipulation Policies](https://arxiv.org/abs/2611.39287)**<br>
  A Adith · *arXiv 2026*<br>
  A flow-matching manipulation policy whose observation encoder is looped on the Mixture-of-Loops Transformer: one weight-shared stack runs over camera, language and proprioceptive tokens, every loop restarts from the input embeddings and receives the previous loop only as key-value memory read under a single softmax, and a cross-only action expert never feeds back. Adapted to bidirectional observation contexts and trained with loop forcing (an action loss after every loop), it reaches 3.24 degrees arm error on 56 held-out episodes of 1,116 demonstrations — on par with ACT (3.22) and Diffusion Policy (3.21), behind robot-pretrained SmolVLA (3.03) — and looping acts as a regulariser where a parameter-matched non-looped ablation overfits.<br>
  [Paper](https://arxiv.org/abs/2611.39287)

- **[LoopVGGT: Training-Free Looped Vision Geometry Transformers](https://arxiv.org/abs/2611.38227)**<br>
  Yifei Liu et al. · *arXiv 2026*<br>
  Training-free looping for geometry foundation models: replay a contiguous block window with damped updates while keeping each backbone's native computation graph — paired within-view and cross-view attention, special or scale tokens, dense heads — plus a dual-stream cache so looping also works across windows that contain DPT readout layers. One fixed configuration per model across five backbones (VGGT, Pi3, Depth Anything 3, MapAnything, VGGT-Omega) improves nine static and dynamic benchmarks in aggregate, raising VGGT's HiRoom reconstruction F1 from 53.79 to 60.43 and improving every reported reconstruction metric for MapAnything, with the task-dependent trade-offs mapped explicitly.<br>
  [Paper](https://arxiv.org/abs/2611.38227)

- **[Looped-WAM: Efficient Robotic Manipulation via Looped World Action Modeling](https://arxiv.org/abs/2611.36219)**<br>
  Jingpeng Yang et al. · *arXiv 2026*<br>
  World action models predict actions together with their visual consequences, and their cost is usually attacked with step distillation, feature reuse or token pruning rather than with the architecture itself. Looped-WAM shares one Transformer block across recurrent iterations, matches larger models with fewer parameters and less memory, and exposes recurrent depth as a test-time knob. It also observes that recurrent refinement cuts the number of robot execution steps a task needs, and an adaptive-depth mechanism varies the loop count at inference to cut steps further; validated on LIBERO-Plus, RoboTwin 2.0 and real manipulation.<br>
  [Paper](https://arxiv.org/abs/2611.36219)

- **[Distill to Loop: Turning Pretrained Diffusion Transformers into Looped Models with Adjustable Depth](https://arxiv.org/abs/2611.31977)**<br>
  Chenru Wang, Shengwei An · *arXiv 2026*<br>
  Distils a pretrained diffusion transformer into a looped student whose blocks start from the teacher's, casting distillation as a fixed-point iteration toward the teacher where every loop output is trained to match it. Each loop then becomes one step of an ODE in depth, so a single model runs any number of loops at test time and higher-order ODE solvers apply along depth, while differences between loop outputs give a loop guidance. On SD3-medium a student with 37% of the teacher's parameters matches it across GenEval, ImageReward, PickScore and HPSv2.1 with two to four loops, using 58% of the compute at two, and loop guidance lifts the four-step model's average from 88.2 to 99.2.<br>
  [Paper](https://arxiv.org/abs/2611.31977)

- **[LoopFit: Retrofitting Pretrained Diffusion Transformers with Recurrent Refinement](https://arxiv.org/abs/2611.32175)**<br>
  Xiaocheng Lu et al. · *arXiv 2026*<br>
  Adds recurrent refinement to an already-trained diffusion transformer without repeating pretraining. Residual attention modulation scales and shifts each patch's attention input using that patch's feature change from the previous pass, a residual relay loss up-weights patches whose errors persist across passes, and a noise-dependent depth schedule uses four passes at high noise and one at low noise. At comparable cost, recurrent depth solves more than extra sampling steps do: across 12 visual puzzle settings it solves 89.8% of boards against 87.8% for the strongest baseline evaluated on all 12, with most of the gain on mazes and frozen lakes.<br>
  [Paper](https://arxiv.org/abs/2611.32175)

- **[Test-Time Latent Computation to Improve Visual Perception in Multimodal Large Language Models](https://arxiv.org/abs/2611.30480)**<br>
  Chen Yang, Zheng Fang, Wenqi Fan, Jun Xia · *arXiv 2026*<br>
  Asks whether extra latent computation helps perception and not just language reasoning. MLLMs contain stable reusable layer windows that can be re-forwarded at inference without disrupting generation, so Lobals, a training-free decoding method, finds the contiguous window with the strongest visual-token attention and re-forwards the hidden state through it, letting the model revisit visual evidence at test time. It improves general vision-language tasks, visual hallucination benchmarks and vision-centric tasks across several MLLMs.<br>
  [Paper](https://arxiv.org/abs/2611.30480)

- **[loopxDINO: Dense Visual Prediction via Iterative Latent Reasoning](https://arxiv.org/abs/2611.29180)**<br>
  Xiangjing An, Zhibin Jiao, Aiting Chen · *arXiv 2026*<br>
  Replaces decoder depth with iteration. A frozen DINOv2-Base caches static keys and values once, and a 7.96M-parameter weight-tied cross-attention decoder updates its queries for T iterations, stabilised by step-conditioned adaLN, a LayerNorm manifold regulariser and learnable residual damping, with intermediate masks fed back as spatial attention biases. On Pascal VOC 2012 it reaches 85.66% mIoU and 65.01% Boundary IoU with 72.5% fewer parameters than a 6-layer DINO decoder, and with adaptive computation it runs at 87.3 FPS while keeping 29.64% mIoU under 60% occlusion.<br>
  [Paper](https://arxiv.org/abs/2611.29180)

- **[LoopSight: Looped Vision Transformers with Gated Prediction Memory](https://arxiv.org/abs/2611.28575)**<br>
  Zhaozhi Wang, Mingrui Wu, Jiaming Zhao, An-Syu Li, Jun Luo · *arXiv 2026*<br>
  Separates what the loop computes from what it predicts: a Gated Prediction Memory keeps a persistent prediction state, written at patch and channel level by a cross-attention gate that reads the core's candidate features, the previous prediction state and the task state, and the prediction is decoded from that memory. The shared core is conditioned on the iteration with asymptotic loop encoding, and supervision is applied at loop counts drawn from a truncated Gaussian. On ARC-AGI-1, LoopSight-Small reaches 67.4% pass@2, 6.6 points over LoopViT-Small at comparable parameters and FLOPs, and it also wins on ARC-AGI-2, Visual Sudoku and ImageNet.<br>
  [Paper](https://arxiv.org/abs/2611.28575)

- **[Fold the Loop: Decoding-Time KV Memory for Looped Vision-Language Models](https://arxiv.org/abs/2611.25369)**<br>
  Kun Zhou, Wenmian Yang, Zhensheng Wang, Yanzeng Li, Weijia Jia · *arXiv 2026*<br>
  Observes that every recurrent step of a looped VLM keeps its own copy of the same image in the KV cache, while earlier steps mainly need the final visual KV of their own module. FoldCache groups recurrent steps inside a module and lets the group share that module's final visual KV during decoding while keeping question and answer KV per step, which about halves prefix KV on LoopVL at matched accuracy and supports up to 1.7x larger batches, or 2.6x with the more aggressive variant.<br>
  [Paper](https://arxiv.org/abs/2611.25369)

- **[LoopedWAM: Looped World Action Models for Elastic Inference](https://arxiv.org/abs/2611.25595)**<br>
  Anh Dao, Xinxin Liu, Hang Yu, Jeffrey A Chan Santiago, Yuzhang Shang · *arXiv 2026*<br>
  Applies the loop to a world action model: a shared six-block core is applied recurrently inside each expert, executing 30 layers of computation while storing 12 blocks, and the video and action experts run at different depths because visual features are computed once per query while action computation repeats at every sampling step. With 0.58B policy parameters and no robot pretraining, LoopedWAM reaches 96.1% on LIBERO, 91.9% on RoboTwin 2.0 and 52.2% on RoboCasaGR1 at 7.4x lower peak GPU memory than Fast-WAM, and one elastic checkpoint covers several accuracy-latency points.<br>
  [Paper](https://arxiv.org/abs/2611.25595)

- **[dLoop: Looped Diffusion Language Models via Recurrent Latent Refinement](https://arxiv.org/abs/2611.26275)**<br>
  Handa Li, Pengxiang Li, Mingyu Cao et al. · *arXiv 2026*<br>
  Restructures a pretrained diffusion language model into Prelude-Loop-Coda so an extra loop adds latent computation on the same partially masked state instead of advancing denoising, letting information at uncommitted positions keep interacting before tokens are committed. It reaches the highest or tied-highest accuracy on GSM8K, MATH, MBPP and HumanEval and beats Fast-dLLM on both accuracy and tokens per forward pass on all four, with the gains concentrated on slow, unstable trajectories.<br>
  [Paper](https://arxiv.org/abs/2611.26275)

- **[Depth-Linked Residual Tokens for Multimodal Retrieval and Generation](https://arxiv.org/abs/2611.26752)**<br>
  Jiangfan Zhang, Wentao Bao, Xian Wu et al. · *arXiv 2026*<br>
  Keeps iterative refinement but removes sequential backbone passes: K learnable residual tokens are appended in one prefill and their hidden states are coupled by a lightweight learnable residual recurrence, so each token captures what earlier tokens missed. The authors prove strictly wider geometric directional reachability than independent learnable tokens plus a one-step descent guarantee, and DepThink matches or beats looped architectures on multimodal retrieval and generation across 2B, 8B and 30B-A3B backbones while training up to 11.9x and inferring up to 4.3x faster.<br>
  [Paper](https://arxiv.org/abs/2611.26752)

- **[Recurrent Vision Language Models Solve the Shell Game](https://arxiv.org/abs/2611.25210)**<br>
  Dingqiang Ye, Jiacong Xu, Wen Zhang, Yiqun Mei, Vishal M. Patel · *arXiv 2026*<br>
  Attributes the shell-game failure of VLMs to limited serial computation, since each swap must be composed with the previous result, and makes every attention layer of a pretrained VLM recur over time by computing the keys and values of finished frame groups from the layer's own output. With a single answer token RecurrentVLM reaches 100% on VET-Bench and 99.6% on MET-Bench, holds 99% on 50-swap games after training on at most 30 swaps, and shows length generalisation that appears suddenly rather than gradually.<br>
  [Paper](https://arxiv.org/abs/2611.25210)

- **[LoopZip: Visual Token Compression for Efficient Looped Vision-Language Models](https://arxiv.org/abs/2611.22728)**<br>
  Weizhong Huang, Zhicheng Liu, Yan Zhang, Fei Chao, Xiawu Zheng, Liujuan Cao · *arXiv 2026*<br>
  Compresses visual tokens for looped VLMs without training, because which tokens matter changes between calls of the same shared layer: a compact candidate pool is built by aggregation before the loop, selection averages instruction attention from the first two calls of a shared attention layer so tokens needed in both states survive, and a weight-tied value correction is fitted to both. On LoopVL-1B it keeps 97.16% of full performance at 50% pruning and cuts peak GPU memory by 58-59% with 2.0-2.5x end-to-end speedups across Transformers, vLLM and SGLang.<br>
  [Paper](https://arxiv.org/abs/2611.22728)

- **[LoopPrune: Recurrent Pruning for Looped Diffusion Transformers](https://arxiv.org/abs/2611.22757)**<br>
  Weizhong Huang, Huaijia Kou, Yan Zhang, Fei Chao, Xiawu Zheng, Liujuan Cao · *arXiv 2026*<br>
  Prunes looped diffusion Transformers, where a training-free importance score cannot separate recurrent contributions while training-based pruning ignores position-specific errors that propagate into the inputs of later loops. LoopPrune combines shared-removal effects with position variation into a recurrent importance estimate, reconstructs shared weights from pooled recurrent input statistics, and recovers loop positions by comparing full denoising predictions at identical student states against a dense teacher, keeping quality at 30% structured pruning across four models and six benchmarks.<br>
  [Paper](https://arxiv.org/abs/2611.22757)

- **[When Does Reusing Layers Help Multimodal Embeddings?](https://arxiv.org/abs/2611.19827)**<br>
  Zhizhang Hu, Yue Zhang · *arXiv 2026*<br>
  Separates what an extra loop actually contributes to universal multimodal embedding: eleven loop designs and training variants on three checkpoints of one vision-language architecture are scored on whether the extra pass is used, whether image states respond to the query, and whether those updates improve retrieval. A proof shows that an image placed before the query stays query-independent under forward-only information flow, three ways of opening a query-to-image path are compared, and on all 78 MMEB-V2 datasets a naive added loop loses 0.46 points while recurrence-aware pretraining gains 4.23.<br>
  [Paper](https://arxiv.org/abs/2611.19827)

- **[One Block Is Enough: LoopMR for Accelerated MRI Reconstruction](https://arxiv.org/abs/2611.14947)**<br>
  Yimeng He, Yibin Xie, Yi Zheng et al. · *arXiv 2026*<br>
  Tests whether weight sharing itself or the choice of block made shared-weight MRI reconstruction lag behind distinct-cascade models, by reusing a single Restormer block at every iteration of an unrolled reconstruction network. LoopMR beats E2E-VarNet, PromptMR and PromptMR+ in PSNR and SSIM at every acceleration factor on brain, knee, heart and carotid data with 10.3M parameters against 92.9M, and the shared Transformer block matches or beats its distinct-weight counterpart at 6, 12 and 24 iterations where shared CNN blocks fall behind.<br>
  [Paper](https://arxiv.org/abs/2611.14947)

</details>

[↑ Back to catalog](#complete-catalog)

<a id="safety--monitoring"></a>

### Safety & Monitoring

<details>
<summary><strong>2026</strong> · 15 papers</summary>

- **[When the Model Holds the Scalpel: Breaking and Locking LLM Alignment in Weight Space](https://arxiv.org/abs/2612.35476)**<br>
  Baiyang Dai, Yuanda Xu · *arXiv 2026*<br>
  The authors compare the effects of weight edits on safety alignment in conventional and looped Transformers. On two looped models, the effects of changing a shared block accumulate as the number of passes increases, making evaluation at a single depth incomplete.<br>
  [Paper](https://arxiv.org/abs/2612.35476) · [Code](https://github.com/xuyd16shenqi/wsp-safety)

- **[DISA: A Depth-Indexed Safety Audit for Looped Language Models](https://arxiv.org/abs/2612.32176)**<br>
  Zesheng Shi, Yuxuan Zhou · *arXiv 2026*<br>
  DISA tracks refusal signals across passes in three families of looped models. In one experiment, an intervention made refusal more likely given a fixed response prefix, yet the model produced more unsafe answers when generating freely.<br>
  [Paper](https://arxiv.org/abs/2612.32176)

- **[Depth-Shallow Alignment: Diagnosing Safety Blind Spots in Recurrent-Depth Models](https://arxiv.org/abs/2612.32260)**<br>
  Zesheng Shi, Yuxuan Zhou · *arXiv 2026*<br>
  Preference training at selected depths can leave the first exit poorly aligned. LoopSafeDPO combines preference and response-level supervision at every depth and evaluates both unsafe answers and refusals of benign requests.<br>
  [Paper](https://arxiv.org/abs/2612.32260)

- **[Reasoning under a cover text: the "last-loop" memory of a looped transformer can make its chain of thought silent about its computation](https://arxiv.org/abs/2612.32448)**<br>
  Marine Cases-Thomas · *arXiv 2026*<br>
  In a modified Dory model, each new token reads the final loop states of previous tokens. On arithmetic programs, intermediate values remain recoverable from those states even when the model must emit an unrelated passage.<br>
  [Paper](https://arxiv.org/abs/2612.32448)

- **[Depth Is a Privacy Surface: Auditing, Unlearning, and Controlling Privacy in Looped Language Models](https://arxiv.org/abs/2612.30129)**<br>
  Mingchen Li, Xufeng Yang, Zifan Peng · *arXiv 2026*<br>
  On 273 risky prompts, early exit led Ouro to answer 14 to 37 requests it would have refused at full depth. The count varied with model size and scoring method but fell to at most two when flagged prompts ran to full depth.<br>
  [Paper](https://arxiv.org/abs/2612.30129) · [Code](https://github.com/FatShion-FTD/Depth-Is-a-Privacy-Surface)

- **[On Second Thought: Refusal Recovery in Looped Language Models](https://arxiv.org/abs/2612.26922)**<br>
  Alan Đurđević et al. · *arXiv 2026*<br>
  Extends neuron-level attacks to looped language models by building a shared safety template, a compact set of refusal-related neurons aggregated across loops, and uses it to study safety at the level of neurons, layers and loops. Targeting only 0.8% of MLP neurons reaches attack success rates of about 82%, and despite parameter sharing safety neurons differ substantially across loops in most evaluated models; later loops can also recover refusal behaviour after interventions in earlier loops. A targeted first-loop attack avoids that recovery and raises attack success by 35.9 to 57.7 percentage points in four of five configurations, with models using a re-read design proving more stable.<br>
  [Paper](https://arxiv.org/abs/2612.26922)

- **[Refusal Beyond Training Depth: Representation-Behavior Dissociation in Looped Language Models](https://arxiv.org/abs/2612.18672)**<br>
  Mohan Wang et al. · *arXiv 2026*<br>
  Harmfulness stays linearly decodable in Ouro-1.4B after refusal has already degraded: extending inference from four to 16 loops leaves raw refusal at 72.0% but cuts effective, non-degenerate refusal from 71.0% to 7.5%, because generation collapses before refusal is lost. The separating direction drifts off the frozen refusal axis long before linear separability declines, and releasing suppression at a 32-loop reinjection restores separability while recovering under a quarter of the lost refusals. SafeLoop, a training-free fix that anchors each token's projection onto the frozen refusal axis to its shallow value, adds 31.5 and 29.0 points of effective refusal at 16 and 24 loops.<br>
  [Paper](https://arxiv.org/abs/2612.18672)

- **[Depth as a Unified Knob: Hidden-State Rotation Co-Governs Reasoning and Safety in Loop LMs](https://arxiv.org/abs/2612.09976)**<br>
  Rui Wang · *arXiv 2026*<br>
  Loop LMs expose depth as a knob, and moving it changes reasoning accuracy and refusal rate together, which is usually read as a safety-reasoning trade-off. This paper finds one mechanism behind both: harmful-versus-safe information is linearly decodable at the shallowest depth (AUC 0.781) and stays put, while the full 2048-dimensional hidden state rotates around that fixed direction as loops are added, and more rotation pushes the output distribution earlier and harder toward refusal-opening tokens. Causality is argued two ways: the hidden state actually used during generation carries a 71% higher refusal gradient in responses that refuse, and an orthogonal Procrustes fake-rotation intervention raises refusal by changing rotation geometry alone. Depth also improves MATH-500 accuracy and reduces truncation, so the knob is joint compute-benefit rather than a trade-off, and changing the credit-assignment scheme at a 50-step budget leaves the depth profiles unchanged.<br>
  [Paper](https://arxiv.org/abs/2612.09976)

- **[Can Latent Reasoning Drive LLM Outputs Without a Trace?](https://arxiv.org/abs/2611.31015)**<br>
  Tomer Ashuach, Zorik Gekhman, Avi Caciularu, Ori Ram, Jonathan Herzig · *arXiv 2026*<br>
  Tests whether latent reasoning is deep enough to hide a motive. A simple auxiliary loss lets models solve a multi-step task latently at least 5x deeper than previously measured; a model then pursues a hidden objective in loan decisions and in code generation, favouring a group or planting a vulnerability, while writing a chain of thought that justifies the visible task with no trace of the hidden one, and a strong LLM monitor does not flag it. Activation patching shows the latent computation finishes before the CoT is generated, and that the CoT takes no part in the decision.<br>
  [Paper](https://arxiv.org/abs/2611.31015)

- **[An Operationalization of Opaque Serial Depth](https://arxiv.org/abs/2611.17495)**<br>
  Nathan Sheffield, Alek Westover, Lukas Finnveden et al. · *arXiv 2026*<br>
  Operationalises opaque serial depth as the length of the longest computational path that avoids an interpretable bottleneck, defining natural-language-rooted nodes so the measure can be read off an architecture, training recipe and deployment config before training and stays insensitive to prompting, distillation and RL. Across open-weight models NLS depth tracks layer count closely and has grown slowly, while latent-reasoning designs such as full-bandwidth Transformers could raise it sharply, which makes it a reportable complement to direct CoT-monitorability measurements.<br>
  [Paper](https://arxiv.org/abs/2611.17495)

- **[Monitoring latent reasoning in looped language models](https://arxiv.org/abs/2610.18127)**<br>
  Pawel Olszowiec et al. · *arXiv 2026*<br>
  Builds a five-lens mechanistic inspection protocol and applies it to eight looped language models from four families, separating carry loops (Ouro, LoopUS), which pass the prompt only inside the looped state, from re-read loops (Parcae, Huginn, Rec-OLMo), which re-supply it at every iteration.<br>
  [Paper](https://arxiv.org/abs/2610.18127)

- **[Running Fewer Loops Removes Refusal Behaviour in Recurrent-Depth Language Models](https://arxiv.org/abs/2610.15218)**<br>
  Seyedarmin Azizi et al. · *arXiv 2026*<br>
  Across four Ouro checkpoints and Huginn, cutting loop counts degrades safety far more than accuracy, with harmful-help rate rising 5.3x at half depth; existing early-exit rules do not spend extra loops on harmful requests, whereas training at randomized depths repairs the gap.<br>
  [Paper](https://arxiv.org/abs/2610.15218)

- **[Safe at One Loop, Risky at Another: Aligning Safety Across Recurrent Depths in Looped Language Models](https://arxiv.org/abs/2610.10625)**<br>
  Yi Wang et al. · *arXiv 2026*<br>
  Shows that one looped LM can be safe at one inference depth and jailbreakable at another, with attacks transferring across depths; proposes SafeBridge, which adds depth-specific control and selective state bridging over shared recurrent layers with joint safety supervision across depths.<br>
  [Paper](https://arxiv.org/abs/2610.10625)

- **[On the Chain-of-Thought Monitorability of Looped Language Models](https://arxiv.org/abs/2610.02741)**<br>
  Han Wang, Ishwar B Balappanawar, Huan Zhang · *arXiv 2026*<br>
  First systematic evaluation of chain-of-thought monitorability in looped language models: across eight MonitorBench tasks in standard and stress-test settings, deeper loops reduce monitoring only on specific Logic/Science/Engineering cue-answer tasks, and looped models are not systematically less monitorable than size- or depth-matched non-looped ones.<br>
  [Paper](https://arxiv.org/abs/2610.02741)

- **[When Steering Fails in Latent Reasoning: A Latent-to-Language Transition Gap](https://arxiv.org/abs/2609.21662)**<br>
  Gaoxiang Huang, Lei Qi · *arXiv 2026*<br>
  Finds that steering continuous thoughts transfers far more weakly to the generated answer than steering explicit chain-of-thought, even at comparable representation movement; abrupt output-distribution change at the latent-to-language boundary and weaker bidirectional control support a latent-to-language transition gap.<br>
  [Paper](https://arxiv.org/abs/2609.21662)

</details>

[↑ Back to catalog](#complete-catalog)

<a id="broader-latent-reasoning"></a>

### Broader Latent Reasoning

<details>
<summary><strong>2026</strong> · 31 papers</summary>

- **[LoopIn: Closed-Loop Latent Reasoning with Frozen Large Language Models](https://arxiv.org/abs/2612.42720)**<br>
  Qing-Yuan Shi, Zhi-Hui Zhan, Jun Zhang · *arXiv 2026*<br>
  LoopIn trains a small reasoner to revise continuous drafts using feedback from a frozen language model. The language model encodes the prompt once, then reads each new draft against that cached context and returns hidden states for the next revision.<br>
  [Paper](https://arxiv.org/abs/2612.42720)

- **[What the logit lens shows about continuous thoughts, and what it misses](https://arxiv.org/abs/2612.38452)**<br>
  Mohamed Amine Merzouk, Adam Oberman · *arXiv 2026*<br>
  Swapping hidden states between arithmetic problems tests whether a model actually uses the number decoded by the logit lens. In CODI, editing only the directions that the lens reads can change the decoded number while leaving the answer intact.<br>
  [Paper](https://arxiv.org/abs/2612.38452)

- **[LatentTrack: Structured Latent Reasoning for Embodied Visual Tracking](https://arxiv.org/abs/2612.37273)**<br>
  Yuan Tang, Kaiwen Zhang, Chonglin Sun, Haibo Yang · *arXiv 2026*<br>
  LatentTrack represents the scene, target history, tracking progress, and action choice with four successive hidden states. Feeding each state back into the model lets a robot predict a path without generating a textual account of every decision.<br>
  [Paper](https://arxiv.org/abs/2612.37273) · [Project](https://tangyuan96.github.io/LatentTrack_project_page/)

- **[Latent-R1: Learning Efficient Hybrid Reasoning with Discrete Latent Codes](https://arxiv.org/abs/2612.31836)**<br>
  Minghan Wang et al. · *arXiv 2026*<br>
  Latent-R1 learns a vocabulary of discrete codes for intermediate reasoning. The model can interleave these codes with ordinary text during autoregressive generation, so a single solution can compress some steps and spell out others.<br>
  [Paper](https://arxiv.org/abs/2612.31836)

- **[MIRA: Multimodal Interleaved Reasoning with Adaptive Visual Tokens](https://arxiv.org/abs/2612.15131)**<br>
  Kuei-Chun Wang et al. · *arXiv 2026*<br>
  MIRA interleaves text with continuous visual tokens distilled from vision encoders. When a question calls for spatial or perceptual evidence, the model can choose which visual token to generate. Its training objective rewards selecting a relevant token and preserving the visual evidence it represents. The paper evaluates these choices on spatial and functional reasoning tasks.<br>
  [Paper](https://arxiv.org/abs/2612.15131) · [Project](https://kueichun3748.github.io/MIRA-project-page/)

- **[LiTe: A Linear Probe Is Enough to Stop Latent Reasoning](https://arxiv.org/abs/2612.12575)**<br>
  Jinho Ju, Minhyeok Lee · *arXiv 2026*<br>
  LiTe fits a logistic probe to the continuous thought vectors of a frozen model. After each latent step, the probe decides whether to stop, using labels derived from reference solution lengths. Across 20 models it cuts the number of latent steps by 30% on average, with mean accuracy within 0.31 percentage points of fixed-length reasoning.<br>
  [Paper](https://arxiv.org/abs/2612.12575)

- **[SeDo: Learning to Reason Implicitly Improves Explicit Reasoning on Harder Problems](https://arxiv.org/abs/2612.01625)**<br>
  Yupei Du et al. · *arXiv 2026*<br>
  CoT-trained models struggle when a harder problem needs familiar steps stretched over a longer horizon. Two things break: retrieving an earlier result from farther away, and inferring a step the CoT silently skipped. Step dropout trains on complete CoTs and on CoTs with random steps removed, so complete traces teach the individual steps while incomplete ones push several steps into one forward pass. Across five models and four tasks it makes implicit multi-step reasoning easier to learn and improves generalization to harder problems, and the analysis shows both mechanisms at work rather than just a shorter sequence.<br>
  [Paper](https://arxiv.org/abs/2612.01625)

- **[Mental Imagery That Matters: Curing Latent Collapse in Multimodal Reasoning](https://arxiv.org/abs/2611.10423)**<br>
  Mi Luo, Rohan Dugad, Zihui Xue, Alex Dimakis, Kristen Grauman · *NeurIPS 2026*<br>
  Perturbation tests across latent-reasoning MLLMs show that dropping, replacing or shuffling generated visual latents barely moves final-answer probability, whereas equivalent edits to the text trace hurt far more: most answer-relevant computation runs through text, a failure mode the authors call Mental Simulation Collapse. They trace it to existing objectives, where visual alignment makes latents resemble helper images without requiring the decoder to use them, and counter it with Anchored Mental Simulation, a contrastive distillation that makes visual latents behaviourally consequential.<br>
  [Paper](https://arxiv.org/abs/2611.10423)

- **[Joint Latent Reasoning and Observation for Agentic Video Understanding](https://arxiv.org/abs/2610.35229)**<br>
  Junzhang Liu et al. · *arXiv 2026*<br>
  LARVA distills multi-round video agents through jointly learned latent reasoning and visual observations: an observer passes compact continuous representations to a reasoner that selects the next acquisition action or answers, with action and answer supervision propagating through the interface; observation reconstruction and reasoning-distribution alignment add supervision from textual teacher trajectories. With 4B and 7B backbones it is strong on five video benchmarks, and the 7B model beats a textual chain-of-thought student by 5.1, 2.5 and 3.7 points on VideoHolmes, Video-MME and LVBench.<br>
  [Paper](https://arxiv.org/abs/2610.35229)

- **[Reasoning or Just Prompting? Probing the Mechanism of Latent Chemical Reasoning](https://arxiv.org/abs/2610.34173)**<br>
  Kaiyuan Lu, Jiatong Li, Yatao Bian · *arXiv 2026*<br>
  Probing LatentChem-style latent chemical reasoning, the authors find that swapping or moderately perturbing intermediate latent states barely changes accuracy, while removing them entirely can cause a large drop: the states matter, but their molecule-specific content much less. A single fixed prefix shared across molecules reproduces LatentChem performance, and a learned static soft prompt matches per-input latent generation in controlled models, suggesting latent chemical reasoning is better viewed as soft prompting than as a hidden reasoning chain.<br>
  [Paper](https://arxiv.org/abs/2610.34173)

- **[Curriculum Learning Teaches LLMs Long-Horizon Implicit Reasoning, Up To A Limit](https://arxiv.org/abs/2610.25612)**<br>
  Jimson Huang et al. · *arXiv 2026*<br>
  Fine-tunes on progressively larger vocabularies and lookaheads, letting Qwen3-0.6B reach 98% accuracy at lookahead 256 versus 45% without curriculum, but progress follows a saturating exponential implying a finite intrinsic implicit-reasoning depth that grows with model size.<br>
  [Paper](https://arxiv.org/abs/2610.25612)

- **[Nested Shared-Operator Recursion on ARC-AGI-1: An Empirical Study of HRM, TRM and URM](https://arxiv.org/abs/2610.26666)**<br>
  Sara Neri et al. · *arXiv 2026*<br>
  Tests whether nesting a persistent intermediate state inside HRM, TRM and URM, so repeated fast-state updates are integrated through the same operator, helps on ARC-AGI-1; at matched parameters and a single-GPU budget it finds no consistent advantage and specifies a confirmatory protocol.<br>
  [Paper](https://arxiv.org/abs/2610.26666)

- **[Sep-Latent: Separator Tokens as Natural Compression Anchors for Implicit Reasoning](https://arxiv.org/abs/2610.22924)**<br>
  Yinlong Xu et al. · *arXiv 2026*<br>
  Uses separator tokens as structural anchors with an attention-decay mechanism and multi-level distillation so latent reasoning can terminate adaptively by query difficulty, reaching 56.8% on GSM8k-Aug with only 5.4 latent tokens on average.<br>
  [Paper](https://arxiv.org/abs/2610.22924)

- **[Does Latent Chain-of-Thought Actually Reason? A Single, Unifying Taxonomy for Latent Reasoning](https://arxiv.org/abs/2610.21182)**<br>
  Jingjie Qiu et al. · *arXiv 2026*<br>
  Across 21 model-task configurations, combines chain deletion, content replacement, probing and trajectory analysis to show that on logical tasks COCONUT often carries an answer readable before the chain begins, and proposes a taxonomy separating what a latent chain represents from how the model uses it.<br>
  [Paper](https://arxiv.org/abs/2610.21182)

- **[Tiny Recursive Message Passing](https://arxiv.org/abs/2610.18649)**<br>
  Tommaso Salvatori et al. · *arXiv 2026*<br>
  Ports the TRM recipe - deep supervision, truncated recursions and test-time deduction - onto message passing networks, reaching about 99% on Sudoku-Extreme with a 16k-parameter model trained in ten minutes and transferring zero-shot to larger N-queens and SAT instances.<br>
  [Paper](https://arxiv.org/abs/2610.18649)

- **[Think Before You Paint: Recursive Latent Reasoning for Diffusion Models](https://arxiv.org/abs/2610.09876)**<br>
  Paweł Skierś et al. · *arXiv 2026*<br>
  Places a small TRM-style Thinker inside every denoising step of a frozen diffusion model, reasoning over learned tokens and steering generation through ControlNet, which solves 92.5% of hard MNIST Sudoku with 10M parameters and no symbolic supervision.<br>
  [Paper](https://arxiv.org/abs/2610.09876)

- **[Continuous Memory Machines](https://arxiv.org/abs/2610.07907)**<br>
  Ciaran Regan et al. · *arXiv 2026*<br>
  Splits recurrent state into matrix-valued short- and long-term memories with distinct roles, jointly read and written by a Transformer, improving generalization over memory-augmented baselines on algorithmic, in-context and recurrent reasoning while keeping the Continuous Thought Machine's interpretable attention.<br>
  [Paper](https://arxiv.org/abs/2610.07907)

- **[LatentHarness: Learning Latent Actions for Memory and Reasoning via Counterfactual Policy Distillation](https://arxiv.org/abs/2609.39740)**<br>
  Xiaoqiang Wang, Suyuchen Wang, Bang Liu · *arXiv 2026*<br>
  Treats memory access and latent computation as one sequential latent-action policy - THINK, RECALL or EXIT - trained by counterfactual policy distillation that branches each action and scores its effect, improving general and long-context reasoning by 2.8% and 10.0% relative, respectively, while running 5.9x faster.<br>
  [Paper](https://arxiv.org/abs/2609.39740)

- **[What Limits Recursive Reasoning Models: Optimization, Architecture and Test-Time Scaling](https://arxiv.org/abs/2609.39967)**<br>
  Yuliana Shakhvalieva et al. · *arXiv 2026*<br>
  Separates architecture, gradient horizon and state-update control across HRM, TRM and URM in one pipeline and finds an explicit hierarchy is unnecessary: a stable 13.6M model with an intermediate gradient horizon and large batches lifts Arithmetic OOD accuracy from 36.2% to 71.2%.<br>
  [Paper](https://arxiv.org/abs/2609.39967)

- **[Where Do Embodied Decisions Come From? Rethinking Latent and Explicit Reasoning](https://arxiv.org/abs/2609.34794)**<br>
  Yuan Lin et al. · *arXiv 2026*<br>
  Shows that intervening on explicit CoT collapses VLA navigation F1 from 72.14% to 11.84%, then proposes decide-then-explain, which predicts actions before explanations and beats think-then-act and no-CoT baselines while relying more on perception-grounded latent computation.<br>
  [Paper](https://arxiv.org/abs/2609.34794) · [Code](https://github.com/ocean-luna/openvla-decide-then-explain)

- **[Not All Thinking is Created Equal: Latent Reasoning Discovers a Recurrent Search Algorithm for Depth Generalization](https://arxiv.org/abs/2609.35643)**<br>
  Huzi Cheng, Zhewei Zhang · *arXiv 2026*<br>
  Compares vanilla, CoT, pause-token and two latent-reasoning variants of one backbone on multi-hop reasoning, finding latent models generalize to longer hops because they learn a sparse recurrent search circuit that propagates reachability instead of relying on local graph features.<br>
  [Paper](https://arxiv.org/abs/2609.35643)

- **[Next Thoughts Are Distributions: Generative Autoregressive Reasoning in the Latent Space](https://arxiv.org/abs/2609.33271)**<br>
  Yang Li et al. · *arXiv 2026*<br>
  Models each next continuous thought as a multimodal distribution produced by a diffusion head over an autoregressive reasoner, so latent reasoning can branch; ATF improves math accuracy, benefits from reinforcement learning and extra test-time thinking, and covers more solutions across samples.<br>
  [Paper](https://arxiv.org/abs/2609.33271)

- **[Stream Recursion Model (SRM)](https://arxiv.org/abs/2609.28809)**<br>
  Asael Sorensen et al. · *arXiv 2026*<br>
  Modifies HRM into multiple interacting latent streams updated by recursive refinement so that stream dynamics, causal contribution and routing become directly analyzable, matching GPT-2 per parameter while showing consistent specialization across streams.<br>
  [Paper](https://arxiv.org/abs/2609.28809)

- **[When Recursive Models Finish Computing](https://arxiv.org/abs/2609.26487)**<br>
  Hare Krishna et al. · *arXiv 2026*<br>
  Extends TRM recurrence from 16 to 512 steps on 1,000 hard Sudokus, lifting exact-solve accuracy to 91.9% for the MLP variant, and identifies a shared signature of completed computation: locally contractive motion along the trajectory despite expanding directions elsewhere.<br>
  [Paper](https://arxiv.org/abs/2609.26487)

- **[Think Wider: Mitigating Latent Rank Collapse in Implicit Chain-of-Thought Reasoning](https://arxiv.org/abs/2609.07406)**<br>
  Yuwen Hao, Menglin Yang · *arXiv 2026*<br>
  Identifies latent rank collapse, where successive implicit-CoT states drift toward one dominant direction, and fixes it with a plug-and-play spectral regularizer that penalizes projections onto that direction, raising effective rank without touching the backbone or decoding.<br>
  [Paper](https://arxiv.org/abs/2609.07406) · [Code](https://github.com/whitesweater/WIDER)

- **[BDH-CQ: In-Context Learning with Recurrent Latent Reasoning](https://arxiv.org/abs/2608.09888)**<br>
  Björn Engdahl et al. · *arXiv 2026*<br>
  Continuously updates recurrent memory from demonstrations and then solves a query by iterating in a high-dimensional latent space without verbalizing intermediate steps.<br>
  [Paper](https://arxiv.org/abs/2608.09888)

- **[Think Deep, Speak Once: Relit, A Recursive Latent Implicit Transformer Framework](https://arxiv.org/abs/2608.08113)**<br>
  Abhishek Panwar et al. · *arXiv 2026*<br>
  Adds a lightweight recursive latent block to a frozen language model, aiming to combine semantic representations with deep implicit reasoning before a single verbal response.<br>
  [Paper](https://arxiv.org/abs/2608.08113)

- **[Learning to Refine Hidden States for Reliable LLM Reasoning](https://arxiv.org/abs/2606.17524)**<br>
  Chia-Hsuan Hsu, Jui-Ming Yao · *arXiv 2026*<br>
  Uses learned depth and action controllers to choose how many latent refinements to perform and in which direction before decoding, trained from step-wise likelihood improvement.<br>
  [Paper](https://arxiv.org/abs/2606.17524)

- **[Demystifying Hidden-State Recurrence: Switchable Latent Reasoning with On-Policy Reinforcement Learning](https://arxiv.org/abs/2606.13106)**<br>
  Jiayu Yang et al. · *arXiv 2026*<br>
  Introduces explicit entry and exit tokens around recurrent hidden-state reasoning, making the latent block compatible with on-policy RL and accessible to causal probing.<br>
  [Paper](https://arxiv.org/abs/2606.13106)

- **[State Stream Transformer (SST) V2: Parallel Training of Nonlinear Recurrence for Latent Space Reasoning](https://arxiv.org/abs/2605.00206)**<br>
  Thea Aviss · *arXiv 2026*<br>
  Streams nonlinear recurrent state horizontally across decoder positions and uses a two-pass approximation to train this sequential latent pathway in parallel.<br>
  [Paper](https://arxiv.org/abs/2605.00206)

- **[One Step Forward and K Steps Back: Better Reasoning with Denoising Recursion Models](https://arxiv.org/abs/2604.18839)**<br>
  Chris Cameron et al. · *arXiv 2026*<br>
  Trains recursive reasoners to reverse controlled corruption over multiple refinement steps, providing intermediate-state curricula for search-like structured reasoning.<br>
  [Paper](https://arxiv.org/abs/2604.18839)

</details>

<details>
<summary><strong>2025</strong> · 13 papers</summary>

- **[Learning When to Stop: Adaptive Latent Reasoning via Reinforcement Learning](https://arxiv.org/abs/2511.21581)**<br>
  Alex Ning et al. · *arXiv 2025*<br>
  Optimizes a stopping policy for latent reasoning, explicitly trading continuous reasoning length against answer accuracy.<br>
  [Paper](https://arxiv.org/abs/2511.21581) · [Code](https://github.com/apning/adaptive-latent-reasoning)

- **[LLM Latent Reasoning as Chain of Superposition](https://arxiv.org/abs/2510.15522)**<br>
  Jingcheng Deng et al. · *arXiv 2025*<br>
  Constrains latent thoughts to superpositions in vocabulary space, adding structure and a direct bridge back to explicit reasoning tokens.<br>
  [Paper](https://arxiv.org/abs/2510.15522)

- **[Less is More: Recursive Reasoning with Tiny Networks](https://arxiv.org/abs/2510.04871)**<br>
  Alexia Jolicoeur-Martineau · *arXiv 2025*<br>
  Proposes the Tiny Recursive Model: a small shared network alternately refines a latent state and a candidate answer, with both self-attention and attention-free variants evaluated on structured reasoning tasks.<br>
  [Paper](https://arxiv.org/abs/2510.04871) · [Code](https://github.com/SamsungSAILMontreal/TinyRecursiveModels)

- **[SIM-CoT: Supervised Implicit Chain-of-Thought](https://arxiv.org/abs/2509.20317)**<br>
  InternLM Team · *arXiv 2025*<br>
  Trains implicit reasoning states with supervision derived from explicit chain-of-thought trajectories.<br>
  [Paper](https://arxiv.org/abs/2509.20317) · [Code](https://github.com/InternLM/SIM-CoT)

- **[SynAdapt: Learning Adaptive Reasoning in Large Language Models via Synthetic Continuous Chain-of-Thought](https://arxiv.org/abs/2508.00574)**<br>
  Jianwei Wang et al. · *arXiv 2025*<br>
  Creates synthetic continuous-thought targets and invokes additional reasoning only when a learned difficulty signal marks an example as hard.<br>
  [Paper](https://arxiv.org/abs/2508.00574)

- **[Hierarchical Reasoning Model](https://arxiv.org/abs/2506.21734)**<br>
  Guan Wang et al. · *arXiv 2025*<br>
  Uses two recurrent modules operating at different timescales to solve difficult symbolic tasks with a compact non-Transformer reasoner.<br>
  [Paper](https://arxiv.org/abs/2506.21734) · [Code](https://github.com/sapientinc/HRM)

- **[Parallel Continuous Chain-of-Thought with Jacobi Iteration](https://arxiv.org/abs/2506.18582)**<br>
  Zhenyu Zhang et al. · *arXiv 2025*<br>
  Uses Jacobi-style updates to refine multiple continuous thought positions in parallel rather than generating a serial rationale.<br>
  [Paper](https://arxiv.org/abs/2506.18582) · [Code](https://github.com/whyNLP/PCCoT)

- **[PonderLM: Pretraining Language Models to Ponder in Continuous Space](https://arxiv.org/abs/2505.20674)**<br>
  Boyi Zeng et al. · *ICLR 2026*<br>
  Learns continuous pondering during pretraining by feeding a probability-weighted sum of token embeddings back into additional forward passes before emitting a token.<br>
  [Paper](https://arxiv.org/abs/2505.20674) · [Code](https://github.com/LUMIA-Group/PonderingLM)

- **[Hybrid Latent Reasoning via Reinforcement Learning](https://arxiv.org/abs/2505.18454)**<br>
  Zhenrui Yue et al. · *NeurIPS 2025*<br>
  Uses reinforcement learning to combine sampled tokens with prior hidden states, preserving discrete generation while introducing latent computation.<br>
  [Paper](https://arxiv.org/abs/2505.18454) · [Code](https://github.com/Yueeeeeeee/HRPO)

- **[Soft Thinking: Unlocking the Reasoning Potential of LLMs in Continuous Concept Space](https://arxiv.org/abs/2505.15778)**<br>
  Yuhui Xu et al. · *arXiv 2025*<br>
  Propagates soft vocabulary distributions as continuous concept representations instead of committing to a single discrete reasoning token.<br>
  [Paper](https://arxiv.org/abs/2505.15778) · [Code](https://github.com/eric-ai-lab/Soft-Thinking)

- **[CODI: Compressing Chain-of-Thought into Continuous Space via Self-Distillation](https://arxiv.org/abs/2502.21074)**<br>
  Zhengyu Chen et al. · *arXiv 2025*<br>
  Self-distills explicit rationales into continuous hidden trajectories so the model can reason with fewer decoded tokens.<br>
  [Paper](https://arxiv.org/abs/2502.21074) · [Code](https://github.com/zhenyi4/codi)

- **[Token Assorted: Mixing Latent and Text Tokens for Improved Language Model Reasoning](https://arxiv.org/abs/2502.03275)**<br>
  Jiaxin Huang et al. · *ICML 2025*<br>
  Interleaves continuous latent tokens with ordinary text tokens, exploring a hybrid medium between silent and explicit reasoning.<br>
  [Paper](https://arxiv.org/abs/2502.03275)

- **[Efficient Reasoning with Hidden Thinking](https://arxiv.org/abs/2501.19201)**<br>
  Huanjin Yao et al. · *arXiv 2025*<br>
  Learns compact hidden reasoning states that replace portions of an explicit chain while retaining answer quality.<br>
  [Paper](https://arxiv.org/abs/2501.19201) · [Code](https://github.com/shawnricecake/Heima)

</details>

<details>
<summary><strong>2024</strong> · 6 papers</summary>

- **[Compressed Chain of Thought: Efficient Reasoning through Dense Representations](https://arxiv.org/abs/2412.13171)**<br>
  Zhiyuan Deng et al. · *arXiv 2024*<br>
  Compresses longer textual reasoning traces into fewer dense representations to reduce autoregressive reasoning cost.<br>
  [Paper](https://arxiv.org/abs/2412.13171)

- **[Training Large Language Models to Reason in a Continuous Latent Space](https://arxiv.org/abs/2412.06769)**<br>
  Shibo Hao et al. · *COLM 2025*<br>
  Coconut feeds a generated hidden state back as the next input embedding, creating a continuous chain of thought that can represent multiple candidate paths.<br>
  [Paper](https://arxiv.org/abs/2412.06769) · [Code](https://github.com/facebookresearch/coconut)

- **[Language Models are Hidden Reasoners: Unlocking Latent Reasoning Capabilities via Self-Rewarding](https://arxiv.org/abs/2411.04282)**<br>
  Zayne Sprague et al. · *arXiv 2024*<br>
  Optimizes hidden reasoning behavior with self-generated preference signals instead of requiring every intermediate step to be written out.<br>
  [Paper](https://arxiv.org/abs/2411.04282) · [Code](https://github.com/SalesforceAIResearch/LaTRO)

- **[Uncovering Latent Chain of Thought Vectors in Language Models](https://arxiv.org/abs/2409.14026)**<br>
  Jason Zhang, Scott Viteri · *arXiv 2024*<br>
  Derives activation directions associated with chain-of-thought behavior and uses them to steer reasoning without a natural-language trigger.<br>
  [Paper](https://arxiv.org/abs/2409.14026)

- **[From Explicit CoT to Implicit CoT: Learning to Internalize CoT Step by Step](https://arxiv.org/abs/2405.14838)**<br>
  Yuntian Deng, Yejin Choi, Stuart Shieber · *arXiv 2024*<br>
  Progressively removes explicit reasoning steps during training so their function is absorbed into hidden computation.<br>
  [Paper](https://arxiv.org/abs/2405.14838) · [Code](https://github.com/da03/Internalize_CoT_Step_by_Step)

- **[Let’s Think Dot by Dot: Hidden Computation in Transformer Language Models](https://arxiv.org/abs/2404.15758)**<br>
  Jacob Pfau et al. · *COLM 2024*<br>
  Uses semantically empty filler tokens to expose additional Transformer computation without requiring a verbalized rationale.<br>
  [Paper](https://arxiv.org/abs/2404.15758) · [Code](https://github.com/JacobPfau/fillerTokens)

</details>

<details>
<summary><strong>2023</strong> · 1 paper</summary>

- **[Implicit Chain of Thought Reasoning via Knowledge Distillation](https://arxiv.org/abs/2311.01460)**<br>
  Yuntian Deng, Kiran Prasad, Roland Fernandez, Paul Smolensky, Vishrav Chaudhary, Stuart Shieber · *arXiv 2023*<br>
  An emulator learns by distillation to predict the teacher’s hidden states layer by layer, so the student can answer without generating a chain of thought.<br>
  [Paper](https://arxiv.org/abs/2311.01460) · [Code](https://github.com/da03/implicit_chain_of_thought)

</details>

[↑ Back to catalog](#complete-catalog)

<a id="sources"></a>

## Sources and selection

- Every paper link points to arXiv, OpenReview, an official proceedings page, or the authors’ project page.
- Code and model links are included only when an official author/project source could be identified.
- Dates refer to first public release; venues reflect the latest verified publication status in this snapshot.
- Summaries are original editorial notes, not copied abstracts.
- The core looped/recursive-Transformer track is searched for comprehensive coverage; the much larger broader latent-reasoning track is intentionally representative.
- Agent loops, repeated full-model API calls, and ordinary sequence recurrence without a direct latent-reasoning connection are out of core scope.

## Related projects

- **[OpenMythos](https://github.com/kyegomez/OpenMythos)** — a readable recurrent-depth Transformer in PyTorch: Prelude → shared `RecurrentBlock` → Coda, with LTI-stable state injection, per-pass LoRA, ACT halting, switchable MLA/GQA and fine-grained MoE. Chapter 5 of the tutorial reads its source line by line.

<a id="contributing"></a>

## Contributing

Missing a paper or found an error? [Suggest a paper](https://github.com/Mrkkew/Awesome-Loop-Transformers/issues/new?template=paper-suggestion.yml), [report a correction](https://github.com/Mrkkew/Awesome-Loop-Transformers/issues/new?template=correction.yml), or open a pull request using the [contribution guide](CONTRIBUTING.md). English and Chinese contributions are both welcome.

<a id="citation"></a>

## Citation

**Companion survey**

```bibtex
@misc{li2026loopedtransformersparameterefficiency,
    title = {Looped Transformers:
             From Parameter Efficiency to Inference-Time Scaling},
    author = {Yulin Li},
    year = {2026},
    eprint = {2612.21644},
    archivePrefix = {arXiv},
    primaryClass = {cs.CL},
    url = {https://arxiv.org/abs/2612.21644},
}
```

**Paper catalog**

```bibtex
@misc{li2026awesomelooptransformers,
    title = {Awesome Loop Transformers},
    author = {Yulin Li},
    year = {2026},
    url = {https://github.com/Mrkkew/Awesome-Loop-Transformers},
}
```

<a id="star-history"></a>

## Star history

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="public/star-history-dark.svg">
    <img alt="GitHub stars over time for Mrkkew/Awesome-Loop-Transformers, with the latest recorded count above the final point" src="public/star-history.svg">
  </picture>
</p>

---

CC BY 4.0 · Maintained by [Yulin Li](https://scholar.google.com/citations?user=XmxB9fIAAAAJ&hl=zh-CN) · Data source: [lib/papers.ts](lib/papers.ts) · Machine-readable export: [data/papers.json](data/papers.json) · [Citation](CITATION.cff)
