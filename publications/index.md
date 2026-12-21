---
layout: page
title: Publications
lede: Patent applications, papers and datasets, newest first. See also [Google Scholar](https://scholar.google.com/citations?user=pCS09UsAAAAJ).
mathjax: true
---

{::options auto_ids="false" /}

{% capture process_discovery_inventors %}
<p class="pub__authors">
  <span class="pub__author"><abbr title="George Peter Nychis">G. P. Nychis</abbr>,</span>
  <span class="pub__author"><abbr title="Rohan Narayana Murty">R. N. Murty</abbr>,</span>
  <span class="pub__author"><strong><abbr title="Kevin Segundo Bello Medina">K. S. Bello Medina</abbr></strong></span>
</p>
{% endcapture %}

<div id="papers">
  <p class="pub-status" id="publications-status" role="status"></p>
  <p class="pub-fallback">For papers and datasets, <a href="/bello.bib">download the bibliography (BibTeX)</a> or see <a href="https://scholar.google.com/citations?user=pCS09UsAAAAJ">Google Scholar</a>.</p>
</div>

<div id="publications-container">
  <section class="pub-year" id="patent-applications" aria-labelledby="year-2026">
    <h2 class="pub-year__label" id="year-2026">2026</h2>
    <ul class="pub-list">
      <li class="pub">
        <h3 class="pub__title">Techniques for Discovering Processes Using Natural Language Input</h3>
        {{ process_discovery_inventors }}
        <div class="pub__actions">
          <span class="pub__venue">US 2026/0127207 A1</span>
          <div class="pub__resources">
            <a class="pub__link" href="https://patents.google.com/patent/US20260127207A1/en" target="_blank" rel="noopener" aria-label="View patent application US 2026/0127207 A1">View patent application</a>
          </div>
        </div>
        <div class="pub__abstract" id="abstract-US20260127207A1" hidden>
          <p>Techniques for using natural language to identify instances of a process in multiple streams of event data, each particular stream of event data, from among the multiple streams, corresponding to a series of interactions between one or more application programs executing on particular computing device and a particular user performing the process using the one or more application programs, the method comprising: receiving natural language input describing the process; generating a process representation at least in part by using a language model to process the natural language input; identifying, using the process representation and from among the multiple streams of event data, multiple candidate instances of the process; selecting, based on user input, at least one of the multiple candidate instances; and (E) storing the selected at least one candidate instance as at least one confirmed instance of the process.</p>
        </div>
      </li>
      <li class="pub">
        <h3 class="pub__title">User Guidance Through Process Discovery</h3>
        {{ process_discovery_inventors }}
        <div class="pub__actions">
          <span class="pub__venue">US 2026/0127525 A1</span>
          <div class="pub__resources">
            <a class="pub__link" href="https://patents.google.com/patent/US20260127525A1/en" target="_blank" rel="noopener" aria-label="View patent application US 2026/0127525 A1">View patent application</a>
          </div>
        </div>
        <div class="pub__abstract" id="abstract-US20260127525A1" hidden>
          <p>Techniques for guiding a user in performing a process based on historical digital interaction data of one or more users performing the process, the historical digital interaction data comprising multiple streams of event data, the method comprising: obtaining a stream of event data corresponding to a series of interactions between at least one application program executing on the user's computing device and the user performing the process using the at least one application program; identifying, within the historical digital interaction data and using the stream of event data, at least one instance of the process previously performed by at least one user; generating guidance for the user performing the process using the at least one instance of the process, the guidance indicating one or more suggested acts for the user in furtherance of performing the process; and providing the generated guidance to the user.</p>
        </div>
      </li>
    </ul>
  </section>
</div>

<script src="/assets/js/publications.js?v={{ site.time | date: '%s' }}"></script>
