/* Professor Usama: the book's statistics chatbot, and an email form for what it can't answer.
   Every answer is written in advance in the professor-usama-*.js files or comes from the
   glossary and the book's search index. Questions are not sent anywhere. */
(function () {
  "use strict";
  // Left out of the published book, or put back, by tools/professor_usama.py (hide / show).
  const ROOT = new URL("../", document.currentScript.src);
  const PROFESSOR = "muhammadusama.islam@metrostate.edu";   // where the "Email the professor" form is addressed
  const { readValues, findTerms } = window.PUAnswers;
  const G = window.PUGuide, Ideas = window.PUIdeas, Faq = window.PUFaq;

  const NO_ANSWER = "I don't have a ready-made answer for that one";

  /* ---------- stored state ---------- */
  const read = (s, k) => { try { return JSON.parse(s.getItem(k)); } catch { return null; } };
  const write = (s, k, v) => { try { v === null ? s.removeItem(k) : s.setItem(k, JSON.stringify(v)); } catch { /* storage is off */ } };
  let log = read(sessionStorage, "pu-log") || [];

  /* ---------- finding useful passages ---------- */
  const cache = {};
  const getJSON = url => cache[url] ??= fetch(url).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .catch(e => { delete cache[url]; throw e; });
  const glossary = () => getJSON(new URL("assets/glossary.json", ROOT).href).catch(() => []);
  const STOP = new Set("a an and are as at be but by can could did do does for from had has have how i if in is it its me mean means my of on or our should so tell than that the their them then there this to use value was we what whats when where which who why will with would you your please explain".split(" "));
  const words = s => (s.toLowerCase().replace(/[’‘]/g, "'").replace(/²/g, "2").match(/[\p{L}\p{N}']+/gu) || []).map(w => w.replace(/'s$/, "").replace(/(?<=\p{L}{3})s$/u, ""));

  function chunks(docs) {
    if (docs.chunks) return docs.chunks;
    const out = [], df = new Map();
    for (const d of docs) {
      if (/^(professor-usama|module-|glossary|appendix-|coverage|further-reading)/.test(d.href)) continue;
      const text = d.text.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&").replace(/[ \t]+/g, " ").replace(/\n\s*\n+/g, "\n");
      for (let i = 0; i < text.length; i += 900) {
        const part = text.slice(i, i + 1100), tf = new Map();
        for (const w of [...words(part), ...words(d.section || ""), ...words(d.title || "")]) tf.set(w, (tf.get(w) || 0) + 1);
        for (const w of tf.keys()) df.set(w, (df.get(w) || 0) + 1);
        out.push({ d, part, tf });
      }
    }
    return docs.chunks = Object.assign(out, { df });
  }

  async function search(url, query, count) {
    let all;
    try { all = chunks(await getJSON(url)); } catch { return []; }
    const q = [...new Set(words(query).filter(w => !STOP.has(w)))];
    return all.map(c => {
      let s = 0;
      for (const w of q) {
        const n = c.tf.get(w);
        if (n) s += Math.log(1 + all.length / all.df.get(w)) * (n * 2.2) / (n + 1.2);
      }
      return { ...c, s };
    }).filter(c => c.s > 0).sort((a, b) => b.s - a.s).slice(0, count);
  }

  // {{section:10.1}}, {{video:10.1}} and {{page:choosing-analysis}} become links
  const sections = () => getJSON(new URL("assets/professor-usama-sections.json", ROOT).href).catch(() => ({}));
  async function resolve(text) {
    const map = await sections(), url = h => new URL(h, ROOT).href;
    return text.replace(/\{\{to:([^|}]+)\|([^}]+)\}\}/g, (_, h, words) => `[${words}](${url(h)})`).replace(/\{\{(\w+):([\w.-]+)\}\}/g, (_, kind, id) => {
      if (kind === "page") return `[full table](${url(id + ".html")})`;
      const s = map[id];
      if (!s) return `Section ${id}`;
      if (kind === "learn") return `Read more in [Section ${id}, ${s.t}](${url(s.h)})${s.v ? `, or watch the [guided video](${url(s.v)})` : ""}.`;
      if (kind === "video" && s.v) return `[guided video](${url(s.v)}) (${s.s < 60 ? "" : Math.floor(s.s / 60) + " min "}${s.s % 60} s)`;
      return `[Section ${id}, ${s.t}](${url(s.h)})`;
    });
  }
  const whichTest = q => /\b(?:which|what|right|correct|best|appropriate) (?:\w+ ){0,2}(?:tests?|analysis)\b/i.test(q);
  // the built-in guide's answer: numbers first, then what to do about them
  async function guide(q, past = "") {
    const [terms, map] = [findTerms(q, await glossary()), await sections()];
    const idea = () => Ideas.answer(q, terms, past, sec => map[sec]?.x || []);
    const faq = Faq.answer(q);
    if (faq) return faq;
    const plan = G.sampleSize(q);
    if (plan) return plan;
    const found = readValues(q), read = found.map(v => v.text), ci = G.interval(q);
    if (ci) read.push(ci);
    const about = [...new Set([...found.map(v => Ideas.ask(v.id)), ci ? Ideas.ask("ci") : ""])].slice(0, 2).join("");
    if (read.length) {
      const next = /\b(?:now|next|do|should|fix|improve|why|raise)\b/i.test(q.replace(/\b(?:what|how) (?:does|do)\b/gi, "")) && G.advice(q);
      return [...read, ...(next ? [next.split(G.SPLIT)[0]] : [])].join("\n\n") + about;
    }
    // "what is it / why does it matter / give me examples" comes first; choices and next steps have their own answers
    const choice = /\b(?:should|now|next|fix|handle|deal|low|high|significant|instead|choose|which|remove|delete|can(?:'t)? (?:i|we)|versus|vs|or|accept|prove|password|answers?|chapter \d+)\b/i.test(q.replace(/[’‘]/g, "'").replace(/\bhow (?:do|can|should) (?:i|you|we) (?:interpret|read)\b/i, ""));
    const order = whichTest(q) ? [G.chooseTest, G.advice, idea, G.howTo] : choice ? [G.advice, G.howTo, G.chooseTest, idea] : /^how\b/i.test(q.trim()) ? [G.howTo, idea, G.advice, G.chooseTest] : [idea, G.howTo, G.advice, G.chooseTest];
    for (const f of order) { const a = f(q, past); if (a) return typeof a === "string" ? a : a.text; }
    return null;
  }

  /* ---------- built-in answers ---------- */
  async function quickAnswer(q, past = "") {
    const low = q.trim().toLowerCase();
    if (/^(hi|hello|hey|salam|assalam\w*|good (morning|afternoon|evening))\b[\s\w,]{0,20}[!.]*$/.test(low)) return "Hey, good to see you! What are we untangling today? Ask me about a term, or give me a number from your output, like **VIF = 7** or **p = .03**.";
    if (/^(thanks|thank you|thx|great|perfect|ok(ay)?|got it)\b.{0,25}$/.test(low)) return "Anytime! Come back whenever a number looks at you funny.";
    const known = await guide(q, past);
    if (known) return resolve(known);
    if (/\b(which|what|right|correct) (statistical )?(test|analysis)\b.*\b(use|run|choose|pick|need|do)\b|\bchoose (a|the) (test|analysis)\b/.test(low)) return `Good question to ask *before* clicking anything! Tell yourself two things: what kind of outcome you have, and what you're comparing.

- **Two groups, numeric outcome:** Welch's t-test
- **Same people twice, numeric outcome:** paired t-test
- **Three or more groups, numeric outcome:** ANOVA
- **Two numeric variables:** correlation, or regression to predict
- **Two categorical variables:** chi-square test
- **Yes/no outcome with predictors:** logistic regression
- **A count as the outcome:** Poisson or negative binomial regression

The [full table](${new URL("choosing-analysis.html", ROOT).href}) also has the back-up tests for data that misbehave.`;
    if (/\b(sample|n)\b.*\b(big|large|small|enough|size)\b|\bhow many (people|participants|employees|cases|responses|respondents|customers|stores)\b/.test(low)) return `It depends on how small an effect you'd still care about. For 80% power at α = .05:

- **Two groups, medium difference (d = 0.5):** 64 people per group
- **Two groups, small difference (d = 0.2):** 394 per group
- **Same people before and after, d = 0.3:** 90 people
- **A correlation of .20:** 194 people

Halve the effect and you need about four times the people. Then invite extra, because not everyone answers.`;
    const terms = findTerms(q, await glossary());
    if (terms.length) return terms.map(t => `**${t.t}.** ${t.d}`).join("\n\n") + "\n\nGot a number from your own output? Send it to me, like **p = .03**, and I'll tell you what it says.";
    if (/\b(my|this|these|the) (value|number|result|output|score)s?\b/.test(low)) return "Happy to read it with you! Tell me which statistic it is and the number, like **VIF = 7**, **p = .03** or **alpha = .84**. You can paste several at once.";
    // only suggest sections that contain most of the question's own words
    const own = [...new Set(words(q).filter(w => !STOP.has(w)))];
    const hits = (await search(new URL("search.json", ROOT).href, q, 8)).filter(h => own.filter(w => h.tf.has(w)).length > own.length / 2);
    const seen = new Map(hits.map(h => [h.d.href, h.d]));
    if (seen.size) return NO_ANSWER + ", but these sections deal with it:\n\n" + [...seen.values()].slice(0, 3).map(d => `- [${(d.section || d.title).replace(/[[\]]/g, "")}](${new URL(d.href, ROOT).href})`).join("\n");
    return NO_ANSWER + ". Try naming an idea, a test or a number, for example *Why does a confidence interval matter?* Or send your question to the professor, who replies to you by email.";
  }

  /* ---------- showing answers safely: everything is escaped before formatting ---------- */
  const esc = s => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  function inline(s) {
    const code = [];
    return esc(s).replace(/`([^`]+)`/g, (_, c) => `\u0000${code.push(c) - 1}\u0000`)
      .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, (_, t, u) => `<a href="${u}"${u.startsWith(ROOT.href) ? "" : ' target="_blank" rel="noopener noreferrer"'}>${t}</a>`)
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/(^|[^\w*])\*([^\s*](?:[^*]*[^\s*])?)\*(?!\w)/g, "$1<em>$2</em>")
      .replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${code[i]}</code>`);
  }
  function format(md) {
    const out = [], lines = md.replace(/\u0000/g, "").split(/\r?\n/);
    const cells = l => l.trim().replace(/^\||\|$/g, "").split("|").map(c => inline(c.trim()));
    for (let i = 0; i < lines.length;) {
      const l = lines[i];
      if (/^\s*```/.test(l)) {
        const code = [];
        for (i++; i < lines.length && !/^\s*```/.test(lines[i]); i++) code.push(lines[i]);
        i++; out.push(`<pre><code>${esc(code.join("\n"))}</code></pre>`);
      } else if (/^\s*\|/.test(l) && /^\s*\|?[\s:|-]+$/.test(lines[i + 1] || "") && (lines[i + 1] || "").includes("-")) {
        const head = cells(l), rows = [];
        for (i += 2; i < lines.length && /^\s*\|/.test(lines[i]); i++) rows.push(cells(lines[i]));
        out.push(`<div class="pu-table"><table><thead><tr>${head.map(c => `<th>${c}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`);
      } else if (/^\s*([-*•]|\d+[.)])\s+/.test(l)) {
        const tag = /^\s*\d/.test(l) ? "ol" : "ul", items = [], start = parseInt(l, 10) || 1;
        for (; i < lines.length && /^\s*([-*•]|\d+[.)])\s+/.test(lines[i]); i++) items.push(`<li>${inline(lines[i].replace(/^\s*([-*•]|\d+[.)])\s+/, ""))}</li>`);
        out.push(`<${tag}${tag === "ol" && start > 1 ? ` start="${start}"` : ""}>${items.join("")}</${tag}>`);
      } else if (/^\s*#{1,6}\s/.test(l)) { out.push(`<p><strong>${inline(l.replace(/^\s*#+\s*/, ""))}</strong></p>`); i++; }
      else if (/^\s*([-*_])\s*(\1\s*){2,}$/.test(l) || !l.trim()) i++;
      else {
        const para = [];
        do para.push(inline(lines[i++])); while (i < lines.length && lines[i].trim() && !/^\s*([-*•]\s|\d+[.)]\s|#{1,6}\s|\||```)/.test(lines[i]));
        out.push(`<p>${para.join("<br>")}</p>`);
      }
    }
    return out.join("");
  }

  /* ---------- the chat itself ---------- */
  const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
  const button = (text, onclick, cls = "pu-btn") => el("button", { type: "button", className: cls, textContent: text, onclick });

  function mount(root, onClose) {
    let running = null;
    root.classList.add("pu-chat");
    const status = el("span", { className: "pu-status" });
    const messages = el("div", { className: "pu-log", role: "log" });
    messages.setAttribute("aria-live", "polite");
    messages.setAttribute("aria-label", "Conversation");
    const input = el("textarea", { rows: 1, placeholder: "Ask about any statistic, test or result" });
    input.setAttribute("aria-label", "Your question");
    const send = el("button", { type: "submit", className: "pu-send", textContent: "Ask" });
    const form = el("form", { className: "pu-form" }, input, send);
    const faqView = el("div", { className: "pu-settings pu-faq", hidden: true });
    const mailView = el("div", { className: "pu-settings pu-mail", hidden: true });
    const chatView = el("div", { className: "pu-view" }, messages, form, el("p", { className: "pu-fine", textContent: "Ready-made answers to common statistics questions. For anything else, email the professor." }));
    const head = el("header", { className: "pu-head" },
      el("div", { className: "pu-who" }, el("strong", { textContent: "Professor Usama" }), status),
      button("FAQ", () => showFaq(faqView.hidden), "pu-link"), button("New chat", clear, "pu-link"));
    if (onClose) { const x = button("×", onClose, "pu-link pu-close"); x.setAttribute("aria-label", "Close chat"); head.append(x); }
    const tab = (title, small, go) => { const b = button("", go, "pu-tab"); b.append(el("strong", { textContent: title }), el("span", { textContent: small })); return b; };
    const botTab = tab("Chatbot", "Answers at once", () => showMail(false)), mailTab = tab("Email the professor", "Replies to you by email", () => { if (mailView.hidden) showMail(true); });
    const tabs = el("div", { className: "pu-tabs", role: "group" }, botTab, mailTab);
    tabs.setAttribute("aria-label", "Who would you like to ask?");
    // the chatbot's own buttons are hidden while writing to the professor
    function mark(mail) {
      botTab.setAttribute("aria-pressed", !mail); mailTab.setAttribute("aria-pressed", mail);
      for (const b of head.querySelectorAll(".pu-link:not(.pu-close)")) b.hidden = mail;
      setStatus();
    }
    root.replaceChildren(head, tabs, chatView, faqView, mailView);
    mark(false);

    const down = () => { messages.scrollTop = messages.scrollHeight; };
    function bubble(role, text) {
      const b = el("div", { className: `pu-msg pu-${role}` });
      if (role === "user") b.textContent = text; else b.innerHTML = format(text);
      messages.append(b); down();
      return b;
    }
    function setStatus() {
      status.textContent = mailView.hidden ? "Statistics chatbot" : "By email";
    }
    function choices(...kids) { const c = el("div", { className: "pu-choices" }, ...kids); messages.append(c); down(); return c; }

    function greet() {
      bubble("bot", "Hi, I'm **Professor Usama's chatbot**, and I'm here to help with statistics. No question is too basic here. Ask what something means, why it matters, or for a story. Or give me a number from your output.");
      choices(...["What does VIF = 7 mean?", "Why does a confidence interval matter?", "Tell me a story about outliers"].map(q => button(q, () => ask(q))), button("Browse the FAQ", () => showFaq(true), "pu-btn pu-main"), button("Email the professor", () => showMail(true)));
    }
    function clear() {
      running = null;
      log = []; write(sessionStorage, "pu-log", null);
      messages.replaceChildren(); showFaq(false); greet();
    }

    async function ask(q) {
      q = q.trim();
      if (!q || running) return;
      const mine = running = {};
      const before = log.slice(-2).map(m => m.text).join("\n");
      const asked = bubble("user", q);
      const b = bubble("bot", "*One moment…*");
      b.setAttribute("aria-busy", "true");
      let answer;
      try { answer = await quickAnswer(q, before); }
      catch { answer = NO_ANSWER + ", because something went wrong on this page. Reload it and try again."; }
      if (running !== mine) return;          // the chat was cleared while waiting
      running = null;
      b.removeAttribute("aria-busy");
      const [shown, ...follow] = answer.split(G.SPLIT);
      b.innerHTML = format(shown);
      log.push({ role: "user", text: q }, { role: "bot", text: shown }); log = log.slice(-40); write(sessionStorage, "pu-log", log);
      if (follow.length) choices(...follow.map(f => button(f, () => ask(f))));
      notHelped();
      down();
      // a long answer opens at the question, not at its last line
      messages.scrollTop += Math.min(0, asked.getBoundingClientRect().top - messages.getBoundingClientRect().top - 8);
    }

    /* ---------- frequently asked questions ---------- */
    function showFaq(open) {
      faqView.hidden = !open; chatView.hidden = open; mailView.hidden = true; mark(false);
      if (!open) { input.focus({ preventScroll: true }); return; }
      if (!faqView.firstChild) drawFaq();
      faqView.querySelector("input").focus({ preventScroll: true });
    }
    function drawFaq() {
      const find = el("input", { type: "search", placeholder: "Find a question, such as video or outlier", oninput: () => filter() });
      find.setAttribute("aria-label", "Find a question");
      const none = el("p", { hidden: true, textContent: "No question with those words. Go back to the chat and ask me in your own words, or email the professor." });
      none.setAttribute("role", "status");
      const groups = Faq.FAQ.map(g => {
        const items = g.items.map(i => el("li", {}, button(i.q, () => { showFaq(false); ask(i.q); }, "pu-question")));
        return { items, box: el("details", {}, el("summary", {}, g.name, el("small", { textContent: ` ${items.length} questions` })), el("ul", {}, ...items)) };
      });
      function filter() {
        const w = words(find.value).filter(x => !STOP.has(x));
        let left = 0;
        for (const { box, items } of groups) {
          const about = words(box.firstChild.firstChild.data).join(" ");
          let n = 0;
          for (const li of items) { const t = words(li.textContent).join(" "); li.hidden = !w.every(x => t.includes(x) || about.includes(x)); if (!li.hidden) n++; }
          box.hidden = !n; box.open = !!w.length; left += n;
        }
        none.hidden = left > 0;
      }
      faqView.append(el("h4", { textContent: "Frequently asked questions" }), el("p", { textContent: "Pick a topic, then a question. I'll answer it in the chat." }), find, ...groups.map(g => g.box), none,
        el("p", { className: "pu-lost", textContent: "Didn't find what you're looking for?" }), el("div", { className: "pu-row" }, button("Email the professor", () => showMail(true, find.value.trim()), "pu-btn pu-main"), button("Back to chat", () => showFaq(false))));
    }

    /* ---------- a question for the professor in person: it becomes an email that the reader sends ---------- */
    function showMail(open, about) {
      mailView.hidden = !open; chatView.hidden = open; faqView.hidden = true; mark(open);
      if (open && about === undefined && draft.about === log.length && mailView.firstChild) return;   // go on with the same message
      if (open) { drawMail(about); draft.about = log.length; } else input.focus({ preventScroll: true });
    }
    const draft = { email: "", name: "" };   // kept while the page is open, so changing tabs loses nothing
    function drawMail(about) {
      const last = log.length > 1 ? log.slice(-2) : null;     // the last question and answer
      const name = el("input", { type: "text", autocomplete: "name", maxLength: 80, value: draft.name, oninput: () => { draft.name = name.value; } });
      const email = el("input", { type: "email", autocomplete: "email", maxLength: 120, value: draft.email, oninput: () => { draft.email = email.value; }, required: true, placeholder: "you@example.com" });
      const text = el("textarea", { rows: 5, maxLength: 1200, required: true, value: about ?? last?.[0].text.slice(0, 1200) ?? "" });
      const more = el("input", { type: "checkbox", checked: !!last && about === undefined });
      const note = el("p", { className: "pu-note" }); note.setAttribute("role", "status");
      const field = (label, control, hint) => el("label", { className: "pu-field" }, el("span", { textContent: label }), control, ...(hint ? [el("small", { textContent: hint })] : []));
      const f = el("form", { className: "pu-contact" }, el("h4", { textContent: "Email the professor" }),
        el("p", { textContent: "This goes to Dr. Islam in person, not to the chatbot. Fill in the form, then press Send in your own email. The reply comes to your email address, not to this chat, and not at once." }),
        field("Your email address (required)", email, "The professor replies to this address, so check it for typos."), field("Your name (optional)", name), field("Your question (required)", text, "Say what you were trying to do and what is still unclear. Leave out confidential company data."));
      if (last) f.append(el("label", { className: "pu-check" }, more, el("span", { textContent: "Add what I last asked the chatbot and the start of its answer, so the professor sees what didn't help." })));
      const message = () => {
        const parts = [text.value.trim()];
        if (last && more.checked) parts.push(...(last[0].text.trim() === text.value.trim() ? [] : ["--- What I asked the chatbot ---\n" + cut(last[0].text, 300)]), "--- What the chatbot answered ---\n" + cut(last[1].text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/[*`]/g, ""), 400));
        parts.push("Sent from: " + document.title.split(" – ")[0].slice(0, 100));
        parts.push([name.value.trim(), "Please reply to: " + email.value.trim()].filter(Boolean).join("\n"));
        return { subject: "DBA 710 textbook: a question for Professor Usama", body: parts.join("\n\n") };
      };
      const cut = (s, n) => s.length > n ? s.slice(0, n).trimEnd() + " ..." : s;
      const enc = s => encodeURIComponent(s.replace(/\r?\n/g, "\r\n"));
      const go = way => () => {
        if (!f.reportValidity()) return;
        if (!text.value.trim()) { text.value = ""; f.reportValidity(); return; }
        const { subject, body } = message();
        const url = { app: `mailto:${PROFESSOR}?subject=${enc(subject)}&body=${enc(body)}`,
          outlook: `https://outlook.office.com/mail/deeplink/compose?to=${enc(PROFESSOR)}&subject=${enc(subject)}&body=${enc(body)}`,
          gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${enc(PROFESSOR)}&su=${enc(subject)}&body=${enc(body)}` }[way];
        if (way === "app" && url.length > 2000) { copy("This message is too long for some email apps, so I copied it instead."); return; }
        if (way === "app") location.href = url; else window.open(url, "_blank", "noopener");
        note.textContent = "Your email should be open now. Nothing is sent until you press Send there. If it didn't open, use Copy the message.";
      };
      const copy = async why => {
        if (!f.reportValidity()) return;
        const { subject, body } = message(), all = `To: ${PROFESSOR}\nSubject: ${subject}\n\n${body}`;
        f.querySelector(".pu-copy")?.remove();
        try { await navigator.clipboard.writeText(all); note.textContent = `${why || "Copied."} Paste it into a new email to ${PROFESSOR}.`; }
        catch { note.textContent = "Your browser blocked copying. Select this text and copy it:"; const t = el("textarea", { className: "pu-copy", readOnly: true, value: all }); note.after(t); t.select(); }
      };
      f.append(el("p", { className: "pu-lost", textContent: "Open the email in:" }), el("div", { className: "pu-row" }, el("button", { type: "submit", className: "pu-btn pu-main", textContent: "My email app" }), button("Outlook on the web", go("outlook")), button("Gmail", go("gmail")), button("Copy the message", () => copy())), note, button("Back to the chatbot", () => showMail(false)));
      f.onsubmit = e => { e.preventDefault(); go("app")(); };
      mailView.replaceChildren(f); mailView.scrollTop = 0; email.focus({ preventScroll: true });
    }
    // under the newest answer: a quiet line, or a clear email button when there was no answer
    function notHelped() {
      messages.querySelector(".pu-unhappy")?.remove();
      if (log.at(-1).text.startsWith(NO_ANSWER)) {
        messages.append(el("div", { className: "pu-choices pu-unhappy" }, button("Email this question to the professor", () => showMail(true), "pu-btn pu-main"), button("Browse the FAQ", () => showFaq(true))));
        return;
      }
      const p = el("p", { className: "pu-unhappy" }, "Not what you were looking for? ", button("Browse the FAQ", () => showFaq(true), "pu-text"), " or ", button("email the professor", () => showMail(true), "pu-text"), ".");
      messages.append(p);
    }

    form.onsubmit = e => {
      e.preventDefault();
      if (running) return;
      const q = input.value; input.value = ""; input.style.height = ""; ask(q);
    };
    input.onkeydown = e => { if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); if (!running) form.requestSubmit(); } };
    input.oninput = () => { input.style.height = "auto"; input.style.height = Math.min(input.scrollHeight + 2, 120) + "px"; };
    setStatus();
    if (log.length) { for (const m of log) bubble(m.role, m.text); notHelped(); down(); } else greet();
    return { focus: () => { down(); input.focus({ preventScroll: true }); } };
  }

  /* ---------- the button on every page, or the full chat on its own page ---------- */
  function start() {
    const page = document.getElementById("professor-usama");
    if (page) { mount(page); return; }
    const panel = el("section", { className: "pu-panel", hidden: true, id: "pu-panel" });
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", "Professor Usama, statistics chatbot");
    let chat = null;
    const toggle = open => {
      panel.hidden = !open; open_.hidden = open; open_.setAttribute("aria-expanded", open);
      if (open) (chat ??= mount(panel, () => toggle(false))).focus(); else open_.focus({ preventScroll: true });
    };
    const open_ = button("Ask Professor Usama a Stat Question", () => toggle(true), "pu-open");
    open_.setAttribute("aria-expanded", "false"); open_.setAttribute("aria-controls", "pu-panel");
    panel.addEventListener("keydown", e => { if (e.key === "Escape") toggle(false); });
    document.body.append(open_, panel);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
