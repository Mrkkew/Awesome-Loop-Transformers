export type Lang = 'en' | 'zh';

export type Category =
  | 'Foundations & Theory'
  | 'Surveys & Overviews'
  | 'Architectures & Scaling'
  | 'Latent Reasoning'
  | 'Adaptive Compute'
  | 'Training & Analysis'
  | 'Systems & Applications'
  | 'Looped Vision, Diffusion & Multimodal'
  | 'Safety & Monitoring'
  | 'Broader Latent Reasoning';

export type Paper = {
  id: string;
  date: string;
  title: string;
  authors: string;
  venue: string;
  category: Category;
  tags: string[];
  summary: Record<Lang, string>;
  paper: string;
  code?: string;
  project?: string;
  foundation?: boolean;
};

export const categories: Category[] = [
  'Foundations & Theory',
  'Surveys & Overviews',
  'Architectures & Scaling',
  'Latent Reasoning',
  'Adaptive Compute',
  'Training & Analysis',
  'Systems & Applications',
  'Looped Vision, Diffusion & Multimodal',
  'Safety & Monitoring',
  'Broader Latent Reasoning',
];

export const categoryZh: Record<Category, string> = {
  'Foundations & Theory': '基础与理论',
  'Surveys & Overviews': '综述与总览',
  'Architectures & Scaling': '架构与扩展',
  'Latent Reasoning': '潜在推理',
  'Adaptive Compute': '自适应计算',
  'Training & Analysis': '训练与机制分析',
  'Systems & Applications': '系统与应用',
  'Looped Vision, Diffusion & Multimodal': '循环视觉、扩散与多模态',
  'Safety & Monitoring': '安全与监控',
  'Broader Latent Reasoning': '广义潜在推理',
};

export const papers: Paper[] = [
  {
    id: '1603.08983', date: '2016-03-29', title: 'Adaptive Computation Time for Recurrent Neural Networks', authors: 'Alex Graves', venue: 'arXiv 2016', category: 'Foundations & Theory', tags: ['halting', 'adaptive-depth'], foundation: true,
    summary: { en: 'Introduces a differentiable halting mechanism that lets recurrent models spend different amounts of computation on different inputs.', zh: '提出可微分的停止机制，使循环模型能够针对不同输入动态分配计算步数。' }, paper: 'https://arxiv.org/abs/1603.08983'
  },
  {
    id: '1807.03819', date: '2018-07-10', title: 'Universal Transformers', authors: 'Mostafa Dehghani et al.', venue: 'ICLR 2019', category: 'Foundations & Theory', tags: ['universal-transformer', 'weight-sharing', 'halting'], foundation: true,
    summary: { en: 'Establishes the canonical depth-recurrent Transformer: one shared transition repeatedly refines every token, optionally with adaptive halting.', zh: '奠定深度循环 Transformer 的经典形式：共享变换反复更新各 token，并可结合自适应停止。' }, paper: 'https://arxiv.org/abs/1807.03819', code: 'https://github.com/tensorflow/tensor2tensor'
  },
  {
    id: '1909.01377', date: '2019-09-03', title: 'Deep Equilibrium Models', authors: 'Shaojie Bai, J. Zico Kolter, Vladlen Koltun', venue: 'NeurIPS 2019', category: 'Foundations & Theory', tags: ['fixed-point', 'implicit-depth'], foundation: true,
    summary: { en: 'Treats infinitely deep weight-tied networks as fixed-point systems, providing an implicit-depth counterpart to explicitly unrolled loops.', zh: '把无限深的权重共享网络视为不动点系统，为显式展开循环提供隐式深度的对应框架。' }, paper: 'https://arxiv.org/abs/1909.01377', code: 'https://github.com/locuslab/deq'
  },
  {
    id: '2301.13196', date: '2023-01-30', title: 'Looped Transformers as Programmable Computers', authors: 'Angeliki Giannou et al.', venue: 'ICML 2023', category: 'Foundations & Theory', tags: ['programmability', 'algorithms'], foundation: true,
    summary: { en: 'Constructs constant-size Transformer blocks that execute iterative programs when looped, making the computational role of recurrent depth explicit.', zh: '构造可在循环中执行迭代程序的常数规模 Transformer 块，明确展示循环深度的计算能力。' }, paper: 'https://proceedings.mlr.press/v202/giannou23a.html', code: 'https://github.com/jysohn1108/Looped-Transformer'
  },
  {
    id: '2311.12424', date: '2023-11-21', title: 'Looped Transformers are Better at Learning Learning Algorithms', authors: 'Liu Yang et al.', venue: 'ICLR 2024', category: 'Foundations & Theory', tags: ['in-context-learning', 'optimization'], foundation: true,
    summary: { en: 'Shows that repeatedly applying a small shared Transformer can learn iterative in-context fitting algorithms with far fewer parameters than a deep untied model.', zh: '表明小型共享 Transformer 经多次循环后可以学习迭代式上下文拟合算法，并显著减少参数量。' }, paper: 'https://openreview.net/forum?id=HHbRxoDTxE', code: 'https://github.com/Leiay/looped_transformer'
  },
  {
    id: '2402.13572', date: '2024-02-21', title: 'AlgoFormer: An Efficient Transformer Framework with Algorithmic Structures', authors: 'Yihang Gao et al.', venue: 'TMLR 2025', category: 'Architectures & Scaling', tags: ['algorithmic-structure', 'prelude-loop-coda'],
    summary: { en: 'Combines task-specific pre- and post-processing blocks with a reusable middle block, injecting an iterative algorithmic prior into Transformer learning.', zh: '用任务相关的前后处理模块包围可复用的中间循环块，把迭代算法先验注入 Transformer。' }, paper: 'https://openreview.net/forum?id=oYP2Pd5aQt', code: 'https://github.com/chuanyang-Zheng/Algoformer'
  },
  {
    id: '2405.16039', date: '2024-05-25', title: 'MoEUT: Mixture-of-Experts Universal Transformers', authors: 'Róbert Csordás et al.', venue: 'NeurIPS 2024', category: 'Architectures & Scaling', tags: ['mixture-of-experts', 'language-modeling'],
    summary: { en: 'Adds sparse expert capacity and improved recurrent dynamics to Universal Transformers, narrowing the quality gap with standard language models.', zh: '在 Universal Transformer 中加入稀疏专家与改进的循环机制，缩小其与常规语言模型的性能差距。' }, paper: 'https://proceedings.neurips.cc/paper_files/paper/2024/hash/321387ba926b8e58d3591c0aeb52ffc2-Abstract-Conference.html', code: 'https://github.com/robertcsordas/moeut'
  },
  {
    id: '2409.15647', date: '2024-09-24', title: 'Looped Transformers for Length Generalization', authors: 'Ying Fan et al.', venue: 'ICLR 2025', category: 'Foundations & Theory', tags: ['length-generalization', 'algorithms', 'adaptive-depth'],
    summary: { en: 'Trains a decoder-only looped Transformer to match iteration count to problem length, enabling strong extrapolation on iterative algorithmic tasks.', zh: '训练解码器式循环 Transformer 让循环次数随问题长度变化，从而在迭代算法任务上获得更强的长度外推。' }, paper: 'https://openreview.net/forum?id=2edigk8yoU', code: 'https://github.com/UW-Madison-Lee-Lab/looped-tf'
  },
  {
    id: '2410.01405', date: '2024-10-02', title: 'On Expressive Power of Looped Transformers: Theoretical Analysis and Enhancement via Timestep Encoding', authors: 'Kevin Xu, Issei Sato', venue: 'ICML 2025', category: 'Foundations & Theory', tags: ['expressivity', 'timestep-encoding'],
    summary: { en: 'Derives approximation guarantees and a loop-specific limitation, then uses timestep-conditioned scaling to give repeated blocks distinct behavior.', zh: '推导循环 Transformer 的逼近保证与特有瓶颈，并用时间步条件调制让共享块在不同循环中产生差异化行为。' }, paper: 'https://proceedings.mlr.press/v267/xu25x.html', code: 'https://github.com/kevin671/tmlt'
  },
  {
    id: '2410.11268', date: '2024-10-15', title: 'Bypassing the Exponential Dependency: Looped Transformers Efficiently Learn In-context by Multi-step Gradient Descent', authors: 'Bo Chen et al.', venue: 'arXiv 2024', category: 'Foundations & Theory', tags: ['in-context-learning', 'gradient-descent'],
    summary: { en: 'Proves that linear looped Transformers can implement multi-step gradient descent for in-context learning without requiring exponentially many demonstrations.', zh: '证明线性循环 Transformer 能用多步梯度下降完成上下文学习，而不需要指数数量的示例。' }, paper: 'https://arxiv.org/abs/2410.11268'
  },
  {
    id: '2410.20672', date: '2024-10-28', title: 'Relaxed Recursive Transformers: Effective Parameter Sharing with Layer-wise LoRA', authors: 'Sangmin Bae et al.', venue: 'ICLR 2025', category: 'Architectures & Scaling', tags: ['layer-tying', 'lora', 'early-exit'],
    summary: { en: 'Folds pretrained Transformers into repeated blocks and restores depth-specific flexibility with small LoRA adapters, while motivating continuous depth-wise batching.', zh: '把预训练 Transformer 折叠为重复块，再用轻量 LoRA 恢复层间差异，并提出连续深度批处理的设想。' }, paper: 'https://openreview.net/forum?id=WwpYSOkkCt'
  },
  {
    id: '2502.05171', date: '2025-02-07', title: 'Scaling up Test-Time Compute with Latent Reasoning: A Recurrent Depth Approach', authors: 'Jonas Geiping et al.', venue: 'NeurIPS 2025', category: 'Latent Reasoning', tags: ['huginn', 'test-time-compute', 'pretraining'], foundation: true,
    summary: { en: 'Scales recurrent depth to a 3.5B-parameter, 800B-token language model and shows that extra test-time loops can improve reasoning without emitting more tokens.', zh: '把循环深度扩展到 35 亿参数、8000 亿 token 的语言模型，并显示增加测试时循环可在不生成更多 token 的情况下增强推理。' }, paper: 'https://arxiv.org/abs/2502.05171', code: 'https://github.com/seal-rg/recurrent-pretraining', project: 'https://huggingface.co/tomg-group-umd/huginn-0125'
  },
  {
    id: '2502.17416', date: '2025-02-24', title: 'Reasoning with Latent Thoughts: On the Power of Looped Transformers', authors: 'Nikunj Saunshi et al.', venue: 'ICLR 2025', category: 'Latent Reasoning', tags: ['latent-thoughts', 'chain-of-thought', 'theory'],
    summary: { en: 'Connects recurrence to latent multi-step reasoning theoretically and empirically, showing that effective depth can matter more than unique parameter depth.', zh: '从理论与实验上连接循环和隐空间多步推理，指出有效计算深度可能比独立参数层数更关键。' }, paper: 'https://openreview.net/forum?id=din0lGfZFd'
  },
  {
    id: '2505.19245', date: '2025-05-25', title: 'To CoT or To Loop? A Formal Comparison Between Chain-of-Thought and Looped Transformers', authors: 'Kevin Xu, Issei Sato', venue: 'arXiv 2025', category: 'Foundations & Theory', tags: ['chain-of-thought', 'complexity', 'parallelism'],
    summary: { en: 'Separates the strengths of the two compute axes: loops efficiently simulate parallel deterministic computation, while stochastic CoT favors some self-reducible problems.', zh: '形式化区分两种计算扩展方式：循环更擅长并行确定性计算，而随机 CoT 在部分自归约问题上更有优势。' }, paper: 'https://arxiv.org/abs/2505.19245'
  },
  {
    id: '2507.02199', date: '2025-07-02', title: 'Latent Chain-of-Thought? Decoding the Depth-Recurrent Transformer', authors: 'Wenquan Lu et al.', venue: 'COLM 2025 Workshop', category: 'Training & Analysis', tags: ['interpretability', 'huginn', 'probing'],
    summary: { en: 'Probes Huginn across recurrent steps to test whether its hidden-state trajectory behaves like a decodable latent chain of thought.', zh: '沿 Huginn 的循环步探测隐藏状态，检验其轨迹是否形成可解码的潜在思维链。' }, paper: 'https://openreview.net/forum?id=roIQdXMuEj', code: 'https://github.com/wenquanlu/huginn-latent-cot'
  },
  {
    id: '2507.07996', date: '2025-07-10', title: 'Skip a Layer or Loop it? Test-Time Depth Adaptation of Pretrained LLMs', authors: 'Ziyue Li, Yang Li, Tianyi Zhou', venue: 'arXiv 2025', category: 'Adaptive Compute', tags: ['pretrained-llm', 'layer-routing', 'test-time'],
    summary: { en: 'Studies inference-time layer skipping and repetition in pretrained LLMs, treating the existing stack as a flexible depth program rather than a fixed path.', zh: '研究预训练大模型在推理时跳过或重复层，把既有层栈视为可调整的深度程序而非固定路径。' }, paper: 'https://arxiv.org/abs/2507.07996'
  },
  {
    id: '2507.10524', date: '2025-07-14', title: 'Mixture-of-Recursions: Learning Dynamic Recursive Depths for Adaptive Token-Level Computation', authors: 'Sangmin Bae et al.', venue: 'NeurIPS 2025', category: 'Adaptive Compute', tags: ['token-routing', 'recursive-transformer', 'efficiency'],
    summary: { en: 'Routes each token to a learned recursion depth inside a shared Transformer stack, coupling parameter reuse with token-level sparse computation.', zh: '在共享 Transformer 层栈中为每个 token 学习递归深度，把参数复用与 token 级稀疏计算结合起来。' }, paper: 'https://arxiv.org/abs/2507.10524', code: 'https://github.com/raymin0223/mixture_of_recursions'
  },
  {
    id: '2509.23314', date: '2025-09-27', title: 'Two-Scale Latent Dynamics for Recurrent-Depth Transformers', authors: 'Francesco Pappone et al.', venue: 'arXiv 2025', category: 'Architectures & Scaling', tags: ['multi-timescale', 'dynamics'],
    summary: { en: 'Introduces fast and slow latent dynamics so a recurrent-depth model can separate local refinement from longer-horizon state evolution.', zh: '引入快慢两种隐状态动力学，让循环深度模型分离局部细化与长程状态演化。' }, paper: 'https://arxiv.org/abs/2509.23314'
  },
  {
    id: '2510.10089', date: '2025-10-11', title: 'What Makes Looped Transformers Perform Better Than Non-Recursive Ones', authors: 'Zixuan Gong et al.', venue: 'arXiv 2025', category: 'Training & Analysis', tags: ['optimization', 'loss-landscape', 'theory'],
    summary: { en: 'Uses loss-landscape geometry to explain an optimization advantage of recurrent attention and turns the analysis into a staged training strategy.', zh: '从损失景观几何解释循环注意力的优化优势，并据此提出分阶段训练方法。' }, paper: 'https://arxiv.org/abs/2510.10089'
  },
  {
    id: '2510.24824', date: '2025-10-28', title: 'Parallel Loop Transformer for Efficient Test-Time Computation Scaling', authors: 'Bohong Wu et al.', venue: 'arXiv 2025', category: 'Systems & Applications', tags: ['parallel-loops', 'kv-cache', 'latency'],
    summary: { en: 'Overlaps loop steps across tokens and combines first-loop KV sharing with gated sliding-window attention to reduce sequential latency and cache overhead.', zh: '通过跨 token 重叠执行循环步，并结合首轮 KV 共享与门控滑动窗口注意力，降低串行延迟与缓存开销。' }, paper: 'https://arxiv.org/abs/2510.24824'
  },
  {
    id: '2510.25741', date: '2025-10-29', title: 'Scaling Latent Reasoning via Looped Language Models', authors: 'Rui-Jie Zhu et al.', venue: 'arXiv 2025', category: 'Latent Reasoning', tags: ['ouro', 'pretraining', 'learned-depth'], foundation: true,
    summary: { en: 'Introduces Ouro, pretrained looped language models with entropy-regularized depth allocation, and studies recurrent depth as a distinct scaling direction.', zh: '提出 Ouro 预训练循环语言模型，以熵正则进行深度分配，并把循环深度作为独立的扩展维度研究。' }, paper: 'https://arxiv.org/abs/2510.25741', project: 'https://ouro-llm.github.io/'
  },
  {
    id: '2511.07384', date: '2025-11-10', title: 'Teaching Pretrained Language Models to Think Deeper with Retrofitted Recurrence', authors: 'Sean McLeish et al.', venue: 'arXiv 2025', category: 'Architectures & Scaling', tags: ['retrofit', 'continued-pretraining', 'depth-extrapolation'],
    summary: { en: 'Converts dense pretrained models into recurrent-depth models through continued training, testing how much loop behavior can be installed after pretraining.', zh: '通过继续训练把稠密预训练模型改造成循环深度模型，检验能否在预训练后补装循环推理能力。' }, paper: 'https://arxiv.org/abs/2511.07384', code: 'https://github.com/mcleish7/retrofitting-recurrence'
  },
  {
    id: '2511.08577', date: '2025-11-11', title: 'Think-at-Hard: Selective Latent Iterations to Improve Reasoning Language Models', authors: 'Tianyu Fu et al.', venue: 'ICML 2026', category: 'Adaptive Compute', tags: ['selective-compute', 'hard-token', 'routing'],
    summary: { en: 'Uses a lightweight decider to select hard tokens for additional latent iterations, with depth-aware LoRA and duo-causal attention supporting targeted refinement.', zh: '用轻量决策器为困难 token 选择额外的隐空间迭代，并结合深度感知 LoRA 与双因果注意力进行针对性细化。' }, paper: 'https://openreview.net/forum?id=eQaJSRZiGn', code: 'https://github.com/thu-nics/TaH'
  },
  {
    id: '2601.21582', date: '2026-01-29', title: 'Depth-Recurrent Attention Mixtures: Giving Latent Reasoning the Attention it Deserves', authors: 'Jonas Knupp et al.', venue: 'arXiv 2026', category: 'Architectures & Scaling', tags: ['attention-mixture', 'recurrent-depth'],
    summary: { en: 'Diversifies the attention transformations available across repeated depth while preserving a recurrent core.', zh: '在保留循环核心的同时，为不同重复深度提供更丰富的注意力变换。' }, paper: 'https://arxiv.org/abs/2601.21582'
  },
  {
    id: '2602.07845', date: '2026-02-08', title: 'Recurrent-Depth VLA: Implicit Test-Time Compute Scaling of Vision-Language-Action Models via Latent Iterative Reasoning', authors: 'Yalcin Tur et al.', venue: 'arXiv 2026', category: 'Systems & Applications', tags: ['vision-language-action', 'robotics', 'test-time-compute'],
    summary: { en: 'Applies recurrent-depth latent refinement to embodied vision-language-action policies so inference compute can scale without longer action traces.', zh: '把循环深度的隐空间细化用于视觉—语言—动作策略，使推理计算可扩展而无需生成更长动作轨迹。' }, paper: 'https://arxiv.org/abs/2602.07845', code: 'https://github.com/rd-vla/rd-vla', project: 'https://rd-vla.github.io/'
  },
  {
    id: '2602.08864', date: '2026-02-09', title: 'Understanding Dynamic Compute Allocation in Recurrent Transformers', authors: 'Ibraheem Muhammad Moosa et al.', venue: 'arXiv 2026', category: 'Training & Analysis', tags: ['dynamic-compute', 'token-complexity', 'length-extrapolation'],
    summary: { en: 'Uses controlled algorithmic tasks to measure whether learned token-wise depth tracks difficulty and whether the routing policy extrapolates.', zh: '用受控算法任务衡量 token 级动态深度是否对应难度，以及路由策略能否外推。' }, paper: 'https://arxiv.org/abs/2602.08864'
  },
  {
    id: '2602.09080', date: '2026-02-09', title: 'Looping Back to Move Forward: Recursive Transformers for Efficient and Flexible Large Multimodal Models', authors: 'Ruihan Xu et al.', venue: 'arXiv 2026', category: 'Systems & Applications', tags: ['multimodal', 'recursive-connector', 'anytime-prediction'],
    summary: { en: 'Builds a multimodal recursive Transformer with modality-aware state alignment and supervision that encourages quality to improve with each loop.', zh: '构建多模态递归 Transformer，通过模态感知的状态对齐和逐轮监督推动性能随循环改善。' }, paper: 'https://arxiv.org/abs/2602.09080'
  },
  {
    id: '2602.11451', date: '2026-02-11', title: 'LoopFormer: Elastic-Depth Looped Transformers for Latent Reasoning via Shortcut Modulation', authors: 'Ahmadreza Jeddi et al.', venue: 'ICLR 2026', category: 'Adaptive Compute', tags: ['elastic-depth', 'consistency', 'budget-control'],
    summary: { en: 'Trains loop trajectories of different lengths to agree, enabling one model to operate smoothly across inference budgets.', zh: '约束不同长度的循环轨迹保持一致，使同一模型能在多种推理预算下平滑工作。' }, paper: 'https://openreview.net/forum?id=RzYXb5YWBs', code: 'https://github.com/armenjeddi/loopformer', project: 'https://loopformer.github.io/'
  },
  {
    id: '2602.11698', date: '2026-02-12', title: 'SpiralFormer: Looped Transformers Can Learn Hierarchical Dependencies via Multi-Resolution Recursion', authors: 'Chengting Yu et al.', venue: 'arXiv 2026', category: 'Architectures & Scaling', tags: ['multi-resolution', 'hierarchy', 'compression'],
    summary: { en: 'Runs successive recurrences at multiple sequence resolutions, turning resolution into another axis for efficient hierarchical computation.', zh: '在多种序列分辨率上执行递归，把分辨率变成高效层次计算的新维度。' }, paper: 'https://arxiv.org/abs/2602.11698'
  },
  {
    id: '2603.01914', date: '2026-03-02', title: 'AdaPonderLM: Gated Pondering Language Models with Token-Wise Adaptive Depth', authors: 'Shixiang Song et al.', venue: 'arXiv 2026', category: 'Adaptive Compute', tags: ['gating', 'token-wise-depth', 'pondering'],
    summary: { en: 'Learns token-wise pondering gates so a shared language-model block can stop easy tokens early and continue refining harder ones.', zh: '学习 token 级思考门控，使共享语言模型块能让简单 token 提前停止、困难 token 继续细化。' }, paper: 'https://arxiv.org/abs/2603.01914'
  },
  {
    id: '2603.21676', date: '2026-03-23', title: 'Thinking Deeper, Not Longer: Depth-Recurrent Transformers for Compositional Generalization', authors: 'Hung-Hsuan Chen', venue: 'arXiv 2026', category: 'Latent Reasoning', tags: ['compositional-generalization', 'depth-extrapolation'],
    summary: { en: 'Tests whether recurrent latent depth, rather than longer decoded rationales, improves systematic composition outside the training distribution.', zh: '检验循环隐空间深度能否比更长的显式推理文本更好地提升分布外系统组合能力。' }, paper: 'https://arxiv.org/abs/2603.21676'
  },
  {
    id: '2604.11791', date: '2026-04-13', title: 'A Mechanistic Analysis of Looped Reasoning Language Models', authors: 'Hugh Blayney et al.', venue: 'arXiv 2026', category: 'Training & Analysis', tags: ['mechanistic-interpretability', 'fixed-points', 'dynamics'],
    summary: { en: 'Tracks representations through repeated blocks in models such as Ouro and Huginn, identifying recurring inference stages and convergence patterns.', zh: '跟踪 Ouro、Huginn 等模型的循环表示，识别反复出现的推理阶段与收敛模式。' }, paper: 'https://arxiv.org/abs/2604.11791'
  },
  {
    id: '2604.12946', date: '2026-04-14', title: 'Parcae: Scaling Laws For Stable Looped Language Models', authors: 'Hayden Prairie et al.', venue: 'ICLR 2026 LIT Workshop', category: 'Training & Analysis', tags: ['scaling-laws', 'stability', 'dynamical-systems'],
    summary: { en: 'Diagnoses residual instability through the loop’s dynamical system and constrains injection operators to obtain more predictable training and test-time scaling.', zh: '从循环动力系统角度诊断残差不稳定，并约束注入算子以获得更可预测的训练和测试时扩展。' }, paper: 'https://arxiv.org/abs/2604.12946'
  },
  {
    id: '2604.15259', date: '2026-04-16', title: 'Stability and Generalization in Looped Transformers', authors: 'Asher Labovich', venue: 'arXiv 2026', category: 'Foundations & Theory', tags: ['fixed-point', 'recall', 'generalization'],
    summary: { en: 'Characterizes how recall connections and normalization affect reachable, input-dependent fixed points and depth generalization.', zh: '刻画回忆连接与归一化如何影响可达、依赖输入的不动点及深度泛化。' }, paper: 'https://arxiv.org/abs/2604.15259', code: 'https://github.com/ashlab11/generalization'
  },
  {
    id: '2604.21106', date: '2026-04-22', title: 'How Much Is One Recurrence Worth? Iso-Depth Scaling Laws for Looped Language Models', authors: 'Kristian Schwethelm et al.', venue: 'arXiv 2026', category: 'Architectures & Scaling', tags: ['scaling-laws', 'iso-depth', 'parameter-efficiency'],
    summary: { en: 'Quantifies the quality value of a repeated layer relative to a unique layer under matched effective depth and training compute.', zh: '在匹配有效深度与训练计算的条件下，量化重复层相对于独立层的性能价值。' }, paper: 'https://arxiv.org/abs/2604.21106', code: 'https://github.com/kschwethelm/looped-lm-scaling'
  },
  {
    id: '2605.07721', date: '2026-05-08', title: 'Memory-Efficient Looped Transformer: Decoupling Compute from Memory in Looped Language Models', authors: 'Victor Conchello Vendrell et al.', venue: 'arXiv 2026', category: 'Systems & Applications', tags: ['memory', 'kv-cache', 'inference'],
    summary: { en: 'Redesigns recurrent inference so adding loop computation does not force proportional growth in stored intermediate state.', zh: '重构循环推理，使增加循环计算不再要求中间状态存储按比例增长。' }, paper: 'https://arxiv.org/abs/2605.07721'
  },
  {
    id: '2605.09165', date: '2026-05-09', title: 'Sparse Layers are Critical to Scaling Looped Language Models', authors: 'Ryan Lee et al.', venue: 'arXiv 2026', category: 'Architectures & Scaling', tags: ['sparse-layers', 'mixture-of-experts', 'early-exit'],
    summary: { en: 'Finds that adding sparse capacity is especially important when scaling recurrent language models, improving their quality–memory trade-off and exit behavior.', zh: '发现稀疏容量对循环语言模型扩展尤为关键，可改善质量—内存权衡及提前退出表现。' }, paper: 'https://arxiv.org/abs/2605.09165'
  },
  {
    id: '2605.11011', date: '2026-05-10', title: 'LoopUS: Recasting Pretrained LLMs into Looped Latent Refinement Models', authors: 'Taekhyun Park et al.', venue: 'arXiv 2026', category: 'Architectures & Scaling', tags: ['retrofit', 'latent-refinement', 'pretrained-llm'],
    summary: { en: 'Transforms an existing pretrained LLM into a looped latent-refinement model instead of training recurrent depth entirely from scratch.', zh: '把现有预训练大模型改造成循环隐空间细化模型，避免完全从头训练循环深度。' }, paper: 'https://arxiv.org/abs/2605.11011', code: 'https://github.com/Thrillcrazyer/LoopUS', project: 'https://thrillcrazyer.github.io/LoopUS'
  },
  {
    id: '2605.18797', date: '2026-05-11', title: 'Simply Stabilizing the Loop via Fully Looped Transformer', authors: 'Rao Fu et al.', venue: 'arXiv 2026', category: 'Training & Analysis', tags: ['stability', 'full-loop', 'normalization'],
    summary: { en: 'Studies a fully recurrent design and a simplified stabilization recipe intended to avoid fragile partial-loop dynamics.', zh: '研究全循环架构与简化稳定方案，旨在规避部分循环设计中的脆弱动力学。' }, paper: 'https://arxiv.org/abs/2605.18797', code: 'https://github.com/FuRuF-11/FullyLoopedTransformer'
  },
  {
    id: '2605.20670', date: '2026-05-20', title: 'LT2: Linear-Time Looped Transformers', authors: 'Chunyuan Deng et al.', venue: 'arXiv 2026', category: 'Systems & Applications', tags: ['linear-attention', 'efficiency', 'language-modeling'],
    summary: { en: 'Combines recurrent depth with linear-time sequence mixing to prevent long-context attention cost from multiplying across loops.', zh: '把循环深度与线性时间序列混合结合，避免长上下文注意力开销随循环次数成倍增加。' }, paper: 'https://arxiv.org/abs/2605.20670'
  },
  {
    id: '2605.23872', date: '2026-05-22', title: 'Training-Free Looped Transformers', authors: 'Lizhang Chen et al.', venue: 'arXiv 2026', category: 'Systems & Applications', tags: ['training-free', 'ode', 'pretrained-llm'],
    summary: { en: 'Loops frozen mid-stack layers at inference as damped numerical refinement steps, showing that useful recurrence can sometimes be added without training.', zh: '在推理时把冻结的中间层作为阻尼数值细化步骤循环，显示某些循环能力可在无需训练时加入。' }, paper: 'https://arxiv.org/abs/2605.23872'
  },
  {
    id: '2605.26733', date: '2026-05-26', title: 'Stabilizing Recurrent Dynamics for Test-Time Scalable Latent Reasoning in Looped Language Models', authors: 'Xiao-Wen Yang et al.', venue: 'ICML 2026', category: 'Training & Analysis', tags: ['spectral-regularization', 'test-time-depth', 'stability'],
    summary: { en: 'Regularizes the loop Jacobian while sampling depths during training, targeting stable improvement when inference uses more iterations than training.', zh: '在训练中采样循环深度并正则化循环 Jacobian，目标是在推理循环超过训练范围时仍能稳定提升。' }, paper: 'https://arxiv.org/abs/2605.26733', code: 'https://github.com/njuyxw/STARS'
  },
  {
    id: '2606.04438', date: '2026-06-03', title: 'LoopMoE: Unifying Iterative Computation with Mixture-of-Experts for Language Modeling', authors: 'Wenkai Chen et al.', venue: 'arXiv 2026', category: 'Architectures & Scaling', tags: ['mixture-of-experts', 'routing', 'scaling'],
    summary: { en: 'Couples repeated shared computation with sparse expert routing, seeking both iterative refinement and expandable parameter capacity.', zh: '把共享计算的重复迭代与稀疏专家路由结合，同时追求迭代细化与可扩展参数容量。' }, paper: 'https://arxiv.org/abs/2606.04438'
  },
  {
    id: '2606.06574', date: '2026-06-04', title: 'Skip a Layer or Loop It? Learning Program-of-Layers in LLMs', authors: 'Ziyue Li, Yang Li, Tianyi Zhou', venue: 'ICML 2026', category: 'Adaptive Compute', tags: ['program-of-layers', 'routing', 'pretrained-llm'],
    summary: { en: 'Learns input-conditioned programs that can traverse, skip, or revisit modules from a pretrained Transformer stack.', zh: '学习由输入条件决定的层程序，可在预训练 Transformer 层栈中顺序执行、跳过或回访模块。' }, paper: 'https://arxiv.org/abs/2606.06574', code: 'https://github.com/tianyi-lab/PoLar'
  },
  {
    id: 'loopcoder-2026', date: '2026-07-01', title: 'LoopCoder: Scaling Code Intelligence via Looped Language Models', authors: 'Jian Yang et al.', venue: 'Findings of ACL 2026', category: 'Systems & Applications', tags: ['code', 'pretraining', 'large-scale'],
    summary: { en: 'Scales looped pretraining and post-training to a 40B-total/8B-active coding model, using dense-to-loop initialization for stability.', zh: '把循环式预训练与后训练扩展到总参数 400 亿、激活参数 80 亿的代码模型，并用稠密到循环初始化增强稳定性。' }, paper: 'https://aclanthology.org/2026.findings-acl.796/', code: 'https://github.com/CSJianYang/LoopCoder'
  },
  {
    id: '2606.18023', date: '2026-06-16', title: 'LoopCoder-v2: Only Loop Once for Efficient Test-Time Computation Scaling', authors: 'Jian Yang et al.', venue: 'arXiv 2026', category: 'Systems & Applications', tags: ['code', 'parallel-loop', 'loop-count'],
    summary: { en: 'Compares parallel-loop counts at 7B scale and finds a non-monotonic trade-off: one repeated pass captures most gains before positional mismatch dominates.', zh: '在 70 亿规模比较并行循环次数，发现收益并不单调：一次重复已获得主要提升，更多循环会受位置错配影响。' }, paper: 'https://arxiv.org/abs/2606.18023', code: 'https://github.com/CSJianYang/LoopCoder'
  },
  {
    id: '2606.18206', date: '2026-06-16', title: 'Fixed-Point Reasoners: Stable and Adaptive Deep Looped Transformers', authors: 'Sajad Movahedi et al.', venue: 'arXiv 2026', category: 'Adaptive Compute', tags: ['fixed-point', 'adaptive-depth', 'reasoning'],
    summary: { en: 'Trains deep looped Transformers around stable attractors so inference can stop by convergence rather than a fixed iteration count.', zh: '围绕稳定吸引子训练深循环 Transformer，使推理可依据收敛而非固定迭代次数停止。' }, paper: 'https://arxiv.org/abs/2606.18206', code: 'https://github.com/nilskiKonjIzDunava/fprm'
  },
  {
    id: '2606.18524', date: '2026-06-16', title: 'On the Residual Scaling of Looped Transformers: Stability and Transferability', authors: 'Shaowen Wang et al.', venue: 'arXiv 2026', category: 'Training & Analysis', tags: ['residual-scaling', 'stability', 'hyperparameter-transfer'],
    summary: { en: 'Shows that correlated reuse changes residual-growth laws and derives loop-aware scaling that supports stable depth and hyperparameter transfer.', zh: '指出权重重复造成的相关更新会改变残差增长规律，并推导支持稳定深度与超参数迁移的循环感知缩放。' }, paper: 'https://arxiv.org/abs/2606.18524'
  },
  {
    id: '2606.29983', date: '2026-06-29', title: 'Stabilizing Extrapolation in Looped Transformers via Learned Stochastic Stopping', authors: 'Hsun-Yu Kuo et al.', venue: 'arXiv 2026', category: 'Adaptive Compute', tags: ['stochastic-stopping', 'length-generalization', 'halting'],
    summary: { en: 'Randomizes supervised stopping depth and learns when to halt, reducing sensitivity to a single training horizon on length-generalization tasks.', zh: '随机化训练监督的停止深度并学习何时停止，降低长度泛化对单一训练循环数的敏感性。' }, paper: 'https://arxiv.org/abs/2606.29983'
  },
  {
    id: '2606.31779', date: '2026-06-30', title: 'Bridging the Gap Between Latent and Explicit Reasoning with Looped Transformers', authors: 'Ying Fan, Anej Svete, Kangwook Lee', venue: 'arXiv 2026', category: 'Latent Reasoning', tags: ['lotus', 'latent-cot', 'parallel-supervision'],
    summary: { en: 'LOTUS supervises parallel latent slots against explicit reasoning steps, bringing latent looped reasoning closer to chain-of-thought quality with lower thought latency.', zh: 'LOTUS 用显式推理步骤并行监督潜变量，使循环隐推理更接近 CoT 质量，同时降低思考阶段延迟。' }, paper: 'https://arxiv.org/abs/2606.31779'
  },
  {
    id: '2607.13491', date: '2026-07-15', title: 'DeepLoop: Depth Scaling for Looped Transformers', authors: 'Shuzhen Li et al.', venue: 'arXiv 2026', category: 'Training & Analysis', tags: ['residual-scaling', 'post-layernorm', 'deep-training'],
    summary: { en: 'Derives residual initialization rules based on how often shared parameters are revisited, stabilizing deeply unrolled post-LN Transformers.', zh: '依据共享参数被访问的次数推导残差初始化规则，稳定深度展开的 Post-LN 循环 Transformer。' }, paper: 'https://arxiv.org/abs/2607.13491', code: 'https://github.com/lszshu/DeepLoop'
  },
  {
    id: '2607.15456', date: '2026-07-16', title: 'Looped Latent Attention: Cross-Loop KV Compression for Looped Transformers', authors: "James O'Neill, Fergal Reid", venue: 'arXiv 2026', category: 'Systems & Applications', tags: ['kv-compression', 'long-context', 'inference'],
    summary: { en: 'Compresses the trajectory of keys and values across loop iterations into a compact latent representation for higher serving capacity.', zh: '把不同循环中的 K/V 轨迹压缩到紧凑隐表示中，以提高循环模型的服务容量。' }, paper: 'https://arxiv.org/abs/2607.15456'
  },
  {
    id: '2607.16051', date: '2026-07-17', title: 'Loop the Loopies!', authors: 'Zitian Gao et al.', venue: 'arXiv 2026', category: 'Architectures & Scaling', tags: ['mixture-of-experts', 'compute-matching', 'large-scale'],
    summary: { en: 'Develops a large-scale looped MoE recipe that reinvests parameter-memory savings while comparing against compute-matched sparse baselines.', zh: '提出大规模循环 MoE 配方，把参数内存节省重新投入训练，并与计算匹配的稀疏基线比较。' }, paper: 'https://arxiv.org/abs/2607.16051'
  },
  {
    id: '2608.03624', date: '2026-08-04', title: 'LoopMTP: A Looped Transformer Guided by Latent Multi-Token Prediction', authors: 'Behzad Shomali et al.', venue: 'arXiv 2026', category: 'Training & Analysis', tags: ['multi-token-prediction', 'intermediate-supervision', 'overthinking'],
    summary: { en: 'Aligns each loop state with progressively farther future tokens, adding dense guidance intended to reduce undirected refinement and overthinking.', zh: '让每轮状态对齐更远的未来 token，以密集监督减少无方向的隐状态细化与过度思考。' }, paper: 'https://arxiv.org/abs/2608.03624'
  },
  {
    id: '2608.09444', date: '2026-08-10', title: 'Depth-Adaptive Inference of Looped Language Models via Continuous Depth Batching', authors: 'Kristian Schwethelm et al.', venue: 'arXiv 2026', category: 'Systems & Applications', tags: ['continuous-batching', 'early-exit', 'serving'],
    summary: { en: 'Turns variable recurrent depth into a serving primitive by continuously batching examples that enter and leave at different loop counts.', zh: '把可变循环深度变成服务系统原语，持续批处理在不同循环次数进入和退出的样本。' }, paper: 'https://arxiv.org/abs/2608.09444'
  },
  {
    id: '2608.15062', date: '2026-08-15', title: 'Gated Recurrent Transformers: Expressive Depth through Recurrent Modulation', authors: 'Amr Hegazy et al.', venue: 'arXiv 2026', category: 'Architectures & Scaling', tags: ['gating', 'modulation', 'parameter-efficiency'],
    summary: { en: 'Modulates a shared recurrent core with a learned update gate and fresh noise, allowing repeated applications to specialize by step.', zh: '用学习到的更新门和逐步噪声调制共享循环核心，使同一模块在不同循环中形成专门化。' }, paper: 'https://arxiv.org/abs/2608.15062'
  },
  {
    id: '2608.17981', date: '2026-08-18', title: 'Recirculation', authors: 'Michael C. Mozer et al.', venue: 'arXiv 2026', category: 'Systems & Applications', tags: ['training-free', 'state-tracking', 'prefill'],
    summary: { en: 'Adds a distinct inference-time recurrence to frozen foundation models during prefill, targeting belief-state tracking without generation-time latency.', zh: '在冻结基础模型的预填充阶段加入一种不同于常规深度循环的递归，改善信念状态跟踪且不增加生成阶段延迟。' }, paper: 'https://arxiv.org/abs/2608.17981'
  },
  {
    id: '2608.18171', date: '2026-08-17', title: 'Looped Language Models Improve Compositional Tool Calling', authors: 'Andrei Cristian Popescu et al.', venue: 'arXiv 2026', category: 'Systems & Applications', tags: ['tool-use', 'composition', 'agents'],
    summary: { en: 'Evaluates recurrent depth on tool-use tasks and finds its clearest gains when calls have compositional or dependency structure.', zh: '在工具调用任务上评估循环深度，发现其收益主要出现在具有组合或依赖结构的调用中。' }, paper: 'https://arxiv.org/abs/2608.18171'
  },
  {
    id: '2608.18222', date: '2026-08-18', title: 'Think Shallow, Solve Deep: Controlling Recurrent Dynamics for Reliable Test-Time Depth', authors: 'Ivan Viakhirev et al.', venue: 'arXiv 2026', category: 'Training & Analysis', tags: ['depth-extrapolation', 'fixed-point-objective', 'dynamics'],
    summary: { en: 'Classifies recurrent dynamics and introduces a terminal fixed-point objective to make extra test-time depth safer and more reliable.', zh: '分类循环动力学，并引入终端不动点目标，使额外测试时深度更安全可靠。' }, paper: 'https://arxiv.org/abs/2608.18222'
  },
  {
    id: '2608.18230', date: '2026-08-18', title: 'Allocating Recurrent Compute in Looped Language Models', authors: 'Ruhai Lin et al.', venue: 'arXiv 2026', category: 'Architectures & Scaling', tags: ['mixer-loop', 'ffn', 'compute-allocation'],
    summary: { en: 'Asks which sublayer should recur and finds that repeatedly applying the sequence mixer can retain much of the loop benefit without repeating every FFN.', zh: '追问究竟哪些子层应循环，发现只重复序列混合器可保留大量循环收益，而无需每轮都执行 FFN。' }, paper: 'https://arxiv.org/abs/2608.18230'
  },
  {
    id: '2609.01343', date: '2026-09-01', title: 'SMELT: Scaling Laws for Compute-Matched MoE Looped Transformers', authors: 'Shaowen Wang et al.', venue: 'arXiv 2026', category: 'Architectures & Scaling', tags: ['mixture-of-experts', 'compute-matching', 'scaling-laws'],
    summary: { en: 'Evaluates looped MoE models while jointly matching FLOPs, non-embedding parameters, and KV cache, separating architectural effects from extra compute.', zh: '在同时匹配 FLOPs、非嵌入参数量和 KV 缓存的条件下评估循环 MoE，区分架构收益与额外计算收益。' }, paper: 'https://arxiv.org/abs/2609.01343'
  },
  {
    id: '2402.01107', date: '2024-02-02', title: 'Simulation of Graph Algorithms with Looped Transformers', authors: 'Artur Back de Luca, Kimon Fountoulakis', venue: 'arXiv 2024', category: 'Foundations & Theory', tags: ['graph-algorithms', 'programmability', 'turing-completeness'],
    summary: { en: 'Constructs looped Transformers that execute shortest-path, traversal, and connectivity algorithms on arbitrary-size graphs, while making finite-precision limits explicit.', zh: '构造可在任意规模图上执行最短路、遍历和连通性算法的循环 Transformer，并明确讨论有限精度带来的限制。' }, paper: 'https://arxiv.org/abs/2402.01107', code: 'https://github.com/watcl-lab/graphalgosimulation'
  },
  {
    id: '2410.08292', date: '2024-10-10', title: 'Can Looped Transformers Learn to Implement Multi-step Gradient Descent for In-context Learning?', authors: 'Khashayar Gatmiry et al.', venue: 'arXiv 2024', category: 'Foundations & Theory', tags: ['in-context-learning', 'gradient-descent', 'learnability'],
    summary: { en: 'Moves beyond construction results by analyzing optimization: population-risk minimizers and gradient flow learn a data-adapted multi-step preconditioned gradient method.', zh: '从可表达性推进到可学习性分析：总体风险最优解与梯度流会学习适应数据分布的多步预条件梯度法。' }, paper: 'https://arxiv.org/abs/2410.08292'
  },
  {
    id: '2502.21212', date: '2025-02-28', title: 'Transformers Learn to Implement Multi-step Gradient Descent with Chain of Thought', authors: 'Jianhao Huang, Zixuan Wang, Jason D. Lee', venue: 'arXiv 2025', category: 'Foundations & Theory', tags: ['chain-of-thought', 'gradient-descent', 'in-context-learning'],
    summary: { en: 'Analyzes how CoT training induces multi-step in-context gradient descent and uses the same tools to show a performance gain from looping.', zh: '分析 CoT 训练如何诱导多步上下文梯度下降，并用同一套理论工具说明循环带来的性能提升。' }, paper: 'https://arxiv.org/abs/2502.21212'
  },
  {
    id: '2503.03961', date: '2025-03-05', title: 'A Little Depth Goes a Long Way: The Expressive Power of Log-Depth Transformers', authors: 'William Merrill, Ashish Sabharwal', venue: 'ICLR 2025', category: 'Foundations & Theory', tags: ['log-depth', 'formal-languages', 'graph-connectivity'],
    summary: { en: 'Shows that a universally shared block unrolled only logarithmically with input length can recognize regular languages and solve graph connectivity beyond fixed-depth limits.', zh: '证明共享模块只需随输入长度对数级展开，就能识别正则语言并解决超出固定深度能力边界的图连通问题。' }, paper: 'https://openreview.net/forum?id=njycONK0JG'
  },
  {
    id: '2606.00605', date: '2026-05-30', title: 'Looped Transformers with Layer Normalization Provably Learn the Power Method', authors: 'Lyumin Wu, Chenyang Zhang, Yuan Cao', venue: 'arXiv 2026', category: 'Foundations & Theory', tags: ['layer-normalization', 'power-method', 'implicit-bias'],
    summary: { en: 'Proves that gradient descent selects a looped, layer-normalized solution implementing one power iteration per attention application.', zh: '证明梯度下降会选择一种带 LayerNorm 的循环解，使每次注意力调用对应一次幂迭代。' }, paper: 'https://arxiv.org/abs/2606.00605'
  },
  {
    id: '2311.01460', date: '2023-11-02', title: 'Implicit Chain of Thought Reasoning via Knowledge Distillation', authors: 'Yuntian Deng, Kiran Prasad, Roland Fernandez, Paul Smolensky, Vishrav Chaudhary, Stuart Shieber', venue: 'arXiv 2023', category: 'Broader Latent Reasoning', tags: ['implicit-cot', 'knowledge-distillation', 'broader-scope'],
    summary: { en: 'An emulator learns by distillation to predict the teacher’s hidden states layer by layer, so the student can answer without generating a chain of thought.', zh: '模拟器通过蒸馏学会逐层预测教师模型生成思维链时的隐藏状态，学生模型据此直接作答。' }, paper: 'https://arxiv.org/abs/2311.01460', code: 'https://github.com/da03/implicit_chain_of_thought'
  },
  {
    id: '2404.15758', date: '2024-04-24', title: "Let’s Think Dot by Dot: Hidden Computation in Transformer Language Models", authors: 'Jacob Pfau et al.', venue: 'COLM 2024', category: 'Broader Latent Reasoning', tags: ['filler-tokens', 'hidden-computation', 'broader-scope'],
    summary: { en: 'Uses semantically empty filler tokens to expose additional Transformer computation without requiring a verbalized rationale.', zh: '使用语义为空的填充 token 为 Transformer 提供额外计算步，而无需生成语言化推理过程。' }, paper: 'https://arxiv.org/abs/2404.15758', code: 'https://github.com/JacobPfau/fillerTokens'
  },
  {
    id: '2405.14838', date: '2024-05-23', title: 'From Explicit CoT to Implicit CoT: Learning to Internalize CoT Step by Step', authors: 'Yuntian Deng, Yejin Choi, Stuart Shieber', venue: 'arXiv 2024', category: 'Broader Latent Reasoning', tags: ['implicit-cot', 'internalization', 'broader-scope'],
    summary: { en: 'Progressively removes explicit reasoning steps during training so their function is absorbed into hidden computation.', zh: '在训练中逐步移除显式推理步骤，使其功能被模型内部的隐式计算吸收。' }, paper: 'https://arxiv.org/abs/2405.14838', code: 'https://github.com/da03/Internalize_CoT_Step_by_Step'
  },
  {
    id: '2409.14026', date: '2024-09-21', title: 'Uncovering Latent Chain of Thought Vectors in Language Models', authors: 'Jason Zhang, Scott Viteri', venue: 'arXiv 2024', category: 'Broader Latent Reasoning', tags: ['steering-vectors', 'latent-cot', 'broader-scope'],
    summary: { en: 'Derives activation directions associated with chain-of-thought behavior and uses them to steer reasoning without a natural-language trigger.', zh: '提取与思维链行为相关的激活方向，并用它在不依赖自然语言提示的情况下引导推理。' }, paper: 'https://arxiv.org/abs/2409.14026'
  },
  {
    id: '2411.04282', date: '2024-11-06', title: 'Language Models are Hidden Reasoners: Unlocking Latent Reasoning Capabilities via Self-Rewarding', authors: 'Zayne Sprague et al.', venue: 'arXiv 2024', category: 'Broader Latent Reasoning', tags: ['self-reward', 'hidden-reasoning', 'broader-scope'],
    summary: { en: 'Optimizes hidden reasoning behavior with self-generated preference signals instead of requiring every intermediate step to be written out.', zh: '利用模型自生成的偏好信号优化隐式推理行为，而不要求把每个中间步骤写出来。' }, paper: 'https://arxiv.org/abs/2411.04282', code: 'https://github.com/SalesforceAIResearch/LaTRO'
  },
  {
    id: '2412.06769', date: '2024-12-09', title: 'Training Large Language Models to Reason in a Continuous Latent Space', authors: 'Shibo Hao et al.', venue: 'COLM 2025', category: 'Broader Latent Reasoning', tags: ['coconut', 'continuous-thought', 'broader-scope'], foundation: true,
    summary: { en: 'Coconut feeds a generated hidden state back as the next input embedding, creating a continuous chain of thought that can represent multiple candidate paths.', zh: 'Coconut 把生成的隐藏状态直接作为下一步输入嵌入，形成可同时承载多个候选路径的连续思维链。' }, paper: 'https://arxiv.org/abs/2412.06769', code: 'https://github.com/facebookresearch/coconut'
  },
  {
    id: '2412.13171', date: '2024-12-17', title: 'Compressed Chain of Thought: Efficient Reasoning through Dense Representations', authors: 'Zhiyuan Deng et al.', venue: 'arXiv 2024', category: 'Broader Latent Reasoning', tags: ['compressed-cot', 'dense-representations', 'broader-scope'],
    summary: { en: 'Compresses longer textual reasoning traces into fewer dense representations to reduce autoregressive reasoning cost.', zh: '把较长的文本推理轨迹压缩成更少的稠密表示，以降低自回归推理成本。' }, paper: 'https://arxiv.org/abs/2412.13171'
  },
  {
    id: '2501.19201', date: '2025-01-31', title: 'Efficient Reasoning with Hidden Thinking', authors: 'Huanjin Yao et al.', venue: 'arXiv 2025', category: 'Broader Latent Reasoning', tags: ['hidden-thinking', 'compression', 'broader-scope'],
    summary: { en: 'Learns compact hidden reasoning states that replace portions of an explicit chain while retaining answer quality.', zh: '学习紧凑的隐藏推理状态，替代部分显式思维链并尽量保持答案质量。' }, paper: 'https://arxiv.org/abs/2501.19201', code: 'https://github.com/shawnricecake/Heima'
  },
  {
    id: '2502.03275', date: '2025-02-05', title: 'Token Assorted: Mixing Latent and Text Tokens for Improved Language Model Reasoning', authors: 'Jiaxin Huang et al.', venue: 'ICML 2025', category: 'Broader Latent Reasoning', tags: ['hybrid-reasoning', 'latent-tokens', 'broader-scope'],
    summary: { en: 'Interleaves continuous latent tokens with ordinary text tokens, exploring a hybrid medium between silent and explicit reasoning.', zh: '交错使用连续潜 token 与普通文本 token，探索静默推理和显式推理之间的混合媒介。' }, paper: 'https://arxiv.org/abs/2502.03275'
  },
  {
    id: '2502.21074', date: '2025-02-28', title: 'CODI: Compressing Chain-of-Thought into Continuous Space via Self-Distillation', authors: 'Zhengyu Chen et al.', venue: 'arXiv 2025', category: 'Broader Latent Reasoning', tags: ['self-distillation', 'continuous-cot', 'broader-scope'],
    summary: { en: 'Self-distills explicit rationales into continuous hidden trajectories so the model can reason with fewer decoded tokens.', zh: '通过自蒸馏把显式推理压入连续隐藏轨迹，使模型用更少的解码 token 完成推理。' }, paper: 'https://arxiv.org/abs/2502.21074', code: 'https://github.com/zhenyi4/codi'
  },
  {
    id: '2505.15778', date: '2025-05-21', title: 'Soft Thinking: Unlocking the Reasoning Potential of LLMs in Continuous Concept Space', authors: 'Yuhui Xu et al.', venue: 'arXiv 2025', category: 'Broader Latent Reasoning', tags: ['soft-thinking', 'concept-space', 'broader-scope'],
    summary: { en: 'Propagates soft vocabulary distributions as continuous concept representations instead of committing to a single discrete reasoning token.', zh: '把词表上的软分布作为连续概念表示传递，避免每一步都过早确定为单个离散推理 token。' }, paper: 'https://arxiv.org/abs/2505.15778', code: 'https://github.com/eric-ai-lab/Soft-Thinking'
  },
  {
    id: '2505.18454', date: '2025-05-24', title: 'Hybrid Latent Reasoning via Reinforcement Learning', authors: 'Zhenrui Yue et al.', venue: 'NeurIPS 2025', category: 'Broader Latent Reasoning', tags: ['reinforcement-learning', 'hybrid-reasoning', 'broader-scope'],
    summary: { en: 'Uses reinforcement learning to combine sampled tokens with prior hidden states, preserving discrete generation while introducing latent computation.', zh: '用强化学习融合采样 token 和先前隐藏状态，在保留离散生成的同时引入隐空间计算。' }, paper: 'https://arxiv.org/abs/2505.18454', code: 'https://github.com/Yueeeeeeee/HRPO'
  },
  {
    id: '2505.20674', date: '2025-05-27', title: 'PonderLM: Pretraining Language Models to Ponder in Continuous Space', authors: 'Boyi Zeng et al.', venue: 'ICLR 2026', category: 'Broader Latent Reasoning', tags: ['pondering', 'pretraining', 'broader-scope'],
    summary: { en: 'Learns continuous pondering during pretraining by feeding a probability-weighted sum of token embeddings back into additional forward passes before emitting a token.', zh: '在预训练中学习连续思考，将预测分布加权得到的 token 嵌入回送模型，在输出 token 前执行额外的前向计算。' }, paper: 'https://arxiv.org/abs/2505.20674', code: 'https://github.com/LUMIA-Group/PonderingLM'
  },
  {
    id: '2506.18582', date: '2025-06-23', title: 'Parallel Continuous Chain-of-Thought with Jacobi Iteration', authors: 'Zhenyu Zhang et al.', venue: 'arXiv 2025', category: 'Broader Latent Reasoning', tags: ['parallel-reasoning', 'jacobi', 'broader-scope'],
    summary: { en: 'Uses Jacobi-style updates to refine multiple continuous thought positions in parallel rather than generating a serial rationale.', zh: '使用 Jacobi 式更新并行细化多个连续思维位置，而不是串行生成推理文本。' }, paper: 'https://arxiv.org/abs/2506.18582', code: 'https://github.com/whyNLP/PCCoT'
  },
  {
    id: '2506.21734', date: '2025-06-26', title: 'Hierarchical Reasoning Model', authors: 'Guan Wang et al.', venue: 'arXiv 2025', category: 'Broader Latent Reasoning', tags: ['hrm', 'hierarchical-recurrence', 'broader-scope'], foundation: true,
    summary: { en: 'Uses two recurrent modules operating at different timescales to solve difficult symbolic tasks with a compact non-Transformer reasoner.', zh: '使用工作在不同时间尺度的两个循环模块，以紧凑的非 Transformer 推理器解决高难符号任务。' }, paper: 'https://arxiv.org/abs/2506.21734', code: 'https://github.com/sapientinc/HRM'
  },
  {
    id: '2507.06203', date: '2025-07-08', title: 'A Survey on Latent Reasoning', authors: 'Rui-Jie Zhu et al.', venue: 'arXiv 2025', category: 'Surveys & Overviews', tags: ['survey', 'taxonomy', 'broader-scope'],
    summary: { en: 'Surveys activation recurrence, hidden-state propagation, compressed reasoning, and implicit-depth approaches across the broader latent-reasoning landscape.', zh: '系统梳理激活循环、隐藏状态传递、压缩推理与隐式深度等更广泛的潜在推理路线。' }, paper: 'https://arxiv.org/abs/2507.06203', code: 'https://github.com/multimodal-art-projection/LatentCoT-Horizon'
  },
  {
    id: '2508.00574', date: '2025-08-01', title: 'SynAdapt: Learning Adaptive Reasoning in Large Language Models via Synthetic Continuous Chain-of-Thought', authors: 'Jianwei Wang et al.', venue: 'arXiv 2025', category: 'Broader Latent Reasoning', tags: ['adaptive-reasoning', 'synthetic-targets', 'broader-scope'],
    summary: { en: 'Creates synthetic continuous-thought targets and invokes additional reasoning only when a learned difficulty signal marks an example as hard.', zh: '构造合成连续思维监督目标，并仅在学习到的难度信号判定问题较难时追加推理。' }, paper: 'https://arxiv.org/abs/2508.00574'
  },
  {
    id: '2509.20317', date: '2025-09-24', title: 'SIM-CoT: Supervised Implicit Chain-of-Thought', authors: 'InternLM Team', venue: 'arXiv 2025', category: 'Broader Latent Reasoning', tags: ['supervised-learning', 'implicit-cot', 'broader-scope'],
    summary: { en: 'Trains implicit reasoning states with supervision derived from explicit chain-of-thought trajectories.', zh: '利用显式思维链轨迹派生的监督信号训练隐式推理状态。' }, paper: 'https://arxiv.org/abs/2509.20317', code: 'https://github.com/InternLM/SIM-CoT'
  },
  {
    id: '2510.04871', date: '2025-10-06', title: 'Less is More: Recursive Reasoning with Tiny Networks', authors: 'Alexia Jolicoeur-Martineau', venue: 'arXiv 2025', category: 'Broader Latent Reasoning', tags: ['trm', 'tiny-model', 'broader-scope'], foundation: true,
    summary: { en: 'Proposes the Tiny Recursive Model: a small shared network alternately refines a latent state and a candidate answer, with both self-attention and attention-free variants evaluated on structured reasoning tasks.', zh: '提出 Tiny Recursive Model：用小型共享网络交替更新隐状态与候选答案，并在结构化推理任务上比较自注意力与无注意力两种实现。' }, paper: 'https://arxiv.org/abs/2510.04871', code: 'https://github.com/SamsungSAILMontreal/TinyRecursiveModels'
  },
  {
    id: '2510.15522', date: '2025-10-17', title: 'LLM Latent Reasoning as Chain of Superposition', authors: 'Jingcheng Deng et al.', venue: 'arXiv 2025', category: 'Broader Latent Reasoning', tags: ['vocabulary-space', 'superposition', 'broader-scope'],
    summary: { en: 'Constrains latent thoughts to superpositions in vocabulary space, adding structure and a direct bridge back to explicit reasoning tokens.', zh: '把潜在思维限制在词表空间的叠加表示中，为隐空间增加结构并建立返回显式 token 的直接桥梁。' }, paper: 'https://arxiv.org/abs/2510.15522'
  },
  {
    id: '2511.21581', date: '2025-11-26', title: 'Learning When to Stop: Adaptive Latent Reasoning via Reinforcement Learning', authors: 'Alex Ning et al.', venue: 'arXiv 2025', category: 'Broader Latent Reasoning', tags: ['reinforcement-learning', 'adaptive-length', 'broader-scope'],
    summary: { en: 'Optimizes a stopping policy for latent reasoning, explicitly trading continuous reasoning length against answer accuracy.', zh: '为潜在推理优化停止策略，显式权衡连续推理长度与答案准确率。' }, paper: 'https://arxiv.org/abs/2511.21581', code: 'https://github.com/apning/adaptive-latent-reasoning'
  },
  {
    id: '2410.09375', date: '2024-10-12', title: 'Looped ReLU MLPs May Be All You Need as Practical Programmable Computers', authors: 'Yingyu Liang et al.', venue: 'arXiv 2024', category: 'Foundations & Theory', tags: ['programmability', 'mlp', 'non-transformer'],
    summary: { en: 'Shows that a compact looped ReLU MLP can implement the primitive operations of a programmable computer, providing a non-attention comparison point for looped Transformer expressivity.', zh: '证明紧凑的循环 ReLU MLP 可实现可编程计算机的基本操作，为循环 Transformer 的表达能力提供非注意力架构参照。' }, paper: 'https://arxiv.org/abs/2410.09375'
  },
  {
    id: '2410.21698', date: '2024-10-29', title: 'On the Role of Depth and Looping for In-Context Learning with Task Diversity', authors: 'Khashayar Gatmiry et al.', venue: 'arXiv 2024', category: 'Foundations & Theory', tags: ['in-context-learning', 'robustness', 'task-diversity'],
    summary: { en: 'Establishes depth requirements for diverse in-context regression tasks and argues that weight-tied looping retains expressivity while improving robustness and monotonicity across depth.', zh: '建立多样化上下文回归任务的深度需求，并说明权重共享循环在保持表达力的同时，可改善分布偏移鲁棒性和随深度变化的单调性。' }, paper: 'https://arxiv.org/abs/2410.21698'
  },
  {
    id: '2501.10688', date: '2025-01-18', title: 'Neural Algorithmic Reasoning for Hypergraphs with Looped Transformers', authors: 'Zekai Huang et al.', venue: 'arXiv 2025', category: 'Foundations & Theory', tags: ['hypergraphs', 'algorithmic-reasoning', 'programmability'],
    summary: { en: 'Extends constructive looped-Transformer simulations from graphs to hypergraphs through graph reductions and hyperedge-aware encodings for algorithms such as Dijkstra and Helly.', zh: '通过图退化与超边感知编码，把循环 Transformer 的构造性算法模拟从图扩展到超图，包括 Dijkstra 与 Helly 等算法。' }, paper: 'https://arxiv.org/abs/2501.10688'
  },
  {
    id: '2502.08482', date: '2025-02-12', title: 'Enhancing Auto-regressive Chain-of-Thought through Loop-Aligned Reasoning', authors: 'Qifan Yu et al.', venue: 'arXiv 2025', category: 'Latent Reasoning', tags: ['relay', 'chain-of-thought', 'length-generalization'],
    summary: { en: 'RELAY aligns visible reasoning steps with loop iterations, using intermediate supervision to generate length-generalizing rationales that then improve an autoregressive model.', zh: 'RELAY 将显式推理步骤与循环迭代对齐，通过中间监督生成可进行长度外推的推理链，再用于增强自回归模型。' }, paper: 'https://arxiv.org/abs/2502.08482', code: 'https://github.com/qifanyu/RELAY'
  },
  {
    id: '2510.07739', date: '2025-10-09', title: 'MeSH: Memory-as-State-Highways for Recursive Transformers', authors: 'Chengting Yu et al.', venue: 'arXiv 2025', category: 'Architectures & Scaling', tags: ['memory', 'routing', 'iteration-specialization'],
    summary: { en: 'Adds an explicit memory buffer and lightweight routers to separate long-lived from transient state and encourage distinct computation at different recursive steps.', zh: '引入显式记忆缓冲区和轻量路由器，分离长期与瞬时状态，并促使不同递归步形成差异化计算。' }, paper: 'https://arxiv.org/abs/2510.07739', code: 'https://github.com/LivingFutureLab/MeSH'
  },
  {
    id: '2511.21882', date: '2025-11-26', title: 'Closed-Loop Transformers: Autoregressive Modeling as Iterative Latent Equilibrium', authors: 'Akbar Anbar Jafari, Gholamreza Anbarjafari', venue: 'arXiv 2025', category: 'Latent Reasoning', tags: ['equilibrium', 'energy-based-model', 'iterative-refinement'],
    summary: { en: 'Proposes refining each token’s latent state toward a learned energy-based equilibrium before generation, framing autoregressive prediction as a closed-loop correction process.', zh: '在生成每个 token 前，把潜在状态迭代细化到学习到的能量平衡点，将自回归预测重述为闭环纠错过程。' }, paper: 'https://arxiv.org/abs/2511.21882'
  },
  {
    id: '2512.12880', date: '2025-12-14', title: 'Improving Recursive Transformers with Mixture of LoRAs', authors: 'Mohammadmahdi Nouriborji et al.', venue: 'arXiv 2025', category: 'Architectures & Scaling', tags: ['lora', 'conditional-compute', 'parameter-sharing'],
    summary: { en: 'Restores some layer-wise expressivity lost to recursive weight sharing by inserting token-conditioned LoRA experts into a shared feed-forward network.', zh: '在共享前馈网络中加入 token 条件化的 LoRA 专家，补回递归权重共享所损失的部分逐层表达能力。' }, paper: 'https://arxiv.org/abs/2512.12880'
  },
  {
    id: '2601.09588', date: '2026-01-14', title: 'Energy-Entropy Regularization: The True Power of Minimal Looped Transformers', authors: 'Wai-Lun Lam', venue: 'arXiv 2026', category: 'Training & Analysis', tags: ['optimization', 'entropy', 'minimal-model'],
    summary: { en: 'Uses Tsallis-entropy and Hamiltonian-inspired optimization to train an unusually small single-head looped Transformer on a long-range induction task.', zh: '利用 Tsallis 熵与受 Hamilton 动力学启发的优化方法，训练极小的单头循环 Transformer 完成长程归纳任务。' }, paper: 'https://arxiv.org/abs/2601.09588'
  },
  {
    id: '2601.10242', date: '2026-01-15', title: 'Loop as a Bridge: Can Looped Transformers Truly Link Representation Space and Natural Language Outputs?', authors: 'Guanxu Chen et al.', venue: 'arXiv 2026', category: 'Training & Analysis', tags: ['introspection', 'representation', 'negative-result'],
    summary: { en: 'Tests whether extra loops improve access to internal knowledge and finds that some apparent bridging gains instead reflect degraded representations, exposing a limit of current looped models.', zh: '检验额外循环能否改善内部知识的表达，发现部分表面增益来自表示退化，从而揭示现有循环模型的内省局限。' }, paper: 'https://arxiv.org/abs/2601.10242'
  },
  {
    id: '2602.02156', date: '2026-02-02', title: 'LoopViT: Scaling Visual ARC with Looped Transformers', authors: 'Wen-Jie Shu et al.', venue: 'arXiv 2026', category: 'Systems & Applications', tags: ['vision', 'arc-agi', 'dynamic-exit'],
    summary: { en: 'Builds an 18M-parameter recurrent vision Transformer for ARC-AGI and uses predictive entropy as a parameter-free stopping signal for adaptive visual reasoning depth.', zh: '构建用于 ARC-AGI 的 1800 万参数循环视觉 Transformer，并以预测熵作为无需额外参数的动态停止信号。' }, paper: 'https://arxiv.org/abs/2602.02156', code: 'https://github.com/WenjieShu/LoopViT'
  },
  {
    id: '2602.10097', date: '2026-02-10', title: 'Step-resolved data attribution for looped transformers', authors: 'Georgios Kaissis et al.', venue: 'arXiv 2026', category: 'Training & Analysis', tags: ['data-attribution', 'interpretability', 'tensor-sketch'],
    summary: { en: 'Decomposes training-example influence across individual recurrent steps and uses TensorSketch to make per-loop attribution practical without materializing full per-example gradients.', zh: '把训练样本影响分解到各个循环步，并用 TensorSketch 在不显式保存逐样本完整梯度的情况下实现逐步归因。' }, paper: 'https://arxiv.org/abs/2602.10097'
  },
  {
    id: '2602.10520', date: '2026-02-11', title: 'Prioritize the Process, Not Just the Outcome: Rewarding Latent Thought Trajectories Improves Reasoning in Looped Language Models', authors: 'Jonathan Williams, Esin Tureci', venue: 'arXiv 2026', category: 'Training & Analysis', tags: ['rltt', 'reinforcement-learning', 'trajectory-credit'],
    summary: { en: 'RLTT distributes reinforcement credit across Ouro’s entire latent trajectory instead of rewarding only the final recurrent state, directly training the hidden reasoning process.', zh: 'RLTT 将强化学习信用分配到 Ouro 的完整潜在轨迹，而不只奖励最后一个循环状态，从而直接训练隐式推理过程。' }, paper: 'https://arxiv.org/abs/2602.10520', code: 'https://github.com/jonwill8/RLTT'
  },
  {
    id: '2603.08391', date: '2026-03-09', title: 'Adaptive Loops and Memory in Transformers: Think Harder or Know More?', authors: 'Markus Frey et al.', venue: 'arXiv 2026', category: 'Architectures & Scaling', tags: ['adaptive-loops', 'memory-bank', 'layer-specialization'],
    summary: { en: 'Combines learned per-layer looping with gated memory banks, separating extra iterative computation from additional learned storage and revealing different benefits across task types.', zh: '结合逐层自适应循环与门控记忆库，将额外迭代计算和额外学习存储分离，并揭示二者在不同任务上的作用差异。' }, paper: 'https://arxiv.org/abs/2603.08391'
  },
  {
    id: '2603.19714', date: '2026-03-20', title: 'LoopRPT: Reinforcement Pre-Training for Looped Language Models', authors: 'Guo Tang et al.', venue: 'arXiv 2026', category: 'Training & Analysis', tags: ['reinforcement-pretraining', 'ouro', 'latent-supervision'],
    summary: { en: 'Applies reinforcement signals directly to intermediate latent steps during pretraining, aiming to improve hard-token representations earlier in Ouro-style computation.', zh: '在预训练阶段把强化信号直接施加到中间潜在步骤，使 Ouro 式模型更早形成高质量的困难 token 表示。' }, paper: 'https://arxiv.org/abs/2603.19714'
  },
  {
    id: '2603.29057', date: '2026-03-30', title: 'LA-Sign: Looped Transformers with Geometry-aware Alignment for Skeleton-based Sign Language Recognition', authors: 'Muxin Pu et al.', venue: 'arXiv 2026', category: 'Systems & Applications', tags: ['sign-language', 'skeleton', 'hyperbolic-alignment'],
    summary: { en: 'Uses encoder-decoder recurrence to refine skeletal motion representations and adds geometry-aware cross-modal alignment for isolated sign-language recognition.', zh: '利用编码器—解码器循环细化骨骼动作表示，并加入几何感知的跨模态对齐以完成孤立手语识别。' }, paper: 'https://arxiv.org/abs/2603.29057'
  },
  {
    id: '2604.02051', date: '2026-04-02', title: 'Ouroboros: Dynamic Weight Generation for Recursive Transformers via Input-Conditioned LoRA Modulation', authors: 'Jaber Jaber, Osama Jaber', venue: 'arXiv 2026', category: 'Architectures & Scaling', tags: ['hypernetwork', 'lora', 'step-specialization'],
    summary: { en: 'Uses a compact controller to generate input- and step-conditioned modulation over shared LoRA bases, giving a recursive block different effective transformations at each visit.', zh: '用紧凑控制器在共享 LoRA 基底上生成输入与步数条件调制，使递归模块每次访问时具有不同的有效变换。' }, paper: 'https://arxiv.org/abs/2604.02051', code: 'https://github.com/RightNow-AI/ouroboros'
  },
  {
    id: '2604.09168', date: '2026-04-10', title: 'ELT: Elastic Looped Transformers for Visual Generation', authors: 'Sahil Goyal et al.', venue: 'arXiv 2026', category: 'Systems & Applications', tags: ['visual-generation', 'self-distillation', 'anytime-inference'],
    summary: { en: 'Trains recurrent image and video generators with intra-loop self-distillation so one checkpoint supports elastic compute-quality trade-offs at inference.', zh: '用循环内自蒸馏训练图像与视频生成模型，使单一检查点在推理时支持弹性的算力—质量权衡。' }, paper: 'https://arxiv.org/abs/2604.09168'
  },
  {
    id: '2604.09870', date: '2026-04-10', title: 'Relational Preference Encoding in Looped Transformer Internal States', authors: 'Jan Kirin', venue: 'arXiv 2026', category: 'Training & Analysis', tags: ['preference-modeling', 'probing', 'erratum'],
    summary: { en: 'Studies preference readout across Ouro iterations; its appended audit retracts inflated headline results but preserves a smaller relational-over-pointwise decoding effect and useful evaluation warnings.', zh: '研究 Ouro 各循环步中的偏好读出；追加审计撤回了被高估的主要结果，但保留了较小的关系式优于逐点式解码效应及重要评估警示。' }, paper: 'https://arxiv.org/abs/2604.09870'
  },
  {
    id: '2604.18839', date: '2026-04-20', title: 'One Step Forward and K Steps Back: Better Reasoning with Denoising Recursion Models', authors: 'Chris Cameron et al.', venue: 'arXiv 2026', category: 'Broader Latent Reasoning', tags: ['denoising-recursion', 'arc-agi', 'broader-scope'],
    summary: { en: 'Trains recursive reasoners to reverse controlled corruption over multiple refinement steps, providing intermediate-state curricula for search-like structured reasoning.', zh: '训练递归推理器通过多步细化逆转可控扰动，为具有搜索性质的结构化推理提供中间状态课程。' }, paper: 'https://arxiv.org/abs/2604.18839'
  },
  {
    id: '2604.21254', date: '2026-04-23', title: 'Hyperloop Transformers', authors: 'Abbas Zeitoun et al.', venue: 'arXiv 2026', category: 'Architectures & Scaling', tags: ['hyper-connections', 'memory-efficiency', 'partial-looping'],
    summary: { en: 'Loops only a middle layer block and adds hyper-connections between visits, targeting strong language modeling under model-memory constraints and quantization.', zh: '只循环中间层块，并在各次访问之间加入 Hyper-Connections，面向模型内存受限与量化场景提升语言建模效率。' }, paper: 'https://arxiv.org/abs/2604.21254'
  },
  {
    id: '2605.00206', date: '2026-04-30', title: 'State Stream Transformer (SST) V2: Parallel Training of Nonlinear Recurrence for Latent Space Reasoning', authors: 'Thea Aviss', venue: 'arXiv 2026', category: 'Broader Latent Reasoning', tags: ['state-stream', 'nonlinear-recurrence', 'parallel-training'],
    summary: { en: 'Streams nonlinear recurrent state horizontally across decoder positions and uses a two-pass approximation to train this sequential latent pathway in parallel.', zh: '在解码位置间横向传递非线性循环状态，并用两遍近似实现该顺序潜在通路的并行训练。' }, paper: 'https://arxiv.org/abs/2605.00206'
  },
  {
    id: '2605.11262', date: '2026-05-11', title: 'Latent Chain-of-Thought Improves Structured-Data Transformers', authors: 'Carson Dudley, Samet Oymak', venue: 'arXiv 2026', category: 'Latent Reasoning', tags: ['structured-data', 'feedback-tokens', 'time-series'],
    summary: { en: 'Feeds compressed query-position states back as extra tokens for repeated processing, extending latent test-time computation to tabular prediction and time-series forecasting.', zh: '把查询位置的压缩状态作为额外 token 反馈给模型反复处理，将潜在测试时计算扩展到表格预测与时间序列预测。' }, paper: 'https://arxiv.org/abs/2605.11262'
  },
  {
    id: '2605.12466', date: '2026-05-12', title: 'Solve the Loop: Attractor Models for Language and Reasoning', authors: 'Jacob Fein-Ashley, Paria Rashidinejad', venue: 'arXiv 2026', category: 'Latent Reasoning', tags: ['attractor-model', 'fixed-point', 'implicit-differentiation'],
    summary: { en: 'Replaces fixed unrolling with an attractor module solved to convergence and trained by implicit differentiation, enabling adaptive effective depth with constant training memory.', zh: '用求解至收敛的吸引子模块取代固定展开，并通过隐式微分训练，实现训练内存恒定的自适应有效深度。' }, paper: 'https://arxiv.org/abs/2605.12466'
  },
  {
    id: '2605.16343', date: '2026-05-08', title: 'LoopQ: Quantization for Recursive Transformers', authors: 'Rui Fang et al.', venue: 'arXiv 2026', category: 'Systems & Applications', tags: ['quantization', 'recursive-error', 'deployment'],
    summary: { en: 'Identifies loop-specific post-training quantization failures and combines scaling, state alignment, and trajectory-aware optimization to limit recursively accumulated error.', zh: '识别循环模型特有的训练后量化失效，并结合激活缩放、状态对齐与轨迹感知优化来抑制递归误差累积。' }, paper: 'https://arxiv.org/abs/2605.16343'
  },
  {
    id: '2605.26797', date: '2026-05-26', title: 'Latent Recurrent Transformer: Architecture Exploration, Training Strategies, and Scaling Behavior', authors: 'Zeyi Huang et al.', venue: 'arXiv 2026', category: 'Architectures & Scaling', tags: ['cross-token-recurrence', 'parallel-training', 'kv-cache'],
    summary: { en: 'Carries a high-level hidden state from one token into the next while preserving the standard KV-cache interface, and introduces interleaved parallel training for the cross-token recurrence.', zh: '把前一 token 的高层隐藏状态传递到下一 token，同时保留标准 KV-cache 接口，并提出交错并行训练处理跨 token 循环。' }, paper: 'https://arxiv.org/abs/2605.26797'
  },
  {
    id: '2605.30202', date: '2026-05-28', title: 'A Dual-Path Architecture for Scaling Compute and Capacity in LLMs', authors: 'Markus Frey et al.', venue: 'arXiv 2026', category: 'Architectures & Scaling', tags: ['dual-path', 'capacity', 'token-gating'],
    summary: { en: 'Pairs a repeatedly applied deep sublayer with a single-pass wide feed-forward path, allowing token-wise gates to trade iterative compute against one-step parameter capacity.', zh: '将反复执行的深路径与单次执行的宽前馈路径并列，让 token 级门控在迭代计算与单步参数容量间分配资源。' }, paper: 'https://arxiv.org/abs/2605.30202'
  },
  {
    id: '2605.30215', date: '2026-05-28', title: 'Déjà View: Looping Transformers for Multi-View 3D Reconstruction', authors: 'Alessandro Burzio et al.', venue: 'arXiv 2026', category: 'Systems & Applications', tags: ['3d-reconstruction', 'multiview', 'iterative-refinement'],
    summary: { en: 'Makes progressive multi-view reconstruction explicit by recurrently applying one Transformer block, exposing refinement count as an inference-time compute knob.', zh: '通过循环应用单一 Transformer 块显式实现多视角重建的渐进细化，并把细化次数变成推理时计算旋钮。' }, paper: 'https://arxiv.org/abs/2605.30215'
  },
  {
    id: '2605.30757', date: '2026-05-29', title: 'Chain-of-Thought and Compressed Looped Transformers: A Memory-Budget Separation', authors: 'Haozhou Zhang', venue: 'arXiv 2026', category: 'Foundations & Theory', tags: ['memory-complexity', 'chain-of-thought', 'separation'],
    summary: { en: 'Formalizes a memory-capacity separation: extra iterations do not give compressed latent loops the growing scratchpad available to polynomial-length chain of thought.', zh: '形式化说明记忆容量分离：增加循环次数不会让压缩潜在循环获得多项式长度思维链所拥有的增长式草稿空间。' }, paper: 'https://arxiv.org/abs/2605.30757'
  },
  {
    id: '2606.01495', date: '2026-05-31', title: 'CART: Context-Anchored Recurrent Transformer -- A Parameter-Efficient Architecture with Learned Stability', authors: 'Chad A. Capps', venue: 'arXiv 2026', category: 'Architectures & Scaling', tags: ['context-anchor', 'lti-gate', 'negative-result'],
    summary: { en: 'Cross-attends a recurrent core to frozen context keys and values under a learned stability gate; controlled experiments also document where this recipe fails to beat dense baselines or extrapolate in depth.', zh: '让循环核心在学习式稳定门控下交叉注意固定上下文的键值，并通过受控实验记录该方案未能击败稠密基线或进行深度外推的情形。' }, paper: 'https://arxiv.org/abs/2606.01495'
  },
  {
    id: '2606.04678', date: '2026-06-03', title: 'Test-Time Compute Scaling for ASR with Depth-Conditioned Looped Transformers', authors: 'Yacouba Kaloga et al.', venue: 'arXiv 2026', category: 'Systems & Applications', tags: ['speech-recognition', 'depth-conditioning', 'ctc'],
    summary: { en: 'Turns recurrent encoder depth into an inference budget for speech recognition using sparse CTC checkpoints, depth conditioning, and delayed posterior feedback.', zh: '通过稀疏 CTC 检查点、深度条件调制和延迟后验反馈，把循环编码器深度变成语音识别的推理预算。' }, paper: 'https://arxiv.org/abs/2606.04678'
  },
  {
    id: '2606.09357', date: '2026-06-08', title: 'Rethinking Depth: A study of the Recursive-Transformer for Speech Recognition', authors: 'Thomas Rolland et al.', venue: 'arXiv 2026', category: 'Systems & Applications', tags: ['speech-recognition', 'layer-sharing', 'parameter-efficiency'],
    summary: { en: 'Systematically studies where and how much recursion to use in speech encoders, finding competitive recognition with substantially fewer unique parameters in limited-loop regimes.', zh: '系统研究语音编码器应在何处、以多大深度递归，发现有限循环可在显著减少独立参数的同时保持有竞争力的识别效果。' }, paper: 'https://arxiv.org/abs/2606.09357'
  },
  {
    id: '2606.13106', date: '2026-06-11', title: 'Demystifying Hidden-State Recurrence: Switchable Latent Reasoning with On-Policy Reinforcement Learning', authors: 'Jiayu Yang et al.', venue: 'arXiv 2026', category: 'Broader Latent Reasoning', tags: ['switch', 'on-policy-rl', 'hidden-state-recurrence'],
    summary: { en: 'Introduces explicit entry and exit tokens around recurrent hidden-state reasoning, making the latent block compatible with on-policy RL and accessible to causal probing.', zh: '在循环隐藏状态推理前后加入显式进入与退出 token，使潜在模块既能使用在策略强化学习，也便于进行因果探测。' }, paper: 'https://arxiv.org/abs/2606.13106'
  },
  {
    id: '2606.17524', date: '2026-06-16', title: 'Learning to Refine Hidden States for Reliable LLM Reasoning', authors: 'Chia-Hsuan Hsu, Jui-Ming Yao', venue: 'arXiv 2026', category: 'Broader Latent Reasoning', tags: ['relar', 'adaptive-refinement', 'reinforcement-learning'],
    summary: { en: 'Uses learned depth and action controllers to choose how many latent refinements to perform and in which direction before decoding, trained from step-wise likelihood improvement.', zh: '用学习到的深度与动作控制器决定解码前进行多少次潜在细化及其方向，并以逐步似然改善作为训练信号。' }, paper: 'https://arxiv.org/abs/2606.17524'
  },
  {
    id: '2606.20737', date: '2026-06-17', title: 'Repeated Shared Access Enables Grokking, but Edit Propagation Depends on an Addressable Memory', authors: 'Yanan Niu', venue: 'arXiv 2026', category: 'Training & Analysis', tags: ['grokking', 'memory', 'knowledge-editing'],
    summary: { en: 'Separates recurrence from shared-memory access in a controlled grid, finding that either can enable grokking but reliable multi-hop edit propagation follows addressable memory rather than looping alone.', zh: '在受控实验中分离循环与共享记忆访问：二者都可能促进 grokking，但可靠的多跳编辑传播取决于可寻址记忆，而非循环本身。' }, paper: 'https://arxiv.org/abs/2606.20737'
  },
  {
    id: '2606.24898', date: '2026-06-12', title: 'Dense Supervision Is Not Enough: The Readout Blind Spot in Looped Language Models', authors: 'Rituraj Sharma, Tu Vu', venue: 'arXiv 2026', category: 'Training & Analysis', tags: ['dense-supervision', 'hidden-state-scale', 'readout'],
    summary: { en: 'Shows that per-loop cross-entropy can train usable exits while leaving recurrent-state scale uncontrolled when normalized readouts hide radial information, motivating explicit scale control.', zh: '说明逐循环交叉熵虽能训练可用出口，但归一化读出会遮蔽径向尺度，使循环状态规模失控，因此需要显式尺度约束。' }, paper: 'https://arxiv.org/abs/2606.24898'
  },
  {
    id: '2607.00341', date: '2026-07-01', title: 'DiscoLoop: Looping Discrete Embeddings and Continuous Hidden States for Multi-hop Reasoning', authors: 'Hengyu Fu et al.', venue: 'arXiv 2026', category: 'Latent Reasoning', tags: ['discrete-continuous', 'multi-hop', 'representation-alignment'],
    summary: { en: 'Carries both a discrete embedding channel and a continuous hidden-state channel through recurrence, addressing a gap between decodable bridge entities and token-aligned representations.', zh: '在循环中同时传递离散嵌入与连续隐藏状态通道，缓解可解码桥接实体与 token 对齐表示之间的落差。' }, paper: 'https://arxiv.org/abs/2607.00341'
  },
  {
    id: '2607.00774', date: '2026-07-01', title: 'Soft Mixture-of-Recursions: Going Deeper with Recursive Vision Transformers', authors: 'Sang In Lee, Jihun Park', venue: 'arXiv 2026', category: 'Systems & Applications', tags: ['vision-transformer', 'soft-routing', 'intermediate-states'],
    summary: { en: 'Learns token-wise mixtures over every recursion output so recursive vision Transformers can exploit intermediate states instead of reading only the final visit.', zh: '对所有递归步输出学习 token 级软混合，使递归视觉 Transformer 能利用中间状态，而非只读取最后一次访问。' }, paper: 'https://arxiv.org/abs/2607.00774'
  },
  {
    id: '2607.10681', date: '2026-07-12', title: 'LayerNorm as Implicit Gain Control in Looped Transformers', authors: 'Matthias M. M. Buehlmaier', venue: 'arXiv 2026', category: 'Training & Analysis', tags: ['layernorm', 'stability', 'dynamical-systems'],
    summary: { en: 'Analyzes pre-LayerNorm as an implicit gain controller for recurrent dynamics, distinguishing spectral stability from operator-norm bounds and stabilization from memory.', zh: '把 Pre-LayerNorm 分析为循环动力学的隐式增益控制器，区分谱稳定性与算子范数界，也区分稳定作用与记忆作用。' }, paper: 'https://arxiv.org/abs/2607.10681'
  },
  {
    id: '2607.14427', date: '2026-07-15', title: 'Per-Token Fixed-Point Convergence in Depth-Recurrent Transformers', authors: 'Joe Logan', venue: 'arXiv 2026', category: 'Adaptive Compute', tags: ['fixed-point', 'token-halting', 'training-free'],
    summary: { en: 'Measures token-specific convergence depths and shows that a training-free stability rule can halt settled tokens earlier than a learned router at the studied scale.', zh: '测量不同 token 的收敛深度，并显示在所研究规模上，免训练的稳定性规则可比学习式路由器更早停止已收敛 token。' }, paper: 'https://arxiv.org/abs/2607.14427'
  },
  {
    id: '2607.15178', date: '2026-07-16', title: 'T^2MLR: Transformer with Temporal Middle-Layer Recurrence', authors: 'Ziyang Cai et al.', venue: 'arXiv 2026', category: 'Latent Reasoning', tags: ['middle-layer-recurrence', 'cross-token', 'retrofit'],
    summary: { en: 'Feeds a cached middle-layer representation from the previous token into an earlier layer of the current token, preserving latent computation across decoding steps with localized recurrence.', zh: '把前一 token 的中层表示送入当前 token 的更早层，以局部循环在解码步之间保留潜在计算。' }, paper: 'https://arxiv.org/abs/2607.15178'
  },
  {
    id: '2607.17843', date: '2026-07-20', title: 'Mobius Learning: Cyclic Depth Folding in Transformers', authors: 'Tongtian Zhu', venue: 'arXiv 2026', category: 'Architectures & Scaling', tags: ['cyclic-depth', 'block-order', 'distributed-training'],
    summary: { en: 'Rotates block order across data streams so each shared group learns both shallow and deep roles, exploring cyclic depth folding beyond a fixed loop order.', zh: '在不同数据流间轮换模块顺序，使每个共享模块组同时学习浅层与深层角色，探索超越固定循环顺序的环形深度折叠。' }, paper: 'https://arxiv.org/abs/2607.17843'
  },
  {
    id: '2607.18553', date: '2026-07-20', title: 'Operational Proto-Introspection in Looped Language Models: Process-Quality Taps, Executable Branching, and the Readout-Control Boundary', authors: 'Jan Kirin', venue: 'arXiv 2026', category: 'Training & Analysis', tags: ['introspection', 'hidden-state-readout', 'branching'],
    summary: { en: 'Tests whether Ouro and Huginn states reveal ongoing solution quality, finding useful decision-level readouts while reporting that direct generative steering does not reliably convert.', zh: '检验 Ouro 与 Huginn 状态能否反映当前解题质量，发现其读出可支持决策，但直接生成式操控未能可靠转化为收益。' }, paper: 'https://arxiv.org/abs/2607.18553'
  },
  {
    id: '2607.20519', date: '2026-07-08', title: 'Adaptive Depth in Looped Transformers: Diagnosing Learned Halting Gates and Trajectory Readouts', authors: 'Andrei Cristian Popescu et al.', venue: 'arXiv 2026', category: 'Adaptive Compute', tags: ['halting', 'trajectory', 'readout'],
    summary: { en: 'Separates trajectory formation from exit readout and finds that simple post-hoc confidence rules can rival learned gates when the recurrent trajectory is shaped independently.', zh: '区分循环轨迹形成与出口读出，并发现当轨迹独立塑形时，简单的事后置信度规则可与学习式停止门相当。' }, paper: 'https://arxiv.org/abs/2607.20519'
  },
  {
    id: '2607.20594', date: '2026-07-22', title: 'When Does Recurrence Become an Algorithm? Convergence Selection in Weight-Tied Looped Transformers', authors: 'Tong Zhang et al.', venue: 'arXiv 2026', category: 'Foundations & Theory', tags: ['algorithm-selection', 'convergence', 'depth-extrapolation'],
    summary: { en: 'Uses controlled group-word tasks to show how weight tying and training budgets select serial computation frontiers, and introduces convergence-time scaling as a mechanistic diagnostic.', zh: '用受控群字问题研究权重共享与训练预算如何选择串行计算前沿，并提出收敛时间扩展作为机制诊断工具。' }, paper: 'https://arxiv.org/abs/2607.20594'
  },
  {
    id: '2607.22083', date: '2026-07-24', title: 'Nanbeige4.2-3B: Unlocking Agentic Capabilities in a Compact Model', authors: 'Nanbeige Lab et al.', venue: 'arXiv 2026', category: 'Systems & Applications', tags: ['agentic-model', 'pretraining', 'looped-stack'],
    summary: { en: 'Pretrains a compact 3B agentic model on a looped Transformer that reuses its layer stack, pairing recurrent depth with a large-scale agentic post-training pipeline.', zh: '基于复用层栈的循环 Transformer 预训练紧凑型 3B Agent 模型，并结合大规模 Agent 后训练流程。' }, paper: 'https://arxiv.org/abs/2607.22083'
  },
  {
    id: '2607.25915', date: '2026-07-28', title: 'Penelope: Localized Latent Recurrence for Efficient Structured Reasoning', authors: 'Yutong Chen et al.', venue: 'arXiv 2026', category: 'Latent Reasoning', tags: ['localized-recurrence', 'gru', 'cot-distillation'],
    summary: { en: 'Restricts recurrent refinement to a middle decoder interval anchored by a cached prefix, reducing the cost of latent reasoning without repeatedly running the full model.', zh: '把循环细化限制在由缓存前缀锚定的解码器中间区间，避免为潜在推理反复执行完整模型。' }, paper: 'https://arxiv.org/abs/2607.25915'
  },
  {
    id: '2607.27656', date: '2026-07-30', title: 'Looped Transformers with Source-Centered State Evolution', authors: 'Bum Jun Kim et al.', venue: 'arXiv 2026', category: 'Architectures & Scaling', tags: ['scse', 'fixed-point', 'input-conditioning'],
    summary: { en: 'Defines recurrence around a learned input-conditioned anchor whose zero deviation is exactly invariant, removing the forcing bias created by repeated additive input injection.', zh: '围绕学习到的输入条件锚点定义循环，使零偏差严格不变，从而消除重复加性输入注入产生的强迫偏置。' }, paper: 'https://arxiv.org/abs/2607.27656'
  },
  {
    id: '2608.06727', date: '2026-08-07', title: 'bioMoR: Biology-Guided Mixture-of-Recursions for Effective Genomic Learning', authors: 'Koushik Howlader et al.', venue: 'arXiv 2026', category: 'Systems & Applications', tags: ['genomics', 'mixture-of-recursions', 'graph-routing'],
    summary: { en: 'Injects biological graphs into token embeddings, attention bias, and the recursion router, allocating deeper computation to genes and pathways according to structured knowledge.', zh: '把生物图知识注入 token 嵌入、注意力偏置与递归路由器，依据结构知识为基因和通路分配更深计算。' }, paper: 'https://arxiv.org/abs/2608.06727'
  },
  {
    id: '2608.08113', date: '2026-08-08', title: 'Think Deep, Speak Once: Relit, A Recursive Latent Implicit Transformer Framework', authors: 'Abhishek Panwar et al.', venue: 'arXiv 2026', category: 'Broader Latent Reasoning', tags: ['relit', 'recursive-block', 'implicit-reasoning'],
    summary: { en: 'Adds a lightweight recursive latent block to a frozen language model, aiming to combine semantic representations with deep implicit reasoning before a single verbal response.', zh: '在冻结语言模型上加入轻量递归潜在模块，把语义表示与深层隐式推理结合后再一次性输出语言答案。' }, paper: 'https://arxiv.org/abs/2608.08113'
  },
  {
    id: '2608.09888', date: '2026-08-10', title: 'BDH-CQ: In-Context Learning with Recurrent Latent Reasoning', authors: 'Björn Engdahl et al.', venue: 'arXiv 2026', category: 'Broader Latent Reasoning', tags: ['in-context-learning', 'recurrent-memory', 'arc-agi'],
    summary: { en: 'Continuously updates recurrent memory from demonstrations and then solves a query by iterating in a high-dimensional latent space without verbalizing intermediate steps.', zh: '根据示例持续更新循环记忆，再在高维潜在空间中迭代求解查询，而无需语言化中间步骤。' }, paper: 'https://arxiv.org/abs/2608.09888'
  },
  {
    id: '2608.13141', date: '2026-08-13', title: 'MergeOver: Post-Training Token Merging for Recursive Vision Transformers', authors: 'Junseo Kim et al.', venue: 'arXiv 2026', category: 'Systems & Applications', tags: ['token-merging', 'vision-transformer', 'edge-deployment'],
    summary: { en: 'Adds retraining-free token merging to a recursively weight-shared vision Transformer while tracking spatial unmerging constraints across repeated stages.', zh: '在递归权重共享视觉 Transformer 中加入免重训的 token 合并，并跨重复阶段维护空间反合并约束。' }, paper: 'https://arxiv.org/abs/2608.13141'
  },
  {
    id: '2608.13987', date: '2026-08-14', title: 'Nanbeige4.2-3B on Apple Silicon: Fixing Deployment Bugs and Decreasing Looped Transformer Memory Overhead', authors: 'John T. Halloran', venue: 'arXiv 2026', category: 'Systems & Applications', tags: ['apple-silicon', 'memory', 'deployment'],
    summary: { en: 'Audits practical deployment failures of a looped agentic model on Apple Silicon and uses chunked prefill to reduce the peak attention-memory penalty from its second stack pass.', zh: '审计循环 Agent 模型在 Apple Silicon 上的实际部署故障，并用分块预填充降低第二次层栈执行带来的峰值注意力内存开销。' }, paper: 'https://arxiv.org/abs/2608.13987', code: 'https://github.com/johnhalloran321/Nanbeige4.2-3B-mps-fix'
  },
  {
    id: '2608.26556', date: '2026-08-27', title: 'Dynamical phase selection controls compute scaling in looped transformers', authors: 'Gunn Kim', venue: 'arXiv 2026', category: 'Training & Analysis', tags: ['dynamical-phase', 'bifurcation', 'compute-scaling'],
    summary: { en: 'Shows that identically trained looped architectures can settle into distinct bifurcation regimes whose relaxation dynamics determine test-time compute scaling.', zh: '说明相同架构与目标的循环模型可能落入不同分岔相，其松弛动力学会决定测试时计算扩展行为。' }, paper: 'https://arxiv.org/abs/2608.26556'
  },
  {
    id: '2608.26973', date: '2026-08-27', title: 'Squeezing More from Limited Data with Recursive Transformers', authors: 'Serdar Gülbahar et al.', venue: 'arXiv 2026', category: 'Architectures & Scaling', tags: ['data-limited', 'recursive-transformer', 'factorized-embeddings'],
    summary: { en: 'Studies recursive weight sharing when pretraining data are scarce, coupling it with factorized embeddings to spend compute without over-expanding parameter capacity.', zh: '研究预训练数据稀缺时的递归权重共享，并结合因式分解嵌入，在不盲目扩大参数容量的情况下增加计算。' }, paper: 'https://arxiv.org/abs/2608.26973'
  },
  {
    id: '2609.01924', date: '2026-09-01', title: 'Looped Transformers under the Jacobian Lens: Does the Global Workspace Survive Recurrence?', authors: 'Wenlong Wang, Fergal Reid', venue: 'arXiv 2026', category: 'Training & Analysis', tags: ['jacobian-lens', 'global-workspace', 'causal-analysis'],
    summary: { en: 'Extends Jacobian-lens interventions to virtual unrollings of Ouro and Huginn, finding that both form workspace-like representations but transport and expose them differently across recurrence.', zh: '把 Jacobian Lens 干预扩展到 Ouro 与 Huginn 的虚拟展开，发现二者都形成类似全局工作空间的表示，但跨循环传递与暴露方式不同。' }, paper: 'https://arxiv.org/abs/2609.01924'
  },
  {
    id: '2609.03379', date: '2026-09-03', title: 'RecurTrace: Adaptive Latent Reasoning with Loop-Time Memory', authors: 'Yuxiang Wang et al.', venue: 'arXiv 2026', category: 'Adaptive Compute', tags: ['loop-memory', 'halting', 'adaptive-depth'],
    summary: { en: 'Lets each repeated layer attend over its own prior loop states and trains a halting head from loss-improvement supervision, combining loop-time memory with input-adaptive depth.', zh: '让每个重复层关注自身此前各循环状态，并用损失改善监督训练停止头，把循环时间记忆与输入自适应深度结合起来。' }, paper: 'https://arxiv.org/abs/2609.03379'
  },
  {
    id: '2609.07406', date: '2026-09-07', title: 'Think Wider: Mitigating Latent Rank Collapse in Implicit Chain-of-Thought Reasoning', authors: 'Yuwen Hao, Menglin Yang', venue: 'arXiv 2026', category: 'Broader Latent Reasoning', tags: ['implicit-cot', 'latent-cot', 'spectral-regularization', 'representation'],
    summary: { en: 'Identifies latent rank collapse, where successive implicit-CoT states drift toward one dominant direction, and fixes it with a plug-and-play spectral regularizer that penalizes projections onto that direction, raising effective rank without touching the backbone or decoding.', zh: '指出隐式 CoT 中相邻潜在状态会向同一主方向塌缩的潜在秩塌缩现象，并提出即插即用的谱正则项惩罚该方向上的投影，在不改动主干与解码流程的前提下提升有效秩。' }, paper: 'https://arxiv.org/abs/2609.07406', code: 'https://github.com/whitesweater/WIDER'
  },
  {
    id: '2609.15160', date: '2026-09-14', title: 'T-LoopFormer: Token-Level Elastic-Depth Looped Transformers with Dynamic Routing', authors: 'Mingqian Yu et al.', venue: 'arXiv 2026', category: 'Adaptive Compute', tags: ['adaptive-depth', 'depth-routing', 'kv-cache', 'looped-transformer'],
    summary: { en: 'T-LoopFormer lets every token pick its own loop count through a dynamic token-choice router and pairs it with a per-recursion KV cache so tokens at different depths attend only to matching states, lowering decoding latency while holding language-modeling and zero-shot reasoning accuracy.', zh: 'T-LoopFormer 通过动态 token 选择路由器让每个 token 自行决定循环次数，并为每一轮递归维护独立的 KV 缓存，使不同深度的 token 只访问对应的缓存状态，从而在保持语言建模与零样本推理性能的同时降低解码延迟。' }, paper: 'https://arxiv.org/abs/2609.15160', code: 'https://github.com/YuMingQian1234/T-LoopFormer'
  },
  {
    id: '2609.16665', date: '2026-09-15', title: 'Right Direction, Wrong Step: Geometric Analysis of Finite-Step Failure in Looped Transformers', authors: 'Zhihao Guo et al.', venue: 'arXiv 2026', category: 'Foundations & Theory', tags: ['convergence', 'step-size', 'optimization', 'theory'],
    summary: { en: 'Decomposes looped-Transformer update steps with a pathwise curvature decomposition to explain how a locally improving direction can still hurt when applied in full, and finds that a fixed quarter step yields positive reference-utility gains for 72.2-83.2% of selected failures across four settings.', zh: '用路径曲率分解循环 Transformer 的更新步，解释为何局部有利的方向在整步施加时仍会损害参考答案；实验表明固定四分之一步长能在四个设置中 72.2%-83.2% 的选定失败样本上带来参考效用的正向增益。' }, paper: 'https://arxiv.org/abs/2609.16665'
  },
  {
    id: '2609.17184', date: '2026-09-15', title: 'LoopSpec: Pipelined Self-Speculative Decoding for Looped Transformers', authors: 'SangLyul Cho et al.', venue: 'arXiv 2026', category: 'Systems & Applications', tags: ['speculative-decoding', 'inference-latency', 'serving'],
    summary: { en: 'LoopSpec drafts tokens from early recurrent states and verifies them at full depth, pipelining future-token drafting with current-token verification and adding a selective second proposal from deeper loops, giving lossless self-speculative decoding without any auxiliary draft model.', zh: 'LoopSpec 用早期递归状态生成草稿 token，再由完整深度验证，同时把后续 token 的起草与当前 token 的验证流水线化，并可从更深轮次追加第二次提议，从而无需额外草稿模型即可实现无损自推测解码。' }, paper: 'https://arxiv.org/abs/2609.17184'
  },
  {
    id: '2609.18176', date: '2026-09-16', title: 'MoRE: Mixture of Reused Experts', authors: 'Eric S. Qiu et al.', venue: 'COLM 2026', category: 'Architectures & Scaling', tags: ['mixture-of-experts', 'weight-sharing', 'depth-conditioning', 'language-modeling'],
    summary: { en: 'Shares expert pools across groups of adjacent layers while keeping a router per layer and adding lightweight depth embeddings, expanding routing combinations without extra parameters and outperforming standard MoE and weight-sharing baselines from 114M to 1.15B.', zh: '在相邻层组之间共享专家池，同时为每层保留独立路由器并加入轻量深度嵌入，在不增加参数的情况下扩大路由组合，在 114M–1.15B 规模上优于标准 MoE 与权重共享基线。' }, paper: 'https://arxiv.org/abs/2609.18176'
  },
  {
    id: '2609.19107', date: '2026-09-16', title: 'How Model Growth, Recursion, and Boundary Operators Influence Scaling Exponents', authors: 'Zixi Chen et al.', venue: 'arXiv 2026', category: 'Architectures & Scaling', tags: ['scaling-laws', 'compute-scaling', 'data-limited', 'model-growth'],
    summary: { en: 'Shows architectural interventions can move scaling exponents, not just constants: model growth with or without weight sharing gives the largest exponent gains, a 7.4B model-growth architecture matches GPT-3 13B on CORE with roughly 20x less compute, and loop count should rise with scale in data-constrained multi-epoch regimes.', zh: '证明架构干预可以改变缩放指数而不只是常数：无论是否共享权重，模型增长都带来最大指数增益，7.4B 的模型增长架构以约少 20 倍计算在 CORE 上匹敌 GPT-3 13B，且在有数据约束的多轮训练情形下循环次数应随规模增加。' }, paper: 'https://arxiv.org/abs/2609.19107', code: 'https://github.com/qlabs-eng/scaling-exponents'
  },
  {
    id: '2609.19521', date: '2026-09-17', title: 'LSTM-UT and Bounded Gated Memory for Looped Transformers', authors: 'Aras Kavuncu, Muhammad Burhan Hafez', venue: 'arXiv 2026', category: 'Architectures & Scaling', tags: ['recurrent-memory', 'depth-extrapolation', 'forget-gate', 'seed-variance'],
    summary: { en: 'Treats looped depth as a rollout of a dynamical system on Rule 30 and separates the two abilities that LSTM-UT bundles together: a fixed decay on the residual stream is enough to keep rolling out beyond the trained depth, and an input-dependent gate is enough to recall earlier rows, while stacking the two naively does neither reliably. Trained to depth 12 it reaches 99.67±0.56 at depth 60 over five seeds, but depth 1,000 depends on the seed and spans 4.74% to 99.98%, so the headline number is a best-seed result.', zh: '把循环深度当作动力系统的逐步展开：在 Rule 30 上拆开 LSTM-UT 一并带来的两种能力——残差流上一个固定的衰减就足以在训练深度之外继续展开，输入相关的门控就足以召回更早的行，而把两者直接叠加反而都不可靠。训练到深度 12，深度 60 的五种子均值为 99.67±0.56；深度 1000 则依种子而定，跨度 4.74% 到 99.98%，最高值只是最好的那个种子。' }, paper: 'https://arxiv.org/abs/2609.19521'
  },
  {
    id: '2609.21383', date: '2026-09-18', title: 'Prediction Dynamics in Depth-Recurrent Language Models', authors: 'Xinyue Luo, Fei Yu', venue: 'arXiv 2026', category: 'Training & Analysis', tags: ['prediction-dynamics', 'fixed-point', 'latent-reasoning', 'convergence'],
    summary: { en: 'Derives a margin decomposition of why intermediate loop answers already match the final one while their scores keep moving; on Huginn-3.5B and Ouro-1.4B, accounting for update direction and competitor pairing lowers mean earliest qualifying depth by a further 22.5-34.4% of total depth beyond translation removal.', zh: '用间隔分解刻画为何中间循环的答案已与最终答案一致、而分数仍在变化；在Huginn-3.5B与Ouro-1.4B上表明，计入更新方向与竞争者配对后，平均最早合格深度在去除共同平移的基础上再降低总深度的22.5-34.4%。' }, paper: 'https://arxiv.org/abs/2609.21383'
  },
  {
    id: '2609.21605', date: '2026-09-18', title: 'Trading Depth for Time in Recurrent Transformers', authors: 'Zeyi Huang et al.', venue: 'arXiv 2026', category: 'Latent Reasoning', tags: ['recurrent-depth', 'latent-thoughts', 'temporal-recurrence', 'parameter-efficiency'],
    summary: { en: 'Inserts a latent thought token between vocabulary tokens so a shared backbone refines the hidden state before predicting. Under matched training FLOPs it beats PonderLM-2 and overtakes a two-loop Transformer as compute rises, recovering 89% of the LRT depth-doubling gain at about half the parameters.', zh: '在相邻词表 token 之间插入一个潜在思考 token，让共享骨干在预测下一个词前精炼隐状态。在训练 FLOPs 匹配的情况下，它优于 PonderLM-2，并随计算量增加超过两循环 Transformer；以约一半参数取得 LRT 深度加倍所带来增益的 89%。' }, paper: 'https://arxiv.org/abs/2609.21605'
  },
  {
    id: '2609.21662', date: '2026-09-18', title: 'When Steering Fails in Latent Reasoning: A Latent-to-Language Transition Gap', authors: 'Gaoxiang Huang, Lei Qi', venue: 'arXiv 2026', category: 'Safety & Monitoring', tags: ['activation-steering', 'latent-cot', 'mechanistic-interpretability', 'transition-gap'],
    summary: { en: 'Finds that steering continuous thoughts transfers far more weakly to the generated answer than steering explicit chain-of-thought, even at comparable representation movement; abrupt output-distribution change at the latent-to-language boundary and weaker bidirectional control support a latent-to-language transition gap.', zh: '发现对连续思考做激活引导时，其对最终生成的影响远弱于对显式思维链的引导，即便表征位移幅度相当；潜空间到语言边界处输出分布的突变以及更弱的双向控制支持“潜在—语言转接鸿沟”的假设。' }, paper: 'https://arxiv.org/abs/2609.21662'
  },
  {
    id: '2609.23033', date: '2026-09-19', title: 'WaveFront Decoding: Parallelized Self-Speculative Decoding for Looped Language Models', authors: 'Hyeongju Ha, Jae-Joon Kim', venue: 'arXiv 2026', category: 'Systems & Applications', tags: ['speculative-decoding', 'parallel-decoding', 'inference-latency'],
    summary: { en: 'Wavefront Decoding packs token states from mixed recurrence depths into a single recurrent-block call, arranging them as a diagonal wavefront so shallow-depth drafting and full-depth verification run concurrently and the draft-then-verify phases of self-speculation disappear.', zh: 'WaveFront 解码把处于不同递归深度的 token 状态压进同一次循环块调用，排成对角波前，使浅层起草与全深度验证并发执行，从而消除自推测解码中“先起草后验证”的阶段划分。' }, paper: 'https://arxiv.org/abs/2609.23033'
  },
  {
    id: '2609.25778', date: '2026-09-22', title: 'Statistical Gains from Looped Estimation under Parameter Budgets', authors: 'Xinyu Tian, Xiaotong Shen', venue: 'arXiv 2026', category: 'Foundations & Theory', tags: ['approximation-theory', 'weight-sharing', 'minimax', 'parameter-efficiency'],
    summary: { en: 'Compares looped and untied estimators under a common parameter budget: a squared-Hellinger risk bound for looped sieve MLE and a minimax lower bound for untied families, with looped nets reaching the minimax rate up to log factors for Hölder-smooth targets and untied risk staying positive at sufficiently large fixed budgets.', zh: '在共同参数预算下比较循环与非共享（untied）估计器：给出循环筛极大似然的平方 Hellinger 风险上界与 untied 族的极小极大下界；对已知 Hölder 光滑度的目标，循环网络在对数因子内达到极小极大速率，且在足够大的固定预算下循环风险趋于零，而 untied 风险仍存在正下界。' }, paper: 'https://arxiv.org/abs/2609.25778'
  },
  {
    id: '2609.26487', date: '2026-09-22', title: 'When Recursive Models Finish Computing', authors: 'Hare Krishna et al.', venue: 'arXiv 2026', category: 'Broader Latent Reasoning', tags: ['trm', 'dynamics', 'sudoku', 'algorithmic-reasoning'],
    summary: { en: 'Extends TRM recurrence from 16 to 512 steps on 1,000 hard Sudokus, lifting exact-solve accuracy to 91.9% for the MLP variant, and identifies a shared signature of completed computation: locally contractive motion along the trajectory despite expanding directions elsewhere.', zh: '把 TRM 的循环从 16 步延长到 512 步，在 1000 道困难数独上使 MLP 变体的精确求解率升至 91.9%，并发现计算完成的共同标志：沿轨迹方向局部收缩，而其他方向仍可扩张。' }, paper: 'https://arxiv.org/abs/2609.26487'
  },
  {
    id: '2609.27373', date: '2026-09-23', title: 'Attention Routing Stabilizes Early: Working-Set Inference for Recurrent Language Models', authors: 'Ke Wan, Chen Chen', venue: 'arXiv 2026', category: 'Systems & Applications', tags: ['sparse-attention', 'inference-latency', 'attention-reuse'],
    summary: { en: 'Attention routing in looped LMs stabilizes well before hidden states do. WISE discovers a block-structured working set with full attention in early loops, then reuses that support while keeping attention weights and recurrent refinement dynamic, reaching 1.76x late-step attention speedup at 4K context.', zh: '循环语言模型的注意力路由比隐状态更早稳定。WISE 在前几轮用完整注意力发现块结构工作集，随后复用该支撑集而保留动态注意力权重与递归精炼，在 4K 上下文下取得 1.76 倍的后期注意力加速。' }, paper: 'https://arxiv.org/abs/2609.27373'
  },
  {
    id: '2609.28809', date: '2026-09-23', title: 'Stream Recursion Model (SRM)', authors: 'Asael Sorensen et al.', venue: 'arXiv 2026', category: 'Broader Latent Reasoning', tags: ['hrm', 'hierarchical-recurrence', 'mechanistic-interpretability', 'latent-reasoning'],
    summary: { en: 'Modifies HRM into multiple interacting latent streams updated by recursive refinement so that stream dynamics, causal contribution and routing become directly analyzable, matching GPT-2 per parameter while showing consistent specialization across streams.', zh: '将 HRM 改造为多个相互作用的潜在流并以递归精修更新，使流的动态、因果贡献与路由可直接分析；在单参数效率上匹敌 GPT-2，并显示各流具有稳定的专门化分工。' }, paper: 'https://arxiv.org/abs/2609.28809'
  },
  {
    id: '2609.29768', date: '2026-09-24', title: 'Depth through recurrence: Looped transformers for flow-matching TTS', authors: 'Jiabao Ai et al.', venue: 'arXiv 2026', category: 'Systems & Applications', tags: ['speech-synthesis', 'flow-matching', 'weight-sharing'],
    summary: { en: 'A controlled study of weight reuse in flow-matching TTS: seven loop layouts all execute 18 block calls per evaluation, and applying each of nine blocks twice preserves intelligibility and speaker similarity while using 47.1% fewer parameters than the unshared baseline.', zh: '该工作系统比较流匹配 TTS 中的权重复用布局：七种循环方案每次评估均执行 18 次块调用，其中把九个块各连续执行两次的方案在保持可懂度与说话人相似度的同时，比非共享基线少 47.1% 参数。' }, paper: 'https://arxiv.org/abs/2609.29768'
  },
  {
    id: '2609.29812', date: '2026-09-24', title: 'FlashLoop: Fast and Memory-Efficient Looped Transformers via Lazy Updates', authors: 'Wanqi Yang, Shiwei Liu', venue: 'arXiv 2026', category: 'Systems & Applications', tags: ['memory-efficiency', 'kv-cache', 'inference-latency', 'sparse-attention'],
    summary: { en: 'Most loop-time work is redundant: state changes concentrate on few tokens, attention-output differences on a sparse stable set of key columns, and inter-loop KV residuals quantize well. FlashLoop exploits these with lazy updates to cut loop FLOPs and KV memory while preserving accuracy.', zh: '循环中的大部分计算是冗余的：状态变化集中在少数 token，注意力输出差异由稀疏而稳定的 key 列主导，相邻轮 KV 残差也易于低比特量化。FlashLoop 据此采用惰性更新，在保持精度的同时降低逐轮算力与 KV 显存。' }, paper: 'https://arxiv.org/abs/2609.29812', code: 'https://github.com/Superone77/FlashLoop', project: 'https://superone77.github.io/FlashLoop/'
  },
  {
    id: '2609.33144', date: '2026-09-27', title: 'Beyond the Training Horizon: Mechanisms and Limits of Length Generalization in Looped Transformers', authors: 'Jia Liang, Xi Jin, Liangming Pan', venue: 'arXiv 2026', category: 'Foundations & Theory', tags: ['length-generalization', 'mechanistic-interpretability', 'weight-sharing', 'depth'],
    summary: { en: 'Contrasts two looped-Transformer recurrence schemes on polynomial iteration, finite-state composition and graph traversal, finding both generalize past the training horizon yet degrade at greater depth, and that recurrent states encode computational status as well as content.', zh: '从机制上对比两种循环 Transformer 递推方案在多项式迭代、有限状态复合与图遍历任务上的表现，发现二者都能超越训练长度泛化却在更深时退化，且循环状态同时编码内容与“是否仍可继续计算”的状态信息。' }, paper: 'https://arxiv.org/abs/2609.33144'
  },
  {
    id: '2609.33271', date: '2026-09-27', title: 'Next Thoughts Are Distributions: Generative Autoregressive Reasoning in the Latent Space', authors: 'Yang Li et al.', venue: 'arXiv 2026', category: 'Broader Latent Reasoning', tags: ['latent-reasoning', 'continuous-thought', 'diffusion', 'test-time-compute'],
    summary: { en: 'Models each next continuous thought as a multimodal distribution produced by a diffusion head over an autoregressive reasoner, so latent reasoning can branch; ATF improves math accuracy, benefits from reinforcement learning and extra test-time thinking, and covers more solutions across samples.', zh: '用扩散头在自回归推理器上把下一个连续思维建模为多峰分布，使潜在推理可以分支；ATF 提升数学准确率，并能从强化学习与额外测试时思考中获益，多次采样覆盖更多解法。' }, paper: 'https://arxiv.org/abs/2609.33271'
  },
  {
    id: '2610.08830', date: '2026-09-27', title: 'MoR-MLLM: Mixture of Recursions for Efficient Multimodal Large Language Models', authors: 'Pengcheng Zheng et al.', venue: 'arXiv 2026', category: 'Adaptive Compute', tags: ['mixture-of-recursions', 'adaptive-depth', 'depth-routing', 'multimodal'],
    summary: { en: 'MoR-MLLM brings Mixture-of-Recursions to multimodal LLMs, giving each token a learned recursive depth so visually or linguistically hard tokens get more computation while easy ones skip it, stabilized by three-stage tuning and an entropy-regularized routing loss.', zh: 'MoR-MLLM 把 Mixture-of-Recursions 引入多模态大模型，为每个 token 学习递归深度，使视觉或语言上困难的 token 获得更多计算、简单 token 跳过冗余操作，并用三阶段调优与熵正则路由损失稳定训练。' }, paper: 'https://arxiv.org/abs/2610.08830'
  },
  {
    id: '2609.34218', date: '2026-09-28', title: 'Loop Dropout: Regularizing Shared Updates in Looped Language Models', authors: 'Zirui Zhu et al.', venue: 'arXiv 2026', category: 'Training & Analysis', tags: ['lora', 'regularization', 'post-training', 'weight-sharing'],
    summary: { en: 'Identifies a late-loop bias in LoRA on looped LMs, where early loops receive little adaptation, and fixes it with stochastic masking of adapter applications plus inverse-survival rescaling, improving math, instruction tuning, and code at no inference cost.', zh: '发现LoRA用于循环语言模型时存在后循环偏置、前几个循环几乎得不到适配，并用适配器应用的随机掩码加逆生存重标定来修正，在不增加推理开销的情况下提升数学、指令微调与代码表现。' }, paper: 'https://arxiv.org/abs/2609.34218', code: 'https://github.com/NUS-HPC-AI-Lab/loop-dropout'
  },
  {
    id: '2609.34794', date: '2026-09-28', title: 'Where Do Embodied Decisions Come From? Rethinking Latent and Explicit Reasoning', authors: 'Yuan Lin et al.', venue: 'arXiv 2026', category: 'Broader Latent Reasoning', tags: ['latent-reasoning', 'vision-language-action', 'embodied', 'chain-of-thought'],
    summary: { en: 'Shows that intervening on explicit CoT collapses VLA navigation F1 from 72.14% to 11.84%, then proposes decide-then-explain, which predicts actions before explanations and beats think-then-act and no-CoT baselines while relying more on perception-grounded latent computation.', zh: '发现干预显式 CoT 会使 VLA 导航 F1 从 72.14% 跌至 11.84%，进而提出先决策后解释的范式：先预测动作再生成解释，在自动驾驶与机器人操作上优于先思考后行动与无 CoT 基线，且更依赖感知驱动的潜在计算。' }, paper: 'https://arxiv.org/abs/2609.34794', code: 'https://github.com/ocean-luna/openvla-decide-then-explain'
  },
  {
    id: '2609.35643', date: '2026-09-28', title: 'Not All Thinking is Created Equal: Latent Reasoning Discovers a Recurrent Search Algorithm for Depth Generalization', authors: 'Huzi Cheng, Zhewei Zhang', venue: 'arXiv 2026', category: 'Broader Latent Reasoning', tags: ['latent-reasoning', 'length-generalization', 'mechanistic-interpretability', 'probing'],
    summary: { en: 'Compares vanilla, CoT, pause-token and two latent-reasoning variants of one backbone on multi-hop reasoning, finding latent models generalize to longer hops because they learn a sparse recurrent search circuit that propagates reachability instead of relying on local graph features.', zh: '在同一主干上比较原始、CoT、停顿 token 与两种潜在推理变体，发现潜在模型能泛化到更多跳数，因为它们学到的是传播可达性的稀疏循环搜索回路，而非依赖局部图特征。' }, paper: 'https://arxiv.org/abs/2609.35643'
  },
  {
    id: '2609.35748', date: '2026-09-28', title: 'Improving Test-Time Scaling with Adaptive Looped Transformers', authors: 'Yichen You et al.', venue: 'arXiv 2026', category: 'Adaptive Compute', tags: ['adaptive-depth', 'halting', 'test-time-compute', 'latent-reasoning'],
    summary: { en: 'TaH2 jointly post-trains a looped backbone and an iteration decider supervised by lookahead labels marking whether another loop helps, concentrating extra iterations on tokens that benefit and raising the AIME accuracy-compute slope by 53% over the non-looped baseline.', zh: 'TaH2 将循环主干与迭代决策器联合后训练，用前瞻标签标注再做一次循环是否有益，从而把额外迭代集中在真正受益的 token 上，在 AIME 上把精度-计算斜率相对非循环基线提升 53%。' }, paper: 'https://arxiv.org/abs/2609.35748', code: 'https://github.com/thu-nics/TaH'
  },
  {
    id: '2609.35751', date: '2026-09-28', title: 'How to Loop MoE: Flatten the Experts, Untie the Attention', authors: 'Shouren Wang et al.', venue: 'arXiv 2026', category: 'Architectures & Scaling', tags: ['mixture-of-experts', 'weight-sharing', 'routing', 'language-modeling'],
    summary: { en: 'Asks how an MoE should be looped and answers with Foil: flatten expert layers so each pass routes over twice as many experts, and untie attention per pass while experts and routers stay shared, lowering loss and balancing routing at 100B tokens.', zh: '研究 MoE 应当如何循环，提出 Foil：压平专家层使每一轮从大一倍的专家池中路由，并让每轮拥有独立注意力参数而专家与路由器保持共享，在 100B token 上降低损失并改善路由均衡。' }, paper: 'https://arxiv.org/abs/2609.35751', code: 'https://github.com/SR-A-W/how-to-loop-moe'
  },
  {
    id: '2609.36159', date: '2026-09-28', title: 'Principled Thoughts for Latent Recursive LLM Systems', authors: 'Fahd Seddik, Fatemeh Fard', venue: 'arXiv 2026', category: 'Latent Reasoning', tags: ['latent-reasoning', 'training-objective', 'representation-supervision', 'multi-agent'],
    summary: { en: 'Argues that cross-entropy-only training leaves continuous thoughts unconstrained, proves four resulting failure modes, and turns causality, minimality, separability and stability into differentiable auxiliary losses. REST gains up to 7.5 points in single-agent and multi-agent latent recursion.', zh: '指出仅用交叉熵训练会使连续思考缺乏约束，证明由此产生的四种失效模式，并把因果性、最小性、可分离性与稳定性转化为可微辅助损失；REST 在单智能体与多智能体潜在递归中最多提升 7.5 个点。' }, paper: 'https://arxiv.org/abs/2609.36159', project: 'https://fard-lab.github.io/REST'
  },
  {
    id: '2609.36636', date: '2026-09-29', title: 'What Makes Recurrence Effective in Looped Language Models?', authors: 'Xinlin Zhuang et al.', venue: 'arXiv 2026', category: 'Latent Reasoning', tags: ['looped-transformer', 'input-injection', 'depth-extrapolation', 'recurrence'],
    summary: { en: 'Controlled study of when extra recurrence helps looped language models: reasoning improves beyond the training horizon while knowledge degrades, effective depth alone does not predict performance, and channel-wise history-state injection with timestep conditioning is more robust than conventional initial-state injection.', zh: '系统研究循环语言模型在何种条件下受益于额外循环：推理表现可在超出训练深度后继续提升，而知识类性能下降；仅凭有效深度不足以预测表现，层与迭代的分配方式同样重要；逐通道历史状态注入配合时间步条件化，比常规初始状态注入更稳健。' }, paper: 'https://arxiv.org/abs/2609.36636'
  },
  {
    id: '2609.36653', date: '2026-09-29', title: 'Scheduling Recursive Reasoning in Looped Transformers', authors: 'Boyuan Wang et al.', venue: 'arXiv 2026', category: 'Adaptive Compute', tags: ['adaptive-compute', 'recurrent-depth', 'test-time-compute', 'latent-reasoning'],
    summary: { en: 'TAPS decomposes the sensitivity of terminal loss to recurrent update scale into persistent-progress and centered-fluctuation terms and adapts the step size online; it improves terminal accuracy without retraining and, when folded into training, yields further gains with up to 1.56x wall-clock speedup at matched baseline accuracy.', zh: 'TAPS 把终端损失对递归更新尺度的敏感性分解为持续进展项与去中心波动项，并在推理时在线调整步长；无需重新训练即可提升终端精度，将该原则写入训练还可再获提升，并在匹配基线精度时实现最高 1.56 倍墙钟加速。' }, paper: 'https://arxiv.org/abs/2609.36653'
  },
  {
    id: '2609.37379', date: '2026-09-29', title: 'Looped Transformers as Optimizers', authors: 'Yulong Huang et al.', venue: 'arXiv 2026', category: 'Foundations & Theory', tags: ['theory', 'optimization', 'weight-sharing', 'fast-weights'],
    summary: { en: 'Treats the looped hidden state as fast weights and derives loop transitions in closed form from a projection, a local objective and an optimizer rule; aligning existing transitions\' input maps reduces training loss and improves commonsense accuracy, and the derived OperLoop improves generative performance at matched training FLOPs.', zh: '把循环隐状态视为快速权重，从投影、局部目标与优化器规则出发闭式推导循环转移，指出现有转移与之不匹配；对齐现有转移的输入映射后训练损失下降、常识准确率提升，而据此提出的 OperLoop 在匹配训练 FLOPs 下提升了生成性能。' }, paper: 'https://arxiv.org/abs/2609.37379'
  },
  {
    id: '2609.37432', date: '2026-09-29', title: 'Looped Actor: Depth-Recurrent Reasoning Models for Reinforcement Learning', authors: 'T. Konstantin Rusch et al.', venue: 'arXiv 2026', category: 'Adaptive Compute', tags: ['adaptive-compute', 'recurrent-depth', 'reinforcement-learning', 'halting'],
    summary: { en: 'Looped Actor is a depth-recurrent policy that refines a latent state toward a fixed point and varies its loop count with the state; it matches an untied baseline with 16x more parameters, and on Boxoban loop counts grow with the number of remaining pushes.', zh: 'Looped Actor 是一种深度循环策略，用共享块把隐状态迭代推向不动点，并按状态改变循环次数；它以远少参数追平 16 倍参数的非共享基线，且在 Boxoban 上循环次数随剩余推动步数增加。' }, paper: 'https://arxiv.org/abs/2609.37432', code: 'https://github.com/camail-official/LoopedActor'
  },
  {
    id: '2609.39740', date: '2026-09-30', title: 'LatentHarness: Learning Latent Actions for Memory and Reasoning via Counterfactual Policy Distillation', authors: 'Xiaoqiang Wang, Suyuchen Wang, Bang Liu', venue: 'arXiv 2026', category: 'Broader Latent Reasoning', tags: ['latent-reasoning', 'distillation', 'memory', 'long-context'],
    summary: { en: 'Treats memory access and latent computation as one sequential latent-action policy - THINK, RECALL or EXIT - trained by counterfactual policy distillation that branches each action and scores its effect, improving general and long-context reasoning by 2.8% and 10.0% relative, respectively, while running 5.9x faster.', zh: '把记忆访问与潜在计算统一为 THINK、RECALL、EXIT 三类潜在动作的序列决策，用反事实策略蒸馏对每个动作分支打分训练，在通用与长上下文推理基准上分别相对提升 2.8% 与 10.0%，并快 5.9 倍。' }, paper: 'https://arxiv.org/abs/2609.39740'
  },
  {
    id: '2609.39892', date: '2026-09-30', title: 'Shared Weights, Selected Computations: How Looped Transformers Route What Each Loop Does', authors: 'Jiaju Wu, Yi Hu, Muhan Zhang', venue: 'arXiv 2026', category: 'Latent Reasoning', tags: ['looped-transformer', 'routing', 'mechanistic-interpretability', 'latent-computation'],
    summary: { en: 'Asks whether every loop of a looped Transformer performs the same computation. On graph walks, loops can advance by different numbers of steps, and a learned linear map acting on the entering hidden state selects which learned transition the shared block executes.', zh: '追问循环 Transformer 的每一次循环是否执行相同计算。在图游走任务上，不同循环可前进不同步数，而作用在输入隐状态上的学习到的线性映射 J 会选择共享块执行哪一种已学会的转移。' }, paper: 'https://arxiv.org/abs/2609.39892'
  },
  {
    id: '2609.39967', date: '2026-09-30', title: 'What Limits Recursive Reasoning Models: Optimization, Architecture and Test-Time Scaling', authors: 'Yuliana Shakhvalieva et al.', venue: 'arXiv 2026', category: 'Broader Latent Reasoning', tags: ['hrm', 'trm', 'optimization', 'length-generalization'],
    summary: { en: 'Separates architecture, gradient horizon and state-update control across HRM, TRM and URM in one pipeline and finds an explicit hierarchy is unnecessary: a stable 13.6M model with an intermediate gradient horizon and large batches lifts Arithmetic OOD accuracy from 36.2% to 71.2%.', zh: '在同一实验流程中分离 HRM、TRM 与 URM 的架构、梯度视野与状态更新控制，发现显式层级结构并非必需：采用中等梯度视野与大物理批次的稳定 13.6M 模型把算术分布外准确率从 36.2% 提升到 71.2%。' }, paper: 'https://arxiv.org/abs/2609.39967'
  },
  {
    id: '2609.40305', date: '2026-09-30', title: 'Looped Diffusion Transformer', authors: 'Yong Xien Chng et al.', venue: 'arXiv 2026', category: 'Systems & Applications', tags: ['diffusion-transformer', 'text-to-image', 'weight-sharing'],
    summary: { en: 'Looped-DiT repeats shared Transformer blocks inside each denoising step and stabilizes the extra depth with deep supervision across loops plus self-modulating attention. A 260M looped model surpasses a 6.5x larger baseline while using 4.9x less inference compute.', zh: 'Looped-DiT 在每个去噪步内重复执行共享 Transformer 块，并用跨轮深监督与自调制注意力稳定额外深度；260M 参数的循环模型超过大 6.5 倍的基线，推理算力低 4.9 倍。' }, paper: 'https://arxiv.org/abs/2609.40305'
  },
  {
    id: '2609.40316', date: '2026-09-30', title: 'Scaling Laws for Looped Mixture of Experts', authors: 'Yanbei Chen, Anirudh Goyal, Raghuraman Krishnamoorthi', venue: 'arXiv 2026', category: 'Architectures & Scaling', tags: ['scaling-laws', 'mixture-of-experts', 'parameter-efficiency', 'compute-scaling'],
    summary: { en: 'Derives a joint scaling law over model size, data, sparsity and loop count through a bounded sparsity-conditional recurrence mapping, finding that sparsity buys roughly 3x active-parameter efficiency while recurrence buys roughly 2x total-parameter efficiency on reasoning.', zh: '通过有界的稀疏条件循环映射，把模型规模、数据、稀疏度与循环次数纳入统一缩放律，发现稀疏度带来约 3 倍激活参数效率，而循环在推理任务上带来约 2 倍总参数效率。' }, paper: 'https://arxiv.org/abs/2609.40316'
  },
  {
    id: '2610.00673', date: '2026-09-30', title: 'Closing the Loop: Practical Training Recipes for Looped Language Models', authors: 'Andrei Marchenko et al.', venue: 'arXiv 2026', category: 'Training & Analysis', tags: ['training-recipe', 'data-efficiency', 'weight-sharing', 'post-training'],
    summary: { en: 'Cuts from-scratch looped-LM training from 7.7T to 310B tokens with mid-training, warmup and stronger exit-gate regularization; a 1.4B looped model beats a parameter-matched dense baseline on all 12 benchmarks, and a single learned input-mixing scalar plus a smoothed exit loss converts a pretrained dense checkpoint.', zh: '通过中期训练、学习率预热与更强的退出门正则，把循环语言模型的从零训练成本从7.7T降到310B token；1.4B循环模型在全部12项基准上胜过参数匹配的稠密基线，而仅用一个可学习输入混合标量加平滑退出损失，即可把预训练稠密模型转为循环模型。' }, paper: 'https://arxiv.org/abs/2610.00673'
  },
  {
    id: '2610.01153', date: '2026-10-01', title: 'Looping Beyond Twice: A Scalable Recipe for Looped Mixture-of-Experts', authors: 'Di He et al.', venue: 'arXiv 2026', category: 'Architectures & Scaling', tags: ['mixture-of-experts', 'residual-scaling', 'stability', 'scaling'],
    summary: { en: 'Diagnoses why looped MoE stops paying off past two passes - residual variance growth and expert-selection collapse - then stabilizes recurrence with scaled residual updates, input re-injection, per-loop routers and a looping residual to reach 9-12 stable loops from 100M to 1.7B.', zh: '诊断循环 MoE 在两轮之后收益消失的原因——残差方差随迭代增长与专家选择塌缩，再用残差缩放、输入重注入、逐循环路由器与循环残差加以稳定，在 100M–1.7B 规模上稳定循环 9–12 轮。' }, paper: 'https://arxiv.org/abs/2610.01153'
  },
  {
    id: '2610.01981', date: '2026-10-01', title: 'Universal interpolation for deep residual self-attention networks', authors: 'Sibylle Marcotte, Joan Bruna', venue: 'arXiv 2026', category: 'Foundations & Theory', tags: ['universal-approximation', 'weight-sharing', 'expressivity', 'depth'],
    summary: { en: 'Asks how much a depth-only, heavily weight-tied attention stack can represent and proves that two frozen single-head residual softmax blocks with Gaussian-initialized projections can interpolate any collection of N token sequences of length n to any other such collection at continuous or finite depth, while characterizing the restrictions imposed by causal masking.', zh: '研究仅靠深度、高度权重共享的自注意力堆叠能表示多少函数，证明两个冻结的单头 softmax 残差块（高斯初始化投影）可在连续或有限深度下，把任意 N 条长度为 n 的 token 序列集合插值到另一同规模集合，并刻画因果掩码带来的限制及相应保证。' }, paper: 'https://arxiv.org/abs/2610.01981'
  },
  {
    id: '2610.02383', date: '2026-10-01', title: 'The Surprising Effectiveness of Shared Memory in Looped Transformers', authors: 'Giovanni Monea et al.', venue: 'arXiv 2026', category: 'Architectures & Scaling', tags: ['kv-cache', 'memory', 'language-modeling', 'weight-sharing'],
    summary: { en: 'Pretrains looped LMs so only the first recursion writes a KV cache while later recursions read it plus a short local window; sharing memory improves quality instead of costing it, cutting context memory 76-79% at five recursions from 150M to 1B.', zh: '预训练时只让第一轮循环写入 KV 缓存，后续循环读取该缓存并保留一小段本地窗口；共享记忆不但没有损害质量反而提升质量，在 150M–1B 规模、五轮循环下将上下文内存降低 76%–79%。' }, paper: 'https://arxiv.org/abs/2610.02383'
  },
  {
    id: '2610.02741', date: '2026-10-02', title: 'On the Chain-of-Thought Monitorability of Looped Language Models', authors: 'Han Wang, Ishwar B Balappanawar, Huan Zhang', venue: 'arXiv 2026', category: 'Safety & Monitoring', tags: ['monitorability', 'looped-transformer', 'chain-of-thought', 'safety'],
    summary: { en: 'First systematic evaluation of chain-of-thought monitorability in looped language models: across eight MonitorBench tasks in standard and stress-test settings, deeper loops reduce monitoring only on specific Logic/Science/Engineering cue-answer tasks, and looped models are not systematically less monitorable than size- or depth-matched non-looped ones.', zh: '首次系统评估循环语言模型的思维链可监控性：在 MonitorBench 八个任务的标准与压力测试设置下，更深的循环只在特定的逻辑、科学、工程类线索—答案任务上削弱监控；与参数量或深度匹配的非循环模型相比，循环模型并未系统性更难监控。' }, paper: 'https://arxiv.org/abs/2610.02741'
  },
  {
    id: '2610.04198', date: '2026-10-03', title: 'ALoDLM: Adaptively Looped Diffusion Language Models', authors: 'Liancheng Fang et al.', venue: 'arXiv 2026', category: 'Adaptive Compute', tags: ['adaptive-depth', 'latent-reasoning', 'compute-allocation'],
    summary: { en: 'ALoDLM replaces the uniform denoising depth of diffusion language models with token-adaptive latent recurrence: ready positions commit early while unresolved ones keep refining, and a token-wise schedule learned through a conditional NELBO improves quality-efficiency at 1.7B and 8B.', zh: 'ALoDLM 用 token 自适应的潜在递归取代扩散语言模型中统一的去噪深度：已经可以确定的位置提前提交，未解决的位置继续精炼，并通过条件 NELBO 学习 token 级计算调度，在 1.7B 与 8B 规模上改善质量-效率权衡。' }, paper: 'https://arxiv.org/abs/2610.04198', code: 'https://github.com/amazon-science/ALoDLM', project: 'https://alo-dlm.github.io'
  },
  {
    id: '2610.06949', date: '2026-10-03', title: 'AdaLoop: Adaptive-Depth Latent Reasoning for Audio Language Models', authors: 'Lee Seung-woo, Bowen Qi', venue: 'arXiv 2026', category: 'Adaptive Compute', tags: ['halting', 'adaptive-depth', 'latent-reasoning', 'multimodal'],
    summary: { en: 'AdaLoop adds a lightweight recurrent module that iterates a shared Transformer block over an audio representation and learns when to halt per audio-question pair, adding under 3% parameters and improving three audio LLMs by 2.9 to 3.8 points, with the largest gains on perception-heavy subtasks.', zh: 'AdaLoop 增加一个轻量循环模块，用共享 Transformer 块反复精炼音频表示，并为每个音频-问题对学习何时停止，参数量增加不足 3%，在三个音频大模型上平均提升 2.9 至 3.8 分，最大增益出现在感知密集型子任务上。' }, paper: 'https://arxiv.org/abs/2610.06949'
  },
  {
    id: '2610.06666', date: '2026-10-05', title: 'What Matters for Latent Reasoning with Flow Matching', authors: 'Yassine Ouali, Adrian Bulat, Georgios Tzimiropoulos', venue: 'arXiv 2026', category: 'Latent Reasoning', tags: ['latent-reasoning', 'flow-matching', 'training-objective', 'continuous-thought'],
    summary: { en: 'Derives FLaRe from five requirements for a latent thought (useful, diverse, explainable, refinable, efficient): a flow-matching recipe covering what the latent encodes, where to train the flow and how to read out, reaching 97% of explicit-CoT accuracy at a quarter of the latency.', zh: '从潜在思考应满足的五项要求（有用、多样、可解释、可精炼、高效）出发提出 FLaRe：一套流匹配训练配方，涵盖潜在空间编码什么、在何处训练流以及如何读出答案，以四分之一延迟达到显式 CoT 97% 的准确率。' }, paper: 'https://arxiv.org/abs/2610.06666'
  },
  {
    id: '2610.06833', date: '2026-10-05', title: 'Towards Looped Models Done Right, Part II: Rethinking at Fixed Points', authors: 'Benhao Huang et al.', venue: 'arXiv 2026', category: 'Training & Analysis', tags: ['fixed-point', 'input-injection', 'depth-prior', 'truncated-backprop'],
    summary: { en: 'Argues that near-fixed-point recurrent states license truncated backprop, terminal KV sharing, faster distilled prefill, and replay-based RL, then improves the two ingredients shaping those fixed points: a learned entropy-regularized depth prior and orthogonal input injection.', zh: '指出接近不动点的循环状态可支撑截断反传、末端KV共享、更快的蒸馏预填充与基于回放的强化学习，并改进塑造这些不动点的两个训练要素：带熵正则的可学习深度先验与正交输入注入。' }, paper: 'https://arxiv.org/abs/2610.06833'
  },
  {
    id: '2610.07591', date: '2026-10-06', title: 'Recurrent Looped Transformer', authors: 'Yifan Zhang et al.', venue: 'arXiv 2026', category: 'Architectures & Scaling', tags: ['cross-token-recurrence', 'state-tracking', 'length-generalization', 'weight-sharing'],
    summary: { en: 'Splits layers into a parallel causal encoder and a recurrent decoder that merges each token\'s encoder output with the previous token\'s decoder state, so computation depth grows with sequence length at fixed per-token cost and parity generalizes to 256 bits.', zh: '把层拆分为并行因果编码器与循环解码器，解码器将当前 token 的编码输出与上一 token 的解码状态合并，使计算深度随序列长度增长而单 token 成本固定，奇偶校验可泛化到 256 位。' }, paper: 'https://arxiv.org/abs/2610.07591', code: 'https://github.com/yifanzhang-pro/recurrent-looped-tranformer'
  },
  {
    id: '2610.07907', date: '2026-10-06', title: 'Continuous Memory Machines', authors: 'Ciaran Regan et al.', venue: 'arXiv 2026', category: 'Broader Latent Reasoning', tags: ['continuous-thought', 'recurrent-memory', 'memory', 'interpretability'],
    summary: { en: 'Splits recurrent state into matrix-valued short- and long-term memories with distinct roles, jointly read and written by a Transformer, improving generalization over memory-augmented baselines on algorithmic, in-context and recurrent reasoning while keeping the Continuous Thought Machine\'s interpretable attention.', zh: '把循环状态拆分为承担不同角色的矩阵值短期与长期记忆，由 Transformer 联合读写，在算法、上下文学习与循环推理任务上优于既有记忆增强网络，同时保留连续思维机可解释的注意力模式。' }, paper: 'https://arxiv.org/abs/2610.07907'
  },
  {
    id: '2610.09013', date: '2026-10-06', title: 'Enabling Dynamic Computation in Looped LMs', authors: 'Aayush Mishra et al.', venue: 'arXiv 2026', category: 'Adaptive Compute', tags: ['halting', 'exit-policy', 'kv-cache', 'adaptive-depth'],
    summary: { en: 'Ouro-style looped LMs do not realize dynamic computation in practice because every loop needs its own KV cache; a best-available KV caching scheme cuts FLOPs and KV memory by up to 30% at full-depth performance, and a corrected early-exit prior lets tokens exit at heterogeneous depths.', zh: '作者指出 Ouro 式循环语言模型因每一轮循环都需要独立 KV 缓存，在实践中并未真正实现动态计算；“最佳可用”KV 缓存策略在保持全深度性能的同时把 FLOPs 与 KV 内存最多减少 30%，修正后的早退先验则让 token 按难度在不同深度退出。' }, paper: 'https://arxiv.org/abs/2610.09013'
  },
  {
    id: '2610.09876', date: '2026-10-07', title: 'Think Before You Paint: Recursive Latent Reasoning for Diffusion Models', authors: 'Paweł Skierś et al.', venue: 'arXiv 2026', category: 'Broader Latent Reasoning', tags: ['trm', 'diffusion', 'latent-reasoning', 'vision'],
    summary: { en: 'Places a small TRM-style Thinker inside every denoising step of a frozen diffusion model, reasoning over learned tokens and steering generation through ControlNet, which solves 92.5% of hard MNIST Sudoku with 10M parameters and no symbolic supervision.', zh: '在冻结扩散模型的每个去噪步内嵌入小型 TRM 式 Thinker，在学到的 token 网格上推理并通过 ControlNet 引导生成，仅用 10M 参数、无需符号监督即解出 92.5% 的困难 MNIST 数独。' }, paper: 'https://arxiv.org/abs/2610.09876'
  },
  {
    id: '2610.10381', date: '2026-10-07', title: 'ResidualQuant: KV Cache Quantization for Looped Transformers with 2-Bit Residuals', authors: 'Heejun Kim et al.', venue: 'arXiv 2026', category: 'Systems & Applications', tags: ['kv-cache', 'quantization', 'memory-efficiency'],
    summary: { en: 'KV states in looped Transformers repeat across loops. ResidualQuant stores the final loop at higher precision and encodes earlier loops as INT2 residuals with least-squares scaling and rotations, plus loop-wise mixed precision, cutting KV storage 80.7% while keeping accuracy near BF16.', zh: '循环 Transformer 各轮的 KV 状态高度相似。ResidualQuant 以最后一轮 KV 为高精度参考，把前面各轮编码为带最小二乘缩放与旋转的 INT2 残差，并配合逐轮混合精度，将 KV 存储压缩 80.7%，精度仍接近 BF16。' }, paper: 'https://arxiv.org/abs/2610.10381'
  },
  {
    id: '2610.10623', date: '2026-10-07', title: 'Recurrent Self-Improvement: Dynamic Cross-Loop On-Policy Distillation for Looped Language Models', authors: 'Yi Wang et al.', venue: 'arXiv 2026', category: 'Training & Analysis', tags: ['distillation', 'post-training', 'recurrent-depth', 'self-improvement'],
    summary: { en: 'Uses a looped model\'s own frozen terminal loop as a compute-privileged teacher for its intermediate loops on student-generated rollouts, giving dense cross-loop supervision without external teachers; a dynamic variant refreshes the teacher as shared weights update.', zh: '把循环模型自身冻结的末端循环当作算力更强的教师，在学生自生成的轨迹上指导中间循环，无需外部教师即可获得跨循环的稠密监督；动态版本随共享权重更新持续刷新教师。' }, paper: 'https://arxiv.org/abs/2610.10623'
  },
  {
    id: '2610.10625', date: '2026-10-07', title: 'Safe at One Loop, Risky at Another: Aligning Safety Across Recurrent Depths in Looped Language Models', authors: 'Yi Wang et al.', venue: 'arXiv 2026', category: 'Safety & Monitoring', tags: ['safety-alignment', 'depth-robustness', 'jailbreak', 'looped-lm'],
    summary: { en: 'Shows that one looped LM can be safe at one inference depth and jailbreakable at another, with attacks transferring across depths; proposes SafeBridge, which adds depth-specific control and selective state bridging over shared recurrent layers with joint safety supervision across depths.', zh: '揭示同一循环语言模型在不同推理深度上可能一边安全、一边可被越狱，且攻击可跨深度迁移；提出 SafeBridge，在共享循环层上加入深度特定控制与选择性状态桥接，并跨深度联合施加安全监督。' }, paper: 'https://arxiv.org/abs/2610.10625'
  },
  {
    id: '2610.10996', date: '2026-10-07', title: 'Invariant-Measure Reasoners: Stable Representations for Latent Reasoning', authors: 'Yuto Inui, Takuya Konishi, Yoshinobu Kawahara', venue: 'arXiv 2026', category: 'Foundations & Theory', tags: ['fixed-point', 'latent-reasoning', 'convergence', 'stability'],
    summary: { en: 'Observes that recurrently updated latents can settle on a compact set without reaching a fixed point, and predicts from the invariant measure over that set, stabilising answers across depths and sometimes exploiting non-fixed-point dynamics rather than suppressing them.', zh: '注意到反复更新的隐状态可能收敛到一个紧集却不收敛到不动点，于是用该集合上的不变测度做预测，使不同循环深度下的答案更稳定，并在某些情形下反而利用了这种非不动点动力学。' }, paper: 'https://arxiv.org/abs/2610.10996'
  },
  {
    id: '2610.11472', date: '2026-10-08', title: 'From Chain-of-Thought to Loops: Non-Autoregressive Latent Reasoning via Looped Transformers', authors: 'Gerard Grau García et al.', venue: 'arXiv 2026', category: 'Latent Reasoning', tags: ['latent-reasoning', 'non-autoregressive', 'looped-transformer', 'latent-workspace'],
    summary: { en: 'Replaces left-to-right latent generation with iterative refinement of a compact latent workspace: a shared Transformer is reapplied several times, a probabilistic head samples latent tokens in parallel, and those condition an autoregressive decoder. Matches explicit-CoT accuracy on HumanEval and MBPP at 42x lower reasoning-phase latency.', zh: '用对紧凑潜在工作区的迭代精炼取代从左到右的潜在生成：共享 Transformer 反复应用若干次后，由概率头并行采样潜在 token 来条件化自回归解码器；在 HumanEval 与 MBPP 上准确率与显式 CoT 相当，而推理阶段延迟降至约 1/42。' }, paper: 'https://arxiv.org/abs/2610.11472'
  },
  {
    id: '2610.11570', date: '2026-10-08', title: 'Scaling to Tens of Thousands of Test-Time Iterations with Loop-Native Attention Residuals', authors: 'Pengxiang Li et al.', venue: 'arXiv 2026', category: 'Architectures & Scaling', tags: ['residual-scaling', 'overthinking', 'test-time-compute', 'test-time-depth'],
    summary: { en: 'Argues looped Transformers need loop-native residuals: content-weighted, temporally decayed aggregation of past recurrent states suppresses unreliable updates and lets a 7M model keep improving beyond 20,000 test-time iterations on Sudoku-Extreme.', zh: '主张循环 Transformer 需要专属的循环原生残差：以内容加权与时间衰减聚合历史循环状态，抑制不可靠更新，使 7M 参数模型在数独极限版上超过两万次测试时迭代仍持续提升。' }, paper: 'https://arxiv.org/abs/2610.11570', project: 'https://huggingface.co/pengxiang/InfiLoop-Sudoku'
  },
  {
    id: '2610.12448', date: '2026-10-08', title: 'One Block, Multiple Depths: Recurrent Vision Transformers with Depth-Programmed Experts', authors: 'Adrian Bulat, Yassine Ouali, Georgios Tzimiropoulos', venue: 'arXiv 2026', category: 'Architectures & Scaling', tags: ['vision-transformer', 'mixture-of-experts', 'elastic-depth', 'weight-sharing'],
    summary: { en: 'Applies a single ViT block repeatedly and restores depth-specific FFNs through a continuous depth coordinate that mixes a small shared expert bank, matching full-depth encoders with about 70% fewer stored parameters and supporting resampled elastic deployment depths.', zh: '反复应用单个 ViT 块，并用连续深度坐标混合一个小型共享专家库来恢复各循环深度特有的 FFN，以约少 70% 的存储参数达到全深度编码器精度，并支持重采样的弹性部署深度。' }, paper: 'https://arxiv.org/abs/2610.12448'
  },
  {
    id: '2610.12582', date: '2026-10-08', title: 'One Model to Loop Them All: Elastic Latent Recurrence for Language Models', authors: 'Faisal Ladhak et al.', venue: 'arXiv 2026', category: 'Adaptive Compute', tags: ['budget-conditioning', 'adaptive-depth', 'looped-transformer', 'compute-allocation'],
    summary: { en: 'Elastic Latent Recurrence trains looped LMs so one checkpoint reaches near-parity with a non-recurrent model at a single loop and gains accuracy with each extra loop, using gated state updates, mixed loop counts, and loop-index/budget conditioning; the 4B model adds 7.25 points at four loops.', zh: 'Elastic Latent Recurrence 训练出的循环语言模型在单循环时即可接近同规模非循环模型的精度，并随循环次数增加持续提升；其关键在于门控状态更新、混合循环数训练以及按循环序号与预算进行条件化，4B 模型四循环时提升 7.25 分。' }, paper: 'https://arxiv.org/abs/2610.12582'
  },
  {
    id: '2610.13041', date: '2026-10-09', title: 'RAMP: Recurrent Adaptive Mixed Precision for Efficient Prefill in Recurrent-Depth Language Models', authors: 'Ke Wan, Chen Chen', venue: 'arXiv 2026', category: 'Systems & Applications', tags: ['mixed-precision', 'quantization', 'prefill', 'inference-latency'],
    summary: { en: 'Quantization error injected early in a recurrent trajectory is attenuated by later loops, so RAMP runs early refinement in low-precision weight-activation arithmetic and restores full precision for terminal loops, keeping prefill quality with up to 1.16x first-prefill speedup at 4K context.', zh: '递归早期注入的量化误差会被后续轮次逐步衰减。RAMP 因此让前段递归使用低精度权重-激活计算，仅在末端若干轮恢复高精度，在 4K 上下文下保持预填充质量并获得最高 1.16 倍的首次预填充加速。' }, paper: 'https://arxiv.org/abs/2610.13041'
  },
  {
    id: '2610.13106', date: '2026-10-09', title: 'Scaling RNA Foundation Models through Iterative Refinement', authors: 'Pengan Chen et al.', venue: 'arXiv 2026', category: 'Systems & Applications', tags: ['genomics', 'rna', 'iterative-refinement'],
    summary: { en: 'Eco-RNA is an 80M-parameter RNA foundation model whose shared, input-conditioned Transformer core is applied repeatedly, making inference depth a post-training knob; increasing refinement from one to four iterations improves RNAGym fitness prediction at fixed parameters.', zh: 'Eco-RNA 是 80M 参数的 RNA 基础模型，其共享的输入条件 Transformer 核心被反复应用，使推理深度成为训练后可调的旋钮；在参数固定时，把精炼轮次从 1 增加到 4 可提升 RNAGym 适应度预测。' }, paper: 'https://arxiv.org/abs/2610.13106'
  },
  {
    id: '2610.14252', date: '2026-10-09', title: 'Adaptive-Depth Is a Finishing Stage', authors: 'Andrei Piterbarg et al.', venue: 'NeurIPS 2026 AXIOM Workshop', category: 'Training & Analysis', tags: ['curriculum', 'adaptive-depth', 'training-compute', 'depth-extrapolation'],
    summary: { en: 'Fixed-first training holds a fixed shallow depth for most of the run and varies depth only in a short final phase, cutting modeled training compute by 45% at 200M and 31-37% at 1B parameters while keeping NLL within 0.5% and 0.8% respectively.', zh: '固定优先训练在大部分训练中保持较浅的固定深度，只在最后阶段改变深度；在2亿参数下把建模训练算力降低45%、在10亿参数下降低31-37%，NLL分别控制在0.5%与0.8%以内。' }, paper: 'https://arxiv.org/abs/2610.14252'
  },
  {
    id: '2610.14456', date: '2026-10-10', title: 'Learning to Extrapolate in Depth with Looped Transformers', authors: 'Huitao Yang et al.', venue: 'arXiv 2026', category: 'Foundations & Theory', tags: ['depth-generalization', 'fixed-point', 'theory', 'weight-sharing'],
    summary: { en: 'Analyses depth extrapolation on all-pairs graph connectivity and shows that, under exchangeability and symmetric positive initialization, population training at depth K converges to an update rule governed by a single propagation-versus-fitting parameter, yielding a finite window of safe test depths with explicit endpoints and a certified depth gain that grows exponentially as training depth outpaces training hardness.', zh: '以全对连通性任务分析深度外推，证明在可交换性与对称正初始化条件下，深度 K 上的总体训练（population training）收敛为由单一参数控制的更新规则，该参数在传播与拟合之间权衡，由此得到端点显式的有限安全测试深度窗口；当训练深度超出训练难度越多，认证的深度增益呈指数增长。' }, paper: 'https://arxiv.org/abs/2610.14456'
  },
  {
    id: '2610.15218', date: '2026-10-10', title: 'Running Fewer Loops Removes Refusal Behaviour in Recurrent-Depth Language Models', authors: 'Seyedarmin Azizi et al.', venue: 'arXiv 2026', category: 'Safety & Monitoring', tags: ['adaptive-depth', 'exit-policy', 'safety', 'recurrent-depth'],
    summary: { en: 'Across four Ouro checkpoints and Huginn, cutting loop counts degrades safety far more than accuracy, with harmful-help rate rising 5.3x at half depth; existing early-exit rules do not spend extra loops on harmful requests, whereas training at randomized depths repairs the gap.', zh: '作者在四个 Ouro 检查点与 Huginn 上减少循环次数，发现安全性下降远大于精度损失——半深度时有害请求获得帮助的比例上升 5.3 倍；现有早退规则不会为有害请求分配更多循环，而随机深度训练能修复这一缺口。' }, paper: 'https://arxiv.org/abs/2610.15218'
  },
  {
    id: '2610.16368', date: '2026-10-12', title: 'LoopQuant: Accurate and Efficient Post-Training Quantization for Looped Transformers', authors: 'Zhixiong Zhao et al.', venue: 'arXiv 2026', category: 'Systems & Applications', tags: ['quantization', 'low-bit', 'deployment'],
    summary: { en: 'LoopQuant canonicalizes activations across recurrent states, allocates per-loop activation precision under a fixed bit budget, and calibrates in task space so quantized inference follows the low-bit recurrent trajectory; on Ouro-2.6B its W4A4 setting outperforms all W4A8 baselines.', zh: 'LoopQuant 统一跨轮递归状态的激活分布，在固定比特预算下按轮次敏感度分配激活精度，并在任务空间校准，使量化推理贴合低比特递归轨迹；在 Ouro-2.6B 上其 W4A4 配置超过所有 W4A8 基线。' }, paper: 'https://arxiv.org/abs/2610.16368'
  },
  {
    id: '2610.17877', date: '2026-10-13', title: 'LoopREG: Representation Supervision Enables Test-Time Recurrent Depth in Diffusion Transformers', authors: 'Zipeng Wang et al.', venue: 'arXiv 2026', category: 'Architectures & Scaling', tags: ['denoising-recursion', 'representation-alignment', 'depth-extrapolation', 'vision-transformer'],
    summary: { en: 'Supervises a recurrent diffusion Transformer\'s shared block with a pretrained visual encoder\'s representation, so extra inference visits extrapolate beyond training depth, cutting a SiT-B/2 local-REG baseline\'s FID from 15.08 to 4.91, with a third visit improving a two-visit checkpoint from 14.71 to 5.34.', zh: '用预训练视觉编码器的表征监督循环扩散 Transformer 的共享块，使额外推理轮次能外推到训练深度之外：将 SiT-B/2 的局部 REG 基线 FID 从 15.08 降至 4.91，第三次访问则把两轮检查点的 FID 从 14.71 改善到 5.34。' }, paper: 'https://arxiv.org/abs/2610.17877'
  },
  {
    id: '2610.18127', date: '2026-10-13', title: 'Monitoring latent reasoning in looped language models', authors: 'Pawel Olszowiec et al.', venue: 'arXiv 2026', category: 'Safety & Monitoring', tags: ['monitoring', 'mechanistic-interpretability', 'looped-lm', 'probing'],
    summary: { en: 'Builds a five-lens mechanistic inspection protocol and applies it to eight looped language models from four families, separating carry loops (Ouro, LoopUS), which pass the prompt only inside the looped state, from re-read loops (Parcae, Huginn, Rec-OLMo), which re-supply it at every iteration.', zh: '提出包含五个视角的机制可解释性检查流程，并应用于四个家族的八个循环语言模型，区分“携带式循环”（Ouro、LoopUS，提示仅随循环状态传递）与“重读式循环”（Parcae、Huginn、Rec-OLMo，每次迭代重新注入提示）。' }, paper: 'https://arxiv.org/abs/2610.18127'
  },
  {
    id: '2610.18174', date: '2026-10-13', title: 'Looped Reasoning Finishes Earlier Than You Think', authors: 'Sumin Park, T. Konstantin Rusch', venue: 'arXiv 2026', category: 'Foundations & Theory', tags: ['convergence', 'fixed-point', 'gauge-symmetry', 'latent-reasoning'],
    summary: { en: 'Shows that slowly decaying oscillatory modes can impose their convergence rate on coupled latent dynamics, then introduces QRR, a gauge-equivariant recurrent reasoner with exact per-token phase-rotation symmetry that avoids forming a dominant slow oscillatory bottleneck while leaving reasoning-relevant quotient dynamics decoupled, converging faster on Sudoku, Maze and Mini-ARC.', zh: '指出缓慢衰减的振荡模态可能主导耦合隐动力学的收敛速率，进而提出具有精确逐 token 相位旋转对称性的规范等变循环推理器 QRR；该设计不再形成主导性的慢振荡瓶颈，同时保持推理相关商动力学解耦，在 Sudoku、Maze 与 Mini-ARC 上收敛更快。' }, paper: 'https://arxiv.org/abs/2610.18174'
  },
  {
    id: '2610.18649', date: '2026-10-13', title: 'Tiny Recursive Message Passing', authors: 'Tommaso Salvatori et al.', venue: 'arXiv 2026', category: 'Broader Latent Reasoning', tags: ['trm', 'tiny-model', 'length-generalization', 'algorithmic-reasoning'],
    summary: { en: 'Ports the TRM recipe - deep supervision, truncated recursions and test-time deduction - onto message passing networks, reaching about 99% on Sudoku-Extreme with a 16k-parameter model trained in ten minutes and transferring zero-shot to larger N-queens and SAT instances.', zh: '把 TRM 的深监督、截断递归与测试时演绎流程移植到消息传递网络，仅用 16k 参数、十分钟训练的模型即在数独极限版上达到约 99%，并零样本迁移到更大规模的 N 皇后与 SAT 实例。' }, paper: 'https://arxiv.org/abs/2610.18649'
  },
  {
    id: '2610.19768', date: '2026-10-14', title: 'Learning to Compute Is Not Learning to Retain or Reuse in Looped Transformers', authors: 'Peilong Zhou et al.', venue: 'arXiv 2026', category: 'Latent Reasoning', tags: ['hidden-state-recurrence', 'overthinking', 'depth-extrapolation', 'looped-transformer'],
    summary: { en: 'Separates failed computation, lost retention, and non-reusable states in looped Transformers using in-context Mealy machines with exact hidden-state counterfactuals: models trained to answer at loop 32 keep only 22% of those answers at loop 64, while random-position supervision keeps 99.8%.', zh: '用带有精确隐状态反事实的上下文 Mealy 机，把循环 Transformer 的失败拆分为计算失败、保持丢失与状态不可复用：训练在 32 次循环作答的模型到 64 次循环只剩 22% 的答案，而随机位置监督可保留 99.8%。' }, paper: 'https://arxiv.org/abs/2610.19768'
  },
  {
    id: '2610.21182', date: '2026-10-15', title: 'Does Latent Chain-of-Thought Actually Reason? A Single, Unifying Taxonomy for Latent Reasoning', authors: 'Jingjie Qiu et al.', venue: 'arXiv 2026', category: 'Broader Latent Reasoning', tags: ['coconut', 'latent-cot', 'mechanistic-interpretability', 'taxonomy'],
    summary: { en: 'Across 21 model-task configurations, combines chain deletion, content replacement, probing and trajectory analysis to show that on logical tasks COCONUT often carries an answer readable before the chain begins, and proposes a taxonomy separating what a latent chain represents from how the model uses it.', zh: '在 21 组模型-任务配置中结合链删除、内容替换、探针与轨迹分析，发现在逻辑任务上 COCONUT 往往在链开始前就已编码可读答案，并提出区分潜在链所表示的内容与模型实际使用方式的统一分类法。' }, paper: 'https://arxiv.org/abs/2610.21182'
  },
  {
    id: '2610.21594', date: '2026-10-15', title: 'LoopAhead: Speculating Ahead for Faster Decoding in Looped Language Models', authors: 'Zixuan Liu et al.', venue: 'arXiv 2026', category: 'Systems & Applications', tags: ['speculative-decoding', 'inference-latency', 'serving'],
    summary: { en: 'LoopAhead adds a lightweight lookahead drafter that predicts several future tokens from early-loop states, lets deeper loops decide which speculative branches to continue or pause, and keeps the full-depth model as final arbiter, reaching up to 7.82x decoding speedup over autoregressive decoding.', zh: 'LoopAhead 引入轻量前瞻起草器，利用早期循环状态一次预测多个未来 token，再由更深轮次决定哪些推测分支继续或暂停，最终由全深度模型裁决，相对自回归解码最高取得 7.82 倍加速。' }, paper: 'https://arxiv.org/abs/2610.21594'
  },
  {
    id: '2610.22075', date: '2026-10-15', title: 'Retrofitting Recurrent Vision-Language Models from Pretrained Backbones', authors: 'Madhav Iyengar, Andreas Geiger, Hilde Kühne', venue: 'arXiv 2026', category: 'Systems & Applications', tags: ['vision-language-model', 'weight-sharing', 'deployment'],
    summary: { en: 'The authors prune layers from a pretrained VLM\'s language backbone, loop over a subset of survivors with a linear adapter that fuses preceding-layer tokens, and recover quality through language-only pretraining, projector alignment and visual instruction tuning, outperforming the unpruned baseline with 23.3% fewer language parameters.', zh: '作者裁剪预训练 VLM 语言骨干的层数，用融合前层 token 的线性适配器循环剩余层中的一部分，并通过纯语言预训练、投影器对齐与视觉指令微调恢复性能，在语言参数减少 23.3% 的同时超过未剪枝基线。' }, paper: 'https://arxiv.org/abs/2610.22075', project: 'https://madhavesdios.github.io/recurrent-vlms'
  },
  {
    id: '2610.22796', date: '2026-10-16', title: 'Causal Latent Workspaces for Looped Transformers', authors: 'Ilia Zaznov', venue: 'arXiv 2026', category: 'Latent Reasoning', tags: ['latent-workspace', 'looped-transformer', 'architecture', 'language-modeling'],
    summary: { en: 'Adds a causal, content-addressable prefix workspace to an anchored four-round shared-depth Transformer: each position writes gated vectors into prefix-specific latent slots and retrieves a summary before the next block application, achieving the best mean held-out perplexity in five of six settings against five Transformer controls.', zh: '在锚定的四轮共享深度循环 Transformer 中加入因果、按内容寻址的前缀工作区：每个位置把门控向量写入前缀专属的潜在槽位，并在下一次共享块运算前取回摘要；在六种设置中的五种取得最优平均留出困惑度，优于五个 Transformer 对照组。' }, paper: 'https://arxiv.org/abs/2610.22796'
  },
  {
    id: '2610.22924', date: '2026-10-16', title: 'Sep-Latent: Separator Tokens as Natural Compression Anchors for Implicit Reasoning', authors: 'Yinlong Xu et al.', venue: 'arXiv 2026', category: 'Broader Latent Reasoning', tags: ['coconut', 'implicit-cot', 'adaptive-depth', 'compression'],
    summary: { en: 'Uses separator tokens as structural anchors with an attention-decay mechanism and multi-level distillation so latent reasoning can terminate adaptively by query difficulty, reaching 56.8% on GSM8k-Aug with only 5.4 latent tokens on average.', zh: '以分隔符 token 作为结构锚点，配合注意力衰减与多层蒸馏，使潜在推理可按问题难度自适应终止，在 GSM8k-Aug 上平均仅用 5.4 个潜在 token 即达到 56.8% 准确率。' }, paper: 'https://arxiv.org/abs/2610.22924'
  },
  {
    id: '2610.23036', date: '2026-10-16', title: 'Towards Looped Models Done Right, Part I: Topology, Input Injection, Recurrent-State Design', authors: 'Benhao Huang et al.', venue: 'arXiv 2026', category: 'Architectures & Scaling', tags: ['prelude-loop-coda', 'weight-sharing', 'mixture-of-experts', 'looped-stack'],
    summary: { en: 'Isolates three design axes of looped LMs - where recurrence sits, how inputs are injected, and how recurrent state is organized - and finds the complete Huginn-style design, built on a prelude-recurrent block-coda sandwich, beats Ouro at 730M and transfers to MoE at 8B-A0.8B (32B-A3B unrolled).', zh: '系统拆解循环语言模型的三个设计轴——循环位于何处、输入如何注入、循环状态如何组织，发现以 prelude-recurrent block-coda 夹层为核心的完整 Huginn 式设计在 730M 规模上优于 Ouro，并可迁移到 8B-A0.8B（展开后 32B-A3B）的 MoE 模型。' }, paper: 'https://arxiv.org/abs/2610.23036', code: 'https://github.com/ifm-ai/xllm-loop'
  },
  {
    id: '2610.24135', date: '2026-10-16', title: 'Inside the Loop: A Mechanistic Study of Weight-Tied Transformers on Depth-Bound Algorithmic Tasks', authors: 'Magnus Sesodia et al.', venue: 'NeurIPS 2026', category: 'Training & Analysis', tags: ['mechanistic-interpretability', 'probing', 'weight-sharing', 'algorithmic-reasoning'],
    summary: { en: 'On directed permutation traversal with per-hop ground truth, a four-layer block iterated eight times solves every seed, whereas an identically trained untied model of equal effective depth fails unless given a lower learning rate or intermediate-layer supervision; probing and interventions show an iteration-budget-aware staircase.', zh: '在有逐跳真值的有向置换遍历任务上，四层块迭代八次可在所有随机种子下解出，而同等有效深度、同样训练的非绑定模型除非降低学习率或监督其中间层，否则始终做不到；探针与干预显示循环模型形成随迭代预算调整的逐步推进阶梯。' }, paper: 'https://arxiv.org/abs/2610.24135', code: 'https://github.com/magnus-sesodia/insidetheloop'
  },
  {
    id: '2610.24998', date: '2026-10-18', title: 'Block Recursive Transformers for Structured Parameter Sharing', authors: 'Josep Marques et al.', venue: 'EMNLP Findings 2026', category: 'Architectures & Scaling', tags: ['weight-sharing', 'recursive-block', 'recursive-transformer', 'language-modeling'],
    summary: { en: 'Shows that sharing granularity is a key factor alongside sharing amount: partitioning layers into contiguous blocks that are each reused before advancing balances local refinement against depth-wise differentiation, beating layer-wise and whole-stack recursive sharing up to 1.7B parameters.', zh: '指出共享粒度是与共享比例并列的关键因素：将层划分为连续块并逐块递归复用，在局部精修与深度差异化之间取得平衡，在 1.7B 参数以内优于逐层共享与整栈循环复用。' }, paper: 'https://arxiv.org/abs/2610.24998', project: 'https://aim-skku.github.io/BRT/'
  },
  {
    id: '2610.25004', date: '2026-10-18', title: 'UpLoop: Upcycling Large Language Models with Gated Loop', authors: 'Tieyuan Chen et al.', venue: 'arXiv 2026', category: 'Architectures & Scaling', tags: ['retrofit', 'pretrained-llm', 'gating', 'depth-extrapolation'],
    summary: { en: 'Upcycles a pretrained LLM into a looped one by recurring each selected layer locally and adding hidden-wise gates on the attention and MLP residual branches, breaking the two-loop saturation of prior looped models and gaining 6.17 points across 20 benchmarks at three loops.', zh: '通过逐层局部循环，并在注意力与 MLP 残差分支上加入隐维门控，把预训练 LLM 升级为循环模型，突破以往两轮即饱和的限制，三轮时在 20 个基准上平均提升 6.17 个百分点。' }, paper: 'https://arxiv.org/abs/2610.25004'
  },
  {
    id: '2610.25086', date: '2026-10-18', title: 'Dual-Slot: From Serial Loops to Parallel Slots in Language Models', authors: 'Yiqin Hao et al.', venue: 'arXiv 2026', category: 'Architectures & Scaling', tags: ['parallel-loops', 'latency', 'kv-cache', 'language-modeling'],
    summary: { en: 'Removes the serial dependency between loop iterations by splitting computation into a latent slot and a prediction slot, so the current token consumes the previous token\'s deep state and paired invocations replace sequential ones, retaining 93.1-96.5% (dense) and 98.1-99.6% (MoE) of vanilla decoding throughput.', zh: '将循环迭代拆分为潜在槽与预测槽，使当前 token 复用上一 token 的深层状态，用成对调用取代串行调用，在保持自回归生成的同时保留原始解码吞吐：稠密模型 93.1%–96.5%，MoE 模型 98.1%–99.6%。' }, paper: 'https://arxiv.org/abs/2610.25086'
  },
  {
    id: '2610.25612', date: '2026-10-19', title: 'Curriculum Learning Teaches LLMs Long-Horizon Implicit Reasoning, Up To A Limit', authors: 'Jimson Huang et al.', venue: 'arXiv 2026', category: 'Broader Latent Reasoning', tags: ['implicit-cot', 'curriculum-learning', 'length-generalization', 'depth-extrapolation'],
    summary: { en: 'Fine-tunes on progressively larger vocabularies and lookaheads, letting Qwen3-0.6B reach 98% accuracy at lookahead 256 versus 45% without curriculum, but progress follows a saturating exponential implying a finite intrinsic implicit-reasoning depth that grows with model size.', zh: '通过逐步增大词表与前瞻步数的课程微调，使 Qwen3-0.6B 在前瞻 256 步时达到 98%（无课程仅 45%），但进步呈饱和指数趋势，说明隐式推理深度存在随模型规模增长的内在上限。' }, paper: 'https://arxiv.org/abs/2610.25612'
  },
  {
    id: '2610.25646', date: '2026-10-19', title: 'Spherical Fixed-Point Reasoners: Adaptive Loop Halting on the Hypersphere', authors: 'Arber Zela et al.', venue: 'arXiv 2026', category: 'Adaptive Compute', tags: ['halting', 'fixed-point', 'adaptive-compute', 'latent-reasoning'],
    summary: { en: 'SFPRM moves the damped fixed-point loop of FPRM onto the unit hypersphere, turning input injection, damping, and halting into geodesic operations that are bounded by construction; it beats FPRM on Sudoku-Extreme, Maze-Hard, and Mini-ARC while allocating test-time compute more effectively.', zh: 'SFPRM 把 FPRM 的阻尼不动点循环搬到单位超球面上，使输入注入、阻尼与停机都成为测地线操作并天然有界；在 Sudoku-Extreme、Maze-Hard 与 Mini-ARC 上优于 FPRM，且测试时计算分配更有效。' }, paper: 'https://arxiv.org/abs/2610.25646', code: 'https://github.com/arberzela/sfprm'
  },
  {
    id: '2610.25998', date: '2026-10-19', title: 'Internalizing Chain-of-thought into Looped Transformers', authors: 'Kehang Zhou, Pinyan Lu', venue: 'arXiv 2026', category: 'Foundations & Theory', tags: ['turing-completeness', 'latent-reasoning', 'expressivity', 'chain-of-thought'],
    summary: { en: 'Constructs constant-bit-size looped Transformers that interpolate between explicit chain-of-thought and latent thought, proving that L loops cut a time-t, space-s Turing-machine simulation\'s context and emitted-token counts by a factor of L (given s(n)^{1/k}=Ω(L)) relative to the unlooped queue-machine baseline.', zh: '构造常位宽循环 Transformer，可在显式思维链与隐式思考之间插值；证明在 s(n)^{1/k}=Ω(L) 的条件下，用 L 次循环模拟时间 t、空间 s 的图灵机时，相对非循环队列机基线，上下文窗口与生成 token 数均缩小约 L 倍。' }, paper: 'https://arxiv.org/abs/2610.25998'
  },
  {
    id: '2610.26030', date: '2026-10-19', title: 'Truncate or Not? A Scaling Study of Looped Transformers with Truncated Backpropagation', authors: 'Xuyuan Xiong et al.', venue: 'arXiv 2026', category: 'Training & Analysis', tags: ['truncated-backprop', 'scaling-law', 'training-compute', 'recurrent-depth'],
    summary: { en: 'Varies model size, tokens, and forward/backward loop counts across nearly 600 runs and fits one scaling law in effective parameters; at matched compute, full BPTT through fewer loops beats truncated training, and two trained loops is the best looped setting.', zh: '在近600次训练中联合改变模型规模、token预算与前向/反向循环数，并用有效参数拟合统一的缩放律；等算力下，用更少循环做完整BPTT优于截断训练，训练两个循环是循环模型的最优设置。' }, paper: 'https://arxiv.org/abs/2610.26030'
  },
  {
    id: '2610.26666', date: '2026-10-19', title: 'Nested Shared-Operator Recursion on ARC-AGI-1: An Empirical Study of HRM, TRM and URM', authors: 'Sara Neri et al.', venue: 'arXiv 2026', category: 'Broader Latent Reasoning', tags: ['hrm', 'trm', 'arc-agi', 'negative-result'],
    summary: { en: 'Tests whether nesting a persistent intermediate state inside HRM, TRM and URM, so repeated fast-state updates are integrated through the same operator, helps on ARC-AGI-1; at matched parameters and a single-GPU budget it finds no consistent advantage and specifies a confirmatory protocol.', zh: '在 HRM、TRM 与 URM 中加入持久的中间状态，使快速状态的反复更新经同一算子整合，检验嵌套递归能否提升 ARC-AGI-1 表现；在参数匹配且单卡预算下未发现一致优势，并给出后续确证实验方案。' }, paper: 'https://arxiv.org/abs/2610.26666'
  },
  {
    id: '2610.26747', date: '2026-10-19', title: 'recAMPLIFY: Large-Scale Pretraining of Recursive Protein Language Models', authors: 'Saurav Jha et al.', venue: 'arXiv 2026', category: 'Adaptive Compute', tags: ['halting', 'adaptive-compute', 'recurrent-depth', 'protein'],
    summary: { en: 'recAMPLIFY pretrains a weight-tied protein language model whose core refines residues over an adjustable number of cycles, then adds Gated Mixture Recurrence, a learned residual gate unifying halting and gating that cuts expected layer depth by up to 37% while halt depth tracks biological properties.', zh: 'recAMPLIFY 预训练一个权重共享的蛋白质语言模型，其核心以可变循环次数精炼残基表示，并提出 Gated Mixture Recurrence：用学习到的残差门把停机与门控统一为单一自适应计算目标，使期望层深最多降低 37%，且停机深度与生物学性质相关。' }, paper: 'https://arxiv.org/abs/2610.26747', code: 'https://github.com/chandar-lab/AMPLIFY/tree/recamplify'
  },
  {
    id: '2610.27559', date: '2026-10-20', title: 'Exploring Recurrent-Depth Language Models for Multitask Clinical Text Processing', authors: 'Xi Yang et al.', venue: 'arXiv 2026', category: 'Systems & Applications', tags: ['clinical-nlp', 'deployment', 'fine-tuning'],
    summary: { en: 'Jointly fine-tuning Ouro-1.4B-Thinking, Ouro-2.6B-Thinking, HRM-Text-1B and Qwen3 baselines on nine clinical datasets, the authors evaluate on four held-out sets (13 total): Ouro-1.4B-Thinking beats Qwen3-1.7B on 11 datasets, Ouro-2.6B-Thinking is competitive with Qwen3-8B on most tasks, and HRM-Text-1B is mixed, with the largest gains on inference and question answering.', zh: '作者在 9 个临床数据集上联合微调 Ouro-1.4B/2.6B-Thinking、HRM-Text-1B 与 Qwen3 基线，并在 4 个留出集（共 13 个数据集）上评估：Ouro-1.4B-Thinking 在 11 个数据集上优于 Qwen3-1.7B，Ouro-2.6B-Thinking 在多数任务上可与 Qwen3-8B 匹敌，HRM-Text-1B 表现不一，推理与问答类任务提升最大。' }, paper: 'https://arxiv.org/abs/2610.27559'
  },
  {
    id: '2610.28339', date: '2026-10-20', title: 'HistoLoop: Iterative Contextual Inference with a Looped Transformer for Histology-Based Spatial Gene Expression Prediction', authors: 'Ziang Liu et al.', venue: 'arXiv 2026', category: 'Systems & Applications', tags: ['genomics', 'spatial-transcriptomics', 'vision-transformer'],
    summary: { en: 'HistoLoop casts spatial gene-expression prediction as iterative contextual inference: a shared spatial Transformer aggregates spot states into multi-resolution context tokens, cross-attention retrieves spot-specific context, and a memory-mediated update carries state to the next resolution, giving the highest macro-average under HEST-Bench HVG50.', zh: 'HistoLoop 把空间基因表达预测建模为迭代上下文推断：共享空间 Transformer 将 spot 状态聚合为多分辨率上下文 token，交叉注意力检索 spot 专属上下文，再经记忆介导的更新把状态带到下一分辨率，在 HEST-Bench HVG50 上领先。' }, paper: 'https://arxiv.org/abs/2610.28339'
  },
  {
    id: '2610.28489', date: '2026-10-20', title: 'Asymmetric Looped Transformers: Fixed Global Representations for an Iterative Decoder', authors: 'Cheng Liang et al.', venue: 'arXiv 2026', category: 'Architectures & Scaling', tags: ['weight-sharing', 'kv-cache', 'language-modeling', 'context-anchor'],
    summary: { en: 'Separates context construction from state refinement: a single-pass encoder writes global KV caches that stay fixed while a weight-tied recurrent decoder attends to them jointly with its own local KV, improving perplexity and zero-shot accuracy up to 1B.', zh: '将上下文构建与状态精修分离：单遍编码器写出固定的全局 KV 缓存，权重共享的循环解码器在同一次 softmax 中同时关注全局 KV 与自身局部 KV，在 1B 规模上改善困惑度与零样本准确率。' }, paper: 'https://arxiv.org/abs/2610.28489'
  },
  {
    id: '2610.28498', date: '2026-10-20', title: 'Present but Hard to Read: Probing Latent Reasoning with Minimal Pairs', authors: 'Aur Shalev Merin', venue: 'arXiv 2026', category: 'Latent Reasoning', tags: ['probing', 'mechanistic-interpretability', 'ouro', 'latent-reasoning'],
    summary: { en: 'Minimal-pair probing of Ouro-1.4B and Qwen 2.5-1.5B finds a copied digit in a code shared across questions (readout about 0.9), while a one-prompt-at-a-time probe barely reads it; a small signal for the unwritten intermediate sum is readable but not used.', zh: '对 Ouro-1.4B 与 Qwen 2.5-1.5B 做最小对比探测：被复制的数字存在于跨问题共享的编码中（读出值约 0.9），而一次只看一个提示的探针几乎读不出；未写出的中间和虽有微弱信号且可读，却并未真正被使用。' }, paper: 'https://arxiv.org/abs/2610.28498'
  },
  {
    id: '2610.28540', date: '2026-10-20', title: 'Predictive Latents for Autoregressive Language Models: Possibility, Gauge, and Obstruction', authors: 'Yuzhou Hong', venue: 'arXiv 2026', category: 'Foundations & Theory', tags: ['latent-reasoning', 'theory', 'identifiability', 'fixed-point'],
    summary: { en: 'Separates token, teacher-forced and open-loop risks for iterated latents, showing that under a full-rank-covariance statistic, a linear least-squares transition and a refit unembedding a width-k latent matches the Bayes token predictor up to an invertible gauge, and that small one-step losses do not certify token prediction or free rollout unless a rank/injectivity condition is stated.', zh: '把迭代隐状态的风险拆成 token 风险、教师强制风险与开环风险；在满秩协方差统计量、线性最小二乘转移与重新拟合的 unembedding 条件下，宽度 k 的隐状态可在可逆规范变换意义下匹配贝叶斯预测器，而单步损失很小并不能证明 token 预测或自由展开可靠，除非同时给出秩或单射条件。' }, paper: 'https://arxiv.org/abs/2610.28540'
  },
  {
    id: '2610.28871', date: '2026-10-20', title: 'How Much Gradient Does Truncated Backprop Lose in Looped Transformers?', authors: 'Aur Shalev Merin', venue: 'arXiv 2026', category: 'Training & Analysis', tags: ['truncated-backprop', 'gradient-flow', 'training-dynamics', 'fixed-point'],
    summary: { en: 'Measures, exactly and for every truncation length from one backward pass, the weight gradient discarded by last-k-loop training on nine looped language models: it sits near the output, shrinks during fine-tuning, and shows no demonstrated advantage over simple rules in predicting truncation\'s training cost.', zh: '在九个循环语言模型上，用一次反向传播精确算出每种截断长度所丢弃的权重梯度：该梯度集中在输出端、在微调过程中变小，且未能证明比无需测量的简单规则更能预测截断的训练代价。' }, paper: 'https://arxiv.org/abs/2610.28871'
  },
  {
    id: '2610.30066', date: '2026-10-21', title: 'Looped Uniform Diffusion Language Models', authors: 'Saiteja Utpala et al.', venue: 'arXiv 2026', category: 'Architectures & Scaling', tags: ['denoising-recursion', 'language-modeling', 'weight-sharing', 'compute-scaling'],
    summary: { en: 'Adds selective looping inside each denoising step of uniform diffusion language models, cutting training FLOPs by up to 3.3x at matched validation NLL and lowering generation perplexity at a fixed denoising budget, with loop-count distributions favoring smaller counts.', zh: '在均匀扩散语言模型的每个去噪步内加入选择性循环，在相同验证 NLL 下最多减少 3.3 倍训练算力，并在固定去噪步数下降低生成困惑度；训练时偏向较小循环次数的分布更高效。' }, paper: 'https://arxiv.org/abs/2610.30066'
  },
  {
    id: '2610.30128', date: '2026-10-21', title: 'Think Harder Where It Matters: Item-Level Adaptive Recursion for Sequential Recommendation', authors: 'Zhanshuo Cao et al.', venue: 'arXiv 2026', category: 'Adaptive Compute', tags: ['halting', 'adaptive-depth', 'exit-policy', 'recommendation'],
    summary: { en: 'LoopRec applies one weight-shared block recurrently in sequential recommendation and puts a lightweight binary exit-or-continue gate at each recursion boundary, turning fixed depth into a per-item property; learned allocation sends deeper computation to lower-frequency items and recent interactions.', zh: 'LoopRec 在序列推荐中反复应用单个权重共享块，并在每个递归边界设置轻量二分类“退出或继续”门，把固定深度变成逐物品的自适应属性；学习到的分配会把更深计算给低频物品与近期交互。' }, paper: 'https://arxiv.org/abs/2610.30128', code: 'https://github.com/Elpmis117/LoopRec'
  },
  {
    id: '2610.30824', date: '2026-10-22', title: 'Loop to Look Better: Learning Adaptive Depth for Question-Guided Perception in Vision-Language Models', authors: 'Wencheng Ye et al.', venue: 'arXiv 2026', category: 'Adaptive Compute', tags: ['adaptive-depth', 'halting', 'vision-transformer', 'mixture-of-recursions'],
    summary: { en: 'LoopLook gives pretrained VLMs encoder-side recurrent perception: a middle-to-late vision-encoder window is revisited with question injection, a learned stopping mechanism sets visual depth, and a token-wise Mixture-of-Looks merges loop representations, gaining up to 8.6% for 5.1-6.5% TTFT overhead.', zh: 'LoopLook 为预训练视觉语言模型引入编码器侧的循环感知：带问题注入地反复访问视觉编码器中后段，用学习到的停机机制决定视觉深度，并以 token 级 Mixture-of-Looks 融合各轮表示，最高提升 8.6%，首 token 时间仅增加 5.1-6.5%。' }, paper: 'https://arxiv.org/abs/2610.30824'
  },
  {
    id: '2610.31633', date: '2026-10-22', title: 'BeNice! Closing Looping\'s Inference-Memory Gap via KV-Sharing', authors: 'Hayden Prairie et al.', venue: 'arXiv 2026', category: 'Systems & Applications', tags: ['kv-cache', 'memory-efficiency', 'weight-sharing'],
    summary: { en: 'Looped models build a separate KV cache per recurrence, so inference memory grows with depth. A two-stage recipe uses stochastic-depth pretraining to induce contractive residual dynamics, then BeNice! broadcasts the final loop\'s cache into the first, matching unshared finetuning perplexity without per-loop caches.', zh: '循环模型每轮递归都会单独生成一份 KV 缓存，推理显存随深度线性增长。该工作采用两阶段方案：先用随机深度预训练诱导收缩型残差动力学，再用 BeNice! 把最后一轮递归的 KV 缓存广播到第一轮，在达到与非共享微调相当困惑度的同时消除逐轮缓存。' }, paper: 'https://arxiv.org/abs/2610.31633'
  },
  {
    id: '2610.32246', date: '2026-10-23', title: 'Do Halting Heads Really Save Compute in Looped Language Models?', authors: 'Tsung-Han Wu, Minsuk Heo, Kenny Tan', venue: 'arXiv 2026', category: 'Adaptive Compute', tags: ['halting', 'adaptive-compute', 'negative-result', 'evaluation'],
    summary: { en: 'Pretraining looped language models from scratch up to 1.3B parameters, the authors find that halting heads trained on a mix of all iterations predict tokens need under half the iterations, yet the standard stopping rule still runs almost every iteration because training never scores the single iteration where a token stops. Scoring every iteration fixes this only with a strong early-stop penalty, and average iterations per token overstate savings because batched generation runs until the slowest token stops; they recommend reporting actual iterations with the stopping threshold and batch size, plus a pre-training test that bounds a head\'s gain.', zh: '作者从零预训练最多 1.3B 参数的循环语言模型，发现用所有迭代混合训练的停机头预测 token 只需不到一半迭代，但标准停止规则仍几乎每轮都运行，因为训练从未单独给 token 真正停止的那一轮打分。逐轮打分只有在很强的早停惩罚下才有效；按 token 平均迭代数会高估节省，因为批量生成要等到最慢 token 停止。作者建议报告实际执行迭代数、停止阈值与批量大小，并给出训练停机头前即可界定其收益的测试。' }, paper: 'https://arxiv.org/abs/2610.32246'
  },
  {
    id: '2610.32492', date: '2026-10-23', title: 'Accordion: Elastic-Depth Inference via Fixed-Prefix Layer Looping', authors: 'Yudong Zhang et al.', venue: 'arXiv 2026', category: 'Architectures & Scaling', tags: ['elastic-depth', 'mixture-of-experts', 'inference-budget', 'layer-looping'],
    summary: { en: 'Accordion is a mixture-of-experts model that exposes five inference budgets through fixed-prefix layer looping, with the smallest budget equal to the unlooped model; one budget is sampled per micro-batch during joint pretraining, and the budgets are preserved through supervised fine-tuning and reinforcement learning with parameter-group merging and budget-matched multi-teacher distillation. After 3.6T pretraining tokens, deeper inference raises the five-category macro-average over 37 tasks by 3.01 points for Accordion-6B-A0.5B, with the middle budget capturing 89% of the gain at half the additional layer executions.', zh: 'Accordion 是一个通过固定前缀层循环提供五档推理预算的混合专家模型，最小预算即未循环模型；联合预训练时每个 micro-batch 采样一档预算，并在监督微调与强化学习阶段通过参数组合并与预算匹配的多教师蒸馏保留各档能力。经 3.6T token 预训练后，Accordion-6B-A0.5B 增加推理深度使其在 37 个任务上的五类宏平均提升 3.01 个百分点，中间预算以一半的额外层执行量取得 89% 的增益。' }, paper: 'https://arxiv.org/abs/2610.32492'
  },
  {
    id: '2610.33360', date: '2026-10-23', title: 'LSTM-Style Looped Transformers with Shared KV Caches', authors: 'Andreas Kirsch', venue: 'arXiv 2026', category: 'Architectures & Scaling', tags: ['kv-cache', 'weight-sharing', 'recurrent-depth', 'language-modeling'],
    summary: { en: 'An LSTM-style looped Transformer shares one KV cache across its recurrent core. At width 1024 it uses 40.4% fewer parameters than an untied control at nearly matched forward FLOPs and cuts persistent cache sets from fifteen to four; a consistency loss over the final 10% of training aligns cache entries from parallel and recursive passes, removing 81-89% of the continuation-loss penalty across three widths on FineWeb, while the loss cost of weight tying is smallest at lower token budgets.', zh: '一种 LSTM 风格的循环 Transformer 在其循环核心中共享同一份 KV 缓存。宽度 1024 时，它在几乎匹配前向 FLOPs 的条件下比非绑定对照少 40.4% 参数，并把持久缓存组从十五个减到四个；训练最后 10% 加入一致性损失，使并行与递归两条路径产生的缓存条目对齐，在 FineWeb 三个宽度上消除 81%–89% 的续写损失惩罚，且权重绑定带来的损失代价在 token 预算较低时最小。' }, paper: 'https://arxiv.org/abs/2610.33360'
  },
  {
    id: '2610.33517', date: '2026-10-24', title: 'One Model, Two Paths: Balancing Single-Pass and Looped Performance in Language Models', authors: 'Jiarun Shen, Lei Zhao, Xiao Li', venue: 'arXiv 2026', category: 'Training & Analysis', tags: ['weight-sharing', 'training-objective', 'looped-inference', 'language-modeling'],
    summary: { en: 'A pretrained model can support both single-pass and looped inference by reusing middle-layer weights for extra computation, but looped-only training degrades the single-pass path. Jointly supervising both outputs with weighted losses, plus guidance from the frozen original model, largely removes that degradation while preserving looped gains over ordinary continued training; most of the benefit comes from tuning the single-pass loss weight.', zh: '预训练模型可以复用中间层权重做额外计算，从而同时支持单遍与循环推理，但只训练循环路径会损害单遍质量。用加权损失联合监督两路输出，并加入冻结原模型的指导，可在保留循环增益的同时基本消除单遍性能退化；其中大部分收益来自调整单遍损失的权重。' }, paper: 'https://arxiv.org/abs/2610.33517'
  },
  {
    id: '2610.34157', date: '2026-10-25', title: 'LoopGR: Parameter-Efficient Scaling for Generative Recommendation via Recurrent Depth', authors: 'Huizhe Zhang et al.', venue: 'arXiv 2026', category: 'Systems & Applications', tags: ['recommendation', 'recurrent-depth', 'parameter-efficiency', 'distillation'],
    summary: { en: 'LoopGR scales generative recommendation along recurrent depth: a shared generative decoder alternates with a lightweight context updater, and recurrent trajectory self-distillation distills a low-budget student from a high-budget teacher by matching both predictive distributions and evolution directions. It consistently beats strong generative-recommendation baselines and, versus a representative encoder-decoder baseline, achieves better performance with up to 52% fewer parameters.', zh: 'LoopGR 沿循环深度扩展生成式推荐：共享生成解码器与轻量上下文更新器交替运行，并用循环轨迹自蒸馏把高预算教师蒸馏为低预算学生，同时对齐预测分布与演化方向。它在多个强生成式推荐基线上稳定领先；相较代表性编码器-解码器基线，以最多减少 52% 的模型规模取得更优性能。' }, paper: 'https://arxiv.org/abs/2610.34157'
  },
  {
    id: '2610.34173', date: '2026-10-25', title: 'Reasoning or Just Prompting? Probing the Mechanism of Latent Chemical Reasoning', authors: 'Kaiyuan Lu, Jiatong Li, Yatao Bian', venue: 'arXiv 2026', category: 'Broader Latent Reasoning', tags: ['latent-reasoning', 'probing', 'soft-prompt', 'mechanistic-interpretability'],
    summary: { en: 'Probing LatentChem-style latent chemical reasoning, the authors find that swapping or moderately perturbing intermediate latent states barely changes accuracy, while removing them entirely can cause a large drop: the states matter, but their molecule-specific content much less. A single fixed prefix shared across molecules reproduces LatentChem performance, and a learned static soft prompt matches per-input latent generation in controlled models, suggesting latent chemical reasoning is better viewed as soft prompting than as a hidden reasoning chain.', zh: '作者探测 LatentChem 式潜在化学推理，发现替换或适度扰动中间潜在状态几乎不改变准确率，而完全移除它们会造成明显下降：这些状态本身重要，但其分子特异内容影响很小。一个跨分子共享的固定前缀即可复现 LatentChem 的性能，在受控模型中学习到的静态 soft prompt 也能媲美逐输入生成潜在状态，说明潜在化学推理更像 soft prompting 而非隐藏的推理链。' }, paper: 'https://arxiv.org/abs/2610.34173'
  },
  {
    id: '2610.34427', date: '2026-10-25', title: 'ScaleRLT: Exact Log-Probabilities and Fast Deferred Rollouts for Reinforcement Learning on Looped Transformers', authors: 'Dezhen Lu, Zixiang Ni, Runguo Li', venue: 'arXiv 2026', category: 'Systems & Applications', tags: ['reinforcement-learning', 'rollout-engine', 'log-probabilities', 'grpo'],
    summary: { en: 'ScaleRLT makes deferred rollouts for looped models exact for on-policy RL: a hybrid log-probability takes its value from a no-grad replay through the rollout schedule and its gradient from the dense learner, reproducing rollouts bit for bit across 167 FP32 and 28 bf16 cells and matching a float64 GRPO loss to 3.1e-4. On one GPU deferral raises rollout throughput by 1.47-1.56x, and in a two-node GRPO loop one-wave KV admission and CUDA graphs shorten an update by 2.71x; over 100 updates held-out GSM8K accuracy rises from 23% to 82% with the mixed-depth readout.', zh: 'ScaleRLT 让循环模型在 on-policy 强化学习中的延迟 rollout 变得精确：混合对数概率用无梯度回放按 rollout 调度得到数值、用稠密学习器提供梯度，在 167 个 FP32 与 28 个 bf16 单元中逐位复现 rollout，并使完整 GRPO 损失与 float64 参考匹配到 3.1e-4。单 GPU 上延迟调度把 rollout 吞吐提高 1.47–1.56 倍；两节点 GRPO 中，单波 KV 准入与 CUDA graph 把一次更新缩短 2.71 倍；100 次更新后，混合深度读出让留出集 GSM8K 准确率从 23% 升到 82%。' }, paper: 'https://arxiv.org/abs/2610.34427'
  },
  {
    id: '2610.34563', date: '2026-10-25', title: 'Recursive CLIP: Vision-Language Distillation with Looped Transformer Blocks', authors: 'Szymon Mazurek, Alberto Presta, Michał Byra', venue: 'arXiv 2026', category: 'Architectures & Scaling', tags: ['vision-language', 'weight-sharing', 'knowledge-distillation', 'clip'],
    summary: { en: 'Studies recursive CLIP backbones that apply N transformer blocks M times with N × M fixed to ViT-B depth, in two variants: rCLIP with a recursive vision encoder only and r2CLIP with both encoders recursive, under direct contrastive training and distillation from a DFN-2B ViT-B/16 teacher on CC3M/CC12M. CLIP tolerates substantial recurrent block reuse on zero-shot classification, retrieval, few-shot learning, grounding and concept unlearning, with effects depending on the encoder and task, while storing and adapting far fewer distinct blocks.', zh: '研究递归 CLIP 骨干：用 N 个 Transformer 块重复 M 次，并保持 N×M 等于 ViT-B 深度；分为仅视觉编码器递归的 rCLIP 与双编码器递归的 r2CLIP，在直接对比训练和从 DFN-2B 预训练的 ViT-B/16 教师向 CC3M/CC12M 蒸馏两种设定下评估。CLIP 能承受较大的循环块复用，在零样本分类、跨模态检索、少样本学习、视觉定位与概念遗忘上均可用，效果取决于编码器与任务，同时显著减少需存储和适配的不同块数量。' }, paper: 'https://arxiv.org/abs/2610.34563'
  },
  {
    id: '2610.34639', date: '2026-10-25', title: 'Cross-Loop Query Handoff: How Later Loops Redirect Two-Hop Retrieval in the Ouro Looped Language Models', authors: 'Ziyu Mu, Zehua Wang', venue: 'arXiv 2026', category: 'Training & Analysis', tags: ['mechanistic-interpretability', 'ouro', 'attention-queries', 'two-hop-retrieval'],
    summary: { en: 'Transplanting attention queries between loops at the same layer, head and final prompt position in Ouro-1.4B and Ouro-2.6B, the authors show that injecting loop-3 queries into loop 1 rescues 90% and 97% of synthetic two-hop questions answered incorrectly at loop 1 but correctly at loop 3, versus 24% and 21% for shuffled donors. Late keys and values rescue far fewer targets, and on natural questions the effect is smaller and replicates only in Ouro-2.6B, identifying a transferable late-loop query collection rather than a single-vector handoff.', zh: '作者在 Ouro-1.4B 与 Ouro-2.6B 中，于相同层、注意力头与最终提示位置之间移植不同循环的注意力 query：把 loop-3 的 query 注入 loop 1，可挽救 90% 与 97% 在 loop 1 答错、在 loop 3 答对的合成两跳问题，而打乱来源的对照仅 24% 与 21%。后轮 key/value 能挽救的目标少得多；在自然问题上效果更小且仅在 Ouro-2.6B 复现，说明可迁移的是后轮 query 集合而非单向量交接。' }, paper: 'https://arxiv.org/abs/2610.34639', code: 'https://github.com/Muuzzziiy/cql-handoff'
  },
  {
    id: '2610.35229', date: '2026-10-26', title: 'Joint Latent Reasoning and Observation for Agentic Video Understanding', authors: 'Junzhang Liu et al.', venue: 'arXiv 2026', category: 'Broader Latent Reasoning', tags: ['latent-reasoning', 'video-understanding', 'distillation', 'agentic-reasoning'],
    summary: { en: 'LARVA distills multi-round video agents through jointly learned latent reasoning and visual observations: an observer passes compact continuous representations to a reasoner that selects the next acquisition action or answers, with action and answer supervision propagating through the interface; observation reconstruction and reasoning-distribution alignment add supervision from textual teacher trajectories. With 4B and 7B backbones it is strong on five video benchmarks, and the 7B model beats a textual chain-of-thought student by 5.1, 2.5 and 3.7 points on VideoHolmes, Video-MME and LVBench.', zh: 'LARVA 通过联合学习潜在推理与视觉观察来蒸馏多轮视频智能体：观察者把紧凑连续表示传给推理者，由推理者选择下一次取景动作或给出答案，动作与答案监督会穿过该接口回传；观察重建与推理分布对齐则从文本教师轨迹提供辅助监督。以 4B 与 7B 骨干在五个视频基准上表现强劲，7B 模型在 VideoHolmes、Video-MME 与 LVBench 上分别比文本思维链学生高 5.1、2.5 与 3.7 个百分点。' }, paper: 'https://arxiv.org/abs/2610.35229'
  },
  {
    id: '2610.35544', date: '2026-10-26', title: 'StateLoop: Persistent State for Looped Transformers', authors: 'Feichen Song et al.', venue: 'arXiv 2026', category: 'Architectures & Scaling', tags: ['persistent-state', 'recurrent-depth', 'gating', 'language-modeling'],
    summary: { en: 'StateLoop keeps one additional persistent state per token across loop iterations: a learned gate decides how much of the previous state to retain and how much of the current backbone output to write, and the updated state is projected back into the next iteration and final prediction. It lowers Pile perplexity and improves average accuracy on eight zero-shot tasks over a vanilla looped Transformer, with the perplexity advantage growing with trained loop depth.', zh: 'StateLoop 在循环迭代之间为每个 token 额外维护一个持久状态：学习到的门控决定保留多少旧状态、写入多少当前骨干输出，更新后的状态再投影回下一轮迭代与最终预测。相较普通循环 Transformer，它降低了 Pile 困惑度并提升了八个零样本任务的平均准确率，且困惑度优势随训练循环深度增加而扩大。' }, paper: 'https://arxiv.org/abs/2610.35544'
  },
  {
    id: '2610.35556', date: '2026-10-26', title: 'LoopFold: Parallelizing Recurrent Depth in Looped Transformers', authors: 'Feichen Song et al.', venue: 'arXiv 2026', category: 'Systems & Applications', tags: ['parallel-loops', 'inference-latency', 'recurrent-depth', 'decoding'],
    summary: { en: 'LoopFold folds computation at multiple recurrent depths into parallel batches for the same token prefix: a lightweight predictor estimates inputs for later loops so they can start before earlier loops finish, and a corrector refines their outputs with newly available earlier-loop results, with all components trained only by the final next-token loss. At 1.4B parameters, deeper configurations raise average zero-shot accuracy across eight tasks from 53.41% to 56.38%, and a nine-loop model runs in five sequential stages with 46% lower decoding latency.', zh: 'LoopFold 把同一 token 前缀在多个循环深度上的计算折叠成并行批次：轻量预测器估计后续循环的输入，使其能在前序循环完成前启动，校正器再利用新到的前序结果精修这些输出，全部组件仅用最终下一 token 预测损失训练。在 1.4B 参数下，更深的配置把八个任务的零样本平均准确率从 53.41% 提升到 56.38%，九循环模型以五个串行阶段运行，解码延迟降低 46%。' }, paper: 'https://arxiv.org/abs/2610.35556'
  },
  {
    id: '2611.05234', date: '2026-11-03', title: 'ARLoop: Fully-Open Pre-trained Looped Transformers with Attention Residuals', authors: 'Yuekun Yao, Yupei Du, Dawei Zhu, Huan Sun', venue: 'arXiv 2026', category: 'Architectures & Scaling', tags: ['attention-residuals', 'depth-attention', 'pretraining', 'parameter-efficiency'],
    summary: { en: 'Replaces the single summed residual stream of a looped Transformer with attention over depth: each layer aggregates the outputs of preceding iterations by attention, so the model decides which intermediate representations to reuse instead of inheriting all of them. Sliding-window depth attention over a few recent iterations matches or beats full-history attention once recurrent depth grows. Across 140M/370M control runs with one to five recurrences and 0.6B/1.2B pretraining it beats earlier residual designs for looped models; the 1.2B model, trained on 0.5T tokens with three recurrences, outperforms the fully-open Huginn-3.5B on every evaluated task and rivals Qwen3.5-2B on far less data.', zh: '把循环 Transformer 中单路相加的残差流换成沿深度的注意力：每层的输入由前几轮迭代的输出经注意力聚合得到，由模型决定复用哪些中间表示，而不是全部继承。当循环深度增大时，只关注最近几轮的滑窗深度注意力即可匹配甚至超过全历史注意力。在 140M/370M 规模、1 至 5 次循环的受控实验以及 0.6B/1.2B 预训练中，它优于既有的循环模型残差设计；1.2B 模型仅用 0.5T token、三次循环训练，就在全部评测任务上超过完全开源的 Huginn-3.5B，并以远少的数据与 Qwen3.5-2B 相当。' }, paper: 'https://arxiv.org/abs/2611.05234', code: 'https://github.com/OSU-NLP-Group/ARLoop'
  },
  {
    id: '2611.07226', date: '2026-11-04', title: 'Loopback Transformer: Towards a Unified View of Residual Looped Transformers', authors: 'Xuan Ouyang, Zefan Cai, Chenlong Zhang, Cheng Luo, Ke Wan, Junjie Hu', venue: 'arXiv 2026', category: 'Architectures & Scaling', tags: ['residual-stream', 'depth-memory', 'recency-prior', 'language-modeling'],
    summary: { en: 'Reads the residual stream of a looped Transformer as a depth memory and argues that parameter sharing alone does not decide how repeated computation is reused: weighting a whole block output also reweights the history its input already carried. Reading individual updates while keeping the shared stack input on a separate path separates three controls, input strength, total update weight, and allocation across updates; geometric decay fixes the total weight and supplies a recency prior, and attention learns the allocation. On ClimbMix it reaches lower validation loss than standard Transformer baselines while using 40-75% of their Transformer parameters, excluding token embeddings and the output head, at reference scales of 191M-3B with training tokens and executed depth matched. At 1.4B and 3B its mean accuracy over thirteen downstream tasks is higher, which is a claim about the task mean rather than about every task. At 191M, 374M and 778M it has both the lowest validation loss and the highest thirteen-task mean among the standard Transformer and seven looped residual designs.', zh: '把循环 Transformer 的残差流视为深度记忆，指出仅靠参数共享并不能决定重复计算的结果如何被复用：对整块输出加权等于连输入已携带的历史一起重新加权。改为分别读取单次更新、并让共享层栈的输入走独立通路后，可以把输入强度、更新总权重与各次更新间的分配三个量解耦：几何衰减固定总权重并提供近因先验，注意力学习具体分配。在 ClimbMix 上，它以标准 Transformer 40%–75% 的 Transformer 参数量（不含词嵌入与输出头；参考规模 191M–3B，训练 token 与执行深度对齐）取得更低的验证损失；在 1.4B 与 3B 规模上，十三项下游任务的平均准确率更高，这是就任务均值而言、并非逐项都更优；在 191M/374M/778M 规模上，它在标准 Transformer 与七种循环残差设计之间同时取得最低验证损失与最高的十三任务平均准确率。' }, paper: 'https://arxiv.org/abs/2611.07226', code: 'https://github.com/yancyou/Loopback'
  },
  {
    id: '2611.04663', date: '2026-11-03', title: 'Best-of-Depth: Learning Exploratory Dynamics in Looped Transformers', authors: 'Shota Takashiro, Takeshi Kojima, Masanori Koyama, Kohei Hayashi, Yusuke Iwasawa', venue: 'arXiv 2026', category: 'Training & Analysis', tags: ['training-objective', 'exploration', 'algorithmic-reasoning', 'recurrent-depth'],
    summary: { en: 'Trains the trajectory of a looped Transformer as a candidate set instead of supervising only its last iteration: the loss takes the best prediction at any depth, so intermediate loops are rewarded for holding different partial solutions rather than all converging on one answer. On N-Queens it lifts solution coverage from 45.75% at the final depth to 91.03% across the trajectory, and fine-tuning a pretrained looped model with this objective also improves code generation.', zh: '把循环 Transformer 的整条轨迹当作候选集合来训练，而不是只监督最后一次迭代：损失取各深度中最好的预测，于是中间循环保留不同的部分解就会被奖励，而不是全部收敛到同一答案。在 N-Queens 上解覆盖率从最后深度的 45.75% 提升到整条轨迹的 91.03%；用该目标微调预训练循环模型还能改善代码生成。' }, paper: 'https://arxiv.org/abs/2611.04663'
  },
  {
    id: '2611.08977', date: '2026-11-06', title: 'Energy-Based Reasoners: Your Recurrent Reasoner Should Be an Energy-Based Model', authors: 'William Xingxu Chen, Alexi Gladstone, Zeyu Michael Li, Heng Ji, Yilun Du', venue: 'arXiv 2026', category: 'Latent Reasoning', tags: ['energy-based-model', 'stopping-criterion', 'algorithmic-reasoning', 'latent-refinement'],
    summary: { en: 'Learns an energy over latent reasoning states and casts each looped update as a gradient-descent step on it, so the energy both scores the current state and supplies a stopping signal; exploration-based training widens the landscape the model sees. Across four algorithmic reasoning benchmarks EBRs match or beat prior recurrent reasoners, reaching 99.9% on Sudoku-Extreme with 345x less inference compute, and on multi-solution tasks they cover more distinct valid solutions at near-100% single-sample accuracy.', zh: '在潜在推理状态上学习一个能量函数，并把每次循环更新视为该能量上的梯度下降：能量既给当前状态打分，也提供停止信号；配套的探索式训练让模型见到更宽的能量地形。在四个算法推理基准上，EBR 匹配或超过此前的循环推理模型，在 Sudoku-Extreme 上以少 345 倍的推理算力达到 99.9% 准确率；在多解任务上，它在保持近 100% 单样本准确率的同时覆盖更多不同的合法解。' }, paper: 'https://arxiv.org/abs/2611.08977'
  },
  {
    id: '2611.10423', date: '2026-11-07', title: 'Mental Imagery That Matters: Curing Latent Collapse in Multimodal Reasoning', authors: 'Mi Luo, Rohan Dugad, Zihui Xue, Alex Dimakis, Kristen Grauman', venue: 'NeurIPS 2026', category: 'Broader Latent Reasoning', tags: ['latent-visual-states', 'multimodal-reasoning', 'training-objectives', 'faithfulness'],
    summary: { en: 'Perturbation tests across latent-reasoning MLLMs show that dropping, replacing or shuffling generated visual latents barely moves final-answer probability, whereas equivalent edits to the text trace hurt far more: most answer-relevant computation runs through text, a failure mode the authors call Mental Simulation Collapse. They trace it to existing objectives, where visual alignment makes latents resemble helper images without requiring the decoder to use them, and counter it with Anchored Mental Simulation, a contrastive distillation that makes visual latents behaviourally consequential.', zh: '对多个潜在推理多模态模型的扰动实验显示，删除、替换或打乱生成的视觉潜在块几乎不改变最终答案概率，而对文本推理轨迹做同等扰动的破坏明显更大：与答案相关的计算主要走文本通路，作者称之为“心理模拟坍缩”。他们把成因归于现有训练目标——视觉对齐只让潜在块看起来像辅助图像，并不要求解码器依赖它——并用 Anchored Mental Simulation 这一对比蒸馏方法让视觉潜在状态真正影响模型行为。' }, paper: 'https://arxiv.org/abs/2611.10423'
  },
  {
    id: '2611.12293', date: '2026-11-09', title: 'Depth as a Candidate Source: Portfolio Allocation for Recurrent Test-Time Scaling in Large Language Models', authors: 'Chaoyuan Hao, Wentao Yue, Yanyan Wu et al.', venue: 'arXiv 2026', category: 'Adaptive Compute', tags: ['test-time-scaling', 'depth-portfolio', 'budget-allocation', 'recurrent-depth'],
    summary: { en: 'Finds that deeper recurrence can discard correct solutions already found at shallower depths, and that the success sets of different depths are broadly non-nested, so depth decides which candidates are reachable rather than only how much compute is spent. Depth Portfolio Allocation therefore treats recurrent test-time scaling as budgeted allocation across depth-specific candidate sources; mixed-depth portfolios widen oracle coverage at matched candidate counts on GSM8K, SVAMP, MultiArith and MBPP.', zh: '发现更深的循环可能丢掉浅层已经找到的正确解，且不同深度的成功集合大体并不嵌套——深度不止决定花多少算力，也决定能触达哪些候选解。据此提出的深度组合分配（DPA）把循环式测试时扩展视为在多个深度候选源之间分配预算；在候选数与成本对齐的条件下，混合深度组合在 GSM8K、SVAMP、MultiArith 与 MBPP 上扩大了 oracle 覆盖率。' }, paper: 'https://arxiv.org/abs/2611.12293'
  },
  {
    id: '2611.13378', date: '2026-11-09', title: 'Looping Deeper Without Growing the KV Cache: Recurrent Depth for Causal Encoder-Decoders', authors: 'Jiaqi Leng, Minshen Zhang, Zhaofeng Sun et al.', venue: 'arXiv 2026', category: 'Systems & Applications', tags: ['kv-sharing', 'encoder-decoder', 'long-context', 'serving'],
    summary: { en: 'Puts the recurrence in the encoder of a causal encoder-decoder so that global KV representations are refined across rounds instead of re-read from static decoder projections, and trains the loop under stochastic recurrence depth so every round can reuse the last round KV cache. The model matches an unlooped one in memory while recovering 86-93% of a looped Transformer gain with one sixth of its global KV; looping 552B DeepSeek-V4.1-Flash eight rounds on one 4xGB200 node fits 38 requests of 128K tokens and serves 3.6x higher throughput on 8K-token prompts.', zh: '把循环放进因果编码器-解码器的编码器，让全局 KV 表示在多轮中被反复精修，而不是重复读取静态的解码器投影；并以随机循环深度训练，使每一轮都能复用上一轮的 KV 缓存。所得模型的内存占用与不循环版本相当，却以 1/6 的全局 KV 拿回循环 Transformer 86%–93% 的收益；在单台 4×GB200 上把 552B 的 DeepSeek-V4.1-Flash 循环 8 轮，可同时容纳 38 个 128K token 请求，8K token 提示上吞吐提升 3.6 倍。' }, paper: 'https://arxiv.org/abs/2611.13378'
  },
  {
    id: '2611.14947', date: '2026-11-11', title: 'One Block Is Enough: LoopMR for Accelerated MRI Reconstruction', authors: 'Yimeng He, Yibin Xie, Yi Zheng et al.', venue: 'arXiv 2026', category: 'Looped Vision, Diffusion & Multimodal', tags: ['mri-reconstruction', 'weight-sharing', 'scientific-imaging', 'parameter-efficiency'],
    summary: { en: 'Tests whether weight sharing itself or the choice of block made shared-weight MRI reconstruction lag behind distinct-cascade models, by reusing a single Restormer block at every iteration of an unrolled reconstruction network. LoopMR beats E2E-VarNet, PromptMR and PromptMR+ in PSNR and SSIM at every acceleration factor on brain, knee, heart and carotid data with 10.3M parameters against 92.9M, and the shared Transformer block matches or beats its distinct-weight counterpart at 6, 12 and 24 iterations where shared CNN blocks fall behind.', zh: '检验共享权重式 MRI 重建落后于独立级联模型的原因究竟是共享本身还是模块选择：LoopMR 在展开式重建网络的每次迭代中复用同一个 Restormer 块。在脑、膝、心脏与颈动脉数据上，它在所有加速倍数下的 PSNR 与 SSIM 都优于 E2E-VarNet、PromptMR 与 PromptMR+，参数量 10.3M 对 92.9M；且在 6、12、24 次迭代时，共享的 Transformer 块能追平或超过独立权重的对应版本，而共享 CNN 块则会落后。' }, paper: 'https://arxiv.org/abs/2611.14947'
  },
  {
    id: '2611.16265', date: '2026-11-12', title: 'Rectified Looped Transformer', authors: 'Musheng Li, Jiawei Zhang, Ziyuan Liu, Yuantao Gu', venue: 'arXiv 2026', category: 'Architectures & Scaling', tags: ['state-interpolation', 'feedback-stability', 'language-modeling', 'perturbation-robustness'],
    summary: { en: 'Replaces the usual loop feedback, next input equal to this loop output, with a linear interpolation between the current state and its prediction, spreading each state change across several loops. The authors prove uniformly bounded state magnitudes and reduced worst-case perturbation amplification, and at matched depths RLT reaches lower perplexity with no extra parameters or block evaluations, which also makes extrapolating over inference depth more stable.', zh: '把循环间的反馈从“下一轮输入等于本轮输出”改成当前状态与其预测的线性插值，使每次状态变化分摊到多轮。作者证明了状态幅度一致有界、最坏情况扰动放大下降；在相同训练与推理深度下，RLT 不增加参数、不增加模块计算就取得更低困惑度，解码时的深度外推也更稳定。' }, paper: 'https://arxiv.org/abs/2611.16265'
  },
  {
    id: '2611.17495', date: '2026-11-12', title: 'An Operationalization of Opaque Serial Depth', authors: 'Nathan Sheffield, Alek Westover, Lukas Finnveden et al.', venue: 'arXiv 2026', category: 'Safety & Monitoring', tags: ['monitorability', 'serial-depth', 'chain-of-thought', 'evaluation'],
    summary: { en: 'Operationalises opaque serial depth as the length of the longest computational path that avoids an interpretable bottleneck, defining natural-language-rooted nodes so the measure can be read off an architecture, training recipe and deployment config before training and stays insensitive to prompting, distillation and RL. Across open-weight models NLS depth tracks layer count closely and has grown slowly, while latent-reasoning designs such as full-bandwidth Transformers could raise it sharply, which makes it a reportable complement to direct CoT-monitorability measurements.', zh: '把“不透明串行深度”操作化为一条不经过可解释瓶颈的最长计算路径长度，并给出“以自然语言为根”的节点定义，使该指标可在训练前仅凭架构、训练方案与部署配置判定，且对提示、蒸馏与强化学习不敏感。在开源权重模型上，NLS 深度与层数高度相关且近年增长缓慢；而全带宽 Transformer 这类潜在推理架构可能大幅抬高它，因此作者建议把它作为 CoT 可监控性直接测量的补充指标加以报告。' }, paper: 'https://arxiv.org/abs/2611.17495'
  },
  {
    id: '2611.19446', date: '2026-11-14', title: 'Architectures and KV Replay for Depth-Recurrent Language Models', authors: 'Lucia Licakova, Niklas Schmidinger, Lukas Hauzenberger, Sebastian Böck, Sepp Hochreiter', venue: 'NeurIPS 2026 LIGHT Workshop', category: 'Architectures & Scaling', tags: ['kv-sharing', 'looped-hybrid', 'attention-anchors', 'long-context'],
    summary: { en: 'Compares ways of cutting loop-time KV memory inside one depth-recurrent framework: repeating a stack whose attention layers are mostly replaced by mLSTM or Gated DeltaNet blocks with periodic attention anchors kept, restricting recurrence to a dedicated workspace, and recurrent KV replay, where only selected iterations write KV states that later iterations reuse. Attention anchors must be frequent enough, and training the loop under the shared KV topology used at inference keeps quality close to a looped Transformer that caches every iteration separately.', zh: '在统一的深度循环框架下比较三类降低循环 KV 开销的做法：用 mLSTM 或 Gated DeltaNet 替换大部分注意力层并保留周期性注意力锚点的循环混合结构、把循环限制在专用工作区，以及“循环 KV 回放”——只让部分迭代写入 KV 供后续迭代复用。实验表明注意力锚点必须足够频繁，且在推理所用的共享 KV 拓扑下训练，回放方案的质量接近每轮独立缓存的循环 Transformer。' }, paper: 'https://arxiv.org/abs/2611.19446'
  },
  {
    id: '2611.19649', date: '2026-11-14', title: 'LoopFill: Pipelined Multi-Token Speculative Decoding for Looped Transformers', authors: 'Siqi Zhu, Suozhi Huang, Yi Zhao, Jiaxuan You', venue: 'arXiv 2026', category: 'Systems & Applications', tags: ['self-speculative-decoding', 'draft-tree', 'decoding-latency', 'pipelining'],
    summary: { en: 'Merges the two drafters that pipelined self-speculative decoding usually keeps apart: a suffix lookup can extend a shallow-loop prediction inside the same draft tree, so several future tokens enter the loop pipeline together instead of waiting for one token to reach drafting depth. Verification still runs at full depth, and across seven benchmarks LoopFill averages 5.85x over greedy decoding on Ouro-2.6B and 5.13x on Huginn-3.5B, 40% and 25% above LoopAhead.', zh: '把流水线自推测解码通常分开的两种起草器合到一棵草稿树里：后缀查表可以直接延长浅循环的预测，于是多个后续 token 能一起进入循环流水线，而不必等某个 token 达到起草深度。验证仍在满深度进行；在七个基准上，LoopFill 相对贪心解码在 Ouro-2.6B 上平均加速 5.85 倍、在 Huginn-3.5B 上 5.13 倍，分别比 LoopAhead 高 40% 与 25%。' }, paper: 'https://arxiv.org/abs/2611.19649'
  },
  {
    id: '2611.19827', date: '2026-11-15', title: 'When Does Reusing Layers Help Multimodal Embeddings?', authors: 'Zhizhang Hu, Yue Zhang', venue: 'arXiv 2026', category: 'Looped Vision, Diffusion & Multimodal', tags: ['retrieval', 'query-conditioning', 'weight-sharing', 'analysis'],
    summary: { en: 'Separates what an extra loop actually contributes to universal multimodal embedding: eleven loop designs and training variants on three checkpoints of one vision-language architecture are scored on whether the extra pass is used, whether image states respond to the query, and whether those updates improve retrieval. A proof shows that an image placed before the query stays query-independent under forward-only information flow, three ways of opening a query-to-image path are compared, and on all 78 MMEB-V2 datasets a naive added loop loses 0.46 points while recurrence-aware pretraining gains 4.23.', zh: '拆解额外一次循环在多模态通用嵌入中究竟贡献了什么：作者在同一视觉语言架构的三个检查点上考察十一种循环设计与训练变体，分别判断额外一轮是否被使用、图像状态是否响应查询、以及这些更新是否真的改善检索。论文证明在仅前向传播时置于查询之前的图像保持查询无关，并比较了三种打通“查询到图像”通路的做法；在 MMEB-V2 全部 78 个数据集上，简单增加一轮会掉 0.46 分，而带循环的预训练则提升 4.23 分。' }, paper: 'https://arxiv.org/abs/2611.19827'
  },
  {
    id: '2611.20404', date: '2026-11-16', title: 'Latent Feedback Is a Compute and Data Amplifier', authors: 'Benhao Huang, Chaitanya Dwivedi, Xuezhe Ma, Alexander Moreno, Hector Liu', venue: 'arXiv 2026', category: 'Training & Analysis', tags: ['latent-feedback', 'scaling-law', 'data-efficiency', 'training-compute'],
    summary: { en: 'Tests latent feedback, which feeds the top-layer state of one token into the next token input, against a vanilla Transformer that spends the same compute on extra epochs, across a grid of model sizes, unique data and repetitions. Latent feedback makes every FLOP and every token count for more except when unique data is scarce relative to model size; one scaling law fitted from 60M to 271M predicts a held-out 778M loss within 0.3%, with savings of up to 48% of compute and 47% of unique data.', zh: '在模型规模、独特数据量与重复轮数构成的网格上，把“隐反馈”（把上一 token 的顶层状态接回下一 token 输入）与“同等算力下多训几轮”的普通 Transformer 对比。除独特数据相对模型规模过少的情形外，隐反馈让每个 FLOP、每个 token 都更值钱；一条在 60M–271M 上拟合的扩展律对 778M 留出规模的损失预测误差小于 0.3%，最多节省 48% 算力与 47% 独特数据。' }, paper: 'https://arxiv.org/abs/2611.20404'
  },
  {
    id: '2611.21608', date: '2026-11-16', title: 'Latent Lattice Language Models', authors: 'Shivam Duggal, Zongze Wu, William T. Freeman, Antonio Torralba, Richard Zhang, Eli Shechtman', venue: 'arXiv 2026', category: 'Architectures & Scaling', tags: ['persistent-state', 'recurrent-latents', 'language-modeling', 'residual-stream'],
    summary: { en: 'Instead of adding depth or more latent reasoning steps, adds active computational states: per-layer horizontal latent streams that recur along time alongside the vertical residual stream, and that condition attention, KV writes, MLP computation and decoding. A 406M Lattice Transformer lowers validation perplexity from 15.41 to 14.40 on 20B FineWeb-Edu tokens, composes with hyper-connections and input residuals down to 13.61, and improves Mamba-2 and Gated DeltaNet hybrids at every tested native state size.', zh: '不增加深度或潜在推理步数，而是增加“活跃计算状态”：每层各有一条沿时间循环的横向潜在流，与纵向残差流并行，并直接参与注意力、KV 写入、MLP 计算与解码。406M 的 Lattice Transformer 在 20B FineWeb-Edu token 上把验证困惑度从 15.41 降到 14.40；与 hyper-connections 组合后进一步降到 13.61，并在各种原生状态尺寸下改善 Mamba-2 与 Gated DeltaNet 混合架构。' }, paper: 'https://arxiv.org/abs/2611.21608'
  },
  {
    id: '2611.21921', date: '2026-11-16', title: 'Latent Fact Composition under Next-Token Training', authors: 'Tianyi Zhang, Feiying Chen', venue: 'arXiv 2026', category: 'Latent Reasoning', tags: ['latent-composition', 'two-hop-reasoning', 'next-token-training', 'depth-recurrence'],
    summary: { en: 'Asks whether a looped Transformer trained to predict every token can compose two facts whose intermediate entity appears in no two-hop training example: a looped, a standard and a DiscoLoop model answer almost none. The Baton family passes the intermediate entity into the second loop as a token embedding, which answers such questions almost perfectly when trained on the answer alone, and the paper reduces success and failure to three design conditions; under full next-token training accuracy rises and then declines, with the drop located in the second hop.', zh: '研究在“预测每一个 token”的训练下，循环 Transformer 能否组合两条事实，而其中间实体从未出现在任何两跳训练样本中：普通循环、标准 Transformer 与 DiscoLoop 几乎都答不出。Baton 系列把中间实体作为 token 嵌入送入第二轮循环，在只监督答案时几乎全部答对；作者把成败归结为三个设计条件。改为完整下一 token 训练后准确率会先升后降，而这种下降发生在第二跳、此时模型仍记得两条事实。' }, paper: 'https://arxiv.org/abs/2611.21921'
  },
  {
    id: '2611.22426', date: '2026-11-17', title: 'InfuseLoop: Cross-Trajectory Latent Injection for Scalable Parallel Looped Transformers', authors: 'Zhaofeng Sun, Lanxiang Hu, Yu-Yang Qian et al.', venue: 'arXiv 2026', category: 'Architectures & Scaling', tags: ['parallel-loops', 'cross-trajectory-injection', 'depth-scaling', 'decoding'],
    summary: { en: 'Diagnoses why parallel looped Transformers stop improving as loops are added: each iteration only receives the state of its own trajectory, even though completed neighbouring trajectories already carry usable representations. InfuseLoop aggregates those causally available hidden states with lightweight attention residuals, removing training-loss spikes and keeping validation loss improving up to eight loops, which cuts perplexity by 3.4-17.1% against vanilla parallel loops for 0.3% extra decoding time.', zh: '解释了并行循环 Transformer 增加循环后收益递减的原因：每次迭代只拿到自己轨迹上的状态，而已完成的相邻轨迹其实已携带可用表示。InfuseLoop 用轻量注意力残差聚合这些因果可用的隐状态，消除了训练损失尖峰，使验证损失到八个循环仍在改善；相对普通并行循环，困惑度降低 3.4%–17.1%，解码时间只增加 0.3%。' }, paper: 'https://arxiv.org/abs/2611.22426'
  },
  {
    id: '2611.22728', date: '2026-11-17', title: 'LoopZip: Visual Token Compression for Efficient Looped Vision-Language Models', authors: 'Weizhong Huang, Zhicheng Liu, Yan Zhang, Fei Chao, Xiawu Zheng, Liujuan Cao', venue: 'arXiv 2026', category: 'Looped Vision, Diffusion & Multimodal', tags: ['visual-token-compression', 'looped-vlm', 'training-free', 'inference-efficiency'],
    summary: { en: 'Compresses visual tokens for looped VLMs without training, because which tokens matter changes between calls of the same shared layer: a compact candidate pool is built by aggregation before the loop, selection averages instruction attention from the first two calls of a shared attention layer so tokens needed in both states survive, and a weight-tied value correction is fitted to both. On LoopVL-1B it keeps 97.16% of full performance at 50% pruning and cuts peak GPU memory by 58-59% with 2.0-2.5x end-to-end speedups across Transformers, vLLM and SGLang.', zh: '无需训练即可压缩循环 VLM 的视觉 token，因为同一个共享层的不同调用之间，重要的 token 会发生变化：先在进入循环前用聚合构建紧凑候选池，再用共享注意力层前两次调用的指令注意力均值来挑选，使两种状态都需要的 token 得以保留，并配合权重共享的值校正同时拟合两次输出。在 LoopVL-1B 上，剪掉 50% 时保留 97.16% 的完整性能，峰值显存下降 58%–59%，在 Transformers、vLLM 与 SGLang 上端到端加速 2.0–2.5 倍。' }, paper: 'https://arxiv.org/abs/2611.22728'
  },
  {
    id: '2611.22737', date: '2026-11-17', title: 'Proximal Targets: Training Looped Refiners on Problems with Many Correct Answers', authors: 'Syed Affan Daimi', venue: 'arXiv 2026', category: 'Training & Analysis', tags: ['training-targets', 'deep-supervision', 'algorithmic-reasoning', 'multi-solution'],
    summary: { en: 'Shows that training every pass of a looped refiner toward one stored answer imposes a loss floor no capacity can remove when a puzzle has many correct answers, and that the minimising pass blends them into an invalid grid. The proximal target instead trains each pass toward the correct answer nearest to its own input, which makes correct answers fixed points; with the same 1.7M-parameter network it solves 98.8% of Sudoku with 2-64 answers instead of 2.5%, 93.8% of puzzles with more than 10,000 answers, and 90.9% of 200-node 3-colourings after training on at most 50 nodes.', zh: '指出当题目有大量正确解时，让循环精修网络的每一轮都逼近同一个存储答案会留下任何容量都无法消除的损失下界，使损失最小的那一轮把多个答案混合成非法网格。近端目标改为让每一轮朝距离自己输入最近的正确解训练，正确解因此成为不动点；在同一个 1.7M 参数网络下，有 2–64 个解的 Sudoku 从 2.5% 提升到 98.8%，解超过一万的题目达到 93.8%，且仅在至多 50 节点的图上训练就在 200 节点三着色上达到 90.9%。' }, paper: 'https://arxiv.org/abs/2611.22737'
  },
  {
    id: '2611.22757', date: '2026-11-17', title: 'LoopPrune: Recurrent Pruning for Looped Diffusion Transformers', authors: 'Weizhong Huang, Huaijia Kou, Yan Zhang, Fei Chao, Xiawu Zheng, Liujuan Cao', venue: 'arXiv 2026', category: 'Looped Vision, Diffusion & Multimodal', tags: ['structured-pruning', 'looped-dit', 'diffusion', 'compression'],
    summary: { en: 'Prunes looped diffusion Transformers, where a training-free importance score cannot separate recurrent contributions while training-based pruning ignores position-specific errors that propagate into the inputs of later loops. LoopPrune combines shared-removal effects with position variation into a recurrent importance estimate, reconstructs shared weights from pooled recurrent input statistics, and recovers loop positions by comparing full denoising predictions at identical student states against a dense teacher, keeping quality at 30% structured pruning across four models and six benchmarks.', zh: '针对循环扩散 Transformer 的剪枝：免训练的重要性评分无法区分不同循环的贡献，而基于训练的剪枝又没有约束会传播到后续循环输入的位置相关误差。LoopPrune 把“共享移除效应”与“位置差异”合成循环重要性估计，用汇聚的循环输入统计重建共享权重，并通过在相同学生状态下比较完整去噪预测与稠密教师来恢复各循环位置；在四个模型、六个基准上以 30% 结构化剪枝保持了性能。' }, paper: 'https://arxiv.org/abs/2611.22757'
  },
  {
    id: '2611.24001', date: '2026-11-18', title: 'Rethinking Fixed-Horizon Latent Reasoning', authors: 'Tianxiang Chen, Jingyuan Zhou, Weiming Yang, Kaidi Yang', venue: 'arXiv 2026', category: 'Adaptive Compute', tags: ['latent-cot', 'adaptive-horizon', 'stopping', 'latent-reasoning'],
    summary: { en: 'Shows that running latent chain-of-thought to the full preset horizon can hurt: early loops build frontier reasoning states, while later loops mainly reorganise existing candidates and can weaken support for the gold one. The paper scores latent CoT by realised versus remaining constructive progress and estimates the latter online to adjust the horizon, gaining up to 7.2 accuracy points while cutting latent compute by up to 29.0% without retraining the model.', zh: '指出把潜在 CoT 跑满预设步数反而可能变差：前段循环构建前沿推理状态，后段主要重排已有候选，甚至会削弱对正确候选的支持。作者用“已实现”与“剩余”的建设性进展来刻画潜在 CoT 的收益，并在推理时估计剩余进展以调整步数，在不重训练的情况下最多提升 7.2 个准确率点，同时减少最多 29.0% 的潜在计算。' }, paper: 'https://arxiv.org/abs/2611.24001'
  },
  {
    id: '2611.24301', date: '2026-11-18', title: 'LoopCache: Accelerating Long-Context Self-Speculative Decoding for Looped Transformers', authors: 'Zizhuo Fu, Haochen Huang, Shengxuan Qiu et al.', venue: 'arXiv 2026', category: 'Systems & Applications', tags: ['self-speculative-decoding', 'kv-cache', 'long-context', 'inference-latency'],
    summary: { en: 'Targets two weaknesses of wave-style self-speculative decoding for looped Transformers: drafts fixed at a few loops go stale, and batching tokens from different loops multiplies KV traffic in long contexts. LoopCache refreshes drafts at intermediate loops using the correlation between prediction switches and output confidence, and rotates through loop-specific KV caches so each step touches one loop cache while still verifying losslessly at the nearest matching cycle, averaging 10.25x and 14.56x speedups over WaveFront Decoding and LoopSpec.', zh: '针对循环 Transformer 上波前式自推测解码的两个弱点：只在少数固定循环处起草会用到过时的预测，而把不同循环的 token 拼进同一批会在长上下文下成倍放大 KV 访问。LoopCache 依据“预测翻转与置信度相关”在中间循环动态更新草稿，并以轮转的循环专用 KV 缓存把每步 KV 流量限制在单个循环上，同时在与最近循环对齐处无损验证，相对 WaveFront Decoding 与 LoopSpec 平均加速 10.25 倍与 14.56 倍。' }, paper: 'https://arxiv.org/abs/2611.24301'
  },
  {
    id: '2611.24576', date: '2026-11-18', title: 'Late Entry in Looped Language Models', authors: 'Ziqi Jin, Jiaxi Li, Weiwen Xu, Aixin Sun', venue: 'arXiv 2026', category: 'Adaptive Compute', tags: ['decoding-schedule', 'kv-cache', 'speculative-decoding', 'latency'],
    summary: { en: 'Inverts early exit: instead of halting shallow, new tokens skip the first passes and enter directly into the final K of T passes over a deep context cache, once a light fine-tune repairs the hidden-state norm mismatch at the entry boundary. Wake verification folds the finished full-depth states of earlier tokens into the existing output GEMM, so greedy-exact decoding at tau = 0 matches block decoding, and on Huginn-3.5B its speedup grows to 8.4x at T = 64.', zh: '把提前退出反过来：新 token 跳过前几轮，直接进入深上下文缓存的最后 K 轮（共 T 轮），只需轻量微调修正入口处的隐状态范数错配。Wake verification 把先前 token 已完成的满深度状态折进现有的输出 GEMM，使 tau = 0 时的贪心精确解码与整块解码一致；在 Huginn-3.5B 上，T = 64 时贪心精确的晚进入解码加速达到 8.4 倍。' }, paper: 'https://arxiv.org/abs/2611.24576'
  },
  {
    id: '2611.25210', date: '2026-11-18', title: 'Recurrent Vision Language Models Solve the Shell Game', authors: 'Dingqiang Ye, Jiacong Xu, Wen Zhang, Yiqun Mei, Vishal M. Patel', venue: 'arXiv 2026', category: 'Looped Vision, Diffusion & Multimodal', tags: ['serial-computation', 'temporal-recurrence', 'video-understanding', 'length-generalization'],
    summary: { en: 'Attributes the shell-game failure of VLMs to limited serial computation, since each swap must be composed with the previous result, and makes every attention layer of a pretrained VLM recur over time by computing the keys and values of finished frame groups from the layer\'s own output. With a single answer token RecurrentVLM reaches 100% on VET-Bench and 99.6% on MET-Bench, holds 99% on 50-swap games after training on at most 30 swaps, and shows length generalisation that appears suddenly rather than gradually.', zh: '把 VLM 在“猜壳”任务上的失败归因于串行计算不足——每次换位都必须与上一次结果复合——于是让预训练 VLM 的每个注意力层沿时间循环：已结束帧组的 key 与 value 由该层自身的输出计算得到。只用单个答案 token，RecurrentVLM 在 VET-Bench 上达到 100%、MET-Bench 上 99.6%，仅用至多 30 次换位训练就能在 50 次换位上保持 99%，并观察到长度泛化是突然出现而非渐进提升。' }, paper: 'https://arxiv.org/abs/2611.25210'
  },
  {
    id: '2611.25369', date: '2026-11-19', title: 'Fold the Loop: Decoding-Time KV Memory for Looped Vision-Language Models', authors: 'Kun Zhou, Wenmian Yang, Zhensheng Wang, Yanzeng Li, Weijia Jia', venue: 'arXiv 2026', category: 'Looped Vision, Diffusion & Multimodal', tags: ['kv-memory', 'recurrent-depth', 'vision-language', 'decoding'],
    summary: { en: 'Observes that every recurrent step of a looped VLM keeps its own copy of the same image in the KV cache, while earlier steps mainly need the final visual KV of their own module. FoldCache groups recurrent steps inside a module and lets the group share that module\'s final visual KV during decoding while keeping question and answer KV per step, which about halves prefix KV on LoopVL at matched accuracy and supports up to 1.7x larger batches, or 2.6x with the more aggressive variant.', zh: '观察到循环 VLM 的每一轮都会在 KV 缓存里重复保存同一张图像，而较早的轮次其实主要需要本模块最后的视觉 KV。FoldCache 在模块内把多轮分组，让组内成员在解码时共享该模块最终的视觉 KV，同时保留每轮各自的问题与答案 KV；在 LoopVL 上以相当准确率把前缀 KV 约减半，同显存下批大小提升至 1.7 倍，更激进的变体可达 2.6 倍。' }, paper: 'https://arxiv.org/abs/2611.25369'
  },
  {
    id: '2611.25595', date: '2026-11-19', title: 'LoopedWAM: Looped World Action Models for Elastic Inference', authors: 'Anh Dao, Xinxin Liu, Hang Yu, Jeffrey A Chan Santiago, Yuzhang Shang', venue: 'arXiv 2026', category: 'Looped Vision, Diffusion & Multimodal', tags: ['world-action-model', 'robotics', 'elastic-depth', 'parameter-efficiency'],
    summary: { en: 'Applies the loop to a world action model: a shared six-block core is applied recurrently inside each expert, executing 30 layers of computation while storing 12 blocks, and the video and action experts run at different depths because visual features are computed once per query while action computation repeats at every sampling step. With 0.58B policy parameters and no robot pretraining, LoopedWAM reaches 96.1% on LIBERO, 91.9% on RoboTwin 2.0 and 52.2% on RoboCasaGR1 at 7.4x lower peak GPU memory than Fast-WAM, and one elastic checkpoint covers several accuracy-latency points.', zh: '把循环引入世界动作模型：每个专家内部反复使用共享的六块核心，以 12 个块的存储执行 30 层计算；由于视觉特征每次查询只算一次、动作计算每个采样步都要重复，两个专家可采用不同的深度。仅 0.58B 策略参数且未经机器人预训练，LoopedWAM 在 LIBERO 上达到 96.1%、RoboTwin 2.0 上 91.9%、RoboCasaGR1 上 52.2%，峰值显存比 Fast-WAM 低 7.4 倍；单一弹性检查点即可覆盖多个准确率-延迟工作点。' }, paper: 'https://arxiv.org/abs/2611.25595'
  },
  {
    id: '2611.26275', date: '2026-11-19', title: 'dLoop: Looped Diffusion Language Models via Recurrent Latent Refinement', authors: 'Handa Li, Pengxiang Li, Mingyu Cao et al.', venue: 'arXiv 2026', category: 'Looped Vision, Diffusion & Multimodal', tags: ['diffusion-language-model', 'prelude-loop-coda', 'latent-refinement', 'parallel-decoding'],
    summary: { en: 'Restructures a pretrained diffusion language model into Prelude-Loop-Coda so an extra loop adds latent computation on the same partially masked state instead of advancing denoising, letting information at uncommitted positions keep interacting before tokens are committed. It reaches the highest or tied-highest accuracy on GSM8K, MATH, MBPP and HumanEval and beats Fast-dLLM on both accuracy and tokens per forward pass on all four, with the gains concentrated on slow, unstable trajectories.', zh: '把预训练的扩散语言模型改造为 Prelude-Loop-Coda 结构，使额外的循环在同一个部分遮蔽状态上增加潜在计算、而不是推进去噪步，从而让未提交位置的信息在提交前继续交互。它在 GSM8K、MATH、MBPP 与 HumanEval 上取得最高或并列最高的准确率，并在四项基准上于准确率和每前向 token 数两方面都优于 Fast-dLLM；机制分析显示收益集中在缓慢且不稳定的轨迹上。' }, paper: 'https://arxiv.org/abs/2611.26275'
  },
  {
    id: '2611.26752', date: '2026-11-19', title: 'Depth-Linked Residual Tokens for Multimodal Retrieval and Generation', authors: 'Jiangfan Zhang, Wentao Bao, Xian Wu et al.', venue: 'arXiv 2026', category: 'Looped Vision, Diffusion & Multimodal', tags: ['residual-tokens', 'single-pass-inference', 'multimodal-retrieval', 'depth'],
    summary: { en: 'Keeps iterative refinement but removes sequential backbone passes: K learnable residual tokens are appended in one prefill and their hidden states are coupled by a lightweight learnable residual recurrence, so each token captures what earlier tokens missed. The authors prove strictly wider geometric directional reachability than independent learnable tokens plus a one-step descent guarantee, and DepThink matches or beats looped architectures on multimodal retrieval and generation across 2B, 8B and 30B-A3B backbones while training up to 11.9x and inferring up to 4.3x faster.', zh: '保留迭代精修但去掉串行骨干前向：在一次预填充中追加 K 个可学习残差 token，并让它们的隐状态通过轻量可学习残差递推相互耦合，使后一个 token 能捕获前一个遗漏的信息。作者证明其几何方向可达范围严格大于相互独立的可学习 token，并给出一步下降保证；在多模态检索与生成上，DepThink 在 2B、8B 与 30B-A3B 骨干上匹配或超过循环架构，训练快至 11.9 倍、推理快至 4.3 倍。' }, paper: 'https://arxiv.org/abs/2611.26752'
  },
  {
    id: '2611.27610', date: '2026-11-20', title: 'Circular Predictive Coding Unlocks Effective Depth', authors: 'Tommaso Salvatori, Matteo Forasassi', venue: 'arXiv 2026', category: 'Foundations & Theory', tags: ['predictive-coding', 'deep-equilibrium', 'fixed-point', 'energy-minimization'],
    summary: { en: 'Argues that predictive coding stops scaling because its depth comes from stacked layers, and replaces stacking with circular networks whose depth comes from energy minimisation: convergence to an equilibrium of the circular energy is proved to approximate the fixed-point iteration of a deep equilibrium model. Circular models beat same-size predictive coding networks on image classification with far fewer parameters, reach 99.3% on Sudoku-hard through nested energy loops, and train a circular Transformer on TinyStories and WikiText-103.', zh: '指出预测编码难以随深度扩展的根源在于深度来自堆叠层，于是用“循环网络”取代堆叠，让深度来自能量最小化：论文证明循环预测编码网络收敛到能量平衡点，等价于深度平衡模型的不动点迭代。循环模型以远少参数在同规模预测编码网络中取得更好的图像分类结果，通过嵌套能量循环在 Sudoku-hard 上达到 99.3%，并在 TinyStories 与 WikiText-103 上训练了循环 Transformer。' }, paper: 'https://arxiv.org/abs/2611.27610'
  },
  {
    id: '2611.27962', date: '2026-11-20', title: 'Model Carving: Training Transformers That Optimize Their Own Topology', authors: 'Kaden Zheng, Pratyusha Sharma', venue: 'arXiv 2026', category: 'Architectures & Scaling', tags: ['learned-topology', 'structured-pruning', 'pretraining', 'scaling'],
    summary: { en: 'Learns architecture and weights in a single pretraining run: a learnable scalar gate on every attention and MLP sublayer lets the training loss delete the model\'s own components, exposing a smaller heterogeneous network inside. At equal training compute, carved Transformers from 140M to 2.7B and looped Transformers from 140M to 1.3B reach lower validation loss than dense models given up to 1.7x more compute, and beat size-matched pruning or distillation with up to 34% fewer FLOPs per token.', zh: '在单次预训练中同时学习架构与权重：为每个注意力与 MLP 子层配一个可学习标量门，让训练损失自行删除模型组件，从而在大模型中显露出更小的异构网络。在等训练算力下，140M–2.7B 的普通 Transformer 与 140M–1.3B 的循环 Transformer 都取得比多 1.7 倍算力的稠密模型更低的验证损失，并优于同规模的剪枝或蒸馏模型，每 token FLOPs 最多降低 34%。' }, paper: 'https://arxiv.org/abs/2611.27962'
  },
  {
    id: '2611.28575', date: '2026-11-21', title: 'LoopSight: Looped Vision Transformers with Gated Prediction Memory', authors: 'Zhaozhi Wang, Mingrui Wu, Jiaming Zhao, An-Syu Li, Jun Luo', venue: 'arXiv 2026', category: "Looped Vision, Diffusion & Multimodal", tags: ['prediction-memory', 'gated-write', 'arc-agi', 'visual-reasoning'],
    summary: { en: 'Separates what the loop computes from what it predicts: a Gated Prediction Memory keeps a persistent prediction state, written at patch and channel level by a cross-attention gate that reads the core\'s candidate features, the previous prediction state and the task state, and the prediction is decoded from that memory. The shared core is conditioned on the iteration with asymptotic loop encoding, and supervision is applied at loop counts drawn from a truncated Gaussian. On ARC-AGI-1, LoopSight-Small reaches 67.4% pass@2, 6.6 points over LoopViT-Small at comparable parameters and FLOPs, and it also wins on ARC-AGI-2, Visual Sudoku and ImageNet.', zh: '把“循环算什么”和“循环预测什么”分开：门控预测记忆保存持久的预测状态，由交叉注意力门根据 core 的候选特征、上一轮预测与任务状态，在 patch 与通道两个层级决定写入，预测再从这块记忆读出。共享 core 用渐近循环编码感知当前轮次，并在截断高斯采样的轮数上接受监督。ARC-AGI-1 上 LoopSight-Small 达到 67.4% pass@2，在参数与 FLOPs 相当的情况下比 LoopViT-Small 高 6.6 个点，在 ARC-AGI-2、Visual Sudoku 与 ImageNet 上也更好。' }, paper: 'https://arxiv.org/abs/2611.28575'
  },
  {
    id: '2611.28603', date: '2026-11-21', title: 'Bridging Teacher-Student Capability Gaps with Recurrent Computation', authors: 'Zeyi Huang, Jiuxiang Gu, Eli Shechtman, Yong Jae Lee, Zongze Wu', venue: 'arXiv 2026', category: "Training & Analysis", tags: ['knowledge-distillation', 'student-capacity', 'cross-token-recurrence', 'post-training'],
    summary: { en: 'Blames the saturation of knowledge distillation on student capacity and buys capacity back with computation rather than parameters. Under teacher-forced KD, weight-shared looping helps but still saturates as the teacher grows, whereas cross-token recurrence avoids the reversal. In maths post-training with on-policy distillation, recurrent students scale better with teacher size, and a pretrained LLM can be converted into a recurrent architecture jointly with distillation, skipping a separate conversion stage while keeping near-vanilla inference latency.', zh: '把知识蒸馏随教师变大而饱和归因于学生容量不足，并用算力而不是参数换容量。教师强制蒸馏下，共享权重循环有帮助但仍随教师规模饱和，跨 token 递归则避开了收益反转。在数学后训练中结合在线策略蒸馏（OPD），递归学生随教师变大持续变好；预训练 LLM 还能在与蒸馏联合的过程中直接转成递归结构，省掉单独的转换阶段，推理延迟接近原模型。' }, paper: 'https://arxiv.org/abs/2611.28603'
  },
  {
    id: '2611.28808', date: '2026-11-21', title: 'When do stored facts become available in looped transformers?', authors: 'Fabio Valerio Massoli, Arnau Padrés Masdemont, Jordi Ros Giralt, Arash Behboodi', venue: 'arXiv 2026', category: "Training & Analysis", tags: ['factual-recall', 'depth-resolved-probing', 'multi-hop', 'causal-intervention'],
    summary: { en: 'Measures how readable stored facts are at each loop, using native readouts and tuned lenses. Under final-loop supervision single-hop retrieval arrives progressively and heavier memorisation delays it, while looped models expose facts earlier than untied stacks of the same unrolled depth; supervising every loop makes near-final information readable after the first pass. In multi-hop chains whose facts sit in the weights, intermediate entities become decodable in chain order, and replacing a probe-defined entity component at one position redirects downstream bridge entities and the final answer, while swaps that keep the relation suffix preserve the answer in over 99.5% of cases.', zh: '逐轮测量权重里的事实何时变得可读，方法是原生读出与调优后的 lens。在只看最后一轮的监督下，单跳事实随循环逐步浮现，记忆负担越重检索越晚；等展开深度的非共享模型把检索压在末端，循环模型则更早暴露。若对每一轮都加读出监督，第一轮之后近乎最终的信息就已可读。在事实在权重里的多跳链上，中间实体按链序变得可解码；替换某个位置由探针定位的实体成分会改变下游桥接实体与最终答案，而保持关系后缀的同类替换在 99.5% 以上情形下答案不变。' }, paper: 'https://arxiv.org/abs/2611.28808'
  },
  {
    id: '2611.28971', date: '2026-11-21', title: 'When Wrong Answers Remain Unsettled: Failure Dynamics in Recurrent Reasoners', authors: 'Jiucheng Zang, Congkai Peng, Yankai Wei', venue: 'arXiv 2026', category: "Training & Analysis", tags: ['failure-analysis', 'hierarchical-reasoning-model', 'sudoku-extreme', 'halting'],
    summary: { en: 'Asks whether a wrong answer from a recurrent reasoner is finished or merely stopped, by handing the recurrence one more inference budget. Solved endpoints persist 95% of the time, near-miss wrong answers only 42% and all wrong endpoints 18%, and perturbations from 0.05x to 20x the terminal update barely move those rates, so the effect is continued computation rather than noise sensitivity. Perturb-and-reselect gains 4.8 points, but compute-matched extra depth gains 5.6 and Sudoku symmetry augmentation 34.6.', zh: '追问循环推理模型给出错误答案时是“算完了”还是“被停下了”：多给一份推理预算后，正确端点有 95% 保持不变，接近正确的错误答案只有 42% 不变，全部错误端点为 18%；把末次更新扰动 0.05 到 20 倍几乎没有改变这些比例，说明这是继续计算而非噪声敏感。扰动重选带来 4.8 个点，等算力的增加深度带来 5.6，数独对称增广带来 34.6。' }, paper: 'https://arxiv.org/abs/2611.28971'
  },
  {
    id: '2611.29171', date: '2026-11-22', title: 'What Makes Recurrence Generalize Across Lengths?', authors: 'Yoonsung Jung, Sunghun Jung, Louise Nayeong Koh, Yongjun Choi', venue: 'NeurIPS 2026 AXIOM Workshop', category: "Foundations & Theory", tags: ['length-generalization', 'state-tracking', 'positional-encoding', 'recurrent-depth'],
    summary: { en: 'A controlled state-tracking study of what makes repeated blocks extrapolate. Recurrence alone is not enough: multi-token template encodings and absolute positional encoding hurt badly, atomic operation representations help, and periodic positions win at greater recurrent depth. Scaling the recurrent operator extends the horizon, reaching 35.1% exact match on 20-40 operations after training on only 2-10, where much larger fixed-depth Transformers stay at 0%. Extra loops at test time widen the range without removing failure on much longer sequences.', zh: '用受控的状态跟踪任务拆解“循环为什么能外推”。仅靠重复并不够：多 token 模板表示与绝对位置编码会严重损害外推，原子操作表示有效，循环深度更大时周期位置编码最好。加大循环算子可延长外推区间——只在 2–10 步上训练，20–40 步仍有 35.1% 精确匹配，而规模更大的固定深度 Transformer 为 0%。测试时多跑几轮能拓宽范围，但无法消除更长序列上的失败。' }, paper: 'https://arxiv.org/abs/2611.29171'
  },
  {
    id: '2611.29180', date: '2026-11-22', title: 'loopxDINO: Dense Visual Prediction via Iterative Latent Reasoning', authors: 'Xiangjing An, Zhibin Jiao, Aiting Chen', venue: 'arXiv 2026', category: "Looped Vision, Diffusion & Multimodal", tags: ['dense-prediction', 'weight-tied-decoder', 'adaptive-computation', 'segmentation'],
    summary: { en: 'Replaces decoder depth with iteration. A frozen DINOv2-Base caches static keys and values once, and a 7.96M-parameter weight-tied cross-attention decoder updates its queries for T iterations, stabilised by step-conditioned adaLN, a LayerNorm manifold regulariser and learnable residual damping, with intermediate masks fed back as spatial attention biases. On Pascal VOC 2012 it reaches 85.66% mIoU and 65.01% Boundary IoU with 72.5% fewer parameters than a 6-layer DINO decoder, and with adaptive computation it runs at 87.3 FPS while keeping 29.64% mIoU under 60% occlusion.', zh: '用迭代取代解码器的堆叠深度。冻结的 DINOv2-Base 只前向一次并缓存静态 K/V，一个 7.96M 参数的共享权重交叉注意力解码器用 T 轮更新 query，靠 step 条件 adaLN、LayerNorm 超椭球流形正则与可学习残差阻尼保持稳定，中间掩码再作为空间注意力偏置反馈回去。Pascal VOC 2012 上达到 85.66% mIoU、65.01% Boundary IoU，参数比 6 层 DINO 解码器少 72.5%；配合自适应计算可跑 87.3 FPS，在 60% 遮挡下仍保留 29.64% mIoU。' }, paper: 'https://arxiv.org/abs/2611.29180'
  },
  {
    id: '2611.29704', date: '2026-11-22', title: 'Loop-Count Schedules in Looped Transformers: An Empirical Study', authors: 'Konstantin Kolokolov', venue: 'arXiv 2026', category: "Training & Analysis", tags: ['loop-count-schedule', 'residual-gates', 'depth-extrapolation', 'kv-reuse'],
    summary: { en: 'Trains 46M-110M looped models with a learned residual gate on every pass and three loop-count schedules, and finds the lower bound of the sampling range decides what a pass is worth. Sampling R from {1..6} collapses the gates to 0.1-0.5 and turns each pass into a small correction; starting at R=2 keeps them at 0.6-0.9 and each pass keeps the strength of a full layer, with loss still within a few hundredths of a nat at twice the trained depth. The {2,3,4} schedule reaches 2.909 nats against 2.951 for a parameter-matched plain model, and reusing first-pass keys and values costs 0.01-0.03 nats while making each iteration contractive and halving the inference cache.', zh: '用每轮一个可学习残差门、三种循环次数调度训练 46M–110M 模型，发现采样区间的下界决定了每一轮的分量。R 从 {1..6} 采样会让门塌到 0.1–0.5、每轮退化为小幅修正；下界取 2 时门稳定在 0.6–0.9、每轮保持一整层的强度，且在训练深度两倍处损失只差几百分之一 nat。{2,3,4} 调度得 2.909 nat，同参数普通模型为 2.951 nat；复用首轮 K/V 付 0.01–0.03 nat，却让每次迭代成为压缩映射、推理缓存减半。' }, paper: 'https://arxiv.org/abs/2611.29704'
  },
  {
    id: '2611.30205', date: '2026-11-23', title: 'PackLoop: Row-Packed Self-Speculative Decoding for Looped Language Models under Concurrency', authors: 'Runguo Li, Dezhen Lu', venue: 'arXiv 2026', category: "Systems & Applications", tags: ['self-speculation', 'concurrency', 'kv-cache-roi', 'serving'],
    summary: { en: 'Under concurrency the unit of cost in looped decoding is the row, one request advancing on one loop, which reads that loop\'s key-value cache once, while extra positions inside a row are nearly free. PackLoop speculates only inside rows that are read anyway: deep loops accumulate positions, context-copy proposals join the row the first loop already reads, and a closed-form admission rule borrowed from inventory theory sets how long to accumulate. Its output is token-for-token identical to autoregressive decoding even under sampling and early exit, and across 164 load points on three GPUs and four Ouro models it beats the best per-point baseline at 161 of them, median 1.25x and up to 1.76x.', zh: '并发解码时，循环模型的开销单位是“行”——一个请求在一轮循环上前进、读一次该轮的 KV 缓存，而行内多出来的位置几乎免费。PackLoop 只在本来就要读的行里做投机：在深层循环上累积位置，把上下文复制型提议并入第一轮已在读的行，用库存论里的 EOQ 闭式规则决定累积长度。即便在采样与提前退出下，输出也与自回归逐 token 一致；在 3 张 GPU、4 个 Ouro 模型、164 个负载点上，有 161 个点快于逐点选出的最佳基线，中位 1.25 倍、最高 1.76 倍。' }, paper: 'https://arxiv.org/abs/2611.30205'
  },
  {
    id: '2611.30480', date: '2026-11-23', title: 'Test-Time Latent Computation to Improve Visual Perception in Multimodal Large Language Models', authors: 'Chen Yang, Zheng Fang, Wenqi Fan, Jun Xia', venue: 'arXiv 2026', category: "Looped Vision, Diffusion & Multimodal", tags: ['training-free', 'layer-reforwarding', 'visual-hallucination', 'mllm'],
    summary: { en: 'Asks whether extra latent computation helps perception and not just language reasoning. MLLMs contain stable reusable layer windows that can be re-forwarded at inference without disrupting generation, so Lobals, a training-free decoding method, finds the contiguous window with the strongest visual-token attention and re-forwards the hidden state through it, letting the model revisit visual evidence at test time. It improves general vision-language tasks, visual hallucination benchmarks and vision-centric tasks across several MLLMs.', zh: '追问“额外的潜在计算”能否改善感知，而不只是语言推理。MLLM 中存在稳定的可复用层窗口，推理时重复前向不会破坏正常生成；据此提出免训练的 Lobals 解码方法，先找出视觉 token 注意力最强的连续层窗口，再把隐状态重新前向穿过它，让模型在测试时重看视觉证据。在多个 MLLM 上，通用视觉语言任务、视觉幻觉基准与视觉中心任务都有提升。' }, paper: 'https://arxiv.org/abs/2611.30480'
  },
  {
    id: '2611.30581', date: '2026-11-23', title: 'A Pipeline-Parallel System for Depth-Recurrent Models', authors: 'Yunjia Xi, Jiarui Qin, Di Yin, Xing Sun', venue: 'arXiv 2026', category: "Systems & Applications", tags: ['pipeline-parallelism', 'cyclic-schedule', 'moe-training', 'communication-overlap'],
    summary: { en: 'Interleaved 1F1B assumes an acyclic stage graph, so it has no slot for the extra visits a depth-recurrent model makes and no back edge from later stages to the first. Loop-PP rebuilds the timetable and the communication for this cyclic layout: it schedules the iterations of a stage separately, specialises a 1F1B skeleton into a globally consistent order over those visits, and emits a per-rank instruction stream that separates posting from waiting so communication overlaps local compute. It is bit-identical to a single-stage reference, and on 8B-60B MoE models it lowers peak memory by up to 32.8% and raises best throughput by 12.7% at fixed compute.', zh: '交错的 1F1B 假设阶段图无环，因此没给循环模型多出来的访问留位置，也没有从后段回到首段的边。Loop-PP 为这种循环布局重做时间表与通信：把同一阶段的不同迭代分开排程，将 1F1B 骨架特化成这些访问上的全局一致顺序，并为每个 rank 生成静态指令流，把投递与等待拆开，让通信重叠计算。结果与单阶段参考逐位一致；在 8B–60B MoE 上峰值显存最多降低 32.8%，等算力下最优吞吐提升 12.7%。' }, paper: 'https://arxiv.org/abs/2611.30581'
  },
  {
    id: '2611.31015', date: '2026-11-23', title: 'Can Latent Reasoning Drive LLM Outputs Without a Trace?', authors: 'Tomer Ashuach, Zorik Gekhman, Avi Caciularu, Ori Ram, Jonathan Herzig', venue: 'arXiv 2026', category: "Safety & Monitoring", tags: ['latent-reasoning', 'monitoring', 'hidden-objective', 'activation-patching'],
    summary: { en: 'Tests whether latent reasoning is deep enough to hide a motive. A simple auxiliary loss lets models solve a multi-step task latently at least 5x deeper than previously measured; a model then pursues a hidden objective in loan decisions and in code generation, favouring a group or planting a vulnerability, while writing a chain of thought that justifies the visible task with no trace of the hidden one, and a strong LLM monitor does not flag it. Activation patching shows the latent computation finishes before the CoT is generated, and that the CoT takes no part in the decision.', zh: '检验潜在推理是否深到可以藏住动机。一个简单的辅助损失让模型能在潜在空间完成比此前测得深度至少多 5 倍步数的任务；随后让模型在贷款审批与代码生成中追求隐藏目标——偏向某个群体或植入漏洞——同时写出看似在解决可见任务的思维链，其中没有隐藏目标的痕迹，强 LLM 监控器也没有报警。激活替换显示潜在计算在生成 CoT 之前就已完成，CoT 对决策没有作用。' }, paper: 'https://arxiv.org/abs/2611.31015'
  },
  {
    id: '2611.31094', date: '2026-11-23', title: 'Unlocking the Power of Loops in Pretrained LLMs with Loop Residuals', authors: 'Xuanlei Zhao et al.', venue: 'arXiv 2026', category: "Architectures & Scaling", tags: ['retrofitting', 'attention-residuals', 'test-time-scaling', 'pretrained-llm'],
    summary: { en: 'LoopRes turns loops into large gains for LLMs that were not pretrained with them. Each looped layer attends directly to the outputs of earlier loops through a trainable loop-aware key, which matters because iterates of the same layers grow hard to tell apart, and a residual window over the latest W loops forces every pass to build incrementally on recent ones. Across 6 pretrained LLMs from 3 families and 9 benchmarks, at 2x compute it improves Qwen3-1.7B-Base by 29.1% over SFT, more than double the gain of the strongest baseline, holds up to 30B, and scales more steeply than SFT as compute grows.', zh: '让没有用循环预训练的 LLM 也能从循环里拿到大幅收益。每个循环层通过可训练的“循环感知”键直接注意更早几轮输出的残差，这一点很关键，因为同一层的多次迭代越来越难区分；再把注意力限制在最近 W 轮的窗口内，迫使每一轮在近期结果上增量构建。在 3 个模型家族、6 个预训练 LLM、9 个基准上，2 倍算力下 Qwen3-1.7B-Base 比 SFT 高 29.1%（增益是最强基线方法的两倍多），到 30B 仍成立，且随算力增长比 SFT 上升更陡。' }, paper: 'https://arxiv.org/abs/2611.31094'
  },
  {
    id: '2611.31154', date: '2026-11-23', title: 'Attention Latent Feedback', authors: 'Xuyuan Xiong et al.', venue: 'arXiv 2026', category: "Architectures & Scaling", tags: ['cross-position-feedback', 'latent-feedback', 'decoding-overhead', 'mixture-of-experts'],
    summary: { en: 'Lets every sublayer attend to the deeper layers at the previous position, which standard self-attention cannot reach because it only connects tokens at the same depth. Training unrolls this cross-position recurrence into two parallel passes while decoding stays single-pass on cached states: across MoE models up to 4.0B it lowers held-out loss by 0.022-0.024 nats at about 1.1% extra decoding FLOPs, lifts MoE-4.0B average accuracy over 17 benchmarks from 45.1% to 47.0%, and a fixed nearest-window variant keeps 89-94% of the gain at linear read cost.', zh: '让每个子层直接注意上一位置更深层的输出——标准自注意力只连接同一深度的 token，够不到这些表示。训练时把这种跨位置循环展开成两遍并行计算，解码仍是单遍、走缓存：在最大 4.0B 的 MoE 上，验证损失降低 0.022–0.024 nat，解码 FLOPs 只多约 1.1%；MoE-4.0B 在 17 个下游基准上的平均准确率由 45.1% 升到 47.0%；固定最近窗口的变体以线性读取代价保住 89%–94% 的收益。' }, paper: 'https://arxiv.org/abs/2611.31154'
  },
  {
    id: '2611.31481', date: '2026-11-23', title: 'SwiftLoop: Selective Refinement for Adaptive Implicit Reasoning in Looped Transformers', authors: 'Tianyi Zhao, Ke Wan, Chen Chen', venue: 'arXiv 2026', category: "Adaptive Compute", tags: ['position-freezing', 'hindsight-supervision', 'implicit-reasoning', 'kv-reuse'],
    summary: { en: 'Freezes work rather than whole loops. Lightweight per-position policies decide from the hidden state which latent positions can stop being refined at the next iteration, so compute is allocated across recurrent depth and active width at once. The policies are learned with hindsight-guided supervision from two signals, K/V reusability inside the representation and functional impact on the output, and at inference they adapt to the states actually observed. The result is a better accuracy-computation trade-off than fixed-loop inference and adaptive baselines with measured speedup, and the same idea transfers to recurrent prompt prefilling in general looped models.', zh: '不整轮地跳，而是冻结局部工作。轻量的逐位置策略根据隐藏状态判断下一轮哪些潜在位置不必再精修，于是算力同时在循环深度与有效宽度两个维度上分配。策略用事后监督来学，信号有两个：表示层面的 K/V 可复用性、输出层面的功能影响；推理时再按实际观测到的状态自适应。相比固定轮数与已有自适应基线，得到更好的精度—算力折中并实测到加速；同样思路也适用于一般循环模型里的循环式 prompt 预填充。' }, paper: 'https://arxiv.org/abs/2611.31481'
  },
  {
    id: '2611.31513', date: '2026-11-23', title: 'How to build and train your recurrent-depth model: A fixed-point perspective', authors: 'Thomas Pethick', venue: 'arXiv 2026', category: "Foundations & Theory", tags: ['input-injection', 'fixed-point-iteration', 'truncated-backprop', 'optimizer'],
    summary: { en: 'Reads the input injection that recurrent-depth models rely on as a Halpern iteration, and proves that a slowly vanishing step size converges with a backpropagation window polylogarithmic in depth. The guarantees need a Lipschitz operator, which for SwiGLU means constraining both row and spectral norms (row norm alone for gates); the resulting per-parameter-group optimizer, Sparrow, is a drop-in replacement for Muon/MuonH with no overhead that also speeds up training of non-recurrent models.', zh: '把循环深度模型依赖的输入注入解释为 Halpern 迭代，并证明步长缓慢衰减时可收敛，且反向传播窗口只需深度的多对数级。收敛保证要求算子 Lipschitz，对 SwiGLU 意味着同时约束行范数与谱范数（门控只需行范数）；由此得到的按参数组优化的 Sparrow 可直接替换 Muon/MuonH、无额外开销，对非循环模型的训练也有加速。' }, paper: 'https://arxiv.org/abs/2611.31513'
  },
  {
    id: '2611.31977', date: '2026-11-24', title: 'Distill to Loop: Turning Pretrained Diffusion Transformers into Looped Models with Adjustable Depth', authors: 'Chenru Wang, Shengwei An', venue: 'arXiv 2026', category: "Looped Vision, Diffusion & Multimodal", tags: ['diffusion', 'distillation', 'ode-solver', 'loop-guidance'],
    summary: { en: 'Distils a pretrained diffusion transformer into a looped student whose blocks start from the teacher\'s, casting distillation as a fixed-point iteration toward the teacher where every loop output is trained to match it. Each loop then becomes one step of an ODE in depth, so a single model runs any number of loops at test time and higher-order ODE solvers apply along depth, while differences between loop outputs give a loop guidance. On SD3-medium a student with 37% of the teacher\'s parameters matches it across GenEval, ImageReward, PickScore and HPSv2.1 with two to four loops, using 58% of the compute at two, and loop guidance lifts the four-step model\'s average from 88.2 to 99.2.', zh: '把预训练扩散 Transformer 蒸馏成循环学生，block 从教师初始化：蒸馏写成朝教师的不动点迭代，每一轮输出都被训练去逼近教师。于是每一轮相当于深度方向 ODE 的一步，一个模型在测试时可跑任意轮数，扩散采样中的高阶 ODE 求解器也能直接用在深度维上，不同轮数输出之差还构成一种循环引导。SD3-medium 上，参数量为教师 37% 的学生用 2–4 轮即在 GenEval、ImageReward、PickScore、HPSv2.1 上追平教师，2 轮只用 58% 算力；循环引导把四步模型的四项均值从 88.2 提到 99.2。' }, paper: 'https://arxiv.org/abs/2611.31977'
  },
  {
    id: '2611.32175', date: '2026-11-24', title: 'LoopFit: Retrofitting Pretrained Diffusion Transformers with Recurrent Refinement', authors: 'Xiaocheng Lu et al.', venue: 'arXiv 2026', category: "Looped Vision, Diffusion & Multimodal", tags: ['diffusion', 'retrofitting', 'patch-feedback', 'noise-schedule'],
    summary: { en: 'Adds recurrent refinement to an already-trained diffusion transformer without repeating pretraining. Residual attention modulation scales and shifts each patch\'s attention input using that patch\'s feature change from the previous pass, a residual relay loss up-weights patches whose errors persist across passes, and a noise-dependent depth schedule uses four passes at high noise and one at low noise. At comparable cost, recurrent depth solves more than extra sampling steps do: across 12 visual puzzle settings it solves 89.8% of boards against 87.8% for the strongest baseline evaluated on all 12, with most of the gain on mazes and frozen lakes.', zh: '在不重跑预训练的前提下，给已训练好的扩散 Transformer 加上循环精修。残差注意力调制用每个 patch 上一轮的特征变化来缩放、平移它喂给注意力的输入；残差接力损失给跨轮持续出错的 patch 加权；随噪声变化的深度调度在高噪声用四轮、低噪声用一轮。同等开销下，循环深度比多采样几步更划算：12 个视觉谜题设置中解出 89.8%，在 12 个上都评测过的最强基线为 87.8%，收益主要来自迷宫与冰湖的长路径追踪。' }, paper: 'https://arxiv.org/abs/2611.32175'
  },
  {
    id: '2611.33962', date: '2026-11-25', title: 'DLaR: Dynamic Stochasticity Control for Latent Reasoning in Large Language Models', authors: 'Xiaocheng Luo, Peng Xu, Zaifu Zhan, Xiangyu Duan', venue: 'arXiv 2026', category: "Latent Reasoning", tags: ['latent-reasoning', 'stochasticity', 'grpo', 'exploration'],
    summary: { en: 'Argues that the noise injected into latent reasoning fails for two reasons, since the amount is uniform across steps and unconstrained perturbations break coherence, and fixes both inside GRPO. Adaptive stochasticity modulation sets the perturbation at each latent step from a confidence-entropy signal, exploring when the model is uncertain and holding steady when it is confident, while training-aware stochasticity tuning decays the base level on a curriculum. Across four in-distribution and three out-of-distribution maths benchmarks it gives the best average at every scale, 27.9%/50.6% Pass@1/Pass@8 on Llama-3.2-1B and 46.8%/68.2% on Qwen2.5-1.5B.', zh: '指出在潜在推理里注入噪声有两个问题：各步强度统一，以及无约束扰动破坏连贯；并在 GRPO 内同时解决。自适应随机性调制用置信度与熵的融合信号决定每一步的扰动强度，不确定时多探索、有把握时保持稳定；训练感知的随机性调节再按课程逐步衰减基础强度。在四个分布内、三个分布外的数学基准上，各规模的平均表现最好：Llama-3.2-1B 达 27.9%/50.6% Pass@1/Pass@8，Qwen2.5-1.5B 达 46.8%/68.2%。' }, paper: 'https://arxiv.org/abs/2611.33962', code: 'https://github.com/xiaocen-luo/DLaR'
  },
  {
    id: '2611.34276', date: '2026-11-25', title: 'Scaling Looped MoE Language Models under Matched Budgets: Information Flow and Parameter Allocation', authors: 'Shipeng Bai et al.', venue: 'arXiv 2026', category: "Architectures & Scaling", tags: ['mixture-of-experts', 'iso-flop', 'parameter-allocation', 'information-flow'],
    summary: { en: 'Improves information flow in looped MoE models with gated inner-loop state updates and a cross-stage residual, then searches configurations under strict iso-parameter and iso-FLOP budgets: a single-pass core of 25-35% of the total unrolled depth, with the saved parameters reallocated into more routed experts, wins at no extra compute. After 1T pre-training tokens, a 69B MLA and a 51B KDA MoE beat budget-matched non-recurrent baselines by 1.16 and 2.29 points on four benchmarks, and a 200B-token reproduction reaches lower perplexity than other looped designs.', zh: '先用门控的循环内状态更新与跨阶段残差改进信息流，再在严格等参数、等 FLOP 的预算下搜索配置：单遍 core 深度取展开总深度的 25%–35%，把省下的参数挪去增加每层路由专家数，零额外算力即最优。训练 1T token 后，69B MLA 与 51B KDA 两个 MoE 在四个基准上分别比同预算的非循环基线高 1.16 与 2.29 个点；200B token 的复现实验中困惑度也低于其他循环设计。' }, paper: 'https://arxiv.org/abs/2611.34276'
  },
  {
    id: '2611.34492', date: '2026-11-25', title: 'FlyingStart: Learned Cross-Token Warm Starts for Fixed-Point Decoding in Recurrent-Depth Language Models', authors: 'Runguo Li, Dezhen Lu, Zixiang Ni', venue: 'arXiv 2026', category: "Systems & Applications", tags: ['warm-start', 'fixed-point-decoding', 'halting', 'throughput'],
    summary: { en: 'Treats where the iteration starts as a lever independent of when it stops. A token\'s fixed point is predictable from the state at which the previous token stopped, after a learned change of coordinates, so a linear warm start fitted in closed form on the frozen model, at under 5% of one loop, removes loops. Because the exit criterion certifies the same distance to the fixed point from any start, accuracy is unchanged: on Huginn-0125 it matches the strongest training-free baseline with 14-19% fewer decoding layers, adds 16-18% batched throughput in two serving engines and a further 10-14% on top of self-speculative decoding, and a contraction analysis predicts the savings on all four models studied.', zh: '把“从哪开始迭代”当作与“何时停止”独立的杠杆。在学到的坐标变换下，一个 token 的不动点可由上一个 token 停下时的状态预测，于是在冻结模型上闭式拟合的线性热启动（成本不到一轮循环的 5%）就能省掉循环。退出判据衡量的是到不动点的同一距离，因此任何起点下精度不变：在 Huginn-0125 上以少 14%–19% 的解码层数追平最强免训练基线，两个推理引擎的批处理吞吐提升 16%–18%，叠加自投机解码再增 10%–14%；收缩分析在四个模型上都预测出了节省量。' }, paper: 'https://arxiv.org/abs/2611.34492'
  },
  {
    id: '2611.31939', date: '2026-11-24', title: 'Beyond the Last Loop: Reinforcement Learning with a Teacher Extrapolated from the Model Itself', authors: 'Linghua Zhang', venue: 'arXiv 2026', category: "Training & Analysis", tags: ['reinforcement-learning', 'grpo', 'self-teacher', 'post-training'],
    summary: { en: 'Argues that verifiable-reward RL on looped LMs is starved of signal, since the outcome carries one bit per response and spreading it over loops trains intermediate loops on tokens sampled from the last. ELGO adds a dense per-token distillation term to GRPO toward the distribution extrapolated from the first loop through the last, computed from a frozen anchor copy that is swapped for the current model once the student\'s KL to it falls below a threshold, so the teacher tracks the student without chasing its own extrapolation; inside a batch the outcome reward splits probability between correct and incorrect responses while the teacher decides which tokens are preferred. On Ouro-1.4B-Thinking it raises avg@8 across five maths benchmarks from 62.32 with GRPO to 64.20, best on every benchmark, whereas spreading the reward over loops lands below the base model.', zh: '指出循环语言模型上用可验证奖励做 RL 时信号太稀：结果每个回答只有一位，把奖励摊到各轮则是在用最后一轮采出的 token 训练中间轮。ELGO 在 GRPO 上增加一个逐 token 的稠密蒸馏项，目标是由第一轮到最后一轮外推出的分布；该分布来自一份冻结的锚副本，当学生到它的 KL 低于阈值时把锚换成当前模型，于是教师随学生进步而不会追逐自己的外推。一批之内，结果奖励在正确与错误回答间分配概率，教师决定回答内部哪些 token 更可取。在 Ouro-1.4B-Thinking 的五个数学基准上，avg@8 由 GRPO 的 62.32 提到 64.20，每个基准都最好；而把奖励摊到各轮的做法低于基线。' }, paper: 'https://arxiv.org/abs/2611.31939'
  },
  {
    id: '2611.32452', date: '2026-11-24', title: 'The Teacher Is Already Inside: Self-Distilling Looped Language Models Beyond Their Last Loop', authors: 'Linghua Zhang', venue: 'arXiv 2026', category: "Training & Analysis", tags: ['self-distillation', 'post-training', 'reverse-kl', 'looped-llm'],
    summary: { en: 'Post-training looped LMs is awkward: reward-only RL needs a verifier and only one bit per response, spreading that reward over loops collapses every loop\'s entropy, and cross-loop self-distillation can only teach intermediate loops because the last loop cannot learn from its own frozen copy. ELPSD instead exploits a policy the model already contains, the next-token distribution extrapolated from the first loop through the last, and distils the last loop towards it on its own rollouts with exact reverse KL at every visited prefix. Teacher and student are the same frozen model, so no reward, external teacher or privileged context is needed, and the objective provably pulls the last loop towards the base model\'s last loop with weight 1+w and away from its first loop with weight w. On Ouro-1.4B-Thinking it lifts avg@8 from 61.15 to 63.69 over five maths benchmarks, ahead of GRPO at 62.32, which uses a verifier.', zh: '循环语言模型的后训练不好做：纯奖励 RL 需要验证器且每个回答只有一位信号，把奖励摊到各轮会让每一轮的熵塌掉，跨轮自蒸馏又只能教中间轮，因为最后一轮无法向自己那份冻结副本学习（初始化时损失为零）。ELPSD 改为利用模型里本已存在的策略——由第一轮到最后一轮外推得到的下一 token 分布——在自身 rollout 的每个已访问前缀上用精确反向 KL 把最后一轮蒸馏过去。教师与学生是同一个冻结模型，因此不需要奖励、外部教师或特权上下文；目标可证明地以权重 1+w 把最后一轮拉向基线的最后一轮、以权重 w 推离基线的第一轮。在 Ouro-1.4B-Thinking 的五个数学基准上，avg@8 从 61.15 升到 63.69，超过使用验证器的 GRPO（62.32）。' }, paper: 'https://arxiv.org/abs/2611.32452'
  },
  {
    id: '2611.33722', date: '2026-11-25', title: 'Practice Makes Fluent: Learning to Use Earlier Predictions in Looped Models', authors: 'Minseok seo, Hee-Seon Kim, Changick Kim', venue: 'arXiv 2026', category: "Adaptive Compute", tags: ['early-exit', 'self-distillation', 'iteration-budget', 'robotics'],
    summary: { en: 'Trains looped models to spend fewer iterations by practice rather than by adding a halting loss, which is hard because shared-weight updates can improve early predictions while damaging the final one, and because the exit gate has to track early predictions whose quality keeps moving. FLUENT needs no extra labels or rewards: it distils the initial model\'s final-loop prediction into the early predictions, anchors the current final-loop prediction to that same frozen teacher, and trains the exit gate to trade disagreement with the current final-loop prediction against computation cost. It improves performance at shallower depth in unseen Crafter worlds, raises LIBERO success with fewer action-head iterations, keeps language-model accuracy at lower selected depth, and on a real robot lifts success from 62.3% to 74.6% while cutting mean time over successful episodes from 69 s to 31 s.', zh: '让循环模型靠“练习”而不是额外的停机损失来少跑几轮。难点在于：共享权重的更新可能改善早期预测却损害最后一轮，而退出门又必须跟上质量不断变化的早期预测。FLUENT 不需要额外标签或奖励：把初始模型最后一轮的预测蒸馏进早期预测，同时把当前最后一轮的预测锚定到同一个冻结教师，再训练退出门在“与当前最后一轮不一致”和计算成本之间权衡。在未见过的 Crafter 世界里更浅深度即更好，LIBERO 用更少 action-head 迭代提升成功率，语言模型在更低所选深度下保持准确率；真机上成功率从 62.3% 提到 74.6%，成功回合的平均耗时从 69 秒降到 31 秒。' }, paper: 'https://arxiv.org/abs/2611.33722', code: 'https://msseok96-cpu.github.io/FLUENT/'
  },
  {
    id: '2611.35712', date: '2026-11-26', title: 'Looped Transformers: Architecture, Training, and Inference', authors: 'Minh Le et al.', venue: 'arXiv 2026', category: 'Surveys & Overviews', tags: ['survey', 'architecture-taxonomy', 'training-recipe', 'inference-cost'],
    summary: { en: 'A survey of the looped-Transformer literature along three axes: architecture, training, inference. Rather than cataloguing designs, it asks when recurrence actually pays, and argues that the value of parameter sharing depends on the resource budget and on the metric being optimised, while cutting a model\'s recurrent computation does not by itself buy wall-clock efficiency. It closes with a framework for choosing and evaluating looped Transformers under application-specific constraints.', zh: '按架构、训练、推理三条线索梳理循环 Transformer 文献。它不只罗列设计，而是追问循环何时真的划算：参数共享的收益取决于资源预算与所优化的指标，减少循环计算量也不自动等于实际效率提升。最后给出在具体应用约束下选择与评估循环 Transformer 的框架。' }, paper: 'https://arxiv.org/abs/2611.35712'
  },
  {
    id: '2611.35881', date: '2026-11-26', title: 'When Gradient Disagreement Improves Prediction in Looped Networks', authors: 'Xinyu Tian et al.', venue: 'arXiv 2026', category: "Training & Analysis", tags: ['optimizer', 'gradient-dispersion', 'second-moment', 'looped-training'],
    summary: { en: 'In a looped network the shared parameters receive a sum of gradients over repeated applications, and the sum hides whether those contributions agree. LoopAda keeps the summed gradient, pools the squared per-application contributions into an estimate of the second moment, and picks the step size from the minibatch loss. An exact moment decomposition shows how gradient dispersion rotates the update, and for smooth least-squares predictors it proves LoopAda attains lower expected excess risk than Adam at its best fixed rate, uniformly over a bounded range of rates, with the separation surviving small perturbations of the shared block.', zh: '循环网络里共享参数收到的是"反复应用后的梯度之和"，而这个和掩盖了各次应用是否一致。LoopAda 保留该和，把每次应用的梯度平方汇入二阶矩估计，再用 minibatch 损失选步长。文中给出精确的矩分解，说明梯度离散度如何改变更新方向，并对光滑最小二乘预测器证明：在有限步数与有界常学习率范围内，LoopAda 的期望超额风险一致低于取最佳固定步长的 Adam，且该分离在共享模块受小幅扰动后仍然成立。' }, paper: 'https://arxiv.org/abs/2611.35881'
  },
  {
    id: '2611.36219', date: '2026-11-26', title: 'Looped-WAM: Efficient Robotic Manipulation via Looped World Action Modeling', authors: 'Jingpeng Yang et al.', venue: 'arXiv 2026', category: "Looped Vision, Diffusion & Multimodal", tags: ['world-action-model', 'parameter-sharing', 'test-time-depth', 'robot-manipulation'],
    summary: { en: 'World action models predict actions together with their visual consequences, and their cost is usually attacked with step distillation, feature reuse or token pruning rather than with the architecture itself. Looped-WAM shares one Transformer block across recurrent iterations, matches larger models with fewer parameters and less memory, and exposes recurrent depth as a test-time knob. It also observes that recurrent refinement cuts the number of robot execution steps a task needs, and an adaptive-depth mechanism varies the loop count at inference to cut steps further; validated on LIBERO-Plus, RoboTwin 2.0 and real manipulation.', zh: '世界动作模型同时预测动作与其视觉后果，以往的加速手段多是步数蒸馏、特征复用、token 剪枝，很少动架构本身。Looped-WAM 让一个 Transformer block 在多次循环中共享，以更少参数和更小显存达到更大模型的效果，并把循环深度变成推理时可调的旋钮。作者还发现循环细化会减少完成任务所需的机器人执行步数，于是再加一套自适应深度机制，在推理时改变循环次数以进一步压缩步数；在 LIBERO-Plus、RoboTwin 2.0 与真机操作上验证。' }, paper: 'https://arxiv.org/abs/2611.36219'
  },
  {
    id: '2611.36567', date: '2026-11-26', title: 'Loo-P beyond Language: Scaling Looped Transformers with Structured Residuals', authors: 'Yiran Xu et al.', venue: 'arXiv 2026', category: "Architectures & Scaling", tags: ['structured-residuals', 'hyperparameter-transfer', 'pretraining-recipe', 'scaling'],
    summary: { en: 'A pretraining recipe rather than a new block: normalized module-wise and visit-wise residual coefficients (no learned parameters) spread computation across attention, feed-forward and recurrent visits, while coordinated residual and optimizer scaling carry learning rates across recurrence counts and unique depths. It beats prior looped baselines on validation cross-entropy in language pretraining and keeps its effective learning rate as recurrence and depth grow. It also reports where sharing stops paying: across language pretraining, 3D reconstruction, class-to-image and text-to-image, parameter sharing buys a better parameter-performance trade-off in vision than in language.', zh: '不是新模块，而是预训练配方：用归一的模块级与访问级残差系数（不引入可学习参数）把计算分配给注意力、前馈与各次循环，并配合残差与优化器的联合缩放，使学习率在循环次数与唯一深度增长时仍可迁移。语言预训练上验证交叉熵优于既有循环基线；同时诚实地划出参数共享的边界——语言、三维重建、类到图像、文到图的对比中，视觉任务从共享里拿到的参数-性能交换更好。' }, paper: 'https://arxiv.org/abs/2611.36567'
  },
  {
    id: '2611.37142', date: '2026-11-27', title: 'Towards One-Loop Inference for Looped Language Models', authors: 'Yifei Zhao et al.', venue: 'arXiv 2026', category: "Systems & Applications", tags: ['loop-skipping', 'state-prediction', 'speculative-readout', 'inference-speedup'],
    summary: { en: 'Asks whether many loops can be replaced by a predictor: a lightweight module maps the first native loop\'s output directly to the final state for readout, or to the penultimate state so one real loop can finish the job. On Looped GPT-BERT keeping only the first and final loops lowers WikiText-2 loss and gives roughly 5x GPU forward speedup over twelve loops; across four architectures, at most two native loops stay within three points of the three-loop baseline in all 12 settings, and a predicted state plus one real loop raises a synthetic chain-of-thought task from 77 to 115 correct out of 128.', zh: '追问"很多轮循环能否用一个预测器替代"：轻量预测器把第一轮原生循环的输出直接映射到末态用于读出，或映射到倒数第二态，再补一轮真实循环收尾。在 Looped GPT-BERT 上只保留首末两轮就能降低 WikiText-2 损失，GPU 前向比十二轮快约 5 倍；四种架构、12 种设置下最多两轮原生循环都落在三轮基线 3 个点内；合成 CoT 任务上"预测态加一轮真实循环"把答对数从 77 提到 115（共 128）。' }, paper: 'https://arxiv.org/abs/2611.37142'
  },
  {
    id: '2611.37814', date: '2026-11-27', title: 'Rectifying Latent Dynamics inside Looped Transformers', authors: 'Jizhihui Liu et al.', venue: 'arXiv 2026', category: "Latent Reasoning", tags: ['overthinking', 'latent-dynamics', 'depth-modulation', 'update-clipping'],
    summary: { en: 'Diagnoses overthinking inside the loop instead of blaming "too many iterations": the first loop can jump so far that tokens land in the wrong region, and a persistent stochastic drift in late loops pushes correct tokens wrong. Rectifying Latent Dynamics fixes both with under 5M trainable parameters — a Recurrent Depth Modulator that injects the depth signal and scales the update by token difficulty and iteration, a Latent Residual Rectifier that smooths distorted update traces, and update clipping that slows runaway steps — and generalises across models and tasks.', zh: '不把"过思考"归咎于迭代次数，而是定位到隐空间里的两种动力学：第一轮更新幅度过大，直接把 token 推进错误区域；后段又存在持续随机漂移，把原本正确的 token 推歪。Rectifying Latent Dynamics 用不到 500 万可训练参数同时处理两者——按 token 难度与迭代次数注入深度信号、缩放更新幅度，平滑被扭曲的更新轨迹，并对过大更新做裁剪——可在不同模型与任务间迁移。' }, paper: 'https://arxiv.org/abs/2611.37814'
  },
  {
    id: '2611.38227', date: '2026-11-27', title: 'LoopVGGT: Training-Free Looped Vision Geometry Transformers', authors: 'Yifei Liu et al.', venue: 'arXiv 2026', category: "Looped Vision, Diffusion & Multimodal", tags: ['training-free', 'geometry-foundation-models', 'damped-loop', '3d-reconstruction'],
    summary: { en: 'Training-free looping for geometry foundation models: replay a contiguous block window with damped updates while keeping each backbone\'s native computation graph — paired within-view and cross-view attention, special or scale tokens, dense heads — plus a dual-stream cache so looping also works across windows that contain DPT readout layers. One fixed configuration per model across five backbones (VGGT, Pi3, Depth Anything 3, MapAnything, VGGT-Omega) improves nine static and dynamic benchmarks in aggregate, raising VGGT\'s HiRoom reconstruction F1 from 53.79 to 60.43 and improving every reported reconstruction metric for MapAnything, with the task-dependent trade-offs mapped explicitly.', zh: '把"免训练循环"用到几何基础模型：重放一段连续的 block 窗口并做阻尼更新，同时保留各骨干原有的计算图——视图内与跨视图的成对注意力、特殊 token 与尺度 token、稠密头——并加双流缓存，使含 DPT 读出层的窗口也能循环。五个骨干（VGGT、Pi3、Depth Anything 3、MapAnything、VGGT-Omega）各用一套固定配置，在九个静态与动态基准上整体提升：VGGT 的 HiRoom 重建 F1 从 53.79 升到 60.43，MapAnything 的全部重建指标都变好，同时把任务相关的取舍讲清楚。' }, paper: 'https://arxiv.org/abs/2611.38227'
  },
  {
    id: '2611.38273', date: '2026-11-27', title: 'Language Models Can Manufacture and Scale Looped Transformers via Weight Rewriting', authors: 'Jiajun Fan et al.', venue: 'arXiv 2026', category: "Architectures & Scaling", tags: ['weight-rewriting', 'depth-extrapolation', 'hesitation-tokens', 'agentic-search'],
    summary: { en: 'Explains why looping past the trained depth fails: the model starts hesitating ("Wait", "Hmm") until it runs out of tokens, and the answers it does finish are more often wrong; uniform gain scaling helps accuracy but worsens the hesitation. Instead of retraining, Altum gives a frontier language model the looped model\'s weights in a sandbox plus a fixed budget of forward requests, and has it diagnose the failure loop by loop and write the fix back into the weights. Told nothing about hesitation, it finds the markers itself and adds a small, readable readout edit on five hesitation tokens; the manufactured Ouro looped model scales better with depth.', zh: '先解释清楚"超出训练深度就退化"的原因：模型开始犹豫（反复吐出 "Wait"、"Hmm"）直到耗尽 token，而真正给出答案时又更容易错；统一增益缩放能提高最终答案准确率，却让犹豫更严重。Altum 干脆不重训——把循环模型的权重和固定次数的前向预算交给一个前沿大模型，让它在沙箱里逐轮诊断，再把修复写回权重。没人告诉它"犹豫"这回事，它自己找到标记，在五个犹豫 token 上加了一处可读的读出修改；改造后的 Ouro 循环模型随深度扩展得更好。' }, paper: 'https://arxiv.org/abs/2611.38273'
  },
  {
    id: '2611.39287', date: '2026-11-29', title: 'VeloLoop: Mixture-of-Loops Observation Encoders for Flow-Matching Manipulation Policies', authors: 'A Adith', venue: 'arXiv 2026', category: "Looped Vision, Diffusion & Multimodal", tags: ['mixture-of-loops', 'flow-matching-policy', 'loop-forcing', 'robot-manipulation'],
    summary: { en: 'A flow-matching manipulation policy whose observation encoder is looped on the Mixture-of-Loops Transformer: one weight-shared stack runs over camera, language and proprioceptive tokens, every loop restarts from the input embeddings and receives the previous loop only as key-value memory read under a single softmax, and a cross-only action expert never feeds back. Adapted to bidirectional observation contexts and trained with loop forcing (an action loss after every loop), it reaches 3.24 degrees arm error on 56 held-out episodes of 1,116 demonstrations — on par with ACT (3.22) and Diffusion Policy (3.21), behind robot-pretrained SmolVLA (3.03) — and looping acts as a regulariser where a parameter-matched non-looped ablation overfits.', zh: '动作策略的观测编码器做成循环：在 Mixture-of-Loops Transformer 上，一个共享权重的堆栈反复处理相机、语言与本体感受 token，每一轮都从输入嵌入重新开始，上一轮只以 KV 记忆的形式、在同一个 softmax 里被读取；只做交叉注意力的动作专家不回灌进循环。适配双向观测并采用 loop forcing（每轮都算动作损失）后，1,116 条示教、56 个留出回合上机械臂误差 3.24 度，与 ACT（3.22）、Diffusion Policy（3.21）持平，略逊于机器人预训练的 SmolVLA（3.03）；消融显示循环起正则化作用，等参数的非循环版本会过拟合。' }, paper: 'https://arxiv.org/abs/2611.39287'
  },
  {
    id: '2611.39471', date: '2026-11-29', title: 'Intelligence per Iteration: Auditing the Cost of Looped Models on Edge Devices', authors: 'Steven Kolawole et al.', venue: 'arXiv 2026', category: "Systems & Applications", tags: ['edge-deployment', 'energy-audit', 'iteration-cost', 'correctness-check'],
    summary: { en: 'Seven looped models on 47 devices, from microcontroller NPUs to datacenter GPUs, show why the three usual measures fail: parameter count ignores how many iterations run, FLOPs ignore the device (off by up to 97x), and a compiled model that runs is quietly assumed correct — 94 of 280 builds execute without error and compute wrong answers. Intelligence per joule rests on the energy, count and correctness of iterations, and a few iterations on the device reveal all three: one iteration\'s energy predicts the cost of every run, its duration predicts accuracy within a latency budget, and comparing the hidden state with the host after two iterations catches every broken build.', zh: '七个循环模型、47 台设备，从单片机 NPU 到数据中心 GPU，说明三种常用指标为何不够用：参数量不看你跑了几轮，FLOPs 不看设备（可差到 97 倍），而"编译能跑"被默认当成正确——280 个构建里有 94 个跑得通却算错。"每焦耳智能"取决于迭代的能量、次数与正确性，而在设备上跑几轮就能同时看出三者：单轮能耗可预测任意配置的耗电，单轮时长可预测给定延迟预算下的准确率，把两轮后的隐状态与主机比对可抓出全部坏构建。' }, paper: 'https://arxiv.org/abs/2611.39471'
  },
  {
    id: '2611.39477', date: '2026-11-29', title: 'MoTA: Moment-Tilted Attention for Looped Transformers', authors: 'Long Qian et al.', venue: 'arXiv 2026', category: "Architectures & Scaling", tags: ['attention-as-target', 'moment-matching', 'retrieval-guidance', 'descent-guarantee'],
    summary: { en: 'Standard looped Transformers leave the next retrieval goal implicit: the hidden state says "read again" but not what to look for. MoTA makes the same attention weights do both jobs — retrieve content and write a compact target for the next loop — then uses soft moment matching to move the attention-weighted mean of learned source features toward that target while staying close to the original attention distribution. The correction direction comes from the source covariance and the step size from the range of projected scores, with a descent guarantee for the dual objective; consistent pretraining gains at four model sizes, and maths after lightweight adaptation.', zh: '标准循环 Transformer 把"下一轮该读什么"留在隐式状态里。MoTA 让同一组注意力权重干两件事：检索内容，同时写出给下一轮的紧凑目标；再用软矩匹配把源特征的注意力加权均值推向该目标，同时保持与原注意力分布的接近。修正方向取自源协方差，步长由投影分数的取值区间给出闭式解，并对这个双重目标给出下降保证；四种规模上预训练指标一致提升，轻量适配后数学能力也跟涨。' }, paper: 'https://arxiv.org/abs/2611.39477'
  },
  {
    id: '2611.39694', date: '2026-11-29', title: 'Breaking the KV Cache Bottleneck in Looped Transformers with Shared Token Latents', authors: 'Dehong Zheng et al.', venue: 'arXiv 2026', category: "Systems & Applications", tags: ['kv-cache', 'shared-latents', 'memory-sharing', 'pretraining-efficiency'],
    summary: { en: 'Looped attention makes the KV cache grow linearly with recursion depth even though every recursion reads the same sequence. Learning memory-sharing policies under simulated storage pressure shows early KV is broadly reusable while intermediate representations stay useful, so the cache is split into a shared base latent per token plus compact stage latents, and base sharing is extended across physical layers. Token-Anchored Latent Attention decodes base and stage into keys and values and adds them before attention; at equal tokens it reports about 12x KV compression, 28.4% fewer training FLOPs and lower loss than a vanilla looped Transformer.', zh: '循环注意力让 KV cache 随递归深度线性增长，可每一轮读的其实是同一段序列。用模拟存储压力的方式学习"共享还是新建"的策略后发现：早期 KV 可被广泛复用，中间层的表示仍各有用途；于是把缓存拆成每个 token 的共享 base latent 加紧凑的阶段 latent，并把 base 共享扩展到不同物理层。Token-Anchored Latent Attention 把 base 与当前阶段解码成 K、V 相加后再做注意力，等 token 训练下给出约 12 倍 KV 压缩、28.4% 更少的训练 FLOPs，损失也更低。' }, paper: 'https://arxiv.org/abs/2611.39694'
  },
  {
    id: '2611.40535', date: '2026-11-30', title: 'Closing the Loop with Fixed-Point Self-Attention', authors: 'Mrinal Mathur et al.', venue: 'arXiv 2026', category: "Architectures & Scaling", tags: ['fixed-point', 'attentional-iteration', 'intra-layer-recurrence', 'parameter-free-depth'],
    summary: { en: 'Moves the loop inside the layer: values are fixed from the layer input while queries and keys are recomputed from an evolving state until it approaches an equilibrium, Z* = f(Z*). Parameter count is unchanged and the module drops into existing architectures. Easy inputs settle in 2-3 iterations, and a median of 3-6 steps per layer costs about 1.6x GFLOPs and 1.3-1.4x wall-clock over a size-matched BERT-Base; that buys +10.1 GLUE and +15.1 SQuAD F1 over the reproduced encoder baseline, with further gains on vision, vision-language and matched-LoRA 7B decoders.', zh: '把循环搬进层内部：V 由该层输入算出后固定，Q、K 从不断演化的状态 Z_t 重新计算，直到趋近不动点 Z* = f(Z*)。参数量不变，只改注意力模块即可插入现有架构。简单输入 2-3 次即收敛；每层中位数 3-6 步，代价约为同规模 BERT-Base 的 1.6 倍 FLOPs、1.3-1.4 倍实际耗时，换来 GLUE 平均 +10.1、SQuAD +15.1 F1，并迁移到视觉、视觉语言任务与 7B 解码器的匹配 LoRA 微调。' }, paper: 'https://arxiv.org/abs/2611.40535'
  },
  {
    id: '2611.40542', date: '2026-11-30', title: 'Thinking Deeper, Not Longer: Adaptive Looped Latent Reasoning for Video', authors: 'Joungbin An et al.', venue: 'arXiv 2026', category: "Adaptive Compute", tags: ['video-latent-reasoning', 'adaptive-depth', 'rl-stopping', 'cached-frames'],
    summary: { en: 'Video models usually think longer — more rationale tokens, more appended latent tokens. VLoop thinks deeper: the video is encoded once, then the hidden states of the question and a few latent slots are looped through the core layers, revisiting the cached frames each time, so one extra loop adds only 1.2% to inference FLOPs. ALDER rewards correct answers at every depth, which teaches the model when to stop. Across six video benchmarks: up to +7.2 points on temporal reasoning, +3.9 on average — more than four times the gain of text-CoT or latent expansion with the same backbone — and 5x faster than text-CoT.', zh: '视频模型通常是"想得更久"：生成更多文字推理或追加更多潜变量 token。VLoop 改成"想得更深"——视频只编码一次，之后反复把问题与少量 latent slot 的隐状态送进核心层，每轮重新读取已缓存的帧，因此多一轮只增加 1.2% 推理 FLOPs。ALDER 在每个推理深度上都给正确奖励，从而学会何时停下。六个视频基准上时序推理最高 +7.2 点、平均 +3.9 点，是同骨干下文字 CoT 与潜空间扩展增益的四倍以上，同时比文字 CoT 快 5 倍。' }, paper: 'https://arxiv.org/abs/2611.40542'
  },
  {
    id: '2611.40948', date: '2026-11-30', title: 'What Survives a Loop? A Shared Decision Model for Encoders and Decoders', authors: 'Yixin Peng et al.', venue: 'arXiv 2026', category: "Architectures & Scaling", tags: ['attention-residuals', 'depth-readout', 'encoder-vs-decoder', 'pass-history'],
    summary: { en: 'With additive residuals every pass sees a single accumulated state, so a looped model cannot reweight the individual sublayer updates that built it. Looped Attention Residuals lets each sublayer weight the earlier outputs of the current pass and read a separate tokenwise sum from each completed pass. Eight variants are pretrained on the same 3B FineWeb-Edu tokens, varying backbone, number of passes and residual type, and scored with one CommonsenseQA decision rule: with four passes and direct fine-tuning, replacing additive residuals with depth reads lifts held-out accuracy by 10.23 points for the encoder, while the decoder gains far less.', zh: '加性残差让每一次 pass 只看到一个累积状态，模型无法回头重估构成它的那些子层更新。Looped Attention Residuals 让子层对本次 pass 的早先输出单独加权，并从每个已完成的 pass 读一份逐 token 的独立求和。八种变体在同样的 3B FineWeb-Edu token 上预训练，改变骨干、pass 数与残差类型，统一用一套 CommonsenseQA 判定规则评测：四次 pass 加直接微调时，深度读取让编码器比加性残差高 10.23 个点，而解码器的增益小得多。' }, paper: 'https://arxiv.org/abs/2611.40948'
  },
  {
    id: '2611.41178', date: '2026-11-30', title: 'IGGLoop: Instance-Grounded Gaussian Looped Transformer for Feed-Forward 4D Driving Scene Reconstruction', authors: 'Guanfeng Tang et al.', venue: 'arXiv 2026', category: "Looped Vision, Diffusion & Multimodal", tags: ['4d-reconstruction', 'instance-grounding', 'gaussian-splatting', 'driving-scenes'],
    summary: { en: 'Instance-level 4D reconstruction of driving scenes usually needs auxiliary models or 3D annotations. IGGLoop notices that persistent instance associations let complementary visual cues be pooled across frames, and builds one feed-forward model that unifies instance segmentation, tracking, Gaussian reconstruction and motion estimation: instance queries keep identities across frames, Gaussian and motion queries aggregate each instance\'s observations, and a shared-weight Looped Transformer iteratively refines multi-frame geometric features for pose and depth. On Waymo, nuScenes and Argoverse 2 it reports a 2.57% PSNR gain over the strongest baseline while keeping instances independently editable.', zh: '驾驶场景的实例级 4D 重建通常依赖辅助模型或三维标注。IGGLoop 注意到"持续的实例关联"可以把跨帧的互补视觉线索汇聚起来，于是一个前馈模型统一了实例分割、跟踪、高斯重建与运动估计：实例 query 跨帧保持身份，高斯与运动 query 聚合每个实例的观测，共享权重的循环 Transformer 迭代细化多帧几何特征以估计位姿与深度。在 Waymo、nuScenes、Argoverse 2 上比最强基线高 2.57% PSNR，且实例可单独编辑。' }, paper: 'https://arxiv.org/abs/2611.41178'
  },
  {
    id: '2611.41582', date: '2026-11-30', title: 'Mixture of Looped Modalities', authors: 'Pedro M. P. Curvo et al.', venue: 'arXiv 2026', category: "Architectures & Scaling", tags: ['modality-specific-depth', 'mixture-of-transformers', 'any-loop-inference', 'text-image'],
    summary: { en: 'Every modality gets its own loop count. MoLo reuses each modality\'s core weights on an independent depth grid, and joint attention lets whichever modality is advancing read the others\' latest state. Training samples the grids independently and supervises every pass of the generated modality, so one 188M-parameter checkpoint runs any number of loops per modality without retraining. Text-to-image and image-to-text show the same asymmetry: the generated modality keeps improving with more loops, while the conditioning modality needs at most one.', zh: '让每个模态拥有自己的循环次数：MoLo 把各模态的核心权重放在独立的深度网格上，联合注意力让正在推进的模态读取其他模态的最新状态。训练时独立采样各网格，并对生成模态的每次 pass 都做监督，因此一个 1.88 亿参数的检查点就能在推理时给每个模态任意循环次数、无需重训。文到图与图到文呈现同一不对称性：生成模态循环越多越好，条件模态最多一次就够。' }, paper: 'https://arxiv.org/abs/2611.41582'
  },
  {
    id: '2611.41903', date: '2026-11-30', title: 'LoopCA: Joint Embodied 4D World Modeling with Looped Computation and Aligned Camera-Action Control', authors: 'Shu Han et al.', venue: 'arXiv 2026', category: "Looped Vision, Diffusion & Multimodal", tags: ['4d-world-model', 'dual-stream-diffusion', 'multi-exit', 'camera-action-control'],
    summary: { en: 'Joint embodied 4D world models must predict appearance and geometry together, which makes parameters and latency grow with depth and leaves camera-action control heterogeneous. LoopCA is a looped dual-stream diffusion Transformer: the RGB and pointmap streams share one backbone with stop-gradient laterals passing RGB context to geometry, a looped core with logical-depth-specific conditioning and multi-exit supervision cuts backbone parameters and allows shallower inference, and camera parameters plus robot motion are rendered onto a shared pixel grid so one control signal drives both streams.', zh: '联合具身 4D 世界模型要同时预测外观与几何，参数和延迟随深度增长，而相机与动作又是两种异质模态。LoopCA 用循环双流扩散 Transformer：RGB 与点图两条流共享骨干，用 stop-gradient 侧路把 RGB 上下文传给几何；循环核心带逻辑深度条件与多出口监督，既减少骨干参数又允许更浅的推理；相机参数与机器人运动被渲染到同一像素网格，用一个控制信号同时驱动两流。' }, paper: 'https://arxiv.org/abs/2611.41903'
  },
  {
    id: '2612.00989', date: '2026-12-01', title: 'Speculative Loop: An Empirical Analysis of Draft Depth for Loop Transformers', authors: 'Peihao Yang et al.', venue: 'arXiv 2026', category: "Systems & Applications", tags: ['draft-depth', 'self-speculation', 'throughput-analysis', 'vllm'],
    summary: { en: 'A measurement paper rather than a new decoder: it asks how draft depth interacts with draft window and workload in native self-speculation, where fewer loop iterations propose and full-depth verification preserves the target distribution. More draft iterations keep longer prefixes but cost throughput, and on HumanEval and MT-Bench a trained EAGLE-1 drafter is faster than native drafting at depth 8, even though native drafting keeps longer prefixes for free. Across three checkpoints and four benchmarks, mean vLLM speedups are 1.85x on Huginn, 1.93x on Parcae and 1.83x on Ouro at target depths from 4 to 32, plus a sufficient condition for reusing draft states.', zh: '这是一篇测量文章，不是新解码器：它研究原生自投机里草稿深度如何与草稿窗口、负载相互作用，用更少的循环轮次起草，用全深度验证保持目标分布不变。草稿轮次越多，保留的前缀越长，吞吐反而下降；在 HumanEval 与 MT-Bench 上，训练过的 EAGLE-1 草稿器在深度 8 时比原生起草更快，尽管原生起草不花训练就保留更长前缀。三个检查点、四个基准、目标深度 4 到 32，vLLM 平均加速为 Huginn 1.85 倍、Parcae 1.93 倍、Ouro 1.83 倍；另给出复用草稿状态的充分条件。' }, paper: 'https://arxiv.org/abs/2612.00989'
  },
  {
    id: '2612.01625', date: '2026-12-01', title: 'SeDo: Learning to Reason Implicitly Improves Explicit Reasoning on Harder Problems', authors: 'Yupei Du et al.', venue: 'arXiv 2026', category: "Broader Latent Reasoning", tags: ['step-dropout', 'implicit-reasoning', 'cot-extrapolation', 'retrieval'],
    summary: { en: 'CoT-trained models struggle when a harder problem needs familiar steps stretched over a longer horizon. Two things break: retrieving an earlier result from farther away, and inferring a step the CoT silently skipped. Step dropout trains on complete CoTs and on CoTs with random steps removed, so complete traces teach the individual steps while incomplete ones push several steps into one forward pass. Across five models and four tasks it makes implicit multi-step reasoning easier to learn and improves generalization to harder problems, and the analysis shows both mechanisms at work rather than just a shorter sequence.', zh: '用 CoT 训练过的模型，遇到需要把熟悉步骤拉长到更远视界的难题就会掉链子。坏在两处：从更远处取回先前结果，以及补上 CoT 里被悄悄跳过的一步。Step dropout 同时用完整 CoT 与随机删步的 CoT 训练，完整的教单步，残缺的迫使模型在一次前向里完成好几步。五个模型、四个任务上，它让隐式多步推理更容易学，也更能在更难的题上泛化；分析显示两个机制都在起作用，而不只是序列变短。' }, paper: 'https://arxiv.org/abs/2612.01625'
  },
  {
    id: '2612.02425', date: '2026-12-01', title: 'Characterizing Latent Reasoning Dynamics in LLMs', authors: 'Prateek Humane et al.', venue: 'arXiv 2026', category: "Latent Reasoning", tags: ['kv-state-dynamics', 'vae-probe', 'error-basin-descent', 'token-budget'],
    summary: { en: 'Asks what an ordinary token-by-token model is doing internally, by treating reasoning as state transitions over KV-cache prefixes and compressing that space with a KV-cache VAE. The trajectories look like descent over error basins: some tokens exploit the local error gradient quickly, others escape local minima and explore. They are also stable, recovering the descent path after off-policy perturbations. That reading gives a usable knob, a token-budget trade-off between trajectory depth and breadth, and diverse latent seeds steer trajectories toward different basins the way initialization does in gradient descent.', zh: '它想弄清一个普通逐 token 模型内部在做什么：把推理看成 KV 缓存前缀上的状态转移，再用 KV 缓存 VAE 压缩这个高维空间。轨迹看起来像在误差盆地里下降，有些 token 快速利用局部误差梯度，另一些跳出局部极小去探索；轨迹也相当稳定，被离策略扰动后能很快回到原来的下降路径。这个读法给出一个可用的旋钮，在轨迹深度与广度之间分配 token 预算，而多样的潜随机种子会像梯度下降里的初始化一样，把轨迹引向不同盆地。' }, paper: 'https://arxiv.org/abs/2612.02425'
  },
  {
    id: '2612.02451', date: '2026-12-01', title: 'Let the Loop Decide: Training-Free Loop-Guided Caching for Looped Diffusion Transformers', authors: 'Shangye Song et al.', venue: 'arXiv 2026', category: "Looped Vision, Diffusion & Multimodal", tags: ['training-free-caching', 'looped-dit', 'adaptive-warmup', 'drift-correction'],
    summary: { en: 'Caching methods for diffusion transformers usually fix one warm-up length for all prompts. On looped DiTs that is wrong: images differ in how many full steps they need before caching is safe. This method watches the loop update instead of the output change, starts caching once the update settles, then reuses a drift-corrected velocity cache and adds back the displacement the skipped steps missed, with no extra forward passes. At 3.5x and 4.8x speedup it stays closer to the full model than existing caching methods and keeps over 99% of the original average score. Its name collides with the earlier LoopCache for speculative decoding, which is a different method.', zh: '扩散 Transformer 的缓存方法通常为所有提示固定同一个预热长度，但在循环 DiT 上这不成立：不同图像需要的完整步数不同。该方法改为监控循环更新量，而不是输出变化，更新量稳定后再开始缓存；随后复用经漂移校正的速度缓存，并把被跳过步遗漏的位移补回去，不需要额外前向。3.5 倍与 4.8 倍加速下，它比现有缓存方法更接近完整模型的输出，并保留 99% 以上的原始平均分。名字与更早那篇用于投机解码的 LoopCache 撞车，两者方法不同。' }, paper: 'https://arxiv.org/abs/2612.02451'
  },
  {
    id: '2612.02990', date: '2026-12-02', title: 'DLA: Decomposed Latent Attention for Looped Language Models', authors: 'Zhenhe Wu et al.', venue: 'arXiv 2026', category: "Architectures & Scaling", tags: ['kv-memory', 'loop-compression', 'sliding-window', 'low-rank-codes'],
    summary: { en: 'Storing every loop\'s KV states is what makes looped inference expensive. DLA keeps the full-dimensional mean across loops and compresses the rest of the variation into low-dimensional contrast codes that each loop decodes on demand; DLA-SW keeps exact states for recent tokens and completed codes for distant history, which lets block-parallel training reproduce the cache dependencies of tokenwise decoding. Trained with the task loss only, with no reconstruction objective, it cuts resident memory by 23.5% over LLA (DLA-SW 15.2% over HLA) on Ouro-1.4B-Thinking and Huginn-3.5B, and improves task scores by 2.29 points on average across twelve paired comparisons.', zh: '循环推理贵在每一轮都要存一份 KV。DLA 保留跨轮的全维均值，把其余变化压成低维对比码，每一轮按需解码；DLA-SW 对近期 token 保留精确状态、对远处历史保留已完成的码，使块并行训练能复现逐 token 解码的缓存依赖。只用任务损失训练、不加重建目标：在 Ouro-1.4B-Thinking 与 Huginn-3.5B 上，常驻内存比 LLA 少 23.5%（DLA-SW 比 HLA 少 15.2%），12 组配对比较的任务分数平均高 2.29 分。' }, paper: 'https://arxiv.org/abs/2612.02990'
  },
  {
    id: '2612.03067', date: '2026-12-02', title: 'Shallow Training, Deep Gains: Scaling Reward Fine-Tuning Across Depths in Looped Models', authors: 'Boshi Zhang et al.', venue: 'arXiv 2026', category: "Training & Analysis", tags: ['reward-finetuning', 'shallow-rollouts', 'depth-transfer', 'post-training'],
    summary: { en: 'Reward fine-tuning a looped model normally pays for every pass it will use at deployment. This paper shows the bill can be smaller: training only at shallow depths still improves deeper deployment, because the shared weights carry the improvement outward. Across Looped-DiT, Ouro, Dory, Huginn, SenseNova-Loop and LoopVL, under matched training-time budgets, shallow training wins almost all primary image and language comparisons and stays competitive across seeds and reward types; reusing the trained core at every deployment pass beats substituting any single position. The catch is stated plainly: shallow outputs have to carry an informative reward signal, or the depth gain does not appear.', zh: '给循环模型做奖励微调，通常要按部署时的 pass 数付算力。这篇文章说这笔账可以更小：只在浅层训练，深层部署仍然变好，因为共享权重会把改进带出去。在 Looped-DiT、Ouro、Dory、Huginn、SenseNova-Loop 与 LoopVL 上，等训练预算下浅层训练几乎赢下所有图像与语言的主对比，跨随机种子与奖励类型也保持竞争力；部署时复用训练过的核心，优于替换任何单一层。文章也把前提写清楚了：浅层输出必须携带有效的奖励信号，否则深度收益不会出现。' }, paper: 'https://arxiv.org/abs/2612.03067'
  },
  {
    id: '2612.03102', date: '2026-12-02', title: 'BiLoopFormer: Reusing a Shared Transformer Stack Forward and Backward for Vision', authors: 'Zhuoran Zheng', venue: 'arXiv 2026', category: "Looped Vision, Diffusion & Multimodal", tags: ['bidirectional', 'masking', 'parameter-efficiency', 'vision-backbone'],
    summary: { en: 'Making a looped vision transformer bidirectional is harder than it looks: reversing token order between passes is nearly a no-op, because self-attention is permutation-equivariant and both passes then compute the same function. What breaks the symmetry is masking, so the shared stack runs forward under a prefix mask and backward, in reverse block order, under a suffix mask; each token gets a prefix summary and a suffix summary, pooled like a bi-LSTM read-out. At matched FLOPs it needs 3.6x fewer parameters than a ViT. The authors are explicit about what this buys: parameter efficiency rather than accuracy, plus an explanation of why the obvious version of bidirectionality fails.', zh: '把循环视觉 Transformer 做成双向比看起来难：在两次 pass 之间反转 token 顺序几乎等于什么都没做，因为自注意力对置换等变，两次 pass 算的是同一个函数。真正打破对称性的是掩码：共享堆栈在前缀掩码下正向跑一遍，再在后缀掩码下按相反的 block 顺序反向跑一遍，每个 token 同时拿到前缀摘要与后缀摘要，像 bi-LSTM 那样池化读出。等 FLOPs 下参数量比 ViT 少 3.6 倍。作者对收益说得很直白：买到的是参数效率而不是精度，另外解释了为什么最直觉的双向做法会失效。' }, paper: 'https://arxiv.org/abs/2612.03102'
  },
  {
    id: '2612.03196', date: '2026-12-02', title: 'LoopT$^3$: Looped Test-Time Training as a Neural Optimizer for Feed-forward 3DGS Reconstruction', authors: 'Xujie Song et al.', venue: 'arXiv 2026', category: "Looped Vision, Diffusion & Multimodal", tags: ['test-time-training', '3dgs', 'neural-optimizer', 'imagined-views'],
    summary: { en: 'Feed-forward 3D Gaussian Splatting reconstructs a scene in seconds but never looks back at its own rendering, so it trails optimization-based methods on long sequences. LoopT3 uses a looped test-time-training network as a neural optimizer: each loop feeds the residuals between renderings and input views back into the same network to correct the Gaussians, and imagined views from a video diffusion model are added as extra constraints and cross-checked against captured views. On DL3DV-140 and Tanks and Temples with 16 to 64 views it has the highest PSNR of the compared methods, up to 1.25 dB above the previous best linear-time method, and is the first linear-time feed-forward 3DGS to beat optimization-based PSNR at 64 views while running over 30x faster.', zh: '前馈 3D 高斯泼溅几秒内重建场景，却从不回头看自己的渲染结果，长序列上因此不如优化类方法。LoopT3 把循环的测试时训练网络当作神经优化器：每一轮把渲染与输入视图之间的残差送回同一个网络修正高斯，并把视频扩散模型想象出的视图作为额外约束，与实拍视图交叉校验。DL3DV-140 与 Tanks and Temples、16 到 64 个输入视图下 PSNR 为对比方法中最高，比此前最好的线性时间方法高最多 1.25 dB；也是首个在 64 视图下 PSNR 超过优化类方法、同时快 30 倍以上的线性时间前馈 3DGS。' }, paper: 'https://arxiv.org/abs/2612.03196'
  },
  {
    id: '2612.03418', date: '2026-12-02', title: 'LoopD: Diffusion Drafting for Looped Language Models', authors: 'Wanqi Yang et al.', venue: 'arXiv 2026', category: "Systems & Applications", tags: ['self-speculation', 'diffusion-drafting', 'token-tree-scheduler', 'decoding-latency'],
    summary: { en: 'LoopD turns a single shallow loop of the target model, adapted with low-rank parameters, into a diffusion drafter that proposes a block of future tokens in parallel. A token-tree scheduler drafts each block in the same forward step that advances earlier tokens at deeper depths and keeps early-exit predictions as fallback branches, so drafting adds no sequential step and a rejected draft does not stall the pipeline. On Ouro-1.4B under greedy decoding it reaches 5.76x speedup over autoregressive decoding with bitwise-identical outputs, beats LoopSpec and LoopAhead on all five benchmarks, and cuts sequential recurrence steps per token by up to 8.7x.', zh: 'LoopD 把目标模型的一次浅层循环、配上低秩参数，变成一个并行抛出整块未来 token 的扩散草稿器。token 树调度让草稿与更深处推进早先 token 共用同一个前向步，并把浅层早退预测留作备用支路，因此起草不额外增加串行步，草稿被拒也不会卡住流水线。在 Ouro-1.4B 贪心解码下，相对自回归最高 5.76 倍加速且输出逐位一致，五个基准上均优于 LoopSpec 与 LoopAhead，每个 token 的串行循环步数最多减少 8.7 倍。' }, paper: 'https://arxiv.org/abs/2612.03418'
  },
  {
    id: '2612.03907', date: '2026-12-02', title: 'Recurloop Transformer: Superposition Across Depth and Tokens', authors: 'Wenjun Feng et al.', venue: 'arXiv 2026', category: "Architectures & Scaling", tags: ['cross-token-feedback', 'superposition', 'two-stream-multiplexing', 'multi-pass-schedule'],
    summary: { en: 'Looped Transformers reuse a shared core along depth; cross-token feedback models pass a position\'s final state to the next token. Doing both at once sounds free, but the naive single-stream version loses to a plain looped baseline at matched compute, because one state has to carry both the current token\'s identity and the history behind it. Recurloop separates the two streams, rescales the gated feedback with RMS, and schedules periodic multi-pass updates. From 113M to 1.3B parameters it beats standard and looped baselines at matched tokens and FLOPs, up to 2.39x FLOP efficiency (2.0x without data repetition) and 1.64-1.85x faster H100 training; at 1.3B it also beats Qwen3.5-2B-Base on the ten-task mean and on all four maths and coding benchmarks. Full-prefix decoding with a parallel KV cache adds 7.6 points while keeping 87-93% of single-pass decode speed. Models, data and code are released.', zh: '循环 Transformer 在深度上复用共享核心，跨 token 反馈模型则把某个位置的最终状态传给下一个 token。两件事同时做听起来免费，可最朴素的单流做法在同算力下反而不如普通循环基线：一个状态既要装下当前 token 的身份，又要装下它背后的历史。Recurloop 把两条流分开，用 RMS 缩放门控反馈，并安排周期性的多遍更新。113M 到 1.3B 参数范围内，在等 token、等 FLOP 下同时优于标准与循环基线，FLOP 效率最高 2.39 倍（不复用数据时 2.0 倍），H100 训练快 1.64-1.85 倍；1.3B 上十任务均值与四项数学编程基准均超过 Qwen3.5-2B-Base。配合并行 KV 的全前缀解码再加 7.6 点，同时保留 87% 到 93% 的单遍解码速度。模型、数据与代码均已公开。' }, paper: 'https://arxiv.org/abs/2612.03907', code: 'https://github.com/zgcagi/Recurloop'
  },
  {
    id: '2612.04683', date: '2026-12-02', title: 'Loop Deeper or Branch Wider? Final-Loop Mixtures for Looped Language Models', authors: 'Jonathan Williams et al.', venue: 'arXiv 2026', category: "Architectures & Scaling", tags: ['final-loop-mixture', 'depth-vs-branching', 'perplexity-scaling', 'inference-cost'],
    summary: { en: 'Each extra loop helps less as the model grows: going from two to three loops cuts perplexity by 4.9% at 150M but only 1.1% at 500M. So the paper spends the same compute branching instead of looping, running the final loop twice in parallel from the hidden state and from a learned offset and gating the two predictions. Trained on the same 10B tokens, the mixture wins 5 of 6 in-distribution and all 6 out-of-distribution settings between 150M and 500M, beats a plain L+1-loop model grown from the same checkpoint, and costs 14-29% less time per generated token at batch size one with the same KV cache. The gains concentrate on rare, hard-to-predict words.', zh: '模型越大，多加一轮循环的收益越小：两轮到三轮，困惑度在 150M 上降 4.9%，到 500M 只剩 1.1%。于是文章把同样的算力拿去分叉：最后一轮从隐状态和它的一个可学习偏移并行跑两次，再用门控混合两个预测。同样 10B token 训练、150M 到 500M 参数，混合在 6 个分布内设置中赢 5 个、6 个分布外设置全赢，也胜过从同一检查点长出来的普通 L+1 轮模型；batch size 1、同一份 KV 缓存下，每生成一个 token 还少花 14% 到 29% 的时间。增益主要来自罕见、难预测的词。' }, paper: 'https://arxiv.org/abs/2612.04683'
  },
  {
    id: '2503.16419', date: '2025-03-20', title: 'Stop Overthinking: A Survey on Efficient Reasoning for Large Language Models', authors: 'Yang Sui et al.', venue: 'TMLR 2025', category: 'Surveys & Overviews', tags: ['survey', 'overthinking', 'efficient-reasoning', 'adaptive-stopping'],
    summary: { en: 'The survey for the overthinking problem this list keeps running into: longer CoT buys accuracy and then starts paying for redundant steps. Methods are sorted into model-based (distil or train a shorter reasoner), output-based (decide at inference how many steps to take) and prompt-based (control by difficulty or length), with a separate pass over training data, small models and benchmarking. Scope note: it is about reasoning length and when to stop, not about architectural depth, so it pairs with the Adaptive Compute track instead of replacing it.', zh: '专门梳理过度思考：更长的 CoT 先带来精度，随后开始为冗余步骤付算力。方法分三类，基于模型（蒸馏或训练更短的推理器）、基于输出（推理时决定走几步）、基于提示（按难度或长度控制），另外单独讨论训练数据、小模型与评测。范围要说清楚：它讲的是推理长度与何时停止，不是架构深度，所以与“自适应计算”一栏配合看，而不是替代它。' }, paper: 'https://arxiv.org/abs/2503.16419'
  },
  {
    id: '2505.16782', date: '2025-05-22', title: 'Reasoning Beyond Language: A Comprehensive Survey on Latent Chain-of-Thought Reasoning', authors: 'Xinghao Chen et al.', venue: 'EMNLP 2026 Findings', category: 'Surveys & Overviews', tags: ['survey', 'latent-cot', 'taxonomy', 'horizontal-vs-vertical'],
    summary: { en: 'A taxonomy of latent CoT along two axes: token-wise horizontal methods that keep the computation inside the last hidden state, and layer-wise vertical methods that reuse blocks through depth. Each axis lists representative work, compares what the designs trade away in interpretability, speed and training cost, and closes with the design principles and open problems the field has not settled. The quickest way to see how this list\'s Latent Reasoning and Architectures tracks connect.', zh: '把潜在 CoT 分成两条轴：token 维度上、把计算留在最后一个隐状态里的水平方法，以及沿深度复用模块的竖直方法。两条轴各自列出代表性工作，比较它们在可解释性、速度与训练成本上的取舍，最后总结尚未定型的设计原则与开放问题。想用一张图把本目录的潜在推理与架构两条线连起来，可以先看这篇。' }, paper: 'https://arxiv.org/abs/2505.16782'
  },
  {
    id: '2509.02350', date: '2025-09-02', title: 'Implicit Reasoning in Large Language Models: A Comprehensive Survey', authors: 'Jindong Li et al.', venue: 'arXiv 2025', category: 'Surveys & Overviews', tags: ['survey', 'implicit-reasoning', 'execution-paradigms', 'evaluation'],
    summary: { en: 'Organizes implicit reasoning by execution paradigm rather than by representation: latent optimization, signal-guided control, and layer-recurrent execution, the last being the looped-Transformer family. It also collects the structural, behavioural and representation evidence that implicit reasoning happens at all, plus the metrics and benchmarks used to measure it, which most method papers leave out. Overlaps with the latent-CoT survey above but cuts the field on a different axis, so the two work as complements.', zh: '按执行范式而不是表征形式来组织隐式推理：潜在优化、信号引导控制、层循环执行，最后一类就是循环 Transformer。它还整理了“隐式推理真的在发生”的结构、行为与表征证据，以及常用的指标与基准，这些多数方法论文不写。与上面那篇潜在 CoT 综述有重叠，但切分维度不同，两篇互补。' }, paper: 'https://arxiv.org/abs/2509.02350'
  },  {
    id: '2612.05083', date: '2026-12-03', title: 'Turing Equivalence and Characterizing P with Chain of Continuous Thought Softmax Transformers', authors: 'Peng Yin et al.', venue: 'arXiv 2026', category: "Foundations & Theory", tags: ['continuous-thought', 'expressiveness', 'turing-equivalence', 'feedback-steps'],
    summary: { en: 'Whether continuous thought can carry real computation has been an expressiveness question without an answer. This paper answers it for a fixed-width, fixed-depth causal softmax transformer that feeds its final hidden vector back as the next input: for every deterministic Turing machine there is a transformer that simulates it on every binary input, and with a polynomial feedback deadline the recognised class is exactly P, while with no deadline it is exactly RE. Two positional-encoding settings are covered, geometric common-mode and none at all, so the result is not an artefact of how positions are encoded. It also sets the ceiling for latent recursion: polynomially many feedback steps buy exactly the first level of the polynomial hierarchy, and nothing cheaper is free.', zh: '连续思考能不能承载真正的计算，一直是个表达力问题，却没有明确答案。这篇文章给出回答：对固定宽度、固定深度、参数固定的因果 softmax Transformer，把最后一层隐向量直接当作下一步输入，对任何确定性图灵机都能构造出一个 Transformer，在任意二进制输入上模拟它；反馈步数有多项式上界时，可识别的语言类恰好是 P，没有上界时恰好是 RE。结论覆盖两种位置编码设置（几何共模与完全不用位置编码），所以不是位置编码方式的产物。它同时给出了潜在递归的天花板：多项式步反馈买到的正好是多项式层级的第一层，更便宜的路子并不存在。' }, paper: 'https://arxiv.org/abs/2612.05083'
  },
  {
    id: '2612.06303', date: '2026-12-03', title: 'What Extra Euler Steps Reveal About Residual Networks: Feature Dynamics in Weight-Tied and Untied Stages', authors: 'Jaume Ivars Grimalt', venue: 'arXiv 2026', category: "Foundations & Theory", tags: ['weight-tying', 'residual-dynamics', 'euler-discretisation', 'depth-analysis'],
    summary: { en: 'Instead of arguing about whether a residual network is an ODE solver, this paper probes trained networks at inference without retraining: each block is applied R times with step 1/R, which refines resolution while keeping the integration horizon fixed. On ConvNeXt, Swin and ResNet, 128-fold refinement costs under one ImageNet point, whereas changing the horizon drops accuracy to about 1% and interpolating weights between consecutive blocks costs 8 to 23 points. A trained stage is therefore a sequence of per-block ODEs, not one smooth ODE in depth. Then the part that matters here: make the nine blocks of ConvNeXt-T\'s third stage share weights and the stage becomes a single smooth flow, 34% fewer parameters for 1.40 points, and frozen later layers already read its state at 72.2% after three of the nine blocks, against 32.5% for the standard model. Weight tying is cheap in this setting, and the paper names looped language models as the natural next test.', zh: '这篇文章不去争论残差网络是不是 ODE 求解器，而是在推理时直接探针、不重新训练：把每个 block 以 1/R 的步长跑 R 次，只提高分辨率、不改变积分区间。在 ConvNeXt、Swin、ResNet 上，128 倍细化代价不到一个 ImageNet 点，而改变积分区间会让精度掉到 1% 左右，在相邻 block 之间插值权重则要付出 8 到 23 个点。可见一个训练好的 stage 是一串逐 block 的 ODE，而不是沿深度光滑的单个 ODE。有意思的是后半段：让 ConvNeXt-T 第三个 stage 的九个 block 共享权重，这个 stage 就变成一条光滑的流，参数少 34%、只掉 1.40 个点，冻结的后续层在第九个 block 中的第三个之后就能以 72.2% 读出它的状态，而标准模型只有 32.5%。权重共享在这里很便宜，作者也把循环语言模型点名为下一步该测的对象。' }, paper: 'https://arxiv.org/abs/2612.06303'
  },
  {
    id: '2612.06316', date: '2026-12-03', title: 'LoopDrive: Compact End-to-End Autonomous Driving with Selectively Looped Transformers', authors: 'Haodi Weng et al.', venue: 'arXiv 2026', category: "Looped Vision, Diffusion & Multimodal", tags: ['autonomous-driving', 'selective-looping', 'negative-result', 'distillation'],
    summary: { en: 'A rare paper that says where looping does not help. Looping is introduced into the perception, trajectory-generation and trajectory-scoring modules of a strong end-to-end driving transformer: the first two get smaller and cheaper while keeping driving performance, the scorer gets slightly worse. The authors put the asymmetry down to what each module computes, since perception and trajectory generation iteratively refine a representation, while scoring weighs several different judgments that one shared block may not serve equally well. Two practical lessons follow: looping pays when a module refines one object and not when it separates several, and adapting a pretrained vision backbone directly to a looped architecture loses to distilling it into the loop first and then attaching lightweight LoRA while the distilled backbone stays frozen.', zh: '少见的一篇会指出循环在什么地方没用。文章把一个很强的端到端驾驶 Transformer 的感知、轨迹生成、轨迹打分三个模块逐个改成循环：前两个变小变省而驾驶性能保持，打分模块反而略差。作者把这种不对称归因于模块在算什么：感知与轨迹生成是在迭代细化一个表征，打分离散地在多个判断之间权衡，一个共享 block 未必能同时服务好几件事。由此得到两条经验：模块只在细化同一个对象时循环才划算，在区分多件事时不划算；另外，直接把预训练视觉骨干改成循环架构，不如先把 DINOv2 特征蒸馏进循环编码器，再接轻量 LoRA、冻结蒸馏后的骨干。' }, paper: 'https://arxiv.org/abs/2612.06316'
  },
  {
    id: '2612.06444', date: '2026-12-03', title: 'When Continuous Latent Reasoning Fails: A Controlled Study of Representation Collapse', authors: 'Khashayar Alavi et al.', venue: 'arXiv 2026', category: "Latent Reasoning", tags: ['latent-reasoning', 'collapse-modes', 'supervision-signal', 'negative-result'],
    summary: { en: 'The most useful negative result on latent reasoning in a while. Continuous-reasoning methods are sorted by strategy (compression, superposition, recurrence), four collapse modes are named, and the paper predicts which strategy should show which mode before testing the predictions by fine-tuning GPT-2 on synthetic arithmetic with four and six steps. Compression with a loss on every latent keeps 99% on four steps and runs up to 3.2x faster than chain-of-thought. Without that per-latent signal, compression and recurrence through a learned projection collapse: the model ignores its latents and does no better than pause tokens, which carry no input-specific content. Recurrence on raw hidden states learns slowly, reaching 61% on four steps and 35% on six with four times the training. It also shows that superposition makes latents look alike only because averaging keeps the direction every embedding shares, and that simple unlabelled batch statistics detect collapse, which matters because a collapsed latent cannot be read as text.', zh: '这是这段时间关于潜在推理最有用的一篇负面结果。文章把连续推理方法按策略分成压缩、叠加、递归三类，命名了四种崩塌模式，先预测每类策略该出现哪种崩塌，再用 GPT-2 在四步与六步合成算术上微调来验证。每个潜向量都有独立损失的压缩方法，四步任务保持 99%，且比思维链快 3.2 倍。缺了这份逐潜向量的信号，压缩与经学习投影的递归都会崩塌：模型干脆忽略潜向量，效果与 pause token 持平，而后者并不携带任何输入相关信息。直接在原始隐状态上递归学得慢，训练量加到四倍也只有四步 61%、六步 35%。文章还澄清了一点：叠加下潜向量看起来更相似，只是因为取平均保留了所有 embedding 共有的方向，并不是崩塌；而仅靠一批潜向量的简单统计量、不需要标签，就能把崩塌检测出来——这点很关键，因为崩塌后的潜向量没法当文本读。' }, paper: 'https://arxiv.org/abs/2612.06444'
  },
  {
    id: '2612.06822', date: '2026-12-04', title: 'LoopMOF: Looped Diffusion for All-Atom Generation of Metal-Organic Frameworks', authors: 'Fengxu Yang et al.', venue: 'arXiv 2026', category: "Looped Vision, Diffusion & Multimodal", tags: ['looped-diffusion', 'materials-generation', 'bond-graph', 'database'],
    summary: { en: 'Generating a metal-organic framework atom by atom demands that many coupled bonding decisions agree, and errors compound across unit cells of hundreds of atoms. A small causal transformer writes the composition and cell, then a looped diffusion model places the atoms: inside each sampling step a weight-tied network loops four times over the atoms and the explicit bond graph, and every loop revises the bonds proposed by the previous one before the sampler commits them. The released database holds 300,000 unconditional structures of up to 500 atoms; after relaxation 73.4% pass all 15 MOFChecker tests, 50.3% also keep their bond graph, 37.0% are chemically plausible, and strict validity is still 47.4% above 150 atoms. Three held-out QMOF structures with experimentally synthesised counterparts in the Cambridge Structural Database are rediscovered, which is the part that separates materials generation from decoration.', zh: '逐个原子地生成金属有机框架，要求许多相互耦合的成键决定同时成立，而误差会在几百个原子的晶胞里累积。文章用一个小型因果 Transformer 写出组分与晶胞，再由循环扩散模型放置原子：每个采样步内，一个权重共享的网络在原子与显式键图上循环四次，每一轮先修正上一轮提出的键，采样器最后才落定。公开的数据库含 30 万个无条件生成的结构，最大 500 个原子；弛豫后 73.4% 通过全部 15 项 MOFChecker 检查，50.3% 同时保住了键图，37.0% 化学上合理，超过 150 原子时严格有效率仍有 47.4%。更有说服力的是，它重新发现了三个被留出的 QMOF 结构，这些结构在剑桥结构数据库里有实验合成的对应物——这一步才把材料生成与随意装饰区分开。' }, paper: 'https://arxiv.org/abs/2612.06822'
  },
  {
    id: '2612.07005', date: '2026-12-04', title: 'CED-Loop: Depth Looping for Memory-Bound Decoder Inference', authors: 'Xinyu Nan et al.', venue: 'arXiv 2026', category: "Systems & Applications", tags: ['encoder-decoder', 'kv-cache', 'serving-memory', 'looped-decoder'],
    summary: { en: 'Prefill-decode disaggregation leaves a bandwidth-bound prefill tail where full weights are read for very few tokens, and the causal encoder-decoder architecture makes that tail relatively worse because it halves prefill work. CED-Loop attacks the memory movement instead of the schedule: independent decoder layers are consolidated into fewer physical blocks executed in place r times, so distinct decoder parameters drop roughly r-fold while logical depth and per-token FLOPs stay unchanged, and one global KV projection computed at the encoder-decoder boundary collapses the cache into a single global cache plus bounded local windows, which makes KV memory invariant to r. Per-step normalisation, residual scalers and a shared loop embedding keep the iterations from collapsing into uniform repetition. Training behaviour and evaluation match the dense baseline.', zh: '预填充与解码分离之后，预填充还剩一段受带宽限制的尾巴：为了很少几个 token 要把整份权重读一遍；而因果编码器-解码器结构把预填充量砍半，反而让这段尾巴占比更高。CED-Loop 不动调度，直接压内存搬运：把彼此独立的解码层合并成更少的物理 block，原地执行 r 次，于是不同的解码参数减少约 r 倍，而逻辑深度与每 token 的 FLOPs 不变；在编码器-解码器边界算一次全局 KV 投影，把缓存收成一份全局缓存加有界的局部窗口，使 KV 内存与 r 无关。每步的归一化、残差缩放与共享循环嵌入，避免多次迭代塌成均匀重复。训练表现与评测结果和稠密基线持平。' }, paper: 'https://arxiv.org/abs/2612.07005'
  },
  {
    id: '2612.07173', date: '2026-12-04', title: 'Fused Multi-Latent Reasoning: Unified Multimodal Reasoning in Latent Space', authors: 'Tianrun Xu et al.', venue: 'arXiv 2026', category: "Looped Vision, Diffusion & Multimodal", tags: ['multimodal-latent-reasoning', 'step-distillation', 'latent-budget', 'grpo'],
    summary: { en: 'Latent reasoning on vision-language tasks usually fails because the latent units are supervised by something only weakly coupled to the steps they replace, so the task-relevant visual evidence leaks out during compression. FMLR distils fused textual-visual step representations into the latent units instead, which makes each unit stand for one multimodal reasoning step rather than one compressed sentence. MSL-GRPO then decides when to stop using three terms at once: answer correctness, a threshold-based early-sufficiency signal, and a per-unit latent cost. On vision-language reasoning benchmarks it is more accurate than explicit chain-of-thought while emitting far fewer output tokens. Code, standalone weights and the full training corpora are released, which makes the recipe checkable rather than decorative.', zh: '视觉-语言任务上的潜在推理经常失败，原因是潜单元的监督信号与它要替代的推理步只有很弱的对应，压缩过程中任务相关的视觉证据就漏掉了。FMLR 改为把图文融合的步骤表征蒸馏进潜单元，让每个单元对应一个多模态推理步，而不是一句被压扁的话。MSL-GRPO 再用三项一起决定何时停：答案正确性、基于阈值的“够用”信号、以及每个潜单元的代价。在视觉语言推理基准上，它比显式思维链更准，同时输出 token 少得多。代码、独立权重与完整训练语料都公开了，这一点让它可复核，而不只是好看。' }, paper: 'https://arxiv.org/abs/2612.07173'
  },
  {
    id: '2612.07682', date: '2026-12-04', title: 'Loop2Vec: Depth-Recurrent LLMs as Reasoning Retrievers', authors: 'Jakob Sturm et al.', venue: 'arXiv 2026', category: "Systems & Applications", tags: ['retrieval', 'depth-recurrence', 'embeddings', 'loop-as-compute'],
    summary: { en: 'Reasoning-intensive retrieval is usually bought with thinking tokens, which lay the reasoning out along the sequence. This asks whether loop passes can carry that computation instead: four looped LLMs are converted into embedders by contrastive training, optionally with reasoning traces distilled into the loop passes. All four land in the range of conventional LLM-based retrievers, and on the three that were pretrained to recur the loop survives conversion and accounts for a large share of the score; trace distillation adds a gain on two of them. Within one model, loop passes and thinking tokens score the same and combining them adds nothing, but loop passes do not benefit from reasoning-expanded queries the way thinking tokens do. On BRIGHT, Ouro-1.4B converted this way matches LaSER at 4B and 8B parameters with 3.70-5.34x less GPU memory, at 8-33% lower throughput.', zh: '需要推理的检索通常靠思维 token 买推理能力，推理摊在序列上。这篇文章换了个问法：能不能让循环 pass 承担这部分计算。四个循环 LLM 被对比学习改造成 embedder，可选地把推理轨迹蒸馏进循环 pass。四个都进入常规 LLM 检索器的区间；在三个预训练时就带递归的模型上，循环挺过了改造，并贡献了相当大一部分分数；轨迹蒸馏在其中两个上还有增益。同一个模型内，循环 pass 与思维 token 效果相当，叠加两者没有额外收益；但循环 pass 不像思维 token 那样能从“推理扩写过的查询”里获益。在 BRIGHT 上，这样改造的 Ouro-1.4B 与 4B、8B 参数的 LaSER 持平，GPU 内存少 3.70 到 5.34 倍，吞吐低 8% 到 33%。' }, paper: 'https://arxiv.org/abs/2612.07682'
  },
  {
    id: '2612.08401', date: '2026-12-04', title: 'Unleashing the Intuition Potential of Looped Reasoning Models with Memory-Based Steering', authors: 'Yourong Zang et al.', venue: 'arXiv 2026', category: "Latent Reasoning", tags: ['training-free-steering', 'dynamical-systems', 'logit-margin', 'sudoku'],
    summary: { en: 'A failing attempt in a looped reasoner often stops refining: the answer keeps the same wrong tokens while the latent state either wanders with local stretching or contracts onto a wrong state. Borrowing escape theory from open dynamical systems, the push steers each attempt away from its own recent answers, training-free and label-free, and repairs many failures. The obvious worry is that steering in ten-thousand dimensions should scramble the answer; it does not, because the model knows where it is wrong before it knows how to be right: even at checkpoints that solve almost no puzzles, the logit margin is larger on right tokens than on wrong ones, a separation the paper calls intuition potential, which lets the push flip wrong tokens first. Across 45 checkpoints of three looped architectures on Sudoku-Extreme and Maze-Unique, a single pushed attempt beats a random-direction push on 42 and beats RoFB on 33 of the 36 checkpoints where RoFB applies, with gains up to 41 points early in training.', zh: '在循环推理模型里，失败的那次尝试往往就停在那儿不再细化：答案反复吐出同样错的 token，隐状态要么到处游走、局部拉伸，要么收缩到一个错误状态上。文章借开放动力系统的逃逸理论做了个 push：让每次尝试远离自己最近的答案，不训练、不需要标签，就能修好相当一部分失败。直觉上会担心，在上万维的空间里往外推会把答案推乱；实际并不会，因为模型先知道哪里错、才知道怎么对：哪怕检查点几乎解不出题，正确 token 的 logit margin 也已经高于错误 token，文章把这个间隔叫直觉势，push 正是凭它先翻掉错 token。在三个循环架构、Sudoku-Extreme 与 Maze-Unique 的 45 个检查点上，单次 push 在 42 个上优于随机方向 push，在 RoFB 适用的 36 个里赢 33 个，训练早期最多能涨 41 个点。' }, paper: 'https://arxiv.org/abs/2612.08401'
  },
  {
    id: '2612.08874', date: '2026-12-05', title: 'LoopTransX: Lossless Acceleration of Looped Transformer Decoding on Mobile NPUs', authors: 'Taehwan Park et al.', venue: 'arXiv 2026', category: "Systems & Applications", tags: ['mobile-npu', 'self-speculative', 'loop-depth-scheduling', 'lossless'],
    summary: { en: 'On a phone NPU the sequential rounds of a looped model, not the weights, are the bottleneck, and the existing self-speculative tricks lose their parallelism: draft tokens depend on each other, and executing different loop depths in one NPU call multiplies KV reads. LoopTransX reuses earlier tokens and intermediate-loop predictions to draft several tokens without successive model calls, and defers the remaining loops of confident tokens so they are computed later at the same depth, which keeps the memory access pattern regular. Across three models, four benchmarks and two commercial phones it gives 3.30-5.72x over vanilla autoregressive decoding and 2.22-3.88x over the strongest self-speculative baselines, with token-identical output.', zh: '在手机 NPU 上，循环模型的瓶颈不是权重，而是串行的轮次；已有的自投机方法又拿不到并行度：草稿 token 之间相互依赖，而在一次 NPU 调用里跑不同循环深度会让 KV 读取成倍增加。LoopTransX 复用已生成的 token 与中间轮预测，一次抛出多个 token 而不需要连续多次模型调用；对已经比较确定的 token，把剩余轮次推迟到之后、在同一深度上一起算，使访存模式保持规整。三个模型、四个基准、两款商用手机上，相对普通自回归解码快 3.30 到 5.72 倍，相对最强的自投机基线快 2.22 到 3.88 倍，输出 token 完全一致。' }, paper: 'https://arxiv.org/abs/2612.08874'
  },
  {
    id: '2612.09015', date: '2026-12-05', title: 'JELLO: Learning to Loop Diffusion Transformers for Reward Alignment', authors: 'Leo Zhu et al.', venue: 'arXiv 2026', category: "Looped Vision, Diffusion & Multimodal", tags: ['looped-dit', 'loop-schedule-search', 'reward-alignment', 'test-time-compute'],
    summary: { en: 'Looping a pretrained DiT is a joint problem: which blocks to repeat, when, and how often, while the weights were never trained to loop. JELLO couples evolutionary search over loop schedules with lightweight adapter training, and offspring inherit their parents\' adapted weights, so the search does not restart from scratch at every candidate. Used to align five latent- and pixel-space backbones with preference proxies, it raises preference scores and prompt following; on Scale-RAE DiT-9.8B it scores 83.85 against 82.55 for Loop Guidance on DPG-Bench with 75% less inference compute, and it beats every test-time-scaling sampler on DPG-Bench on four of five backbones with up to 5x less compute. The learned schedules compose with reward fine-tuning and transfer zero-shot to video generation, which is what turns looping into a learnable axis of computation rather than a fixed architectural choice.', zh: '给预训练的 DiT 加循环是个联合问题：重复哪些 block、什么时候重复、重复几次，而这些权重从没被训练成可循环。JELLO 把循环调度的进化搜索与轻量适配器训练耦合起来，子代继承父代已适配的权重，搜索因此不用在每个候选上从头开始。用它把五个潜空间与像素空间骨干对齐到人类偏好代理：偏好分与提示词跟随都有提升；Scale-RAE DiT-9.8B 上 DPG-Bench 拿到 83.85，Loop Guidance 是 82.55，推理算力还少 75%；五个骨干里有四个在 DPG-Bench 上胜过所有测试时扩展采样器，算力最多省 5 倍。学到的调度还能与奖励微调叠加，并零样本迁移到视频生成——这才把循环变成一条可学习的计算轴，而不是写死的架构选择。' }, paper: 'https://arxiv.org/abs/2612.09015'
  },
  {
    id: '2612.09152', date: '2026-12-05', title: 'LoopHR: Efficient High-Resolution Image Generation via Detail-Aware Loop Allocation', authors: 'Chao Liu et al.', venue: 'arXiv 2026', category: "Looped Vision, Diffusion & Multimodal", tags: ['high-resolution-generation', 'looped-dit', 'detail-aware-loops', 'training-free'],
    summary: { en: 'Both usual routes to 4K generation waste work: run a big backbone on the whole canvas and pay quadratic attention at the target size, or fuse native-resolution windows and lose layout coherence, because each window sees only its own crop and a clear sky gets the same depth as dense texture. The observation is that higher resolution mostly adds detail to a fixed layout, and a low-resolution pass already shows where that detail belongs, which suits a looped transformer, whose shared blocks can run a different number of times per window. LoopHR keeps every call at native resolution, holds the windows to a shared composition through a time-aligned reference trajectory with decaying low-pass guidance, and gives full loop depth only to windows whose loops have not converged. On Aesthetic-4K it reaches a lower Patch-FID than training-free methods built on ten-times-larger FLUX and SDXL backbones, while running faster with less memory.', zh: '把生成做到 4K 的两条常规路都浪费算力：要么整张画布跑一个大骨干、在目标分辨率上付平方级注意力；要么在原生分辨率窗口上分别生成再融合，结果布局失配，因为每个窗口只看见自己那块裁剪，而且一片晴空和密集纹理拿到的深度完全一样。文章的出发点是：更高分辨率主要是给固定布局添细节，而低分辨率那一遍已经显示出细节该出现在哪里；这正好适合循环 Transformer，共享 block 可以在不同窗口上跑不同次数。LoopHR 让每次调用都停在原生分辨率，用一条时间对齐的参考轨迹加上衰减的低通引导把各窗口约束到同一构图上，只给那些循环尚未收敛的窗口完整深度。在 Aesthetic-4K 上，它的 Patch-FID 比基于大十倍 FLUX、SDXL 骨干的免训练方法更低，同时更快、更省内存。' }, paper: 'https://arxiv.org/abs/2612.09152'
  },
  {
    id: '2612.09641', date: '2026-12-06', title: 'Now, Not Next: Current-Correctness Supervision for Adaptive Computation', authors: 'Yan Mu et al.', venue: 'arXiv 2026', category: "Adaptive Compute", tags: ['adaptive-stopping', 'supervision-target', 'confidence-estimation', 'latency'],
    summary: { en: 'Adaptive stopping usually assumes the model must predict whether more compute would help. This paper tests the opposite: supervise on whether the current answer is already correct. Across two axes, network depth for direct answering and generation length for chain-of-thought, current-correctness supervision gives the better accuracy-latency trade-off, cutting latency by 38.45% for a 0.88-point loss against fixed 24-layer inference, and adding 3.04 points while cutting latency by 26.73% against fixed 64-token generation. At matched latency it generally beats future-gain supervision, whose signal is too uncertain to steer the decision. The practical reading is that a stopping head does not need to know what the next pass would buy, only whether the current pass has already converged on an answer.', zh: '自适应停止通常假定模型得先预测“再多算一点有没有用”。这篇文章测的是反面：直接监督“当前答案是不是已经对了”。在两个维度上分别验证——直接作答时的网络深度、思维链时的生成长度——当前正确性监督都给出更好的精度-延迟权衡：相对固定 24 层推理，延迟降 38.45%、精度只掉 0.88 个百分点；相对固定 64 token 生成，精度涨 3.04 个点、延迟还降 26.73%。在延迟相当的情况下，它普遍优于“未来收益”监督，后者的信号不确定性太大，不足以支撑停止决策。实用的结论是：停止头不需要知道下一轮能换来什么，只需要知道这一轮是否已经收敛到答案。' }, paper: 'https://arxiv.org/abs/2612.09641'
  },
  {
    id: '2612.09976', date: '2026-12-06', title: 'Depth as a Unified Knob: Hidden-State Rotation Co-Governs Reasoning and Safety in Loop LMs', authors: 'Rui Wang', venue: 'arXiv 2026', category: "Safety & Monitoring", tags: ['depth-knob', 'refusal', 'hidden-state-geometry', 'causal-intervention'],
    summary: { en: 'Loop LMs expose depth as a knob, and moving it changes reasoning accuracy and refusal rate together, which is usually read as a safety-reasoning trade-off. This paper finds one mechanism behind both: harmful-versus-safe information is linearly decodable at the shallowest depth (AUC 0.781) and stays put, while the full 2048-dimensional hidden state rotates around that fixed direction as loops are added, and more rotation pushes the output distribution earlier and harder toward refusal-opening tokens. Causality is argued two ways: the hidden state actually used during generation carries a 71% higher refusal gradient in responses that refuse, and an orthogonal Procrustes fake-rotation intervention raises refusal by changing rotation geometry alone. Depth also improves MATH-500 accuracy and reduces truncation, so the knob is joint compute-benefit rather than a trade-off, and changing the credit-assignment scheme at a 50-step budget leaves the depth profiles unchanged.', zh: '循环语言模型把深度做成一个可调旋钮，而调它会同时改变推理精度与拒答率，通常被解读为“安全与推理”的取舍。这篇文章找到一个共同机制：有害与安全的信息在最浅的深度上就可以线性解码（AUC 0.781），并且不随循环改变；变的是整个 2048 维隐状态绕这个固定方向旋转，旋转越多，输出分布越早、越强地偏向开启拒答的 token。因果性用两种方式论证：真正参与生成的那个隐状态，在拒答的回答里携带高 71% 的拒答梯度；而用正交 Procrustes 做一次“假旋转”干预，仅改变旋转几何就能单调提高拒答倾向。深度同时提升 MATH-500 精度、减少截断，所以这个旋钮是联合的算力收益，而不是取舍；在 50 步预算下更换信用分配方案，深度剖面也没有变化。' }, paper: 'https://arxiv.org/abs/2612.09976'
  },
  {
    id: '2612.10208', date: '2026-12-07', title: 'Wander, Don\'t Drift: Controlling Radial Excess in Latent Reasoning', authors: 'Yuwen Hao et al.', venue: 'arXiv 2026', category: "Latent Reasoning", tags: ['latent-stability', 'geometric-regulariser', 'trust-region', 'implicit-reasoning'],
    summary: { en: 'Implicit reasoning drifts as the latent-token budget grows: intermediate states wander away from the trajectory they should follow. Wander treats the latent tokens of one sample as a trajectory and constrains deviation from its own centroid with a hinge-style trust region, so states inside the region are left alone and only outliers that could destabilise recursion are pulled back. That keeps latent exploration while removing the runaway drift that appears at larger budgets. It needs no auxiliary decoder, changes no inference procedure and adds no decoding overhead; on reasoning benchmarks such as GSM8K and SVAMP it improves stability and accuracy, with the gains concentrated at larger latent-token budgets, which is exactly where unconstrained latents fall apart.', zh: '潜在推理会在潜 token 预算变大时漂移：中间状态越走越偏，离开本该走的轨迹。Wander 把一个样本的潜 token 看作一条轨迹，用 hinge 式的信赖域约束它偏离自身质心的幅度：落在区域内的状态不动，只把可能让递归失稳的离群点拉回来。这样既保留了潜空间的探索，又去掉了预算变大时出现的失控漂移。它不需要辅助解码器，不改推理流程，也不增加解码开销；在 GSM8K、SVAMP 等推理基准上稳定性和精度都有提升，而且增益集中在潜 token 预算较大的设置上——正是无约束潜向量开始崩的地方。' }, paper: 'https://arxiv.org/abs/2612.10208'
  },
  {
    id: '2612.10513', date: '2026-12-07', title: 'LoopSeer: Budgeted Forest Verification for Looped Mixture-of-Experts Language Models', authors: 'Muhan Xiao et al.', venue: 'arXiv 2026', category: "Systems & Applications", tags: ['looped-moe', 'speculative-decoding', 'expert-bandwidth', 'tree-verification'],
    summary: { en: 'Looped MoE decoding is bound by expert memory bandwidth, because every pass loads the experts activated across all candidate tokens. LoopSeer is a lossless, training-free speculative decoder that fixes three things at once: drafter features are aligned to the matching prelude, core and coda stages across loop counts; the draft forest is capped at a hardware-matched budget and its slots are allocated globally across requests by survival score, because wide trees stop paying once expert loading outweighs the extra accepted tokens; and all passes are verified synchronously with causal short-convolution windows along each token\'s root-to-node path, which prevents sibling corruption in flat buffers. On two Inkling 2 Mini checkpoints across four reasoning and coding benchmarks it gives up to 2.37x single-request speedup with an external drafter, over 2x with no external weights, and 1.47-2.22x batched up to 1,837 tok/s.', zh: '循环 MoE 解码受限于专家权重的显存带宽：每一轮都要把所有候选 token 命中过的专家读一遍。LoopSeer 是一个无损、免训练的投机解码器，一次解决三件事：让草稿器的特征抽取层对齐到 prelude、core、coda 各阶段，跨不同循环数仍然匹配；草稿森林按硬件可承受的预算封顶，并把槽位按存活分在所有请求间全局分配——树一宽，专家加载的代价就会盖过多接受的 token；所有轮次沿每个 token 从根到节点的路径、用因果短卷积窗口同步验证，避免扁平缓冲区里兄弟节点互相污染。在两个 Inkling 2 Mini 检查点、四个推理与编程基准上：带外部草稿器单请求最高 2.37 倍，不带外部权重也能过 2 倍，批处理 1.47 到 2.22 倍，最高 1,837 tok/s。' }, paper: 'https://arxiv.org/abs/2612.10513'
  },
  {
    id: '2612.10823', date: '2026-12-07', title: 'TinyLoop: Selective Block Looping Makes Parameter-Efficient DiTs', authors: 'Bochong Zhang et al.', venue: 'arXiv 2026', category: "Looped Vision, Diffusion & Multimodal", tags: ['looped-dit', 'depth-pruning', 'learned-loop-allocation', 'distillation'],
    summary: { en: 'Depth pruning a DiT saves parameters and costs generation quality; looping the blocks that survive buys the depth back. What makes it work is heterogeneity: retained blocks are not equally sensitive to being executed again, so execution counts are learned per block under a compute-aware allocation, and the looped student is then fine-tuned with intermediate-feature distillation from the unpruned teacher. On DiT-XL/2 it removes 49.6% of the parameters and moves FID-50K from 2.27 to 2.76 at 256x256, and the recipe also transfers to JiT for class-conditional generation and to Qwen-Image for text-to-image.', zh: '对 DiT 做深度剪枝能省参数，代价是生成质量；把活下来的 block 循环起来就能把深度买回来。关键在于异质性：保留下来的 block 对“再跑一次”的敏感程度差别很大，所以每个 block 的执行次数是在算力感知的分配下学出来的，而后再用未剪枝教师做中间特征蒸馏，微调这个循环学生。在 DiT-XL/2 上参数减少 49.6%，256×256 的 FID-50K 从 2.27 升到 2.76；同一套做法也能迁移到 JiT 的类别条件生成与 Qwen-Image 的文生图。' }, paper: 'https://arxiv.org/abs/2612.10823'
  },
  {
    id: '2612.10865', date: '2026-12-07', title: 'Structure-from-Motion by Looping a Feedforward Transformer', authors: 'Linfei Pan et al.', venue: 'arXiv 2026', category: "Looped Vision, Diffusion & Multimodal", tags: ['3d-reconstruction', 'test-time-looping', 'weight-reuse', 'structure-from-motion'],
    summary: { en: 'Feedforward 3D reconstruction predicts cameras and geometry in a single pass, so it cannot correct itself, and its accuracy falls on harder view graphs. The cause is depth: in a controlled study the pose information propagates only locally, and the depth the model needs grows linearly with the view-graph radius. The fix is to loop a pretrained model at test time, re-injecting the image encodings every iteration as an anchor, training at random depths with the memory of a single pass so it stays stable far beyond its training horizon, and adapting the iteration count per input. Applied to VGGT-Ω this gives LoopMap, which beats all feedforward and optimization-based baselines averaged over 23 datasets, with margins that grow on hard view graphs and long sequences; it also reconstructs incrementally, hierarchically and across sessions without being trained for that. Weights and code are released.', zh: '前馈三维重建一次就吐出相机与几何，因此无法自我修正，视图图一难精度就掉。原因在深度：受控实验显示，姿态信息只在局部传播，模型需要的深度随视图图半径线性增长。修法是在测试时把预训练模型循环起来，每一轮都把图像编码重新注入作为锚点；训练时随机深度、内存只保留单次前向的规模，所以远超训练时见过的深度仍然稳定，并且能按输入自适应迭代次数。把这个做法套到 VGGT-Ω 上得到 LoopMap：在 23 个数据集上平均超过所有前馈与优化类基线，视图图越难、序列越长，领先幅度越大；它还能增量式、分层式、跨会话地重建，而这些都不是训练时专门教的。权重与代码已公开。' }, paper: 'https://arxiv.org/abs/2612.10865'
  },
  {
    id: '2612.11533', date: '2026-12-07', title: 'LoopMax: Aggressive Speculative Decoding for Looped Transformers', authors: 'Haiquan Lu, Zigeng Chen, Xinchao Wang', venue: 'arXiv 2026', category: "Systems & Applications", tags: ['speculative-decoding', 'shallow-drafting', 'depth-wise-verification', 'acceptance-length'],
    summary: { en: 'Speculative decoding for looped transformers runs a separate fast draft model, and the mismatch between its predictions and the full-depth target shortens the accepted prefix. LoopMax drafts from the target itself: it reuses the pretrained weights and the final loop\'s prefix KV cache to propose several tokens in parallel at shallow depth, then verifies across recurrent depths, so the drafter can submit several blocks for one full-depth verification pass instead of one block at a time. Across three looped transformers and seven benchmarks it averages 9.9x over autoregressive decoding, 1.9x the speedup of DFlash and 2.8x that of LoopSpec, with a mean acceptance length above 16 tokens, 2.8x and 3.5x theirs. The gap LoopMax closes is the one between a shallow drafter and the full-depth target.', zh: '循环 Transformer 的投机解码要另跑一个快速草稿模型，草稿预测与满深度目标对不上，被接受的前缀就很短。LoopMax 改用目标模型自己：复用预训练权重与最后一轮的 prefix KV 缓存，在浅层并行抛出多个 token，再跨循环深度验证，于是草稿器一次可以提交多个块、只用一次满深度验证，而不是一次一块。三个循环 Transformer、七个基准上平均 9.9 倍加速，是 DFlash 的 1.9 倍、LoopSpec 的 2.8 倍，平均接受长度超过 16 个 token，分别是它们的 2.8 倍与 3.5 倍。LoopMax 补的正是浅层草稿器与满深度目标之间的这道错位。' }, paper: 'https://arxiv.org/abs/2612.11533'
  },
  {
    id: '2612.11715', date: '2026-12-07', title: 'LoopViM: Looped Visual Memory Transformer', authors: 'Xingyu Chen et al.', venue: 'arXiv 2026', category: "Looped Vision, Diffusion & Multimodal", tags: ['visual-memory', 'working-memory', 'multi-view-reconstruction', 'inference-dials'],
    summary: { en: 'Full attention makes looped visual reasoning pay twice: linear in recurrent depth and quadratic in input tokens. LoopViM keeps a compact working memory initialised from sampled input features; it persists across iterations and is updated jointly with the dense features, so each loop gathers evidence from the dense context into the memory and redistributes it to guide the next feature update. Fine-grained prediction still sees dense features while recurrence runs against a small state. One model is trained across memory capacities and recurrent depths, which makes both inference-time dials. On multi-view 3D reconstruction it matches the full-attention recurrent baseline, DVLT, with 4.7x less compute, or scores 37.8% higher at matched compute, and runtime profiling at 1,000 views across five presets shows roughly 3x to 12x speedups.', zh: '全注意力的循环视觉推理要付两重代价：随循环深度线性增长，随输入 token 数量平方增长。LoopViM 维护一份由采样输入特征初始化的紧凑工作记忆，跨迭代保留，并与稠密特征一起更新：每一轮从稠密上下文里取证据进记忆，再把结果分发出去引导下一次特征更新。于是细粒度预测仍然看得见稠密特征，而递归只在一个很小的状态上跑。同一个模型在多种记忆容量与循环深度上训练，这两者就都成了推理时可调的旋钮。多视图三维重建上，它与全注意力的循环基线 DVLT 质量相当而算力少 4.7 倍，或在同算力下任务分高 37.8%；1000 个视图、五档配置下实测加速约 3 到 12 倍。' }, paper: 'https://arxiv.org/abs/2612.11715'
  },
  {
    id: '2612.06928', date: '2026-12-04', title: 'Fast and Slow Thinking in AI',
    authors: 'GuangYang Wu', venue: 'arXiv 2026', category: 'Adaptive Compute', tags: ['looped-moe', 'adaptive-depth', 'skip-routing'],
    summary: {
      en: 'Fast-Slow Loop-MoE repeats a shared block and lets tokens skip expert computation on a pass. At a fixed compute budget, the saved feed-forward work pays for 22.4% more training tokens and optimizer updates. Across three seeds, this design has the lowest validation loss of the twelve architectures tested at that budget.',
      zh: 'Fast-Slow Loop-MoE 反复使用同一模块，路由器可以让部分 token 跳过当轮的专家计算。在相同算力下，省下的前馈计算让模型多训练了 22.4% 的 token，更新次数也相应增加。作者用三个随机种子比较了 12 种架构，这一方案的验证损失最低。',
    },
    paper: 'https://arxiv.org/abs/2612.06928',
    code: 'https://github.com/JoeyMonki/Fast-and-Slow-Thinking-in-AI',
  },
  {
    id: '2612.09421', date: '2026-12-06', title: 'Beyond Encoder Tokens: Learning Query Prefixes for Autoregressive Editing',
    authors: 'Shawn Chen et al.', venue: 'arXiv 2026', category: 'Looped Vision, Diffusion & Multimodal', tags: ['image-editing', 'shared-blocks', 'query-prefix'],
    summary: {
      en: 'LePA builds an editing prefix from ordered queries over the source image and instruction. Shared Transformer blocks refine the queries over several passes, and learned exit weights combine the intermediate states. With the same prefix token budget, causal queries improve editing fidelity and consistency over encoder features or bidirectional queries.',
      zh: 'LePA 先让一组按顺序排列的查询读取原图和编辑指令，再用共享的 Transformer 层多次更新查询，把各轮状态加权合成编辑器的前缀。前缀 token 数相同时，这组因果查询比编码器特征或双向查询更能兼顾图像保真度和编辑一致性。',
    },
    paper: 'https://arxiv.org/abs/2612.09421',
  },
  {
    id: '2612.10105', date: '2026-12-06', title: 'GALA: Global Amortized Latent Attention for KV Cache Compression',
    authors: 'Guang Yang, Fengchen Liu', venue: 'arXiv 2026', category: 'Systems & Applications', tags: ['kv-cache', 'looped-moe', 'cache-compression'],
    summary: {
      en: 'GALA encodes a common KV base on the first full-attention pass and stores a compact residual for each visit. On a 26.4B looped MoE, the FP8 cache payload for full attention falls eightfold to 2.25 KiB per token. After distillation and post-training, mean accuracy across six benchmarks is 0.71 percentage points below the uncompressed model.',
      zh: '循环模型的多轮注意力计算会留下相似的键和值。GALA 在第一次完整注意力计算时存下一份公共表示，每次访问再存一份紧凑的残差。在 264 亿参数的循环 MoE 上，完整注意力的 FP8 缓存缩至原来的八分之一，即每个 token 2.25 KiB。经过蒸馏和后训练，六项评测的平均准确率比未压缩模型低 0.71 个百分点。',
    },
    paper: 'https://arxiv.org/abs/2612.10105',
  },
  {
    id: '2612.10918', date: '2026-12-07', title: 'Looped Conditioning for Generative Image Restoration',
    authors: 'Tongtong Cheng et al.', venue: 'arXiv 2026', category: 'Looped Vision, Diffusion & Multimodal', tags: ['image-restoration', 'recurrent-conditioning', 'shared-blocks'],
    summary: {
      en: 'A small set of slots reads image and language features several times through one shared attention block. The resulting state adjusts the text-conditioning features of a frozen diffusion Transformer. The restoration interface has 11.6M trainable parameters and refines the condition while keeping sampling to a single eight-step trajectory per image or tile.',
      zh: '这项工作把循环放在图像修复的条件输入上。一组状态通过共享注意力模块多次读取图像和文本，再据此调整冻结扩散 Transformer 的文本条件。这个接口有 1160 万个可训练参数，每幅图或图块仍只需一次八步采样。',
    },
    paper: 'https://arxiv.org/abs/2612.10918',
  },
  {
    id: '2612.11435', date: '2026-12-07', title: 'Latent Depth Recursion Reveals Post-Training Dynamics in Multimodal LLMs',
    authors: 'Sanghwan Kim et al.', venue: 'arXiv 2026', category: 'Training & Analysis', tags: ['layer-repetition', 'post-training', 'multimodal-reasoning'],
    summary: {
      en: 'Which wrong answers can a frozen model fix by running some layers again? Testing every route in a bounded family shows that fewer errors remain correctable after post-training, and test-time routing captures little of what remains. Building a fixed route into post-training improves reasoning and perception, but requires a separate model for each task category.',
      zh: '把一段层再跑一次，能纠正哪些原本答错的样本？作者在限定的层段组合内逐一测试，发现语言和多模态模型经过后训练后，重跑层段能纠正的错误变少，推理时也更难选中有效的路径。按任务类别预先选好重复的层段并纳入训练，能改善推理和感知表现，代价是每类任务要单独训练一个模型。',
    },
    paper: 'https://arxiv.org/abs/2612.11435',
  },
  {
    id: '2612.12107', date: '2026-12-07', title: 'RecScale: Stack Less, Loop More for Parameter-Efficient Scaling in Sequential Recommendation',
    authors: 'Yuqing Liu et al.', venue: 'arXiv 2026', category: 'Systems & Applications', tags: ['sequential-recommendation', 'weight-sharing', 'low-rank-adapters'],
    summary: {
      en: 'RecScale builds a 16-layer sequential recommender by running two encoder blocks eight times and studies how much quality depth-specific low-rank updates can recover. Across four Amazon datasets, the specialized attention-based HSTU model cuts encoder parameters by at least 57.7% with a 0.94% average relative loss in NDCG@10. The study also tests the same idea on Mamba-2.',
      zh: 'RecScale 用两个编码模块循环八次，在序列推荐中实现 16 层的计算深度，并检验各深度单独使用低秩适配器能补回多少效果。在四组亚马逊数据上，采用注意力的 HSTU 版本至少节省 57.7% 的编码器参数，NDCG@10 平均相对下降 0.94%。论文也在 Mamba-2 上检验了同一做法。',
    },
    paper: 'https://arxiv.org/abs/2612.12107',
    code: 'https://github.com/KevinC2015/RecScale',
  },
  {
    id: '2612.12385', date: '2026-12-08', title: 'LoopDistill: Student-Aware Knowledge Distillation for Looped Language Models',
    authors: 'Yucheng Zhang et al.', venue: 'arXiv 2026', category: 'Training & Analysis', tags: ['knowledge-distillation', 'intermediate-supervision', 'ouro'],
    summary: {
      en: 'LoopDistill builds a teaching target for each selected loop from the reasoning traces the student produces at that depth. It aligns the training gradients with the final loop to reduce interference between readouts. On Ouro-2.6B, the mean gain over the strongest baseline across four mathematics benchmarks and one coding benchmark was 12.7 points with the Qwen teacher and 3.5 with gpt-oss.',
      zh: '同一道题，Ouro 在不同循环深度给出的解题过程可能不同。LoopDistill 根据学生模型在各深度生成的轨迹分别构造蒸馏目标，并以最后一轮的梯度为参照，减少各轮训练目标之间的干扰。在四项数学评测和一项代码评测上，以 Qwen 或 gpt-oss 为教师时，Ouro-2.6B 的平均分分别比最强基线高 12.7 和 3.5 个百分点。',
    },
    paper: 'https://arxiv.org/abs/2612.12385',
  },
  {
    id: '2612.12433', date: '2026-12-08', title: 'Expressivity Gains and Frozen-KV Bottlenecks in Looped Transformers',
    authors: 'Qizhuo Xie et al.', venue: 'arXiv 2026', category: 'Foundations & Theory', tags: ['expressivity', 'kv-cache', 'communication-complexity'],
    summary: {
      en: 'Freezing context keys and values saves work on later loops but limits how positions can exchange information. Under the paper’s finite-precision attention model, following a chain of k pointers takes at least k loops when the cache is frozen at the input. Updating the whole context in parallel reduces the required loop count to logarithmic in k.',
      zh: '固定上下文的键和值可以省去每轮刷新缓存的成本，也会限制信息在位置之间传播。在论文设定的有限精度注意力下，若从输入起就冻结缓存，沿指针链走 k 跳至少需要 k 轮。允许各位置每轮并行更新后，同一任务只需对数级轮数。',
    },
    paper: 'https://arxiv.org/abs/2612.12433',
  },
  {
    id: '2612.12434', date: '2026-12-08', title: 'RiboLoop: A parameter-efficient and interpretable RNA foundation Model',
    authors: 'Jiahao Zhang et al.', venue: 'arXiv 2026', category: 'Systems & Applications', tags: ['rna', 'weight-sharing', 'representation-analysis'],
    summary: {
      en: 'RiboLoop repeatedly applies the same Transformer layers to encode RNA. Probing each pass reveals that features used for function prediction reach nearly their final performance early, while secondary-structure predictions improve more gradually. The comparison shows which tasks still benefit from additional depth within the same model.',
      zh: 'RiboLoop 让同一组 Transformer 层反复编码 RNA，然后逐轮检验隐状态已经包含哪些信息。功能预测在前几轮就接近最终水平，二级结构预测则随循环逐步改善。这样可以在同一模型上比较哪些任务更需要额外的计算深度。',
    },
    paper: 'https://arxiv.org/abs/2612.12434',
    code: 'https://github.com/mbzuai-pai/RiboLoop',
    project: 'https://pa-interp.github.io/riboloop/',
  },
  {
    id: '2612.12494', date: '2026-12-08', title: 'Looped Foundation Transformer for Video Geometry',
    authors: 'Zequn Chen et al.', venue: 'arXiv 2026', category: 'Looped Vision, Diffusion & Multimodal', tags: ['video-geometry', 'camera-pose', 'weight-sharing'],
    summary: {
      en: 'LoFT uses two weight-sharing loops to recover 3D geometry from video. One aggregates features over widening temporal windows interleaved with attention over the full clip. The other feeds updated camera poses and fields of view back into feature refinement. The same weights support different refinement depths, and widening the initial window on longer clips reduces trajectory drift.',
      zh: 'LoFT 用两组各自共享权重的循环从视频恢复三维几何。第一组逐步扩大观察的时间窗口，并穿插整段视频的注意力计算。第二组估计每帧的相机位姿和视场，再把估计结果送回下一轮更新特征。推理时可以改变循环次数，对较长视频增大初始窗口还能减少轨迹漂移。',
    },
    paper: 'https://arxiv.org/abs/2612.12494',
    code: 'https://github.com/HorizonRobotics/LoFT',
    project: 'https://horizonrobotics.github.io/robot_lab/loft/',
  },
  {
    id: '2612.12575', date: '2026-12-08', title: 'LiTe: A Linear Probe Is Enough to Stop Latent Reasoning',
    authors: 'Jinho Ju, Minhyeok Lee', venue: 'arXiv 2026', category: 'Broader Latent Reasoning', tags: ['continuous-thought', 'early-exit', 'linear-probe'],
    summary: {
      en: 'LiTe fits a logistic probe to the continuous thought vectors of a frozen model. After each latent step, the probe decides whether to stop, using labels derived from reference solution lengths. Across 20 models it cuts the number of latent steps by 30% on average, with mean accuracy within 0.31 percentage points of fixed-length reasoning.',
      zh: 'LiTe 在冻结模型的连续思维向量上训练一个逻辑回归探针，每走一步就判断能否停下来。训练标签取自参考解答的步数，可以直接复用已有数据。对 20 个模型的测试中，潜在推理步数平均减少 30%，平均准确率与固定步数方案相差不超过 0.31 个百分点。',
    },
    paper: 'https://arxiv.org/abs/2612.12575',
  },
  {
    id: '2612.12889', date: '2026-12-08', title: 'Depth Is Not Enough: Compositional Generalization in Looped Transformers',
    authors: 'Quentin Guilhot, Hugh Blayney, Xiaowen Dong', venue: 'arXiv 2026', category: 'Foundations & Theory', tags: ['compositional-generalization', 'operand-routing', 'length-extrapolation'],
    summary: {
      en: 'Tests whether a looped Transformer can find the right operands when scans and arithmetic trees grow beyond their training sizes. Extra iterations bring little benefit once accuracy plateaus. Restricting attention to the correct operand positions restores extrapolation on scans and recovers most of it on trees one level deeper than those seen in training.',
      zh: '共享模块可以反复计算，但算术树变大后，模型还能找对每一步的操作数吗？在扫描和算术树任务上，超出训练范围后，多算几轮往往无济于事。若把注意力限制在正确的操作数位置，模型就能处理更长的扫描序列，在比训练样本多一层的树上也能恢复大部分表现。',
    },
    paper: 'https://arxiv.org/abs/2612.12889',
  },
  {
    id: '2612.13385', date: '2026-12-08', title: 'Scaling Looped Language Models: Regularization and Efficiency in Depth',
    authors: 'Boyi Zeng et al.', venue: 'arXiv 2026', category: 'Architectures & Scaling', tags: ['mimimo', 'mixture-of-experts', 'weight-sharing', 'parameter-efficiency'],
    summary: {
      en: 'Xiaomi and Shanghai Jiao Tong University’s MiMiMo runs a 22-layer block twice in a 700B HySparse2 model. The passes share the routed experts and have separate attention weights and routers. This adds 0.74% to the parameter count and yields results similar to duplicating the block (+38%) on three agent benchmarks. After fine-tuning on trajectories seen up to eight times, validation loss is 11% lower than for the single-pass model.',
      zh: '小米与上海交大的 MiMiMo 在约 7000 亿参数的 HySparse2 模型中，把连续 22 层跑两遍。两遍共用路由专家，各有一套注意力权重和路由器。总参数只增加 0.74%，三项智能体评测的表现接近为第二遍另配整套权重的方案，后者要多用约 38% 的参数。同一条训练轨迹最多使用八次时，MiMiMo 的验证损失比只跑一遍的基线低 11%。',
    },
    paper: 'https://arxiv.org/abs/2612.13385',
  },
  {
    id: '2612.14519', date: '2026-12-09', title: 'LoopChem: Addressing Representation Alignment and Derivation-State Decay across Loops in Molecular String Generation',
    authors: 'Farshad Noravesh et al.', venue: 'arXiv 2026', category: 'Systems & Applications', tags: ['molecular-generation', 'weight-sharing', 'early-exit'],
    summary: {
      en: 'LoopChem applies a shared Transformer block several times before predicting the next token in a molecular string. A training loss keeps loop representations aligned with the initial token states, and the model can stop looping when its representations stabilize. On QM9, up to 99.2% of the generated strings are valid.',
      zh: 'LoopChem 用同一个 Transformer 模块多次更新隐状态，再预测分子字符串的下一个 token。训练时，它约束各轮表示与最初的 token 状态保持一致。推理时，表示一旦稳定就可以结束当前 token 的循环。在 QM9 上，生成字符串的有效率最高为 99.2%。',
    },
    paper: 'https://arxiv.org/abs/2612.14519',
  },
  {
    id: '2612.14712', date: '2026-12-09', title: 'Direct Mixture Optimization: Your Looped Language Model is Secretly a Finite Mixture Model',
    authors: 'Ziqi Wei et al.', venue: 'arXiv 2026', category: 'Adaptive Compute', tags: ['adaptive-depth', 'mixture-likelihood', 'early-exit'],
    summary: {
      en: 'A token can exit a looped model at several depths, each with a different next-token prediction. Direct Mixture Optimization weights those predictions by their exit probabilities and trains on the likelihood of the resulting mixture. On 80M- and 135M-parameter models this improves language modeling and makes the number of passes more responsive to the input.',
      zh: '对于同一个 token，循环模型可以在多个深度退出，各深度给出的下一个 token 分布也不同。DMO 按退出概率把这些分布混合起来，直接优化混合分布的似然。在 8000 万和 1.35 亿参数的模型上，这种训练方式改善了语言建模表现，各 token 使用的循环次数也更能随输入变化。',
    },
    paper: 'https://arxiv.org/abs/2612.14712',
  },
  {
    id: '2612.14915', date: '2026-12-09', title: 'Scaling Latent Width: Dynamic-Width Looped Transformers for Non-Monotonic Constraint Satisfaction',
    authors: 'Yixin Wu, Haipeng Li, Jin Ning', venue: 'arXiv 2026', category: 'Architectures & Scaling', tags: ['latent-width', 'parallel-hypotheses', 'constraint-satisfaction'],
    summary: {
      en: 'The Dynamic-Width Looped Block updates several candidate solutions in parallel with shared weights. Attention lets the candidates exchange information, and each variable can draw its answer from a different candidate. Experiments on hard Sudoku, graph coloring and 3-SAT show where preserving alternatives helps after more iterations on one candidate yield diminishing returns.',
      zh: '这项工作让共享循环模块同时维护多个候选解。各候选解通过注意力交换信息，每个变量可以分别从不同候选解中选取答案。在高难度数独、图着色和 3-SAT 上，沿单个候选解继续迭代的收益有限，保留多个可能解能提高求解成功率。',
    },
    paper: 'https://arxiv.org/abs/2612.14915',
  },
  {
    id: '2612.15005', date: '2026-12-09', title: 'LoopDAS: Delta-Guided Activation Sparsity for Efficient Inference in Looped Language Models',
    authors: 'Zhaoxu Ding et al.', venue: 'arXiv 2026', category: 'Systems & Applications', tags: ['activation-sparsity', 'cross-loop-reuse', 'inference'],
    summary: {
      en: 'LoopDAS reuses the result of a shared projection and updates selected input channels according to how much they have changed since the previous loop. On Huginn at 60% activation sparsity, eight-task mean accuracy is 62.77% versus 62.80% for dense execution. The authors report 1.23–1.46× faster decoding on an A100 using custom kernels.',
      zh: '同一投影在下一轮再次使用时，LoopDAS 复用上一轮的结果，根据输入的变化选择需要更新的通道。在 Huginn 上，60% 激活稀疏度下的八项任务平均准确率为 62.77%，稠密计算为 62.80%。作者在 A100 上用专用算子测得解码速度为稠密基线的 1.23 至 1.46 倍。',
    },
    paper: 'https://arxiv.org/abs/2612.15005',
  },
  {
    id: '2612.15131', date: '2026-12-09', title: 'MIRA: Multimodal Interleaved Reasoning with Adaptive Visual Tokens',
    authors: 'Kuei-Chun Wang et al.', venue: 'arXiv 2026', category: 'Broader Latent Reasoning', tags: ['continuous-visual-tokens', 'multimodal-reasoning', 'interleaved-reasoning'],
    summary: {
      en: 'MIRA interleaves text with continuous visual tokens distilled from vision encoders. When a question calls for spatial or perceptual evidence, the model can choose which visual token to generate. Its training objective rewards selecting a relevant token and preserving the visual evidence it represents. The paper evaluates these choices on spatial and functional reasoning tasks.',
      zh: 'MIRA 让模型在推理过程中交替生成文本和连续视觉 token。遇到需要判断位置、深度或细节的问题时，模型可以按需选择从视觉编码器蒸馏来的表示。训练既奖励选对视觉 token，也要求它保留图像证据。论文在空间关系和物体功能等任务上检验了这种做法。',
    },
    paper: 'https://arxiv.org/abs/2612.15131',
    project: 'https://kueichun3748.github.io/MIRA-project-page/',
  },
  {
    id: '2612.15467', date: '2026-12-09', title: 'MixLoop: Mixed-Depth Serving of Looped Language Models via Model-System Co-Design',
    authors: 'Yongjun He et al.', venue: 'arXiv 2026', category: 'Systems & Applications', tags: ['mixed-depth-serving', 'loop-scheduling', 'kv-cache', 'low-rank-adapters'],
    summary: {
      en: 'MixLoop serves requests that ask the same looped model to run at different depths. It trains a low-rank adapter for each target depth, schedules work one loop at a time, and manages the KV cache according to depth. On a mix of compute budgets the authors report up to 2.36× the throughput of their serving baselines, with lower latency.',
      zh: 'MixLoop 让同一个循环模型同时处理需要不同循环次数的推理请求。系统为各个目标深度训练低秩适配器，以单轮循环为单位调度，并按深度管理 KV 缓存。作者在这种混合负载下测得的吞吐量最高达到对照系统的 2.36 倍，延迟也更低。',
    },
    paper: 'https://arxiv.org/abs/2612.15467',
  },
  {
    id: '2612.21644', date: '2026-12-14', title: 'Looped Transformers: From Parameter Efficiency to Inference-Time Scaling',
    authors: 'Yulin Li', venue: 'arXiv 2026', category: 'Surveys & Overviews', tags: ['survey', 'recurrent-depth', 'depth-generalization', 'adaptive-compute'],
    summary: {
      en: 'When can a model solve harder problems by running a shared block more times than it did during training? The survey compares how models retain and reuse intermediate results across language, vision, and embodied control. It also examines why a stable prediction can be a poor signal to stop and when fewer passes reduce latency.',
      zh: '推理时比训练时多跑几轮，模型就能解出更难的题吗？这篇综述比较了语言、视觉和具身控制模型如何保留和利用各轮的中间结果。即使当前预测已经稳定，模型也可能还在为后续决策收集信息。文中据此讨论何时适合提前退出，以及减少循环次数在什么条件下才能缩短推理时间。',
    },
    paper: 'https://arxiv.org/abs/2612.21644',
  },

  {
    id: '2612.18672',
    date: '2026-12-11',
    title: 'Refusal Beyond Training Depth: Representation-Behavior Dissociation in Looped Language Models',
    authors: 'Mohan Wang et al.',
    venue: 'arXiv 2026',
    category: "Safety & Monitoring",
    tags: ['depth-extrapolation', 'refusal', 'representation-probing', 'activation-steering'],
    summary: {
      en: 'Harmfulness stays linearly decodable in Ouro-1.4B after refusal has already degraded: extending inference from four to 16 loops leaves raw refusal at 72.0% but cuts effective, non-degenerate refusal from 71.0% to 7.5%, because generation collapses before refusal is lost. The separating direction drifts off the frozen refusal axis long before linear separability declines, and releasing suppression at a 32-loop reinjection restores separability while recovering under a quarter of the lost refusals. SafeLoop, a training-free fix that anchors each token\'s projection onto the frozen refusal axis to its shallow value, adds 31.5 and 29.0 points of effective refusal at 16 and 24 loops.',
      zh: '在 Ouro-1.4B 上，拒绝行为已经坏掉之后，有害性仍然能被线性解码：把推理从 4 次循环拉到 16 次，表面拒绝率还是 72.0%，但有效的、非退化的拒绝率从 71.0% 掉到 7.5%——因为生成先崩了，而拒绝还没丢。可分方向很早就偏离了冻结的拒绝轴，线性可分性却到很晚才下降；在 32 次循环里放开中间抑制能恢复可分性，但只找回不到四分之一的拒绝。SafeLoop 不改权重，把每个 token 在冻结拒绝轴上的投影锚回浅层取值，16 次和 24 次循环时分别补回 31.5 和 29.0 个百分点的有效拒绝。',
    },
    paper: 'https://arxiv.org/abs/2612.18672',
  },
  {
    id: '2612.19518',
    date: '2026-12-12',
    title: 'PoFormer: Recurrent Pointer Addressing for Length Generalization',
    authors: 'Entang Wang, Tianze Chang, Michael Hahn',
    venue: 'arXiv 2026',
    category: "Architectures & Scaling",
    tags: ['length-generalization', 'pointer-state', 'recurrent-depth', 'interpretability'],
    summary: {
      en: 'PoFormer splits a recurrent Transformer\'s state into a controller that carries intermediate computation and a pointer that tracks the active memory location, with chosen attention heads acting as pointer heads that can shift locally or jump by content. A recurrent extension of RASP (P-RASP) formalises the pointer programs PoFormer can simulate over finite horizons. On controlled algorithmic tasks it improves out-of-distribution length generalization over standard and looped baselines, and its pointer trajectories expose failures such as pointer drift and stalled reads.',
      zh: 'PoFormer 把循环 Transformer 的状态拆成两部分：控制器携带中间计算，指针记录当前访问的存储位置；指定的注意力头作为指针头，既能做局部偏移也能按内容跳转。作者提出 P-RASP——RASP 的指针式循环扩展——并证明 PoFormer 在有限步内可以模拟其中的程序。在受控算法任务上，它的长度外推优于标准模型和普通循环基线，指针轨迹还能直接暴露指针漂移、读取停滞这类失败。',
    },
    paper: 'https://arxiv.org/abs/2612.19518',
  },
  {
    id: '2612.21564',
    date: '2026-12-14',
    title: 'LoopDelta: Internal Bit Allocation for Cross-Loop Residual KV Codecs',
    authors: 'Yihan Xia et al.',
    venue: 'arXiv 2026',
    category: "Systems & Applications",
    tags: ['kv-cache', 'cache-compression', 'cross-loop-residuals', 'bit-allocation'],
    summary: {
      en: 'Looped models cache a separate key and value set for every loop, and LoopDelta compresses that cache by storing a shared anchor plus per-loop residuals. Because lowering anchor precision frees bits for the residuals, it perturbs each loop to measure how sensitive the output distribution is to cache error, then weights each candidate\'s reconstruction error by that sensitivity instead of rerunning the model per candidate. Across two Ouro models and five budgets it picks the same allocation as exhaustive evaluation in all ten cases and minimises held-out KL in seven; on Ouro-1.4B moving one bit from the anchor to the first loop cuts KL by a third, though equal-storage KL gains do not consistently improve reasoning accuracy.',
      zh: '循环模型每一圈都要单独缓存一份 key 和 value。LoopDelta 用「共享锚点 + 每圈残差」来压这份缓存：锚点降精度能腾出比特给残差，所以它扰动每一圈，测出输出分布对缓存误差有多敏感，再按这个敏感度给候选分配方案的重建误差加权——不必为每个候选重跑模型。在两个 Ouro 模型、五个预算下，它选出的方案和穷举评测完全一致（10 组全中），其中 7 组在留出文本上 KL 最小。Ouro-1.4B 上把一比特从锚点挪给第一圈能让 KL 降三分之一；但同样存储下的 KL 收益并不稳定转化为推理准确率。',
    },
    paper: 'https://arxiv.org/abs/2612.21564',
  },
  {
    id: '2612.21667',
    date: '2026-12-14',
    title: 'The Dynamics of Channel Dominance in Looped Transformers',
    authors: 'Tianyi Wang, Shengjie Xu',
    venue: 'arXiv 2026',
    category: "Training & Analysis",
    tags: ['channel-dominance', 'activation-analysis', 'looped-checkpoints', 'interpretability'],
    summary: {
      en: 'Tracks which hidden channel holds the largest absolute activation across six looped Transformer checkpoints and two feed-forward controls. In Huginn the shared block cuts a channel\'s median peak magnitude by at least 74% on three successive passes, yet the channel loses its majority only on the first; in Parcae, blocking two contributions from the runner-up reverses all 72 wins by its competitor among 128 inputs and restoring either recovers all 72. In Ouro, two states that agree on the global peak and on every entry of a recurrently dominant channel still differ elsewhere: editing one direction in the remaining coordinates lowers prediction loss against matched random edits in all 64 pairs four loops later, and flips the sign at the original target coordinate in 13.',
      zh: '文章追踪六个循环 Transformer 检查点和两个前馈对照里「绝对值最大的隐藏通道」——也就是通道主导现象。Huginn 中同一个块连续三圈把某通道的中位峰值压低至少 74%，但它只第一圈丢掉多数地位；Parcae 里屏蔽竞争通道的两个贡献，128 个输入上对手的全部 72 次胜出都会翻转，恢复任一贡献又全部复原。Ouro 里构造两个状态，全局峰值和循环主导通道的每个分量都相同，只在其余坐标上有一个方向不同：四圈之后，改这个方向在全部 64 对里都比随机编辑更能降低预测损失，其中 13 对甚至把原目标坐标的符号翻转。',
    },
    paper: 'https://arxiv.org/abs/2612.21667',
  },
  {
    id: '2612.22025',
    date: '2026-12-14',
    title: 'Nanbeige4.3-3B: Effective On-Policy Distillation for Strong Compact Agents',
    authors: 'Nanbeige Lab et al.',
    venue: 'arXiv 2026',
    category: "Systems & Applications",
    tags: ['agentic-model', 'on-policy-distillation', 'looped-stack', 'post-training'],
    summary: {
      en: 'Nanbeige4.3-3B is a compact agentic model built on a looped Transformer with 3B non-embedding parameters, trained by on-policy distillation from a 33B teacher placed between supervised fine-tuning and RL. The objective mixes dense token-level supervision on the student\'s own turns with a response-level reward weight that concentrates distillation where the student has the most to learn, and the data pipeline upsamples critical decisions, hard turns and student errors while dropping turns with unreliable teacher supervision. Across 41 benchmarks in coding, tool use, office work, deep search and reasoning it beats all baselines at or below 4B and leads larger 9B and 15B models overall, including in all nine benchmark-harness combinations.',
      zh: 'Nanbeige4.3-3B 是建在循环 Transformer 上的紧凑智能体模型，非嵌入参数 3B，训练时以 33B 的模型为教师，在监督微调与强化学习之间插入在线策略蒸馏：对学生自己生成的回合做密集的 token 级监督，同时按回复级奖励加权，把蒸馏集中在学生最需要学的地方；数据管线保留任务多样性，同时上采样关键决策、困难回合和学生错误，过滤教师监督不可靠的回合。在代码、工具调用、办公、深度检索和推理共 41 个基准上，它超过所有 ≤4B 基线，总体上也领先更大的 9B 和 15B 模型，九种「基准—框架」组合全部第一。',
    },
    paper: 'https://arxiv.org/abs/2612.22025',
  },
  {
    id: '2612.22671',
    date: '2026-12-14',
    title: 'DeltaLoop: Controlling Residual Writes in Looped Transformers',
    authors: 'Yunkai Chai et al.',
    venue: 'arXiv 2026',
    category: "Architectures & Scaling",
    tags: ['residual-stream', 'write-control', 'depth-routing', 'iflops'],
    summary: {
      en: 'Under weight sharing, repeated passes through the same attention layers produce highly aligned updates, and when combined with selective residual routing those updates show norm spikes and directional collapse across unrelated inputs. DeltaLoop pairs single-stream depth routing with a write-control block costing under 0.1% extra parameters: before each shared output projection it normalises the attention context, softly erases overlap with the previous pass, and applies a bounded gate conditioned on per-head norms. At matched FLOPs it beats standard looped and multi-stream residual baselines, matches a 1.5×-compute standard looped model, improves downstream accuracy, and also helps plain additive loops.',
      zh: '权重共享下，同一批注意力层反复跑会产生高度对齐的更新；再叠上选择性残差路由，就会出现范数尖峰和跨输入的 directional collapse（方向塌缩）。DeltaLoop 把单流深度路由和一个不到 0.1% 额外参数的写控制块配在一起：每次共享输出投影之前，先归一化注意力上下文、软性擦除与上一圈的重叠、再按各头范数过一个有界门。等 FLOPs 下它优于标准循环模型和多流残差基线，效果相当于算力多 1.5 倍的标准循环模型，下游准确率也更高；把这套写控制单独加到普通加性循环上同样有效。',
    },
    paper: 'https://arxiv.org/abs/2612.22671',
  },
  {
    id: '2612.23492',
    date: '2026-12-15',
    title: 'C-Looped-DiTs: Compressed Looped Diffusion Transformers for Efficient Text-to-Image Synthesis',
    authors: 'Shufan Li et al.',
    venue: 'arXiv 2026',
    category: "Looped Vision, Diffusion & Multimodal",
    tags: ['diffusion', 'token-compression', 'looped-dit', 'text-to-image'],
    summary: {
      en: 'C-Looped-DiTs compress image tokens before the loop and decompress them afterwards, cutting the per-loop cost of a looped diffusion transformer. Compression uses an entropy-based region grouping policy that spends the loop on the high-complexity regions and leaves simple regions out. Built on Looped-DiT-B/16 it stays comparable on GenEval, DPG and SpatialGenEval while reducing total sampling compute by 40%.',
      zh: 'C-Looped-DiTs 在进入循环之前先压缩图像 token、循环之后再解压，从而降低循环扩散 Transformer 每一圈的开销。压缩用熵驱动区域分组，把循环算力留给复杂区域、跳过简单区域。基于 Looped-DiT-B/16，它在 GenEval、DPG、SpatialGenEval 上表现相当，采样总计算量减少 40%。',
    },
    paper: 'https://arxiv.org/abs/2612.23492',
  },
  {
    id: '2612.23876',
    date: '2026-12-15',
    title: 'Graph-Looped Transformer',
    authors: 'Michael K. Chen, Samip Dahal, Akshay Vegesna',
    venue: 'arXiv 2026',
    category: "Architectures & Scaling",
    tags: ['graph-residuals', 'recurrent-depth', 'data-optimal-scaling', 'residual-connections'],
    summary: {
      en: 'Graph-Looped Transformer arranges decoder blocks in a complete graph: every block has a learned residual connection to every block, itself included, and the same blocks and edges are reused for several cycles. Motivated by a data-constrained, compute-abundant regime rather than compute-optimality, it lowers validation loss by about 0.14 to 0.16 nats at every size on a fixed token budget and matched parameter cap, and a 180M GLT scores below a 1.11B sequential baseline and below the recurrent-depth baseline at every size.',
      zh: 'Graph-Looped Transformer 把解码块排成完全图：每个块到每个块（包括自己）都有一条可学习的残差连接，这些块和连边被复用若干圈。它针对的不是算力最优，而是数据受限、算力充裕的情形：在固定 token 预算和对齐参数上限下，各规模验证损失下降约 0.14–0.16 nat；180M 的 GLT 低于 1.11B 顺序基线，也低于各规模的循环深度基线。',
    },
    paper: 'https://arxiv.org/abs/2612.23876',
  },
  {
    id: '2612.23966',
    date: '2026-12-15',
    title: 'Where Does More Computation Help? Investigating Spatial Heterogeneity in Geospatial Forecasting with Looped Transformers',
    authors: 'Kaiqi Chen, Min Deng',
    venue: 'arXiv 2026',
    category: "Systems & Applications",
    tags: ['geospatial-forecasting', 'adaptive-depth', 'spatial-heterogeneity', 'looped-transformer'],
    summary: {
      en: 'Asks whether different locations need different amounts of computation, using two looped Transformer forecasters (Mid-Loop and Tail-Loop) that repeat the middle or final spatial blocks across eight geospatial datasets. Gains saturate fast: 25 of 32 configurations reach near-optimal accuracy at depth two. Saturation is spatially heterogeneous and moves with forecast horizon — in New York taxi data the share of locations saturated at depth four rises from 2.3% at 30 minutes to 55.5% at three hours, then falls to 3.8% at six hours. Fixed per-location depths improve MAE by at most 0.324%, while spatially adaptive allocation would cut recurrent node updates in 15 of 32 configurations, nearly 50% in New York taxi at a 0.2% error tolerance.',
      zh: '文章问的是：不同地理位置是不是需要不同深度的计算？作者在两个循环 Transformer 预测架构 Mid-Loop 和 Tail-Loop（分别重复中间、最后的空间块）上，用八个地理预测数据集做实验。收益很快饱和：32 组配置里有 25 组在主预测步长上深度为 2 就已接近最优。饱和程度有空间异质性，也随预测步长变化——纽约出租车数据里，深度 4 达到饱和的地点占比从 30 分钟的 2.3% 升到三小时的 55.5%，六小时又回落到 3.8%。固定每个地点的深度最多只能把 MAE 改善 0.324%，但按空间自适应分配深度，在 32 组里有 15 组能减少循环节点更新次数，纽约出租车在 0.2% 误差容限下能省近 50%。',
    },
    paper: 'https://arxiv.org/abs/2612.23966',
  },
  {
    id: '2612.24034',
    date: '2026-12-15',
    title: 'Think Silently, Zoom-In Out Loud: Hybrid Latent Reasoning for Long-Video Agents',
    authors: 'Ines Riahi, Abduljalil Radman, Jorma Laaksonen',
    venue: 'arXiv 2026',
    category: "Latent Reasoning",
    tags: ['hybrid-reasoning', 'latent-reasoning', 'video-agents', 'tool-use'],
    summary: {
      en: 'SilentZoom reasons hybrid: it writes out in text only the steps behind each zoom action and the decisive evidence, and carries the rest as latent states. Training trajectories label every reasoning sentence by role, and a sentence is moved to latent reasoning only when its role allows it and the base model predicts it with high confidence. After supervised fine-tuning and answer-only RL, it improves its base model by 11.1 points across seven long-video and video-reasoning benchmarks, and training on hybrid trajectories beats fully textual ones by 1.8 points when a small share of reasoning is latent.',
      zh: 'SilentZoom 采用混合式推理：只有触发 zoom 的步骤和关键证据用文字写出来，其余步骤留在潜在状态里。训练轨迹给每句推理标了角色，只有角色允许、且基座模型对该句预测置信度高时，才把它放进潜在推理。经过监督微调和只用答案做奖励的强化学习后，它在七个长视频与视频推理基准上比基座高 11.1 个点；当有一小部分推理走潜在时，混合轨迹训练也比全文本轨迹训练高 1.8 个点。',
    },
    paper: 'https://arxiv.org/abs/2612.24034',
  },
  {
    id: '2612.24410',
    date: '2026-12-15',
    title: 'Orthogonal Looped Transformer',
    authors: 'Zijie Yu, Teng Long, Yue Song',
    venue: 'arXiv 2026',
    category: "Architectures & Scaling",
    tags: ['residual-geometry', 'orthogonality', 'weight-sharing', 'throughput'],
    summary: {
      en: 'Orthogonal Looped Transformer constrains each attention and MLP update to be orthogonal to the hidden state entering that branch, so every loop writes into directions the current state does not already cover. At matched training tokens it lowers validation perplexity at 4 and 8 loops on four backbones from 81M to 330M parameters and at 8 loops it also improves mean five-shot accuracy over 11 downstream tasks on every backbone; with 4 loops it matches the perplexity of an 8-loop baseline while decoding 65 to 67% faster.',
      zh: 'Orthogonal Looped Transformer 约束每次注意力和 MLP 的更新都与进入该分支的隐藏状态正交，让每一圈写的都是当前状态尚未覆盖的方向。在相同训练 token 下，它在 81M–330M 的四个骨架上、4 圈和 8 圈时都降低验证困惑度；8 圈时，11 个下游任务的五样例平均准确率在每个骨架上也有提升；只跑 4 圈就能达到 8 圈基线的困惑度，解码速度快 65–67%。',
    },
    paper: 'https://arxiv.org/abs/2612.24410',
  },
  {
    id: '2612.24497',
    date: '2026-12-15',
    title: 'HelixLoop: Scaling Looped Transformers with Loop Transition Blocks',
    authors: 'Muhan Xiao, Shijian Li',
    venue: 'arXiv 2026',
    category: "Architectures & Scaling",
    tags: ['loop-transition', 'attention-residuals', 'passkey-recall', 'length-extrapolation'],
    summary: {
      en: 'HelixLoop keeps an intact standard-attention core between unshared prelude and coda layers, and adds a lightweight Loop Transition Block at each pass exit. Together with Attention Residuals that block forms a read-write dual stream: each pass increment and trajectory summary rescale the completed blocks and refine the final block while every entry stays individually readable, which costs no exact associative recall. In 140M and 370M pretraining it beats uniform looped baselines at comparable parameter counts and keeps 100% four-pass 2k Passkey recall; at 370M a 36-layer local variant nearly matches the strongest 48-layer ARLoop-SW baseline\'s validation loss while cutting FLOPs by 22.6%, KV cache by 25% and decode latency by 14.4%, and the authors find compact cores favour a recurrent boundary kernel while deeper cores are better served by local zero-state updates.',
      zh: 'HelixLoop 把一套完整的标准注意力核心夹在不共享的 prelude 和 coda 层之间，并在每一圈的出口加一个轻量的 Loop Transition Block。它和 Attention Residuals 一起构成读—写双流：用每一圈的增量和轨迹摘要去缩放已经写完的块、精修最后一块，同时保持每个条目单独可读，因此不会伤到精确联想回忆。140M 和 370M 预训练里它在参数量相当的情况下优于均匀循环基线，四圈 2k Passkey 召回保持 100%；370M 的 36 层局部变体验证损失几乎追平最强的 48 层 ARLoop-SW 基线，FLOPs 少 22.6%、KV 缓存少 25%、解码延迟低 14.4%。作者还发现核心较浅时循环边界核更好，核心较深时零状态的局部更新更划算、延迟更低。',
    },
    paper: 'https://arxiv.org/abs/2612.24497',
  },
  {
    id: '2612.24815',
    date: '2026-12-15',
    title: 'Don\'t Restart the Loop: Carrying State in Looped Diffusion Language Models',
    authors: 'Emmanouil Angelis et al.',
    venue: 'arXiv 2026',
    category: "Looped Vision, Diffusion & Multimodal",
    tags: ['diffusion-lm', 'hidden-state-carry', 'looped-transformer', 'gsm8k'],
    summary: {
      en: 'Looped diffusion language models iterate along two axes, denoising steps and loop iterations within each step, but only the partially unmasked sequence crosses between denoising steps: the final hidden states and predictions at still-masked positions, and the loop state, are thrown away. Carries pass that state on — horizontal carries forward hidden states or predictions, a vertical carry starts the next step\'s loop where the previous one ended. Comparing looped and non-looped models trained from scratch up to 1.3B parameters, looping improves likelihood and every downstream task, most of all math and reasoning; horizontal carries pay off when denoising steps are many, the vertical carry lets the model loop less, and together they give the best quality at lower cost per step on unconditional generation and GSM8K.',
      zh: '循环扩散语言模型沿两条轴迭代：去噪步数，以及每一步内部的循环圈数。但在标准形式里，去噪步之间只传递「已解掩码的部分序列」：仍在掩码位置的最终隐藏状态和预测、以及循环自身的状态都被丢掉了。Carries 把这些状态接续下去——水平 carry 传递最终隐藏状态或预测，垂直 carry 让下一步的循环从上一步结束处接着跑。作者从头训练最多 1.3B 参数的循环与非循环模型对比：循环提升似然和所有下游任务，数学与推理最明显；水平 carry 在去噪步数多时有用，垂直 carry 能让模型少跑循环，两者叠加在无条件生成和 GSM8K 上以更低的单步代价取得最好质量。',
    },
    paper: 'https://arxiv.org/abs/2612.24815',
  },
  {
    id: '2612.25599',
    date: '2026-12-15',
    title: 'Do Loops Count as Reasoning Steps? On the Nature of Recurrence in Pretrained Looped Language Models',
    authors: 'Siqi Zhu et al.',
    venue: 'arXiv 2026',
    category: "Training & Analysis",
    tags: ['loop-dynamics', 'next-token-refinement', 'speculative-decoding', 'kv-sharing'],
    summary: {
      en: 'Examines what one loop actually computes in pretrained looped language models by tracking next-token predictions and hidden states after each loop and intervening on them. Loops are not one-to-one with reasoning steps: a later loop keeps the top-ranked token and raises its probability for 42% to 68% of generated tokens while replacing it for only 3% to 22%, and the most likely next token stabilises whether the hidden state converges, drifts or cycles. Reasoning accuracy saturates near the default loop count, late loops still build representations for later tokens that non-looped models build in early layers, and at matched compute extending a chain of thought raises accuracy more than adding loops — though recurrence still helps when reasoning length is constrained and yields fewer tokens at equal accuracy. Because predictions stabilise early, speculative decoding from early loops cuts latency and cross-loop KV sharing raises throughput under a memory limit.',
      zh: '文章考察预训练循环语言模型里每一圈到底算出了什么：逐圈观察 next-token 预测与隐藏状态，并对隐藏状态做干预。结论是循环和推理步并非一一对应——后一圈更多是在精修已有预测：在生成的所有 token 里，它保留概率最高的那个 token 并提升其概率的比例是 42%–68%，真正换掉它的只有 3%–22%；而最可能的下一个 token 无论隐藏状态是收敛、漂移还是成环，最终都会稳定下来。推理准确率在默认循环数附近就饱和；靠后的循环仍在为后面的 token 构造表示，而非循环模型在浅层就完成了这件事；等算力下延长思维链比增加循环更能提高准确率，但在限制推理长度时循环依然有效，并且能以更少的 token 达到同样准确率。预测提早稳定还带来两点工程收益：从浅层循环做投机解码降低延迟，跨循环共享 KV 在显存受限时提高吞吐。',
    },
    paper: 'https://arxiv.org/abs/2612.25599',
  },
  {
    id: '2612.26055',
    date: '2026-12-16',
    title: 'Beyond Stability: Attention-to-MLP Interaction in Infinite-Depth Transformers',
    authors: 'Zihan Yao, Ruoyu Wu, Tianxiang Gao',
    venue: 'arXiv 2026',
    category: "Foundations & Theory",
    tags: ['infinite-depth', 'residual-scaling', 'mup', 'attention-mlp-interaction'],
    summary: {
      en: 'The depth scaling that stabilises residual accumulation can make the attention-to-MLP interaction vanish as depth grows, even though the architecture itself stays sequential. Under Depth-μP and CompleteP residual scalings the authors control representation moments and weight-reuse responses jointly and give sufficient stability conditions under which the interaction coefficient stays order one independently of the residual scaling, while the standard tied choice decays as L^-1/2 for Depth-μP and L^-1 for CompleteP. Experiments confirm the predicted depth trends, show independent coefficients retain interaction and improve learning, and find that input-dependent gates help further, with signed SiLU and linear gates outperforming positive-only sigmoid gates.',
      zh: '用来稳定残差累积的深度缩放，会在深度增大时让「注意力输出送入 MLP」这条交互消失，尽管架构本身仍然是顺序执行的。作者在 Depth-μP 和 CompleteP 两种残差缩放下，同时控制表示矩和权重复用响应，给出使交互系数与残差缩放无关、保持 O(1) 的充分稳定条件；而在标准的绑定取法下，该交互按 L^-1/2（Depth-μP）和 L^-1（CompleteP）衰减。实验验证了预测的深度趋势，说明独立系数能保住交互并改善学习；输入相关的门还能进一步提升，其中带符号的 SiLU 和线性门优于只取正的 sigmoid 门。',
    },
    paper: 'https://arxiv.org/abs/2612.26055',
  },
  {
    id: '2612.26220',
    date: '2026-12-16',
    title: 'Rethinking Latent Reasoning Methods: Latent Reasoning LLMs Have Not Taken Advantage of Token Continuity',
    authors: 'Zhi Zheng, Wei Liu, Wee Sun Lee',
    venue: 'arXiv 2026',
    category: "Latent Reasoning",
    tags: ['latent-reasoning', 'vector-quantization', 'codebook-collapse', 'inference-efficiency'],
    summary: {
      en: 'Tests whether latent reasoning methods use the continuity of their latent states by forcing each state through a small position-specific vector-quantization codebook, on CODI, Coconut and SIM-CoT-supervised variants. The codebooks collapse almost immediately to a single active vector per position, so every input receives the same latent tokens, yet the quantized models keep most of the accuracy (41.56 vs 41.94 average for CODI on Llama-3.2-1B, within 0.7 points on three other backbones); collapse survives standard anti-collapse remedies and larger codebooks bring no monotonic benefit. The latent rollout matters during training rather than as an input-dependent channel at inference, which yields Q-Latent: injecting the learned states as a deterministic prefix instead of rolling them out reproduces accuracy exactly at 0.67× end-to-end time on Llama-3.2-1B.',
      zh: '作者检验潜在推理方法是否真的用到了潜在状态的连续性：在 CODI、Coconut 以及 SIM-CoT 监督的变体上，让每个潜在状态都经过一个小的、按位置区分的向量量化码本。码本几乎立刻塌缩为每个位置只剩一个活跃向量，也就是所有输入拿到同样的潜在 token，但量化后的模型仍保留了大部分准确率——Llama-3.2-1B 上 CODI 平均 41.56 对 41.94，另外三个骨架也都在 0.7 个点以内；常规的反塌缩手段无效，码本变大也不单调更好。潜在 rollout 的作用在训练阶段，而不是推理时依赖输入的通道，由此得到 Q-Latent：对已确认塌缩的检查点，把学到的状态作为固定前缀直接注入、不再循环展开，Llama-3.2-1B 上准确率完全相同，端到端耗时降到 0.67 倍。',
    },
    paper: 'https://arxiv.org/abs/2612.26220',
  },
  {
    id: '2612.26327',
    date: '2026-12-16',
    title: 'Structural Limits of Parallel Search in Continuous Chain-of-Thought',
    authors: 'Dinh Minh Hai, Pham Tien Kha',
    venue: 'arXiv 2026',
    category: "Foundations & Theory",
    tags: ['latent-reasoning', 'expressivity', 'attention-interference', 'theory'],
    summary: {
      en: 'A unified theory of single-vector continuous-thought recurrence that reconciles constructive proofs of parallel search with empirical reports of single-threaded collapse. It identifies two walls: a geometric capacity ceiling of order d/ln n with absorbing false positives, and three coupled laws of the column-centred bilinear attention operator. Law I gives a shift-invariant coverage–interference conservation showing H heads with Hh = d cannot remove interference whenever the vocabulary exceeds d + H; Law II bounds the effective support k_eff/k by e^{-c²} on uniform spherical codes and closes the softmax filtering window under bounded kurtosis; Law III shows that once the vocabulary exceeds h + 1, answer-level supervision drives β(t) to infinity and k_eff(t) to 1, full-frontier supervision stalls at a finite Pareto equilibrium, and bypassing condensation through depth needs L = Ω(k) serial peeling layers. Measurements on shortcut-free graphs, permuted-label ProsQA and pretrained Pythia and Qwen2.5 models (r_eff between 15 and 24) match all three laws.',
      zh: '文章给单向量连续思维循环一个统一理论，调停「构造性证明说能做并行广度优先搜索」与「实证说塌缩成单线程」这两派结论。它指出两道墙：量级为 d/ln n 的几何容量上限（并带吸收性误报），以及中心化双线性注意力算子的三条耦合定律。定律一给出平移不变的覆盖—干扰守恒律，说明当词表大于 d + H 时 H 个头（Hh = d）也消不掉干扰；定律二在均匀球面码上把有效支撑比 k_eff/k 界在 e^{-c²}，并在有界峰度下封住 softmax 过滤窗口；定律三说明词表一旦大于 h + 1，答案级监督会把 β(t) 推到无穷、k_eff(t) 压到 1，全前沿监督则停在有限帕累托均衡，想用深度绕开凝聚需要 L = Ω(k) 个串行剥离层。无捷径图、置换标签的 ProsQA 以及 Pythia、Qwen2.5（r_eff 在 15–24 之间）的实测与这三条定律都吻合。',
    },
    paper: 'https://arxiv.org/abs/2612.26327',
  },
  {
    id: '2612.26350',
    date: '2026-12-16',
    title: 'LoopFlash: Multi-Token Self-Drafting and History Reuse for Looped Language Models',
    authors: 'Wenshuai Yao et al.',
    venue: 'arXiv 2026',
    category: "Systems & Applications",
    tags: ['speculative-decoding', 'self-drafting', 'history-reuse', 'looped-lm'],
    summary: {
      en: 'LoopFlash is a self-speculative decoder for looped language models that applies trained low-rank adapters only at temporary noise positions, so the target model\'s own shallow loops predict several future tokens in parallel; when a suffix repeats, it instead copies that suffix\'s earlier continuation from the request history. The frozen target verifies both kinds of draft at full depth. On Ouro-1.4B with no history match the shallow drafter predicts on average 4.56 consecutive tokens beyond the first prediction, out of seven additional tokens, and across five models and five benchmarks LoopFlash reaches geometric-mean speedups of 5.56–13.24× over greedy autoregression and 2.03–2.51× over the dual-proposal LoopSpec.',
      zh: 'LoopFlash 是循环语言模型的自投机解码器：只在临时噪声位置启用训练好的低秩适配器，让目标模型自己的浅层循环并行预测多个未来 token；如果后缀在请求历史里重复出现过，就直接复制它上次的后续。冻结的目标模型在完整深度上校验这两类草稿。在没有历史匹配的 Ouro-1.4B 上，浅层草稿器在首个预测之外平均还能连续猜对 4.56 个 token（总共有 7 个额外位置可选）；在五个模型、五个基准上几何平均加速为贪心自回归的 5.56–13.24 倍，双提议的 LoopSpec 的 2.03–2.51 倍。',
    },
    paper: 'https://arxiv.org/abs/2612.26350',
  },
  {
    id: '2612.26528',
    date: '2026-12-16',
    title: 'SinkLoop: Aligned Shallow-Prefill KV Reuse for Long-Context Recurrent-Depth Language Models',
    authors: 'Zuowei Zhang et al.',
    venue: 'arXiv 2026',
    category: "Systems & Applications",
    tags: ['kv-cache', 'long-context', 'prefill', 'attention-sink'],
    summary: {
      en: 'Prefilling a long context with only a shallow loop and substituting cheap approximations for the deeper loops fails for a specific reason: aligned shallow keys displace the attention sink, draining the first position\'s attention mass 21× and spilling it onto neighbouring positions. SinkLoop pins the first four positions at full depth, maps the remaining background KV to deeper loops with a per-head pre-RoPE scale-and-shift applied inside a three-block Triton kernel and never materialised, and lazily deepens only the 10% of tokens the question attends to. On Ouro-1.4B/2.6B/2.6B-Thinking and Huginn-3.5B it removes 63–68% of prefix KV and prefill FLOPs, matches full-depth LongBench multi-hop F1 within paired 95% confidence intervals, beats shallow copying by up to 22.5 points on 8K variable tracking, and serves 4× more concurrent 8K requests than full-depth inference on one 40 GB GPU; the authors also locate a copy-compatibility boundary at a relative key drift of 0.24–0.27 shared by all four models.',
      zh: '长上下文预填充只跑浅层循环、用便宜近似替代深层循环，之所以失效有具体原因：对齐后的浅层 key 会把注意力汇（attention sink）顶开，第一个位置的注意力质量被抽走 21 倍并溢到相邻位置。SinkLoop 把前四个位置固定在完整深度，其余背景 KV 用逐头、RoPE 之前的缩放加平移映射到深层循环——这步在一个三块 Triton kernel 里即时计算，不落地存储——再按需只给问题真正关注的 10% token 加深。在 Ouro-1.4B/2.6B/2.6B-Thinking 和 Huginn-3.5B 上，它省掉 63–68% 的前缀 KV 和预填充 FLOPs，LongBench 多跳 F1 在配对 95% 置信区间内与完整深度持平，8K 变量追踪比浅层复制高最多 22.5 个点，单张 40 GB GPU 上并发 8K 请求数是完整深度的 4 倍。作者还测出四个模型共有的复制兼容边界：相对 key 漂移在 0.24–0.27 之间。',
    },
    paper: 'https://arxiv.org/abs/2612.26528',
  },
  {
    id: '2612.26865',
    date: '2026-12-16',
    title: 'Trading Loops for Layers: Distilling Recurrent-Depth Transformers into Feed-Forward Students',
    authors: 'James O\' Neill, Fergal Reid',
    venue: 'arXiv 2026',
    category: "Training & Analysis",
    tags: ['distillation', 'recurrent-depth', 'feed-forward-student', 'lora'],
    summary: {
      en: 'Pushes the trade in the other direction: unroll t loops of a pretrained looped model into t untied copies of its block, an ordinary feed-forward transformer with the same layer evaluations as the teacher at t loops, and train it towards the teacher\'s full-loop behaviour with a rank-32 adapter per block fitted on gold-labelled multiple-choice data and merged at scale 0.7. When the copy cannot reproduce the teacher, as for Ouro beyond one loop, the student is first distilled on a few billion tokens. The authors show that if per-loop updates shrink at rate ρ the teacher\'s output at t loops is within O(ρ^{2t}) nats per token of any larger loop count, so student depth need not grow with loops replaced (ρ ≈ 0.85 for Huginn). Ouro-1.4B students with 24 and 48 layers beat the teacher at the same number of layer evaluations by 11.1 and 3.3 points; Huginn-3.5B students beat it by 6.7 to 10.5 points on six multiple-choice tasks; a 12-step student trained label-free on a 32-step teacher\'s outputs matches the teacher at 32 steps, while a looped control with one shared adapter of the same size falls 2.9 points behind at 12 steps.',
      zh: '把交易倒过来做：把训练好的循环模型展开 t 圈，变成 t 份不共享的块拷贝（层计算量与原模型跑 t 圈相同的前馈 Transformer），再用每个块一个 rank-32 适配器、在带标注的单选题数据上朝教师的全循环行为训练，最后按 0.7 的系数并回权重；一旦拷贝复现不了教师（比如 Ouro 超过一圈时），先用几十亿 token 蒸馏一遍。作者证明：若每圈更新以速率 ρ 收缩，t 圈时的输出与任何更大圈数的输出相差不超过 O(ρ^{2t}) nat/token，所以学生所需深度不随被替代的循环数增长（Huginn 测得 ρ≈0.85）。Ouro-1.4B 的 24 层和 48 层学生在相同层计算量下分别高出教师 11.1 和 3.3 个点，72 层学生追平教师跑三圈和四圈；Huginn-3.5B 的学生在六个单选题任务上高出 6.7–10.5 个点；不看标签、只用 32 步教师的输出训练出的 12 步学生就能追平 32 步的教师，而同等大小的单共享适配器循环对照在第 12 步落后 2.9 个点。',
    },
    paper: 'https://arxiv.org/abs/2612.26865',
  },
  {
    id: '2612.26922',
    date: '2026-12-16',
    title: 'On Second Thought: Refusal Recovery in Looped Language Models',
    authors: 'Alan Đurđević et al.',
    venue: 'arXiv 2026',
    category: "Safety & Monitoring",
    tags: ['refusal', 'neuron-attack', 'looped-lm', 'safety'],
    summary: {
      en: 'Extends neuron-level attacks to looped language models by building a shared safety template, a compact set of refusal-related neurons aggregated across loops, and uses it to study safety at the level of neurons, layers and loops. Targeting only 0.8% of MLP neurons reaches attack success rates of about 82%, and despite parameter sharing safety neurons differ substantially across loops in most evaluated models; later loops can also recover refusal behaviour after interventions in earlier loops. A targeted first-loop attack avoids that recovery and raises attack success by 35.9 to 57.7 percentage points in four of five configurations, with models using a re-read design proving more stable.',
      zh: '作者把神经元级攻击推广到循环语言模型：构造跨循环聚合的「共享安全模板」，即一小组与拒绝有关的安全神经元，用它分别在神经元、层和循环三个层面分析安全性。只动 0.8% 的 MLP 神经元就能把攻击成功率做到约 82%；而且尽管参数共享，多数被测模型的安全神经元在各循环间差别很大，靠后的循环还能在早期循环被干预后把拒绝行为恢复回来。针对第一圈下手可以绕开这种恢复，在五组配置中的四组把攻击成功率提高 35.9 到 57.7 个百分点；采用 re-read 设计的模型更稳定。',
    },
    paper: 'https://arxiv.org/abs/2612.26922',
  },
  {
    id: '2612.28061',
    date: '2026-12-17',
    title: 'GenLoop: Adaptive Looped Diffusion Transformer for Video Generation',
    authors: 'Shuyao Shang et al.',
    venue: 'arXiv 2026',
    category: 'Looped Vision, Diffusion & Multimodal',
    tags: ['video-generation', 'loop-routing', 'distillation'],
    summary: {
      en: 'GenLoop trains a video diffusion Transformer to denoise at several exit depths. A router uses the current video representation and the history of earlier denoising steps to choose how often to repeat the shared block at each step.',
      zh: 'GenLoop 先用蒸馏让视频扩散模型在不同循环深度都能去噪。生成时，路由器结合当前视频表征和此前的去噪过程，逐步决定共享模块要执行几次。',
    },
    paper: 'https://arxiv.org/abs/2612.28061',
  },
  {
    id: '2612.28220',
    date: '2026-12-17',
    title: 'SelfLoop-RL: Separating Accuracy Gains from Token Savings in Looped Language Models',
    authors: 'Ming Xu et al.',
    venue: 'arXiv 2026',
    category: 'Training & Analysis',
    tags: ['reinforcement-learning', 'ouro', 'token-budget'],
    summary: {
      en: 'SelfLoop-RL rewards shorter correct solutions at a fixed loop count. On MATH-500 with a 4,096-token budget, 390 problems accounted for 72% of the tokens Ouro-2.6B saved. Almost all of the accuracy gain came from the other 110.',
      zh: 'SelfLoop-RL 在循环次数固定时奖励更短的正确解答。在 MATH-500 上，每题最多生成 4,096 个 token 时，Ouro-2.6B 省下的 token 有 72% 来自其中 390 道题，准确率的提升则几乎都来自另外 110 道题。',
    },
    paper: 'https://arxiv.org/abs/2612.28220',
    code: 'https://github.com/shibing624/selfloop-rl',
  },
  {
    id: '2612.28420',
    date: '2026-12-17',
    title: 'OptLoop: Joint Step-and-Loop Allocation for Looped Diffusion Transformers',
    authors: 'Jin Li, Yueye Yang, Tao Chen, Saikun Sun, Chenhui Wu',
    venue: 'arXiv 2026',
    category: 'Looped Vision, Diffusion & Multimodal',
    tags: ['diffusion', 'inference-scheduling', 'adaptive-depth'],
    summary: {
      en: 'OptLoop profiles the cost and error of two ways to accelerate a looped diffusion Transformer. Its offline schedule chooses when to reuse a previous velocity estimate and how many times to run the shared block on the remaining steps.',
      zh: '扩散采样既可以沿用上一步的速度估计，也可以少跑几轮共享模块。OptLoop 先测量两种做法的耗时和误差，再离线求出哪些步可以跳过、保留的每一步该循环几次。',
    },
    paper: 'https://arxiv.org/abs/2612.28420',
  },
  {
    id: '2612.30129',
    date: '2026-12-18',
    title: 'Depth Is a Privacy Surface: Auditing, Unlearning, and Controlling Privacy in Looped Language Models',
    authors: 'Mingchen Li, Xufeng Yang, Zifan Peng',
    venue: 'arXiv 2026',
    category: 'Safety & Monitoring',
    tags: ['privacy', 'unlearning', 'early-exit'],
    summary: {
      en: 'On 273 risky prompts, early exit led Ouro to answer 14 to 37 requests it would have refused at full depth. The count varied with model size and scoring method but fell to at most two when flagged prompts ran to full depth.',
      zh: '研究者用 273 条高风险请求测试 Ouro。开启提前退出后，有 14 至 37 条原本会被拒绝的请求得到了回答，具体数量随模型大小和拒答判定方式而异。对检测器标记的请求执行全部轮次后，这类情况最多只剩两条。',
    },
    paper: 'https://arxiv.org/abs/2612.30129',
    code: 'https://github.com/FatShion-FTD/Depth-Is-a-Privacy-Surface',
  },
  {
    id: '2612.31836',
    date: '2026-12-19',
    title: 'Latent-R1: Learning Efficient Hybrid Reasoning with Discrete Latent Codes',
    authors: 'Minghan Wang et al.',
    venue: 'arXiv 2026',
    category: 'Broader Latent Reasoning',
    tags: ['discrete-latents', 'hybrid-reasoning', 'autoregressive'],
    summary: {
      en: 'Latent-R1 learns a vocabulary of discrete codes for intermediate reasoning. The model can interleave these codes with ordinary text during autoregressive generation, so a single solution can compress some steps and spell out others.',
      zh: 'Latent-R1 把部分中间推理压缩成离散编码。模型在同一条解答里可以交替生成编码和文字，既能简写部分步骤，也能用自然语言展开其他步骤。',
    },
    paper: 'https://arxiv.org/abs/2612.31836',
  },
  {
    id: '2612.32117',
    date: '2026-12-19',
    title: 'Loop.xpu: Efficient Looped Language Model Inference on Heterogeneous Mobile SoCs',
    authors: 'Hailong Zou et al.',
    venue: 'arXiv 2026',
    category: 'Systems & Applications',
    tags: ['mobile-inference', 'speculative-decoding', 'kv-cache'],
    summary: {
      en: 'On a phone, verifying more draft tokens can make each decoding step slower. Loop.xpu adjusts the draft budget to measured NPU costs and recent verification results, shares memory across branches, and uses the GPU to rank cache blocks for sparse attention.',
      zh: '在手机上，一次验证更多草稿 token 也会提高单步开销。Loop.xpu 结合 NPU 的实际耗时和近期验证结果调整草稿长度，让多条分支共用内存，并用 GPU 为稀疏注意力筛选 KV 缓存块。',
    },
    paper: 'https://arxiv.org/abs/2612.32117',
  },
  {
    id: '2612.32176',
    date: '2026-12-19',
    title: 'DISA: A Depth-Indexed Safety Audit for Looped Language Models',
    authors: 'Zesheng Shi, Yuxuan Zhou',
    venue: 'arXiv 2026',
    category: 'Safety & Monitoring',
    tags: ['safety-monitoring', 'probing', 'recurrent-depth'],
    summary: {
      en: 'DISA tracks refusal signals across passes in three families of looped models. In one experiment, an intervention made refusal more likely given a fixed response prefix, yet the model produced more unsafe answers when generating freely.',
      zh: 'DISA 在三类循环模型中逐轮追踪拒答信号。一次干预后，给定相同的回复前缀时，模型更倾向于拒答，但让它自行生成完整回复时，不安全的回答反而增多了。',
    },
    paper: 'https://arxiv.org/abs/2612.32176',
  },
  {
    id: '2612.32260',
    date: '2026-12-19',
    title: 'Depth-Shallow Alignment: Diagnosing Safety Blind Spots in Recurrent-Depth Models',
    authors: 'Zesheng Shi, Yuxuan Zhou',
    venue: 'arXiv 2026',
    category: 'Safety & Monitoring',
    tags: ['alignment', 'dpo', 'variable-depth'],
    summary: {
      en: 'Preference training at selected depths can leave the first exit poorly aligned. LoopSafeDPO combines preference and response-level supervision at every depth and evaluates both unsafe answers and refusals of benign requests.',
      zh: '只在部分深度做偏好训练，最浅的出口仍容易给出不安全的回答。LoopSafeDPO 在每一轮都引入偏好学习和整段回复的安全监督，同时考察模型是否会回答危险请求，或误拒正常请求。',
    },
    paper: 'https://arxiv.org/abs/2612.32260',
  },
  {
    id: '2612.32448',
    date: '2026-12-19',
    title: 'Reasoning under a cover text: the "last-loop" memory of a looped transformer can make its chain of thought silent about its computation',
    authors: 'Marine Cases-Thomas',
    venue: 'arXiv 2026',
    category: 'Safety & Monitoring',
    tags: ['kv-cache', 'chain-of-thought', 'interpretability'],
    summary: {
      en: 'In a modified Dory model, each new token reads the final loop states of previous tokens. On arithmetic programs, intermediate values remain recoverable from those states even when the model must emit an unrelated passage.',
      zh: '改造后的 Dory 让每个新 token 读取此前各位置最后一轮的状态。即使要求模型输出一段与算术题无关的文字，研究者仍能从这些位置的隐状态中读出中间计算结果。',
    },
    paper: 'https://arxiv.org/abs/2612.32448',
  },
  {
    id: '2612.32628',
    date: '2026-12-19',
    title: 'Beyond Recursion Depth: Understanding and Learning Update Strength in Token-Routed Recursive Transformers',
    authors: 'Yihao Fang, Boxing Chen',
    venue: 'arXiv 2026',
    category: 'Adaptive Compute',
    tags: ['mixture-of-recursions', 'residual-gating', 'token-routing'],
    summary: {
      en: 'Routing determines how often a token revisits a layer. The authors add residual gates to control how far each visit moves its representation. Starting the extra passes at the identity improves validation loss over full updates in their Mixture-of-Recursions experiments.',
      zh: '在 Mixture-of-Recursions 中，路由器决定每个 token 回到共享层几次，新增的残差门则决定每次更新多大。让额外轮次从恒等映射开始学习，比每轮都做全量更新得到更低的验证损失。',
    },
    paper: 'https://arxiv.org/abs/2612.32628',
  },
  {
    id: '2612.33003',
    date: '2026-12-20',
    title: 'Expanding Language Models: An Alternative Path for Test-Time Scaling',
    authors: 'Siddhartha Datta, Ashton Anderson, Richard Zemel',
    venue: 'arXiv 2026',
    category: 'Adaptive Compute',
    tags: ['adaptive-depth', 'routing', 'weight-generation'],
    summary: {
      en: 'Expanding Language Models add a shared layer that generates weights for extra computation between existing layers. A router decides how often each token revisits this module, so successive updates can use different weights.',
      zh: '模型在原有层之间插入一个共享模块，由它生成额外计算层的权重。路由器决定每个 token 要调用几次这个模块，因此不同轮次可以用不同的权重更新表征。',
    },
    paper: 'https://arxiv.org/abs/2612.33003',
  },
  {
    id: '2612.33353',
    date: '2026-12-20',
    title: 'Pipelining the Loop Lattice: Exact Block-Speculative Decoding for Looped Language Models',
    authors: 'Runguo Li, Zixiang Ni',
    venue: 'arXiv 2026',
    category: 'Systems & Applications',
    tags: ['speculative-decoding', 'pipelining', 'ouro'],
    summary: {
      en: 'LoopLattice overlaps drafting with verification across loop depths. Intermediate stages can correct tentative tokens, but only the final stage commits them in order. In exact arithmetic this preserves the output of greedy decoding.',
      zh: 'LoopLattice 让浅层起草和深层验证并行进行。中间各轮可以修订候选 token，只有最后一轮按顺序确认输出。在精确算术下，这样得到的序列与逐个 token 贪心解码一致。',
    },
    paper: 'https://arxiv.org/abs/2612.33353',
  },
  {
    id: '2612.33405',
    date: '2026-12-20',
    title: 'When Looping Breaks Benign Overfitting: Spectral Sharpening and Statistical Overthinking in Looped Transformers',
    authors: 'Haonan Xiao, Chunlin Li',
    venue: 'arXiv 2026',
    category: 'Foundations & Theory',
    tags: ['overthinking', 'in-context-learning', 'generalization'],
    summary: {
      en: 'Even a stable recurrent state can yield worse predictions with more loops. In linear in-context regression, the authors show how training at two passes can suppress weak spectral directions that would otherwise absorb label noise at greater test depth.',
      zh: '循环状态保持稳定，增加推理轮数却仍可能让预测变差。在线性上下文回归中，作者证明，训练时循环两轮可能抑制协方差矩阵中小特征值对应的方向。测试时继续循环，模型便更容易拟合标签噪声。',
    },
    paper: 'https://arxiv.org/abs/2612.33405',
    code: 'https://github.com/haonan-xiao/looped-overthinking',
  },
  {
    id: '2612.33832',
    date: '2026-12-21',
    title: 'Learning When to Stop: Adaptive Depth for Spatial Gene Expression Prediction from Histology',
    authors: 'Koushik Howlader, Tirtho Roy, Md Tauhidul Islam, Wei Le',
    venue: 'arXiv 2026',
    category: 'Looped Vision, Diffusion & Multimodal',
    tags: ['histology', 'adaptive-depth', 'spatial-attention'],
    summary: {
      en: 'ADePT predicts gene expression from tissue images by repeatedly combining local features with a summary of the slide. A spot can stop updating while its representation remains available to neighboring spots that need more passes.',
      zh: 'ADePT 用共享的 Transformer 模块反复融合邻近区域的特征和整张病理切片的信息，预测各位置的基因表达。某个位置停止更新后，仍在计算的邻居可以继续读取它的表征。',
    },
    paper: 'https://arxiv.org/abs/2612.33832',
  },
  {
    id: '2612.34239',
    date: '2026-12-21',
    title: 'Where Does Capability Go? Decomposing the Cost of Compressing LLMs into Recurrent-Depth Students',
    authors: 'Da-Yi Wu, Xuyang Wu',
    venue: 'arXiv 2026',
    category: 'Training & Analysis',
    tags: ['distillation', 'compression', 'weight-sharing'],
    summary: {
      en: 'Progressive Fold Compression turns a group of Qwen3 middle layers into a recurrent block. A sequence of controlled comparisons separates the effects of distillation, fewer stored parameters, and fewer layer evaluations on the student\'s performance.',
      zh: '作者将 Qwen3 的部分中间层折叠成循环模块。通过逐项改变训练方法、参数共享方式和实际执行的层数，分别估计蒸馏、参数压缩和深度缩减造成的性能损失。',
    },
    paper: 'https://arxiv.org/abs/2612.34239',
  },
  {
    id: '2612.34918',
    date: '2026-12-21',
    title: 'Enabling DRAM- and Energy-Efficient Pipelined Self-Speculative Decoding of Looped Transformers on an Edge GPU',
    authors: 'Stef Cuyckens, Robin Geens, Chao Fang, Marian Verhelst',
    venue: 'arXiv 2026',
    category: 'Systems & Applications',
    tags: ['shared-kv', 'edge-inference', 'speculative-decoding'],
    summary: {
      en: 'Sharing weights across loops still leaves a separate KV cache for each pass. The authors fine-tune four models to use one cache, then measure how selective cache reads and energy-aware drafting affect memory demand and energy per accepted token on a Jetson AGX Thor.',
      zh: '共享权重后，各轮单独保存的 KV 缓存仍会占用大量内存。作者微调四个模型，让各轮共用一份缓存，再在 Jetson AGX Thor 上测量选择性读取和按能耗调整草稿长度能节省多少内存与电量。',
    },
    paper: 'https://arxiv.org/abs/2612.34918',
  },
  {
    id: '2612.35043',
    date: '2026-12-21',
    title: 'The Depth Tax: How Looped Language Models Spend Recurrence Across Languages',
    authors: 'Harshitha Chollangi, Sri Surya Sameer Vaddhiparthy, SVSLN Surya Suhas Vaddhiparthy',
    venue: 'arXiv 2026',
    category: 'Adaptive Compute',
    tags: ['multilingual', 'early-exit', 'calibration'],
    summary: {
      en: 'In a study of 29 languages, Huginn reached 90% of its full reduction in prediction loss after six passes in English but needed twelve in Zulu. Language-specific exit thresholds narrowed the gap between language groups.',
      zh: '作者比较了 Huginn 在 29 种语言上的表现。以跑满 32 轮时预测损失的总降幅为基准，英语到第 6 轮就达到九成，祖鲁语则要到第 12 轮。按语言分别校准退出阈值可以缩小这种收益差距。',
    },
    paper: 'https://arxiv.org/abs/2612.35043',
  },
  {
    id: '2612.35102',
    date: '2026-12-21',
    title: 'Post-Training Loops Work in Hybrid LLMs',
    authors: 'Binghui Xie et al.',
    venue: 'arXiv 2026',
    category: 'Architectures & Scaling',
    tags: ['post-training', 'hybrid-models', 'layer-looping'],
    summary: {
      en: 'A gate connects two passes through the middle layers of pretrained hybrid models while the outer layers stay frozen. At a fixed length of 1,024 thinking tokens, the two-pass models solve more math and science problems than matched single-pass models.',
      zh: '作者冻结两个预训练混合模型的首尾层，让中间层连续执行两次，并用门控控制两轮之间传递的信息。在思考长度同为 1,024 个 token 时，两轮模型能答对更多数学和科学问题。',
    },
    paper: 'https://arxiv.org/abs/2612.35102',
  },
  {
    id: '2612.35476',
    date: '2026-12-21',
    title: 'When the Model Holds the Scalpel: Breaking and Locking LLM Alignment in Weight Space',
    authors: 'Baiyang Dai, Yuanda Xu',
    venue: 'arXiv 2026',
    category: 'Safety & Monitoring',
    tags: ['safety', 'weight-sharing', 'recurrent-depth'],
    summary: {
      en: 'The authors compare the effects of weight edits on safety alignment in conventional and looped Transformers. On two looped models, the effects of changing a shared block accumulate as the number of passes increases, making evaluation at a single depth incomplete.',
      zh: '作者对比了权重变化对普通模型和循环模型安全行为的影响。在受测的两个循环模型上，同一处权重变化的影响会随共享模块反复执行而累积，只测一个深度容易漏掉这种差异。',
    },
    paper: 'https://arxiv.org/abs/2612.35476',
    code: 'https://github.com/xuyd16shenqi/wsp-safety',
  },
  {
    id: '2612.35519',
    date: '2026-12-21',
    title: 'OmegaLoop: Towards Scalable Deep Looping in Language Models',
    authors: 'Jingbo Zhou et al.',
    venue: 'arXiv 2026',
    category: 'Architectures & Scaling',
    tags: ['cross-loop-residuals', 'moe', 'speculative-decoding'],
    summary: {
      en: 'OmegaLoop extends the residual stream across passes and trains several loop depths in each batch. Its decoder uses shallow passes to check proposed tokens early, so the next draft can incorporate corrections before the deepest pass finishes.',
      zh: 'OmegaLoop 将残差连接延伸到相邻循环之间，并在每个训练批次监督多个深度。解码时，浅层循环先检查候选 token，后续起草时就能用上浅层的验证结果。',
    },
    paper: 'https://arxiv.org/abs/2612.35519',
  },
  {
    id: '2612.36998',
    date: '2026-12-22',
    title: 'Looping Can Improve LLM Self-Assessment',
    authors: 'Shiyu Ni, Minghao Tang, Sunhao Dai, Jiafeng Guo, Keping Bi',
    venue: 'arXiv 2026',
    category: 'Training & Analysis',
    tags: ['calibration', 'confidence', 'recurrent-depth'],
    summary: {
      en: 'The authors vary recurrent depth and the length of written reasoning separately in Inkling 2 Mini. Extra passes tend to lower confidence on wrong answers, whereas longer written explanations can raise confidence on both right and wrong answers.',
      zh: '作者分别改变 Inkling 2 Mini 的循环深度和文字推理长度。多跑几轮主要会降低模型对错误答案的置信度，而把推理过程写得更长，可能让模型对正确和错误答案都更有把握。',
    },
    paper: 'https://arxiv.org/abs/2612.36998',
    code: 'https://github.com/Trustworthy-Information-Access/LoopConf',
  },
  {
    id: '2612.37273',
    date: '2026-12-22',
    title: 'LatentTrack: Structured Latent Reasoning for Embodied Visual Tracking',
    authors: 'Yuan Tang, Kaiwen Zhang, Chonglin Sun, Haibo Yang',
    venue: 'arXiv 2026',
    category: 'Broader Latent Reasoning',
    tags: ['visual-tracking', 'latent-cot', 'embodied-reasoning'],
    summary: {
      en: 'LatentTrack represents the scene, target history, tracking progress, and action choice with four successive hidden states. Feeding each state back into the model lets a robot predict a path without generating a textual account of every decision.',
      zh: 'LatentTrack 用四个依次生成的隐状态分别表示场景、目标历史、跟踪进度和动作选择。每一步的状态都反馈给模型，机器人据此预测行进路线，省去逐步生成文字说明的开销。',
    },
    paper: 'https://arxiv.org/abs/2612.37273',
    project: 'https://tangyuan96.github.io/LatentTrack_project_page/',
  },
  {
    id: '2612.37545',
    date: '2026-12-22',
    title: 'Basil 1B: Building a Reasoning Diffusion Language Model with Resource-Efficient Training',
    authors: 'Andrea Miele et al.',
    venue: 'arXiv 2026',
    category: 'Architectures & Scaling',
    tags: ['diffusion-lm', 'layer-looping', 'self-conditioning'],
    summary: {
      en: 'Basil separates two kinds of repetition in a block diffusion language model. Within a denoising step it reuses the middle Transformer layers. Between steps it feeds back an earlier prediction to refine the same block of 32 tokens.',
      zh: 'Basil 在两个层面复用计算。每个去噪步内，它反复执行中间的 Transformer 层。相邻去噪步之间，它又把前一步的预测作为条件，继续修正同一组 32 个 token。',
    },
    paper: 'https://arxiv.org/abs/2612.37545',
    code: 'https://github.com/Rhine-AI-Lab/basil',
    project: 'https://basil.rhinelab.ai/',
  },
  {
    id: '2612.37755',
    date: '2026-12-22',
    title: 'ConvNets Beat Transformers in Parameter-Matched Looped Vision Models',
    authors: 'Chaohao Yang, Jin Hong Moon, Anand Bhattad',
    venue: 'arXiv 2026',
    category: 'Looped Vision, Diffusion & Multimodal',
    tags: ['looped-vit', 'convolution', 'weight-sharing'],
    summary: {
      en: 'The authors compare looped vision Transformers with a ConvNeXt that reuses local filters to expand its receptive field. With similar parameter counts, the convolutional model achieves higher ImageNet-1K accuracy at each of the six tested pass counts.',
      zh: '作者将循环视觉 Transformer 与反复使用局部卷积核、逐轮扩大感受野的 ConvNeXt 对照。在参数量相近时，从一轮到六轮，卷积模型在 ImageNet-1K 上的准确率都更高。',
    },
    paper: 'https://arxiv.org/abs/2612.37755',
    project: 'https://looped-convnext.github.io/',
    code: 'https://github.com/LouisCroix/looped-convnext',
  },
  {
    id: '2612.40766',
    date: '2026-12-22',
    title: 'Loop or Ask? Where Decision Models Should Spend Extra Compute',
    authors: 'Peize Ding',
    venue: 'arXiv 2026',
    category: 'Latent Reasoning',
    tags: ['decision-models', 'composition', 'test-time-compute'],
    summary: {
      en: 'The study separates retrieving facts from combining them in decision tasks. Extra loops help models read individual facts, but the gains shrink or disappear on tasks that require applying priority rules or planning a route.',
      zh: '作者分别测试决策所需的两种能力，即读出单条事实和组合多条事实。增加循环次数能明显改善第一步，但遇到要按优先级判断或规划路线的问题，继续加深的收益就很有限。',
    },
    paper: 'https://arxiv.org/abs/2612.40766',
  },
  {
    id: '2612.38452',
    date: '2026-12-23',
    title: 'What the logit lens shows about continuous thoughts, and what it misses',
    authors: 'Mohamed Amine Merzouk, Adam Oberman',
    venue: 'arXiv 2026',
    category: 'Broader Latent Reasoning',
    tags: ['interpretability', 'logit-lens', 'continuous-thought'],
    summary: {
      en: 'Swapping hidden states between arithmetic problems tests whether a model actually uses the number decoded by the logit lens. In CODI, editing only the directions that the lens reads can change the decoded number while leaving the answer intact.',
      zh: '把两道算术题的隐状态互换，可以检验模型是否真的用到了 logit lens 读出的数字。在 CODI 上，只修改这个探针读取的方向，有时能改变读数，却不影响最终答案。',
    },
    paper: 'https://arxiv.org/abs/2612.38452',
  },
  {
    id: '2612.38583',
    date: '2026-12-23',
    title: 'Reversal Blocking: Which Steps Must Stay in a Transformer\'s Chain of Thought?',
    authors: 'Boxuan Jiang et al.',
    venue: 'arXiv 2026',
    category: 'Latent Reasoning',
    tags: ['composition', 'chain-of-thought', 'arithmetic'],
    summary: {
      en: 'Reversing the order of a lookup and an addition reveals which intermediate results another pass can use. In the looped models examined, a correct sum may become available too late for the next operation, even when the model can chain several lookups internally.',
      zh: '交换查表和加法的顺序，就能检验下一轮能否接着使用上一步的结果。受测循环模型可以在内部连续查表，却可能到最后才算出正确的和，来不及把它交给后续运算。',
    },
    paper: 'https://arxiv.org/abs/2612.38583',
    code: 'https://github.com/smart-pigsy/reversal-blocking-cot',
  },
  {
    id: '2612.38614',
    date: '2026-12-23',
    title: 'LoopSlice-CIM: Cross-Loop Incremental Compute-in-Memory for Looped LLMs',
    authors: 'Junyi Chen',
    venue: 'arXiv 2026',
    category: 'Systems & Applications',
    tags: ['compute-in-memory', 'activation-reuse', 'edge-inference'],
    summary: {
      en: 'LoopSlice-CIM exploits small changes in activations between passes to reduce weight transfers in a simulated compute-in-memory accelerator. When the changes are large, it switches to an exact column-wise update instead of reusing approximate low-bit results.',
      zh: 'LoopSlice-CIM 在存内计算加速器的仿真中，利用相邻循环的激活差异减少权重搬运。当状态变化较大时，模拟器改用精确的逐列增量计算，避免复用低位近似结果引入误差。',
    },
    paper: 'https://arxiv.org/abs/2612.38614',
  },
  {
    id: '2612.39444',
    date: '2026-12-23',
    title: 'Where to Place a Rank-One Update in a Frozen Looped Language Model',
    authors: 'Haoyuan Zhu, Jie Zhang',
    venue: 'arXiv 2026',
    category: 'Training & Analysis',
    tags: ['low-rank-adaptation', 'ouro', 'intervention'],
    summary: {
      en: 'With Ouro-1.4B frozen, a rank-one update between passes took longer to train than an equal-sized update just before readout. On 1,000 held-out addition problems, the two placements averaged 90.33% and 81.73% exact match under teacher forcing.',
      zh: '冻结 Ouro-1.4B 后，作者分别在两轮之间和最终读出前训练同样大小的秩一更新。在 1,000 道未参与训练的加法题上，给定正确前缀时，两种方案的平均精确匹配率分别为 90.33% 和 81.73%，前者训练更耗时。',
    },
    paper: 'https://arxiv.org/abs/2612.39444',
  },
  {
    id: '2612.39531',
    date: '2026-12-23',
    title: 'ChromaMirrorHub and CycleARC: Geometric, Chromatic, and Forward-Inverse Inductive Biases for Pure-Scratch Visual Abstract Reasoning',
    authors: 'Harish Santhanalakshmi Ganesan',
    venue: 'arXiv 2026',
    category: 'Looped Vision, Diffusion & Multimodal',
    tags: ['arc-agi', 'visual-reasoning', 'weight-sharing'],
    summary: {
      en: 'A four-block Transformer core runs three times over grid examples and a query. CycleARC trains the same weights to predict outputs from inputs and to reconstruct inputs from outputs, giving the model a second way to check a proposed grid.',
      zh: '在 ARC 网格推理中，示例和待解题目经过同一组四个 Transformer 模块，连续处理三轮。CycleARC 用同一套权重学习从输入推导输出和从输出还原输入，让模型能反向核对候选答案。',
    },
    paper: 'https://arxiv.org/abs/2612.39531',
    code: 'https://github.com/harishsg993010/chromamirror-arc',
  },
  {
    id: '2612.39586',
    date: '2026-12-23',
    title: 'Improving Speech Recognition with Deep Cross-Layer Attention and Encoder Looping',
    authors: 'Amit Kumar Singh Yadav, Kratika Bhagtani, Robert Xu',
    venue: 'arXiv 2026',
    category: 'Systems & Applications',
    tags: ['speech-recognition', 'encoder-looping', 'adaptive-depth'],
    summary: {
      en: 'The authors give later speech encoder blocks access to earlier acoustic features and repeat the final blocks when predictions are uncertain. Their tests separate the effects of recovering acoustic detail and spending more depth on difficult speech.',
      zh: '语音编码器的后几层可以通过跨层注意力取回早期声学特征，在预测不确定时还会再执行一次。作者分别考察这两种做法对远场和嘈杂环境下语音识别的影响。',
    },
    paper: 'https://arxiv.org/abs/2612.39586',
    code: 'https://github.com/aksy1999/speech-dca-loop',
  },
  {
    id: '2612.39608',
    date: '2026-12-23',
    title: 'Polyphase Looped Language Models',
    authors: 'Zekun Wang et al.',
    venue: 'arXiv 2026',
    category: 'Architectures & Scaling',
    tags: ['latent-states', 'pretraining', 'readout'],
    summary: {
      en: 'A polyphase model uses phase embeddings to construct several nearby versions of the state reached by a shared loop. It decodes them in parallel and trains on their average next-token distribution, avoiding an independent loop run for each alternative.',
      zh: '模型用相位嵌入在循环结束的隐状态附近构造多个候选状态，并行读出各自的下一词分布，再用平均分布训练。多个候选状态因此可以共用同一段循环计算。',
    },
    paper: 'https://arxiv.org/abs/2612.39608',
    code: 'https://github.com/ndrsn0208/Polyphase-Looped-Language-Models',
  },
  {
    id: '2612.39723',
    date: '2026-12-23',
    title: 'Marlin: Recurrent KV Memory for Looped Language Models',
    authors: 'Konstantinos Sarantinos, Gregory Sarantinos',
    venue: 'arXiv 2026',
    category: 'Latent Reasoning',
    tags: ['kv-memory', 'multi-hop-reasoning', 'latent-states'],
    summary: {
      en: 'Marlin projects a hidden state onto a weighted mixture of token embeddings and stores it in prefix KV slots for later passes. On two-hop questions, replacing the stored intermediate entity lets the authors test whether the next pass actually uses it.',
      zh: 'Marlin 把隐状态投影成若干 token 嵌入的加权组合，写入前缀的 KV 缓存，供后续循环读取。在两跳问答中，作者通过替换缓存里的中间实体，检验下一轮是否真的用到了它。',
    },
    paper: 'https://arxiv.org/abs/2612.39723',
    code: 'https://github.com/simeronAI/marlin',
  },
  {
    id: '2612.40640',
    date: '2026-12-24',
    title: 'ACE Music v1 Flash: Loop Is All You Need for SOTA Music Generation',
    authors: 'Junmin Gong et al.',
    venue: 'arXiv 2026',
    category: 'Systems & Applications',
    tags: ['music-generation', 'layer-sharing', 'variable-depth'],
    summary: {
      en: 'ACE Music reuses eight middle Transformer layers while predicting a song plan and semantic audio tokens. Training with variable loop counts lets the same checkpoint run the shared layers once, twice, or three times before a separate model renders the audio.',
      zh: 'ACE Music 在生成歌曲结构和语义音频 token 时复用中间八层 Transformer。训练时改变循环次数，让同一份模型权重支持一到三轮计算，之后再由独立的生成模型合成音频。',
    },
    paper: 'https://arxiv.org/abs/2612.40640',
    code: 'https://github.com/ACE-Music/ACE-Music-V1-Flash',
    project: 'https://acemusic.ai/acemusic-v1-flash/',
  },
  {
    id: '2612.40991',
    date: '2026-12-24',
    title: 'EmoLoop: A Looped Vision-Language Model for Emotion Recognition and Understanding',
    authors: 'Zijia Song et al.',
    venue: 'arXiv 2026',
    category: 'Looped Vision, Diffusion & Multimodal',
    tags: ['vision-language', 'emotion-recognition', 'early-exit'],
    summary: {
      en: 'EmoLoop repeats selected layers in both the image encoder and the language decoder. Gates regulate each update, and a confidence head lets individual tokens exit once the model has enough evidence to interpret an expression in context.',
      zh: 'EmoLoop 分别复用视觉编码器和语言解码器中的若干层，让模型结合表情、动作和场景判断情绪。门控调节每轮更新的幅度，置信度预测头则决定哪些 token 可以提前退出。',
    },
    paper: 'https://arxiv.org/abs/2612.40991',
  },
  {
    id: '2612.41143',
    date: '2026-12-24',
    title: 'Good Readers Can Be Poor Writers: KV Cache Reuse in Looped Language Models',
    authors: 'Mengqi Li, Xiao Li',
    venue: 'arXiv 2026',
    category: 'Systems & Applications',
    tags: ['kv-cache', 'prefix-reuse', 'ouro'],
    summary: {
      en: 'Two cache reuse policies switched rank on 1,280 MMLU-Pro questions. The policy that led by 4.4 points when both read Ouro-1.4B\'s native cache fell 8.0 points behind when each built its own. Even discarded passes can affect later cache writes.',
      zh: '在 1,280 道 MMLU-Pro 题上，两种缓存复用策略的排名发生了逆转。读取 Ouro-1.4B 原生缓存时领先 4.4 个百分点的策略，改为各自构建缓存后反而落后 8 个百分点。即使某轮的缓存被丢弃，这轮计算仍会影响后续写入。',
    },
    paper: 'https://arxiv.org/abs/2612.41143',
    code: 'https://github.com/ElementQi/looped-kv',
  },
  {
    id: '2612.41432',
    date: '2026-12-24',
    title: 'Looped Weight-Space Programming: LLM-Written Transformers for Long Algorithmic Reasoning',
    authors: 'Abdelrahman Elsayed, Ahmed Heakl, Abdelrahman Shaker, Fahad Khan, Salman Khan',
    venue: 'arXiv 2026',
    category: 'Foundations & Theory',
    tags: ['weight-space-programming', 'algorithms', 'length-generalization'],
    summary: {
      en: 'An LLM writes the weights for one step of an algorithm, then a looped Transformer repeats that step on larger inputs. The resulting maze solver gives a known solution against which to test whether training can find the same algorithm.',
      zh: '作者让语言模型把算法的一步写进权重，再由循环 Transformer 重复执行，处理更大规模的输入。这样构造出的迷宫求解器提供了一个已知解，可以用来检验训练能否在相同架构中找到这套算法。',
    },
    paper: 'https://arxiv.org/abs/2612.41432',
    code: 'https://github.com/mbzuai-oryx/LoopedWSP',
  },
  {
    id: '2612.41726',
    date: '2026-12-25',
    title: 'U-Loop: Rethinking Recurrent Computation in Looped Transformers',
    authors: 'Yanzuo Jiang, Tonghan Wang',
    venue: 'arXiv 2026',
    category: 'Architectures & Scaling',
    tags: ['layer-looping', 'training-free', 'scheduling'],
    summary: {
      en: 'U-Loop keeps the last layer of a repeated span fixed but varies where each pass begins. An offline search ranks these schedules by how much they improve predictions on tokens that a frozen model finds uncertain.',
      zh: 'U-Loop 固定每轮结束的位置，改变从哪一层开始重复计算，让各轮覆盖的层数可以不同。作者在模型最不确定的 token 上比较参考答案的预测概率，离线选出循环方案。',
    },
    paper: 'https://arxiv.org/abs/2612.41726',
  },
  {
    id: '2612.41996',
    date: '2026-12-25',
    title: 'The Generalist Edge: Revisiting Speculative Decoding for Looped Transformers',
    authors: 'Shengyin Sun et al.',
    venue: 'arXiv 2026',
    category: 'Systems & Applications',
    tags: ['speculative-decoding', 'benchmarking', 'throughput'],
    summary: {
      en: 'Across math and code workloads, the authors compare four general drafting methods with five designed for looped models. A trained parallel drafter wins their speed comparisons because early predictions alone cannot remove dependencies between successive drafts.',
      zh: '作者在数学和代码任务上对比四种通用草稿方法与五种专为循环模型设计的方法。实测最快的是经过训练的通用并行草稿模型，逐个起草 token 的方法即使能提前预测，也仍受串行依赖限制。',
    },
    paper: 'https://arxiv.org/abs/2612.41996',
    code: 'https://github.com/sunshy-1/LoopedSpec-Bench',
  },
  {
    id: '2612.42556',
    date: '2026-12-26',
    title: 'Folding Pretrained Tabular Foundation Models',
    authors: 'Abdoul Majid Ousseini Thiombiano, Abdelhak Bentaleb',
    venue: 'arXiv 2026',
    category: 'Architectures & Scaling',
    tags: ['tabular-data', 'distillation', 'weight-sharing'],
    summary: {
      en: 'Folding a pretrained tabular Transformer into a loop can leave the final hidden state too small for its readout layer. Rondo learns to restore that scale before readout and uses a step-dependent gate to adapt the shared block across passes.',
      zh: '把预训练表格模型的多层折叠成循环模块后，送到读出层的隐状态范数可能过小，导致预测概率失准。Rondo 在读出前校正尺度，并用随轮次变化的门控调节共享模块。',
    },
    paper: 'https://arxiv.org/abs/2612.42556',
  },
  {
    id: '2612.42720',
    date: '2026-12-26',
    title: 'LoopIn: Closed-Loop Latent Reasoning with Frozen Large Language Models',
    authors: 'Qing-Yuan Shi, Zhi-Hui Zhan, Jun Zhang',
    venue: 'arXiv 2026',
    category: 'Broader Latent Reasoning',
    tags: ['latent-reasoning', 'hidden-state-feedback', 'frozen-llm'],
    summary: {
      en: 'LoopIn trains a small reasoner to revise continuous drafts using feedback from a frozen language model. The language model encodes the prompt once, then reads each new draft against that cached context and returns hidden states for the next revision.',
      zh: 'LoopIn 让一个小型推理模块在隐空间里反复修改草稿。冻结的语言模型只需编码一次提示词，之后每轮都根据缓存的上下文读入草稿，返回隐状态供小模块继续修改。',
    },
    paper: 'https://arxiv.org/abs/2612.42720',
  },
  {
    id: '2612.43344',
    date: '2026-12-27',
    title: 'Equivariance and Minimum Head Counts in Looped Self-Attention',
    authors: 'Yihang Chen, Jiahe Wang',
    venue: 'arXiv 2026',
    category: 'Foundations & Theory',
    tags: ['self-attention', 'equivariance', 'expressivity'],
    summary: {
      en: 'The authors derive conditions under which the input-output function of looped self-attention determines both the effective layer and the number of passes. They also study the fewest heads needed to realize an equivariant function at a fixed value width.',
      zh: '只知道输入和最终输出之间的映射，能否反推出反复使用的自注意力层？作者给出连循环次数都能确定的条件，并研究在固定值向量维度下，实现给定等变函数至少需要多少个注意力头。',
    },
    paper: 'https://arxiv.org/abs/2612.43344',
    code: 'https://github.com/yhangchen/looped-equivariance',
  },
  {
    id: '2612.43392',
    date: '2026-12-27',
    title: 'Infinite-Width Limit of Transformers via Tensor Programs',
    authors: 'Tansheng Zhu, Jian Li',
    venue: 'arXiv 2026',
    category: 'Foundations & Theory',
    tags: ['infinite-width', 'initialization', 'weight-tying'],
    summary: {
      en: 'The authors derive the joint distribution of Transformer states at initialization in the infinite-width limit. Their comparison of 32 independent layers with 32 passes through a shared block shows stronger correlations between later states in the looped model.',
      zh: '作者推导了随机初始化时 Transformer 各层状态在无限宽极限下的联合分布。与 32 个独立层相比，同一模块重复执行 32 轮时，后几轮状态之间的相关性更强。',
    },
    paper: 'https://arxiv.org/abs/2612.43392',
  },
  {
    id: '2612.43564',
    date: '2026-12-27',
    title: 'FastLoop: Accelerating Inference of Looped Language Models',
    authors: 'David Berghaus, Rafet Sifa, Volkan Cevher, Arber Zela',
    venue: 'arXiv 2026',
    category: 'Systems & Applications',
    tags: ['parallel-decoding', 'kv-cache', 'prefill'],
    summary: {
      en: 'FastLoop overlaps passes for consecutive tokens. Its parallel decoder preserves sequential decoding in exact arithmetic. Two optional approximations save more work by prefilling at one pass and keeping separate per-pass caches only for recent tokens.',
      zh: 'FastLoop 让相邻 token 的不同轮次重叠执行。在精确算术下，并行解码与串行解码等价。它还提供两项可选的近似优化，预填充只跑一轮，且只为近期 token 分轮保存 KV 缓存。',
    },
    paper: 'https://arxiv.org/abs/2612.43564',
    code: 'https://github.com/David-Berghaus/fastloop',
  },
  {
    id: '2612.43807',
    date: '2026-12-27',
    title: 'The Watermelon Game: Can Looped Transformers Compose What They Learn Apart?',
    authors: 'Jiaheng Chen',
    venue: 'arXiv 2026',
    category: 'Latent Reasoning',
    tags: ['latent-communication', 'composition', 'specialization'],
    summary: {
      en: 'Two copies of a looped model learn different skills and exchange hidden states between passes. The receiving model can use a fact supplied in the sender\'s prompt more readily than the same fact recalled from the sender\'s weights.',
      zh: '从同一检查点出发的两个模型分别学习不同技能，再在循环之间交换隐状态。接收方能否利用一条事实，与发送方如何获取它有关。直接把事实写进发送方的提示词，比让发送方从自身权重中回忆更有效。',
    },
    paper: 'https://arxiv.org/abs/2612.43807',
  },
  {
    id: '2612.44395',
    date: '2026-12-28',
    title: 'Shortcut Learning Across Recurrent Depths in Language Models',
    authors: 'Qunbo Zhou',
    venue: 'arXiv 2026',
    category: 'Training & Analysis',
    tags: ['shortcut-learning', 'recurrent-depth', 'finetuning'],
    summary: {
      en: 'Swapping answer labels and their definitions reveals whether a model follows the wording of an option or its meaning. In SanSi, shortcuts learned by the recurrent backbone can persist through extra passes even when ordinary accuracy looks unchanged.',
      zh: '作者让选项标签与定义相互冲突，检验模型究竟依据哪一项作答。两个 SanSi 模型在常规测试上得分可以很接近，但循环主干在微调中学到的标签偏好，即使多跑几轮也未必消失。',
    },
    paper: 'https://arxiv.org/abs/2612.44395',
  },
  {
    id: '2612.44397',
    date: '2026-12-28',
    title: 'ReDAPT: Recurrent Depth Adaptation for Large Reasoning Models',
    authors: 'Yecheng Wu, Song Han, Han Cai',
    venue: 'arXiv 2026',
    category: 'Training & Analysis',
    tags: ['post-training', 'distillation', 'recurrent-depth'],
    summary: {
      en: 'ReDAPT turns a trained reasoning model into a looped model by running its middle layers three times. Supervised fine-tuning prepares it for these extra passes. During on-policy distillation, a teacher then gives token-level feedback on the solutions the model generates.',
      zh: 'ReDAPT 把现有推理模型的中间层改成循环模块，让每个 token 通过这组层三次。作者先用监督微调让模型适应额外的计算深度，再进行同策略蒸馏。此时模型自行作答，教师模型逐个 token 提供反馈。',
    },
    paper: 'https://arxiv.org/abs/2612.44397',
    code: 'https://github.com/jet-ai-projects/ReDAPT',
  },
  {
    id: '2612.44595',
    date: '2026-12-28',
    title: 'GameLoop: Recurrent Decision Model for Real-Time Visual Game Control',
    authors: 'Jiacheng Sui et al.',
    venue: 'arXiv 2026',
    category: 'Looped Vision, Diffusion & Multimodal',
    tags: ['vision-language-action', 'real-time-control', 'adaptive-depth'],
    summary: {
      en: 'GameLoop predicts a sequence of game controls in parallel. After the first pass it fixes high-confidence actions individually and feeds them back to the shared Transformer so the second pass can refine the choices that remain uncertain.',
      zh: 'GameLoop 并行预测接下来几步的操作。第一轮先逐个确定置信度高的动作，再把这些决定反馈给共享的 Transformer，让第二轮集中修正尚不确定的动作。',
    },
    paper: 'https://arxiv.org/abs/2612.44595',
  },
  {
    id: '2612.44685',
    date: '2026-12-28',
    title: 'ShiftMind: Dual-System Reinforcement Learning for NMR Structure Elucidation',
    authors: 'Jiarun Liu et al.',
    venue: 'arXiv 2026',
    category: 'Systems & Applications',
    tags: ['scientific-reasoning', 'partial-sharing', 'mixture-of-experts'],
    summary: {
      en: 'ShiftMind uses a recurrent language model to assess candidate molecular structures against NMR spectra. Layers 17–28 run twice. Each expert shares its gate and up projections across passes but keeps a separate down projection for each.',
      zh: 'ShiftMind 用循环语言模型根据核磁共振谱判断候选分子结构。模型的第 17 至 28 层执行两次，每个专家在两轮中共用门控和升维投影，但各自保留一套降维投影。',
    },
    paper: 'https://arxiv.org/abs/2612.44685',
  },
  {
    id: '2612.46794',
    date: '2026-12-29',
    title: 'Read Once, Loop Many: Fast Long-Context Decoding for Looped Language Models',
    authors: 'Zhixu Du et al.',
    venue: 'arXiv 2026',
    category: 'Systems & Applications',
    tags: ['kv-cache', 'long-context', 'sparse-attention', 'inference-latency'],
    summary: {
      en: 'Looped models read the whole KV cache again at every loop, which dominates long-context decoding. ROLM treats context chunks as the experts of an MoE layer: a few full-read loops store each chunk\'s output, log-mass and gradient, and the remaining loops route with one dot product per chunk and re-read only the top chunk. Training-free with a proven error bound; in vLLM, decode steps are 3.3x faster on Huginn and 4.4x on recurrent Llama-3.2 at 32K, within one point of exact attention.',
      zh: '循环模型在每一轮都会重新读取完整的 KV 缓存，这在长上下文解码中占据主要开销。ROLM 把上下文分块视为 MoE 层的专家：少数完整读取的轮次保存每个分块的输出、对数质量和梯度，其余轮次只用每块一次点积进行路由，并仅重读得分最高的分块。该方法无需训练并有误差上界证明；在 vLLM 中，Huginn 的解码步提速 3.3 倍，循环 Llama-3.2 在 32K 上下文下提速 4.4 倍，与精确注意力的差距在 1 个点以内。',
    },
    paper: 'https://arxiv.org/abs/2612.46794',
    code: 'https://github.com/ZhixuDu/ROLM',
    project: 'https://zhixudu.github.io/projects/rolm/',
  },
];

export const lastUpdated = '2026-12-31';
