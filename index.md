---
layout: profile
---

{% assign cv = site.author.links | where: "label", "CV" | first %}

<header class="band hero">
  <div class="shell hero__grid">
    <h1>{{ site.name }}</h1>
    <img class="hero__portrait"
         src="{{ site.author.avatar | relative_url }}"
         srcset="{{ '/images/me-1x.webp' | relative_url }} 1x,
                 {{ '/images/me-2x.webp' | relative_url }} 2x,
                 {{ '/images/me-3x.webp' | relative_url }} 3x"
         width="125" height="155" alt="" decoding="async" fetchpriority="high">
    <div class="hero__actions">
      <div class="hero__buttons">
        <a class="btn" href="{{ cv.url | relative_url }}" type="application/pdf"><i class="far fa-file-alt" aria-hidden="true"></i>View CV<span class="visually-hidden"> (PDF)</span></a>
        <a class="btn" href="mailto:{{ site.author.email }}" title="{{ site.author.email }}"><i class="far fa-envelope" aria-hidden="true"></i>Email me</a>
      </div>
      <ul class="profile-links">
        {% include profile-links.html %}
      </ul>
    </div>
  </div>
</header>

<section class="section" id="background" aria-labelledby="about">
  <div class="shell section__grid about">
    <div class="section__rail">
      <h2 id="about">About me</h2>
    </div>
    <div class="section__body prose" markdown="1">
