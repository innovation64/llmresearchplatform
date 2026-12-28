import Link from 'next/link';
import { FiAward, FiBookOpen, FiTarget, FiUsers, FiMapPin, FiStar, FiBriefcase, FiClock, FiGlobe, FiTool } from 'react-icons/fi';

export default function PhDJourney() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-700 via-blue-800 to-indigo-900 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-300 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-72 h-72 bg-indigo-300 rounded-full blur-3xl"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/15 backdrop-blur-sm rounded-full text-sm font-medium mb-6 border border-white/20">
              <span className="inline-block w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
              PhD Student @ PolyU &middot; Seeking Research Internships
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Looking for Research Internships in LLM Memory &amp; Agents
            </h1>
            <p className="text-xl md:text-2xl mb-4 opacity-90">
              PhD student at The Hong Kong Polytechnic University, jointly trained with GDIIST (Guangdong Institute of Intelligence Science and Technology), working on brain-inspired memory, multi-agent systems, and recursive self-improvement &mdash; looking for an industry or lab internship where that work meets real systems. Remote roles worldwide, including US-based teams, are very welcome.
            </p>
            <div className="flex flex-wrap justify-center gap-3 mt-8">
              <a href="mailto:innovation64feng@gmail.com" className="btn bg-white text-blue-700 hover:bg-blue-50 font-semibold px-6 py-3">
                Email Me About an Internship
              </a>
              <a href="https://scholar.google.com/citations?user=J5CWbnMAAAAJ" target="_blank" rel="noopener noreferrer" className="btn bg-transparent border-2 border-white/60 hover:bg-white/10 px-6 py-3">
                Google Scholar
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="section bg-white">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6 mb-10 border border-blue-100">
              <h2 className="text-2xl font-semibold mb-4">Overview</h2>
              <p className="text-lg mb-6">
                I am a PhD student at The Hong Kong Polytechnic University (PolyU), enrolled in a joint doctoral programme co-supervised with GDIIST (Guangdong Institute of Intelligence Science and Technology), working on large language models &mdash; brain-inspired memory architectures, multi-agent systems, and, increasingly, recursive self-improvement: how an agent can convert its own experience into lasting capability. <strong>I am currently looking for a research internship.</strong> With publications at EMNLP, ACL Findings, AACL-IJCNLP and KDD, and prior research at GDIIST, HKMU, Tsinghua NLP Lab, and Zhipu AI, I work across the full LLM stack &mdash; from multi-node distributed training to agent-level system design &mdash; and I am comfortable owning a research problem end to end, from literature to running code to a paper.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex">
                  <div className="flex-shrink-0 mr-4 text-primary">
                    <FiAward size={24} />
                  </div>
                  <div>
                    <h3 className="font-medium text-lg mb-1">Academic Background</h3>
                    <p className="text-gray-700">B.Sc. Information Management &amp; Information Systems, Beijing University of Chinese Medicine (2018&ndash;2022)</p>
                  </div>
                </div>
                <div className="flex">
                  <div className="flex-shrink-0 mr-4 text-primary">
                    <FiMapPin size={24} />
                  </div>
                  <div>
                    <h3 className="font-medium text-lg mb-1">Current Position</h3>
                    <p className="text-gray-700">PhD Student, The Hong Kong Polytechnic University (PolyU), Hong Kong SAR &mdash; 2026&ndash;Present. Joint doctoral training with GDIIST (Guangdong Institute of Intelligence Science and Technology).</p>
                  </div>
                </div>
                <div className="flex">
                  <div className="flex-shrink-0 mr-4 text-primary">
                    <FiBookOpen size={24} />
                  </div>
                  <div>
                    <h3 className="font-medium text-lg mb-1">Research Experience</h3>
                    <p className="text-gray-700">PolyU (2026&ndash;Present), GDIIST (2025&ndash;2026), HKMU (2023&ndash;2025), THU NLP (2023), Zhipu AI (2022&ndash;2023)</p>
                  </div>
                </div>
                <div className="flex">
                  <div className="flex-shrink-0 mr-4 text-primary">
                    <FiTarget size={24} />
                  </div>
                  <div>
                    <h3 className="font-medium text-lg mb-1">Research Focus</h3>
                    <p className="text-gray-700">Brain-inspired memory, multi-agent systems, recursive self-improvement, RAG, reasoning, domain-specific LLMs</p>
                  </div>
                </div>
                <div className="flex">
                  <div className="flex-shrink-0 mr-4 text-primary">
                    <FiUsers size={24} />
                  </div>
                  <div>
                    <h3 className="font-medium text-lg mb-1">Community Involvement</h3>
                    <p className="text-gray-700">Hugging Face Chinese Community Lead, AITIME Volunteer, Journal Reviewer (NLP Journal, IEEE IoT)</p>
                  </div>
                </div>
                <div className="flex">
                  <div className="flex-shrink-0 mr-4 text-primary">
                    <FiStar size={24} />
                  </div>
                  <div>
                    <h3 className="font-medium text-lg mb-1">Technical Skills</h3>
                    <p className="text-gray-700">Python, PyTorch, React, Docker, Smolagents, multi-node distributed training</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Internship: what I'm looking for */}
            <h2 className="text-2xl font-semibold mb-6">What I&apos;m Looking For</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
              <div className="p-5 border rounded-lg border-l-4 border-l-blue-600 bg-white">
                <div className="flex items-center gap-2 mb-2 text-primary">
                  <FiBriefcase size={20} />
                  <h3 className="font-medium text-lg text-gray-900">Type of Internship</h3>
                </div>
                <p className="text-gray-700">Research intern / student researcher at a large tech company&apos;s AI lab, an AI research institute, or a startup research team &mdash; ideally where the work can lead to a paper, an open-source release, or a shipped system. Research-engineer roles that sit between the two are equally welcome, and <strong>fully remote positions work well for me</strong>.</p>
              </div>
              <div className="p-5 border rounded-lg border-l-4 border-l-rose-600 bg-white">
                <div className="flex items-center gap-2 mb-2 text-rose-600">
                  <FiTarget size={20} />
                  <h3 className="font-medium text-lg text-gray-900">Topics I&apos;d Love to Work On</h3>
                </div>
                <p className="text-gray-700">Long-horizon memory for LLM agents, agent frameworks and evaluation, recursive self-improvement / self-evolving systems, RAG and reasoning, post-training and data pipelines for agentic models.</p>
              </div>
              <div className="p-5 border rounded-lg border-l-4 border-l-emerald-600 bg-white">
                <div className="flex items-center gap-2 mb-2 text-emerald-600">
                  <FiTool size={20} />
                  <h3 className="font-medium text-lg text-gray-900">What I Bring</h3>
                </div>
                <p className="text-gray-700">Publications at EMNLP (&times;2), AACL-IJCNLP, ACL Findings and KDD; benchmark and dataset construction from scratch, multi-node GPU training, agent framework engineering, and full-stack delivery (Python, PyTorch, Docker, React). Also a reviewer for NLP Journal and IEEE IoT Journal.</p>
              </div>
              <div className="p-5 border rounded-lg border-l-4 border-l-amber-600 bg-white">
                <div className="flex items-center gap-2 mb-2 text-amber-600">
                  <FiClock size={20} />
                  <h3 className="font-medium text-lg text-gray-900">Timing &amp; Location</h3>
                </div>
                <p className="text-gray-700 flex items-start gap-2 mb-3"><FiGlobe size={18} className="mt-1 flex-shrink-0 text-gray-400" /><span>Based in Hong Kong. On-site: Hong Kong, Mainland China, Singapore. <strong>Remote: worldwide, including US and European teams</strong> &mdash; I already work across time zones and can overlap with US hours. Duration and start date are flexible; happy to fit both the team&apos;s cycle and my doctoral schedule.</span></p>
                <div className="flex flex-wrap gap-2">
                  <span className="tag bg-blue-100 text-blue-800">US Remote OK</span>
                  <span className="tag">Hong Kong</span>
                  <span className="tag">Mainland China</span>
                  <span className="tag">Singapore</span>
                  <span className="tag">Flexible Start</span>
                </div>
              </div>
            </div>

            {/* Research Timeline */}
            <h2 className="text-2xl font-semibold mb-6">Research Timeline</h2>
            <div className="space-y-0 mb-10 border-l-2 border-blue-200 ml-4">
              <div className="relative pl-8 pb-8">
                <div className="absolute left-0 top-1 w-3 h-3 bg-blue-600 rounded-full -translate-x-[7px]"></div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm font-semibold text-blue-600">2026 &ndash; Present</span>
                  <span className="tag bg-green-100 text-green-800 text-xs">Current</span>
                </div>
                <h3 className="font-medium text-lg">PhD Student &mdash; The Hong Kong Polytechnic University &times; GDIIST (joint doctoral programme)</h3>
                <p className="text-gray-600 text-sm mt-1">Doctoral research on long-horizon memory for LLM agents, multi-agent coordination, and recursive self-improvement &mdash; agents that reflect on their own trajectories and revise their own strategies under verification</p>
              </div>
              <div className="relative pl-8 pb-8">
                <div className="absolute left-0 top-1 w-3 h-3 bg-blue-500 rounded-full -translate-x-[7px]"></div>
                <span className="text-sm font-semibold text-blue-600">Aug 2025 &ndash; 2026</span>
                <h3 className="font-medium text-lg">Research Assistant &mdash; GDIIST, Zhuhai</h3>
                <p className="text-gray-600 text-sm mt-1">Brain-inspired memory for LLM agents (BMAM, Findings of ACL 2026), situated agents (AURA, EMNLP 2026), and a multimodal brain tumor benchmark (MM-NeuroOnco, AACL-IJCNLP 2026)</p>
              </div>
              <div className="relative pl-8 pb-8">
                <div className="absolute left-0 top-1 w-3 h-3 bg-blue-400 rounded-full -translate-x-[7px]"></div>
                <span className="text-sm font-semibold text-blue-600">Aug 2023 &ndash; Aug 2025</span>
                <h3 className="font-medium text-lg">Research Assistant &mdash; HKMU, Hong Kong</h3>
                <p className="text-gray-600 text-sm mt-1">CondAmbigQA benchmark (EMNLP 2025), condition reasoning improving answer accuracy by 11.75%, with a further 7.15% when the conditions are given explicitly; journal reviewer</p>
              </div>
              <div className="relative pl-8 pb-8">
                <div className="absolute left-0 top-1 w-3 h-3 bg-blue-300 rounded-full -translate-x-[7px]"></div>
                <span className="text-sm font-semibold text-blue-600">Feb 2023 &ndash; Aug 2023</span>
                <h3 className="font-medium text-lg">Research Collaborator &mdash; Tsinghua NLP Lab</h3>
                <p className="text-gray-600 text-sm mt-1">XAgent framework for multi-agent collaboration, ReproAgent RAG module</p>
              </div>
              <div className="relative pl-8 pb-8">
                <div className="absolute left-0 top-1 w-3 h-3 bg-blue-200 rounded-full -translate-x-[7px]"></div>
                <span className="text-sm font-semibold text-blue-600">Aug 2022 &ndash; Feb 2023</span>
                <h3 className="font-medium text-lg">Algorithm Engineer (Intern) &mdash; Zhipu AI (THU KEG)</h3>
                <p className="text-gray-600 text-sm mt-1">CodeGeeX code generation model (KDD 2023), GLM-based poetry generation, prompt engineering</p>
              </div>
              <div className="relative pl-8">
                <div className="absolute left-0 top-1 w-3 h-3 bg-blue-100 rounded-full -translate-x-[7px] border border-blue-300"></div>
                <span className="text-sm font-semibold text-blue-600">Jul 2021 &ndash; Jul 2022</span>
                <h3 className="font-medium text-lg">Founder Member &mdash; Shenzhen InnoX Academy</h3>
                <p className="text-gray-600 text-sm mt-1">Emotional companion robots, SLAM-based autonomous navigation, smart wheelchairs, embodied AI</p>
              </div>
            </div>

            <h2 className="text-2xl font-semibold mb-6">PhD Research Agenda</h2>
            <p className="text-gray-600 mb-6">
              The through-line of my doctoral work is simple to state and hard to do: <strong>memory is the substrate of self-improvement</strong>. An agent that cannot durably remember what worked cannot reliably get better. The directions below run from what exists today toward what is still exploratory; the later ones are intentionally described at the level of direction rather than method.
            </p>
            <div className="space-y-6 mb-10">
              <div className="border-l-4 border-rose-600 pl-4">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="font-medium text-lg">Recursive Self-Improvement &amp; Self-Evolving Agents</h3>
                  <span className="tag bg-rose-100 text-rose-800 text-xs">Exploratory</span>
                </div>
                <p className="text-gray-700">Studying how an agent can close the loop between experience and capability: accumulating durable experience, evaluating its own trajectories, revising its own strategies, prompts, and tooling, and compounding those revisions over time. The open questions I care about are what makes such a loop <em>converge</em> rather than drift, how improvement is measured when the evaluator is also changing, and what verification envelope keeps self-modification bounded and auditable. Directional, early-stage work &mdash; specifics deliberately not detailed here.</p>
              </div>
              <div className="border-l-4 border-purple-600 pl-4">
                <h3 className="font-medium text-lg mb-2">Brain-Inspired Memory Architectures for LLMs</h3>
                <p className="text-gray-700">Building on the BMAM framework to develop neuroscience-principled memory systems that enable agents with human-like consolidation, forgetting, and retrieval capabilities.</p>
              </div>
              <div className="border-l-4 border-primary pl-4">
                <h3 className="font-medium text-lg mb-2">Multi-Agent Evaluation Frameworks</h3>
                <p className="text-gray-700">Developing robust methodologies to evaluate collaboration, specialization, and information sharing between multiple LLM-based agents in complex task environments.</p>
              </div>
              <div className="border-l-4 border-primary pl-4">
                <h3 className="font-medium text-lg mb-2">Context-Aware Reasoning for Ambiguous Tasks</h3>
                <p className="text-gray-700">Building on CondAmbigQA research (EMNLP 2025) to enable LLMs to handle ambiguity through contextual understanding and multi-step reasoning processes.</p>
              </div>
              <div className="border-l-4 border-emerald-600 pl-4">
                <h3 className="font-medium text-lg mb-2">Domain-Specific LLMs for Healthcare</h3>
                <p className="text-gray-700">Building on MM-NeuroOnco: medical models that read several kinds of input and explain their reasoning in terms clinicians can check.</p>
              </div>
              <div className="border-l-4 border-primary pl-4">
                <h3 className="font-medium text-lg mb-2">RAG Architecture for Specialized Domains</h3>
                <p className="text-gray-700">Exploring retrieval-augmented generation techniques optimized for domain-specific knowledge integration, focusing on medical and scientific applications.</p>
              </div>
            </div>

            <h2 className="text-2xl font-semibold mb-6">Publications</h2>
            <p className="text-gray-600 mb-6">
              Six accepted papers across EMNLP (&times;2), AACL-IJCNLP, ACL Findings, KDD, and a journal.
            </p>
            <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              <div className="p-5 rounded-lg border border-green-200 bg-green-50">
                <div className="text-xs font-semibold text-green-700 uppercase tracking-wide mb-3">Accepted / Published</div>
                <ul className="space-y-1.5 text-sm text-gray-700">
                  <li><strong>2&times;</strong> EMNLP (Main)</li>
                  <li><strong>1&times;</strong> AACL-IJCNLP (Main)</li>
                  <li><strong>1&times;</strong> ACL (Findings)</li>
                  <li><strong>1&times;</strong> KDD</li>
                  <li><strong>1&times;</strong> Journal (JTCMS)</li>
                </ul>
              </div>
              <div className="p-5 rounded-lg border border-amber-200 bg-amber-50">
                <div className="text-sm font-semibold text-amber-800 mb-3">Writing</div>
                <p className="text-sm text-gray-700"><a href="https://innovation64.github.io/temporal-intelligence/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Temporal Intelligence (时间智能)</a>: a long essay arguing that memory, reasoning and action are one problem, how a system organises and controls its own experience over time. In Chinese and English.</p>
              </div>
              <div className="p-5 rounded-lg border border-blue-200 bg-blue-50">
                <div className="text-sm font-semibold text-blue-800 mb-3">Community</div>
                <p className="text-sm text-gray-700"><a href="https://apocalypse-agi-dao.github.io" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Fireseed (火种计划)</a>: an open community documenting how to rebuild today&apos;s AI from hardware people already own.</p>
              </div>
            </div>
            <div className="space-y-6 mb-10">
              <div className="p-5 border rounded-lg border-l-4 border-l-sky-600">
                <div className="flex items-center gap-2 mb-2">
                  <span className="tag bg-sky-100 text-sky-800">EMNLP 2026</span>
                  <span className="text-xs text-gray-500">Main Conference</span>
                </div>
                <h3 className="font-medium text-lg">AURA: Intent-Directed Probing for Implicit-Need Surfacing in Situated LLM Agents</h3>
                <p className="text-gray-600 mb-2"><strong>Y. Li</strong>, J. Liu, J. Cai, and M. Xu. arXiv:2606.05557</p>
                <p className="text-gray-600 text-sm mb-2">Adds an inference layer between scene perception and tool execution: an IntentFrame assesses the unstated needs behind a situated query, and a gap score decides how much probing each query deserves &mdash; broader implicit-need coverage than ReAct-style probing, with 82% fewer probes on factual lookups.</p>
                <div className="flex gap-4">
                  <a href="https://arxiv.org/abs/2606.05557" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">arXiv</a>
                  <a href="https://github.com/innovation64/AURA" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Code</a>
                </div>
              </div>

              <div className="p-5 border rounded-lg border-l-4 border-l-emerald-600">
                <div className="flex items-center gap-2 mb-2">
                  <span className="tag bg-emerald-100 text-emerald-800">AACL-IJCNLP 2026</span>
                  <span className="text-xs text-gray-500">Main Conference</span>
                </div>
                <h3 className="font-medium text-lg">MM-NeuroOnco: A Multimodal Benchmark and Instruction Dataset for MRI-Based Brain Tumor Diagnosis</h3>
                <p className="text-gray-600 mb-2">F. Guo, J. Liu, <strong>Y. Li</strong>, Q. Shi, and M. Xu. arXiv:2602.22955</p>
                <div className="flex gap-4">
                  <a href="https://arxiv.org/abs/2602.22955" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">arXiv</a>
                  <a href="https://github.com/gfnnnb/MM-NeuroOnco" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Code</a>
                </div>
              </div>

              <div className="p-5 border rounded-lg border-l-4 border-l-purple-600">
                <div className="flex items-center gap-2 mb-2">
                  <span className="tag bg-purple-100 text-purple-800">ACL 2026 Findings</span>
                  <span className="text-xs text-gray-500">Accepted</span>
                </div>
                <h3 className="font-medium text-lg">BMAM: Brain-inspired Multi-Agent Memory Framework</h3>
                <p className="text-gray-600 mb-2"><strong>Y. Li</strong>, J. Liu, Y. Wang, Y. Wu, and M. Xu. Findings of ACL 2026. arXiv:2601.20465</p>
                <div className="flex gap-4">
                  <a href="https://arxiv.org/abs/2601.20465" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">arXiv</a>
                  <a href="https://github.com/innovation64/BMAM" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Code</a>
                </div>
              </div>

              <div className="p-5 border rounded-lg border-l-4 border-l-blue-600">
                <div className="flex items-center gap-2 mb-2">
                  <span className="tag bg-blue-100 text-blue-800">EMNLP 2025</span>
                  <span className="text-xs text-gray-500">Main Conference</span>
                </div>
                <h3 className="font-medium text-lg">CondAmbigQA: A Benchmark and Dataset for Conditional Ambiguous Question Answering</h3>
                <p className="text-gray-600 mb-2">Z. Li*, <strong>Y. Li*</strong>, H. Xie, and S. J. Qin. pp. 2269&ndash;2288. *Equal contribution</p>
                <div className="flex gap-4">
                  <a href="https://aclanthology.org/2025.emnlp-main.115/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Paper</a>
                  <a href="https://github.com/innovation64/CondAmbigQA" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Code</a>
                  <a href="https://huggingface.co/datasets/Apocalypse-AGI-DAO/CondAmbigQA-2K" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Dataset</a>
                </div>
              </div>

              <div className="p-5 border rounded-lg border-l-4 border-l-green-600">
                <div className="flex items-center gap-2 mb-2">
                  <span className="tag bg-green-100 text-green-800">KDD 2023</span>
                </div>
                <h3 className="font-medium text-lg">CodeGeeX: A Pre-Trained Model for Code Generation with Multilingual Benchmarking on HumanEval-X</h3>
                <p className="text-gray-600 mb-2">Q. Zheng, X. Xia, X. Zou, ..., <strong>Y. Li</strong>, ..., and J. Tang</p>
                <div className="flex gap-4">
                  <a href="https://doi.org/10.1145/3580305.3599790" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Paper</a>
                  <a href="https://github.com/zai-org/CodeGeeX" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Code</a>
                </div>
              </div>

              <div className="p-5 border rounded-lg border-l-4 border-l-amber-600">
                <div className="flex items-center gap-2 mb-2">
                  <span className="tag bg-amber-100 text-amber-800">Journal 2023</span>
                </div>
                <h3 className="font-medium text-lg">Machine Learning Models for Stroke Detection by Observing Eye-Movement Features Under Five-Color Visual Stimuli in Traditional Chinese Medicine</h3>
                <p className="text-gray-600 mb-2">Q. Lu, J. Deng, Y. Yu, <strong>Y. Li</strong>, et al. Journal of Traditional Chinese Medical Sciences, 10(3), pp. 321&ndash;330</p>
                <div className="flex gap-4">
                  <a href="https://doi.org/10.1016/j.jtcms.2023.06.003" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Paper</a>
                </div>
              </div>
            </div>

            {/* Reviewer Experience */}
            <h2 className="text-2xl font-semibold mb-6">Academic Service</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
              <div className="p-4 bg-gray-50 rounded-lg">
                <h3 className="font-medium mb-1">Journal Reviewer</h3>
                <p className="text-gray-600 text-sm">Natural Language Processing Journal (2024&ndash;2025)</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <h3 className="font-medium mb-1">Journal Reviewer</h3>
                <p className="text-gray-600 text-sm">IEEE Internet of Things Journal (2025)</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <h3 className="font-medium mb-1">Community Lead</h3>
                <p className="text-gray-600 text-sm">Hugging Face Chinese Community (2022&ndash;Present)</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <h3 className="font-medium mb-1">Community Volunteer</h3>
                <p className="text-gray-600 text-sm">AITIME (2021&ndash;Present)</p>
              </div>
            </div>

            <h2 className="text-2xl font-semibold mb-6">Contact for Internships &amp; Collaboration</h2>
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6 border border-blue-100">
              <p className="mb-4">
                If your team is hiring research interns &mdash; on-site or fully remote, anywhere from Hong Kong to the US &mdash; or if you simply work on LLM memory, multi-agent systems, self-improving agents, or domain-specific models, I&apos;d be glad to hear from you. A longer research statement is available on request.
              </p>
              <div className="space-y-2 mb-6">
                <p><strong>Email:</strong> innovation64feng@gmail.com</p>
                <p><strong>Current Institution:</strong> The Hong Kong Polytechnic University (PolyU), Hong Kong SAR &mdash; joint doctoral programme with GDIIST</p>
                <p><strong>Open To:</strong> Research internships worldwide, remote-friendly (US time-zone overlap available)</p>
              </div>
              <div className="flex flex-wrap gap-4">
                <a
                  href="https://innovation64.github.io/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  View Personal Website
                </a>
                <a
                  href="https://scholar.google.com/citations?user=J5CWbnMAAAAJ"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                >
                  Google Scholar
                </a>
                <a
                  href="mailto:innovation64feng@gmail.com"
                  className="btn bg-gray-200 text-gray-700 hover:bg-gray-300"
                >
                  Email Me
                </a>
                <Link href="/research" className="btn bg-gray-200 text-gray-700 hover:bg-gray-300">
                  View Research
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
