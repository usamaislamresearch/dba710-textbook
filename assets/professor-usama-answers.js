/* Professor Usama: prepared answers.
   readValues() explains results such as "VIF = 7" or "p = .03".
   findTerms() looks terms up in the glossary. The cut-offs match the chapters. */
(function () {
  "use strict";

  const NUM = "([-−–]?\\s?(?:\\d+(?:[.,]\\d+)?|[.,]\\d+))\\s?(%?)";
  const LINK = "\\s*(?:value|score|statistic|index|coefficient)?s?\\s*(?:\\([^)]*\\)\\s*)?(=|:|<|>|≤|≥|<=|>=|is|was|of|equals|comes? out (?:as|at)|came out (?:as|at)|at|around|about)?\\s*(?:about|around|only|equal to|less than|greater than)?\\s*";
  const band = (v, steps, last) => { for (const [max, text] of steps) if (v < max) return text; return last; };
  const abs = Math.abs;
  let typed = { v: NaN, raw: "" };   // repeat a number the way the reader typed it
  const show = v => (v === typed.v ? typed.raw : String(Math.round(v * 100) / 100)).replace("-", "−");
  const pct = v => `${Math.round(v * 1000) / 10}%`;
  const bad = (name, range) => `Hmm, ${name} should be ${range}. Could you check that number for me? A slipped decimal point is the usual suspect.`;

  /* Each rule: names (regular expression source), an exact-case flag, and the explanation. */
  const RULES = [
    { id: "p", names: "p(?:[- ]?values?)?", read(v, op) {
      if (v < 0 || v > 1) return bad("a p-value", "between 0 and 1");
      if (v === 0) return "**p = .000** is just your software rounding. Report it as **p < .001**. A result like yours would be very rare if there were no real effect, so it is statistically significant. Next, look at the effect size to see whether it is big enough to matter.";
      if (op === ">" || op === "≥" || op === ">=") return `**p > ${show(v)}** ${v >= .05 ? "means you don't have enough evidence of an effect. That is not proof that there is none: your study may have been too small to see it. Look at the confidence interval to see which effects are still possible." : "on its own doesn't settle things. Find the exact p-value in your output and compare it with your cut-off, usually .05."}`;
      const per = v < .01 ? [1000, "1,000"] : [100, "100"], n = Math.round(v * per[0] * 10) / 10;
      const chance = `${op === "<" ? "fewer than" : "about"} ${n} ${n === 1 ? "time" : "times"} in ${per[1]}`;
      const lead = `**p ${op === "<" ? "<" : "="} ${show(v)}** means this: if there were really no effect, you would see data this extreme ${chance}.`;
      if (op === "<" ? v <= .05 : v < .05) return `${lead} That's surprising enough to call it **statistically significant** at the usual .05 level. Two cautions: it doesn't mean there's a ${pct(1 - v)} chance you're right, and it doesn't tell you the effect is *large*. Check the effect size for that.`;
      if (op === "<") return `${lead} The usual cut-off is .05, so look up the exact p-value before you decide.`;
      if (v < .1) return `${lead} That's close, but **not significant** at .05. Don't call it "almost significant". Report the exact p, the effect size and the confidence interval, and let the reader see how uncertain it is.`;
      return `${lead} That's not surprising at all, so you have **no good evidence of an effect**. Careful, though: that isn't proof of no effect. A small study can easily miss a real one.`;
    } },
    { id: "vif", names: "VIFs?|variance inflation factors?", read(v) {
      if (v < 1) return bad("VIF", "1 or higher");
      const se = show(Math.round(Math.sqrt(v) * 10) / 10);
      const lead = `**VIF = ${show(v)}** tells you how much this predictor overlaps with the others in your model.`;
      if (v < 1.05) return `${lead} Yours is about 1, the best you can get: it shares nothing with the rest.`;
      if (v < 5) return `${lead} Yours is **fine**. It's below 5, so you can trust the coefficient and move on.`;
      if (v < 10) return `${lead} Yours is in the **caution zone** (above 5; some people only worry at 10). The standard error is about ${se} times what it would be with no overlap, so the coefficient is shaky. See which predictors are strongly correlated, then drop one or combine them.`;
      return `${lead} Yours is a **real problem**. The standard error is about ${se} times larger than it would be with no overlap. It's like asking which of two people carried the sofa when they always lift together. Drop one of the overlapping predictors, or combine them into one score.`;
    } },
    { id: "r2change", names: "(?:Δ|delta |change in )R(?:²|2|\\^2|[- ]?squared)|R(?:²|2) change", read: v => `**ΔR² = ${show(v)}** means the predictors you just added explain another **${pct(v)}** of the variation in the outcome, beyond the earlier ones. Check the F-change test to see whether that is more than luck.` },
    { id: "r2", names: "(?:adjusted |adj\\.? )?R(?:²|2|\\^2|[- ]?squared)", read(v, op, unit) {
      const x = unit ? v / 100 : v;
      if (x > 1) return bad("R²", "between 0 and 1");
      if (x < 0) return `A negative adjusted R² (yours is ${show(x)}) means the model explains nothing useful: guessing the average would do just as well.`;
      return `**R² = ${show(x)}** means your model explains **${pct(x)}** of the variation in the outcome. The other ${pct(1 - x)} comes from things that aren't in the model. ${band(x, [[.02, "That's tiny."], [.13, "That's on the small side, but a small R² is normal when you study people, and it can still be useful."], [.26, "For research on people, that's a medium, respectable amount."]], "For research on people, that's a lot.")} (If this is McFadden's R² from a logistic model, use another yardstick: .20 to .40 is already excellent.)`;
    } },
    { id: "alpha", names: "cronbach'?s? ?(?:α|alpha)|coefficient alpha|mcdonald'?s? ?(?:ω|omega)|(?:reliability )?(?:alpha|α)|omega(?! ?(?:²|2|sq))|composite reliability|CR", read(v, op, unit, name) {
      if (/^(alpha|α)$/i.test(name) && [.05, .01, .001, .1].includes(v)) return `**α = ${show(v)}** looks like your significance level: the false-alarm risk you accept before you look at the data. If your p-value is below ${show(v)}, you call the result statistically significant.`;
      if (v > 1) return bad("a reliability coefficient", "between 0 and 1");
      if (v < 0) return `A **negative α** (${show(v)}) nearly always means a reverse-worded item hasn't been flipped. Reverse it and run the analysis again.`;
      const good = { a: "acceptable", b: "good", c: "very high" };
      return `**A reliability of ${show(v)}** is ${band(v, [[.6, "**poor**. The items don't hang together. Check for a reverse-worded item you forgot to flip, then look for items with a low item-rest correlation."], [.7, "**questionable**. Use the score with caution, or improve the items."], [.8, `**${good.a}** for research. The items agree well enough to average them into one score.`], [.95, `**${good.b}**. The items move together nicely, so averaging them into one score makes sense.`]], `**${good.c}**. You may be asking the same question several times in different words, so consider shortening the scale.`)} Remember that reliable isn't the same as valid: a bathroom scale that is always 5 pounds off is perfectly consistent.`;
    } },
    { id: "d", names: "cohen'?s? ?d|d|hedges'? ?g|smd", exact: true, read(v) {
      const a = abs(v);
      return `**d = ${show(v)}** means the two averages are ${show(a)} standard deviations apart. ${band(a, [[.15, "That's a **very small** difference."], [.3, "That's a **small** difference."], [.4, "That's a **small-to-medium** difference."], [.65, "That's a **medium** difference, one people would probably notice."], [.8, "That's a **medium-to-large** difference."]], "That's a **large** difference.")} (The usual marks are 0.2 small, 0.5 medium and 0.8 large.)${""}${v < 0 ? " The minus sign only tells you which group came first in the subtraction." : ""} Whether it matters depends on the stakes: a tiny gain that costs nothing can still be worth having.`;
    } },
    { id: "eta", names: "(?:partial )?(?:η|eta)[- _]?p?(?:²|2|\\^2| ?squared)|(?:ω|omega)[- ]?(?:²|2|\\^2|squared)|(?:ε|epsilon)[- ]?(?:²|2|squared)", read(v) {
      if (v > 1) return bad("this effect size", "between 0 and 1");
      return `**${show(v)}** means the groups account for about **${pct(v)}** of the variation${v < .01 ? ". That's **negligible**." : `. That's a **${band(v, [[.06, "small"], [.14, "medium"]], "large")}** effect (.01 is small, .06 medium and .14 large).`} If it's a *partial* version, it leaves out what the other factors in the model explain.`;
    } },
    { id: "or", names: "odds ratios?|OR|exp\\(b\\)", exact: true, read(v) {
      if (v < 0) return bad("an odds ratio", "0 or higher");
      if (abs(v - 1) < .005) return "**An odds ratio of 1** means no effect: the odds stay the same when the predictor goes up.";
      return `**An odds ratio of ${show(v)}** means that when the predictor goes up by one unit, the *odds* of the outcome ${v > 1 ? (v >= 2 ? `are multiplied by ${show(v)}` : `rise by ${pct(v - 1)}`) : `fall by ${pct(1 - v)}`}, with the other predictors held constant. Odds aren't the same as probability, so don't say people are "${v > 1 ? show(v) + " times as likely" : pct(1 - v) + " less likely"}". For executives, show predicted probabilities. And check the confidence interval: if it includes 1, you can't rule out no effect.`;
    } },
    { id: "irr", names: "incidence rate ratios?|rate ratios?|IRR", read: v => `**A rate ratio of ${show(v)}** means the expected count ${abs(v - 1) < .005 ? "doesn't change" : v > 1 ? `rises by ${pct(v - 1)}` : `falls by ${pct(1 - v)}`} when the predictor goes up by one unit. If the confidence interval includes 1, you can't rule out no effect.` },
    { id: "auc", names: "AUC|area under the (?:roc )?curve|c[- ]statistic", read(v, op, unit) {
      const x = unit || v > 1 ? v / 100 : v;
      if (x < .5) return `**AUC = ${show(x)}** is worse than flipping a coin, which usually means the outcome is coded the wrong way round. Check which category counts as "yes".`;
      return `**AUC = ${show(x)}** means that if you pick one real "yes" case and one real "no" case at random, the model gives the "yes" case the higher risk about ${Math.round(x * 100)} times in 100. ${band(x, [[.6, "That's hardly better than a coin flip."], [.7, "That's weak."], [.8, "That's acceptable: useful for prioritizing, not for final decisions about people."], [.9, "That's good."]], "That's excellent. If it seems too good, make sure no predictor secretly contains the answer.")}`;
    } },
    { id: "kmo", names: "KMO|kaiser[- ]meyer[- ]olkin", read: v => v > 1 ? bad("KMO", "between 0 and 1") : `**KMO = ${show(v)}** says whether your items share enough to be worth factoring. ${band(v, [[.5, "Yours is **unacceptable**. Rethink which items belong together."], [.6, "Yours is **poor**. The items share too little."], [.7, "Yours is **mediocre**: you can go on, with care."], [.8, "Yours is **fair to good**. Go ahead."], [.9, "Yours is **very good**. Go ahead."]], "Yours is **excellent**. Go ahead.")}` },
    { id: "cfi", names: "CFI|TLI|NNFI", read: (v, op, unit, name) => `**${name.toUpperCase()} = ${show(v)}** ${band(v, [[.9, "is **below .90, a poor fit**. Your model misses something. Look at the modification indices, but only change what your theory supports."], [.95, "is **acceptable** (.90 or more), though .95 is what people hope for."]], "is **good** (.95 or more).")} Judge it together with RMSEA and SRMR, never alone.` },
    { id: "rmsea", names: "RMSEA", read: v => `**RMSEA = ${show(v)}** measures misfit, so **smaller is better**. ${v <= .06 ? "Yours is **good** (.06 or less)." : v <= .08 ? "Yours is **acceptable** (up to .08)." : v <= .1 ? "Yours is **weak** (above .08)." : "Yours is **poor** (above .10). The model needs rethinking."} Look at CFI and SRMR as well.` },
    { id: "srmr", names: "SRMR", read: v => `**SRMR = ${show(v)}** is the average gap between the correlations you observed and the ones your model expects, so smaller is better. ${v <= .08 ? "Yours is **good** (.08 or less)." : "Yours is **above .08**, so the model misses some relationships."}` },
    { id: "cook", names: "cook'?s? ?(?:distance|d)", read: v => `**Cook's distance = ${show(v)}** ${v > 1 ? "is above 1, so that one case is **steering your results**. Check it for errors, then report the regression with and without it." : "is below 1, so no single case is running the show. Still look for any case that stands far above the others."}` },
    { id: "dw", names: "durbin[- ]watson|DW", read: v => v < 0 || v > 4 ? bad("Durbin-Watson", "between 0 and 4") : `**Durbin-Watson = ${show(v)}** ${v < 1.5 ? "is well below 2: neighboring residuals look alike. That's common with data collected over time. Consider a model for repeated or time-ordered data." : v > 2.5 ? "is well above 2: neighboring residuals tend to flip sign. Check the order of your data." : "is close to 2, which is what you want. No sign of a problem."}` },
    { id: "icc", names: "ICC|intra-?class correlations?(?: coefficient)?", read: v => `**ICC = ${show(v)}** can mean two things. In a **multilevel model**, ${pct(v)} of the variation lies *between* groups, such as stores; even .05 is enough reason to use the multilevel model. If it measures **agreement between raters**, yours is ${band(v, [[.5, "poor"], [.75, "moderate"], [.9, "good"]], "excellent")}.` },
    { id: "bf01", names: "BF_?(?:01|₀₁)", read: v => `**BF₀₁ = ${show(v)}** ${v >= 1 ? `means your data are ${show(v)} times better explained by *no effect* than by an effect. ${v < 3 ? "That's weak: call it inconclusive." : v < 10 ? "That's moderate evidence for no effect, something a p-value can never give you." : "That's strong evidence for no effect."}` : `favors an effect. Turn it over (1 ÷ ${show(v)} = ${show(1 / v)}) and read it as BF₁₀.`}` },
    { id: "bf10", names: "BF_?(?:10|₁₀)?|bayes factors?", read: v => `**BF₁₀ = ${show(v)}** ${v >= 1 ? `means your data are ${show(v)} times better explained by an effect than by no effect. ${v < 3 ? "That's weak: call it inconclusive." : v < 10 ? "That's moderate evidence for an effect." : "That's strong evidence for an effect."}` : `leans toward *no* effect: the data are ${show(1 / v)} times better explained without one. ${v > 1 / 3 ? "That's still inconclusive." : v > .1 ? "That's moderate evidence for no effect." : "That's strong evidence for no effect."}`}` },
    { id: "htmt", names: "HTMT", read: v => `**HTMT = ${show(v)}** ${v < .85 ? "is below .85, so your two constructs are **clearly different things**." : v < .9 ? "is borderline: above the strict limit of .85, below the looser .90 used for similar constructs. Defend it with theory." : "is .90 or more, so people may see your two constructs as **the same thing**. Consider merging them or rewording items."}` },
    { id: "ave", names: "AVE|average variance extracted", read: v => `**AVE = ${show(v)}** means the construct explains ${pct(v)} of its items' variance on average. ${v >= .5 ? "That passes the .50 line: good convergent validity." : "That's under the .50 line, so there's more noise than signal. Look for items with weak loadings."}` },
    { id: "loading", names: "(?:standardi[sz]ed |factor |outer |cross-?)?loadings?", read: v => `**A loading of ${show(v)}** is ${band(abs(v), [[.3, "**negligible**: the item hardly reflects this factor."], [.5, "**weak**. Think about rewording or dropping the item."], [.7, "**acceptable**, though .70 or more is the goal."]], "**strong** (.70 or more).")}${v < 0 ? " The minus sign suggests a reverse-worded item." : ""}` },
    { id: "power", names: "(?:statistical |observed )?power", read(v, op, unit) {
      const x = unit || v > 1 ? v / 100 : v;
      return `**Power of ${pct(x)}** means that if the effect is as big as you assumed, your study would detect it ${Math.round(x * 100)} times in 100. ${x >= .8 ? "That meets the usual 80% target." : x >= .5 ? "That's under the usual 80% target. You'd want more people, a paired design or a cleaner measure." : "You'd miss the effect more often than you'd find it, so a non-significant result would tell you very little."} (If this is "observed power" calculated after the study, set it aside and report the confidence interval instead.)`;
    } },
    { id: "v", names: "cram[eé]r'?s? ?v|phi|φ", read: v => v > 1 ? bad("Cramer's V", "between 0 and 1") : `**${show(v)}** is ${band(abs(v), [[.1, "a **negligible** link between your two categorical variables."], [.3, "a **small** link between your two categorical variables."], [.5, "a **medium** link between your two categorical variables."]], "a **strong** link between your two categorical variables.")} To see where it comes from, compare the row percentages. (These labels suit a 2 × 2 table; in bigger tables, smaller values already count.)` },
    { id: "skew", names: "skew(?:ness)?|(?:excess )?kurtosis", read(v, op, unit, name) {
      const ok = abs(v) <= 1;
      if (/kurt/i.test(name)) return `**Kurtosis = ${show(v)}** (0 is normal in jamovi) ${ok ? "is close enough to normal." : v > 0 ? "means heavy tails: more extreme values than a bell curve has. Look for outliers." : "means light tails: a flatter shape than a bell curve."}`;
      return `**Skewness = ${show(v)}** ${ok ? "is between −1 and +1, close enough to symmetric for most tests." : `is strong: a long tail on the ${v > 0 ? "right, as with salaries" : "left"}. Report the median, and think about a rank-based test or a log transformation.`}`;
    } },
    { id: "z", names: "z(?:[- ]?scores?)?", read: v => `**z = ${show(v)}** means ${abs(v) < .005 ? "exactly average" : `${show(abs(v))} standard deviations ${v > 0 ? "above" : "below"} the average`}. ${band(abs(v), [[1, "That's perfectly ordinary."], [2, "That's a bit unusual, but nothing strange."], [3, "That's unusual: roughly 1 in 20 values lies this far out or more in a normal distribution."]], "That's extreme, so check whether it's an error or a genuinely special case.")} (If this z comes from a test and not from one person's score, anything beyond ±1.96 is significant at .05.)` },
    { id: "dispersion", names: "(?:over-?)?dispersion", read: v => `**Dispersion = ${show(v)}** ${v <= 1.2 ? "is near 1, so a Poisson model suits your counts." : v <= 1.5 ? "is a little above 1. Keep an eye on it, but Poisson is probably still fine." : "is above 1.5: your counts vary more than Poisson allows, so its p-values are too optimistic. Use a **negative binomial** model."}` },
    { id: "f2", names: "(?:cohen'?s? ?)?f(?:²|2|\\^2)", read: v => `**f² = ${show(v)}** is ${band(v, [[.02, "a **negligible** effect."], [.15, "a **small** effect."], [.35, "a **medium** effect."]], "a **large** effect.")} The usual marks are .02 small, .15 medium and .35 large.` },
    { id: "tstat", names: "t(?:[- ]?(?:stat(?:istic)?|value))?|F(?:[- ]?(?:stat(?:istic)?|value|ratio))?|χ²|chi[- ]?squared?|chi2", exact: true, read(v, op, unit, name) {
      if (/^t/.test(name)) return `**t = ${show(v)}** means your result is ${show(abs(v))} standard errors away from "no effect". ${abs(v) >= 2 ? "With a decent sample, anything beyond about 2 is significant at .05, so this one very probably is." : "It usually takes about 2 to reach significance at .05, so this one probably isn't."} The p-value beside it settles the matter.${v < 0 ? " The minus sign only shows the direction." : ""}`;
      if (/^F/.test(name)) return `**F = ${show(v)}** compares the variation *between* your groups with the variation *within* them. ${v < 1.5 ? "Around 1 means the groups differ no more than people within them do." : "Above 1, the groups differ more than you'd expect from noise."} How big it must be depends on your group and sample sizes, so read the p-value next to it, then the effect size.`;
      return `**χ² = ${show(v)}** measures how far your counts are from what you'd expect if the variables were unrelated. You can't judge it alone, because it grows with the size of the table and the sample. Read the p-value next to it, then Cramer's V for the strength.`;
    } },
    { id: "r", names: "pearson'?s? ?r|spearman'?s? ?(?:ρ|rho)|correlations?(?: coefficients?)?|r|ρ|rho", exact: true, read(v) {
      if (abs(v) > 1) return bad("a correlation", "between −1 and +1");
      const size = band(abs(v), [[.1, "**negligible**"], [.3, "**small**"], [.5, "**medium**"]], "**large**");
      return `**r = ${show(v)}** is a ${size} ${abs(v) < .1 ? "relationship: the two hardly move together" : v > 0 ? "positive relationship: when one goes up, the other tends to go up" : "negative relationship: when one goes up, the other tends to go down"}. Square it and you get ${pct(v * v)}, the share of variation they have in common. It doesn't tell you that one *causes* the other. Ice cream sales and sunburns rise together, and nobody blames the ice cream.`;
    } }
  ];

  const compiled = RULES.map(r => ({ ...r,
    re: new RegExp(`(?<![\\p{L}\\p{N}_'’.])(${r.names})${LINK}${NUM}(?!\\d)`, r.exact ? "gu" : "giu") }));

  function readValues(text) {
    const src = text.replace(/[’‘]/g, "'").replace(/[*_`]/g, "");
    const hits = [];
    for (const rule of compiled) {
      for (const m of src.matchAll(rule.re)) {
        const [all, name, op, raw, unit] = m;
        // "d 5" or "power 3 groups" is not a result: a name needs a joining word or sign
        if (!op && !/^\s*$/.test(src.replace(all, "").replace(/[?!.]/g, ""))) continue;
        const start = m.index, end = start + all.length;
        if (hits.some(h => start < h.end && end > h.start)) continue;
        const digits = raw.replace(/[−–]/, "-").replace(/\s/g, "").replace(",", "."), v = parseFloat(digits);
        if (rule.id === "r" && op === "of" && abs(v) > 1) continue;
        typed = { v, raw: digits };
        if (Number.isFinite(v)) hits.push({ start, end, id: rule.id, text: rule.read(v, (op || "=").trim(), unit, name) });
      }
    }
    return hits.sort((a, b) => a.start - b.start);
  }

  const clean = s => s.replace(/[’‘]/g, "'").replace(/[‐‑–]/g, "-").replace(/²/g, "2");
  const ESC = /[.*+?^${}()|[\]\\]/g;

  function findTerms(text, glossary) {
    // "What does VIF mean?" is about VIF, not about the mean: blank out the verb
    const verb = s => s.replace(/(\b(?:does|do|did|this|that|it|values?)\b[^?.,;]*?)\b(means?)\b(?!\s+(?:matter|differ|work|change|tell|help|and|or)\b)/gi, (_, a, b) => a + " ".repeat(b.length)).replace(/\bmeans?(?=\s+(?:for|that|if|when|by)\b)/gi, m => " ".repeat(m.length));
    const whole = clean(text).toLowerCase(), src = verb(clean(text)), low = src.toLowerCase();
    const asked = whole.replace(/[?!.,]+\s*$/, "").replace(/^.*?\b(?:what(?:'s| is| are| does| do)|define|explain|meaning of|tell me about)\s+(?:an?\s+|the\s+|my\s+)?/, "").replace(/\s+(?:means?|stands? for|values?|test)$/, "").trim();
    const found = [];
    for (const e of glossary) for (const name of [e.t, ...e.a]) {
      const n = clean(name), nl = n.toLowerCase();
      const short = n.length <= 2 || (n.length <= 3 && n === n.toUpperCase());
      if (asked === nl) { found.push({ e, at: whole.indexOf(nl), len: nl.length + 100 }); continue; }
      if (n.length === 1) continue;
      const m = new RegExp(`(?<![\\p{L}\\p{N}])${(short ? n : nl).replace(ESC, "\\$&")}(?:s|es)?(?![\\p{L}\\p{N}])`, "u").exec(short ? src : low);
      if (m) found.push({ e, at: m.index, len: nl.length });
    }
    found.sort((a, b) => b.len - a.len);
    const kept = [];
    for (const f of found) {
      if (kept.some(k => k.e === f.e || (f.at < k.at + k.len % 100 && f.at + f.len % 100 > k.at))) continue;
      kept.push(f);
    }
    const compare = /\b(difference|differ|versus|vs\.?|compare|or)\b/.test(low);
    return (kept[0] && kept[0].len > 100 ? kept.slice(0, 1) : kept.slice(0, compare ? 2 : 1)).map(k => k.e);
  }

  window.PUAnswers = { readValues, findTerms };
})();