I’m a Research Scientist at [Soroco](https://soroco.com/), where my recent work focuses on leveraging human–computer interactions to improve how AI agents infer user intent. I’m particularly interested in how implicit preferences revealed through users’ behavior can inform reward modeling and post-training for computer-use agents. I conduct most of this research with teams at Soroco’s sibling companies, [TribeScope](https://tribescope.com/) and [Workfabric AI](https://workfabric.com/).

Previously, I held a joint postdoc at [Carnegie Mellon University][ml-cmu] and [Chicago Booth][booth] as a [2021 Computing Innovation Fellow][cifellow], working with [Pradeep Ravikumar][pradeep] and [Bryon Aragam][bryon].

I earned my PhD in Computer Science at Purdue University, advised by [Jean Honorio][jean], and my BSc in Mechatronics Engineering at the [Universidad Nacional de Ingeniería][uni] in Lima, Peru.
</div>
    <ol class="rail-path" aria-label="Experience and education, most recent first">
      <li aria-current="true"><span>2024–present</span>Soroco</li>
      <li><span>Postdoc · 2021–2024</span>CMU · Chicago Booth</li>
      <li><span>PhD · 2016–2021</span>Purdue</li>
      <li><span>BSc · 2009–2014</span>UNI, Lima</li>
    </ol>
  </div>
</section>

<section class="section" aria-labelledby="research">
  <div class="shell section__grid">
    <div class="section__rail">
      <h2 id="research">Research</h2>
      <ul class="rail-topics">
        <li>Agentic AI</li>
        <li>Multimodal models</li>
        <li>Representation learning</li>
        <li>Causality</li>
        <li>Optimization</li>
        <li>Machine learning theory</li>
      </ul>
    </div>
    <div class="section__body prose" markdown="1">
I study how computer-use agents can reliably complete multistep tasks when users specify a goal but leave important workflow constraints unstated. I use human interaction traces to post-train multimodal models and design agent harnesses that provide task-specific context and feedback at inference time. I’ve also explored contrastive learning to develop contextual representations of human–computer interactions at multiple scales, from individual actions to entire workflows. Applications include retrieval-augmented generation (RAG) and process discovery.

My interest in representation learning extends to causality, a longstanding focus of my research. I led the development of [DAGMA](/software/#dagma) ([NeurIPS ’22][dagma-paper]) and co-developed [TOPO](/software/#topo) ([ICML ’23][topo-paper]), two methods for causal discovery via continuous optimization. My research also spans causal representation learning ([NeurIPS ’24][representations-paper]) and the statistical foundations of structured prediction (e.g., [AISTATS ’20][minimax-paper]).
</div>
  </div>
</section>

<section class="section" aria-labelledby="news">
  <div class="shell section__grid">
    <div class="section__rail">
      <h2 id="news">News</h2>
    </div>
    <div class="section__body">
    <ul class="ledger recent-news">
      <li><time datetime="2026-12">Dec 2026</time><span>Our paper on preserving epistemic diversity in enterprise multi-agent systems was accepted to <a href="https://homogenization-in-ai.github.io/aaai27/">HPAI at the AAAI 2027 Bridge Program</a>.</span></li>
      <li><time datetime="2026-05">May 2026</time><span>Two of our <a href="/publications/#patent-applications">U.S. patent applications</a> on process discovery and user guidance were published.</span></li>
      <li><time datetime="2025-05">May 2025</time><span>We released the <a href="https://www.kaggle.com/datasets/94647fd0bb51dff501a463674a2314627cdaf8c76d41b093c333b608459e017e">ENTROPHY dataset on Kaggle</a>. It covers 283 workflow runs in finance, law and HR. The <a href="https://openreview.net/forum?id=L5fkzfdSsZ">accompanying paper</a> explores how well models recognize these workflows.</span></li>
      <li><time datetime="2025-05">May 2025</time><span>I served as Proceedings Chair for the <a href="https://neus-2025.github.io/index.html#organizers">International Conference on Neuro-symbolic Systems (NeuS)</a>.</span></li>
      <li><time datetime="2025-01">Jan 2025</time><span>One paper accepted to <strong>AISTATS</strong> — <a href="https://proceedings.mlr.press/v258/wang25f.html">Towards Fair Graph Learning without Demographic Information</a>.</span></li>
      <li><time datetime="2024-09">Sep 2024</time><span>Two papers accepted to <strong>NeurIPS</strong>, one on <a href="https://proceedings.neurips.cc/paper_files/paper/2024/hash/a6eeb95990fc2704bacbba9b5aca3cff-Abstract-Conference.html">differentiable structure learning</a> and the other on <a href="https://proceedings.neurips.cc/paper_files/paper/2024/hash/4ae163cb8788970e53b4fd9578141139-Abstract-Conference.html">mechanism shifts in causal representations</a>.</span></li>
      <li><time datetime="2024-06">Jun 2024</time><span>Our paper on <a href="https://doi.org/10.1016/j.neuroimage.2024.120684">mapping brain connectivity with dynamic Bayesian DAGs</a> has been accepted by <strong>NeuroImage</strong>.</span></li>
      <li><time datetime="2024-04">Apr 2024</time><span><strong>UAI</strong> accepted our paper on <a href="https://proceedings.mlr.press/v244/malik24a.html">identifying causal changes between linear structural equation models</a>.</span></li>
    </ul>
    <details class="disclosure">
      <summary class="btn btn--secondary btn--small">Older news <span class="chevron" aria-hidden="true"></span></summary>
      <div class="disclosure__body earlier-news" markdown="1">

- 09/23: Two papers accepted to NeurIPS.
- 09/23: Giving a talk on Oct. 17 about recent advances in continuous structure learning at the [INFORMS Annual Meeting](https://www.abstractsonline.com/pp8/#!/10856/session/517){:target="_blank"}.
- 09/23: Presenting [iSCAN][iscan]{:target="_blank"} at the [Bay Area Machine Learning Symposium (BayLearn)][baylearn]{:target="_blank"} on Oct. 19.
- 09/23: [Code][iscan-code]{:target="_blank"} for [iSCAN][iscan]{:target="_blank"} is now available on GitHub.
- 07/23: Talk about [iSCAN][iscan]{:target="_blank"} at the [Max Planck Institute for Intelligent Systems, Tübingen](https://ei.is.mpg.de/){: target="_blank"}.
- 07/23: **New preprint:** [iSCAN: New identifiability results][iscan]{:target="_blank"} of causal mechanism shifts among nonlinear SCMs without individual structure learning! _(Accepted to NeurIPS)_.
- 06/23: **New preprint:** First set of results on [global optimality for gradient-based DAG learning][bivariate-notears]{:target="_blank"}. _(Accepted to NeurIPS)_.
- 06/23: [Code][topo-code]{:target="_blank"} for [TOPO][topo]{:target="_blank"} is now available on GitHub.
- 05/23: **New preprint:** [TOPO: Optimization theory for continuous structure learning][topo]{:target="_blank"}. _(Accepted to ICML)_.
- 04/23: One paper accepted to ICML.
- 04/23: Awarded the [DAAD AInet fellowship][daad]. A fund for visiting German institutions.
- 12/22: [Code][dagma-code]{:target="_blank"} for [DAGMA][dagma]{:target="_blank"} is now available on GitHub: Continuous optimization for
structure learning with faster and more accurate log-det constraint.
- 09/22: Our paper ["DAGMA: Learning DAGs via M-matrices and a Log-Determinant Acyclicity Characterization"][dagma]{:target="_blank"} has been accepted to NeurIPS.
- 09/22: Presenting [DAGMA][dagma]{:target="_blank"} at the [Bay Area Machine Learning Symposium (BayLearn)][baylearn]{:target="_blank"} on Oct. 20!
- 05/22: One paper accepted to ISIT.
- 01/22: One paper accepted to AISTATS.
- 09/21: Started a joint postdoc at UChicago and CMU.
- 09/21: One paper accepted to NeurIPS.
- 06/21: Excited to have been awarded the [Computing Innovation Fellowship!][cifellow]{:target="_blank"}
- 04/21: One paper accepted to ISIT.
- 04/21: Talk at Pradeep Ravikumar's lab at CMU on April 15.
- 04/21: Talk at David Sontag's lab at [MIT CSAIL](https://calendar.csail.mit.edu/events/235397){: target="_blank"} on April 14.
- 04/21: Talk at Tomaso Poggio's lab at MIT CBMM on April 5.
- 03/21: Honored to have been awarded the **Bilsland Dissertation Fellowship** at Purdue!
- 01/21: Talk at [Peru's 3rd Symposium of Deep Learning](https://sites.google.com/view/spdl-2021/ponentes?authuser=0){: target="_blank"} on Jan 29.
- 09/20: Talk at [TECHSUYO'20](https://www.techsuyo.org/){: target="_blank"} on October 29.
- 09/20: One paper accepted to NeurIPS.
- 05/20: Summer internship at Facebook AI.
- 01/20: One paper accepted to AISTATS.
- 09/19: One paper accepted to NeurIPS.
- 05/19: Summer internship at Facebook Ads Ranking team.
- 09/18: Two papers accepted to NeurIPS.

</div>
    </details>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="Service">
  <div class="shell section__grid">
    <div class="section__rail">
      <h2 id="Service">Service</h2>
    </div>
    <div class="section__body service" markdown="1">
<ul class="service-roles" role="list">
  <li class="journal-role">
    <img src="{{ '/images/jmlr.jpg' | relative_url }}" alt="JMLR" width="150" height="72" loading="lazy">
    <div>
      <p markdown="span">**Production Editor**, [Journal of Machine Learning Research][jmlr]</p>
      <p markdown="span">For journal inquiries, email [bello@jmlr.org](mailto:bello@jmlr.org).</p>
    </div>
  </li>
  <li><time>2025</time><span markdown="span">**Proceedings Chair**, [NeuS][neus]</span></li>
  <li><time>2023</time><span markdown="span">**Session Chair**, Learning Theory Alliance Mentorship Workshop</span></li>
  <li><time>2023</time><span markdown="span">**Mentor**, Data Science Institute Summer Lab, University of Chicago</span></li>
  <li><time>2020</time><span markdown="span">**Website Chair**, [LatinX in AI Workshop][lxai_workshop] at ICML</span></li>
</ul>

### Program committees and reviewing

<div class="reviewing" markdown="1">
#### Conferences

- <span class="years">2019–2025</span> NeurIPS
- <span class="years">2021–2027</span> ICML
- <span class="years">2021–2027</span> ICLR
- <span class="years">2022</span> AAAI
- <span class="years">2020</span> IJCAI
- <span class="years">2021–2027</span> AISTATS
- <span class="years">2025–2027</span> UAI
- <span class="years">2023–2027</span> CLeaR
- <span class="years">2022</span> LATIN Symposium
{: role="list"}

#### Journals

- <span class="years">2022–2026</span> [Transactions on Machine Learning Research](https://jmlr.org/tmlr/)
- <span class="years">2021–2024</span> [Journal of Machine Learning Research][jmlr]
- <span class="years">2024</span> [The Annals of Applied Statistics](https://projecteuclid.org/journals/annals-of-applied-statistics)
- <span class="years">2024</span> [Journal of the Royal Statistical Society, Series B](https://academic.oup.com/jrsssb)
- <span class="years">2021–2023</span> [IEEE Transactions on Pattern Analysis and Machine Intelligence](https://ieeexplore.ieee.org/xpl/RecentIssue.jsp?punumber=34)
- <span class="years">2022–2023</span> [Journal of Computational and Graphical Statistics](https://www.tandfonline.com/toc/ucgs20/current)
{: role="list"}

</div>

</div>
  </div>
</section>

[neus]: https://neus-2025.github.io/index.html#organizers
[bryon]: https://www.bryonaragam.com/
[pradeep]: https://www.cs.cmu.edu/~pradeepr/
[jean]: https://www.cs.purdue.edu/homes/jhonorio
[cifellow]: https://cifellows2021.org/2021-class/
[ml-cmu]: https://www.ml.cmu.edu/
[booth]: https://www.chicagobooth.edu/
[uni]: https://portal.uni.edu.pe/

[dagma-paper]: https://proceedings.neurips.cc/paper_files/paper/2022/hash/36e2967f87c3362e37cf988781a887ad-Abstract-Conference.html "DAGMA: Learning DAGs via M-matrices and a Log-Determinant Acyclicity Characterization"
[topo-paper]: https://proceedings.mlr.press/v202/deng23a.html "Optimizing NOTEARS objectives via topological swaps"
[representations-paper]: https://proceedings.neurips.cc/paper_files/paper/2024/hash/4ae163cb8788970e53b4fd9578141139-Abstract-Conference.html "Identifying General Mechanism Shifts in Linear Causal Representations"
[minimax-paper]: https://proceedings.mlr.press/v108/bello20a.html "Minimax Bounds for Structured Prediction Based on Factor Graphs"

[dagma-code]: https://github.com/kevinsbello/dagma
[topo-code]: https://github.com/Duntrain/TOPO
[iscan-code]: https://github.com/kevinsbello/iscan
[daad]: https://www.daad.de/en/the-daad/postdocnet/fellows/fellows/#Bello

[lxai_workshop]: https://icml.cc/virtual/2020/affinity-workshop/7087
[jmlr]: https://jmlr.org/

[baylearn]: https://baylearn.org/
[dagma]: https://arxiv.org/abs/2209.08037
[topo]: https://arxiv.org/abs/2305.17277
[bivariate-notears]: https://arxiv.org/abs/2306.17378
[iscan]: https://arxiv.org/abs/2306.17361
