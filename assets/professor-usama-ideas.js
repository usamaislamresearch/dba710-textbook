/* Professor Usama: what each idea means, why it matters, and examples.
   Each idea: id, title, section, is (glossary terms that ARE this idea), part (glossary terms explained through it),
   names (other ways people say it), what, why, three examples with invented numbers, and the usual misreading.
   tools/test_professor_usama.js checks that every glossary term named here exists and every section link works. */
(function () {
  "use strict";
  const IDEAS = [
    { id: "pvalue", title: "a p-value", sec: "4.1", is: ["p-value"], part: [], names: "p[- ]?values?|probability value",
      what: "It answers one question: **if there were really no effect, how surprising would my data be?** A small p says \"very surprising\", so you start to doubt the no-effect story.",
      why: "Samples wobble. Two groups almost never have exactly the same average, even when nothing is going on. The p-value keeps you from launching a program because of a wobble.",
      ex: ["A new checkout page sells 4% more, p = .01. If the pages were really equal, a gap this big would turn up about once in 100 tries. Worth believing.", "Trained staff score 2 points higher, p = .40. A gap like that appears 40 times in 100 by luck alone. You have no good evidence yet.", "With a million customers, a 20-cent difference in spending has p < .001. It's real, but it may not pay for the change."],
      trap: "It is *not* the chance that the result is a fluke, and it says nothing about how big the effect is." },
    { id: "ci", title: "a confidence interval", sec: "2.3", is: ["Confidence interval"], part: ["Error bar", "Percentile interval", "BCa interval"], names: "margins? of error|ci",
      what: "It's your estimate with its honesty attached: **the range of true values that fit your data well.** Narrow means you know a lot; wide means you don't.",
      why: "A single number looks more certain than it is. The range shows a decision-maker the best and worst believable case, and that's what a budget needs.",
      ex: ["A pilot raises sales by $400 per store, 95% CI [$350, $450]. If the program costs $200 per store, go ahead: even the low end pays.", "Same $400, but 95% CI [−$300, $1,100]. It could lose money. Run a longer pilot before deciding.", "Satisfaction is 3.8, 95% CI [3.7, 3.9], and last year it was 3.75. Last year's value is inside the range, so don't announce an improvement."],
      trap: "The interval is about the *average*, not about individuals. It doesn't say that 95% of customers fall inside it." },
    { id: "hypothesis", title: "hypothesis testing", sec: "4.1", is: ["Null hypothesis", "Alternative hypothesis"], part: ["Alpha (α), significance level", "One- and two-tailed test", "Test statistic", "z-test", "Type I error", "Type II error", "False positive", "False negative", "Beta (β), Type II error rate"], names: "hypothes[ie]s(?: test(?:ing|s)?)?|significance test(?:ing|s)?|statistical(?:ly)? significan(?:ce|t)|significance",
      what: "It works like a trial. You start by assuming \"nothing is going on\" (the **null hypothesis**) and ask whether the evidence is strong enough to drop that assumption.",
      why: "It stops you from fooling yourself. There are two ways to be wrong, and both cost money: a **false alarm** (you launch something useless) and a **miss** (you drop something that works).",
      ex: ["Null: the new layout sells the same as the old one. If the data make that very hard to believe, you roll out the layout.", "False alarm: a lucky month makes a bonus plan look good, and you pay for it for years.", "Miss: a good mentoring program is cancelled because only 15 people were measured."],
      trap: "Not rejecting the null is \"not proven\", not \"proven equal\"." },
    { id: "effect", title: "an effect size", sec: "4.1", is: ["Effect size"], part: ["Cohen's d", "Cohen's f", "Cohen's f²", "Cohen's h", "Cohen's w", "η²", "Partial η²", "ω²", "ε²", "Rank-biserial correlation"], names: "practical(?:ly)? significan(?:ce|t)",
      what: "It tells you **how big** a difference or relationship is. A p-value asks \"is something there?\"; an effect size asks \"is it worth getting up for?\"",
      why: "Managers don't act on \"significant\". They act on \"how much\". Effect sizes also let you compare studies that used different scales.",
      ex: ["Two teams differ by d = 0.2. Their results overlap almost completely, and you'd struggle to notice the gap in the office.", "A new scheduling system gives d = 0.8. People would feel that difference without a statistician.", "Department explains 2% of the variation in engagement (η² = .02). So 98% lies elsewhere, and fixing \"the bad department\" won't change much."],
      trap: "Small, medium and large are rules of thumb. A small effect on a million customers can be worth more than a big one on twenty." },
    { id: "power", title: "statistical power", sec: "5.2", is: ["Power"], part: ["A priori power analysis", "Minimum detectable effect", "Sensitivity analysis", "Post hoc (observed) power"], names: "sample sizes?|power analysis|underpowered",
      what: "It's the chance that your study **finds an effect that is really there**. Think of the study as a flashlight: with a weak battery, you can walk right past what you were looking for.",
      why: "A weak study wastes money twice. You pay for it, and then a good idea is dropped because \"the data showed nothing\".",
      ex: ["You survey 20 people per group and find nothing. For a medium effect, you had only about a 1 in 3 chance of seeing it.", "With 64 per group, that same medium effect shows up 80% of the time.", "Measuring the same 34 people before and after does the job that would take 128 people in two separate groups."],
      trap: "Power is something you plan *before* the study. Calculating it afterward from your own result adds nothing." },
    { id: "center", title: "the mean and the median", sec: "2.1", is: ["Mean", "Median", "Mode"], part: ["Median [IQR]"], names: "averages?|central tendency",
      what: "Both describe the typical value. The **mean** shares the total out equally. The **median** is the person in the middle of the line. The **mode** is the most common answer.",
      why: "They can tell different stories about the same data, and people pick the flattering one. Knowing the difference protects you.",
      ex: ["Nine people earn $50,000 and the owner earns $1 million. The mean is $145,000, which nobody earns. The median is $50,000.", "Most deliveries take 2 days, a few take 20. The mean says 4 days; the typical customer waited 2.", "To plan total payroll you need the *mean*, because mean × headcount gives the bill."],
      trap: "A mean on its own hides extremes. If it's far from the median, look at the data." },
    { id: "spread", title: "the standard deviation", sec: "2.2", is: ["Standard deviation", "Variance", "Interquartile range", "Range"], part: ["Quartile", "Percentile", "Between-group variance", "Within-group variance"], names: "sd|spread|variation|variability|dispersion",
      what: "It's the **typical distance from the average**. Small means everyone is close to the average; large means they are all over the place.",
      why: "Customers don't experience averages, they experience variation. An inconsistent service can have a perfect average and still lose people.",
      ex: ["Two pizza places both average 30 minutes. One has an SD of 3 minutes, the other 15. You know which one you'd order from.", "Two stores average $10,000 a day. The one with the larger SD needs more safety stock and more flexible staffing.", "Engagement averages 3.5 in two teams. SD 0.3: everyone is lukewarm. SD 1.4: half are thrilled and half are leaving."],
      trap: "Don't mix it up with the standard error. The SD describes *people*; the standard error describes how sure you are about the *average*." },
    { id: "se", title: "the standard error", sec: "2.3", is: ["Standard error"], part: ["Sampling distribution", "Central limit theorem", "Degrees of freedom"], names: "se",
      what: "It's how much your average would bounce around **if you repeated the study with new people**.",
      why: "Every confidence interval and p-value is built on it. It's also why bigger samples are better: they make the average stand still.",
      ex: ["You survey 25 customers and get a mean of 7.2 with a standard error of 0.4. Another 25 could easily give 6.8 or 7.6.", "With 400 customers the standard error drops to 0.1. To cut it in half you need four times the people.", "Two consultants survey the same company and report 3.6 and 3.7. With a standard error of 0.1, they agree."],
      trap: "A small standard error doesn't mean people are alike. It means the average is well pinned down." },
    { id: "sample", title: "samples and populations", sec: "2.3", is: ["Population", "Sample", "Parameter", "Statistic"], part: [], names: "sampling|representative|generali[sz]\\w+",
      what: "The **population** is everyone you care about. The **sample** is the part you measured. Statistics is the craft of saying something fair about the first from the second.",
      why: "A big sample of the wrong people is still wrong. Who is *missing* matters more than how many answered.",
      ex: ["You taste one spoonful to judge the pot of soup. That works only if you stirred it first.", "An exit survey reaches people who left. It can't tell you why others stay.", "An online poll with 50,000 volunteers can be further off than 500 people chosen at random."],
      trap: "More responses shrink random error. They don't fix a biased way of choosing people." },
    { id: "normal", title: "the normal distribution", sec: "3.4", is: ["Normal distribution"], part: ["Empirical rule", "Probability density", "Density curve", "Probability mass function"], names: "bell curves?|normality|gaussian",
      what: "It's the bell curve: most values near the average, fewer and fewer as you move away. About 68% fall within one standard deviation and 95% within two.",
      why: "It tells you what \"unusual\" means. It also explains why averages behave so nicely, even when the individual values don't.",
      ex: ["Call times average 6 minutes with an SD of 1. A 9-minute call is three SDs out, so it's worth a look.", "Heights and many test scores look like a bell. Salaries, web traffic and insurance claims don't.", "Fill weights on a production line follow a bell curve, so a run of values on one side warns that the machine is drifting."],
      trap: "Your data don't have to be perfectly normal for most tests. *Roughly* is fine, especially with larger samples." },
    { id: "normcheck", title: "a normality check", sec: "3.5", is: ["Shapiro-Wilk test", "Q-Q plot"], part: ["Log transformation", "Kurtosis"], names: "shapiro|normality (?:checks?|tests?|assumptions?)",
      what: "It asks whether your data are close enough to a bell curve for the test you want. The **Q-Q plot** shows it as a picture: points on the line are good. **Shapiro-Wilk** gives a p-value for it.",
      why: "In small samples, a badly skewed outcome can give you a misleading answer. In large samples the check matters less, and the test complains about trifles.",
      ex: ["15 stores, and one sells ten times more than the rest. The Q-Q plot bends sharply, so use a rank-based test.", "2,000 employees, Shapiro-Wilk p = .001, but the points hug the line. Carry on.", "Order values have a long right tail. After a log transformation the points line up."],
      trap: "Here a *small* p is the bad news: it says \"not normal\". And don't let it decide alone. Look at the plot." },
    { id: "skew", title: "skewness", sec: "1.4", is: ["Skewness"], part: [], names: "skewed|long tails?",
      what: "It means the data lean to one side, with a **long tail** of unusual values on the other.",
      why: "The tail pulls the mean toward it, so \"the average customer\" may not exist.",
      ex: ["Salaries: most are modest, a few are huge. The tail is on the right, and the mean is above the median.", "Time to resolve a ticket: most take an hour, a few take three weeks.", "Scores on an easy quiz: most are high, a few are very low. The tail is on the left."],
      trap: "The skew is named after the *tail*, not after the hump." },
    { id: "zscore", title: "a z-score", sec: "3.4", is: ["z-score"], part: ["Standardization"], names: "z|standardi[sz]e(?:d)?(?: scores?)?",
      what: "It says **how many standard deviations** a value is from the average. It turns any scale into the same scale.",
      why: "It lets you compare apples with oranges, and it turns \"that looks odd\" into a number.",
      ex: ["A store is at z = −2.5 on sales. That's far below the chain's usual range, so call the manager.", "Priya is at z = 1.8 on sales and z = 0.3 on customer ratings. Selling is the strength, compared with colleagues.", "A bank flags a purchase at z = 6 for that customer. Nobody buys that many gift cards."],
      trap: "A high z means *unusual*, not good or bad. High for complaints isn't a compliment." },
    { id: "outlier", title: "an outlier", sec: "3.3", is: ["Outlier"], part: ["IQR rule", "Trim"], names: "extreme values?",
      what: "It's a value **far away from the rest**. It may be a typo, or it may be the most interesting case you have.",
      why: "One extreme case can create a relationship that isn't there or hide one that is. It can also be your fraud, your star store or your next big customer.",
      ex: ["Age 220: a typing mistake. Fix it.", "One store sells five times the average because it's in the airport. It's real, but don't build the chain's targets on it.", "One client brings 40% of revenue. Average revenue per client is meaningless, but that client deserves a meeting."],
      trap: "\"It ruined my result\" is not a reason to delete it." },
    { id: "missing", title: "missing data", sec: "3.2", is: ["MCAR", "MAR", "MNAR"], part: ["Structurally missing", "Listwise deletion", "Pairwise deletion", "Mean/median imputation", "Multiple imputation"], names: "missing(?: data| values?)|non-?response|imputation",
      what: "Some answers aren't there. The key question is **why**: by pure accident, because of something you did measure, or because of the missing answer itself.",
      why: "Silence is information. If unhappy people don't reply, your satisfaction score is too good to be true.",
      ex: ["A page of the survey failed to load for a few people. That's an accident, and it does little harm.", "New hires skip the pay question more often. You know who is new, so you can adjust for it.", "High earners refuse to state their income *because* it's high. The average income in your file is too low, and no software can fully repair that."],
      trap: "Filling gaps with the average makes the data look tidier and more certain than they are." },
    { id: "cleaning", title: "data cleaning", sec: "0.1", is: ["Data screening", "Data profiling", "Cleaning log"], part: ["Raw data", "Duplicate record", "Impossible value", "Disguised missing code", "Missing-value code", "Validation rule", "Correction vs missing", "Numbers stored as text", "Standardize case", "Date parsing", "Reproducible cleaning", "Lookup table", "Locale", "Key", "ID variable"], names: "clean(?:ing)?(?: (?:the |my )?data)?|dirty data",
      what: "It's finding and fixing what is **wrong with the file** before you analyze it: duplicates, typos, impossible values, codes such as 999 that mean \"no answer\".",
      why: "No test can save bad data. The software will happily average a typo and give you the answer to two decimals.",
      ex: ["\"MN\", \"Minnesota\" and \"minn\" count as three states, so the report splits one market into three small ones.", "Four people have 999 training hours. The average doubles, and someone praises the training team.", "An order was exported twice. Revenue looks higher than what's in the bank."],
      trap: "Never fix things silently. Keep a log, so that you can answer \"what did you change?\"" },
    { id: "scale", title: "scales of measurement", sec: "1.2", is: ["Scale of measurement", "Nominal", "Ordinal", "Interval", "Ratio"], part: ["Measure type", "Continuous", "Discrete"], names: "levels? of measurement|types? of (?:data|variables?)|categorical",
      what: "It's what the numbers are *allowed* to mean. **Nominal**: names. **Ordinal**: an order. **Interval and ratio**: real distances you can add and average.",
      why: "It decides which statistic makes sense. The software will average anything, even phone numbers.",
      ex: ["Department coded 1 to 5 is nominal. An \"average department\" of 2.7 is nonsense.", "Bronze, silver, gold is ordinal. Gold is more than silver, but not by a known amount.", "Sales in dollars is ratio. $200 really is twice $100."],
      trap: "A number in a cell doesn't make a variable numeric. Ask what the number stands for." },
    { id: "likert", title: "a Likert scale", sec: "1.2", is: ["Likert scale"], part: [], names: "likert(?: items?| scales?)?",
      what: "People say how much they agree, usually from 1 to 5. One question is a **Likert item**; several questions about the same thing, averaged, make a **scale**.",
      why: "Most business surveys use it, and it's easy to overread. The step from \"agree\" to \"strongly agree\" may not equal the step from \"neutral\" to \"agree\".",
      ex: ["One question, \"I like my job\": report the percentages who agree, or the median.", "Five questions about the job, averaged: treat the score as a number and compare group averages.", "An average of 3 can mean \"everyone is neutral\" or \"half love it, half hate it\". Show the split."],
      trap: "Don't build a big decision on a single item." },
    { id: "construct", title: "a construct", sec: "1.1", is: ["Construct", "Variable", "Indicator"], part: ["Independent variable", "Dependent variable", "Cohort", "Describe / predict / control"], names: "operationali[sz]\\w+|predictors?|outcomes?(?: variables?)?",
      what: "A **construct** is an idea you can't see directly, such as trust. **Indicators** are the things you can observe about it, and a **variable** is what ends up in your file.",
      why: "If the idea is fuzzy, the statistics will be precisely wrong. Most arguments about \"the data\" are really arguments about what was measured.",
      ex: ["Loyalty: is it buying again, or recommending you? A customer locked into a contract does the first without the second.", "Productivity as hours at the desk rewards sitting.", "Service quality: complaints count only the people who bothered to complain."],
      trap: "The name of a column is not proof of what it measures." },
    { id: "frequency", title: "a frequency table", sec: "1.3", is: ["Frequency table", "Bar chart"], part: ["Cumulative percentage"], names: "frequenc(?:y|ies)|percentages?",
      what: "It counts **how many** are in each category and what share that is. It's the humblest tool in the box, and often the most useful.",
      why: "It answers the first question any executive asks, and it catches data errors before they embarrass you.",
      ex: ["62% of complaints are about delivery. You now know where to start.", "One employee is listed in \"Slaes\". You've found a typo, not a new department.", "80% of answers come from one region. Any \"company-wide\" conclusion is really about that region."],
      trap: "Always show the count next to the percentage. \"50% of customers\" may be two people." },
    { id: "histogram", title: "a histogram", sec: "1.4", is: ["Histogram"], part: ["Bin", "Box plot", "Violin plot"], names: "shape of (?:a |the )?(?:data|distribution)|distribution",
      what: "It's a picture of **how the values are spread out**: where most are, how wide they go, and whether there's a tail or a second hump.",
      why: "Averages hide shape, and shape is often the story.",
      ex: ["Delivery times show two humps, at 2 and 7 days. You don't have one process, you have two warehouses.", "Customer ages pile up at exactly 18. Some people chose the first option on the form.", "Pay has a long right tail, so report the median."],
      trap: "A histogram is for numbers, a bar chart for categories. The bars of a histogram touch." },
    { id: "correlation", title: "a correlation", sec: "4.2", is: ["Pearson's r", "Spearman's ρ", "Kendall's τ"], part: ["Covariance", "Linearity"], names: "correlations?(?: coefficients?)?|correlated?",
      what: "It tells you **how closely two things move together**, from −1 (perfectly opposite) through 0 (no straight-line link) to +1 (perfectly together).",
      why: "It's the quickest way to find out what might be connected, and so where to look next.",
      ex: ["Training hours and performance, r = .35: people with more training tend to do better, with plenty of exceptions.", "Price and units sold, r = −.60: when the price goes up, sales tend to fall.", "Stress and performance, r = .02: it looks like nothing, but the plot shows a hill. A little stress helps, a lot hurts."],
      trap: "It never tells you which one causes the other, or whether a third thing drives both." },
    { id: "confounder", title: "a confounder", sec: "13.5", is: ["Confounder", "Spurious correlation", "Simpson's paradox"], part: ["Stratification", "Unmeasured confounding"], names: "confound\\w*|third (?:variables?|factors?)|lurking variables?",
      what: "It's a **hidden third factor** that pushes both things you're looking at, and so makes them look connected.",
      why: "It's the most common way that data lead smart people to bad decisions. The budget goes to something that only *looked* effective.",
      ex: ["Ice cream sales and drownings rise together. The hidden factor is summer.", "Customers in the loyalty program spend more. But heavy spenders are the ones who join.", "One hospital has more deaths than another, because it gets the sickest patients."],
      trap: "You can only adjust for what you measured. Always ask, \"what else is different about these groups?\"" },
    { id: "causal", title: "cause and effect", sec: "13.1", is: ["Causal inference", "DAG", "Bradford Hill criteria"], part: ["Collider", "Bad control"], names: "causa(?:l|tion|lity)|cause and effect|causes",
      what: "A causal claim says: **if we changed X, then Y would change.** That's much stronger than \"X and Y go together\". A **DAG** is a sketch of arrows that shows what you believe causes what.",
      why: "Managers don't want to know what goes together. They want to know what happens if they *do* something.",
      ex: ["Stores with more staff sell more. Does staff bring sales, or do busy stores hire more?", "Employees who use the gym take fewer sick days. Healthy people may simply like gyms.", "You assign 50 stores at random to a new display and sales rise 5%. Now you can say the display did it."],
      trap: "Adding every variable you have as a control can make things worse. Think about the arrows first." },
    { id: "chisq", title: "a chi-square test", sec: "4.3", is: ["χ² test of association", "Contingency table"], part: ["Expected count", "Fisher's exact test", "Cramer's V"], names: "(?:chi|χ|x)[- ]?(?:squared?|2|²)(?: tests?)?|cross-?tab\\w*",
      what: "It asks whether **two categories are connected**. It compares the counts you got with the counts you'd expect if they had nothing to do with each other.",
      why: "So much of business comes in categories: stayed or left, clicked or not, which region, which plan.",
      ex: ["Turnover is 12% for hybrid staff and 24% on-site. Is that a real pattern or just luck?", "Do customers in different regions choose different plans? If yes, one national campaign is a mistake.", "Are defects linked to the shift that made the product? If not, stop blaming the night shift."],
      trap: "It says *that* there's a link, not how strong it is. Look at the percentages and Cramer's V." },
    { id: "proportion", title: "a test of proportions", sec: "4.4", is: ["Binomial test", "Two-proportion test", "χ² goodness-of-fit"], part: ["Difference in proportions", "Relative risk", "Base rate"], names: "proportions?(?: tests?)?|(?:conversion|churn|turnover) rates?",
      what: "It checks a **rate**: is it different from a target, from another group, or from what you expected?",
      why: "Executives think in rates: churn, conversion, defects, returns. A rate from a sample wobbles like any other number.",
      ex: ["7 of 40 new hires left, 17.5%, and the target is 15%. That's one person above target, so there's no story.", "700 of 4,000 left, also 17.5%. With that many people, the gap is real.", "Risk doubles from 1 in 10,000 to 2 in 10,000. \"Double!\" makes the headline; one extra case is the truth."],
      trap: "Always ask \"double *what*?\" A relative change means little without the starting rate." },
    { id: "ttest", title: "a t-test", sec: "4.5", is: ["Welch's t-test", "One-sample t-test"], part: ["t² = F"], names: "(?:independent[- ]samples? |two[- ]samples? |student'?s? )?t[- ]?tests?",
      what: "It asks whether **two averages really differ**, or whether the gap is about what luck would give you.",
      why: "Most \"did it work?\" questions come down to two averages. The gap alone can't tell you, because you also need to know how noisy the data are.",
      ex: ["Remote staff score 3.9 and on-site staff 3.7. With 10 people per group, that's noise. With 500, it's probably real.", "Do customers who see the new page spend more than those who see the old one?", "Is our average wait really above the 5-minute promise? That's one group against a target."],
      trap: "A significant t-test shows a difference, not its cause. Were the groups alike to begin with?" },
    { id: "paired", title: "a paired comparison", sec: "4.5", is: ["Paired t-test", "Paired design"], part: ["Matched pairs"], names: "before[- ]and[- ]after|paired(?:[- ]samples?)?(?: t[- ]?tests?)?|pre[- ]?post",
      what: "It compares **each person with themselves**: before and after, or one product against another.",
      why: "People differ a lot from each other. Comparing each with their own earlier score removes that noise, so you need far fewer people.",
      ex: ["Weigh 30 people before and after a program. Each person's own change is what counts, not who was heavier to begin with.", "The same 20 stores with the old and the new layout.", "The same customers rate two packages. One picky customer is picky about both, so it cancels out."],
      trap: "A change over time isn't proof that your program did it. The season, the news or a pay rise may have." },
    { id: "mcnemar", title: "McNemar's test", sec: "4.6", is: ["McNemar's test"], part: [], names: "mcnemar'?s?",
      what: "The same people answer yes or no twice. The test looks only at the **people who switched**: did more go from no to yes than from yes to no?",
      why: "Two percentages can hide the movement underneath, and those who didn't change tell you nothing about the change.",
      ex: ["Before a campaign 40% would recommend you, afterward 50%. Did 10% switch, or did 30% switch to yes and 20% to no?", "The same machines pass or fail inspection before and after a service.", "The same employees say whether they plan to stay, before and after a new policy."],
      trap: "An ordinary chi-square test is wrong here, because it treats the two answers as different people." },
    { id: "rank", title: "a rank-based (nonparametric) test", sec: "10.4", is: ["Mann-Whitney U", "Wilcoxon signed-rank", "Kruskal-Wallis test", "Friedman test"], part: ["DSCF", "Dunn's test"], names: "non-?parametric(?: tests?)?|rank[- ]based(?: tests?)?|mann[- ]?whitney|kruskal|wilcoxon|friedman",
      what: "It replaces the values with their **places in line**: 1st, 2nd, 3rd. Then a billionaire is just \"last in line\", not a thousand times richer.",
      why: "A few extreme values can no longer decide the result. It also suits ratings, where the distances aren't real numbers anyway.",
      ex: ["Two groups' spending, where one customer spent $90,000. Compare ranks, not averages.", "Star ratings of three hotels: Kruskal-Wallis for three groups.", "Waiting times before and after a change, with a few terrible days: Wilcoxon for pairs."],
      trap: "It compares who tends to be higher, not averages. Report medians next to it." },
    { id: "reliability", title: "reliability", sec: "6.1", is: ["Reliability", "Cronbach's α", "McDonald's ω", "Internal consistency"], part: ["α if item dropped", "Item-rest correlation", "Test-retest reliability", "Inter-rater reliability", "True score", "Measurement error", "Composite reliability"], names: "cronbach'?s?(?: alpha)?",
      what: "It means **consistency**: would you get about the same score again? For a survey scale, it asks whether the questions agree with each other.",
      why: "If the ruler is made of rubber, every measurement after that is in doubt. Unreliable scores also hide relationships that are really there.",
      ex: ["A bathroom scale says 150, 163, then 141 pounds. You learn nothing about your diet.", "Five satisfaction questions, α = .85: people who like the job say so on all five. Averaging is fair.", "Two interviewers rate the same candidate 9 and 3. The rating says more about the interviewer than the candidate."],
      trap: "Reliable isn't the same as right. A clock that is always ten minutes fast is perfectly consistent." },
    { id: "validity", title: "validity", sec: "6.2", is: ["Validity", "Content validity", "Criterion validity"], part: ["Delphi method", "Psychometric equating", "Common-method bias"], names: "valid",
      what: "It asks: **does this really measure what we say it measures?**",
      why: "Bonuses, promotions and layoffs hang on scores. If the score measures something else, you reward the wrong thing.",
      ex: ["A \"leadership test\" that mostly measures how well people read. Good readers get promoted.", "Call length used as service quality. Agents start hanging up on difficult customers.", "A sales aptitude test whose scores really do go with later sales: that's evidence for validity."],
      trap: "A high Cronbach's α doesn't prove it. Five questions can agree perfectly about the wrong thing." },
    { id: "attenuation", title: "attenuation", sec: "6.3", is: ["Attenuation", "Correction for attenuation"], part: [], names: "attenuat\\w+",
      what: "Noisy measurement makes relationships **look weaker** than they really are.",
      why: "You may drop something important because your measure was poor, not because the link was weak.",
      ex: ["One vague question about satisfaction shows r = .20 with sales. A good five-item scale shows r = .28.", "Managers rate performance carelessly, so training seems not to matter.", "You estimate foot traffic by eye, and it hardly predicts sales. With a door counter, it does."],
      trap: "A weak correlation is a reason to check your measures before you give up on the idea." },
    { id: "efa", title: "exploratory factor analysis", sec: "7.2", is: ["Exploratory factor analysis", "Latent factor", "Loading"], part: ["KMO", "Bartlett's test of sphericity", "Eigenvalue", "Scree plot", "Parallel analysis", "Kaiser criterion", "Rotation", "Oblimin", "Varimax", "Extraction (maximum likelihood)", "Communality", "Cross-loading", "Factor correlation"], names: "factor analys[ie]s|efa|factors",
      what: "It looks at many questions and asks: **which ones move together, and what hidden idea sits behind each bunch?** A **loading** says how strongly a question belongs to its bunch.",
      why: "It turns 30 answers into 3 or 4 ideas you can talk about, and shows whether people see the world the way your survey assumes.",
      ex: ["Twenty hotel questions fall into three bunches: room, staff and value. Now you can manage three things instead of twenty.", "Your \"trust\" and \"satisfaction\" questions all land in one bunch. Customers don't see two different things.", "\"I'm proud to work here\" loads .80 on commitment, but \"the coffee is good\" loads .10. Drop the coffee."],
      trap: "The software finds the bunches; *you* name them. A nice name proves nothing." },
    { id: "pca", title: "principal component analysis", sec: "7.1", is: ["Principal component analysis"], part: [], names: "pca|data reduction",
      what: "It **squeezes many overlapping measures into a few summary scores**, keeping as much information as possible.",
      why: "Forty metrics on a dashboard overwhelm people. A few summaries can carry most of the story.",
      ex: ["Twelve store metrics shrink to two: size and efficiency.", "Many economic indicators become one \"business climate\" index.", "Ten website measures overlap so much that three components keep 85% of the information."],
      trap: "It summarizes; it doesn't explain. If you believe hidden ideas *cause* the answers, use factor analysis." },
    { id: "scalescore", title: "a scale score", sec: "7.3", is: ["Scale score", "Reverse-worded item"], part: ["Factor score", "Subscale"], names: "scale scores?|revers\\w+(?:[- ](?:scor\\w+|cod\\w+|word\\w+))?(?: items?)?",
      what: "It's **one number made from several questions**, usually their average. Questions worded the other way are flipped first.",
      why: "Any single question catches a mood or a misreading. The average of several is steadier.",
      ex: ["Four trust questions answered 4, 5, 4, 3 give a trust score of 4.0.", "\"I often think of quitting\" sits in a satisfaction scale. A 5 there is bad news, so it becomes a 1 before averaging.", "Forget to flip it, and your happiest and unhappiest employees both score in the middle."],
      trap: "Check that the questions belong together before you average them." },
    { id: "glm", title: "the general linear model", sec: "8.1", is: ["General linear model"], part: [], names: "one model",
      what: "The t-test, ANOVA, correlation and regression are **the same idea** in different clothes: outcome = what we can explain + what we can't.",
      why: "You don't need to memorize twenty separate tests. Learn one way of thinking, and the rest are special cases.",
      ex: ["A t-test on two groups gives the same p as a regression with a 0/1 predictor.", "Pay by department (ANOVA) plus years of experience (regression) becomes one model.", "\"How much of the variation in sales can we explain?\" is the same question whether you use regions or ad spending."],
      trap: "The outcome should be a number with roughly bell-shaped leftovers. Yes/no and counts need a generalized version." },
    { id: "generalized", title: "the generalized linear model", sec: "8.3", is: ["Generalized linear model", "Link function"], part: ["Zero-inflated model"], names: "link functions?",
      what: "It's regression **stretched to fit other outcomes**: yes/no, counts, rates.",
      why: "A straight line knows no limits. It will happily predict a 120% chance of buying, or minus two complaints.",
      ex: ["Will this customer renew? Yes/no, so logistic regression.", "How many accidents per site? A count, so Poisson regression.", "Which of four plans will they pick? Categories, so multinomial regression."],
      trap: "Choose the model by the type of *outcome*, not by the type of predictor." },
    { id: "ancova", title: "ANCOVA", sec: "8.2", is: ["ANCOVA", "Covariate"], part: ["Estimated marginal means", "Homogeneity of regression slopes"], names: "adjusted (?:means?|averages?)|fair comparison",
      what: "It compares groups **as if they were equal on something else**, such as experience or size.",
      why: "Most raw comparisons are unfair. This is the simplest way to level the field.",
      ex: ["Finance earns more than Sales, but its people have 8 more years of experience. At equal experience, how much is left?", "Region North sells less. Its stores are also smaller. Per size, it may be your best region.", "Two teachers' classes differ in the final exam, but one class started ahead."],
      trap: "It levels only what you put in. Groups can still differ in ways you didn't measure." },
    { id: "regression", title: "regression", sec: "9.1", is: ["Slope", "Intercept", "Least squares"], part: ["Standard error of the estimate", "RMSE"], names: "(?:simple |linear )*regressions?(?: analysis| models?)?|coefficients?",
      what: "It draws the best line through your data and tells you **how much the outcome changes for each extra unit** of the predictor. That number is the **slope**.",
      why: "It turns \"they're related\" into \"each extra dollar goes with $4 in sales\", and you can put that in a budget.",
      ex: ["Each extra training hour goes with 0.4 more performance points. Ten hours: about 4 points.", "Each $1 of price increase goes with 30 fewer units sold.", "Each year of a machine's age goes with $250 more in repairs, so you can see when replacing it pays."],
      trap: "Don't stretch the line beyond your data. Ten hours of training may help; a thousand won't help a hundred times more." },
    { id: "multireg", title: "multiple regression", sec: "9.2", is: ["Partial effect", "Standardized coefficient (β)"], part: [], names: "multiple(?: linear)? regressions?|holding (?:\\w+ )?constant|controlling for|control variables?",
      what: "It looks at several predictors at once and gives each one's effect **with the others held constant**.",
      why: "In business, everything changes at the same time. This is how you give credit where it's due.",
      ex: ["House prices rise with size and with number of bathrooms. At the *same size*, what is one more bathroom worth?", "A pay gap of $6,000 shrinks to $1,500 once role and tenure are held constant. Both numbers matter, for different questions.", "Ads and discounts ran in the same month. Regression separates them, provided they didn't *always* run together."],
      trap: "\"Held constant\" covers only the variables in the model." },
    { id: "r2", title: "R²", sec: "9.2", is: ["R²", "Adjusted R²"], part: ["McFadden R²"], names: "r[- ]?(?:squared?|2|²)|variance explained|explained variance",
      what: "It's the **share of the ups and downs in the outcome that your model accounts for**. R² = .30 means 30% explained and 70% still a mystery.",
      why: "It keeps you humble. A predictor can be highly significant and still leave most of the story untold.",
      ex: ["Store size explains 65% of the differences in sales. Know the size, and you can guess sales fairly well.", "Personality explains 5% of job performance. Useful in choosing among hundreds of applicants, weak for judging one.", "A model of human behavior with R² = .20 can be good work. A machine calibration with R² = .20 is broken."],
      trap: "A high R² isn't proof of a good model, and a low one isn't failure. It depends on what you study." },
    { id: "vif", title: "VIF and multicollinearity", sec: "9.3", is: ["VIF", "Multicollinearity"], part: [], names: "(?:multi)?collinearity|vifs?",
      what: "**Multicollinearity** means your predictors tell nearly the same story. The **VIF** says how much that overlap blurs each result: 1 is no overlap, above 5 deserves attention, above 10 is serious.",
      why: "If two people always sing together, you can't say who has the better voice. The model can't either, so its answers become shaky.",
      ex: ["Height in inches and height in centimeters in one model: the same thing twice.", "Age and years of experience: is it wisdom or just birthdays? Hard to say when they rise together.", "Ad spending on TV and online always goes up in the same months. The model may give all the credit to one of them, almost at random."],
      trap: "It hurts the *explanation*, not the prediction. And one overlapping pair doesn't spoil the other predictors." },
    { id: "assumptions", title: "regression assumptions", sec: "9.3", is: ["Residual", "Homoscedasticity", "Heteroscedasticity"], part: ["Durbin-Watson", "Independence", "HC3 standard errors"], names: "assumptions?|residuals?",
      what: "They're the conditions under which you can trust the p-values and intervals. You check them with the **residuals**: what the model got wrong for each case.",
      why: "The mistakes of a good model look random. If they show a pattern, the model has missed something, and it may sound surer than it should.",
      ex: ["The residuals form a curve: sales rise with ads and then level off. A straight line was the wrong shape.", "They fan out: predictions are fine for small stores and wild for big ones.", "They run in waves over the months: the model forgot the season."],
      trap: "You check the *residuals*, not the raw variables, for normality." },
    { id: "cook", title: "an influential case", sec: "9.3", is: ["Cook's distance", "Influential case"], part: [], names: "influential(?: cases?| points?)?|leverage",
      what: "It's one case that **pulls the whole result toward itself**. Take it out, and the answer changes. **Cook's distance** measures that pull.",
      why: "You don't want a company policy that rests on a single store.",
      ex: ["Ads seem to work brilliantly, but only because of the flagship store. Without it, the line is flat.", "One long-serving, underpaid employee reverses the link between tenure and pay.", "A single huge order makes one salesperson's method look like magic."],
      trap: "Influential doesn't mean wrong. Report the results with and without the case." },
    { id: "compare", title: "comparing models", sec: "9.4", is: ["Hierarchical regression", "ΔR²", "AIC", "BIC"], part: ["Likelihood-ratio test"], names: "model comparisons?|compar\\w+ models|r2 change",
      what: "It asks whether a new predictor **adds anything beyond what you already know**. ΔR² shows how much more is explained. AIC and BIC weigh fit against complexity: lower is better.",
      why: "Every extra survey question or data feed costs money. This tells you whether it earns its place.",
      ex: ["Store size and region explain 60% of sales. Adding weather brings 61%. Skip the weather subscription.", "Tenure and role explain 20% of performance. Adding training makes it 32%. Training matters on top of the rest.", "Model A has an AIC of 210, model B 225. A is the better bargain."],
      trap: "AIC means nothing on its own. It only compares models of the same outcome in the same data." },
    { id: "anova", title: "ANOVA", sec: "10.1", is: ["ANOVA", "One-way ANOVA", "Welch's ANOVA", "F ratio"], part: [], names: "(?:one[- ]way )?anovas?|analysis of variance|f[- ](?:tests?|ratios?|values?)",
      what: "It asks one question about three or more groups: **do any of their averages really differ?** It compares the gaps *between* groups with the ordinary differences *inside* them. That comparison is the **F ratio**.",
      why: "If people within every team differ wildly, a small gap between teams means nothing. If they're all alike, the same gap is news. And one overall test avoids the false alarms of many separate ones.",
      ex: ["Do five departments differ in engagement? Perhaps only one stands out, and you focus there.", "Three package designs tested in 60 stores: is there a winner, or are you about to pay for a coin toss?", "Four suppliers' delivery times average 5.1, 5.3, 5.0 and 5.2 days, and each varies by 2 days. Gaps that small are easily luck, so let price decide."],
      trap: "A significant result says *somebody* differs, not who. Post hoc tests tell you who." },
    { id: "levene", title: "Levene's test", sec: "10.1", is: ["Levene's test"], part: [], names: "levene'?s?(?: tests?)?|homogeneity of variances?|equal variances?",
      what: "It asks whether the groups are **equally spread out**. A small p says no.",
      why: "The classic t-test and ANOVA assume equal spread. And sometimes the spread *is* the finding.",
      ex: ["Two call centers both average 5 minutes, but one ranges from 1 to 20. The averages agree and the customers don't.", "Pay varies far more in Sales than in HR, because of commissions.", "A new machine fills bottles to the same average but with less variation. That's an improvement no comparison of averages would show."],
      trap: "Significant isn't a disaster. Just use the Welch version of the test." },
    { id: "posthoc", title: "a post hoc test", sec: "10.1", is: ["Post hoc test", "Tukey HSD", "Games-Howell", "Family-wise error"], part: [], names: "post[- ]?hoc(?: tests?)?|multiple (?:comparisons?|testing)|p[- ]hacking|tukey(?:'?s)?",
      what: "After ANOVA says \"somebody differs\", these tests compare **every pair** and tell you who, without raising the number of false alarms.",
      why: "Buy enough lottery tickets and one will win. Run enough tests and one will be \"significant\", even when nothing is going on.",
      ex: ["Five departments give ten pairs. Unprotected, you have about a 40% chance of at least one false alarm.", "Test 20 ad colors against the original, and one will probably \"win\" by luck. Teal isn't magic.", "ANOVA says the regions differ; the post hoc test shows it's only West against the rest."],
      trap: "If you try many comparisons, say how many. Reporting only the winner misleads people." },
    { id: "interaction", title: "an interaction", sec: "10.2", is: ["Interaction", "Factorial ANOVA", "Main effect", "Moderation"], part: ["Simple effect", "Simple slopes", "Factorial design", "Moderated mediation"], names: "moderat(?:or|ion|es?|ing)|interactions?(?: effects?)?|it depends",
      what: "It means **\"it depends\"**: the effect of one thing changes with another. The thing it depends on is called a **moderator**.",
      why: "Averages hide it. A program that helps half your people and hurts the other half looks like it does nothing.",
      ex: ["A discount lifts sales in big stores and does nothing in small ones. So discount in the big ones only.", "Remote work helps experienced staff and slows down new hires.", "A medicine works for adults but not for children. The \"average effect\" is useful to nobody."],
      trap: "If there's an interaction, don't report either effect on its own. Say for whom it works." },
    { id: "rm", title: "repeated measures", sec: "10.3", is: ["Repeated-measures ANOVA", "Mixed design"], part: ["Sphericity", "Mauchly's test", "Greenhouse-Geisser correction", "Split-plot design", "Growth model", "Diary study"], names: "repeated[- ]measures?|over time|longitudinal",
      what: "The **same people are measured three or more times**, and you ask whether their scores change.",
      why: "Change is how programs are judged. Following the same people shows real change, not just a different crowd in each survey.",
      ex: ["Engagement in January, June and December for the same staff: did the new policy last, or was it a honeymoon?", "Sales in the same stores before, during and after a campaign. The \"after\" tells you whether you only moved purchases forward.", "Remote and on-site staff over four quarters: do the two lines drift apart?"],
      trap: "Different people in each survey isn't repeated measures. Then you're comparing crowds, not change." },
    { id: "manova", title: "MANOVA", sec: "10.5", is: ["MANOVA", "Pillai's trace"], part: ["Box's M"], names: "manovas?",
      what: "It's ANOVA with **several outcomes at once**: do the groups differ on the whole package?",
      why: "Related outcomes tell one story. Testing each alone raises false alarms and can miss a pattern across them.",
      ex: ["Do three leadership styles differ on satisfaction, commitment and stress together?", "Do store formats differ on sales, returns and customer ratings as a set?", "Do two training programs differ on speed and accuracy? One may win on speed only by losing on accuracy."],
      trap: "A significant result still leaves the question of *which* outcome differs. Look at them one at a time afterward." },
    { id: "dummy", title: "a dummy variable", sec: "10.5", is: ["Dummy variable", "Reference group"], part: ["Effect coding", "Helmert coding", "Polynomial contrast"], names: "dummy cod\\w+|reference (?:group|level|category)|baseline",
      what: "It turns a category into 0s and 1s so a regression can use it. Each number is then **the difference from one chosen group**, the reference.",
      why: "Read it against the wrong group and you tell the wrong story. \"Hybrid: +0.3\" means nothing until you know \"compared with whom?\"",
      ex: ["On-site is the reference. Remote = +0.2 means remote staff score 0.2 higher *than on-site staff*.", "Four regions need three dummies. The fourth is the one all others are compared with.", "Choose the standard product as the reference, and each new version shows its gain over what you sell today."],
      trap: "Changing the reference changes the numbers but not the facts." },
    { id: "logistic", title: "logistic regression", sec: "11.1", is: ["Logistic regression", "Predicted probability", "Log-odds"], part: ["Events per predictor"], names: "logistic(?: regressions?)?|logit",
      what: "It predicts a **yes/no outcome**. For each case it gives a probability between 0 and 100%.",
      why: "The biggest business questions are yes or no: will they leave, pay, buy, click? A probability tells you where to spend your effort.",
      ex: ["This employee has a 35% chance of leaving; the average is 12%. Have a conversation now.", "A loan applicant has a 4% chance of default, so the bank can price the risk.", "Each extra support call goes with higher odds of cancelling. Two calls is your warning sign."],
      trap: "A 35% chance isn't a prediction that they will leave. Most people at 35% stay." },
    { id: "or", title: "an odds ratio", sec: "11.1", is: ["Odds ratio"], part: [], names: "odds(?: ratios?)?",
      what: "It says **how the odds change** when a predictor goes up by one. 1 means no change, 2 means the odds double, 0.5 means they're cut in half.",
      why: "It's the number you'll meet in nearly every paper with a yes/no outcome, and the one most often misreported in the news.",
      ex: ["Satisfaction, OR = 0.5: each extra point cuts the odds of leaving in half.", "Late delivery, OR = 3: the odds of a complaint are three times as high.", "Region, OR = 1.05 with an interval of 0.8 to 1.4: no convincing difference."],
      trap: "Odds aren't probabilities. If the chance goes from 50% to 67%, the odds have doubled but the chance hasn't." },
    { id: "classification", title: "sensitivity and specificity", sec: "11.2", is: ["Sensitivity", "Specificity", "Classification table", "Accuracy", "Cut-off"], part: ["Threshold"], names: "confusion matri\\w+|false alarms?|cut-?offs?",
      what: "**Sensitivity**: of those who really are a \"yes\", how many did you catch? **Specificity**: of the real \"no\" cases, how many did you leave alone?",
      why: "The two mistakes rarely cost the same. The statistics can't choose the balance for you; it's a business decision.",
      ex: ["Smoke alarm: very sensitive. It goes off for toast, and you accept that because missing a fire is worse.", "Spam filter: very specific. Better one spam message in the inbox than a contract in the trash.", "Only 5% of customers leave. A model that says \"nobody leaves\" is 95% accurate and completely useless."],
      trap: "Accuracy alone misleads when one outcome is rare. Always ask, \"how many did we miss?\"" },
    { id: "auc", title: "the AUC", sec: "11.2", is: ["AUC", "ROC curve"], part: [], names: "roc|c[- ]statistic",
      what: "Take one person who left and one who stayed. The AUC is the chance that the model **gives the leaver the higher risk**. 0.5 is a coin toss, 1 is perfect.",
      why: "It judges how well a model ranks people without fixing a cut-off first, so you can compare models fairly.",
      ex: ["AUC = .52: save your money, a coin is cheaper.", "AUC = .75: useful for deciding whom to call first, not for deciding anyone's fate.", "A vendor's churn score has .71, your simple model .70. The expensive one adds almost nothing."],
      trap: "A good AUC says the *ranking* is good, not that a \"30% risk\" is really 30%." },
    { id: "ordinalreg", title: "ordinal and multinomial regression", sec: "11.3", is: ["Ordinal logistic regression", "Multinomial logistic regression"], part: ["Proportional odds"], names: "ordinal regressions?|multinomial(?: regressions?)?",
      what: "They predict an outcome with **more than two categories**: ordinal when the categories have an order, multinomial when they don't.",
      why: "Life isn't always yes or no. Squeezing five ratings into \"high or low\" throws information away.",
      ex: ["Low, medium or high performance: ordinal.", "Which of three phone brands will they choose? Multinomial.", "Why did they leave: pay, manager or relocation? Different causes need different fixes."],
      trap: "Multinomial results are always \"compared with\" one category. Check which one." },
    { id: "poisson", title: "Poisson regression", sec: "11.4", is: ["Poisson regression", "Negative binomial regression", "Incidence rate ratio (IRR)", "Overdispersion"], part: ["Dispersion statistic"], names: "poisson|count(?: data| models?| outcomes?)|negative binomial|rate ratios?",
      what: "It predicts **how many times something happens**: 0, 1, 2, 3... The result is a **rate ratio**: 1.5 means 50% more events.",
      why: "Counts can't go below zero and are often bunched at 0 and 1. An ordinary line gets that wrong.",
      ex: ["Returns per week rise by 30% in promotion months (rate ratio 1.3). Staff the returns desk.", "Accidents per site: night shifts have a rate ratio of 1.8.", "Support tickets per customer: most have none and a few have fifty. That's *overdispersion*, so use the negative binomial."],
      trap: "Compare like with like. A site with twice the workers will have more accidents, even if it's just as safe." },
    { id: "lda", title: "discriminant analysis", sec: "11.5", is: ["Linear discriminant analysis", "Discriminant function"], part: ["Structure coefficient"], names: "discriminant analysis|lda",
      what: "It finds the **mix of measures that best separates known groups**, and then sorts new cases into them.",
      why: "It shows which measures really tell groups apart, and you'll meet it in older finance and marketing papers.",
      ex: ["Healthy and bankrupt firms, separated by a mix of financial ratios.", "Which measures best tell loyal customers from those who left?", "Sort new applicants into likely high and low performers, using last year's hires."],
      trap: "The groups must be known in advance. If you want to *discover* groups, that's cluster analysis." },
    { id: "cfa", title: "confirmatory factor analysis", sec: "12.1", is: ["Confirmatory factor analysis", "Measurement model"], part: ["Standardized loading", "Reflective vs formative constructs", "Rival model", "χ² test of fit", "χ² difference test"], names: "cfa",
      what: "You say in advance **which questions measure which idea**, and the test asks whether the data agree.",
      why: "Before you claim that trust drives loyalty, you have to show that you measured trust, and measured loyalty separately. Reviewers look here first.",
      ex: ["You claim ten items measure trust and loyalty. If a one-factor model fits just as well, you have one idea with two names.", "You use a published scale with a new workforce. CFA shows whether it still works there.", "One item fits poorly. Reading it again, you notice it asks two things at once."],
      trap: "A good fit means your model is *possible*, not that it's the only one." },
    { id: "fit", title: "model fit", sec: "12.1", is: ["CFI", "TLI", "RMSEA", "SRMR"], part: [], names: "(?:model )?fit(?: ind(?:ex|ices|exes))?|goodness of fit",
      what: "Fit indices say **how well your theory reproduces the patterns in the data**. CFI and TLI should be high (.95 is good). RMSEA and SRMR measure misfit, so they should be low.",
      why: "If the map doesn't match the city, don't use it to give directions. Path results from a badly fitting model can't be trusted.",
      ex: ["CFI = .97, RMSEA = .04, SRMR = .03: the theory and the data get along.", "CFI = .82, RMSEA = .12: something important is missing from the model.", "CFI = .96 but SRMR = .11: the indices disagree, so look closer before celebrating."],
      trap: "Don't keep adding arrows until the numbers look nice. That fits the noise." },
    { id: "ave", title: "convergent and discriminant validity", sec: "12.2", is: ["Convergent validity", "Discriminant validity", "AVE", "HTMT", "Fornell-Larcker criterion"], part: [], names: "ave|htmt",
      what: "**Convergent**: questions meant to measure the same thing agree. **Discriminant**: questions meant to measure different things don't agree *too* much.",
      why: "If two ideas can't be told apart, \"trust leads to satisfaction\" just means \"satisfaction leads to satisfaction\".",
      ex: ["AVE = .60 for trust: its questions share more signal than noise.", "HTMT = .95 between engagement and satisfaction: your staff see one thing, not two.", "HTMT = .55 between price and quality: customers clearly separate them, so you can study both."],
      trap: "Different names on the slides don't make two different constructs." },
    { id: "sem", title: "structural equation modeling", sec: "12.3", is: ["Structural equation modeling", "CB-SEM", "Path coefficient", "Structural model"], part: ["Endogenous construct", "Two-step approach"], names: "sem|path (?:models?|analysis)",
      what: "It tests a **whole theory at once**: several ideas, each measured by several questions, joined by arrows.",
      why: "Business theories are chains, not single links. SEM tests the chain and allows for the fact that surveys measure with error.",
      ex: ["Easy to use → useful → intention to use: the classic study of why people accept new technology.", "Service quality → satisfaction → loyalty. If the first arrow is weak, spend your money elsewhere.", "Good leadership → trust → staying in the job."],
      trap: "The arrows come from your theory. The software doesn't discover causes, and reversed arrows can fit equally well." },
    { id: "pls", title: "PLS-SEM", sec: "12.4", is: ["PLS-SEM"], part: ["Outer loading", "Q²"], names: "pls|partial least squares",
      what: "It's a version of SEM built for **prediction**: it looks for the paths that best explain the outcome.",
      why: "Many information systems and marketing papers use it, so you need to know what it can and can't claim.",
      ex: ["Which of six service features best predicts customer loyalty?", "A complex new model with few earlier studies behind it.", "An index built from separate parts, such as \"company reputation\" made from price, ethics and quality."],
      trap: "\"We had a small sample\" isn't a good reason on its own. Weak data stay weak." },
    { id: "cluster", title: "cluster analysis", sec: "12.5", is: ["Cluster analysis", "K-means", "Hierarchical clustering", "Cluster profile"], part: ["Silhouette", "Elbow plot", "Dendrogram", "Profile"], names: "cluster(?:s|ing)?|segment(?:s|ation)?",
      what: "It sorts cases into groups so that **those in a group are alike and the groups differ**. Nobody tells it the groups in advance.",
      why: "One message for everyone suits no one. Segments let you treat different people differently.",
      ex: ["Shoppers fall into bargain hunters, loyal regulars and once-a-year gift buyers. Each needs a different email.", "Employees: new and eager, experienced and bored, content. Only one of these is about to quit.", "Stores grouped by size and traffic, so that you compare each with its real peers."],
      trap: "The method *always* finds clusters, even in random data. Ask whether the groups make sense and lead to different actions." },
    { id: "bootstrap", title: "the bootstrap", sec: "13.2", is: ["Bootstrap"], part: ["Resampling with replacement", "Seed"], names: "bootstrapp\\w+|resampling",
      what: "The computer draws thousands of **new samples from your own data** and sees how much the answer moves. That movement shows how sure you can be.",
      why: "It works where the textbook formulas don't: medians, skewed data, indirect effects.",
      ex: ["Median spending is $48. Across 5,000 resamples it runs from $44 to $53. There's your interval.", "The effect of training *through* confidence has no neat formula, so mediation studies bootstrap it.", "You have 60 skewed repair costs and want an honest range for the average."],
      trap: "It can't create information. Resampling a biased sample gives you a very precise wrong answer." },
    { id: "robust", title: "robust statistics", sec: "13.3", is: ["Robust statistics", "Trimmed mean", "Robust regression"], part: ["M-estimator", "Yuen's test", "Robustness check"], names: "robust(?:ness)?",
      what: "These are methods that **don't let a few extreme cases take over**. A trimmed mean, for example, drops the highest and lowest values before averaging.",
      why: "If your conclusion disappears when three people are left out, you want to know that before the board does.",
      ex: ["In diving and skating, extreme judges' scores are dropped. That's a trimmed mean.", "Average pay with the executives is $57,000; the 20% trimmed mean is $52,000. Most people live in the second world.", "You run the analysis twice, with and without the biggest customer, and get the same answer. Now you can sleep."],
      trap: "Trimming follows a rule set in advance. It's not permission to drop the cases you dislike." },
    { id: "bayes", title: "Bayesian statistics", sec: "13.4", is: ["Bayes factor", "Prior", "Posterior", "Credible interval", "BF₁₀", "BF₀₁"], part: [], names: "bayes(?:ian)?(?: statistics| thinking| analysis)?",
      what: "You start with what you believed (**prior**), add the data, and end with an **updated belief** (**posterior**). The **Bayes factor** says how much the data favor one explanation over another.",
      why: "It's how people really think, and it can do something a p-value can't: give evidence *for* no difference.",
      ex: ["The forecast said 20% chance of rain. You see black clouds and take the umbrella. You've just updated a prior.", "BF₁₀ = 12: the data are 12 times more likely if the program works than if it doesn't.", "BF₀₁ = 8 for remote against on-site: good evidence that they really are about equal."],
      trap: "The starting belief matters, above all with little data. Say what it was." },
    { id: "charts", title: "honest charts", sec: "14.1", is: ["Truncated axis", "Dual axis", "Chart purpose"], part: ["Overplotting", "Jitter", "Small multiples", "Funnel plot", "Control limits", "False precision"], names: "charts?|graphs?|data visuali[sz]ation|visuals?",
      what: "A chart should make the reader see **what is really in the data**: the right size of a difference, and how sure you are.",
      why: "Executives often see only the chart. If it exaggerates, they'll decide on the exaggeration.",
      ex: ["Bars that start at 95 make 96 and 98 look like a landslide. Start them at 0 and it's a tie.", "Two lines on two different axes can be made to \"follow\" each other, whatever they measure.", "A bar for each average hides the people. Show the points, and the \"big gap\" may be three unusual cases."],
      trap: "Ask of every chart: where does the axis start, and what was left out?" },
    { id: "reporting", title: "presenting results", sec: "14.4", is: ["Answer-first (pyramid) structure", "Message-first design", "Executive translation"], part: ["Table 1", "APA table", "Panel"], names: "present(?:ing|ations?)?|executives?",
      what: "It means saying **what you found and what to do about it** first, and keeping the statistics as support.",
      why: "A perfect analysis that nobody understands changes nothing.",
      ex: ["Not \"b = −0.63, p < .001\" but \"happier employees are much less likely to leave\".", "Not \"OR = 0.5\" but \"raising satisfaction from 2 to 4 takes the risk of leaving from 30% to about 10%\".", "Slide title: \"Fix delivery first: it drives 6 in 10 complaints\", not \"Complaint analysis\"."],
      trap: "Simple isn't the same as overconfident. Keep the uncertainty, in plain words." },
    { id: "rct", title: "a randomized experiment", sec: "15.1", is: ["Randomized controlled trial", "Randomization", "A/B test"], part: ["Blocking", "Randomized block design", "Cluster-randomized trial", "Stepped-wedge design"], names: "experiments?|control groups?|random assignment|a\\/?b test(?:s|ing)?",
      what: "**Chance decides** who gets the new thing and who doesn't. So the groups are alike in everything else, even in things you never thought of.",
      why: "It's the cleanest way to say \"this *caused* that\". No statistical trick on ordinary data is quite as convincing.",
      ex: ["Half the visitors see a green button and half a blue one. Any lasting gap in clicks comes from the color.", "20 of 40 stores, drawn at random, get the new layout for three months.", "Volunteers take the training and do better. Not random: maybe they were simply the keen ones."],
      trap: "Random *assignment* lets you claim a cause. Random *sampling* lets you generalize. They're not the same." },
    { id: "quasi", title: "a quasi-experiment", sec: "15.1", is: ["Quasi-experiment", "Regression to the mean"], part: [], names: "natural experiments?|regress(?:ion|es) to the mean",
      what: "You compare groups that **weren't formed by chance**. One trap here is **regression to the mean**: extreme results drift back toward normal by themselves.",
      why: "In real companies you often can't randomize. Then you need to know which other explanations are still on the table.",
      ex: ["Minnesota gets the new policy, Wisconsin doesn't. Compare the *changes* in both, not just the end results.", "You coach the ten worst stores and they improve. The worst usually bounce back a little, coach or no coach.", "The salesperson of the month does worse next month. It isn't a curse; it was partly a lucky month."],
      trap: "Whenever people are picked *because* they were extreme, expect improvement or decline without any cause." },
    { id: "mediation", title: "mediation", sec: "15.2", is: ["Mediation", "Mediator", "Indirect effect", "Total and direct effect", "Direct effect"], part: [], names: "mediat(?:es?|ing|ed)|mechanism",
      what: "It explains **how** an effect works: X changes M, and M changes Y. The thing in the middle is the **mediator**.",
      why: "If you know the mechanism, you can strengthen it, or find a cheaper way to reach the same middle step.",
      ex: ["Training → confidence → performance. Then a mentor who builds confidence might work as well as a course.", "Remote work → less commuting → more satisfaction. If the commute is the reason, flexible hours may help too.", "Ads → awareness → sales. If awareness rises but sales don't, the problem is further down the chain."],
      trap: "Mediation answers *how*, moderation answers *for whom*. And with a one-time survey, the order of the chain is your assumption." },
    { id: "multilevel", title: "a multilevel model", sec: "15.3", is: ["Multilevel model", "Nesting", "ICC"], part: ["Random intercept", "Random slope"], names: "nested|hierarchical(?: linear)? models?|mixed(?:[- ]effects?)? models?|hlm",
      what: "It's for data that come **in groups**: employees in stores, students in classes, purchases by the same customer. The **ICC** says how alike the members of a group are.",
      why: "Ten people from one team aren't ten independent opinions. They share a boss, a kitchen and the gossip. Ignore that, and you're far too sure of your result.",
      ex: ["500 employees in 10 stores. For a store-level policy, you really have closer to 10 cases than 500.", "ICC = .20 for satisfaction: 20% of the differences are about *which store* you work in. So look at the stores, too.", "Big stores advertise more and sell more. Does sales rise when *a given store* advertises more? Only this model separates the two."],
      trap: "A relationship between groups can differ from the one inside them, or even reverse." },
    { id: "overfitting", title: "overfitting", sec: "15.4", is: ["Overfitting", "Holdout sample", "Holdout validation"], part: [], names: "overfit(?:s|ted)?|cross-?validation|holdout",
      what: "The model has **memorized the past instead of learning from it**. It's brilliant on old data and poor on new ones.",
      why: "You don't get paid for predicting last year. Testing on data the model has never seen shows what it's worth.",
      ex: ["A student memorizes last year's exam answers, then the questions change.", "A sales forecast explains 98% of last year and misses this year completely.", "You build the churn model on 70% of customers and test it on the other 30%. The second number is the honest one."],
      trap: "A more complex model always looks better on the data it was built with. That proves nothing." },
    { id: "replication", title: "replication and preregistration", sec: "15.4", is: ["Preregistration", "Replication", "Confirmatory vs exploratory", "Reproducibility"], part: ["Response-rate inflation"], names: "pre-?regist\\w+|replicat\\w+|reproducib\\w+",
      what: "**Replication**: does it happen again with new data? **Preregistration**: you write down your plan *before* you see the results.",
      why: "If you shoot first and draw the target around the hole, you always hit the bull's-eye. Writing down the plan stops that.",
      ex: ["A pilot in one city works. Before the national launch, you repeat it in two others.", "The plan says \"main outcome: sales\". Sales didn't move, but clicks did. An honest report says so.", "A colleague runs your file and gets the same table. That's reproducibility, and it's the bare minimum."],
      trap: "Exploring is fine. Just don't present something you stumbled on as something you predicted." }
  ].map(i => ({ ...i, re: new RegExp(`(?<![\\p{L}\\p{N}'])(?:${i.names})(?![\\p{L}\\p{N}])`, "giu") }));

  const byId = Object.fromEntries(IDEAS.map(i => [i.id, i]));
  const ofTerm = new Map();
  for (const i of IDEAS) { for (const t of i.is) ofTerm.set(t, { idea: i, own: true }); }
  for (const i of IDEAS) for (const t of i.part) if (!ofTerm.has(t)) ofTerm.set(t, { idea: i, own: false });

  /* ids used by the test finder and by the results reader (p = .03, VIF = 7) */
  const SAME = { descriptives: "center", meanci: "ci", measure: "scale", missingcode: "cleaning", recode: "cleaning", log: "normcheck", normality: "normcheck", boxplot: "outlier", scatter: "correlation", binomial: "proportion", gof: "proportion", twoprop: "proportion", onet: "ttest", indt: "ttest", pairedt: "paired", mannwhitney: "rank", kruskal: "rank", reverse: "scalescore", compute: "scalescore", linreg: "regression", regassume: "assumptions", hierreg: "compare", factorial: "interaction", moderation: "interaction", rmanova: "rm", multinom: "ordinalreg", mixed: "multilevel", export: "reporting",
    p: "pvalue", d: "effect", eta: "effect", f2: "effect", r: "correlation", alpha: "reliability", omega: "reliability", v: "chisq", skew: "skew", z: "zscore", cfi: "fit", rmsea: "fit", srmr: "fit", htmt: "ave", ave: "ave", loading: "efa", kmo: "efa", icc: "multilevel", bf10: "bayes", bf01: "bayes", dispersion: "poisson", dw: "assumptions", irr: "poisson", cr: "reliability" };
  const idea = id => byId[id] || byId[SAME[id]] || null;

  const norm = s => s.replace(/[’‘]/g, "'").replace(/[−–‐‑]/g, "-").replace(/\s+/g, " ").trim();
  const plain = s => norm(s).toLowerCase().replace(/²/g, "2");
  // the idea a piece of text is about: the longest name wins; ties go to the idea's own names
  function find(text, terms = []) {
    // "What does VIF mean?" is not about the mean
    const t = norm(text).replace(/\b(does|do|did|that|it|this|values?)\b([^?.,;]*?)\bmeans?\b(?=\s*(?:[?.!,;]|$)|\s+(?:for|that|if|when|in|here|by|exactly|really)\b)/gi, (m, a, b) => `${a}${b}    `);
    const hits = [];
    for (const i of IDEAS) for (const m of t.matchAll(i.re)) hits.push({ idea: i, at: m.index, len: m[0].trim().length, own: true });
    for (const e of terms) {
      const o = ofTerm.get(e.t); if (!o) continue;
      const len = Math.max(0, ...[e.t, ...e.a].filter(n => plain(t).includes(plain(n))).map(n => n.length));
      hits.push({ ...o, term: e, at: Math.max(0, plain(text).indexOf(plain(e.t))), len: o.own ? len : len + .5 });
    }
    hits.sort((a, b) => b.len - a.len);
    return hits.filter((h, n) => hits.findIndex(x => x.idea === h.idea) === n);
  }

  const link = s => `{{learn:${s}}}`;
  const bullets = a => a.map(x => `- ${x}`).join("\n");
  const cap = s => s[0].toUpperCase() + s.slice(1);
  const bare = i => i.title.replace(/^(?:an?|the) /, "");
  const SPLIT = "\u0001";
  // buttons under an answer
  const more = i => `${SPLIT}Questions from the book about ${bare(i)}`;
  const ask = id => { const i = idea(id); return i ? `${SPLIT}Explain ${bare(i)}` : ""; };

  // stories about an idea (tools/stories.txt); the ones mainly about it come first
  const STORIES = window.PUStories || [];
  const storiesOf = i => STORIES.filter(s => s.ideas.includes(i.id)).sort((a, b) => (b.ideas[0] === i.id) - (a.ideas[0] === i.id));
  const tell = s => `**${s.t}**\n\n${s.p.join("\n\n")}\n\n**Remember:** ${s.k}`;
  const another = i => storiesOf(i).length > 1 ? `${SPLIT}Another story about ${i.title}` : "";
  const nextStory = (i, past) => { const all = storiesOf(i); return all[all.findLastIndex(s => past.includes(s.t)) + 1]; };
  const story = (i, s) => `Here's a story about **${i.title}**.\n\n${tell(s)}\n\n${link(s.sec)}${another(i)}${SPLIT}Explain ${bare(i)}`;

  /* "full" (what is it?), "why" (why does it matter?), "example" (give me examples) */
  function show(i, mode, term) {
    const ex = `**${mode === "example" ? `Examples of ${i.title}` : "Examples"}** (made-up numbers):\n${bullets(i.ex)}`;
    const why = `**Why it matters.** ${i.why}`, trap = `**Easy to get wrong:** ${i.trap}`;
    const what = term ? `**${term.t}.** ${term.d}\n\nIt belongs to the bigger idea of **${bare(i)}**. ${i.what}` : `**${cap(bare(i))}.** ${i.what}`;
    const s = storiesOf(i)[0], tale = s ? [tell(s)] : [];
    const order = mode === "why" ? [why, ...tale, ex, what, trap] : mode === "example" ? [...tale, ex, what, why, trap] : [what, ...tale, why, ex, trap];
    return order.join("\n\n") + "\n\n" + link(i.sec) + another(i) + more(i);
  }

  const WHY = /\bwhy (?:is|are|does|do|should|would|must|bother|use|run|check|report|we|i|learn|study|not)\b|\bwhy\?*$|\b(?:matters?|importan(?:t|ce)|the point of|purpose of|so what|who cares|useful|care about)\b/i;
  const EX = /\bexamples?\b|\bfor instance\b|\breal[- ](?:life|world)\b|\bscenarios?\b|\bin practice\b/i;
  const STORY = /\b(?:story|stories|analogy|analogies|metaphor|anecdote)\b/i;
  const WHAT = /^(?:so |and |ok(?:ay)?,? |please |hi,? |can you |could you )*(?:what(?:'s| is| are| does| do| was|s)|explain|define|describe|tell me|how (?:do|can|should|would) (?:i|you|we) (?:interpret|read|understand)|interpret|help me understand|i (?:don'?t|do not) (?:understand|get)|when (?:do|would|should|can) (?:i|we|you)|meaning of|teach me)\b|\b(?:in (?:plain|simple) (?:english|words|terms)|mean\?*$|means\?*$|like i'?m (?:five|5))/i;
  const COMPARE = /\b(?:differ(?:s|ent|ence|ences)?|versus|vs\.?|compared? (?:to|with)|or)\b/i;
  const IT = /\b(?:it|this|that|they|them|these|those|one)\b/i;

  function fromBook(i, bookQuestions) {
    const x = bookQuestions(i.sec);
    return x.length ? `Situations from the book that call for **${i.title}**:\n\n${bullets(x)}\n\nThey're in {{section:${i.sec}}}. Can you think of one from your own workplace?` : null;
  }

  function answer(question, terms, past, bookQuestions) {
    const q = norm(question);
    const book = /^questions from the book about (.+)$/i.exec(q);
    const bareWord = q.replace(/[?!.]+$/, "").split(" ").length <= 4;
    const mode = book ? "book" : STORY.test(q) || (/^(?:another|one more)(?: one)?(?: please)?[.!?]*$/i.test(q) && /story about \*\*/.test(past)) ? "story" : EX.test(q) ? "example" : WHY.test(q) && !/^(?:what (?:is|are)|what's|explain)\b.*\band\b/i.test(q) ? "why" : WHAT.test(q) || bareWord || COMPARE.test(q) ? "full" : null;
    if (!mode) return null;
    let hits = find(book ? book[1] : q, terms);
    if (mode === "story" && !hits.length && /^(?:another|one more)(?: one)?(?: please)?[.!?]*$|^(?:(?:(?:please|can you|could you) )?(?:tell|give) me )?(?:a|another|one more) (?:\w+ )?story(?: please| about (?:statistics|stats|data))?[.!?]*$/i.test(q)) {
      const i = past && topic(past), s = i ? nextStory(i, past) : STORIES[Math.floor(Math.random() * STORIES.length)];
      if (s) return story(i || idea(s.ideas[0]), s);
    }
    // "Why does it matter?" is about the last thing we discussed
    if (!hits.length && past && (IT.test(q) || EX.test(q) || STORY.test(q) || /^why\b/i.test(q))) {
      const i = topic(past); if (i) hits = [{ idea: i, own: true }];
      // asked for examples again: another story, then the book's own questions
      const s = i && mode === "example" && nextStory(i, past);
      if (s && storiesOf(i).some(x => past.includes(x.t))) return story(i, s);
      if (i && mode === "example" && (past.includes(i.ex[0]) || storiesOf(i).some(x => past.includes(x.t)))) return fromBook(i, bookQuestions) || show(i, mode);
    }
    if (!hits.length) return null;
    // "χ² difference test" is a name, not a comparison
    const name = hits[0].term && [hits[0].term.t, ...hits[0].term.a].filter(n => plain(q).includes(plain(n))).sort((a, b) => b.length - a.length)[0];
    const rest = name ? plain(q).replace(plain(name), " ") : q;
    if (mode !== "book" && mode !== "story" && COMPARE.test(rest) && hits.length > 1) {
      const two = hits.slice(0, 2).sort((a, b) => a.at - b.at);
      return "They answer different questions.\n\n" + two.map(h => `**${cap(bare(h.idea))}.** ${h.idea.what} *For example:* ${h.idea.ex[0]}`).join("\n\n") + `\n\nMore in {{section:${two[0].idea.sec}}}${two[1].idea.sec === two[0].idea.sec ? "" : ` and {{section:${two[1].idea.sec}}}`}.` + two.map(h => `${SPLIT}Explain ${bare(h.idea)}`).join("");
    }
    const h = hits[0], i = h.idea;
    if (mode === "story") { const s = nextStory(i, past); return s ? story(i, s) : fromBook(i, bookQuestions) || show(i, "example"); }
    if (mode === "book") return fromBook(i, bookQuestions) || show(i, "example");
    // the examples were just shown: give the reason with the book's situations instead
    const seen = mode === "why" && past && past.includes(i.ex[0]) && fromBook(i, bookQuestions);
    if (seen) return `**Why it matters.** ${i.why}\n\n${seen}`;
    return show(i, mode, h.own ? null : h.term);
  }

  /* what an earlier question and answer were about */
  function topic(past) {
    const [q, ...a] = past.split("\n");
    const known = find(q)[0]; if (known) return known.idea;
    const bold = a.join("\n").match(/\*\*([^*]+)\*\*/g) || [];
    for (const b of bold.slice(0, 3)) { const s = b.replace(/\*/g, "").replace(/\.$/, "").toLowerCase(), i = IDEAS.find(i => [i.title, bare(i)].some(n => n.toLowerCase() === s)) || find(s)[0]?.idea; if (i) return i; }
    return null;
  }

  window.PUIdeas = { answer, find, topic, idea, ask, storiesOf, IDEAS, SAME };
})();
