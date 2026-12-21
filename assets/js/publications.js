document.addEventListener('DOMContentLoaded', function() {
    const publicationContainer = document.getElementById('publications-container');
    const status = document.getElementById('publications-status');
    const scholarUrl = 'https://scholar.google.com/citations?user=pCS09UsAAAAJ';
    const linkFields = ['Proceedings', 'Article', 'Thesis', 'Manuscript', 'Preprint', 'Dataset', 'Code'];
    const linkLabels = { Manuscript: 'Preprint', Dataset: 'Datasets' };

    // The patent applications stay usable even if the bibliography cannot load.
    publicationContainer.querySelectorAll('.pub').forEach(item => addAbstractControls(item));
    document.querySelector('.pub-fallback').remove();
    loadPublications();

    function loadPublications() {
        status.textContent = 'Loading papers and datasets…';
        publicationContainer.setAttribute('aria-busy', 'true');

        fetch('/bello.bib?v=' + new Date().getTime())
            .then(response => {
                if (!response.ok) throw new Error('Bibliography request failed');
                return response.text();
            })
            .then(data => {
                const publications = parseBibtex(data);
                if (!publications.length) throw new Error('No entries found in the bibliography');
                renderPublications(publications);
                status.textContent = '';
                // Loading a newer year can move the target of a link from News.
                if (location.hash) {
                    const target = document.getElementById(location.hash.slice(1));
                    if (publicationContainer.contains(target)) target.scrollIntoView({ behavior: 'instant' });
                }
            })
            .catch(error => {
                console.error('Error loading publications:', error);
                renderError();
            })
            .finally(() => publicationContainer.removeAttribute('aria-busy'));
    }

    function renderError() {
        status.textContent = 'Unable to load the paper list.';
        const box = el('div', 'pub-error');
        box.appendChild(el('p', '', 'Check your connection and try again, or use the bibliography file.'));

        const actions = el('div', 'pub-error__actions');
        const retry = el('button', 'btn btn--secondary btn--small', 'Try again');
        retry.type = 'button';
        retry.addEventListener('click', () => {
            box.remove();
            loadPublications();
        });
        actions.appendChild(retry);

        const bib = el('a', 'chip', 'Download BibTeX');
        bib.href = '/bello.bib';
        actions.appendChild(bib);
        actions.appendChild(externalLink('Google Scholar', scholarUrl, 'chip'));
        box.appendChild(actions);

        status.after(box);
    }

    function parseBibtex(bibtex) {
        const entries = [];
        const entryRegex = /^@(\w+)\s*{\s*([^,]*),([\s\S]*?)^}/gm;
        // bello.bib uses one braced field per line. Preserve braces inside TeX formulas.
        const fieldRegex = /^\s*(\w+)\s*=\s*{(.*)},?\s*$/gm;

        let match;
        while ((match = entryRegex.exec(bibtex)) !== null) {
            const type = match[1];
            const key = match[2];
            const content = match[3];

            const entry = { type, key };
            let fieldMatch;

            while ((fieldMatch = fieldRegex.exec(content)) !== null) {
                entry[fieldMatch[1]] = fieldMatch[2];
            }

            entries.push(entry);
        }

        return entries;
    }

    function renderPublications(publications) {
        // Reuse the static year groups, including their links and open abstracts.
        const sections = new Map();
        publicationContainer.querySelectorAll('.pub-year').forEach(section => {
            sections.set(section.querySelector('.pub-year__label').textContent.trim(), section);
        });

        for (const pub of publications) {
            if (!sections.has(pub.year)) {
                const section = el('section', 'pub-year');
                const heading = el('h2', 'pub-year__label', pub.year);
                heading.id = 'year-' + pub.year;
                section.setAttribute('aria-labelledby', heading.id);
                section.append(heading, el('ul', 'pub-list'));
                sections.set(pub.year, section);
            }
            sections.get(pub.year).querySelector('.pub-list').appendChild(createPublicationElement(pub));
        }

        const years = [...sections.keys()].sort((a, b) => b - a);
        publicationContainer.replaceChildren(...years.map(year => sections.get(year)));
    }

    function createPublicationElement(pub) {
        const item = el('li', 'pub');

        item.appendChild(el('h3', 'pub__title', pub.title));

        // Keep the full names in the bibliography and on hover.
        const authors = el('p', 'pub__authors');
        pub.author.split(' and ').forEach((name, index, names) => {
            // Keep punctuation with the name when a long author list wraps.
            const byline = el('span', 'pub__author');
            byline.appendChild(authorName(name));
            if (index < names.length - 1) byline.append(',');
            if (index) authors.append(' ');
            authors.appendChild(byline);
        });
        item.appendChild(authors);

        const actions = el('div', 'pub__actions');
        const where = pub.booktitle || pub.journal || pub.howpublished ||
            (pub.school && 'Ph.D. thesis, ' + pub.school);
        if (pub.shortvenue || where) {
            const short = pub.shortvenue?.replace(/-(\d{2})$/, ' ’$1');
            const venue = el(short ? 'abbr' : 'span', 'pub__venue', short || where);
            if (short && where) venue.title = where;
            actions.appendChild(venue);
        }
        // Keep the bridge program visible even when the abstract is collapsed.
        if (pub.url_Program) {
            const program = pub.shortvenue === 'HPAI' ? 'AAAI ' + pub.year + ' Bridge Program' : 'Program';
            actions.appendChild(externalLink(program, pub.url_Program, 'pub__link'));
        }
        if (pub.note) actions.appendChild(el('span', 'pub__note', pub.note));
        const resources = el('div', 'pub__resources');
        for (const field of linkFields) {
            const url = pub['url_' + field];
            if (!url) continue;
            resources.appendChild(externalLink(linkLabels[field] || field, url, 'pub__link'));
        }

        const text = pub.abstract || pub.summary;
        if (resources.childElementCount || text) actions.appendChild(resources);
        if (actions.childElementCount) item.appendChild(actions);

        if (text) {
            const abstractContent = el('div', 'pub__abstract');
            abstractContent.id = 'abstract-' + pub.key;
            if (pub.shortvenue && pub.booktitle) {
                abstractContent.appendChild(el('p', 'pub__where', pub.booktitle));
            }
            abstractContent.appendChild(el('p', '', text));
            item.appendChild(abstractContent);
            addAbstractControls(item, pub.abstract ? 'Abstract' : 'Summary');
        }

        return item;
    }

    // The title and the labeled action control the same inline panel.
    function addAbstractControls(item, label = 'Abstract') {
        const panel = item.querySelector('.pub__abstract');
        if (!panel) return;
        panel.hidden = true;
        const title = item.querySelector('.pub__title');
        const titleToggle = el('button', 'pub__title-toggle', title.textContent);
        title.replaceChildren(titleToggle);
        const abstractToggle = el('button', 'pub__link abstract-toggle', label);
        const chevron = el('span', 'chevron');
        chevron.setAttribute('aria-hidden', 'true');
        abstractToggle.appendChild(chevron);
        item.querySelector('.pub__resources').appendChild(abstractToggle);

        const toggles = [titleToggle, abstractToggle];
        for (const button of toggles) {
            button.type = 'button';
            button.setAttribute('aria-controls', panel.id);
            button.setAttribute('aria-expanded', 'false');
            button.addEventListener('click', toggleAbstract);
        }

        function toggleAbstract() {
            panel.hidden = !panel.hidden;
            for (const button of toggles) button.setAttribute('aria-expanded', String(!panel.hidden));
            // MathJax's initial pass may finish before the bibliography is loaded.
            const body = panel.lastElementChild;
            if (!panel.hidden && window.MathJax?.typesetPromise && body.textContent.includes('$')) {
                body.textContent = body.textContent.replace(/\$([^$]+)\$/g, '\\($1\\)');
                window.MathJax.typesetPromise([body]);
            }
        }
    }

    // BibTeX "Family, Given Middle" order keeps compound surnames intact.
    function authorName(name) {
        const [family, given] = name.split(',').map(part => part.trim());
        if (!given) return el('span', '', family);
        const initials = given.split(/\s+/).map(word =>
            word.split('-').map(part => part[0] + '.').join('-')
        ).join(' ');
        const author = el('abbr', '', initials + ' ' + family);
        author.title = given + ' ' + family;
        if (family === 'Bello' && /^Kevin\b/.test(given)) {
            const emphasis = el('strong');
            emphasis.appendChild(author);
            return emphasis;
        }
        return author;
    }

    function externalLink(text, url, className) {
        const link = el('a', className, text);
        link.href = url;
        link.target = '_blank';
        link.rel = 'noopener';
        return link;
    }

    function el(tag, className, text) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text !== undefined) node.textContent = text;
        return node;
    }
});
