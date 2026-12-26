/**
 * Buscador del blog. Es una copia del archivo del tema (themes/hugo-theme-stack/assets/ts/search.tsx)
 * con estos cambios:
 *  - no distingue acentos ("cuantica" encuentra "cuántica"), pero sí la ñ;
 *  - con varias palabras busca las entradas que las tienen todas, sin contar "de", "la", "en"...;
 *  - las palabras cortas tienen que estar enteras ("IA" no encuentra "ciencia");
 *  - acepta singular y plural;
 *  - muestra primero las entradas que tienen lo buscado en el título;
 *  - después de publicar usa enseguida el índice nuevo, sin esperar a que venza la copia del navegador.
 */
interface pageData {
    title: string,
    date: string,
    permalink: string,
    content: string,
    image?: string,
    preview: string,
    foldedTitle: string,
    foldedContent: string,
    termCount: number,
    score: number
}

interface match {
    start: number,
    end: number
}

/**
 * Escape HTML tags as HTML entities
 * Edited from:
 * @link https://stackoverflow.com/a/5499821
 */
const tagsToReplace = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    '…': '&hellip;'
};

function replaceTag(tag: string) {
    return (tagsToReplace as Record<string, string>)[tag] || tag;
}

function replaceHTMLEnt(str: string) {
    return str.replace(/[&<>"]/g, replaceTag);
}

const stopWords = new Set(('a al ante asi como con cual cuando de del desde donde e el ella ellos en entre es esta ' +
    'este esto fue ha hay la las le lo los mas me mi muy ni no nos o para pero por porque que se ser si sin sobre son ' +
    'su sus te tu u un una unas uno unos y ya the of and in to').split(' '));

const wordChar = /[\p{L}\p{N}]/u;

/**
 * Minúsculas y sin acentos (la ñ se conserva). Devuelve siempre la misma cantidad
 * de caracteres, para que las posiciones sirvan también en el texto original.
 */
function fold(str: string): string {
    return str.replace(/[^\x00-\x7f]|[A-Z]/g, c => {
        const lower = c.toLowerCase();
        const base = lower === 'ñ' ? lower : lower.normalize('NFD');
        return base.length >= c.length ? base.substring(0, c.length) : c;
    });
}

/// Une los acentos sueltos con su letra y quita guiones de corte y espacios invisibles
function cleanText(str: string): string {
    return str.normalize('NFC').replace(/[\u00ad\u200b]/g, '');
}

function singular(word: string): string {
    if (word.length >= 5 && /[nrldj]es$/.test(word)) return word.slice(0, -2);
    if (word.length >= 5 && /[aeiou]s$/.test(word)) return word.slice(0, -1);
    return word;
}

/// Separa lo que se escribió en palabras, sin las que no aportan nada
function getTerms(query: string): string[] {
    const words = fold(cleanText(query)).split(/[^\p{L}\p{N}]+/u).filter(w => w !== '');
    const useful = words.filter(w => !stopWords.has(w));
    return Array.from(new Set((useful.length > 0 ? useful : words).map(singular)));
}

/**
 * Busca una palabra en un texto ya pasado por fold():
 * hasta 2 letras, palabra entera; de 3 a 5, comienzo de palabra; 6 o más, en cualquier parte.
 */
function findTerm(text: string, term: string): match[] {
    const found: match[] = [];

    for (let start = text.indexOf(term); start !== -1; start = text.indexOf(term, start + term.length)) {
        const end = start + term.length;
        if (term.length < 6 && start > 0 && wordChar.test(text[start - 1])) continue;
        if (term.length < 3 && end < text.length && wordChar.test(text[end])) continue;
        found.push({ start, end });
    }

    return found;
}

class Search {
    private data?: Promise<pageData[]>;
    private searchId = 0;
    private form: HTMLFormElement;
    private input: HTMLInputElement;
    private list: HTMLDivElement;
    private resultTitle: HTMLHeadElement;
    private resultTitleTemplate: string;
    private container: HTMLDivElement;

    constructor({ form, input, list, resultTitle, resultTitleTemplate }: {
        form: HTMLFormElement,
        input: HTMLInputElement,
        list: HTMLDivElement,
        resultTitle: HTMLHeadingElement,
        resultTitleTemplate: string
    }) {
        this.form = form;
        this.input = input;
        this.list = list;
        this.resultTitle = resultTitle;
        this.resultTitleTemplate = resultTitleTemplate;
        this.container = list.parentElement as HTMLDivElement;

        /// Check if there's already value in the search input
        if (this.input.value.trim() !== '') {
            this.doSearch(this.input.value);
        }
        else {
            this.handleQueryString();
        }

        this.bindQueryStringChange();
        this.bindSearchForm();
    }

    /**
     * Processes search matches
     * @param str original text
     * @param matches array of matches
     * @param ellipsis whether to add ellipsis to the end of each match
     * @param charLimit max length of preview string
     * @param offset how many characters before and after the match to include in preview
     * @returns preview string
     */
    private static processMatches(str: string, matches: match[], ellipsis: boolean = true, charLimit = 140, offset = 20): string {
        matches.sort((a, b) => {
            return a.start - b.start;
        });

        let i = 0,
            lastIndex = 0,
            charCount = 0;

        const resultArray: string[] = [];

        while (i < matches.length) {
            const item = matches[i];

            /// item.start >= lastIndex (equal only for the first iteration)
            /// because of the while loop that comes after, iterating over variable j

            if (ellipsis && item.start - offset > lastIndex) {
                resultArray.push(`${replaceHTMLEnt(str.substring(lastIndex, lastIndex + offset))} [...] `);
                resultArray.push(`${replaceHTMLEnt(str.substring(item.start - offset, item.start))}`);
                charCount += offset * 2;
            }
            else {
                /// If the match is too close to the end of last match, don't add ellipsis
                resultArray.push(replaceHTMLEnt(str.substring(lastIndex, item.start)));
                charCount += item.start - lastIndex;
            }

            let j = i + 1,
                end = item.end;

            /// Include as many matches as possible
            /// [item.start, end] is the range of the match
            while (j < matches.length && matches[j].start <= end) {
                end = Math.max(matches[j].end, end);
                ++j;
            }

            resultArray.push(`<mark>${replaceHTMLEnt(str.substring(item.start, end))}</mark>`);
            charCount += end - item.start;

            i = j;
            lastIndex = end;

            if (ellipsis && charCount > charLimit) break;
        }

        /// Add the rest of the string
        if (lastIndex < str.length) {
            let end = str.length;
            if (ellipsis) end = Math.min(end, lastIndex + offset);

            resultArray.push(`${replaceHTMLEnt(str.substring(lastIndex, end))}`);

            if (ellipsis && end != str.length) {
                resultArray.push(` [...]`);
            }
        }

        return resultArray.join('');
    }

    private async searchKeywords(query: string): Promise<pageData[]> {
        const terms = getTerms(query);
        if (terms.length === 0) return [];

        const phrase = fold(cleanText(query)).trim();
        const results: pageData[] = [];

        for (const item of await this.getData()) {
            const titleMatches: match[] = [],
                contentMatches: match[] = [];
            let termCount = 0,
                score = 0;

            for (const term of terms) {
                const inTitle = findTerm(item.foldedTitle, term),
                    inContent = findTerm(item.foldedContent, term);
                if (inTitle.length + inContent.length === 0) continue;

                termCount++;
                /// El título pesa mucho más que el texto, y las repeticiones cada vez suman menos
                score += (inTitle.length > 0 ? 20 : 0) + Math.log2(1 + inContent.length);
                titleMatches.push(...inTitle);
                contentMatches.push(...inContent);
            }

            if (termCount === 0) continue;

            if (terms.length > 1) {
                if (item.foldedTitle.includes(phrase)) score += 20;
                if (item.foldedContent.includes(phrase)) score += 10;
            }

            results.push({
                ...item,
                termCount,
                score,
                title: Search.processMatches(item.title, titleMatches, false),
                preview: contentMatches.length > 0
                    ? Search.processMatches(item.content, contentMatches)
                    : replaceHTMLEnt(item.content.substring(0, 140))
            });
        }

        /// Solo las que tienen todas las palabras; si no hay ninguna, las que tienen más palabras
        const best = Math.max(0, ...results.map(r => r.termCount));
        return results.filter(r => r.termCount === best).sort((a, b) => b.score - a.score);
    }

    private async doSearch(query: string) {
        const id = ++this.searchId;
        const startTime = performance.now();

        const results = await this.searchKeywords(query);

        /// Mientras se cargaba el índice se escribió otra cosa: esta búsqueda ya no sirve
        if (id !== this.searchId) return;

        this.clear();

        for (const item of results) {
            this.list.append(Search.render(item));
        }

        const endTime = performance.now();

        this.resultTitle.innerText = this.generateResultTitle(results.length, ((endTime - startTime) / 1000).toPrecision(1));

        this.container?.classList.remove('hidden');
    }

    private generateResultTitle(resultLen: number, time: string) {
        return this.resultTitleTemplate.replace("#PAGES_COUNT", resultLen.toString()).replace("#TIME_SECONDS", time);
    }

    public getData(): Promise<pageData[]> {
        if (!this.data) {
            /// Not fetched yet
            this.data = this.loadData();
            /// Si falló la descarga, se vuelve a intentar en la próxima búsqueda
            this.data.catch(() => { this.data = undefined; });
        }

        return this.data;
    }

    private async loadData(): Promise<pageData[]> {
        const jsonURL = this.form.dataset.json as string;
        /// "no-cache": pregunta siempre si hay un índice nuevo, y si no cambió usa el que ya está guardado
        const data: pageData[] = await fetch(jsonURL, { cache: 'no-cache' }).then(res => res.json());
        const parser = new DOMParser();

        for (const item of data) {
            item.title = cleanText(item.title);
            item.content = cleanText(parser.parseFromString(item.content, 'text/html').body.innerText);
            item.foldedTitle = fold(item.title);
            item.foldedContent = fold(item.content);
        }

        return data;
    }

    private bindSearchForm() {
        let lastSearch = '';

        const eventHandler = (e: Event) => {
            e.preventDefault();
            const keywords = this.input.value.trim();

            Search.updateQueryString(keywords, true);

            if (keywords === '') {
                lastSearch = '';
                this.searchId++;
                return this.clear();
            }

            if (lastSearch === keywords) return;
            lastSearch = keywords;

            this.doSearch(keywords);
        }

        this.input.addEventListener('input', eventHandler);
        this.input.addEventListener('compositionend', eventHandler);
    }

    private clear() {
        this.list.innerHTML = '';
        this.resultTitle.innerText = '';
        this.container.classList.add('hidden');
    }

    private bindQueryStringChange() {
        window.addEventListener('popstate', (e) => {
            this.handleQueryString()
        })
    }

    private handleQueryString() {
        const pageURL = new URL(window.location.toString());
        const keywords = pageURL.searchParams.get('keyword') || '';
        this.input.value = keywords;

        if (keywords) {
            this.doSearch(keywords);
        }
        else {
            this.clear()
        }
    }

    private static updateQueryString(keywords: string, replaceState = false) {
        const pageURL = new URL(window.location.toString());

        if (keywords === '') {
            pageURL.searchParams.delete('keyword')
        }
        else {
            pageURL.searchParams.set('keyword', keywords);
        }

        if (replaceState) {
            window.history.replaceState('', '', pageURL.toString());
        }
        else {
            window.history.pushState('', '', pageURL.toString());
        }
    }

    public static render(item: pageData) {
        return (
            <article>
                <a href={item.permalink}>
                    <div class="article-details">
                        <h2 class="article-title" dangerouslySetInnerHTML={{ __html: item.title }}></h2>
                        <section class="article-preview" dangerouslySetInnerHTML={{ __html: item.preview }}></section>
                    </div>
                    {item.image &&
                        <div class="article-image">
                            <img src={item.image} loading="lazy" />
                        </div>
                    }
                </a>
            </article>
        );
    }
}

declare global {
    interface Window {
        searchResultTitleTemplate: string;
    }
}

window.addEventListener('load', () => {
    setTimeout(function () {
        const searchForm = document.querySelector('.search-form') as HTMLFormElement,
            searchInput = searchForm?.querySelector('input') as HTMLInputElement,
            searchResultList = document.querySelector('.search-result--list') as HTMLDivElement,
            searchResultTitle = document.querySelector('.search-result--title') as HTMLHeadingElement;

        if (!searchForm || !searchInput || !searchResultList || !searchResultTitle) return;

        new Search({
            form: searchForm,
            input: searchInput,
            list: searchResultList,
            resultTitle: searchResultTitle,
            resultTitleTemplate: window.searchResultTitleTemplate
        });
    }, 0);
})

export default Search;