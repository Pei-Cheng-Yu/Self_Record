/* Public paper catalog. Maintained via scripts/add-paper.cjs. */
const CATALOG = [
  {
    "title": "Detecting hallucinations in large language models using semantic entropy",
    "url": "https://www.nature.com/articles/s41586-024-07421-0",
    "category": "Evaluation",
    "uses": [],
    "tags": [],
    "summary": "Measures uncertainty over meanings across sampled answers to detect confabulations.",
    "guide": "",
    "topic": "",
    "added": "2026-11-27"
  },
  {
    "title": "Ask, Answer, or Act: Learning Interaction Modes for Tool-Use Agents",
    "url": "https://aclanthology.org/2026.emnlp-main.1335/",
    "category": "LLM Agents",
    "uses": [],
    "tags": [],
    "summary": "A planner explicitly chooses to ask, answer, or use a tool; executor feedback supervises the choice.",
    "guide": "",
    "topic": "",
    "added": "2026-11-27"
  },
  {
    "title": "CacheBlend: Fast Large Language Model Serving for RAG with Cached Knowledge Fusion",
    "url": "https://arxiv.org/abs/2405.16444",
    "category": "Infrastructure",
    "uses": [
      "RAG Serving"
    ],
    "tags": [],
    "summary": "Reuses KV states for retrieved text chunks and selectively recomputes states to account for preceding text.",
    "guide": "",
    "topic": "",
    "added": "2026-11-27",
    "dive": {
      "question": "一段文字在不同檢索文件後面出現時，它原本的 KV 還能用多少？",
      "method": "先保留各段預算好的 KV，再選擇部分 token 重算，補回前文改變造成的影響。",
      "evidence": "作者比較完整 prefill 與快取重用方案，在三個開源模型、四個資料集上同時觀察 TTFT、吞吐量與生成品質。",
      "check": "如果只比較首個 token 的延遲，會漏掉哪一項品質代價？回到原文對照完整 prefill 的基準。"
    }
  },
  {
    "title": "ParaRecover: A Process-Level Benchmark for Error Localization and Recovery in Parallel Tool-Use Agents",
    "url": "https://aclanthology.org/2026.emnlp-main.975/",
    "category": "Evaluation",
    "uses": [],
    "tags": [],
    "summary": "Tests whether a tool-using agent can locate and recover from intermediate failures in parallel branches.",
    "guide": "",
    "topic": "",
    "added": "2026-11-27"
  },
  {
    "title": "Self-Improvement Memory Enables Continual Recursive Self-Improvement",
    "url": "https://arxiv.org/abs/2611.18856",
    "category": "Memory",
    "uses": [],
    "tags": [],
    "summary": "When a model or dataset changes, the last harness version preserves edits but may lose the reasons those edits helped.",
    "guide": "",
    "topic": "",
    "added": "2026-11-26"
  },
  {
    "title": "TeleChat to Xing4: Advancing Frontier Agentic Models on Domestic Chips and Frameworks",
    "url": "https://arxiv.org/abs/2611.22115",
    "category": "Infrastructure",
    "uses": [],
    "tags": [],
    "summary": "Long-running agent rollouts have variable durations, creating scheduling and training bottlenecks at scale.",
    "guide": "",
    "topic": "",
    "added": "2026-11-26"
  },
  {
    "title": "WeVisForensics: Self-Evolving Agent for Omni AI-Generated Video Detection",
    "url": "https://arxiv.org/abs/2611.21373",
    "category": "Multi-Agent Systems",
    "uses": [],
    "tags": [],
    "summary": "Brief video or audio artifacts are easy to miss, and improving an investigator alone leaves its specialist inspectors unchanged.",
    "guide": "",
    "topic": "",
    "added": "2026-11-26"
  },
  {
    "title": "SWE-CoWork: Benchmarking Coding Agents as Digital Employees in Organizations",
    "url": "https://arxiv.org/abs/2611.20218",
    "category": "Evaluation",
    "uses": [],
    "tags": [],
    "summary": "A coding agent can pass many tests yet deliver an incomplete assignment because it missed a requirement, skipped a follow-up, or overstated completion.",
    "guide": "",
    "topic": "",
    "added": "2026-11-26"
  },
  {
    "title": "Gamer: A Generalist Vision-Language-Action Foundation Model for Long-Horizon Real-Time Game Agent",
    "url": "https://arxiv.org/abs/2611.18397",
    "category": "LLM Agents",
    "uses": [],
    "tags": [],
    "summary": "Long-horizon game agents must act in real time while preserving progress across finite context windows and sparse rewards.",
    "guide": "",
    "topic": "",
    "added": "2026-11-26"
  },
  {
    "title": "Jeveration: System One Models Now Generate",
    "url": "https://arxiv.org/abs/2611.24738",
    "category": "Infrastructure",
    "uses": [],
    "tags": [],
    "summary": "In single-pass image generation, independently predicting positions can mix mutually incompatible visual choices.",
    "guide": "",
    "topic": "",
    "added": "2026-11-26"
  },
  {
    "title": "PCBRouteAgent: How Close Are LLM Agents to Becoming PCB Routing Engineers?",
    "url": "https://arxiv.org/abs/2611.08175",
    "category": "LLM Agents",
    "uses": [],
    "tags": [],
    "summary": "A board-level routing plan can fail when the detailed router encounters a local geometric or design-rule constraint.",
    "guide": "",
    "topic": "",
    "added": "2026-11-26"
  },
  {
    "title": "OneTrans-GSR: A Generative Slate Ranking Paradigm Unifying Reranking and Mix-Ranking with One Autoregressive Transformer",
    "url": "https://arxiv.org/abs/2611.04720",
    "category": "Strategy",
    "uses": [],
    "tags": [],
    "summary": "Scoring recommendation items individually leaves the composition of the final mixed slate to hand-tuned rules.",
    "guide": "",
    "topic": "",
    "added": "2026-11-26"
  },
  {
    "title": "From Pixels to Actions--Towards Native Vision-Language-Action Policies",
    "url": "https://arxiv.org/abs/2611.06918",
    "category": "Robotics",
    "uses": [],
    "tags": [],
    "summary": "The final output of a visual encoder may discard local geometry or depth cues that a robot needs for choosing an action.",
    "guide": "",
    "topic": "",
    "added": "2026-11-26"
  },
  {
    "title": "SLA: Scaling Spatial-Language-Action Model via Continual Pre-training",
    "url": "https://arxiv.org/abs/2611.08373",
    "category": "Robotics",
    "uses": [],
    "tags": [],
    "summary": "A robot policy initialized from 2D vision-language training may lack the spatial cues needed for precise manipulation.",
    "guide": "",
    "topic": "",
    "added": "2026-11-26"
  },
  {
    "title": "Advances in Agentic Computer Graphics",
    "url": "https://arxiv.org/abs/2611.01860",
    "category": "LLM Agents",
    "uses": [],
    "tags": [],
    "summary": "Graphics projects use agents to edit code, inspect renders, and refine outputs, but different terminology obscures common design choices.",
    "guide": "",
    "topic": "",
    "added": "2026-11-26"
  },
  {
    "title": "CoworkOS: Scaling Agent Coworkers for Real-world Automation",
    "url": "https://arxiv.org/abs/2611.03178",
    "category": "LLM Agents",
    "uses": [],
    "tags": [],
    "summary": "Long-running delegated work can lose files, decisions, and progress when a worker stops or a session changes.",
    "guide": "",
    "topic": "",
    "added": "2026-11-26"
  },
  {
    "title": "MoviEdit: Long-form Multi-Shot Video Editing Made Easy",
    "url": "https://arxiv.org/abs/2611.02737",
    "category": "Simulation",
    "uses": [],
    "tags": [],
    "summary": "An edit that looks correct in one shot can disappear or change identity after a camera cut.",
    "guide": "",
    "topic": "",
    "added": "2026-11-26"
  },
  {
    "title": "Video Generation Meets Agent Harness: Agentic Video Generation, Agentic World Modeling and Recursive Self-Improvement",
    "url": "https://arxiv.org/abs/2610.40191",
    "category": "LLM Agents",
    "uses": [],
    "tags": [],
    "summary": "Iterative video production can change many things, making it hard to tell whether an improvement came from a revised output, persistent state, training, or evaluation.",
    "guide": "",
    "topic": "",
    "added": "2026-11-26"
  },
  {
    "title": "Behind Video Generation: Observations and Insights on Multimodal Understanding from Kling",
    "url": "https://arxiv.org/abs/2611.04916",
    "category": "Infrastructure",
    "uses": [],
    "tags": [],
    "summary": "When a generated video misses a reference or action, the error may originate in captions, conditioning, alignment, or evaluation.",
    "guide": "",
    "topic": "",
    "added": "2026-11-26"
  },
  {
    "title": "Wave Forcing: Towards Speed-of-Light Streaming Video Generation",
    "url": "https://arxiv.org/abs/2611.00859",
    "category": "Infrastructure",
    "uses": [],
    "tags": [],
    "summary": "Streaming video generators serialize denoising and cache refresh, limiting throughput and allowing drift over long rollouts.",
    "guide": "",
    "topic": "",
    "added": "2026-11-26"
  },
  {
    "title": "VFlash: Fast, Accurate Visual Planning via Flash Primitive Decoding",
    "url": "https://arxiv.org/abs/2611.08449",
    "category": "Spatial Reasoning",
    "uses": [],
    "tags": [],
    "summary": "A robot trajectory represented as many coordinate tokens can be slow to generate one coordinate at a time.",
    "guide": "",
    "topic": "",
    "added": "2026-11-26"
  },
  {
    "title": "Does Scaling Toward AGI Depend on What System-1 Lets System-2 Execute?",
    "url": "https://arxiv.org/abs/2610.39497",
    "category": "Strategy",
    "uses": [],
    "tags": [],
    "summary": "Calling an expensive model or tool on every candidate action wastes compute when few actions affect the outcome.",
    "guide": "",
    "topic": "",
    "added": "2026-11-26"
  },
  {
    "title": "Harness-S: Learning from Sibling Harnesses for Generalizable Agent Training",
    "url": "https://arxiv.org/abs/2611.04277",
    "category": "LLM Agents",
    "uses": [],
    "tags": [],
    "summary": "Repeated retries under one harness can reproduce the same failure, while an alternative harness can elicit a successful strategy from the same model.",
    "guide": "",
    "topic": "",
    "added": "2026-11-26"
  },
  {
    "title": "HairDeck: Animation-Ready Stylized Hair Cards from a Single Image",
    "url": "https://arxiv.org/abs/2610.40599",
    "category": "Simulation",
    "uses": [],
    "tags": [],
    "summary": "Serially predicting the control points of a hairstyle imposes an arbitrary order and slows asset generation.",
    "guide": "",
    "topic": "",
    "added": "2026-11-26"
  },
  {
    "title": "Work Agents: Systems, Capabilities, and Optimization",
    "url": "https://arxiv.org/abs/2610.35845",
    "category": "LLM Agents",
    "uses": [],
    "tags": [],
    "summary": "Answer quality alone says little about whether a system can complete delegated work over time in a changing workspace.",
    "guide": "",
    "topic": "",
    "added": "2026-11-26"
  },
  {
    "title": "VibeGame: Prompt-to-Game Development with AI-Native Engine and Self-Evolving Adversarial Agent Team",
    "url": "https://arxiv.org/abs/2610.33106",
    "category": "Multi-Agent Systems",
    "uses": [],
    "tags": [],
    "summary": "Generating code and assets separately gives little assurance that an assembled game actually behaves as intended.",
    "guide": "",
    "topic": "",
    "added": "2026-11-26"
  },
  {
    "title": "HiSTEVE 1.0: Harnessing Human-Interface VLA Agents for Open-World Games",
    "url": "https://arxiv.org/abs/2610.31162",
    "category": "LLM Agents",
    "uses": [],
    "tags": [],
    "summary": "A high-level planner needs to know which subtasks a low-level policy can execute and when it is time to choose the next one.",
    "guide": "",
    "topic": "",
    "added": "2026-11-26"
  },
  {
    "title": "EmbeddingGemma 2: Unified and Efficient Multimodal Representations",
    "url": "https://arxiv.org/abs/2610.37364",
    "category": "Infrastructure",
    "uses": [],
    "tags": [],
    "summary": "Searching across text, pictures, sound, and video typically requires aligning several encoders under a compute budget.",
    "guide": "",
    "topic": "",
    "added": "2026-11-26"
  },
  {
    "title": "A Broader Look into MLLM's Retrieval Heads",
    "url": "https://arxiv.org/abs/2610.32411",
    "category": "Spatial Reasoning",
    "uses": [],
    "tags": [],
    "summary": "It is unclear whether a multimodal model uses different attention heads to retrieve the same fact when it is spoken or shown on screen.",
    "guide": "",
    "topic": "",
    "added": "2026-11-26"
  },
  {
    "title": "OmniShowcase: Omnidirectional Subject-Consistent Video Generation from Multi-View Images",
    "url": "https://arxiv.org/abs/2610.35684",
    "category": "Simulation",
    "uses": [],
    "tags": [],
    "summary": "A subject can change shape or identity when a generated video reveals surfaces missing from its reference views.",
    "guide": "",
    "topic": "",
    "added": "2026-11-26"
  },
  {
    "title": "ThinkWorld: World Imagination Reinforces Chain-of-Dynamics Reasoning",
    "url": "https://arxiv.org/abs/2610.37666",
    "category": "Robotics",
    "uses": [],
    "tags": [],
    "summary": "Human videos are plentiful but rarely include robot action labels, making it difficult to transfer their demonstrations.",
    "guide": "",
    "topic": "",
    "added": "2026-11-26"
  },
  {
    "title": "Look Only When Needed: Certificate-Guided Visual Routing for Efficient Diffusion VLMs",
    "url": "https://arxiv.org/abs/2610.36671",
    "category": "Infrastructure",
    "uses": [],
    "tags": [],
    "summary": "A diffusion vision-language model can spend most of its decoding compute reprocessing an image even at steps where the image would leave its prediction unchanged.",
    "guide": "",
    "topic": "",
    "added": "2026-11-26"
  },
  {
    "title": "A-RSI: Adaptive Task Refresh for Zero-Data Multimodal Self-Improvement",
    "url": "https://arxiv.org/abs/2610.38568",
    "category": "Strategy",
    "uses": [],
    "tags": [],
    "summary": "A self-training model can exhaust the learning signal in its current tasks or reinforce its own mistaken answers.",
    "guide": "",
    "topic": "",
    "added": "2026-11-26"
  },
  {
    "title": "StreamVibe: Proactive Video Agents for Evolving User Intent",
    "url": "https://arxiv.org/abs/2610.34662",
    "category": "LLM Agents",
    "uses": [],
    "tags": [],
    "summary": "A proactive video assistant must infer an unspoken goal, notice when it changes, and choose an appropriate moment to respond.",
    "guide": "",
    "topic": "",
    "added": "2026-11-26"
  },
  {
    "title": "Hy-Nomas: Towards Free-form Interactive World Generation",
    "url": "https://arxiv.org/abs/2610.36729",
    "category": "Simulation",
    "uses": [],
    "tags": [],
    "summary": "In multi-turn video generation, an old command can keep affecting later scenes after its intended effect should end.",
    "guide": "",
    "topic": "",
    "added": "2026-11-26"
  },
  {
    "title": "Reading, Writing, Sharing, and Interacting with the World through Video",
    "url": "https://arxiv.org/abs/2610.31668",
    "category": "Simulation",
    "uses": [],
    "tags": [],
    "summary": "A visually coherent clip can still imply a world with inconsistent state or impossible action consequences.",
    "guide": "",
    "topic": "",
    "added": "2026-11-26"
  },
  {
    "title": "PDRVLA: A Vision-Language-Action Model with Physical Dynamics Representations",
    "url": "https://arxiv.org/abs/2610.37381",
    "category": "Robotics",
    "uses": [],
    "tags": [],
    "summary": "A robot needs information about future physical dynamics, but synthesizing a video at every control step adds latency.",
    "guide": "",
    "topic": "",
    "added": "2026-11-26"
  },
  {
    "title": "Cache Engineering for Agents",
    "url": "https://arxiv.org/abs/2610.28577",
    "category": "Infrastructure",
    "uses": [],
    "tags": [],
    "summary": "Editing an early part of a long agent trajectory invalidates later KV states under ordinary prefix caching, even when the later text is retained.",
    "guide": "",
    "topic": "",
    "added": "2026-11-26",
    "dive": {
      "question": "如果兩次請求的 token 完全相同，為什麼 serving engine 還可能拿到不同的 KV 狀態？",
      "method": "agent 可以用 drop 排除部分位置的快取，再用 repos 調整保留 key 的位置編碼。引擎追蹤這些操作的歷史。",
      "evidence": "作者指出相同文字前綴可以對應到不同快取狀態，並設計 AKV 引擎處理這種重用問題。閱讀實驗時分開記錄任務準確率與重新 prefill 的成本。",
      "check": "畫出兩條 token 相同、drop 歷史不同的軌跡。哪一步需要引擎額外記錄，才能在下次請求找回正確狀態？"
    }
  },
  {
    "title": "Matrix-Game 4.0: Harnessing Video Models for Real-Time Playable Game Worlds",
    "url": "https://arxiv.org/abs/2610.27999",
    "category": "Simulation",
    "uses": [],
    "tags": [],
    "summary": "A photorealistic video can lose game state or violate a game rule after a player acts.",
    "guide": "",
    "topic": "",
    "added": "2026-11-26"
  },
  {
    "title": "SolarRenderer: Few-Step Generative Reference Rendering",
    "url": "https://arxiv.org/abs/2610.28630",
    "category": "Simulation",
    "uses": [],
    "tags": [],
    "summary": "A renderer must preserve camera motion and layout from a coarse scene while filling in its missing appearance.",
    "guide": "",
    "topic": "",
    "added": "2026-11-26"
  },
  {
    "title": "Agent World Model in the Wild: Computer-Use Agent Environment Synthesis",
    "url": "https://arxiv.org/abs/2610.26828",
    "category": "Synthetic Data",
    "uses": [],
    "tags": [],
    "summary": "Training computer-use agents needs executable tasks with known solutions and trustworthy completion checks.",
    "guide": "",
    "topic": "",
    "added": "2026-11-26"
  },
  {
    "title": "IQuest-Q1: Advancing Foundation Capabilities for Agentic CLI Systems",
    "url": "https://arxiv.org/abs/2610.30949",
    "category": "Coding Agents",
    "uses": [],
    "tags": [],
    "summary": "A model trained for one command-line workflow may lack behaviors that another coding scaffold elicits.",
    "guide": "",
    "topic": "",
    "added": "2026-11-26"
  },
  {
    "title": "Learning to Think and Explore in 3D World",
    "url": "https://arxiv.org/abs/2610.21783",
    "category": "Spatial Reasoning",
    "uses": [],
    "tags": [],
    "summary": "One initial view may hide the evidence an agent needs for a spatial question.",
    "guide": "",
    "topic": "",
    "added": "2026-11-26"
  },
  {
    "title": "HexaShell: A Universal Harness for Robot Coding Agents in Simulation and the Real World",
    "url": "https://arxiv.org/abs/2610.23479",
    "category": "Robotics",
    "uses": [],
    "tags": [],
    "summary": "Robot coding agents often rely on task-specific scripts that are costly to move across simulators or physical robots.",
    "guide": "",
    "topic": "",
    "added": "2026-11-26"
  },
  {
    "title": "OpenVLHarness: Real World Visual Agentic Tool-Use with Multimodal Memory",
    "url": "https://arxiv.org/abs/2610.26860",
    "category": "LLM Agents",
    "uses": [],
    "tags": [],
    "summary": "More reasoning alone cannot produce a measurement or recover an earlier image that is no longer accessible.",
    "guide": "",
    "topic": "",
    "added": "2026-11-26"
  },
  {
    "title": "Learning from Fleet Experience: Collective Experience Learning Across 96 Robots",
    "url": "https://arxiv.org/abs/2610.25736",
    "category": "Robotics",
    "uses": [],
    "tags": [],
    "summary": "Collecting a human correction for every robot failure limits how much a fleet can learn after deployment.",
    "guide": "",
    "topic": "",
    "added": "2026-11-26"
  },
  {
    "title": "MemT-1.0: Towards Memory-Native Evolution",
    "url": "https://arxiv.org/abs/2610.26825",
    "category": "Memory",
    "uses": [],
    "tags": [],
    "summary": "Replaying a long interaction consumes compute and memory even when little of it helps the next turn.",
    "guide": "",
    "topic": "",
    "added": "2026-11-26"
  },
  {
    "title": "Into the Unknown: Benchmarking AI agents on open scientific research problems",
    "url": "https://arxiv.org/abs/2610.19159",
    "category": "Evaluation",
    "uses": [],
    "tags": [],
    "summary": "A convincing follow-up paper can claim experiments that never happened, and open research questions lack a single answer key.",
    "guide": "",
    "topic": "",
    "added": "2026-11-26"
  },
  {
    "title": "Scaling in Games: Continued Pre-Training For Embodied Agents In Diverse Virtual Worlds",
    "url": "https://arxiv.org/abs/2610.28698",
    "category": "Simulation",
    "uses": [],
    "tags": [],
    "summary": "More gameplay demonstrations may teach a familiar game without transferring to a distant game with different rules.",
    "guide": "",
    "topic": "",
    "added": "2026-11-26"
  },
  {
    "title": "Has GPT-6-Astra Achieved Embodied Intelligence?",
    "url": "https://arxiv.org/abs/2610.22471",
    "category": "Robotics",
    "uses": [],
    "tags": [],
    "summary": "Success in a simulator can conceal the cost of demonstrations, long deliberation, or unrecoverable physical actions.",
    "guide": "",
    "topic": "",
    "added": "2026-11-26"
  },
  {
    "title": "CoEvo-RSI: When Harnesses Evolve, Which Models Should Follow?",
    "url": "https://arxiv.org/abs/2610.25078",
    "category": "LLM Agents",
    "uses": [],
    "tags": [],
    "summary": "Improving a harness can introduce steps its current model cannot reliably perform, or hide abilities the model already has.",
    "guide": "",
    "topic": "",
    "added": "2026-11-26"
  },
  {
    "title": "SpatialScout: Can VLM Agents Actively Explore and Map 3D Scenes?",
    "url": "https://arxiv.org/abs/2610.26659",
    "category": "Spatial Reasoning",
    "uses": [],
    "tags": [],
    "summary": "An agent can answer a question about a scene while still placing objects at the wrong metric coordinates.",
    "guide": "",
    "topic": "",
    "added": "2026-11-26"
  },
  {
    "title": "Pack Light, CarryOn: Building Object-Oriented Context for Long-Horizon Agents",
    "url": "https://arxiv.org/abs/2610.18784",
    "category": "Memory",
    "uses": [],
    "tags": [],
    "summary": "A resumed agent often rereads the history of how it made progress even when only the resulting state matters.",
    "guide": "",
    "topic": "",
    "added": "2026-11-26"
  },
  {
    "title": "To Diff or Not to Diff? Structure-Aware and Adaptive Output Formats for Efficient LLM-based Code Editing",
    "url": "https://aclanthology.org/2026.findings-acl.1483/",
    "category": "Coding Agents",
    "uses": [],
    "tags": [],
    "summary": "Studies structure-aware partial-code edits and adaptive choice between diff output and full-code generation.",
    "guide": "Sections 3–4, edit application and accuracy/cost evaluation. Draw full-file replacement, partial edit and tool application separately.",
    "topic": "",
    "added": "2026-10-21"
  },
  {
    "title": "Urbex: Agentic Spatial Grounding for City-Scale 3D Scenes",
    "url": "https://arxiv.org/abs/2610.18356",
    "category": "Spatial Reasoning",
    "uses": [
      "Research Tracking"
    ],
    "tags": [
      "planning",
      "tool-use",
      "runtime"
    ],
    "summary": "Urbex grounds natural-language references in city-scale 3D scenes through active multi-view search rather than exhaustive candidate ranking.",
    "guide": "Section 3 for the search interface and rewards, then Section 4.5 and Appendix D for box diagnostics.",
    "topic": "Navigation & Spatial Reasoning",
    "added": "2026-10-21"
  },
  {
    "title": "RoTA-Bench: Evaluating 3D Spatial Reasoning through Interactive Projection Alignment",
    "url": "https://arxiv.org/abs/2610.17665",
    "category": "Evaluation",
    "uses": [
      "Research Tracking"
    ],
    "tags": [
      "benchmark",
      "planning"
    ],
    "summary": "RoTA-Bench evaluates closed-loop 3D understanding by asking models to rotate objects until their 2D silhouettes match a target.",
    "guide": "Section 3 for construction and metrics, then Section 5.2–5.4 for failure diagnosis.",
    "topic": "Evaluation & Rewards",
    "added": "2026-10-21"
  },
  {
    "title": "Harness\\^2: Recursive Agent Harnessing for an Open World",
    "url": "https://arxiv.org/abs/2610.14224",
    "category": "LLM Agents",
    "uses": [
      "Research Tracking"
    ],
    "tags": [
      "tool-use",
      "runtime",
      "agent-memory"
    ],
    "summary": "Harness² adapts a frozen-model agent’s execution harness for each task and accumulates evidence to improve future harness adaptation.",
    "guide": "Sections 2.2–2.3 for the two recursions, then Section 4 and Appendix F for cost and failure limits.",
    "topic": "",
    "added": "2026-10-21"
  },
  {
    "title": "Reflex: Visually Grounded Reactive Humanoid Control",
    "url": "https://arxiv.org/abs/2610.12772",
    "category": "Robotics",
    "uses": [
      "Research Tracking"
    ],
    "tags": [
      "robotics",
      "planning"
    ],
    "summary": "Reflex learns humanoid whole-body box catching through staged control, object-dynamics inference, and egocentric visual grounding.",
    "guide": "Section IV for the three stages, then Section V-F and VI for real deployment and limitations.",
    "topic": "Policies & Manipulation",
    "added": "2026-10-21"
  },
  {
    "title": "AesCode: Aesthetic Code Generation with Decoupled Cross-Modal Rewards",
    "url": "https://arxiv.org/abs/2610.18860",
    "category": "Coding Agents",
    "uses": [
      "Research Tracking",
      "Game Factory"
    ],
    "tags": [
      "tool-use",
      "runtime",
      "game-generation"
    ],
    "summary": "AesCode generates editable visual artifacts as code using prompt-authoritative content, image-based aesthetic guidance, and decoupled rule and visual rewards.",
    "guide": "Method’s graph/reward sections, then Final Evaluation Protocol and reward ablations.",
    "topic": "",
    "added": "2026-10-21"
  },
  {
    "title": "MAI-Gym: An Open All-in-One Platform for GUI Agent Evaluation and RL Training across Mobile and Computer Environments",
    "url": "https://arxiv.org/abs/2610.20939",
    "category": "Infrastructure",
    "uses": [
      "Research Tracking"
    ],
    "tags": [
      "tool-use",
      "runtime"
    ],
    "summary": "MAI-Gym unifies GUI evaluation, data collection, environment/task synthesis, and online RL across mobile, desktop, and web.",
    "guide": "Section 3.1–3.5 for the shared runtime and verifier pipeline, then Section 4 for scale and transfer.",
    "topic": "",
    "added": "2026-10-21"
  },
  {
    "title": "3DCodeVerse: Exploring 3D Worlds as Code",
    "url": "https://arxiv.org/abs/2610.22341",
    "category": "Coding Agents",
    "uses": [
      "Research Tracking",
      "Game Factory"
    ],
    "tags": [
      "planning",
      "tool-use",
      "runtime",
      "game-generation"
    ],
    "summary": "3DCodeVerse combines executable 3D program data, an iterative coding harness, and open-model studies for editable objects, articulated assets, scenes, and graphics.",
    "guide": "Sections 3–4 for data units and gates, Section 6 for simulation applications, and Appendix A for tools.",
    "topic": "Simulation & Environments",
    "added": "2026-10-21"
  },
  {
    "title": "Self-Evolving Agent Harness",
    "url": "https://arxiv.org/abs/2610.18813",
    "category": "LLM Agents",
    "uses": [
      "Research Tracking"
    ],
    "tags": [
      "tool-use",
      "runtime",
      "agent-memory"
    ],
    "summary": "Self-Evolving Agent Harness formalizes persistent feedback-driven revisions of prompts, memory, workflows, code, and plugin composition around fixed model weights.",
    "guide": "Sections 2–3 for definitions and taxonomy; consult the linked long discussion for theory details.",
    "topic": "",
    "added": "2026-10-21"
  },
  {
    "title": "AgentSWE: Can Coding Agents Build the Agent You Actually Want?",
    "url": "https://arxiv.org/abs/2610.13361",
    "category": "Evaluation",
    "uses": [
      "Research Tracking"
    ],
    "tags": [
      "benchmark",
      "tool-use",
      "runtime"
    ],
    "summary": "AgentSWE tests whether coding agents create, edit, and optimize agents that satisfy user requirements on held-out cases.",
    "guide": "Sections 3–4 for commissions and acceptance, then Section 5.3 and AgentSWE-Lite.",
    "topic": "",
    "added": "2026-10-21"
  },
  {
    "title": "S-Space: Exploring Spatial Workspace in Multimodal Language Models",
    "url": "https://arxiv.org/abs/2610.13527",
    "category": "Spatial Reasoning",
    "uses": [
      "Research Tracking"
    ],
    "tags": [
      "planning"
    ],
    "summary": "S-Space identifies a linear subspace of object-token activations carrying horizontal, vertical, and distance information, then uses it to diagnose spatial reasoning failures.",
    "guide": "Sections 2–3 for identification and causal intervention, then Section 5 for viewpoint failures.",
    "topic": "Navigation & Spatial Reasoning",
    "added": "2026-10-21"
  },
  {
    "title": "Agent-Reflex: Teaching Language Agents to Act Reflectively",
    "url": "https://arxiv.org/abs/2610.17953",
    "category": "LLM Agents",
    "uses": [
      "Research Tracking"
    ],
    "tags": [
      "tool-use",
      "runtime",
      "agent-memory"
    ],
    "summary": "Agent-Reflex trains tool-using agents to recover from noisy feedback and user corrections through mined reflection skills, SFT, and reflection-guided on-policy learning.",
    "guide": "Three-stage pipeline and noisy-tool ablations. Separate supervised reflection targets, on-policy optimization and inference-only reflection.",
    "topic": "",
    "added": "2026-10-21"
  },
  {
    "title": "Scaling Agentic Data for Long-Horizon Terminal Intelligence",
    "url": "https://arxiv.org/abs/2610.13166",
    "category": "Synthetic Data",
    "uses": [
      "Research Tracking"
    ],
    "tags": [
      "tool-use",
      "runtime"
    ],
    "summary": "TerminalHorizon synthesizes long-horizon terminal tasks by detecting work prematurely solved during environment construction and expanding tasks around a persistent goal.",
    "guide": "Section 2 for challenge-guided reconstruction; Section 3 for dataset composition and Section 4 for controls.",
    "topic": "",
    "added": "2026-10-21"
  },
  {
    "title": "FDE-Gym: The Last Mile of AI Delivery",
    "url": "https://arxiv.org/abs/2610.22350",
    "category": "Evaluation",
    "uses": [
      "Research Tracking"
    ],
    "tags": [
      "benchmark",
      "tool-use",
      "runtime"
    ],
    "summary": "FDE-Gym evaluates end-to-end AI delivery on 95 tasks with scripted stakeholders, modifiable customer systems, hidden constraints, and business-outcome grading.",
    "guide": "Sections 2–3 for the scoring contract and task anchors, then Section 5 and Limitations.",
    "topic": "",
    "added": "2026-10-21"
  },
  {
    "title": "Thinking Inertia: LLMs Keep Thinking When Told Not To",
    "url": "https://arxiv.org/abs/2610.11765",
    "category": "Evaluation",
    "uses": [
      "Research Tracking"
    ],
    "tags": [
      "benchmark",
      "tool-use",
      "runtime"
    ],
    "summary": "Thinking Inertia measures visible answer-only compliance and explicit pre-answer inference under no-thinking controls across models and answer spaces.",
    "guide": "Section 2 for metric definitions, then Section 3’s matched answer-space tests and Section 5.1.",
    "topic": "",
    "added": "2026-10-21"
  },
  {
    "title": "GroundingPI: A Grounding Foundation Model towards Physical Intelligence with Visual Primitives",
    "url": "https://arxiv.org/abs/2609.39601",
    "category": "Spatial Reasoning",
    "uses": [
      "Research Tracking"
    ],
    "tags": [
      "planning"
    ],
    "summary": "GroundingPI is a 4B perception model that emits quantized points and boxes and transfers its grounding features to robot manipulation and driving.",
    "guide": "Section 3 for primitives and training; Sections 4–5 for controlled physical-task transfer.",
    "topic": "Navigation & Spatial Reasoning",
    "added": "2026-10-21"
  },
  {
    "title": "MJev-Spatial: System One Spatial Intelligence via Native Attention Matching",
    "url": "https://arxiv.org/abs/2610.22276",
    "category": "Spatial Reasoning",
    "uses": [
      "Research Tracking"
    ],
    "tags": [
      "planning"
    ],
    "summary": "MJev-Spatial answers choices, numerical spatial questions, and image-point queries through direct candidate classification instead of generated answer text.",
    "guide": "Section 3 for candidate scoring and refinement; Section 4 and Appendix D for matched latency protocols.",
    "topic": "Navigation & Spatial Reasoning",
    "added": "2026-10-21"
  },
  {
    "title": "OpenGCUA: Toward a Fully Open Stack for Generalist Computer Use",
    "url": "https://arxiv.org/abs/2610.22200",
    "category": "LLM Agents",
    "uses": [
      "Research Tracking"
    ],
    "tags": [
      "tool-use",
      "runtime"
    ],
    "summary": "OpenGCUA studies generalist computer-use agents that choose observations, actions, and workflow across GUI and programmatic interfaces.",
    "guide": "Section 3 for code execution and harness-to-model transfer; Section 4 for real-device assumptions.",
    "topic": "",
    "added": "2026-10-21"
  },
  {
    "title": "Jeva: System One Models from First Principles",
    "url": "https://arxiv.org/abs/2610.18773",
    "category": "Infrastructure",
    "uses": [
      "Research Tracking"
    ],
    "tags": [
      "tool-use",
      "runtime"
    ],
    "summary": "Jeva independently encodes requests and reusable candidate options, then makes typed decisions with explicit null probability and set-conditioned scoring.",
    "guide": "Sections 3.1–3.4 for architecture and reuse invariants, then Section 4.4 for cache timing and numerical differences.",
    "topic": "",
    "added": "2026-10-21"
  },
  {
    "title": "Player-1: Learning to Play from Synthetic Experience",
    "url": "https://arxiv.org/abs/2610.20584",
    "category": "LLM Agents",
    "uses": [
      "Research Tracking",
      "Game Factory"
    ],
    "tags": [
      "planning",
      "tool-use",
      "runtime",
      "game-generation"
    ],
    "summary": "Player-1 post-trains game-control agents with curated demonstrations followed by PPO in sixteen synthetic environments.",
    "guide": "Section 3 for action semantics and synthetic rewards, then Section 5 for environment scaling.",
    "topic": "Data & Learning",
    "added": "2026-10-21"
  },
  {
    "title": "RobotWorld: Benchmarking Multimodal Agents for Robot Use Across Diverse Tasks and Embodiments",
    "url": "https://arxiv.org/abs/2610.10409",
    "category": "Evaluation",
    "uses": [
      "Research Tracking"
    ],
    "tags": [
      "benchmark",
      "planning",
      "tool-use",
      "runtime"
    ],
    "summary": "RobotWorld tests multimodal agents on 84 simulated robot-use tasks across manipulation, mobile manipulation, locomotion, driving, and flight.",
    "guide": "Sections 3–4 for task contracts and checkers, then Section 6 for failure analysis.",
    "topic": "Evaluation & Rewards",
    "added": "2026-10-21"
  },
  {
    "title": "DiffusionART: Efficient, Stable and Scalable Reinforcement of Diffusion Models",
    "url": "https://arxiv.org/abs/2610.12572",
    "category": "Strategy",
    "uses": [
      "Research Tracking",
      "Game Factory"
    ],
    "tags": [
      "game-generation"
    ],
    "summary": "DiffusionART improves reward-guided image/video diffusion fine-tuning by aggregating endpoint rewards into a shared update direction and restoring excessive drift.",
    "guide": "Sections 3–4 for the objective analysis and update; Section 5 for matched GPU-hour comparisons.",
    "topic": "",
    "added": "2026-10-21"
  },
  {
    "title": "Scaling Trajectories for Complex Tasks through Recursive Self-Rewrite",
    "url": "https://arxiv.org/abs/2610.02826",
    "category": "LLM Agents",
    "uses": [
      "Research Tracking"
    ],
    "tags": [
      "runtime",
      "tool-use"
    ],
    "summary": "Recursive Self-Rewrite turns successful trajectories found by diverse harnesses into freshly executed, verifier-filtered training demonstrations for one general harness.",
    "guide": "Section 2.2 for leakage control and fresh execution, then Sections 3.3–3.5 for coverage and training comparisons.",
    "topic": "",
    "added": "2026-10-21"
  },
  {
    "title": "AgentGarten: Code Worlds for Evolving Agents",
    "url": "https://arxiv.org/abs/2610.12374",
    "category": "Simulation",
    "uses": [
      "Research Tracking",
      "Game Factory"
    ],
    "tags": [
      "world-model",
      "planning",
      "runtime",
      "tool-use",
      "game-generation"
    ],
    "summary": "AgentGarten combines executable physical worlds with a shared real-time neural renderer, then lets agents improve through repeated interaction and inherited playbooks.",
    "guide": "Section 2 for state/render separation, Section 5 for the practice loop, then Sections 3.4 and 7 for renderer training and limits.",
    "topic": "Simulation & Environments",
    "added": "2026-10-21"
  },
  {
    "title": "Long-WAM: Scaling the Context of World-Action Models",
    "url": "https://arxiv.org/abs/2610.10528",
    "category": "Robotics",
    "uses": [
      "Research Tracking"
    ],
    "tags": [
      "robotics",
      "world-model",
      "planning",
      "runtime",
      "tool-use"
    ],
    "summary": "Long-WAM combines autoregressive robot-video pretraining, causal world-action adaptation, and an optimized asynchronous runtime to use longer visual histories for control.",
    "guide": "Section 3.3 and Figure 6 for the context result, then Section 4 and Appendix G for the latency cost.",
    "topic": "World Models & Dynamics",
    "added": "2026-10-21"
  },
  {
    "title": "World Action Modeling with Progressive Visual Planning",
    "url": "https://arxiv.org/abs/2610.02508",
    "category": "Robotics",
    "uses": [
      "Research Tracking"
    ],
    "tags": [
      "robotics",
      "world-model",
      "planning"
    ],
    "summary": "ProWAM predicts sparse visual subgoals indexed by task progress and reuses their cached features to generate robot actions efficiently.",
    "guide": "Section 3 for progressive subgoals and cache reuse, then Section 4.4 for efficiency and horizon ablations.",
    "topic": "World Models & Dynamics",
    "added": "2026-10-21"
  },
  {
    "title": "From Traces to Agentic Worlds: Agentic Language World Models for Interactive Environment Simulation",
    "url": "https://arxiv.org/abs/2610.06100",
    "category": "LLM Agents",
    "uses": [
      "Research Tracking"
    ],
    "tags": [
      "world-model",
      "runtime",
      "tool-use"
    ],
    "summary": "Trace2Env reconstructs interaction traces into a worldbook and uses a stateful language-model agent to simulate digital environments without recreating their executable systems.",
    "guide": "Section 4.2–4.3 for state and transition authority, then Table 2 in Section 5.3 for real-environment replay.",
    "topic": "",
    "added": "2026-10-21"
  },
  {
    "title": "VeriHarness: Scaling Agentic Verification for Long-Horizon Tasks",
    "url": "https://arxiv.org/abs/2610.00972",
    "category": "Evaluation",
    "uses": [
      "Research Tracking",
      "Game Factory"
    ],
    "tags": [
      "runtime",
      "tool-use",
      "benchmark",
      "game-generation"
    ],
    "summary": "VeriHarness turns the same model used for generation into an evidence-seeking verifier that resolves disagreements, challenges consensus, and revises long-horizon artifacts.",
    "guide": "Sections 3.2–3.4 for the checking protocol, then Section 6 and Limitations for common-mode errors and cost.",
    "topic": "",
    "added": "2026-10-21"
  },
  {
    "title": "Recursive Game Creator: An Agentic Product-Level Experience-Oriented Game Harness",
    "url": "https://arxiv.org/abs/2610.08621",
    "category": "Coding Agents",
    "uses": [
      "Research Tracking",
      "Game Factory"
    ],
    "tags": [
      "runtime",
      "tool-use",
      "game-generation"
    ],
    "summary": "Recursive Game Creator iterates design, implementation, executable playtesting, and experience review to improve complete games using fixed model weights.",
    "guide": "Sections 3.2–3.3 for the Player and Reviewer, then Section 4.1 for strict game success versus quality scores.",
    "topic": "",
    "added": "2026-10-21"
  },
  {
    "title": "Native Action-Prior Learning from Videos for World Action Models",
    "url": "https://arxiv.org/abs/2610.03391",
    "category": "Robotics",
    "uses": [
      "Research Tracking"
    ],
    "tags": [
      "robotics",
      "world-model",
      "planning"
    ],
    "summary": "NAVA-WAM pretrains the action-generating expert directly from observation-only videos, then grounds it in robot actions using labeled demonstrations.",
    "guide": "Section 3.2 for the gradient path, Section 3.3 for asymmetric attention, then Section 4.3 for label-budget ablations.",
    "topic": "Data & Learning",
    "added": "2026-10-21"
  },
  {
    "title": "MotorMind: Scaffolding General Vision Language Models for Zero-Shot Robot Manipulation",
    "url": "https://arxiv.org/abs/2609.38078",
    "category": "Robotics",
    "uses": [
      "Research Tracking"
    ],
    "tags": [
      "robotics",
      "planning",
      "runtime",
      "tool-use"
    ],
    "summary": "MotorMind connects a frozen general VLM to robot manipulation through mid-level actions, asynchronous monitoring, verification, and background memory.",
    "guide": "Section 3.2–3.4 for action representation and interruption semantics, then Section 6 ablations.",
    "topic": "Embodied Agents & Harnesses",
    "added": "2026-10-21"
  },
  {
    "title": "Rethinking World-Action Model for Compositional and In-Context Robotic Manipulation",
    "url": "https://arxiv.org/abs/2610.02368",
    "category": "Robotics",
    "uses": [
      "Research Tracking"
    ],
    "tags": [
      "robotics",
      "world-model",
      "planning"
    ],
    "summary": "ViGAR separates visual subgoal planning from subgoal-conditioned world-action execution and lets a goal image steer new task compositions without updating model weights.",
    "guide": "Sections 4.1–4.3 for subgoal supervision and image-goal steering, then Section 5.5 for controlled ablations.",
    "topic": "Policies & Manipulation",
    "added": "2026-10-21"
  },
  {
    "title": "SuperNav: An Agentic Navigation System for Any Task in Any Scene",
    "url": "https://arxiv.org/abs/2610.12126",
    "category": "Robotics",
    "uses": [
      "Research Tracking"
    ],
    "tags": [
      "robotics",
      "planning",
      "runtime",
      "tool-use"
    ],
    "summary": "SuperNav equips a general multimodal model with navigation tools, procedural skills, and persistent task progress to handle varied requests in unfamiliar scenes.",
    "guide": "Sections 3.1–3.3 for tools and skills, then Section 4.4 and the limitations for what remains model-dependent.",
    "topic": "Navigation & Spatial Reasoning",
    "added": "2026-10-21"
  },
  {
    "title": "Multi-SWE-bench: A Multilingual Benchmark for Issue Resolving",
    "url": "https://arxiv.org/abs/2504.02605",
    "category": "Evaluation",
    "uses": [],
    "tags": [],
    "summary": "以多種程式語言的真實 repository issue 建立評測，檢查模型能否在專案中完成修復。",
    "guide": "",
    "topic": "",
    "added": "2026-10-14"
  },
  {
    "title": "Defects4C: Benchmarking Large Language Model Repair Capability with C/C++ Bugs",
    "url": "https://arxiv.org/abs/2510.11059",
    "category": "Evaluation",
    "uses": [],
    "tags": [],
    "summary": "收集 C/C++ 缺陷作為修復評測，讓不同模型可在同類缺陷上比較結果。",
    "guide": "",
    "topic": "",
    "added": "2026-10-14"
  },
  {
    "title": "CiL-Agent: Compiler-in-the-Loop LLM Agent for Memory-Safe C Program Repair",
    "url": "https://conf.researchr.org/details/ase-2026/ase-2026-research-track/197/Paper",
    "category": "Coding Agents",
    "uses": [
      "Coding Agents",
      "Research Tracking"
    ],
    "tags": [
      "tool-use",
      "benchmark"
    ],
    "summary": "Repairs C programs using structured compiler, static-analysis, and runtime diagnostics to select and refine patches.",
    "guide": "Read the diagnostic representation, candidate scoring, refinement loop, and tool-ablation protocol.",
    "topic": "",
    "added": "2026-10-10"
  },
  {
    "title": "Probe to Generate: Program Variant-Guided Test Augmentation for Repository-Level Repair Benchmarks",
    "url": "https://conf.researchr.org/details/ase-2026/ase-2026-research-track/238/Paper",
    "category": "Evaluation",
    "uses": [
      "Coding Agents",
      "Research Tracking"
    ],
    "tags": [
      "tool-use",
      "benchmark"
    ],
    "summary": "Augments repair-benchmark tests using behavior-changing program variants and behavior-preserving transformations.",
    "guide": "Read variant generation and the criteria for accepting new tests against a reference repair.",
    "topic": "",
    "added": "2026-10-10"
  },
  {
    "title": "Translation Tag Team: Formal Rules and LLMs Translate More Macros Together Than Apart",
    "url": "https://conf.researchr.org/details/ase-2026/ase-2026-research-track/116/Paper",
    "category": "Coding Agents",
    "uses": [
      "Coding Agents",
      "Research Tracking"
    ],
    "tags": [
      "tool-use",
      "benchmark"
    ],
    "summary": "Combines formal semantic rules with an LLM fallback to translate C macros into pure C.",
    "guide": "Read rule applicability, fallback handling, semantic failure cases, and whole-program analysis cost.",
    "topic": "",
    "added": "2026-10-10"
  },
  {
    "title": "Verifier-in-the-Loop LLM Solving of Heap Constraints for Concolic Execution",
    "url": "https://conf.researchr.org/details/ase-2026/ase-2026-research-track/80/Paper",
    "category": "Coding Agents",
    "uses": [
      "Coding Agents",
      "Research Tracking"
    ],
    "tags": [
      "tool-use",
      "benchmark"
    ],
    "summary": "Combines SMT solving for primitive constraints with LLM-generated heap models checked by execution.",
    "guide": "Read the primitive/heap constraint split and trusted-verifier acceptance criteria.",
    "topic": "",
    "added": "2026-10-10"
  },
  {
    "title": "ReLog: Execution-Aware Logging with Runtime Feedback for LLM-Oriented Debugging",
    "url": "https://conf.researchr.org/details/ase-2026/ase-2026-research-track/167/Paper",
    "category": "Coding Agents",
    "uses": [
      "Coding Agents",
      "Research Tracking"
    ],
    "tags": [
      "tool-use",
      "benchmark"
    ],
    "summary": "Iteratively inserts focused diagnostic logging and uses execution feedback to improve LLM debugging.",
    "guide": "Read instrumentation-only edits, runtime feedback, and the comparison with debugging without logs.",
    "topic": "",
    "added": "2026-10-10"
  },
  {
    "title": "Escaping the Self-Repair Trap: Improving Test Oracle Generation via Dual-Context Awareness",
    "url": "https://conf.researchr.org/details/ase-2026/ase-2026-research-track/91/Paper",
    "category": "Evaluation",
    "uses": [
      "Coding Agents",
      "Research Tracking"
    ],
    "tags": [
      "tool-use",
      "benchmark"
    ],
    "summary": "Combines static context and targeted debugger observations to generate regression assertions without weakening them during repair.",
    "guide": "Dual-context construction, assertion repair, mutation-based evaluation and failure cases. Decide what prevents weakened tests from being accepted.",
    "topic": "",
    "added": "2026-10-10"
  },
  {
    "title": "LaMAR: Latent Multi-agent Collaboration via KV-Cache Communication for Automated Program Repair",
    "url": "https://conf.researchr.org/details/ase-2026/ase-2026-research-track/127/Paper",
    "category": "Multi-Agent Systems",
    "uses": [
      "Coding Agents",
      "Research Tracking"
    ],
    "tags": [
      "agent-memory",
      "runtime",
      "benchmark"
    ],
    "summary": "Lets repair agents share latent KV-cache representations between bug analysis and patch refinement.",
    "guide": "Read what KV states are transferred, model compatibility, communication costs, and language-specific results.",
    "topic": "",
    "added": "2026-10-10"
  },
  {
    "title": "When Dependencies Depend: A Large-Scale Study on Conditional Dependencies and Their Security Implications in C/C++",
    "url": "https://conf.researchr.org/details/ase-2026/ase-2026-research-track/68/Paper",
    "category": "Infrastructure",
    "uses": [
      "Coding Agents",
      "Research Tracking"
    ],
    "tags": [
      "tool-use",
      "benchmark"
    ],
    "summary": "Studies and extracts conditional CMake dependencies in C/C++ projects.",
    "guide": "Read dependency-condition extraction and how configuration changes security conclusions.",
    "topic": "",
    "added": "2026-10-10"
  },
  {
    "title": "CTForge: Automatically Generating Test Suites for Software Configuration",
    "url": "https://conf.researchr.org/details/ase-2026/ase-2026-research-track/188/Paper",
    "category": "Evaluation",
    "uses": [
      "Coding Agents",
      "Research Tracking"
    ],
    "tags": [
      "tool-use",
      "benchmark"
    ],
    "summary": "Generates configuration-specific tests and refines their coverage, assertions, and sensitivity to configuration behavior.",
    "guide": "Read parameter-to-code context, valid-value checks, and semantic-sensitivity refinement.",
    "topic": "",
    "added": "2026-10-10"
  },
  {
    "title": "Regression Accumulation in Multi-turn LLM Programming Conversations",
    "url": "https://conf.researchr.org/details/ase-2026/ase-2026-research-track/27/Paper",
    "category": "Evaluation",
    "uses": [
      "Coding Agents",
      "Research Tracking"
    ],
    "tags": [
      "tool-use",
      "benchmark"
    ],
    "summary": "Studies how multi-turn code changes lose previously correct behavior and evaluates regression testing with rollback and retry.",
    "guide": "Multi-turn task protocol, regression measurement and testing/rollback mitigation. Specify which previous requirements remain executable regression checks.",
    "topic": "",
    "added": "2026-10-10"
  },
  {
    "title": "From Function to Repository: Towards Understanding and an Agentic Approach for Repo-Level Directed Input Generation",
    "url": "https://conf.researchr.org/details/ase-2026/ase-2026-research-track/241/Paper",
    "category": "Coding Agents",
    "uses": [
      "Coding Agents",
      "Research Tracking"
    ],
    "tags": [
      "tool-use",
      "benchmark"
    ],
    "summary": "An agentic method for generating repository-level inputs that reach target code through analysis and execution feedback.",
    "guide": "Read target analysis, input refinement, and the distinction between natural reachability and fault injection; inspect the C++ artifact.",
    "topic": "",
    "added": "2026-10-10"
  },
  {
    "title": "Debugging the Debuggers: Failure-Anchored Structured Recovery for Software Engineering Agents",
    "url": "https://conf.researchr.org/details/ase-2026/ase-2026-industry-showcase/30/Paper",
    "category": "LLM Agents",
    "uses": [
      "Coding Agents",
      "Research Tracking"
    ],
    "tags": [
      "tool-use",
      "benchmark"
    ],
    "summary": "PROBE turns failed software-agent telemetry into structured diagnoses and bounded recovery guidance.",
    "guide": "Read the failure taxonomy, diagnosis-to-recovery interface, and separate diagnosis and recovery evaluations.",
    "topic": "",
    "added": "2026-10-10"
  },
  {
    "title": "Disassembly-Augmented Root Cause Analysis for C/C++ Segmentation Faults in SAP HANA",
    "url": "https://conf.researchr.org/details/ase-2026/ase-2026-industry-showcase/7/Paper",
    "category": "Coding Agents",
    "uses": [
      "Coding Agents",
      "Research Tracking"
    ],
    "tags": [
      "tool-use",
      "benchmark"
    ],
    "summary": "Uses faulting instructions and recovered inlining chains to improve diagnosis of optimized C/C++ segmentation faults.",
    "guide": "Read disassembly/source alignment, inlining recovery, and root-cause evaluation on production crashes.",
    "topic": "",
    "added": "2026-10-10"
  },
  {
    "title": "TraceGate: A Framework for Policy-Controlled Failure Evidence in LLM-Assisted Program Repair",
    "url": "https://conf.researchr.org/details/ase-2026/ase-2026-tools-and-data-sets/4/Paper",
    "category": "Evaluation",
    "uses": [
      "Coding Agents",
      "Research Tracking"
    ],
    "tags": [
      "tool-use",
      "benchmark"
    ],
    "summary": "A framework for controlling which structured failure evidence a repair agent receives under configurable policies and budgets.",
    "guide": "Inspect evidence policies, budget accounting, evaluation protocol, and debugger-adapter interfaces.",
    "topic": "",
    "added": "2026-10-10"
  },
  {
    "title": "ProgramDistill: From Interactive Web Apps to Verifiable Reference-Guided SWE Tasks",
    "url": "https://arxiv.org/abs/2609.18805",
    "category": "Evaluation",
    "uses": [
      "Research Tracking",
      "Game Factory",
      "Coding Agents"
    ],
    "tags": [],
    "summary": "ProgramDistill converts behaviors in working web apps into replay-verified repair and reconstruction tasks with controlled depth.",
    "guide": "Section 2 (mine–craft–patch and deterministic replay), Section 3.2 (restoration depth), and Appendix B (browser helper).",
    "topic": "",
    "added": "2026-10-07"
  },
  {
    "title": "Programmable World Model",
    "url": "https://arxiv.org/abs/2609.10540",
    "category": "Simulation",
    "uses": [
      "Research Tracking",
      "Game Factory"
    ],
    "tags": [],
    "summary": "Programmable World Model keeps authoritative world state in executable code and uses a video model only for visual realization.",
    "guide": "Sections 4.2–4.3 (box-world state and control compilation), then Section 5 (CombatStateBench).",
    "topic": "Simulation & Environments",
    "added": "2026-10-07"
  },
  {
    "title": "Agora: Git as Shared Memory for Collective AutoResearch",
    "url": "https://arxiv.org/abs/2609.18094",
    "category": "Memory",
    "uses": [
      "Research Tracking"
    ],
    "tags": [],
    "summary": "Agora uses an append-only Git research graph so agents can reuse experiments, negative results, hypotheses, and independent verifications.",
    "guide": "Sections 3.2–3.4 (provenance, frontier, diversity), then Sections 4.6–4.8 (coordination, intervention, verification limits).",
    "topic": "",
    "added": "2026-10-07"
  },
  {
    "title": "Recursive Code World Models: Building Complex Worlds through Recursive Scene Programs",
    "url": "https://arxiv.org/abs/2609.11499",
    "category": "Simulation",
    "uses": [
      "Research Tracking",
      "Game Factory",
      "Coding Agents"
    ],
    "tags": [],
    "summary": "Recursive Code World Models reconstruct image-referenced 3D scenes through repeated whole–parts–whole program refinement.",
    "guide": "Section 2.2 (recursive solver), Section 4.3 (ablation), and Section 5 (limits).",
    "topic": "Simulation & Environments",
    "added": "2026-10-07"
  },
  {
    "title": "Dream-RSI: Recursive Self-Improvement through Evolving Worlds",
    "url": "https://arxiv.org/abs/2609.14858",
    "category": "LLM Agents",
    "uses": [
      "Research Tracking"
    ],
    "tags": [],
    "summary": "Dream-RSI replays recorded discovery trees to cheaply evaluate exploration policies before redeploying them online.",
    "guide": "Section 3 (shared decision interface and replay), then Section 5 (analysis and limitations of replay coverage).",
    "topic": "",
    "added": "2026-10-07"
  },
  {
    "title": "LLMs are General Asynchronous Agents",
    "url": "https://arxiv.org/abs/2609.35427",
    "category": "Infrastructure",
    "uses": [
      "Research Tracking",
      "Game Factory"
    ],
    "tags": [],
    "summary": "AsyncLLM runs concurrent inference coroutines over composable cache states for streaming inputs, monitoring, and game interaction.",
    "guide": "Sections 3.1–3.3 (CacheBlocks, inference, scheduling), Section 4.2 (streaming video), and architecture-compatibility appendices.",
    "topic": "",
    "added": "2026-10-07"
  },
  {
    "title": "DeepSeek-V4.1-Flash: Pushing the Limits of KV Cache Compression",
    "url": "https://arxiv.org/abs/2609.19969",
    "category": "Infrastructure",
    "uses": [
      "Research Tracking"
    ],
    "tags": [],
    "summary": "A model architecture and serving report combining reduced-prefill computation, cross-layer KV reuse, FP4 caching, and bounded state replay.",
    "guide": "Sections 2.2–2.3 (CED/CSA2), 2.4.4 (FP4 KV), and 3.2.2 (SWA Bounded Replay); read alongside Periodic Weak Spots.",
    "topic": "",
    "added": "2026-10-07"
  },
  {
    "title": "AI for Games in the Foundation Model Era",
    "url": "https://arxiv.org/abs/2609.16679",
    "category": "Strategy",
    "uses": [
      "Research Tracking",
      "Game Factory"
    ],
    "tags": [],
    "summary": "A survey organizes AI for games into six roles and distinguishes reusable capabilities from engine- and task-specific evidence.",
    "guide": "Sections 6 (build and maintain), 8 (test and evaluate), and 9 (evidence); then Section 11 for gaps.",
    "topic": "",
    "added": "2026-10-07"
  },
  {
    "title": "Self-Evolving Coding Agents: From Digital Programs to Physical-World Intelligence",
    "url": "https://arxiv.org/abs/2609.35432",
    "category": "Robotics",
    "uses": [
      "Research Tracking"
    ],
    "tags": [],
    "summary": "Physical Coding represents robot world state and policy as executable programs, with verification and recovery in the harness.",
    "guide": "Section 5.5 (execution contracts), Section 3 (Code as World / Code as Policy), and Section 6.1 (fixed-action-model comparison).",
    "topic": "Embodied Agents & Harnesses",
    "added": "2026-10-07"
  },
  {
    "title": "Beyond Memory: Harnessing Long-Horizon Agents with Explicit Belief States",
    "url": "https://arxiv.org/abs/2610.01415",
    "category": "Memory",
    "uses": [
      "Research Tracking"
    ],
    "tags": [],
    "summary": "PoS maintains explicit, evidence-backed beliefs, unresolved information gaps, and recovery rules for stalled agents.",
    "guide": "Sections 3.1–3.3: belief representation, sentinel validation, and trapping-aware recovery; then Section 4.3 on cost.",
    "topic": "",
    "added": "2026-10-07"
  },
  {
    "title": "RSIGame: Autonomous Agentic Game Development with Recursive Self-improvement",
    "url": "https://arxiv.org/abs/2609.39045",
    "category": "Coding Agents",
    "uses": [
      "Research Tracking",
      "Game Factory",
      "Coding Agents"
    ],
    "tags": [],
    "summary": "An autonomous game-development loop combines broad playtesting, evidence-grounded repair, evolving checklists, and best-build retention.",
    "guide": "Section 3.1 (local/global loops), Section 4.2 (Godot), and Section 5 (checkpoint, verification, and scheduling ablations).",
    "topic": "",
    "added": "2026-10-07"
  },
  {
    "title": "Periodic Weak Spots: Phase Sensitivity from Chunked KV-Cache Compression",
    "url": "https://arxiv.org/abs/2609.36322",
    "category": "Evaluation",
    "uses": [
      "Research Tracking"
    ],
    "tags": [],
    "summary": "Shows periodic retrieval failures tied to token position within chunked KV-cache compression windows.",
    "guide": "Section 2.2 (phase-controlled retrieval), Section 3 (controlled pretraining), and Section 7 (limits).",
    "topic": "",
    "added": "2026-10-07"
  },
  {
    "title": "The Teacher Is a Direction, Not a Destination: Extrapolating RL-Induced Representation Residuals in On-Policy Distillation",
    "url": "https://arxiv.org/abs/2609.36484",
    "category": "Infrastructure",
    "uses": [
      "Research Tracking"
    ],
    "tags": [],
    "summary": "RIDE transfers and extrapolates an RL teacher's changes through hidden-state targets rather than only output probabilities.",
    "guide": "Sections 4.1–4.2 for the target and loss; Section 5.1 for prerequisites; Section 6 for limitations.",
    "topic": "",
    "added": "2026-10-07"
  },
  {
    "title": "Mid-Harness: Scaling Actions Between Model and Harness for Terminal Agents",
    "url": "https://arxiv.org/abs/2609.39982",
    "category": "Coding Agents",
    "uses": [
      "Research Tracking",
      "Coding Agents"
    ],
    "tags": [],
    "summary": "Samples and verifies several candidate actions before executing one, improving terminal-agent trajectories without changing the generator.",
    "guide": "Section 2 (wrapper and verification methods), Section 4.4 (cost), then Section 6.2 (transfer).",
    "topic": "",
    "added": "2026-10-07"
  },
  {
    "title": "In-Context Learning for Robots: Methods and Applications",
    "url": "https://arxiv.org/abs/2609.36012",
    "category": "Robotics",
    "uses": [
      "Research Tracking"
    ],
    "tags": [],
    "summary": "A survey of how robots use demonstrations, context, memory, and feedback with model weights fixed at deployment.",
    "guide": "Section 3.4 (skill- and agent-based execution), Sections 3.5–3.6 (memory and reuse), and Section 7 (evaluation).",
    "topic": "Data & Learning",
    "added": "2026-10-07"
  },
  {
    "title": "Raven: The Harness of Harnesses for Composable Agentic Intelligence",
    "url": "https://arxiv.org/abs/2609.33439",
    "category": "Multi-Agent Systems",
    "uses": [
      "Research Tracking",
      "Coding Agents"
    ],
    "tags": [],
    "summary": "Composes specialized model–harness pairs, evolves their execution policies, and reuses memories and skills across workflows.",
    "guide": "Sections 3.1–3.3 (orchestration and memory flow), then Section 4 (harness evolution) and Section 7 (evaluation).",
    "topic": "",
    "added": "2026-10-07"
  },
  {
    "title": "SoL-Pi: Recursively Scaling Auto-Research Loops for Efficient Agent Harness",
    "url": "https://arxiv.org/abs/2609.20519",
    "category": "Coding Agents",
    "uses": [
      "Research Tracking",
      "Coding Agents"
    ],
    "tags": [
      "benchmark",
      "runtime",
      "tool-use"
    ],
    "summary": "SoL-Pi combines action fusion, context compaction, archived observations, and evidence-preserving reduction to reduce agent token traffic.",
    "guide": "Section 2.4 (four mechanisms), Section 3.1–3.2 (quality/cost tradeoffs), and Section 3.4 (single-component tests).",
    "topic": "",
    "added": "2026-10-02"
  },
  {
    "title": "ModularRSI: Modular and Generalizable Recursive Harness Self-Improvement",
    "url": "https://arxiv.org/abs/2609.14857",
    "category": "LLM Agents",
    "uses": [
      "Research Tracking",
      "Coding Agents"
    ],
    "tags": [
      "benchmark",
      "runtime",
      "tool-use"
    ],
    "summary": "ModularRSI improves five harness modules independently using contrastive traces and benchmark-disjoint evolution tasks.",
    "guide": "Sections 3.2–3.6 (modules, contrastive diagnosis, gates, integration) and Section 6 (held-out and cross-model results).",
    "topic": "",
    "added": "2026-10-02"
  },
  {
    "title": "An Empirical Study of Harness Design for Coding Agents",
    "url": "https://arxiv.org/abs/2609.20804",
    "category": "Coding Agents",
    "uses": [],
    "tags": [
      "benchmark",
      "runtime",
      "tool-use"
    ],
    "summary": "Controlled ablations of planning, action interfaces and context management in coding agents.",
    "guide": "",
    "topic": "",
    "added": "2026-10-02"
  },
  {
    "title": "BI-Agent and BI-Bench: Towards Automating End-to-End Business Intelligence",
    "url": "https://arxiv.org/abs/2609.20886",
    "category": "Evaluation",
    "uses": [
      "Research Tracking"
    ],
    "tags": [
      "benchmark",
      "tool-use"
    ],
    "summary": "BI-Bench tests full business-intelligence workflows from table discovery and transformation to answering dashboard questions; BI-Agent orchestrates the needed tools.",
    "guide": "Benchmark construction and BI-Agent workflow",
    "topic": "",
    "added": "2026-09-30"
  },
  {
    "title": "Agensh: Scaling Organizational Intelligence to 1,024 Agents",
    "url": "https://arxiv.org/abs/2609.26781",
    "category": "Multi-Agent Systems",
    "uses": [],
    "tags": [
      "planning",
      "runtime",
      "tool-use"
    ],
    "summary": "A self-organized multi-agent harness where workers claim tasks, share context, verify results, and merge progress asynchronously without one central orchestrator.",
    "guide": "Shared workspace and verification loop",
    "topic": "",
    "added": "2026-09-30"
  },
  {
    "title": "Qwen-Planner-Agent: A Closed-Loop AI-for-AI Framework for Real-World Mobile Planner Agents",
    "url": "https://arxiv.org/abs/2609.29892",
    "category": "LLM Agents",
    "uses": [],
    "tags": [
      "planning",
      "runtime",
      "tool-use"
    ],
    "summary": "A mobile planning agent developed through a loop connecting data production, model training, deployment feedback, and harness changes.",
    "guide": "Shared action-feedback-verification contract",
    "topic": "",
    "added": "2026-09-30"
  },
  {
    "title": "Why Do Video Diffusion Models Violate Physics? Unveiling the Flaws in Attention Mechanisms",
    "url": "https://arxiv.org/abs/2609.23658",
    "category": "Simulation",
    "uses": [
      "Game Factory"
    ],
    "tags": [
      "video",
      "world-model"
    ],
    "summary": "An interpretability study of motion planning in video diffusion models and a proposed attention modification for more plausible motion.",
    "guide": "Attention analysis and RoPE intervention",
    "topic": "",
    "added": "2026-09-30"
  },
  {
    "title": "MintAct: A Unified Visual Agent for Digital Environments",
    "url": "https://arxiv.org/abs/2609.22083",
    "category": "LLM Agents",
    "uses": [],
    "tags": [
      "tool-use",
      "infrastructure"
    ],
    "summary": "A 2B, 4B, and 8B vision-language agent family trained for UI grounding, multi-step navigation, and visual tool use across mobile, desktop, and web.",
    "guide": "Environment and asynchronous RL infrastructure",
    "topic": "",
    "added": "2026-09-30"
  },
  {
    "title": "WorldCrafter: Consistent Video World Model with Implicit 3D-aware Memory",
    "url": "https://arxiv.org/abs/2609.24984",
    "category": "Simulation",
    "uses": [
      "Game Factory"
    ],
    "tags": [
      "world-model",
      "video",
      "game-generation"
    ],
    "summary": "A streaming video world model that uses a camera-queryable implicit memory to keep scenes consistent across viewpoints and long exploration.",
    "guide": "Memory encoder and pose-conditioned readout",
    "topic": "World Models & Dynamics",
    "added": "2026-09-30"
  },
  {
    "title": "EvoOntology: A Self-Evolving Ontology Layer for Data Agents",
    "url": "https://arxiv.org/abs/2609.15779",
    "category": "Infrastructure",
    "uses": [],
    "tags": [
      "infrastructure",
      "tool-use"
    ],
    "summary": "A data-agent semantic layer exposed as an MCP server with schema, content, and tool layers.",
    "guide": "Ontology layers and paired evaluation loop",
    "topic": "",
    "added": "2026-09-30"
  },
  {
    "title": "Harness-Zero: Harness Distillation via Agent-as-Harness",
    "url": "https://arxiv.org/abs/2609.24974",
    "category": "LLM Agents",
    "uses": [],
    "tags": [
      "runtime",
      "tool-use"
    ],
    "summary": "A way to move behaviors induced by a specialized agent harness into model weights so a simpler fixed harness can be used at deployment.",
    "guide": "Agent-as-harness correction, training trajectories, distillation setup and transfer evaluation. Identify which runtime scaffolding remains necessary.",
    "topic": "",
    "added": "2026-09-30"
  },
  {
    "title": "Just-in-Time Memory: Learning to Curate Task-Adaptive Memory for LLM Agents",
    "url": "https://arxiv.org/abs/2609.27334",
    "category": "Memory",
    "uses": [],
    "tags": [
      "agent-memory",
      "retrieval"
    ],
    "summary": "JitMem stores raw agent trajectories and curates a compact memory payload only when a new task reveals what information is useful.",
    "guide": "Read-time curation design and comparison to write-time memory",
    "topic": "",
    "added": "2026-09-30"
  },
  {
    "title": "One to More, More to One: Category-Aware Iterative Expert Training for Software Engineering Agents",
    "url": "https://arxiv.org/abs/2609.23377",
    "category": "Coding Agents",
    "uses": [
      "Coding Agents"
    ],
    "tags": [
      "benchmark",
      "planning"
    ],
    "summary": "A training framework develops category-specific software-engineering experts and distills them back into one deployable policy.",
    "guide": "RRE loop and per-category evaluation",
    "topic": "",
    "added": "2026-09-30"
  },
  {
    "title": "RRSI: Regularized Recursive Self-Improvement of Agent Harnesses",
    "url": "https://arxiv.org/abs/2609.24972",
    "category": "LLM Agents",
    "uses": [],
    "tags": [
      "runtime",
      "benchmark"
    ],
    "summary": "A method for improving an agent harness while limiting overfitting to the tasks used during evolution.",
    "guide": "Section 3 → Section 4, especially out-of-distribution evaluation, ablations and cost. Extract one edit-acceptance rule and an untouched final-test protocol.",
    "topic": "",
    "added": "2026-09-30"
  },
  {
    "title": "The Tasteful Agent: Measuring and Improving Taste in Long-Horizon Tasks",
    "url": "https://arxiv.org/abs/2609.25804",
    "category": "Evaluation",
    "uses": [
      "Coding Agents"
    ],
    "tags": [
      "benchmark",
      "planning"
    ],
    "summary": "Taste-Bench measures whether an agent can choose a promising direction at a decision fork before seeing the eventual outcome.",
    "guide": "Benchmark construction and hindsight-distillation results",
    "topic": "",
    "added": "2026-09-30"
  },
  {
    "title": "Transferring the Intelligence of VLMs to Robotic Control",
    "url": "https://arxiv.org/abs/2609.22966",
    "category": "Robotics",
    "uses": [
      "Research Tracking"
    ],
    "tags": [
      "robotics",
      "vla"
    ],
    "summary": "RoboDawn lets a vision-language model control a robot through discrete translation, rotation, and gripper commands in an observation-action loop.",
    "guide": "Control interface and in-context demonstration setup",
    "topic": "Policies & Manipulation",
    "added": "2026-09-30"
  },
  {
    "title": "CodeMidas: Scaling Agentic Coding RL Environments from Code Itself",
    "url": "https://arxiv.org/abs/2609.22068",
    "category": "Synthetic Data",
    "uses": [
      "Coding Agents"
    ],
    "tags": [
      "benchmark",
      "tool-use"
    ],
    "summary": "An agentic pipeline turns existing source-code functionality into executable coding tasks and verifiers for reinforcement learning.",
    "guide": "Task/environment construction → verifier filtering → rollouts → RL objective and controls. Record what supplies rewards and how leakage is excluded.",
    "topic": "",
    "added": "2026-09-30"
  },
  {
    "title": "Procedural Graphs: Self-Evolving Execution Structures for LLM Agents",
    "url": "https://arxiv.org/abs/2609.09153",
    "category": "LLM Agents",
    "uses": [
      "Coding Agents",
      "Research Tracking"
    ],
    "tags": [
      "planning",
      "agent-memory",
      "tool-use"
    ],
    "summary": "Represents agent procedural knowledge as an execution graph and self-evolves the graph by contrasting successful and failed trajectories under held-out validation.",
    "guide": "Read the procedural-graph representation, active-node localization, and success-versus-failure refinement loop; then inspect the held-out validation and ablations.",
    "topic": "",
    "added": "2026-09-09"
  },
  {
    "title": "Terminal-Universe: Turning Agent Trajectories into Scalable Terminal Environments",
    "url": "https://arxiv.org/abs/2609.04148",
    "category": "Coding Agents",
    "uses": [
      "Coding Agents",
      "Research Tracking"
    ],
    "tags": [
      "tool-use",
      "runtime",
      "infrastructure",
      "repository-graph",
      "benchmark"
    ],
    "summary": "Reconstructs reusable executable workspaces from coding-agent trajectories, then generates verified single-workspace, cross-workspace, and multi-round tasks for post-training.",
    "guide": "Read Sections 3.1–3.3 for reconstruction, cross-workspace synthesis, multi-round continuation, and verifier construction; then Section 7 for limitations.",
    "topic": "",
    "added": "2026-09-07"
  },
  {
    "title": "InfCode-C++: Intent-Guided Semantic Retrieval and AST-Structured Search for C++ Issue Resolution",
    "url": "https://arxiv.org/abs/2511.16005",
    "category": "Coding Agents",
    "uses": [
      "Coding Agents",
      "Research Tracking"
    ],
    "tags": [
      "retrieval",
      "repository-graph",
      "tool-use",
      "benchmark"
    ],
    "summary": "A C++-aware autonomous issue-resolution system combining semantic intent retrieval with deterministic AST-structured search.",
    "guide": "Study the interface between intent retrieval, AST querying, reproduction, and patch validation.",
    "topic": "",
    "added": "2026-09-06"
  },
  {
    "title": "A Multi-Language Object-Oriented Programming Benchmark for Large Language Models",
    "url": "https://arxiv.org/abs/2509.26111",
    "category": "Evaluation",
    "uses": [
      "Coding Agents",
      "Research Tracking"
    ],
    "tags": [
      "benchmark"
    ],
    "summary": "MultiOOP evaluates class-level object-oriented code generation across six languages, including C++, with stronger automatically augmented tests.",
    "guide": "Read the task translation, test augmentation, and pass@o metric design.",
    "topic": "",
    "added": "2026-09-06"
  },
  {
    "title": "CITYWALK: Enhancing LLM-Based C++ Unit Test Generation via Project-Dependency Awareness and Language-Specific Knowledge",
    "url": "https://arxiv.org/abs/2501.16155",
    "category": "Coding Agents",
    "uses": [
      "Coding Agents",
      "Research Tracking"
    ],
    "tags": [
      "repository-graph",
      "tool-use",
      "benchmark"
    ],
    "summary": "A C++ unit-test generation framework that combines project-dependency analysis with language-specific knowledge and iterative validation.",
    "guide": "Section 2 → evaluation/ablations → Sections 5.1 and 5.4. Separate compiling, executing, covering code and detecting defects.",
    "topic": "",
    "added": "2026-09-06",
    "dive": {
      "question": "即使 LLM 知道函式本身，生成的 C++ 測試為什麼還可能編譯失敗？",
      "method": "用程式分析找出專案相依，再加入 C++ 語言知識，提供產生單元測試所需的上下文。",
      "evidence": "作者以 GPT-4o 在十個 C++ 專案上比較測試生成方法。閱讀時分開記錄可執行性與覆蓋率。",
      "check": "若移除專案相依資訊，哪種測試最容易失敗？先寫下預測，再找實驗是否真的隔離了這個因素。"
    }
  },
  {
    "title": "CoRe: Benchmarking LLMs Code Reasoning Capabilities through Static Analysis Tasks",
    "url": "https://arxiv.org/abs/2507.05269",
    "category": "Evaluation",
    "uses": [
      "Coding Agents",
      "Research Tracking"
    ],
    "tags": [
      "benchmark"
    ],
    "summary": "A human-verified benchmark for code reasoning over data dependency, control dependency, and information flow in C/C++, Java, and Python.",
    "guide": "Read the three static-analysis task definitions and the dependency-depth sampling method.",
    "topic": "",
    "added": "2026-09-06"
  },
  {
    "title": "HarnessX: A Composable, Adaptive, and Evolvable Agent Harness Foundry",
    "url": "https://arxiv.org/abs/2606.14249",
    "category": "LLM Agents",
    "uses": [
      "Coding Agents",
      "Research Tracking"
    ],
    "tags": [
      "tool-use",
      "planning",
      "runtime"
    ],
    "summary": "A foundry that composes typed harness primitives and evolves them from execution traces through the AEGIS adaptation loop.",
    "guide": "Read the typed primitive/substitution design and the AEGIS evolution loop first.",
    "topic": "",
    "added": "2026-09-06"
  },
  {
    "title": "HarnessDev: Can LLMs Create and Evolve Their Own Agent Harness?",
    "url": "https://arxiv.org/abs/2609.01437",
    "category": "Evaluation",
    "uses": [
      "Coding Agents",
      "Research Tracking"
    ],
    "tags": [
      "benchmark",
      "tool-use",
      "runtime"
    ],
    "summary": "A benchmark for whether LLMs can create runnable harnesses from minimal seeds and improve them using downstream execution feedback.",
    "guide": "Read the Creation versus Evolution task definitions and the held-out transfer results.",
    "topic": "",
    "added": "2026-09-06"
  },
  {
    "title": "Co-Harness: Co-Evolving Harnesses and Model Weights for LLM Agents",
    "url": "https://arxiv.org/abs/2607.22688",
    "category": "LLM Agents",
    "uses": [
      "Coding Agents",
      "Research Tracking"
    ],
    "tags": [
      "tool-use",
      "runtime"
    ],
    "summary": "Jointly improves an agent harness and its model by alternating validated harness edits with fine-tuning on trajectories from the improved harness.",
    "guide": "Sections 3.2–3.5, alternating HarnessCritic/model optimization, ablations and cost. Draw both optimization loops.",
    "topic": "",
    "added": "2026-09-06"
  },
  {
    "title": "LoopsBench: From Harness Engineering to Loop Engineering in Coding Agent Evaluation",
    "url": "https://arxiv.org/abs/2608.00267",
    "category": "Evaluation",
    "uses": [],
    "tags": [],
    "summary": "Empirical benchmark for sustained coding-agent loops that evaluates long-horizon execution, dependency-aware progress, regression obligations, and different loop implementations.",
    "guide": "Abstract + benchmark/task design; then compare loop implementations, dependency handling, regression checks, and failure analysis.",
    "topic": "",
    "added": "2026-09-06"
  },
  {
    "title": "Loop Engineering: Building Blocks, Adoption, and Impact",
    "url": "https://arxiv.org/abs/2608.21884",
    "category": "LLM Agents",
    "uses": [],
    "tags": [],
    "summary": "Exploratory study that formalizes loop engineering as autonomous outer-loop control around agents: triggers, persistent state, verification, stopping conditions, budgets, and human escalation.",
    "guide": "Abstract + Sections defining loop engineering/building blocks; then empirical adoption/results and limitations.",
    "topic": "",
    "added": "2026-09-06"
  },
  {
    "title": "Harness Handbook: Making Evolving Agent Harnesses Readable,Navigable, and Editable",
    "url": "https://arxiv.org/abs/2607.13285",
    "category": "Coding Agents",
    "uses": [],
    "tags": [],
    "summary": "Builds a behavior-centric, source-linked representation of an agent harness so coding agents can localize where a requested behavior is implemented before editing it.",
    "guide": "Read the Harness Handbook representation and BGPD method; focus on how behaviors are linked back to verified source locations.",
    "topic": "",
    "added": "2026-09-02"
  },
  {
    "title": "HarnessEval-W: Agentifying the Evaluation of Visual Worlds",
    "url": "https://arxiv.org/abs/2608.16859",
    "category": "Evaluation",
    "uses": [],
    "tags": [],
    "summary": "Turns world-model evaluation into a hierarchical agent workflow that decomposes questions, gathers tool-backed evidence, validates it, and produces an evidence-grounded verdict.",
    "guide": "Read the hierarchical evaluator architecture and evidence-validation loop; skip most world-model benchmark details initially.",
    "topic": "Evaluation & Rewards",
    "added": "2026-09-02"
  },
  {
    "title": "Progress Reward Modeling for Robotic Learning: A Comprehensive Survey",
    "url": "https://arxiv.org/abs/2607.21655",
    "category": "Robotics",
    "uses": [],
    "tags": [],
    "summary": "Surveys progress reward models that estimate whether robot behavior is advancing toward, stalling on, or regressing from a goal during execution.",
    "guide": "Skim the taxonomy and limitations; return when working on robotic progress verification or dense reward signals.",
    "topic": "Evaluation & Rewards",
    "added": "2026-09-02"
  },
  {
    "title": "Procedura: Agentic 3D Modeling with Procedural Control",
    "url": "https://arxiv.org/abs/2608.26238",
    "category": "Coding Agents",
    "uses": [],
    "tags": [],
    "summary": "An LLM agent generates editable 3D objects as procedural, part-structured programs with machine-checkable assembly constraints.",
    "guide": "",
    "topic": "Simulation & Environments",
    "added": "2026-09-01"
  },
  {
    "title": "GenRouter: Unified Workflow Routing for Agentic Image Generation",
    "url": "https://arxiv.org/abs/2608.16721",
    "category": "LLM Agents",
    "uses": [],
    "tags": [],
    "summary": "Routes prompts across different agentic image-generation workflows to balance visual quality, cost, and latency.",
    "guide": "",
    "topic": "",
    "added": "2026-09-01"
  },
  {
    "title": "An Empirical Study of Training Pixel-Space Text-to-Image Diffusion Models",
    "url": "https://arxiv.org/abs/2608.16887",
    "category": "Strategy",
    "uses": [],
    "tags": [],
    "summary": "Studies practical large-scale pixel-space text-to-image diffusion training and proposes a latent-to-pixel recipe.",
    "guide": "",
    "topic": "",
    "added": "2026-09-01"
  },
  {
    "title": "EchoWM: Open and Enterable Omnimodal World Models",
    "url": "https://arxiv.org/abs/2608.23189",
    "category": "Simulation",
    "uses": [],
    "tags": [],
    "summary": "An interactive omnimodal world model generating synchronized video, sound, music, and speech under continuous 6-DoF navigation control.",
    "guide": "",
    "topic": "World Models & Dynamics",
    "added": "2026-09-01"
  },
  {
    "title": "Skill-SD: Skill-Conditioned Self-Distillation for Multi-turn LLM Agents",
    "url": "https://arxiv.org/abs/2604.10674",
    "category": "Strategy",
    "uses": [],
    "tags": [],
    "summary": "Distills compact natural-language skills from successful and failed multi-turn agent trajectories to provide dynamic teacher-only supervision.",
    "guide": "",
    "topic": "",
    "added": "2026-09-01"
  },
  {
    "title": "Code World Model: Coding Agent as World Brain",
    "url": "https://arxiv.org/abs/2608.25927",
    "category": "Simulation",
    "uses": [],
    "tags": [],
    "summary": "Uses a coding agent as the persistent world-state and rule engine while a video model handles visual realization.",
    "guide": "",
    "topic": "World Models & Dynamics",
    "added": "2026-09-01"
  },
  {
    "title": "GameWAM: A World Action Model for Video Games",
    "url": "https://arxiv.org/abs/2608.26200",
    "category": "Simulation",
    "uses": [],
    "tags": [],
    "summary": "Jointly models future gameplay visuals and executable keyboard-mouse actions for native closed-loop game control.",
    "guide": "",
    "topic": "Policies & Manipulation",
    "added": "2026-09-01"
  },
  {
    "title": "Agentic Artifact Creation: Systems, Evaluation, Principles, and Opportunities",
    "url": "https://arxiv.org/abs/2608.28122",
    "category": "LLM Agents",
    "uses": [],
    "tags": [],
    "summary": "Survey of agents that iteratively construct and revise complete artifacts using operational representations and runtime feedback.",
    "guide": "",
    "topic": "",
    "added": "2026-09-01"
  },
  {
    "title": "From Generation to Simulation: How Far Are World Models from Being True Simulators?",
    "url": "https://arxiv.org/abs/2608.23070",
    "category": "Simulation",
    "uses": [],
    "tags": [],
    "summary": "Evaluates generative world models against the capabilities expected from traditional simulators, physics engines, and game engines.",
    "guide": "",
    "topic": "Evaluation & Rewards",
    "added": "2026-09-01"
  },
  {
    "title": "What Makes Good Agentic Data? An ACE Lens on Data Generation for LLM Agents",
    "url": "https://arxiv.org/abs/2608.27260",
    "category": "Synthetic Data",
    "uses": [],
    "tags": [],
    "summary": "A framework for analyzing agentic training data as environment, task, trajectory, and verifier tuples.",
    "guide": "",
    "topic": "",
    "added": "2026-08-31"
  },
  {
    "title": "Training Agents to Evolve with Their Harness: TaoLive Digital Avatar Agent Technical Report",
    "url": "https://arxiv.org/abs/2608.15763",
    "category": "LLM Agents",
    "uses": [],
    "tags": [],
    "summary": "Trains compact agents to remain robust as their skills, hooks, prompts, and tool schemas change over time.",
    "guide": "",
    "topic": "",
    "added": "2026-08-31"
  },
  {
    "title": "On-Policy Self-Distillation in Diffusion Models",
    "url": "https://arxiv.org/abs/2608.24646",
    "category": "Strategy",
    "uses": [],
    "tags": [],
    "summary": "Uses on-policy self-distillation to turn image-level rewards into intermediate diffusion targets.",
    "guide": "",
    "topic": "",
    "added": "2026-08-31"
  },
  {
    "title": "Agentic Game Development as a Verifiable Trajectory Data Engine for Scaling World Models",
    "url": "https://arxiv.org/abs/2608.25518",
    "category": "Simulation",
    "uses": [],
    "tags": [],
    "summary": "Argues that game development can generate executable, verifiable long-horizon trajectories for world-model post-training.",
    "guide": "",
    "topic": "Data & Learning",
    "added": "2026-08-31"
  },
  {
    "title": "Magpie: Real-Time World Renderer for Interactive Games",
    "url": "https://arxiv.org/abs/2608.27168",
    "category": "Simulation",
    "uses": [],
    "tags": [],
    "summary": "A real-time generative renderer that leaves gameplay state/rules in the game engine and offloads visual generation to a separate render server.",
    "guide": "",
    "topic": "Simulation & Environments",
    "added": "2026-08-31"
  },
  {
    "title": "Unlocking the Potential of Image Editing via Concept Scaling and Dense Supervision",
    "url": "https://arxiv.org/abs/2608.16812",
    "category": "Synthetic Data",
    "uses": [],
    "tags": [],
    "summary": "Builds a fine-grained edit taxonomy, large paired dataset, and dense supervision strategy for image editing models.",
    "guide": "",
    "topic": "",
    "added": "2026-08-31"
  },
  {
    "title": "Game2World Engine: Unlocking In-the-Wild Gameplay Videos for World Model Training",
    "url": "https://arxiv.org/abs/2608.24680",
    "category": "Synthetic Data",
    "uses": [],
    "tags": [],
    "summary": "A pipeline for grounding and removing game UI from gameplay footage to create cleaner world-model training data.",
    "guide": "",
    "topic": "Data & Learning",
    "added": "2026-08-31"
  },
  {
    "title": "JIT-Agent: Scaling Harness Intelligence via Just-in-Time Harness Evolution",
    "url": "https://arxiv.org/abs/2608.25593",
    "category": "LLM Agents",
    "uses": [],
    "tags": [],
    "summary": "A trained harness-intelligence model that synthesizes, repairs, and self-evolves task-adaptive harnesses for off-the-shelf LLMs.",
    "guide": "",
    "topic": "",
    "added": "2026-08-31"
  },
  {
    "title": "Block3D: Efficient Text-to-3D Generation via Block-Wise Diffusion",
    "url": "https://arxiv.org/abs/2608.19567",
    "category": "Simulation",
    "uses": [],
    "tags": [],
    "summary": "A text-to-3D generator that produces shape-token blocks with diffusion and corrects uncertain tokens within each block.",
    "guide": "",
    "topic": "Simulation & Environments",
    "added": "2026-08-31"
  },
  {
    "title": "WorldMind: Decoupled Game World Model for State-Aware NPC Behavior",
    "url": "https://arxiv.org/abs/2608.21439",
    "category": "Simulation",
    "uses": [],
    "tags": [],
    "summary": "A game world model that decouples state understanding, NPC decision-making, control, and visual generation.",
    "guide": "",
    "topic": "World Models & Dynamics",
    "added": "2026-08-31"
  },
  {
    "title": "GameXpert-Bench: How Far Are Coding Agents from Expert Game Development?",
    "url": "https://arxiv.org/abs/2608.21833",
    "category": "Evaluation",
    "uses": [],
    "tags": [],
    "summary": "A benchmark covering full game generation, bug diagnosis/repair, and multi-turn optimization for coding agents.",
    "guide": "",
    "topic": "",
    "added": "2026-08-31"
  },
  {
    "title": "LMSM: LLM Security Framework Inspired by Linux Security Modules",
    "url": "https://arxiv.org/abs/2608.25697",
    "category": "Infrastructure",
    "uses": [],
    "tags": [],
    "summary": "A modular runtime security framework for LLM serving inspired by Linux Security Modules.",
    "guide": "",
    "topic": "",
    "added": "2026-08-31"
  },
  {
    "title": "ReWorld: An Interactive World Model with Long-Horizon Memory",
    "url": "https://arxiv.org/abs/2608.23565",
    "category": "Simulation",
    "uses": [],
    "tags": [],
    "summary": "An interactive video world model that separates short-horizon control from long-horizon spatial memory under a fixed inference budget.",
    "guide": "",
    "topic": "World Models & Dynamics",
    "added": "2026-08-31"
  },
  {
    "title": "Prime Agent: A Self-Improving RLM Harness",
    "url": "https://arxiv.org/abs/2608.23552",
    "category": "LLM Agents",
    "uses": [],
    "tags": [],
    "summary": "An open-source recursive language-model harness using subagents, persistent computation, and agent-to-agent coordination for long-horizon work.",
    "guide": "Sections 2.2–2.6, then 3.3–3.5. Trace what survives a task, what /refine changes, and the persistent-shortcut failure example.",
    "topic": "",
    "added": "2026-08-31"
  },
  {
    "title": "VoiceMem: Streaming Dual-Brain Memory for Real-Time Interaction",
    "url": "https://arxiv.org/abs/2608.26005",
    "category": "Memory",
    "uses": [],
    "tags": [],
    "summary": "A streaming memory architecture for real-time speech agents with separate informational and emotional/persona memory paths.",
    "guide": "",
    "topic": "",
    "added": "2026-08-31"
  },
  {
    "title": "FreeToken: Efficient Edge-Native MoE Serving with Bandwidth-Adaptive Execution",
    "url": "https://arxiv.org/abs/2608.16157",
    "category": "Infrastructure",
    "uses": [],
    "tags": [],
    "summary": "An edge-native MoE serving stack that dynamically maps experts, computation, model state, and agent state across heterogeneous local hardware.",
    "guide": "",
    "topic": "",
    "added": "2026-08-31"
  },
  {
    "title": "Stealing Reasoning Traces from Proprietary LLM APIs",
    "url": "https://arxiv.org/abs/2608.09867",
    "category": "Evaluation",
    "uses": [],
    "tags": [],
    "summary": "Shows security risks from encrypted reasoning blocks returned to clients and reused across proprietary LLM API sessions.",
    "guide": "",
    "topic": "",
    "added": "2026-08-31"
  },
  {
    "title": "Graph Engineering in the Era of LLM Agents: From Individual Intelligence to System Intelligence",
    "url": "https://arxiv.org/abs/2608.21156",
    "category": "Multi-Agent Systems",
    "uses": [],
    "tags": [],
    "summary": "A system-level framework for organizing specialized LLM agents and their dependencies through dynamic graph structures.",
    "guide": "",
    "topic": "",
    "added": "2026-08-31"
  },
  {
    "title": "OpenART: Scaling Agent Red Teaming via Open-Ended Environment Evolution",
    "url": "https://arxiv.org/abs/2608.00677",
    "category": "Evaluation",
    "uses": [],
    "tags": [],
    "summary": "A large-scale agent safety arena that evolves persistent environments rather than only adversarial prompts.",
    "guide": "",
    "topic": "",
    "added": "2026-08-31"
  },
  {
    "title": "Co-Evolution in Agentic Systems: Toward Self-Directed Evolution Beyond Human Design",
    "url": "https://arxiv.org/abs/2608.10299",
    "category": "LLM Agents",
    "uses": [],
    "tags": [],
    "summary": "A survey and taxonomy of agent-agent, agent-environment, and meta-level co-evolution in self-improving agentic systems.",
    "guide": "",
    "topic": "",
    "added": "2026-08-31"
  },
  {
    "title": "SemComp-Bench: Benchmarking Semantic Task Completion in Video Generation",
    "url": "https://arxiv.org/abs/2608.17426",
    "category": "Evaluation",
    "uses": [],
    "tags": [],
    "summary": "A benchmark for whether generated videos achieve intended task outcomes while preserving task-relevant semantic grounding.",
    "guide": "",
    "topic": "",
    "added": "2026-08-31"
  },
  {
    "title": "Macaron-V1: Towards Open Continual Learning with Self-Improvement and Mixture-of-LoRA",
    "url": "https://arxiv.org/abs/2608.09819",
    "category": "LLM Agents",
    "uses": [],
    "tags": [],
    "summary": "An open agent-model family combining recursive model–harness improvement with routed specialist LoRA adapters.",
    "guide": "",
    "topic": "",
    "added": "2026-08-31"
  },
  {
    "title": "Agentic ESOpt: Fine-Tuning Long-Horizon LLM Agents with Minimal GPU Requirements",
    "url": "https://arxiv.org/abs/2608.17310",
    "category": "LLM Agents",
    "uses": [],
    "tags": [],
    "summary": "Uses evolution strategies instead of backprop-heavy RL for full-parameter long-horizon agent fine-tuning.",
    "guide": "",
    "topic": "",
    "added": "2026-08-31"
  },
  {
    "title": "Learn What's Left, Not What's Mastered: Saturation Aware Advantage Reweighting for Multi-Reward Policy Optimization",
    "url": "https://arxiv.org/abs/2608.16072",
    "category": "Strategy",
    "uses": [],
    "tags": [],
    "summary": "A multi-reward RL method that downweights already-saturated objectives and redirects training toward under-optimized goals.",
    "guide": "",
    "topic": "",
    "added": "2026-08-31"
  },
  {
    "title": "StateM: Reaching 95.3% Raw Accuracy on Terminal-Bench 2.1 via Harness Scaling",
    "url": "https://arxiv.org/abs/2608.15089",
    "category": "LLM Agents",
    "uses": [],
    "tags": [],
    "summary": "A state-driven long-run agent harness showing large Terminal-Bench gains through harness scaling rather than model changes.",
    "guide": "",
    "topic": "",
    "added": "2026-08-31"
  },
  {
    "title": "Zetta ζ: An Efficient Closed-Loop Embodied Harness for Self-Evolving Physical Intelligence",
    "url": "https://arxiv.org/abs/2608.16590",
    "category": "Robotics",
    "uses": [],
    "tags": [],
    "summary": "A closed-loop embodied harness that evolves runtime critics and recovery skills online while keeping the base robot policy frozen.",
    "guide": "",
    "topic": "Embodied Agents & Harnesses",
    "added": "2026-08-31"
  },
  {
    "title": "Can We Defend Against AI-Generated Video Attacks on Real-World Crisis Events?",
    "url": "https://arxiv.org/abs/2608.14391",
    "category": "Evaluation",
    "uses": [],
    "tags": [],
    "summary": "A systematic evaluation of generated crisis-event videos, detectors, human perception, and robustness under social-media transformations.",
    "guide": "",
    "topic": "",
    "added": "2026-08-31"
  },
  {
    "title": "EnvHarness: Awakening Static Worlds for Agent Learning",
    "url": "https://arxiv.org/abs/2608.19880",
    "category": "LLM Agents",
    "uses": [],
    "tags": [],
    "summary": "A programmable environment wrapper plus an automated rigger that reshapes static environments around observed agent weaknesses.",
    "guide": "",
    "topic": "",
    "added": "2026-08-31"
  },
  {
    "title": "SPRITE: From Static Mockups to Engine-Ready Game UI",
    "url": "https://arxiv.org/abs/2604.18591",
    "category": "Simulation",
    "uses": [
      "Game Factory",
      "General Product"
    ],
    "tags": [
      "game-generation"
    ],
    "summary": "A training-free screenshot-to-Unity pipeline that uses YAML to reconstruct structural game UI hierarchy and assets.",
    "guide": "Section 3.2 and Section 4.1.",
    "topic": "",
    "added": "2026-08-17"
  },
  {
    "title": "LongHorizon-Harness: Advancing Long-Horizon Agents for Real-World Tasks",
    "url": "https://arxiv.org/abs/2608.01964",
    "category": "LLM Agents",
    "uses": [
      "Coding Agents",
      "Research Tracking"
    ],
    "tags": [
      "tool-use",
      "planning",
      "runtime"
    ],
    "summary": "A general MEA execution harness that keeps long-running agent progress as externally audited state.",
    "guide": "Section 2 (MEA loop), then Section 3.2 results.",
    "topic": "",
    "added": "2026-08-17"
  },
  {
    "title": "AgentOPSD: Recursive Self-Distillation for Agentic Reinforcement Learning",
    "url": "https://arxiv.org/abs/2608.05987",
    "category": "LLM Agents",
    "uses": [
      "Research Tracking"
    ],
    "tags": [
      "tool-use",
      "planning"
    ],
    "summary": "Critic-free, recursive turn-level credit assignment for agentic RL using self-distillation evidence.",
    "guide": "Sections 2.2–2.4.",
    "topic": "",
    "added": "2026-08-17"
  },
  {
    "title": "LiveAnimate: Stable Long-Form Streaming Human Animation in Real-Time",
    "url": "https://arxiv.org/abs/2608.11745",
    "category": "Infrastructure",
    "uses": [
      "Game Factory",
      "Research Tracking"
    ],
    "tags": [
      "video",
      "runtime",
      "edge-inference"
    ],
    "summary": "A 14B streaming human-animation system using pose-retrieved sink attention for bounded-memory, long-form stability.",
    "guide": "PR-Sink attention and the long-duration evaluation.",
    "topic": "",
    "added": "2026-08-17"
  },
  {
    "title": "Video-DeepResearch: Towards the Next-Generation Multimodal Deepresearch Agent",
    "url": "https://arxiv.org/abs/2608.03979",
    "category": "LLM Agents",
    "uses": [
      "General Product",
      "Research Tracking"
    ],
    "tags": [
      "video",
      "tool-use",
      "benchmark",
      "retrieval"
    ],
    "summary": "A video-grounded deep-research agent and 200-case benchmark that force visual inspection before web exploration.",
    "guide": "Section 3.2 and Section 4.3.",
    "topic": "",
    "added": "2026-08-17"
  },
  {
    "title": "WorldClaw: Agentic 3D Open-World Generation at Scale",
    "url": "https://arxiv.org/abs/2608.05248",
    "category": "Simulation",
    "uses": [
      "Game Factory",
      "Research Tracking"
    ],
    "tags": [
      "world-model",
      "planning",
      "game-generation"
    ],
    "summary": "An agentic coarse-to-fine pipeline for creating editable, explorable open 3D worlds from text prompts.",
    "guide": "Section 2, then Section 5 limitations.",
    "topic": "Simulation & Environments",
    "added": "2026-08-17"
  },
  {
    "title": "Meshy T2: Fast Native Mesh Generation with Flow Matching",
    "url": "https://arxiv.org/abs/2607.28675",
    "category": "Spatial Reasoning",
    "uses": [
      "Game Factory",
      "Research Tracking"
    ],
    "tags": [
      "game-generation"
    ],
    "summary": "A flow-matching image-to-mesh system that directly produces controllable polygonal topology in roughly seconds.",
    "guide": "Sections 2.1 and 2.3.",
    "topic": "",
    "added": "2026-08-17"
  },
  {
    "title": "Recursive Synthesis for Long-Horizon Terminal Tasks",
    "url": "https://arxiv.org/abs/2608.05466",
    "category": "Synthetic Data",
    "uses": [
      "Coding Agents",
      "Research Tracking"
    ],
    "tags": [
      "benchmark",
      "planning",
      "tool-use"
    ],
    "summary": "A recursive, sandbox-verified pipeline that produces increasingly difficult terminal tasks and improves agent training.",
    "guide": "Section 4 (recursive verified synthesis).",
    "topic": "",
    "added": "2026-08-17"
  },
  {
    "title": "JoyAI-Video-Edit: Real-Time Open-Ended Video Editing with Autoregressive Diffusion",
    "url": "https://arxiv.org/abs/2608.03974",
    "category": "Infrastructure",
    "uses": [
      "General Product",
      "Research Tracking"
    ],
    "tags": [
      "video",
      "runtime",
      "edge-inference"
    ],
    "summary": "A 16B autoregressive-diffusion editor for causal 720p streaming video, using source-anchored and long-horizon distillation.",
    "guide": "Section 4, then Section 5 deployment.",
    "topic": "",
    "added": "2026-08-17"
  },
  {
    "title": "Molt: A Scalable PyTorch-Native Training Framework for Agentic Reinforcement Learning",
    "url": "https://arxiv.org/abs/2607.21653",
    "category": "Infrastructure",
    "uses": [
      "Coding Agents"
    ],
    "tags": [
      "infrastructure",
      "runtime"
    ],
    "summary": "A compact PyTorch-native framework for scalable, asynchronous agentic RL.",
    "guide": "Section 3, then the head-to-head evaluation in Section 4.",
    "topic": "",
    "added": "2026-07-27"
  },
  {
    "title": "ABot-World-0: Infinite Interactive World Rollout on a Single Desktop GPU",
    "url": "https://arxiv.org/abs/2607.19191",
    "category": "Simulation",
    "uses": [
      "Game Factory"
    ],
    "tags": [
      "world-model",
      "video",
      "game-generation",
      "edge-inference"
    ],
    "summary": "A full-stack action-conditioned video world model for interactive 720p rollouts.",
    "guide": "Section 4.3, then Sections 3 and 5.",
    "topic": "World Models & Dynamics",
    "added": "2026-07-27"
  },
  {
    "title": "RAGU: A Multi-Step GraphRAG Engine with a Compact Domain-Adapted LLM",
    "url": "https://arxiv.org/abs/2607.11683",
    "category": "Memory",
    "uses": [
      "Coding Agents"
    ],
    "tags": [
      "retrieval",
      "agent-memory"
    ],
    "summary": "A practical multi-stage GraphRAG engine with a 7B domain-adapted extractor.",
    "guide": "Section 2.1, then the source code and evaluation appendices.",
    "topic": "",
    "added": "2026-07-27"
  },
  {
    "title": "Resource2Skill: Distilling Executable Skills from Human-Created Multimodal Resources",
    "url": "https://arxiv.org/abs/2606.29538",
    "category": "Coding Agents",
    "uses": [
      "Coding Agents",
      "Game Factory"
    ],
    "tags": [
      "tool-use",
      "planning"
    ],
    "summary": "A framework for building an executable Skill Wiki from human-created multimodal resources.",
    "guide": "Section 3, then the construction and selection ablations in Section 4.4.",
    "topic": "",
    "added": "2026-07-27"
  },
  {
    "title": "SANA-Video 2.0: Hybrid Linear Attention with Attention Residuals for Efficient Video Generation",
    "url": "https://arxiv.org/abs/2607.21553",
    "category": "Uncategorized",
    "uses": [
      "Game Factory"
    ],
    "tags": [
      "video",
      "edge-inference"
    ],
    "summary": "An efficient hybrid-attention video diffusion transformer with deployment optimizations.",
    "guide": "Sections 3.2–3.3 and Section 5.3.",
    "topic": "",
    "added": "2026-07-27"
  },
  {
    "title": "LLMs Get Lost in Evolving User Intent",
    "url": "https://arxiv.org/abs/2607.20734",
    "category": "Evaluation",
    "uses": [
      "Coding Agents"
    ],
    "tags": [
      "benchmark",
      "planning"
    ],
    "summary": "A framework and evidence that LLMs lose track of evolving user intent in multi-turn collaboration.",
    "guide": "The framework and experimental setup, then failure examples.",
    "topic": "",
    "added": "2026-07-27"
  },
  {
    "title": "Environment-free Synthetic Data Generation for API-Calling Agents",
    "url": "https://arxiv.org/abs/2607.16900",
    "category": "Synthetic Data",
    "uses": [
      "Coding Agents"
    ],
    "tags": [
      "tool-use",
      "benchmark"
    ],
    "summary": "Synthetic API-agent trajectories from specifications without executable environments.",
    "guide": "The generation pipeline, followed by state-changing-task evaluation.",
    "topic": "",
    "added": "2026-07-27"
  },
  {
    "title": "Multi-Agent LLMs Fail to Explore Each Other",
    "url": "https://arxiv.org/abs/2607.11250",
    "category": "Multi-Agent Systems",
    "uses": [
      "Coding Agents",
      "Game Factory",
      "Research Tracking"
    ],
    "tags": [
      "planning",
      "benchmark",
      "tool-use",
      "runtime"
    ],
    "summary": "A contextual-bandit routing framework showing that LLM agents often fail to explore peers without explicit uncertainty-driven delegation.",
    "guide": "",
    "topic": "",
    "added": "2026-07-15"
  },
  {
    "title": "PanoWorld: Real-World Panoramic Generation",
    "url": "https://arxiv.org/abs/2607.09661",
    "category": "Simulation",
    "uses": [
      "Game Factory",
      "Research Tracking"
    ],
    "tags": [
      "world-model",
      "video",
      "planning",
      "game-generation"
    ],
    "summary": "A panoramic diffusion world model that uses ray-based camera conditioning and geometry-aware memory to improve long-horizon 360-degree trajectory control.",
    "guide": "",
    "topic": "World Models & Dynamics",
    "added": "2026-07-15"
  },
  {
    "title": "Self-Harness: Harnesses That Improve Themselves",
    "url": "https://arxiv.org/abs/2606.09498",
    "category": "Coding Agents",
    "uses": [
      "Coding Agents",
      "Game Factory"
    ],
    "tags": [
      "tool-use",
      "runtime",
      "benchmark",
      "agent-memory"
    ],
    "summary": "A bounded self-improvement loop that lets an LLM mine its execution failures and promote regression-tested, model-specific harness edits.",
    "guide": "Read Section 3 for the weakness-mining, proposal, and acceptance loop; then Section 4.3 for concrete retained and rejected edits.",
    "topic": "",
    "added": "2026-07-14"
  },
  {
    "title": "AutoHarness: improving LLM agents by automatically synthesizing a code harness",
    "url": "https://arxiv.org/abs/2603.03329",
    "category": "LLM Agents",
    "uses": [
      "Coding Agents",
      "Game Factory"
    ],
    "tags": [
      "tool-use",
      "planning",
      "runtime",
      "benchmark"
    ],
    "summary": "Synthesizes code harnesses and code policies from environment feedback to prevent illegal LLM-agent actions and improve game performance.",
    "guide": "",
    "topic": "",
    "added": "2026-07-14"
  },
  {
    "title": "Meta-Harness: End-to-End Optimization of Model Harnesses",
    "url": "https://arxiv.org/abs/2603.28052",
    "category": "Coding Agents",
    "uses": [
      "Coding Agents",
      "Game Factory",
      "Research Tracking"
    ],
    "tags": [
      "agent-memory",
      "retrieval",
      "runtime",
      "benchmark",
      "infrastructure"
    ],
    "summary": "An outer-loop coding-agent system that searches over LLM harness code using full prior code, scores, and execution traces stored in a filesystem.",
    "guide": "Read the system design, then the outer-loop evaluation and ablations.",
    "topic": "",
    "added": "2026-07-14"
  },
  {
    "title": "Multiplayer Interactive World Models with Representation Autoencoders",
    "url": "https://arxiv.org/abs/2607.05352",
    "category": "Simulation",
    "uses": [
      "Game Factory",
      "Research Tracking"
    ],
    "tags": [
      "world-model",
      "video",
      "runtime"
    ],
    "summary": "A real-time multiplayer world model conditioned on each player's actions, evaluated in long-horizon Rocket League rollouts.",
    "guide": "",
    "topic": "World Models & Dynamics",
    "added": "2026-07-14"
  },
  {
    "title": "UI-MOPD: Multi-Platform On-Policy Distillation for Continual GUI Agent Learning",
    "url": "https://arxiv.org/abs/2607.04425",
    "category": "Coding Agents",
    "uses": [
      "Coding Agents",
      "Research Tracking"
    ],
    "tags": [
      "tool-use",
      "planning"
    ],
    "summary": "Continual GUI-agent training with platform-routed on-policy multi-teacher distillation and a cross-platform dataset.",
    "guide": "",
    "topic": "",
    "added": "2026-07-14"
  },
  {
    "title": "PixWorld: Unifying 3D Scene Generation and Reconstruction in Pixel Space",
    "url": "https://arxiv.org/abs/2607.05373",
    "category": "Spatial Reasoning",
    "uses": [
      "Game Factory",
      "Research Tracking"
    ],
    "tags": [
      "world-model",
      "video"
    ],
    "summary": "A pixel-space diffusion model that unifies 3D scene generation and reconstruction with geometry-aware rendered-view supervision.",
    "guide": "",
    "topic": "Navigation & Spatial Reasoning",
    "added": "2026-07-14"
  },
  {
    "title": "Long-Horizon-Terminal-Bench: Testing the Limits of Agents on Long-Horizon Terminal Tasks with Dense Reward-Based Grading",
    "url": "https://arxiv.org/abs/2607.08964",
    "category": "Evaluation",
    "uses": [
      "Coding Agents",
      "Research Tracking"
    ],
    "tags": [
      "benchmark",
      "planning"
    ],
    "summary": "A 46-task terminal-agent benchmark with graded subtasks, dense rewards, long runtimes, and cost analysis.",
    "guide": "",
    "topic": "",
    "added": "2026-07-14"
  },
  {
    "title": "Video Generation Models are General-Purpose Vision Learners",
    "url": "https://arxiv.org/abs/2607.09024",
    "category": "Robotics",
    "uses": [
      "Game Factory",
      "Research Tracking"
    ],
    "tags": [
      "video",
      "world-model"
    ],
    "summary": "Repurposes a text-to-video diffusion backbone as a text-steered, multi-task visual perception model.",
    "guide": "",
    "topic": "",
    "added": "2026-07-14"
  },
  {
    "title": "ABot-AgentOS: A General Robotic Agent OS with Lifelong Multi-modal Memory",
    "url": "https://arxiv.org/abs/2607.10350",
    "category": "Robotics",
    "uses": [
      "Game Factory",
      "Research Tracking"
    ],
    "tags": [
      "agent-memory",
      "planning",
      "robotics"
    ],
    "summary": "A robotic agent operating layer with verified skills, graph memory, edge-cloud execution, and gated self-evolution.",
    "guide": "",
    "topic": "Embodied Agents & Harnesses",
    "added": "2026-07-14"
  },
  {
    "title": "Flow-ERD: Agent-type Aware Flow Matching with Entropy-Regularized Distillation for Diverse Traffic Simulation",
    "url": "https://arxiv.org/abs/2607.06957",
    "category": "Simulation",
    "uses": [
      "Game Factory",
      "Research Tracking"
    ],
    "tags": [
      "world-model",
      "runtime"
    ],
    "summary": "Traffic simulation method combining typed flow matching with entropy-regularized distillation for realistic, diverse rollouts.",
    "guide": "",
    "topic": "Simulation & Environments",
    "added": "2026-07-14"
  },
  {
    "title": "ResearchStudio-Reel: Automate the Last Mile of Research from Paper to Poster, Video, and Blog",
    "url": "https://arxiv.org/abs/2607.04438",
    "category": "Infrastructure",
    "uses": [
      "Research Tracking",
      "General Product"
    ],
    "tags": [
      "runtime",
      "tool-use"
    ],
    "summary": "A skill-based pipeline that converts papers into consistent, editable posters, talk videos, blogs, and an interactive viewer.",
    "guide": "Read the workflow architecture and editable-artifact evaluation.",
    "topic": "",
    "added": "2026-07-14"
  },
  {
    "title": "ASPIRE: Agentic /Skills Discovery for Robotics",
    "url": "https://arxiv.org/abs/2607.00272",
    "category": "Robotics",
    "uses": [
      "Research Tracking",
      "General Product"
    ],
    "tags": [
      "robotics",
      "vla",
      "agent-memory",
      "runtime"
    ],
    "summary": "A robotics coding-agent loop that diagnoses primitive-level failures, validates repairs, and reuses them as transferable skills across tasks and embodiments.",
    "guide": "Read the diagnosis-and-repair loop, then the transfer evaluation.",
    "topic": "Embodied Agents & Harnesses",
    "added": "2026-07-14",
    "dive": {
      "question": "機器人如何把一次任務中的修正變成下一次可重用的技能？",
      "method": "執行引擎留下細粒度多模態軌跡，agent 診斷失敗並驗證修正後，將經驗加入技能庫。",
      "evidence": "作者比較操作、交接及長時程家務任務，並用未見過的任務檢查已累積技能能否遷移。",
      "check": "如果只保留最後一次成功的完整軌跡，會少掉哪些能幫下一個任務判斷適用條件的資訊？"
    }
  },
  {
    "title": "From AGI to ASI",
    "url": "https://arxiv.org/abs/2606.12683",
    "category": "Strategy",
    "uses": [
      "General Product",
      "Research Tracking"
    ],
    "tags": [
      "planning"
    ],
    "summary": "A strategic map of possible AGI-to-ASI pathways and bottlenecks, especially useful for long-range planning and collective-agent thinking.",
    "guide": "",
    "topic": "",
    "added": "2026-07-08"
  },
  {
    "title": "Skip a Layer or Loop It? Learning Program-of-Layers in LLMs",
    "url": "https://arxiv.org/abs/2606.06574",
    "category": "LLM Agents",
    "uses": [
      "Coding Agents",
      "Research Tracking"
    ],
    "tags": [
      "runtime"
    ],
    "summary": "Dynamic layer-program inference for frozen LLMs; interesting for internal test-time compute scaling and efficiency.",
    "guide": "",
    "topic": "",
    "added": "2026-07-08"
  },
  {
    "title": "GameCraft-Bench: Can Agents Build Playable Games End-to-End in a Real Game Engine?",
    "url": "https://arxiv.org/abs/2606.17861",
    "category": "Evaluation",
    "uses": [
      "Game Factory",
      "Coding Agents",
      "Research Tracking"
    ],
    "tags": [
      "game-generation",
      "benchmark"
    ],
    "summary": "Engine-grounded benchmark for coding agents building complete playable Godot games with replay-based verification.",
    "guide": "Read the benchmark/task design and replay-verification evaluation first.",
    "topic": "",
    "added": "2026-07-08"
  },
  {
    "title": "SwarmAgentic: Towards Fully Automated Agentic System Generation via Swarm Intelligence",
    "url": "https://arxiv.org/abs/2506.15672",
    "category": "Multi-Agent Systems",
    "uses": [
      "Game Factory",
      "Coding Agents",
      "Research Tracking"
    ],
    "tags": [
      "planning",
      "tool-use"
    ],
    "summary": "Language-based swarm search for generating and optimizing multi-agent systems from scratch.",
    "guide": "",
    "topic": "",
    "added": "2026-07-08"
  },
  {
    "title": "Multi-Agent Collaboration via Evolving Orchestration",
    "url": "https://arxiv.org/abs/2505.19591",
    "category": "Multi-Agent Systems",
    "uses": [
      "Coding Agents",
      "General Product",
      "Research Tracking"
    ],
    "tags": [
      "planning",
      "tool-use"
    ],
    "summary": "A learned centralized orchestrator for cost-aware multi-agent collaboration over a fixed agent pool.",
    "guide": "",
    "topic": "",
    "added": "2026-07-08"
  },
  {
    "title": "Memory is Reconstructed, Not Retrieved: Graph Memory for LLM Agents",
    "url": "https://arxiv.org/abs/2606.06036",
    "category": "Memory",
    "uses": [
      "Coding Agents",
      "Research Tracking"
    ],
    "tags": [
      "agent-memory",
      "retrieval"
    ],
    "summary": "Graph memory plus active reconstruction for long-horizon LLM agents; a strong upgrade over static retrieve-then-reason memory.",
    "guide": "Read the graph-memory reconstruction method, then its long-horizon evaluation.",
    "topic": "",
    "added": "2026-07-08"
  },
  {
    "title": "LLM Agents Can See Code Repositories",
    "url": "https://arxiv.org/abs/2606.14061",
    "category": "Coding Agents",
    "uses": [
      "Coding Agents",
      "Game Factory"
    ],
    "tags": [
      "repository-graph",
      "benchmark"
    ],
    "summary": "Hybrid repo vision for coding agents: visuals hurt when used alone, but help materially when used as a structural aid during localization.",
    "guide": "",
    "topic": "",
    "added": "2026-07-08"
  },
  {
    "title": "Securing the AI Agent: A Unified Framework for Multi-Layer Agent Red Teaming",
    "url": "https://arxiv.org/abs/2606.31227",
    "category": "Infrastructure",
    "uses": [
      "Coding Agents",
      "General Product",
      "Research Tracking"
    ],
    "tags": [
      "infrastructure",
      "tool-use",
      "benchmark",
      "runtime"
    ],
    "summary": "A layered AI-agent security framework that combines infrastructure scanning, MCP and skill auditing, black-box agent red teaming, and model jailbreak evaluation.",
    "guide": "",
    "topic": "",
    "added": "2026-07-07"
  },
  {
    "title": "AgentOdyssey: Open-Ended Long-Horizon Text Game Generation for Test-Time Continual Learning Agents",
    "url": "https://arxiv.org/abs/2606.24893",
    "category": "Memory",
    "uses": [
      "Research Tracking",
      "General Product"
    ],
    "tags": [
      "tool-use",
      "planning",
      "benchmark",
      "retrieval",
      "infrastructure"
    ],
    "summary": "AgentOdyssey evaluates test-time continual learning agents through procedurally generated text games, measuring learning, memory, exploration, and planning capabilities in continuous, long-horizon settings.",
    "guide": "",
    "topic": "",
    "added": "2026-07-06"
  },
  {
    "title": "DuoMem: Towards Capable On-Device Memory Agents via Dual-Space Distillation",
    "url": "https://arxiv.org/abs/2606.29961",
    "category": "Memory",
    "uses": [
      "Research Tracking",
      "General Product"
    ],
    "tags": [
      "robotics",
      "tool-use",
      "planning",
      "benchmark",
      "retrieval"
    ],
    "summary": "DuoMem is a dual-space distillation framework that transfers procedural problem-solving from large language models to compact student models through context-space and parameter-space distillation, achieving high performance with minimal additional parameters and improved inference speed.",
    "guide": "",
    "topic": "",
    "added": "2026-07-06"
  },
  {
    "title": "AutoMem: Automated Learning of Memory as a Cognitive Skill",
    "url": "https://arxiv.org/abs/2607.01224",
    "category": "Memory",
    "uses": [
      "Research Tracking",
      "General Product"
    ],
    "tags": [
      "tool-use",
      "planning",
      "benchmark",
      "retrieval",
      "infrastructure"
    ],
    "summary": "Memory management in large language models is treated as a trainable skill through a framework that automates both memory structure optimization and proficiency enhancement, leading to significant performance improvements in long-horizon tasks.",
    "guide": "",
    "topic": "",
    "added": "2026-07-06"
  },
  {
    "title": "OSWorld2.0: Benchmarking Computer Use Agents on Long-Horizon Real-World Tasks",
    "url": "https://arxiv.org/abs/2606.29537",
    "category": "Coding Agents",
    "uses": [
      "Research Tracking",
      "General Product",
      "Game Factory"
    ],
    "tags": [
      "tool-use",
      "planning",
      "benchmark",
      "retrieval",
      "world-model"
    ],
    "summary": "OSWorld 2.0 presents a comprehensive benchmark for evaluating computer-use agents through complex, real-world workflows that reveal current limitations in agent reasoning and task completion.",
    "guide": "",
    "topic": "",
    "added": "2026-07-06"
  },
  {
    "title": "Perceive-to-Reason: Decoupling Perception and Reasoning for Fine-Grained Visual Reasoning",
    "url": "https://arxiv.org/abs/2607.01191",
    "category": "Spatial Reasoning",
    "uses": [
      "Research Tracking",
      "General Product"
    ],
    "tags": [
      "benchmark"
    ],
    "summary": "A unified framework named Perceive-to-Reason (P2R) is introduced that separates visual perception from reasoning in vision-language models through a two-stage process, improving fine-grained visual reasoning performance on high-resolution images.",
    "guide": "",
    "topic": "",
    "added": "2026-07-06"
  },
  {
    "title": "Little Brains, Big Feats: Exploring Compact Language Models",
    "url": "https://arxiv.org/abs/2606.30062",
    "category": "Coding Agents",
    "uses": [
      "Research Tracking",
      "General Product",
      "Coding Agents"
    ],
    "tags": [
      "benchmark",
      "retrieval",
      "infrastructure"
    ],
    "summary": "Small language models can effectively perform retrieval-augmented generation tasks directly on-device without GPU acceleration.",
    "guide": "",
    "topic": "",
    "added": "2026-07-06"
  },
  {
    "title": "DataEvolver: Self-Evolving Multi-Agent Data Construction for Text-Rich Image Generation",
    "url": "https://arxiv.org/abs/2606.31537",
    "category": "Memory",
    "uses": [
      "Research Tracking",
      "General Product"
    ],
    "tags": [
      "tool-use",
      "planning",
      "benchmark",
      "retrieval"
    ],
    "summary": "DataEvolver is a self-evolving multi-agent framework that improves text-rich image generation by leveraging feedback from rejected samples to iteratively enhance data quality.",
    "guide": "",
    "topic": "",
    "added": "2026-07-06"
  },
  {
    "title": "MemLearner: Learning to Query Context memory for Video World Models",
    "url": "https://arxiv.org/abs/2606.31734",
    "category": "Memory",
    "uses": [
      "Research Tracking",
      "General Product",
      "Game Factory"
    ],
    "tags": [
      "benchmark",
      "retrieval",
      "video",
      "world-model",
      "infrastructure"
    ],
    "summary": "MemLearner improves video world models by using learning-based adaptive context querying with query tokens to enhance scene consistency and memory in long video sequences with occlusions and dynamic objects.",
    "guide": "",
    "topic": "World Models & Dynamics",
    "added": "2026-07-06"
  },
  {
    "title": "WorldDirector: Building Controllable World Simulators with Persistent Dynamic Memory",
    "url": "https://arxiv.org/abs/2607.02517",
    "category": "Memory",
    "uses": [
      "Research Tracking",
      "General Product",
      "Game Factory"
    ],
    "tags": [
      "retrieval",
      "video",
      "world-model",
      "infrastructure"
    ],
    "summary": "WorldDirector enables controllable video generation with persistent object memory by decoupling semantic motion planning from visual rendering through LLM coordination of 3D trajectories and camera movements.",
    "guide": "",
    "topic": "World Models & Dynamics",
    "added": "2026-07-06"
  },
  {
    "title": "Qwen-RobotNav Technical Report: A Scalable Navigation Model Designed for an Agentic Navigation System",
    "url": "https://arxiv.org/abs/2606.18112",
    "category": "Robotics",
    "uses": [
      "Research Tracking",
      "General Product",
      "Coding Agents",
      "Game Factory"
    ],
    "tags": [
      "robotics",
      "tool-use",
      "planning",
      "benchmark",
      "world-model"
    ],
    "summary": "Qwen-RobotNav is a scalable navigation model with a parameterized interface enabling dynamic task modes and observation parameters, achieving state-of-the-art performance through multi-task training and zero-shot generalization to real-world robotics.",
    "guide": "",
    "topic": "Navigation & Spatial Reasoning",
    "added": "2026-07-06"
  },
  {
    "title": "Managing Procedural Memory in LLM Agents: Control, Adaptation, and Evaluation",
    "url": "https://arxiv.org/abs/2606.23127",
    "category": "Memory",
    "uses": [
      "Research Tracking",
      "General Product"
    ],
    "tags": [
      "tool-use",
      "planning",
      "benchmark",
      "retrieval",
      "infrastructure"
    ],
    "summary": "Procedural memory enhances LLM agents on workplace tasks through skill transfer across roles and models, with varying generalization capabilities affecting deployment strategies.",
    "guide": "",
    "topic": "",
    "added": "2026-07-06"
  },
  {
    "title": "SkillHone: A Harness for Continual Agent Skill Evolution Through Persistent Decision History",
    "url": "https://arxiv.org/abs/2606.08671",
    "category": "LLM Agents",
    "uses": [
      "Research Tracking",
      "General Product"
    ],
    "tags": [
      "tool-use",
      "planning",
      "benchmark",
      "retrieval"
    ],
    "summary": "SkillHone enables continuous evolution of agent skills by maintaining persistent decision histories and incorporating practice feedback for improved performance across research and tool-mediated analysis tasks.",
    "guide": "Read the persistent decision-history mechanism, then the continual-learning evaluation.",
    "topic": "",
    "added": "2026-07-06"
  },
  {
    "title": "TUA-Bench: A Benchmark for General-Purpose Terminal-Use Agents",
    "url": "https://arxiv.org/abs/2606.28480",
    "category": "Coding Agents",
    "uses": [
      "Research Tracking",
      "General Product",
      "Coding Agents"
    ],
    "tags": [
      "tool-use",
      "planning",
      "benchmark"
    ],
    "summary": "TUA-Bench presents a comprehensive benchmark for evaluating general-purpose terminal-use agents across diverse digital activities and specialized workflows, revealing significant performance gaps among current frontier agents.",
    "guide": "Read the task taxonomy and model-comparison results.",
    "topic": "",
    "added": "2026-07-06"
  },
  {
    "title": "Scenes as Objects, Not Primitives: Instance-Structured 3D Tokenization from Unposed Views",
    "url": "https://arxiv.org/abs/2606.29513",
    "category": "Spatial Reasoning",
    "uses": [
      "Research Tracking",
      "General Product",
      "Coding Agents"
    ],
    "tags": [
      "robotics",
      "benchmark",
      "retrieval"
    ],
    "summary": "A feed-forward framework decomposes 3D scenes into instance-structured token groups from multi-view images, enabling direct object-level reconstruction, segmentation, and manipulation without 3D annotations.",
    "guide": "",
    "topic": "Navigation & Spatial Reasoning",
    "added": "2026-07-06"
  },
  {
    "title": "AgenticSTS: A Bounded-Memory Testbed for Long-Horizon LLM Agents",
    "url": "https://arxiv.org/abs/2607.02255",
    "category": "Memory",
    "uses": [
      "Research Tracking",
      "General Product"
    ],
    "tags": [
      "tool-use",
      "planning",
      "benchmark",
      "retrieval"
    ],
    "summary": "A bounded contract approach for long-horizon LLM agents uses typed retrieval to assemble fresh prompts, enabling isolated analysis of memory components and demonstrating improved performance in complex decision-making tasks.",
    "guide": "",
    "topic": "",
    "added": "2026-07-06"
  },
  {
    "title": "AgenticDataBench: A Comprehensive Benchmark for Data Agents",
    "url": "https://arxiv.org/abs/2607.01647",
    "category": "LLM Agents",
    "uses": [
      "Research Tracking",
      "General Product"
    ],
    "tags": [
      "tool-use",
      "planning",
      "benchmark",
      "retrieval",
      "infrastructure"
    ],
    "summary": "A comprehensive benchmark named AgenticDataBench is introduced to evaluate data agents across diverse domains with fine-grained task annotations and skill-based coverage metrics.",
    "guide": "",
    "topic": "",
    "added": "2026-07-06"
  },
  {
    "title": "The Mirage of Optimizing Training Policies: Monotonic Inference Policies as the Real Objective for LLM Reinforcement Learning",
    "url": "https://arxiv.org/abs/2606.29526",
    "category": "LLM Agents",
    "uses": [
      "Research Tracking",
      "General Product"
    ],
    "tags": [
      "retrieval",
      "infrastructure"
    ],
    "summary": "Training-inference mismatch in reinforcement learning for large language models leads to instability, which is addressed through a new policy optimization objective and framework that ensures consistent policy improvements between training and inference phases.",
    "guide": "",
    "topic": "",
    "added": "2026-07-06"
  },
  {
    "title": "Scaling the Horizon, Not the Parameters: Reaching Trillion-Parameter Performance with a 35B Agent",
    "url": "https://arxiv.org/abs/2606.30616",
    "category": "Coding Agents",
    "uses": [
      "Research Tracking",
      "General Product",
      "Coding Agents"
    ],
    "tags": [
      "tool-use",
      "planning",
      "benchmark",
      "retrieval",
      "infrastructure"
    ],
    "summary": "Agents-A1, a 35B Mixture-of-Experts Agentic Model, achieves trillion-parameter-level performance through long-horizon trajectory scaling and heterogeneous agent ability scaling via a three-stage training approach involving supervised fine-tuning, domain-level teacher models, and multi-teacher distillation.",
    "guide": "",
    "topic": "",
    "added": "2026-07-06"
  },
  {
    "title": "Program-as-Weights: A Programming Paradigm for Fuzzy Functions",
    "url": "https://arxiv.org/abs/2607.02512",
    "category": "Memory",
    "uses": [
      "Research Tracking",
      "General Product"
    ],
    "tags": [
      "benchmark",
      "retrieval",
      "infrastructure"
    ],
    "summary": "Fuzzy-function programming compiles natural-language specifications into compact neural artifacts using a 4B compiler and 0.6B interpreter, achieving efficient, local execution with reduced memory usage and faster inference.",
    "guide": "",
    "topic": "",
    "added": "2026-07-06"
  },
  {
    "title": "Dockerless: Environment-Free Program Verifier for Coding Agents",
    "url": "https://arxiv.org/abs/2606.28436",
    "category": "Coding Agents",
    "uses": [
      "Research Tracking",
      "General Product",
      "Coding Agents"
    ],
    "tags": [
      "tool-use",
      "planning",
      "benchmark"
    ],
    "summary": "A Dockerless environment-free agentic patch verifier improves code patch evaluation accuracy and enables effective post-training without execution-based verification costs.",
    "guide": "",
    "topic": "",
    "added": "2026-07-06"
  },
  {
    "title": "Agentic Abstention: Do Agents Know When to Stop Instead of Act?",
    "url": "https://arxiv.org/abs/2606.28733",
    "category": "Coding Agents",
    "uses": [
      "Research Tracking",
      "General Product",
      "Coding Agents"
    ],
    "tags": [
      "tool-use",
      "planning",
      "benchmark",
      "infrastructure"
    ],
    "summary": "Agentic abstention involves determining when an AI agent should cease interaction under uncertainty, requiring sequential decision-making across multiple environments and task types.",
    "guide": "",
    "topic": "",
    "added": "2026-07-06"
  },
  {
    "title": "Embodied.cpp: A Portable Inference Runtime of Embodied AI Models on Heterogeneous Robots",
    "url": "https://arxiv.org/abs/2607.02501",
    "category": "Robotics",
    "uses": [
      "Game Factory",
      "General Product",
      "Research Tracking"
    ],
    "tags": [
      "robotics",
      "vla",
      "world-model",
      "infrastructure",
      "edge-inference",
      "runtime"
    ],
    "summary": "A C++ runtime architecture for deploying VLA and WAM embodied AI models across heterogeneous robots, simulators, and edge hardware.",
    "guide": "",
    "topic": "Deployment & Systems",
    "added": "2026-07-06"
  },
  {
    "title": "ThunderAgent: A Fast, Simple, and Program-Aware Agentic Inference System",
    "url": "https://proceedings.mlr.press/v306/kang26j.html",
    "category": "Uncategorized",
    "uses": [],
    "tags": [],
    "summary": "Program-level scheduling for agent workflows that alternate model inference and tool execution.",
    "guide": "Figure 3 and §§4.1–4.4, then the serving evaluation in §5.",
    "topic": "",
    "added": ""
  }
];

