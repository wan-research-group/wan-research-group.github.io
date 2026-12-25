// ============================================================
// News items, newest first.
// `date` is "YYYY-MM" (rendered as "Mon YYYY").
// `tag` is one of: Lab | Award | Paper | Talk | Workshop | Teaching | Service | Book
// [text](url) inside `text` becomes a link.
// The home page shows the latest 6; news.html shows everything,
// grouped by year with tag filters.
// ============================================================
window.NEWS = [
  // ---------------- 2026 ----------------
  {
    date: "2026-12",
    tag: "Paper",
    text: "We release [EmbodiedPerf](https://arxiv.org/pdf/2612.40954), a benchmark suite for evaluating latency and efficiency in physical AI systems.",
  },
  {
    date: "2026-12",
    tag: "Paper",
    text: "We release [ArchEval v1](https://arxiv.org/pdf/2612.21142), a benchmark suite for evaluating AI agents on computer architecture design.",
  },
  {
    date: "2026-11",
    tag: "Paper",
    text: "Our work “HE-Guard: Efficient Fault Recovery for Reliable Homomorphic Encryption Accelerators” is accepted to **HPCA 2027**.",
  },
  {
    date: "2026-09",
    tag: "Paper",
    text: "Our work [Hawkeye: Hardware-Aware GPU Kernel Optimization with Minimal Supervision](https://www.alphaxiv.org/pdf/2608.hawkeye-hardware-aware-gpu-kernel-optimization) is accepted to **NeurIPS 2026**.",
  },
  {
    date: "2026-09",
    tag: "Workshop",
    text: "We host the [Architecture 2.0: Agentic AI for Computing System Design](https://harvard-edge.github.io/iiswc-26-arch-2-tutorial/) tutorial at **IISWC 2026**.",
  },
  {
    date: "2026-09",
    tag: "Paper",
    text: "Two works, [CoCoSys: The Co-Design of Cognitive AI from Algorithms to Systems](https://zishenwan.github.io/publication/IEEE_Micro_2026_CoCoSys.pdf) and [Architecture 2.0: When Artificial Intelligence Starts Designing the Chips](https://ieeexplore.ieee.org/document/11668586), are accepted to **IEEE Micro**.",
  },
  {
    date: "2026-09",
    tag: "Paper",
    text: "Our work [Affective Agent: On-Device Personalized Intervention Reasoning for Wearable Systems](https://ieeexplore.ieee.org/abstract/document/11691028) is accepted to **IEEE Internet Computing**.",
  },
  {
    date: "2026-09",
    tag: "Teaching",
    text: "Zishen is teaching [COMS 6998: AI-Native Computing](https://wan-research-group.github.io/coms6998-f26/) (Hardware for AI, AI for Hardware) in Fall 2026.",
  },
  {
    date: "2026-08",
    tag: "Lab",
    text: "Zishen joins the [Department of Computer Science at Columbia University](https://www.cs.columbia.edu/) as an Assistant Professor, and the Wan Lab officially launches! We are recruiting PhD students, postdocs, and visiting students. See [Join Us](join.html).",
  },
  {
    date: "2026-07",
    tag: "Award",
    text: "Zishen's [PhD dissertation](https://repository.gatech.edu/entities/publication/b490c30e-213f-434e-b7a5-59347d1ccac2) is selected for the **ACM SIGDA Outstanding Ph.D. Dissertation Award**.",
  },
  {
    date: "2026-07",
    tag: "Award",
    text: "Zishen is selected for the **WAIC Yunfan Award**.",
  },
  {
    date: "2026-07",
    tag: "Paper",
    text: "Our work [Arborist: Algorithm-Hardware Co-Design for Fast and Efficient Motion Planning](https://arxiv.org/pdf/2609.13420) is accepted to **MICRO 2026**.",
  },
  {
    date: "2026-07",
    tag: "Paper",
    text: "We present [Dyserve: Serving Agentic Workflows with a Physical-Plan Compiler and Adaptive Runtime](https://arxiv.org/pdf/2607.02942) at the SCALE Workshop at **ICML 2026**.",
  },
  {
    date: "2026-06",
    tag: "Paper",
    text: "We present [ArchEval v0.5: Measuring AI Agents as Computer Architects](https://arxiv.org/pdf/2607.03601) at the Architecture 2.0 Workshop at **ISCA 2026**.",
  },
  {
    date: "2026-06",
    tag: "Paper",
    text: "We present [AgentDSE: Reasoning-Augmented Architectural Design Space Exploration](https://arxiv.org/pdf/2606.21836) at the MLArchSys Workshop at **ISCA 2026**.",
  },
  {
    date: "2026-06",
    tag: "Workshop",
    text: "We co-organize the tutorial and workshop [Architecture 2.0: Agentic AI for Computing Systems Design](https://harvard-edge.github.io/isca-26-arch-2-workshop/) at **ISCA 2026**.",
  },
  {
    date: "2026-06",
    tag: "Workshop",
    text: "We co-organize the workshop [VisArch: Systems and Architectures for Visual Computing, AR/VR, and Embodied Intelligence](https://sai-lab-nyu.github.io/VisArch_ISCA26/) at **ISCA 2026**.",
  },
  {
    date: "2026-06",
    tag: "Service",
    text: "Zishen joins the technical program committees of **MICRO'26**, **DAC'26**, **MLSys'26**, **ASAP'26**, **ICCD'26**, **ISLPED'26**, and **MLCAD'26**.",
  },
  {
    date: "2026-05",
    tag: "Award",
    text: "Zishen's [PhD dissertation](https://repository.gatech.edu/entities/publication/b490c30e-213f-434e-b7a5-59347d1ccac2) is selected for the **FCCM Outstanding Ph.D. Dissertation Award**.",
  },
  {
    date: "2026-05",
    tag: "Award",
    text: "Zishen is selected as an **ACM Future AI Leader** at the ACM AI Leadership Summit.",
  },
  {
    date: "2026-05",
    tag: "Paper",
    text: "Our work [LACE: Large Language Model Aided Multi-Agent Framework for Agile RISC-V Instruction Extension](https://arxiv.org/pdf/2608.02915) is accepted to **ICLAD 2026**.",
  },
  {
    date: "2026-05",
    tag: "Paper",
    text: "Our work [QuArch: A Benchmark for Evaluating LLM Reasoning in Computer Architecture](https://quarch.ai/) is accepted to **ICML 2026**.",
  },
  {
    date: "2026-03",
    tag: "Award",
    text: "Zishen's [PhD dissertation](https://repository.gatech.edu/entities/publication/b490c30e-213f-434e-b7a5-59347d1ccac2) is selected for the **Georgia Tech Colonel Oscar P. Cleaver Award**.",
  },
  {
    date: "2026-02",
    tag: "Paper",
    text: "Our work [GenAI for Systems: Recurring Challenges and Design Principles from Software to Silicon](https://arxiv.org/pdf/2602.15241) is released.",
  },
  {
    date: "2026-02",
    tag: "Paper",
    text: "Our work [Efficient Mixture-of-Agents Serving via Tree-Structured Routing, Adaptive Pruning, and Dependency-Aware Prefill-Decode Overlap](https://arxiv.org/pdf/2512.18126) is accepted to **DAC 2026**.",
  },
  {
    date: "2026-02",
    tag: "Paper",
    text: "Our work [Enabling Context-Switchable Monolithic 3D FPGA Design Using Bistable Ferroelectric Inverters](https://zishenwan.github.io/publication/FCCM26_Ferro3D_FPGA.pdf) is accepted to **FCCM 2026**.",
  },
  {
    date: "2026-02",
    tag: "Paper",
    text: "Our work [Towards System-2 AI: Workloads and Characterizations of Energy-Based Models](https://zishenwan.github.io/publication/ISPASS26_EBM_Characterization.pdf) is accepted to **ISPASS 2026**.",
  },
  {
    date: "2026-01",
    tag: "Paper",
    text: "Our work [A 40nm Programmable Heterogeneous SoC with 5.625MB/0.85MB RRAM/SRAM for Accelerating Neuro-Symbolic AI Models](https://zishenwan.github.io/publication/JSSC26_NSAI_Chip.pdf) is accepted to **IEEE JSSC**.",
  },
  {
    date: "2026-01",
    tag: "Paper",
    text: "Our work [SLM-Mux: Orchestrating Small Language Models for Reasoning](https://slm-mux.github.io/) is accepted to **ICLR 2026**.",
  },

  // ---------------- 2025 ----------------
  {
    date: "2025-12",
    tag: "Award",
    text: "[ReCA](https://dl.acm.org/doi/pdf/10.1145/3676641.3716016) and [Compositional AI Beyond LLMs](https://dl.acm.org/doi/pdf/10.1145/3760250.3762235) are selected as **2025 JUMP 2.0 Best Papers** by DARPA and SRC.",
  },
  {
    date: "2025-11",
    tag: "Lab",
    text: "Zishen defends his PhD thesis “Tailored Computing: Cross-Layer System, Architecture, and Silicon Co-Design for Physical AI” at Georgia Tech.",
  },
  {
    date: "2025-11",
    tag: "Paper",
    text: "Our work [REASON: Accelerating Probabilistic Logical Reasoning for Scalable Neuro-Symbolic Intelligence](https://arxiv.org/pdf/2601.20784) is accepted to **HPCA 2026**.",
  },
  {
    date: "2025-11",
    tag: "Paper",
    text: "Our work [CREATE: Cross-Layer Resilience Characterization and Optimization for Efficient yet Reliable Embodied AI Systems](https://dl.acm.org/doi/pdf/10.1145/3779212.3790147) is accepted to **ASPLOS 2026**.",
  },
  {
    date: "2025-11",
    tag: "Paper",
    text: "Our work [FortiSky: Enhancing Adversarial and Bit-Error Robustness for Efficient and Secure Autonomous Systems](https://zishenwan.github.io/publication/DATE26_FortiSky.pdf) (with IBM Research) is accepted to **DATE 2026**.",
  },
  {
    date: "2025-11",
    tag: "Paper",
    text: "Our work [SATA: Sparsity-Aware Scheduling for Selective Token Attention](https://arxiv.org/pdf/2601.20267) (with TSMC Research) is accepted to **DATE 2026**.",
  },
  {
    date: "2025-11",
    tag: "Workshop",
    text: "We will organize the workshop Architecture 2.0: AI for Computing Systems Design at **ASPLOS 2026**.",
  },
  {
    date: "2025-10",
    tag: "Talk",
    text: "Zishen presents “Tailored Computing: Domain-Specific Architecture for Embodied Intelligence” at the **MICRO PhD Forum**.",
  },
  {
    date: "2025-09",
    tag: "Talk",
    text: "Zishen gives a talk on system implications and opportunities for compositional neuro-symbolic-probabilistic AI at Georgia Tech.",
  },
  {
    date: "2025-09",
    tag: "Teaching",
    text: "Zishen co-develops and serves as course staff for Harvard [CS249r Architecture 2.0: Agentic AI for Computing Systems Design](https://harvard-edge.github.io/cs249r_fall2025/).",
  },
  {
    date: "2025-07",
    tag: "Paper",
    text: "Our work [RTGS: Real-Time 3D Gaussian Splatting SLAM via Multi-Level Redundancy Reduction](https://arxiv.org/pdf/2510.06644) is accepted to **MICRO 2025**.",
  },
  {
    date: "2025-07",
    tag: "Talk",
    text: "Zishen gives talks on demystifying neuro-symbolic AI for software-hardware co-design at the University of Notre Dame and Purdue University.",
  },
  {
    date: "2025-06",
    tag: "Award",
    text: "Zishen wins **First Place at the DAC PhD Forum** for “Tailored Computing for Embodied Intelligence.”",
  },
  {
    date: "2025-06",
    tag: "Paper",
    text: "Our work [Compositional AI Beyond LLMs: System Implications of Neuro-Symbolic-Probabilistic Architectures](https://dl.acm.org/doi/pdf/10.1145/3760250.3762235) is accepted to **ASPLOS 2026**.",
  },
  {
    date: "2025-06",
    tag: "Paper",
    text: "Our work [HyDra: SOT-CAM Based Vector Symbolic Macro for Hyperdimensional Computing](https://arxiv.org/pdf/2504.14020) is accepted to **ICCAD 2025**.",
  },
  {
    date: "2025-06",
    tag: "Talk",
    text: "Zishen gives an invited talk on efficient and safe embodied intelligence, from benchmarking to co-design, at the ISCA Arch4EAI Workshop.",
  },
  {
    date: "2025-06",
    tag: "Service",
    text: "Our interview with Prof. Mengjia Yan, [“Sipping Matcha of Security”](https://ieeexplore.ieee.org/document/11072006), appears in **IEEE Micro**.",
  },
  {
    date: "2025-04",
    tag: "Paper",
    text: "Our work [Efficient Processing of Neuro-Symbolic AI: A Tutorial and Cross-Layer Co-Design Case Study](https://neus-2025.github.io/files/papers/paper_68.pdf) is accepted to **NeuS 2025** as an oral presentation.",
  },
  {
    date: "2025-04",
    tag: "Talk",
    text: "Zishen gives a talk on CogSys neuro-symbolic co-design at Google.",
  },
  {
    date: "2025-03",
    tag: "Award",
    text: "Zishen receives the **Best Poster Award** at the DARPA SRC JUMP 2.0 CoCoSys Center for bridging learning and reasoning across software, architecture, FPGA, and SoC.",
  },
  {
    date: "2025-03",
    tag: "Paper",
    text: "Our work on [embodied AI system characterization](https://arxiv.org/pdf/2504.18945) is accepted to **ISPASS 2025**.",
  },
  {
    date: "2025-03",
    tag: "Paper",
    text: "Our work [SCALE-Sim v3: A Modular Cycle-Accurate Systolic Accelerator Simulator for End-to-End System Analysis](https://arxiv.org/pdf/2504.15377) is accepted to **ISPASS 2025**.",
  },
  {
    date: "2025-03",
    tag: "Talk",
    text: "Zishen gives talks on ReCA embodied AI at the Georgia Tech Computer Architecture Research Seminar and the SRC JUMP 2.0 CoCoSys Center.",
  },
  {
    date: "2025-02",
    tag: "Award",
    text: "Zishen is awarded the **Baidu Fellowship** (10 awardees worldwide).",
  },
  {
    date: "2025-02",
    tag: "Paper",
    text: "Our work [ReCA: Integrated Acceleration for Real-Time and Efficient Cooperative Embodied Autonomous Agents](https://dl.acm.org/doi/pdf/10.1145/3676641.3716016) is accepted to **ASPLOS 2025**.",
  },
  {
    date: "2025-02",
    tag: "Paper",
    text: "Our work [OctoCache: Caching Voxels for Accelerating 3D Occupancy Mapping in Autonomous Systems](https://dl.acm.org/doi/pdf/10.1145/3676641.3716263) is accepted to **ASPLOS 2025**.",
  },
  {
    date: "2025-02",
    tag: "Paper",
    text: "Our work [NSFlow: An End-to-End FPGA Framework with Scalable Dataflow Architecture for Neuro-Symbolic AI](https://arxiv.org/pdf/2504.19323) is accepted to **DAC 2025**.",
  },
  {
    date: "2025-02",
    tag: "Paper",
    text: "Our work [ReaLM: Reliable and Efficient Large Language Model Inference with Statistical Algorithm-Based Fault Tolerance](https://arxiv.org/pdf/2503.24053) is accepted to **DAC 2025**.",
  },
  {
    date: "2025-02",
    tag: "Talk",
    text: "Zishen gives a talk on tailored computing for neuro-symbolic and embodied agents at UIUC.",
  },
  {
    date: "2025-01",
    tag: "Award",
    text: "[CogSys](https://arxiv.org/pdf/2503.01162) and our [neuro-symbolic architecture](https://zishenwan.github.io/publication/TCASAI24.pdf) work are selected as **2024 JUMP 2.0 Best Papers** by DARPA and SRC.",
  },
  {
    date: "2025-01",
    tag: "Talk",
    text: "Zishen gives guest lectures on neuro-symbolic AI co-design at Georgia Tech, and a talk on robotic computing co-design at the University of Washington.",
  },

  // ---------------- 2024 ----------------
  {
    date: "2024-12",
    tag: "Award",
    text: "Zishen is selected as a **Spotlight Research Scholar** by the DARPA SRC JUMP 2.0 CoCoSys Center.",
  },
  {
    date: "2024-12",
    tag: "Service",
    text: "Zishen serves on the program committee of **MLSys'25** and the artifact evaluation committee of **HPCA'25**.",
  },
  {
    date: "2024-11",
    tag: "Paper",
    text: "Our work [CogSys: Efficient and Scalable Neurosymbolic Cognition System via Algorithm-Hardware Co-Design](https://arxiv.org/pdf/2503.01162) is accepted to **HPCA 2025**.",
  },
  {
    date: "2024-11",
    tag: "Award",
    text: "Zishen receives **3rd place in the ACM SIGMICRO Student Research Competition** at **MICRO 2024**.",
  },
  {
    date: "2024-11",
    tag: "Talk",
    text: "Zishen speaks on embodied robotic computing at the MICRO RoboArch workshop and UCF, on 3D integration and neurosymbolic co-design at Harvard, and on tailored computing at the Chinese Academy of Sciences.",
  },
  {
    date: "2024-11",
    tag: "Book",
    text: "Our book “Embodied AI Robotic Systems” is released, exploring embodied AI from computing and system perspectives.",
  },
  {
    date: "2024-09",
    tag: "Award",
    text: "Zishen receives the **Best Presentation Award** at **SRC TECHCON 2024**.",
  },
  {
    date: "2024-08",
    tag: "Paper",
    text: "Our work [Towards Efficient Neuro-Symbolic AI: From Workload Characterization to Hardware Architecture](https://zishenwan.github.io/publication/TCASAI24.pdf) is accepted to **IEEE TCASAI**.",
  },
  {
    date: "2024-08",
    tag: "Talk",
    text: "Zishen speaks on MulBERRY and [CIM adaptation](https://dl.acm.org/doi/pdf/10.1145/3665898) at Lawrence Livermore National Laboratory, and on demystifying neuro-symbolic AI computing at the University of Minnesota.",
  },
  {
    date: "2024-07",
    tag: "Paper",
    text: "Our work [Thinking and Moving: An Efficient Computing Approach for Integrated Task and Motion Planning in Cooperative Embodied AI Systems](https://dl.acm.org/doi/pdf/10.1145/3676536.3698389) is accepted to **ICCAD 2024**.",
  },
  {
    date: "2024-05",
    tag: "Paper",
    text: "Our work [Neuro-Symbolic Architecture Meets Large Language Models: A Memory-Centric Perspective](https://zishenwan.github.io/publication/ESWEEK24_NSAI_LLM.pdf) is accepted to **ESWEEK 2024**.",
  },
  {
    date: "2024-05",
    tag: "Paper",
    text: "Our work [Benchmarking Test-Time DNN Adaptation at Edge with Compute-In-Memory](https://dl.acm.org/doi/pdf/10.1145/3665898) is accepted to **ACM JATS**.",
  },
  {
    date: "2024-05",
    tag: "Talk",
    text: "H3DFact and MemQuant are selected into **SRC TECHCON 2024**; we present recent neuro-symbolic AI and autonomous machine computing work at the ASPLOS EMC2 workshop, MLSys YPS, the Berkeley NeuS workshop, and the SRC CoCoSys Center.",
  },
  {
    date: "2024-04",
    tag: "Award",
    text: "Zishen is selected as a **2024 Cyber-Physical Systems Rising Star**.",
  },
  {
    date: "2024-04",
    tag: "Paper",
    text: "Our work [The Vulnerability-Adaptive Protection Paradigm Toward Reliable Autonomous Machines](https://dl.acm.org/doi/pdf/10.1145/3647638) is accepted to **Communications of the ACM**.",
  },
  {
    date: "2024-04",
    tag: "Service",
    text: "Zishen joins the steering committee of the Computer Architecture Student Association (CASA), and team CipherFlitFort is selected for the **Georgia Tech CREATE-X Award**.",
  },
  {
    date: "2024-03",
    tag: "Award",
    text: "Zishen receives the **Best Poster Award** at the DARPA SRC JUMP 2.0 CoCoSys Center.",
  },
  {
    date: "2024-03",
    tag: "Paper",
    text: "Our work [Towards Cognitive AI Systems: Workload and Characterization of Neuro-Symbolic AI](https://zishenwan.github.io/publication/ISPASS24_NSAI.pdf) is accepted to **ISPASS 2024**.",
  },
  {
    date: "2024-02",
    tag: "Paper",
    text: "Our work [Algorithm-Hardware Co-Design of Distribution-Aware Logarithmic-Posit Encodings for Efficient DNN Inference](https://arxiv.org/pdf/2403.05465.pdf) is accepted to **DAC 2024**.",
  },
  {
    date: "2024-02",
    tag: "Service",
    text: "Zishen serves on the **CAV@ASPLOS'24** program committee, the **ISCA'24** artifact evaluation committee, and the **ISSCC'24** media team.",
  },
  {
    date: "2024-01",
    tag: "Paper",
    text: "Our work [RobotPerf: An Open-Source, Vendor-Agnostic Benchmarking Suite for Evaluating Robotics Computing System Performance](https://arxiv.org/pdf/2309.09212) is accepted to **ICRA 2024**.",
  },

  // ---------------- 2023 ----------------
  {
    date: "2023-12",
    tag: "Book",
    text: "Our open-source book [Machine Learning Systems](https://harvard-edge.github.io/cs249r_book/) is released. By the community, for the community.",
  },
  {
    date: "2023-12",
    tag: "Award",
    text: "Zishen receives the **Best Poster Award** at the 2023 IBM IEEE AI Compute Symposium.",
  },
  {
    date: "2023-11",
    tag: "Paper",
    text: "Our work [MulBERRY: Enabling Bit-Error Robustness for Energy-Efficient Multi-Agent Autonomous Systems](https://dl.acm.org/doi/pdf/10.1145/3620665.3640420) is accepted to **ASPLOS 2024**.",
  },
  {
    date: "2023-11",
    tag: "Paper",
    text: "Our work [ORIANNA: An Accelerator Generation Framework for Optimization-Based Robotic Applications](https://dl.acm.org/doi/pdf/10.1145/3620665.3640379) is accepted to **ASPLOS 2024**.",
  },
  {
    date: "2023-11",
    tag: "Paper",
    text: "Our work [H3DFACT: Heterogeneous 3D Integrated CIM for Factorization with Holographic Perceptual Representations](https://arxiv.org/pdf/2404.04173.pdf) is accepted to **DATE 2024**.",
  },
  {
    date: "2023-10",
    tag: "Paper",
    text: "Our work [Silent Data Corruption in Robot Operating System: A Case for End-to-End System-Level Fault Analysis Using Autonomous UAVs](https://ieeexplore.ieee.org/document/10315202) is accepted to **IEEE TCAD**.",
  },
  {
    date: "2023-09",
    tag: "Award",
    text: "We release the [RobotPerf benchmark](https://robotperf.net) and win the **Best Paper Award** at the **IROS 2023** Robotics Benchmarking Workshop.",
  },
  {
    date: "2023-07",
    tag: "Paper",
    text: "Our work [SEE-MCAM: Scalable Multi-Bit FeFET Content Addressable Memories for Energy-Efficient Associative Search](https://arxiv.org/pdf/2310.04940.pdf) is accepted to **ICCAD 2023**.",
  },
  {
    date: "2023-07",
    tag: "Paper",
    text: "Our work [A 73.53TOPS/W 14.74TOPS Heterogeneous RRAM In-Memory and SRAM Near-Memory SoC for Hybrid Frame and Event-Based Target Tracking](https://ieeexplore.ieee.org/abstract/document/10210581) is accepted to **IEEE JSSC**.",
  },
  {
    date: "2023-05",
    tag: "Award",
    text: "Zishen is selected as a 2023 [**ML and Systems Rising Star**](https://mlsys-risingstars.github.io/).",
  },
  {
    date: "2023-05",
    tag: "Paper",
    text: "We present VPP, the vulnerability-proportional protection paradigm toward reliable autonomous machines, at the DOSSA-5 Workshop at **ISCA 2023**.",
  },
  {
    date: "2023-05",
    tag: "Paper",
    text: "We present our survey and prospective on neuro-symbolic AI toward cognitive AI systems at the Next-Gen AI System Workshop at **MLSys 2023**.",
  },
  {
    date: "2023-05",
    tag: "Talk",
    text: "Zishen presents [co-design for efficient and resilient autonomous machine computing](https://zishenwan.github.io/publication/ACM_SRC.pdf) at Georgia Tech EIC Lab, Georgia Tech Chips Day, the CoCoSys and CRNCH annual reviews, and CRIDC 2023.",
  },
  {
    date: "2023-04",
    tag: "Award",
    text: "Zishen is awarded the Georgia Tech **Roger P. Webb Graduate Research Assistant Excellence Award**.",
  },
  {
    date: "2023-02",
    tag: "Paper",
    text: "Our work [BERRY: Bit Error Robustness for Energy-Efficient Reinforcement Learning-Based Autonomous Systems](https://zishenwan.github.io/publication/dac23_berry.pdf) is accepted to **DAC 2023**.",
  },
  {
    date: "2023-01",
    tag: "Award",
    text: "[AutoPilot](https://ieeexplore.ieee.org/document/9923818) is selected as an Honorable Mention in **IEEE Micro Top Picks 2023**.",
  },

  // ---------------- 2022 ----------------
  {
    date: "2022-12",
    tag: "Paper",
    text: "Our work [MAVFI: An End-to-End Fault Analysis Framework with Anomaly Detection and Recovery for Micro Aerial Vehicles](https://arxiv.org/pdf/2105.12882.pdf) is accepted to **DATE 2023**.",
  },
  {
    date: "2022-12",
    tag: "Paper",
    text: "Our work [Real-Time Fully Unsupervised Domain Adaptation for Lane Detection in Autonomous Driving](https://arxiv.org/pdf/2306.16660.pdf) is accepted to **DATE 2023**.",
  },
  {
    date: "2022-11",
    tag: "Award",
    text: "Zishen wins **1st place in the ACM/SIGBED Student Research Competition**.",
  },
  {
    date: "2022-10",
    tag: "Paper",
    text: "Our work [A 73.53TOPS/W 14.74TOPS Heterogeneous RRAM In-Memory and SRAM Near-Memory SoC for Hybrid Frame and Event-Based Target Tracking](https://ieeexplore.ieee.org/abstract/document/10067544) is accepted to **ISSCC 2023**.",
  },
  {
    date: "2022-10",
    tag: "Service",
    text: "We co-found the MLPerf (MLCommons) Resilience and Robustness Research Working Group.",
  },
  {
    date: "2022-10",
    tag: "Talk",
    text: "Zishen speaks on efficient software-hardware co-design for robotic computing at the 2022 IBM AI Compute Symposium.",
  },
  {
    date: "2022-09",
    tag: "Award",
    text: "Zishen is awarded the **Qualcomm Fellowship**.",
  },
  {
    date: "2022-07",
    tag: "Paper",
    text: "Our work [Analyzing and Improving Resilience and Robustness of Autonomous Systems](https://zishenwan.github.io/publication/Wan2022ICCAD.pdf) is accepted to **ICCAD 2022**.",
  },
  {
    date: "2022-07",
    tag: "Paper",
    text: "Our work [Automatic Domain-Specific SoC Design for Autonomous Unmanned Aerial Vehicles](https://ieeexplore.ieee.org/document/9923818) is accepted to **MICRO 2022**.",
  },
  {
    date: "2022-06",
    tag: "Paper",
    text: "Our work [QuaRL: Quantization for Fast and Environmentally Sustainable Reinforcement Learning](https://arxiv.org/pdf/1910.01055.pdf) is accepted to **TMLR** and featured by the [Google AI Blog](https://ai.googleblog.com/2022/09/quantization-for-fast-and.html).",
  },
  {
    date: "2022-06",
    tag: "Talk",
    text: "Zishen speaks on the plenary panel “Reliability of Autonomous Machines” at **COMPSAC 2022**.",
  },
  {
    date: "2022-04",
    tag: "Award",
    text: "Zishen is selected as a **DAC Young Fellow** at **DAC 2022**.",
  },
  {
    date: "2022-04",
    tag: "Paper",
    text: "Our work [Robotic Computing on FPGAs: Current Progress, Research Challenges, and Opportunities](https://arxiv.org/pdf/2205.07149.pdf) is accepted to **AICAS 2022**.",
  },
  {
    date: "2022-03",
    tag: "Paper",
    text: "Our work [Roofline Model for UAVs: A Bottleneck Analysis Tool for Onboard Compute Characterization of Autonomous UAVs](https://arxiv.org/pdf/2204.10898.pdf) is accepted to **ISPASS 2022**.",
  },
  {
    date: "2022-02",
    tag: "Paper",
    text: "Our work [Improving Compute In-Memory ECC Reliability with Successive Correction](https://dl.acm.org/doi/abs/10.1145/3489517.3530526) is accepted to **DAC 2022**.",
  },
  {
    date: "2022-01",
    tag: "Paper",
    text: "Our work [An Energy-Efficient and Runtime-Reconfigurable FPGA-Based Accelerator for Robotic Localization Systems](https://arxiv.org/pdf/2202.08952.pdf) is accepted to **CICC 2022**.",
  },
  {
    date: "2022-01",
    tag: "Paper",
    text: "Our invited paper [Circuit and System Technologies for Energy-Efficient Edge Robotics](https://zishenwan.github.io/publication/ASPDAC2022.pdf) appears at **ASP-DAC 2022**.",
  },
  {
    date: "2022-01",
    tag: "Award",
    text: "Zishen is awarded the **CRNCH PhD Fellowship** by the Georgia Tech Center for Research into Novel Computing Hierarchies.",
  },

  // ---------------- 2021 ----------------
  {
    date: "2021-12",
    tag: "Award",
    text: "Zishen is selected as a **DAC Young Fellow** and wins the **Best Presentation Award** at **DAC 2021**.",
  },
  {
    date: "2021-11",
    tag: "Paper",
    text: "Our work [FRL-FI: Transient Fault Analysis for Federated Reinforcement Learning-Based Navigation Systems](https://arxiv.org/pdf/2203.07276.pdf) is accepted to **DATE 2022**.",
  },
  {
    date: "2021-08",
    tag: "Talk",
    text: "Zishen speaks on fault analysis for autonomous machine reliability at the Center for Brain-Inspired Computing (C-BRIC), a DARPA/SRC JUMP research center.",
  },
  {
    date: "2021-06",
    tag: "Book",
    text: "Our book [Robotic Computing on FPGAs](https://www.morganclaypool.com/doi/10.2200/S01101ED1V01Y202105CAC056) is published in **Synthesis Lectures on Computer Architecture**, with key observations appearing as a [survey](https://zishenwan.github.io/publication/CAS2021.pdf) in **IEEE CAS-M**.",
  },
  {
    date: "2021-04",
    tag: "Paper",
    text: "Our work [An Energy-Efficient Quad-Camera Visual System for Autonomous Machines on FPGA Platform](https://arxiv.org/pdf/2104.00192) is accepted to **AICAS 2021**.",
  },
  {
    date: "2021-04",
    tag: "Paper",
    text: "Our work [iELAS: An ELAS-Based Energy-Efficient Accelerator for Real-Time Stereo Matching on FPGA Platform](https://arxiv.org/pdf/2104.05112.pdf) is accepted to **AICAS 2021**.",
  },
  {
    date: "2021-03",
    tag: "Paper",
    text: "We present ActorQ, quantization for actor-learner distributed reinforcement learning, at the **ICLR HEAT Workshop 2021**.",
  },
  {
    date: "2021-02",
    tag: "Paper",
    text: "Our work [Analyzing and Improving Fault Tolerance of Learning-Based Navigation Systems](https://arxiv.org/pdf/2111.04957.pdf) is accepted to **DAC 2021**.",
  },

  // ---------------- 2020 ----------------
  {
    date: "2020-12",
    tag: "Award",
    text: "[The Sky Is Not the Limit](https://zishenwan.github.io/publication/CAL2020.pdf) is selected as a **Best Paper of IEEE Computer Architecture Letters**, with an invited presentation at **HPCA 2021**.",
  },
  {
    date: "2020-12",
    tag: "Paper",
    text: "Our work [A Survey of FPGA-Based Robotic Computing](https://zishenwan.github.io/publication/CAS2021.pdf) is accepted to **IEEE Circuits and Systems Magazine**.",
  },
  {
    date: "2020-07",
    tag: "Award",
    text: "[Algorithm-hardware co-design of adaptive floating-point encodings](https://zishenwan.github.io/publication/DAC2020.pdf) wins the **Best Paper Award** at **DAC 2020**.",
  },
  {
    date: "2020-07",
    tag: "Talk",
    text: "Zishen gives talks on micro aerial vehicle fault injection and detection at the Harvard VLSI-Arch Lab, and on edge computing for aerial robots at the Georgia Tech ICS Lab.",
  },
  {
    date: "2020-03",
    tag: "Paper",
    text: "Our work [The Sky Is Not the Limit: A Visual Performance Model for Cyber-Physical Co-Design in Autonomous Machines](https://zishenwan.github.io/publication/CAL2020.pdf) is accepted to **IEEE CAL**.",
  },
  {
    date: "2020-02",
    tag: "Paper",
    text: "Our work [Algorithm-Hardware Co-Design of Adaptive Floating-Point Encodings for Resilient Deep Learning Inference](https://zishenwan.github.io/publication/DAC2020.pdf) is accepted to **DAC 2020**.",
  },
  {
    date: "2020-01",
    tag: "Paper",
    text: "We present QuaRL, quantized reinforcement learning, at the **MLSys ReCoML Workshop 2020**.",
  },
];
