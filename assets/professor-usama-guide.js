/* Professor Usama: more prepared answers.
   howTo()      points to the guided video and section; gives the jamovi clicks when asked for them
   chooseTest() names a test from a description of the data
   interval()   reads a confidence interval; sampleSize() judges or plans a sample
   advice()     common "why" and "what now" questions
   Every **menu name** in STEPS must appear in the section it cites: tools/test_professor_usama.js checks this. */
(function () {
  "use strict";

  const norm = s => s.replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/[−–‐‑]/g, "-").replace(/²/g, "2").replace(/χ/g, "chi").replace(/\s+/g, " ").trim();

  /* ---------- jamovi steps. sec = section of the book; video = section of the guided video ---------- */
  const STEPS = [
    { id: "descriptives", title: "descriptive statistics", sec: "2.1", names: "descriptives?(?: statistics)?|(?:the )?(?:mean|average|median|mode)s?(?: and (?:median|mean|sd))?|summary statistics", steps: [
      "**Analyses → Exploration → Descriptives.** Move your variables into **Variables**.",
      "Open **Statistics** and, under **Central Tendency**, tick **Mean** and **Median**. Standard deviation is in the same place, under *Dispersion*.",
      "To get the numbers for each group, move the grouping variable into *Split by*."] },
    { id: "spread", title: "standard deviation, IQR and percentiles", sec: "2.2", names: "standard deviations?|sd|variances?|iqr|quartiles?|percentiles?|deciles?|range", steps: [
      "Open **Descriptives** (*Exploration* menu), move your variable in, and open **Statistics**.",
      "Under **Dispersion**, tick **Std. deviation**, **Variance**, **Range** or **IQR**. Under **Percentile Values**, tick **Percentiles**; 25, 50 and 75 give the quartiles.",
      "Move a grouping variable into **Split by** to compare groups."] },
    { id: "frequency", title: "a frequency table and bar chart", sec: "1.3", names: "frequency tables?|frequenc(?:y|ies)|bar (?:chart|plot|graph)s?|counts? and percentages?", steps: [
      "**Analyses → Exploration → Descriptives.** Move your categorical variable into **Variables**.",
      "Tick **Frequency tables**, below the variable list.",
      "Under **Plots**, tick **Bar plot**."] },
    { id: "histogram", title: "a histogram", sec: "1.4", names: "histograms?|density(?: plot| curve)?|distribution", steps: [
      "**Analyses → Exploration → Descriptives.** Move your numeric variable into **Variables**.",
      "Under **Plots**, tick **Histogram** and, if you like, **Density**."] },
    { id: "boxplot", title: "a box plot and an outlier check", sec: "3.3", names: "box ?plots?|outliers?", steps: [
      "**Exploration → Descriptives** with your numeric variable.",
      "Under **Plots**, tick **Box plot** and **Data** to see every point. Tick **Label outliers** to see the row numbers.",
      "Points beyond the whiskers are outliers by the IQR rule. Look each one up before you decide anything."] },
    { id: "scatter", title: "a scatter plot", sec: "14.1", names: "scatter ?(?:plot|graph|chart)s?", steps: [
      "**Exploration → Scatterplot**, under the *scatr* heading (install the scatr module first).",
      "Put one variable in **X-Axis** and the other in **Y-Axis**.",
      "Under **Regression Line**, choose **Linear**."] },
    { id: "meanci", title: "a confidence interval for a mean", sec: "2.3", names: "confidence intervals?(?: for (?:a|the) mean)?|standard errors?(?: of the mean)?", steps: [
      "In **Descriptives** (*Exploration* menu), move your variable in and open **Statistics**.",
      "Tick **Confidence interval for Mean** and **Std. error of Mean**. It gives 95% unless you change it."] },
    { id: "measure", title: "the measure type and value labels", sec: "1.2", names: "measure types?|measurement levels?|(?:value )?labels?|variable setup|(?:nominal|ordinal|continuous) (?:variable|type)", steps: [
      "Double-click the column header to open **Setup**.",
      "Set **Measure type** to **Nominal**, **Ordinal**, *Continuous* or **ID**.",
      "In the **Levels** box, type a label for each code, such as 0 = No and 1 = Yes, and drag ordinal levels into order."] },
    { id: "recode", title: "recoding a variable", sec: "3.1", names: "recod\\w*|transform(?: a)? variables?|combine categor\\w+|merge categor\\w+", steps: [
      "Select the column, then **Data → Transform**, and name the new variable.",
      "Under **using transform**, choose **Create New Transform**.",
      "Add one rule per change, such as `if $source == \"sales\" use \"Sales\"`, and end with `else use $source`."] },
    { id: "missingcode", title: "declaring a missing-value code", sec: "3.1", names: "missing (?:value )?codes?|999s?|declare missing", steps: [
      "Double-click the column header to open **Setup**.",
      "Click the **Missing values** box, then **Add Missing Value**, and type a rule such as `== 999`.",
      "Check the maximum in Descriptives afterwards: the code should be gone."] },
    { id: "missing", title: "counting missing values", sec: "3.2", names: "missing (?:data|values?)", steps: [
      "**Exploration → Descriptives** with all your key variables.",
      "In **Statistics**, tick **N** and **Missing**.",
      "Write down how many are missing for each variable and how you handled them."] },
    { id: "zscore", title: "z-scores", sec: "3.4", names: "z[- ]?scores?|standardi[sz]e(?:d)?(?: (?:a )?variables?| scores?)?", steps: [
      "**Data → Compute**, and name the new variable.",
      "Type the formula `Z(your_variable)`, with your own column name inside the brackets."] },
    { id: "log", title: "a log transformation", sec: "3.5", names: "log(?:arithm)?(?:ic)?[- ]?(?:transform\\w*|scale)?|ln", steps: [
      "**Data → Compute**, and name the new variable.",
      "Type `LN(your_variable)`. The values must all be above zero.",
      "Check the new variable's histogram or Q-Q plot the same way as the original."] },
    { id: "normality", title: "a normality check", sec: "3.5", names: "normality(?: tests?| checks?)?|shapiro(?:[- ]wilk)?(?: tests?)?|q-?q(?: plots?)?|normal(?:ly)? distribut\\w+|skewness|kurtosis", steps: [
      "**Exploration → Descriptives** with your numeric variable.",
      "In **Statistics**, tick **Skewness** and **Kurtosis** under **Distribution**, and **Shapiro-Wilk** under **Normality**.",
      "Under **Plots**, tick **Q-Q**. Trust the plot more than the test when your sample is large."] },
    { id: "correlation", title: "a correlation", sec: "4.2", names: "(?:pearson'?s?|spearman'?s?|kendall'?s?)(?: r| rho| tau)?(?: correlations?)?|correlations?(?: matrix| analysis| test)?|correlate", apa: "*r*(N − 2) = .xx, 95% CI [.xx, .xx], *p* = .xxx", steps: [
      "**Analyses → Regression → Correlation Matrix.** Move your numeric variables into the box.",
      "Under **Correlation Coefficients**, tick **Pearson**. Add **Spearman** if the data are ranks, skewed or curved but steady.",
      "Under **Additional Options**, tick **Report significance** and **Confidence intervals**.",
      "Look at a scatter plot too, because one odd point can fake or hide a correlation."] },
    { id: "chisq", title: "a chi-square test of association", sec: "4.3", names: "(?:chi|x)[- ]?squared?(?: tests?)?(?: of (?:association|independence))?|chi2|contingency tables?|cross-?tab\\w*|cramer'?s? v", apa: "χ²(df, *N* = xxx) = x.xx, *p* = .xxx, *V* = .xx", steps: [
      "Make sure both variables are **Nominal**.",
      "**Analyses → Frequencies → Independent Samples (χ² test of association).** Put one variable in **Rows** and the other in **Columns**.",
      "Under **Statistics**, keep **χ²** and tick **Phi and Cramer’s V**.",
      "Under **Cells**, tick **Expected** counts and **Row** percentages. If expected counts are very small, use Fisher's exact test."] },
    { id: "binomial", title: "a binomial test (one rate against a benchmark)", sec: "4.4", names: "binomial tests?|(?:one|single)[- ](?:sample )?proportion(?: test)?", steps: [
      "**Analyses → Frequencies → 2 Outcomes (Binomial test).** Move your yes/no variable into the box.",
      "Set **Test value** to the benchmark as a proportion, such as 0.15 for 15%.",
      "Tick **Confidence intervals**."] },
    { id: "gof", title: "a chi-square goodness-of-fit test", sec: "4.4", names: "goodness[- ]of[- ]fit(?: tests?)?|(?:chi[- ]?squared? )goodness[- ]of[- ]fit(?: tests?)?", steps: [
      "**Analyses → Frequencies → N Outcomes (χ² goodness of fit).** Move your categorical variable into **Variable**.",
      "Tick **Expected counts**. Keep the expected proportions equal, or type in your own."] },
    { id: "twoprop", title: "a comparison of two proportions", sec: "4.4", names: "(?:two|2)[- ](?:sample )?proportions?(?: tests?)?|difference in proportions|compare (?:two )?(?:proportions|rates|percentages)", steps: [
      "**Analyses → Frequencies → Independent Samples**, with the groups in **Rows** and the yes/no outcome in **Columns**.",
      "Under **Cells**, tick **Row** percentages.",
      "Under **Comparative Measures**, tick **Difference in proportions**."] },
    { id: "onet", title: "a one-sample t-test", sec: "4.5", names: "(?:one|single|1)[- ]samples? t[- ]?tests?", apa: "*t*(df) = x.xx, *p* = .xxx, *d* = x.xx", steps: [
      "**Analyses → T-Tests → One Sample T-Test.** Move your numeric variable into **Dependent Variables**.",
      "Set **Test value** to the target you are comparing with.",
      "Tick **Student’s**, and **Wilcoxon rank** if the data are clearly skewed.",
      "Under **Additional Statistics**, tick **Mean difference**, **Confidence interval** and **Effect size**."] },
    { id: "indt", title: "an independent-samples t-test", sec: "4.5", names: "(?:independent|unpaired|two)[- ](?:samples? |groups? )?t[- ]?tests?|welch(?:'?s)?(?: t[- ]?tests?)?|student'?s? t[- ]?tests?|t[- ]?tests?", apa: "Welch's *t*(df) = x.xx, *p* = .xxx, mean difference = x.xx, 95% CI [x.xx, x.xx], *d* = x.xx", steps: [
      "**Analyses → T-Tests → Independent Samples T-Test.** Put the numeric outcome in **Dependent Variables** and the two groups in **Grouping Variable**.",
      "Tick **Welch’s**. Add **Mann-Whitney U** if the data are clearly skewed or ordinal.",
      "Under **Additional Statistics**, tick **Mean difference**, **Confidence interval**, **Effect size** and **Descriptives**.",
      "Under **Assumption Checks**, tick **Homogeneity test** and **Normality test**."] },
    { id: "mannwhitney", title: "a Mann-Whitney U test", sec: "4.5", names: "mann[- ]?whitney(?:[- ]u)?(?: tests?)?|(?:wilcoxon )?rank[- ]sum(?: tests?)?", steps: [
      "**Analyses → T-Tests → Independent Samples T-Test.** Put the outcome in **Dependent Variables** and the two groups in **Grouping Variable**.",
      "Tick **Mann-Whitney U**, and under **Additional Statistics** tick **Effect size** and **Descriptives**.",
      "Report the medians next to it."] },
    { id: "pairedt", title: "a paired-samples t-test", sec: "4.5", names: "paired(?:[- ]samples?)?(?: t[- ]?tests?)?|dependent(?:[- ]samples?)? t[- ]?tests?|wilcoxon(?: signed[- ]ranks?)?(?: tests?)?|before[- ](?:and|&)[- ]after(?: tests?)?", apa: "*t*(N − 1) = x.xx, *p* = .xxx, mean change = x.xx, 95% CI [x.xx, x.xx], *d* = x.xx", steps: [
      "Each person needs one row, with the two measurements in two columns.",
      "**Analyses → T-Tests → Paired Samples T-Test.** Move the two columns into **Paired Variables** as one pair.",
      "Tick **Student’s**, and **Wilcoxon rank** as the back-up. Add **Mean difference** and **Confidence interval**."] },
    { id: "mcnemar", title: "McNemar's test", sec: "4.6", names: "mcnemar'?s?(?: tests?)?", steps: [
      "**Analyses → Frequencies → Paired Samples (McNemar test).** Put the *before* answer in **Rows** and the *after* answer in **Columns**.",
      "Under **Percentages**, tick **Row** and **Column**."] },
    { id: "power", title: "a power analysis", sec: "5.2", names: "(?:a[- ]?priori )?power(?: analysis| calculation)?|sample[- ]sizes?(?: calculation| planning)?|jpower|g\\*?power", steps: [
      "Install the **jpower** module first. Then **Analyses → Power → Independent Samples T-Test**.",
      "Set **Calculate** to **N per group**.",
      "Type the smallest effect that would matter in **Minimally-interesting effect size (δ)**, 0.8 in **Minimum desired power**, and 0.05 for **α**.",
      "For the same people measured twice, use **Analyses → Power → Paired Samples T-Test**."] },
    { id: "reliability", title: "a reliability analysis (Cronbach's α)", sec: "6.1", names: "(?:cronbach'?s? )?alpha|cronbach'?s?|reliabilit(?:y|ies)(?: analysis| tests?)?|(?:mcdonald'?s? )?omega|internal consistency", apa: "The scale was reliable (α = .xx, ω = .xx).", steps: [
      "**Analyses → Factor → Reliability Analysis.** Move the items of *one* scale into **Items**.",
      "Under **Scale Statistics**, tick **Cronbach's α** and **McDonald's ω**.",
      "Under **Item Statistics**, tick **Cronbach's α (if item is dropped)** and **Item-rest correlation**.",
      "If an item is worded the other way around, move it into **Reverse Scaled Items**.",
      "Under **Save**, tick **Mean score** to add the scale score to your data."] },
    { id: "reverse", title: "reverse-scoring an item", sec: "7.1", names: "revers\\w+(?:[- ](?:scor\\w+|cod\\w+|word\\w+))?(?: an?)?(?: items?)?", steps: [
      "**Data → Compute**, and name the new variable.",
      "Type *highest + lowest − item*. For a 1–5 scale that is `6 - item`; for a 1–7 scale, `8 - item`.",
      "Use the new column in every analysis of the scale."] },
    { id: "pca", title: "a principal component analysis", sec: "7.1", names: "pca|principal components?(?: analysis)?", steps: [
      "**Analyses → Factor → Principal Component Analysis.** Move your items into **Variables**.",
      "Under **Additional Output**, tick **Component summary** and **Initial eigenvalues**."] },
    { id: "efa", title: "an exploratory factor analysis", sec: "7.2", names: "efa|(?:exploratory )?factor analys[ie]s", steps: [
      "**Analyses → Factor → Exploratory Factor Analysis.** Move all your items into **Variables**.",
      "Under **Method**, choose **Extraction: Maximum likelihood**, **Rotation: Oblimin** and **Number of Factors: Based on parallel analysis**.",
      "Under **Assumption Checks**, tick **Bartlett's test of sphericity** and **KMO measure of sampling adequacy**.",
      "Under **Factor Loadings**, set **Hide loadings below** 0.3 and tick **Sort loadings by size**."] },
    { id: "ancova", title: "an ANCOVA", sec: "8.2", names: "ancova|analysis of covariance", apa: "*F*(df1, df2) = x.xx, *p* = .xxx, partial η² = .xx", steps: [
      "**Analyses → ANOVA → ANCOVA.** Outcome in **Dependent Variable**, groups in **Fixed Factors**, control variable in **Covariates**.",
      "Tick **Effect size: partial η²**.",
      "Under **Estimated Marginal Means**, add your groups and tick **Marginal means tables**. These are the adjusted averages.",
      "In a copy of the analysis, open **Model** and add the **Interaction** of group and covariate to check that the slopes are equal."] },
    { id: "linreg", title: "a linear regression", sec: "9.1", names: "(?:simple |multiple |linear |ols )*regressions?(?: analysis| model)?", apa: "*F*(df1, df2) = x.xx, *p* = .xxx, *R*² = .xx; predictor: *b* = x.xx, 95% CI [x.xx, x.xx], *p* = .xxx", steps: [
      "**Analyses → Regression → Linear Regression.** Numeric outcome in **Dependent Variable**, numeric predictors in **Covariates**. Categorical predictors go in *Factors*.",
      "Under **Model Fit**, tick **R²**, **Adjusted R²** and **F test**.",
      "Under **Model Coefficients**, tick **Confidence interval** and **Standardized estimate**.",
      "Then check the assumptions: ask me *How do I check regression assumptions?*"] },
    { id: "regassume", title: "the regression assumption checks", sec: "9.3", names: "(?:regression )?assumptions?(?: checks?)?|vif|multicollinearity|collinearity|cook'?s? distance|residual plots?|durbin[- ]watson", steps: [
      "In your Linear Regression, open **Assumption Checks**.",
      "Tick **Collinearity statistics** (the VIFs), **Normality test**, **Q-Q plot of residuals**, **Residual plots**, **Autocorrelation test** and **Cook's distance**.",
      "In the residual plots, look for a shapeless cloud. A curve means the relationship isn't straight; a funnel means unequal spread."] },
    { id: "hierreg", title: "a hierarchical regression (comparing models)", sec: "9.4", names: "hierarchical(?: (?:multiple |linear )?regressions?)?|(?:compar\\w+|nested) (?:regression )?models?|model comparison|blocks?|r2 change", steps: [
      "In Linear Regression, open **Model Builder** and keep only your control variables in **Block 1**.",
      "Click **Add New Block** and put the predictors you want to test in **Block 2**.",
      "Under **Model Fit**, tick **R²**, **Adjusted R²**, **AIC**, **BIC** and **F test**. The change in R² is what the new predictors add."] },
    { id: "anova", title: "a one-way ANOVA", sec: "10.1", names: "(?:one[- ]way |1[- ]way |welch'?s? )?anovas?|analysis of variance|tukey(?:'?s)?|levene(?:'?s)?(?: tests?)?|games[- ]howell|post[- ]?hocs?(?: tests?)?", apa: "Welch's *F*(df1, df2) = x.xx, *p* = .xxx, η² = .xx", steps: [
      "**Analyses → ANOVA → One-Way ANOVA.** Numeric outcome in **Dependent Variables**, groups in **Grouping Variable**.",
      "Tick **Don't assume equal (Welch's)**.",
      "Under **Additional Statistics**, tick **Descriptives table** and **Descriptives plots**. Under **Assumption Checks**, tick **Homogeneity test** and **Normality test**.",
      "Under **Post-Hoc Tests**, choose **Games-Howell (unequal variances)** to go with Welch, or **Tukey (equal variances)** to go with Fisher. This shows *which* groups differ.",
      "For the effect size, run the same model in **ANOVA → ANOVA** and tick **η²**."] },
    { id: "factorial", title: "a factorial (two-way) ANOVA", sec: "10.2", names: "(?:two|three|2|3)[- ]way anovas?|factorial(?: anovas?)?", apa: "Interaction: *F*(df1, df2) = x.xx, *p* = .xxx, partial η² = .xx", steps: [
      "**ANOVA → ANOVA.** Numeric outcome in **Dependent Variable**, both grouping variables in **Fixed Factors**.",
      "Tick **partial η²**. jamovi adds the interaction for you.",
      "Under **Estimated Marginal Means**, add both factors as *one* term to plot the averages.",
      "Read the interaction first. If it matters, don't describe either factor on its own."] },
    { id: "rmanova", title: "a repeated-measures ANOVA", sec: "10.3", names: "repeated[- ]measures?(?: anovas?)?|rm[- ]anovas?|within[- ]subjects? anovas?|mixed anovas?|friedman'?s?(?: tests?)?", apa: "*F*(df1, df2) = x.xx, *p* = .xxx, partial η² = .xx", steps: [
      "Each person needs one row, with one column per time point.",
      "**ANOVA → Repeated Measures ANOVA.** In **Repeated Measures Factors**, name the factor and its levels, then drag each column into **Repeated Measures Cells**.",
      "If you also have separate groups, put them in **Between Subject Factors**.",
      "Under **Assumption Checks**, tick **Sphericity tests** and **Sphericity corrections: Greenhouse-Geisser**.",
      "Rank-based alternative: **ANOVA → Repeated Measures ANOVA (Friedman)**."] },
    { id: "kruskal", title: "a Kruskal-Wallis test", sec: "10.4", names: "kruskal(?:[- ]wallis)?(?: tests?)?|dscf|dunn'?s?(?: tests?)?|non-?parametric anovas?", steps: [
      "**ANOVA → One-Way ANOVA (Kruskal-Wallis).** Outcome in **Dependent Variables**, groups in **Grouping Variable**.",
      "Tick **Effect size** and **DSCF pairwise comparisons** to see which groups differ.",
      "For the medians, run **Exploration → Descriptives** with the groups in **Split by**."] },
    { id: "logistic", title: "a binary logistic regression", sec: "11.1", names: "(?:binary |binomial |multiple )?logistic(?: regressions?)?|logit|odds ratios?", apa: "OR = x.xx, 95% CI [x.xx, x.xx], *p* = .xxx", steps: [
      "Make sure your yes/no outcome is **Nominal**.",
      "**Analyses → Regression → 2 Outcomes (Binomial).** Outcome in **Dependent Variable**, numeric predictors in **Covariates**, categorical ones in **Factors**.",
      "Under **Reference Levels**, set the outcome's reference to the *\"no\"* level, so the model predicts \"yes\".",
      "Under **Model Fit**, tick **Overall model test** and **McFadden's R²**. Under **Model Coefficients**, tick **Odds ratio** and **Confidence interval**."] },
    { id: "auc", title: "the AUC and classification table", sec: "11.2", names: "auc|roc(?: curves?)?|classification(?: tables?)?|sensitivity|specificity|confusion matri\\w+", steps: [
      "In your logistic regression, open **Prediction**.",
      "Tick **Classification table**, **Specificity**, **Sensitivity**, **AUC** and **ROC curve**.",
      "Try different values in **Cut-off value**. The usual 0.5 often misses rare events."] },
    { id: "ordinalreg", title: "an ordinal logistic regression", sec: "11.3", names: "ordinal(?: logistic)?(?: regressions?)|ordered logi\\w+", steps: [
      "Set your outcome to **Ordinal**, with its levels in the right order.",
      "**Regression → Ordinal Outcomes.** Outcome in **Dependent Variable**, numeric predictors in **Covariates**.",
      "Under **Model Coefficients**, tick **Odds ratio** and **Confidence interval**."] },
    { id: "multinom", title: "a multinomial logistic regression", sec: "11.3", names: "multinomial(?: logistic)?(?: regressions?)?", steps: [
      "**Regression → N Outcomes (Multinomial).** Categorical outcome in **Dependent Variable**, numeric predictors in **Covariates**.",
      "Set the outcome's reference level: every other category is compared with it.",
      "Tick **Odds ratio**."] },
    { id: "poisson", title: "a Poisson or negative binomial regression", sec: "11.4", names: "poisson(?: regressions?)?|negative binomial(?: regressions?)?|count (?:models?|regressions?)", steps: [
      "Install the **GAMLj** module, and set your count outcome to **Continuous**.",
      "**Linear Models → Generalized Linear Model.** Choose **Poisson**, with the count in **Dependent Variable**.",
      "Read **Chi-squared/DF** in the **Additional indices** table. Well above 1 means too much spread for Poisson, so choose **Negative Binomial** instead.",
      "The rate ratios are in the **Exp(B)** column."] },
    { id: "lda", title: "a linear discriminant analysis", sec: "11.5", names: "lda|(?:linear )?discriminant(?: function)?(?: analysis)?(?! validity)", steps: [
      "Install the **snowCluster** module. **snowCluster → Linear Discriminant Analysis.**",
      "Group variable in **Dependent**, numeric predictors in **Covariates**.",
      "Tick **Group means** and **Coefficients of discriminants**."] },
    { id: "cfa", title: "a confirmatory factor analysis", sec: "12.1", names: "cfa|confirmatory(?: factor analysis)?", apa: "χ²(df) = x.xx, *p* = .xxx, CFI = .xx, RMSEA = .xx, SRMR = .xx", steps: [
      "**Analyses → Factor → Confirmatory Factor Analysis.** Name the first factor and add its items, then click **Add New Factor** for the next one.",
      "Under **Estimates**, tick **Standardized estimate**.",
      "Under **Model Fit**, tick **SRMR**; **CFI**, **TLI** and **RMSEA** are already ticked."] },
    { id: "ave", title: "AVE, composite reliability and HTMT", sec: "12.2", names: "ave|composite reliability|htmt|(?:convergent|discriminant)(?: and (?:convergent|discriminant))? validity", steps: [
      "Set the survey items to **Continuous** and install the **SEMLj** module.",
      "**SEM → SEM (syntax)**: type one line per construct, such as `JS =~ JS1 + JS2 + JS3`, and click the green **▶**.",
      "Under **Output options**, tick **Reliability indices** and **HTMT**. In that table, **ω₁** is the composite reliability."] },
    { id: "sem", title: "a structural equation model", sec: "12.3", names: "(?:cb-?)?sem|structural equation(?: model\\w*)?|path (?:analysis|models?)", steps: [
      "Set the survey items to **Continuous** and install the **SEMLj** module.",
      "**SEM → SEM (syntax)**: one line per construct with `=~` (which items measure it), then one per path with `~` (what predicts what). Click the green **▶**.",
      "Under **Path diagram**, tick **Path diagram** and choose **Betas**.",
      "Prefer clicking? Use **SEM → SEM (interactive)**."] },
    { id: "cluster", title: "a k-means cluster analysis", sec: "12.5", names: "(?:k[- ]?means )?cluster(?:s|ing)?(?: analysis)?|k[- ]?means|segment\\w*", steps: [
      "Install **snowCluster**. **snowCluster → K-means Clustering.** Add your numeric variables to **Covariates**.",
      "Tick **Standardize variables**, or the variable with the biggest numbers takes over.",
      "Set **Number of clusters**, and **Number of random starting values** to 50.",
      "Under **Plots**, tick **Plot of means across clusters** to see what each segment is like."] },
    { id: "bootstrap", title: "a robust or bootstrapped group comparison", sec: "13.2", names: "bootstrap\\w*|yuen'?s?(?: tests?)?|robust (?:t[- ]?tests?|tests?|methods?)", steps: [
      "Install the **Walrus** module. **Walrus → Robust Independent Samples T-Test.**",
      "Put your outcome and grouping variable in, and tick **M-estimator**.",
      "Results change a little from run to run, because resampling is random."] },
    { id: "bayes", title: "a Bayesian t-test", sec: "13.4", names: "bayes(?:ian)?(?: t[- ]?tests?| tests?| factors?)?|jsq", steps: [
      "Install the jsq module: **Modules (+)** → **jamovi library**, search for *jsq*, and click **Install**.",
      "**T-Tests → Bayesian Independent Samples T-Test**, with your outcome and grouping variable.",
      "Tick **Prior and posterior** and **Bayes factor robustness check**."] },
    { id: "mediation", title: "a mediation analysis", sec: "15.2", names: "mediat\\w+(?: analysis)?|indirect effects?", apa: "Indirect effect = x.xx, 95% bootstrap CI [x.xx, x.xx]", steps: [
      "Install **medmod**. **medmod → Mediation**: choose the outcome, the mediator and the predictor.",
      "Under **Estimation Method for SE's**, choose **Bootstrap** and use 5000 samples. It can take several minutes.",
      "Under **Estimates**, tick **Confidence interval**. Under **Additional Output**, tick **Path estimates**."] },
    { id: "moderation", title: "a moderation (interaction) analysis", sec: "15.2", names: "moderat\\w+(?: analysis)?|interactions?(?: effects?| terms?)?|simple slopes?", steps: [
      "Install GAMLj. **Linear Models → General Linear Model**: add the outcome, the predictor and the moderator.",
      "Open **Model**. Under **Components**, select the predictor and the moderator together, click the lower arrow and choose **Interaction**.",
      "Under **Simple Effects**, choose the predictor as the effect and the other variable as the moderator. This shows the slope in each group."] },
    { id: "mixed", title: "a mixed-effects (multilevel) model", sec: "15.3", names: "(?:linear )?mixed(?:[- ]effects?)?(?: models?)|multi-?level(?: models?)?|hlm|random (?:intercepts?|effects?)|icc", steps: [
      "Set the group variable (store, team) to **Nominal**.",
      "**Linear Models → Linear Mixed Model** (the GAMLj module). Add the outcome and predictors, and put the group in **Cluster variables**.",
      "Under **Random Effects**, move the group's intercept to **Random Coefficients**.",
      "The **Random Components** table shows the variances and the ICC."] },
    { id: "filter", title: "a filter", sec: "3.3", names: "filters?|exclude (?:cases|rows|people|outliers)|select (?:cases|rows)", steps: [
      "**Data → Filters**, and type a rule such as `salary < 200000`.",
      "Click the eye icon to hide the other rows.",
      "Remember that a filter changes *every* analysis in the file, so switch it off when you're done."] },
    { id: "compute", title: "a computed variable or scale score", sec: "7.3", names: "comput\\w+(?: an?)?(?: variables?)?|scale scores?|mean scores?|average (?:the )?items", steps: [
      "**Data → Compute**, and name the new variable.",
      "Type a formula such as `MEAN(item1, item2, item3)`. Reverse any oppositely worded item first."], allow: ["Data → Compute"] },
    { id: "export", title: "exporting your results", sec: "14.4", names: "export\\w*|save (?:as )?(?:a )?(?:pdf|results|output)|copy (?:a |the )?(?:table|plot|chart|graph)s?", steps: [
      "Whole report: **☰ → Export**, with **PDF Document (.pdf)** as the file type.",
      "One plot: right-click it → **Image → Export…**.",
      "One table: right-click it → **Table → Copy**, then paste it into Word."] }
  ].map(s => ({ ...s, re: new RegExp(`(?<![\\p{L}\\p{N}])(?:${s.names})(?![\\p{L}\\p{N}])`, "giu") }));

  const byId = Object.fromEntries(STEPS.map(s => [s.id, s]));
  const ASK = { reverse: "reverse-score an item", missing: "count missing values", descriptives: "get the mean and median", boxplot: "make a box plot", regassume: "check regression assumptions" };
  const PLAIN = new Set(["descriptives", "spread", "frequency", "histogram", "boxplot", "missing", "filter", "compute", "measure"]);

  /* the procedure whose name matches the longest piece of the text */
  function procedure(text) {
    const t = norm(text);
    let best = null;
    for (const s of STEPS) for (const m of t.matchAll(s.re)) if (!best || m[0].length > best.len) best = { s, len: m[0].length };
    return best && best.s;
  }

  // what "it" refers to: the test named in the last answer, or else the last question
  function topic(past) {
    const named = (past || "").match(/(?:^|\n)(?:Use|Here's how to get|Report) \*\*([^*]+)\*\*|\*\*To run ([^*]+):\*\*/);
    return (named && procedure(named[1] || named[2])) || (past && procedure(past.split("\n")[0])) || null;
  }

  const nextAsk = (...qs) => qs.map(q => "\u0001" + q).join("");
  const Ideas = window.PUIdeas;
  const howAsk = id => `How do I ${ASK[id] || "run " + byId[id].title.replace(/ \(.*?\)/g, "")} in jamovi?`;

  const link = sec => `{{section:${sec}}}`, video = sec => `{{video:${sec}}}`;
  function stepsText(s) {
    return `Here's how to get **${s.title}** in jamovi:\n\n${s.steps.map((x, i) => `${i + 1}. ${x}`).join("\n")}\n\nSee it done: ${video(s.sec)}. The reading guide is in ${link(s.sec)}.${s.apa ? nextAsk(`How do I report ${s.title.replace(/ \(.*?\)/g, "")}?`) : ""}`;
  }

  // the chapters and videos already show how, so say what the analysis is for and point there
  function where(s) {
    const i = Ideas.idea(s.id);
    return `${i ? `First, what it's for: ${i.what}\n\n` : ""}**To run ${s.title}:** the ${video(s.sec)} shows every click, and ${link(s.sec)} has the steps with screenshots.${i ? Ideas.ask(s.id) : ""}${nextAsk(`Show me the clicks for ${s.title.replace(/ \(.*?\)/g, "")}`, ...(s.apa ? [`How do I report ${s.title.replace(/ \(.*?\)/g, "")}?`] : []))}`;
  }
  const CLICKS = /\b(?:clicks?|steps?|step[- ]by[- ]step|menus?)\b/i;

  const HOW = /\bhow (?:do|can|would|should|to|did)\b|\b(?:steps?|menus?|clicks?|where (?:is|do i find|can i find)|show me)\b|\bin jamovi\b|\b(?:run|do|make|create|calculate|compute|perform|get|find|draw|plot) (?:an?|the|my)\b/i;
  function howTo(question, past) {
    const q = norm(question);
    if (/^why\b|\bwhat (?:is|are|does|do)\b(?!.*\bjamovi\b)/i.test(q) || !HOW.test(q)) return null;
    // "report" and "interpret" are not about clicking
    if (/\b(?:report|write(?: up)?|apa|cite)\b/i.test(q)) {
      const s = procedure(q) || topic(past);
      if (!s || !s.apa) return null;
      return `Report **${s.title}** like this, with your own numbers in place of the x's:\n\n${s.apa}\n\nPut it inside a sentence that says what you found in plain words first, then the numbers. Give exact p-values (or p < .001), leave out the zero before the decimal in p, r and other values that can't go above 1, and add the group means where you have them. The book's worked example is in ${link(s.sec)}.`;
    }
    if (/\b(?:interpret|read|understand|explain|know (?:if|whether|when)|decide|choose|deal with|handle|fix)\b/i.test(q) && !/\bjamovi\b/i.test(q)) return null;
    const s = procedure(q.replace(/\b(?:in|using|with) jamovi\b/gi, ""));
    // "How do I compare the mean of two groups?" asks for a test, not for the mean
    if (s && !(PLAIN.has(s.id) && chooseTest(question))) return CLICKS.test(q) ? stepsText(s) : where(s);
    if (s) return null;
    // "How do I run it?" refers to the last thing we talked about
    if (past && /\b(?:it|this|that|one|them)\b/i.test(q)) { const p = topic(past); if (p) return CLICKS.test(q) ? stepsText(p) : where(p); }
    return null;
  }

  /* ---------- naming a test ---------- */
  const NUMWORD = { two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, both: 2 };
  const GROUPS = "(?:independent |separate |different |age |customer |work |store |job |product |sales )*(?:groups?|departments?|regions?|stores?|teams?|branches|locations?|segments?|conditions?|categories|arrangements?|generations|suppliers?|vendors?|industries|countries|states|campuses|shifts|plants|offices|brands?|products?|versions?|layouts?|designs?|types?|levels?|tiers?|programs?|methods?|channels?|managers?|companies|firms|treatments?)";
  function groupCount(q) {
    const m = q.match(new RegExp(`\\b(\\d+|${Object.keys(NUMWORD).join("|")})\\s+(?:\\w+\\s+)?${GROUPS}\\b`, "i"));
    if (m) return NUMWORD[m[1].toLowerCase()] || Number(m[1]);
    if (/\b(?:men|males?|man) (?:and|vs\.?|versus|or|to|with) (?:women|females?|woman)\b|\b(?:women|females?) (?:and|vs\.?|versus|or) (?:men|males?)\b|\bgenders?\b|\bcontrol group\b|\btreatment (?:group )?(?:and|vs\.?|versus) control\b|\b(?:remote|online|promoted|new) (?:and|vs\.?|versus) (?:on-?site|in-?store|in-?person|office|non-?promoted|not promoted|old)\b/i.test(q)) return 2;
    if (new RegExp(`\\b(?:several|many|multiple|across|between|among|compar\\w+|different)\\s+(?:the |our |my |all )?${GROUPS}\\b`, "i").test(q)) return 3;
    return 0;
  }
  const say = (id, name, because, backup, extra = "") => ({ id, text: `Use **${name}**. ${because}${Ideas.idea(id) ? `\n\n**What it tells you.** ${Ideas.idea(id).what}\n\n*For example:* ${Ideas.idea(id).ex[0]}` : ""}${backup ? `\n\n**If the assumptions fail:** ${backup}` : ""}${extra ? `\n\n${extra}` : ""}\n\nThe full picture is in ${link(byId[id].sec)}, and the {{page:choosing-analysis}} covers every other case.${Ideas.ask(id)}${nextAsk(howAsk(id))}` });

  const YESNO = /\b(?:yes ?(?:\/|or|-) ?no|binary|dichotomous|whether (?:or not )?(?:they|someone|an? \w+|employees?|customers?|people) (?:will |would |did |do |does )?(?:leaves?|left|quits?|stays?|stayed|buys?|bought|churn\w*|cancel\w*|renew\w*|pass\w*|fail\w*|click\w*|convert\w*|respond\w*)|churn|turnover|attrition|(?:left|leave|quit|stay) (?:the )?(?:company|job|or (?:not|stay\w*))|who (?:will |is likely to )?(?:leaves?|quits?|buys?|churns?)|(?:buys?|bought|passed|clicked|defaulted) or not|likelihood of|probability of (?:leaving|buying|default\w*))\b/i;
  const COUNT = /\b(?:counts?|(?:the )?number of (?!groups|people|participants|clusters|factors)\w+|how many (?:times|complaints|returns|defects|errors|visits|absences|accidents|calls|orders)|(?:complaints|returns|defects|accidents|absences|errors) per)\b/i;
  const SAME = /\b(?:before (?:and|&|vs\.?|versus) after|pre[- ]?(?:and|\/|&|-)?[- ]?post|same (?:people|employees|customers|participants|persons?|stores?|students|respondents|subjects)|paired|twice|over time|repeated(?:ly)?|(?:two|three|four|\d+) (?:time points|times|waves|quarters|months|surveys|occasions))\b/i;
  const CATEGORICAL = /\b(?:categorical|nominal|categories)\b/i;
  const ASKTEST = /\b(?:which|what|right|correct|best|appropriate|proper) (?:kind of |type of )?(?:\w+ )?(?:statistical )?(?:tests?|analys[ie]s|methods?|statistics?|models?)\b(?=.*\b(?:use|using|run|choose|pick|need|do|for|if|when|to|should|suits?|is right|appropriate|compar\w+|predicts?|shows?|tells?|checks?)\b)|\bwhat (?:should|do|can) i (?:use|run|do) (?:to|if|for|when)\b|\bhow (?:do|can|should|would) i (?:compare|test (?:if|whether|for|the)|analy[sz]e|predict|see (?:if|whether)|check (?:if|whether)|find out|tell (?:if|whether)|know (?:if|whether) (?:there|the|my|our|two|three|\w+ (?:affects?|predicts?|differs?)))\b|\bi (?:want|need|have|am trying|would like) .{0,60}\b(?:compare|predict|relationship|differen\w+|affects?|associat\w+|related)\b/i;

  function chooseTest(question) {
    const q = norm(question);
    if (!ASKTEST.test(q)) return null;
    const k = groupCount(q), same = SAME.test(q), yes = YESNO.test(q), count = COUNT.test(q);
    const predict = /\b(?:predict\w*|forecast\w*|drives?|drivers?|affects?|influences?|impacts?|effects? of|explains?|determin\w+|depends? on|lead to|cause[sd]?)\b/i.test(q);
    const relate = /\b(?:relat\w+|correlat\w+|associat\w+|linked|connection|go(?:es)? together|move together)\b/i.test(q);
    const compare = /\b(?:compar\w+|differ\w*|vs\.?|versus|higher|lower|more|less|better|same|change[sd]?|improv\w+)\b/i.test(q) || k > 0;
    const CAUSE = /\b(?:causes?|affects?|impacts?|effects? of|lead to)\b/i.test(q) ? "One caution: unless people were assigned at random, the result shows a link, not proof that one thing *causes* the other." : "";

    if (/\bmediat|\b(?:works?|working|goes|operates?|runs?|acts?) through\b|\bindirect/i.test(q)) return say("mediation", "mediation analysis", "You're asking whether X works *through* another variable. Judge it by the bootstrap confidence interval of the indirect effect.", "", CAUSE);
    if (/\bmoderat|\b(?:effect|relationship|link|impact) (?:\w+ ){0,6}(?:depends?|differs?|changes?|stronger|weaker)\b/i.test(q)) return say("moderation", "moderation analysis (an interaction)", "You're asking whether an effect changes depending on another variable, so the interaction term is what you want.", "");
    if (/\b(?:nested|within (?:stores?|teams?|schools?|branches|departments|companies)|multi-?level|clustered)\b/i.test(q)) return say("mixed", "a mixed-effects (multilevel) model", "Your cases sit inside groups, so they aren't independent. This model allows for that.", "");
    if (/\b(?:reliab\w+|consistent scale|items? (?:hang|go|belong) together|internal consistency)\b/i.test(q)) return say("reliability", "a reliability analysis (Cronbach's α and McDonald's ω)", "You're checking whether several items measure one thing consistently.", "");
    if (/\b(?:segments? (?:exist|of customers)|segment (?:my|our|the)|cluster|(?:find|identify|discover) (?:natural )?(?:groups|segments|types))\b/i.test(q)) return say("cluster", "cluster analysis", "You don't know the groups in advance and want the data to suggest them.", "");
    if (/\b(?:underlying|latent|dimensions|how many factors|factor structure)\b/i.test(q)) return say("efa", "exploratory factor analysis", "You want to know which items belong together. If you already have a theory to test, use confirmatory factor analysis instead.", "");

    if (/\bvar(?:y|ies) more\b|\b(?:equal|different|compare) (?:variances?|spreads?)\b/i.test(q)) return { id: "anova", text: `Use **Levene's test**. You're comparing how *spread out* the groups are, not their averages. In jamovi it's the **Homogeneity test** tick box in the t-test and One-Way ANOVA dialogs. More in ${link("10.1")}.` };
    if (/\b(?:equally (?:common|likely|popular|often)|expected (?:shares?|split|proportions))\b/i.test(q)) return say("gof", "a chi-square goodness-of-fit test", "You have one categorical variable and want to compare its counts with the shares you'd expect.", "combine small categories.");
    if (predict && /\b(?:which|what) (?:\w+ ){0,3}(?:tier|brand|category|reason|type|option|choice|plan|rating)\b|\b(?:ordinal|ordered|multi-?category|nominal) outcome\b|\boutcome (?:is|has|with) (?:ordinal|ordered|nominal|three|four|several|\d)/i.test(q))
      return /\b(?:ordinal|ordered|tier|rating)\b/i.test(q) ? say("ordinalreg", "ordinal logistic regression", "Your outcome has ordered categories. If the order doesn't matter, use multinomial logistic regression.", "", CAUSE) : say("multinom", "multinomial logistic regression", "Your outcome has three or more categories with no natural order. If they do have an order, use ordinal logistic regression.", "", CAUSE);

    // one group against a target
    if (/\b(?:target|benchmark|standard of|industry average|national average|known (?:value|mean)|test value|specific (?:value|number)|goal of)\b/i.test(q) && k < 2 && !same)
      return yes || /\b(?:rate|percent\w*|proportion|%)/i.test(q) ? say("binomial", "a binomial test", "You have one yes/no rate and one benchmark to compare it with.", "") : say("onet", "a one-sample t-test", "You have one numeric variable and one target to compare its average with.", "the Wilcoxon signed-rank test.");

    if (/\bcontrol\w* for|\badjust\w* for|\bholding\b|\bafter accounting\b/i.test(q)) {
      if (yes) return say("logistic", "binary logistic regression", "Your outcome is yes/no, and you want to hold other variables constant. Put the controls in as predictors.", "", CAUSE);
      if (k >= 2) return say("ancova", "ANCOVA", "You're comparing group averages while holding another variable constant.", "", CAUSE);
      return say("linreg", "multiple linear regression", "Put the variable you care about and the controls in together. Each coefficient then holds the others constant.", "robust standard errors or the bootstrap.", CAUSE);
    }

    if (same) {
      if (yes || /\brecommend\b/i.test(q)) return say("mcnemar", "McNemar's test", "The same people give a yes/no answer twice, so the answers are paired.", "");
      const three = /\b(?:three|four|five|[3-9]) (?:time points|times|waves|quarters|months|surveys|occasions)\b/i.test(q) || /\bover time\b/i.test(q);
      return three ? say("rmanova", "repeated-measures ANOVA", "The same people are measured three or more times.", "the Friedman test.") : say("pairedt", "a paired-samples t-test", "The same people are measured twice, so you compare each person with themselves.", "the Wilcoxon signed-rank test.", "Without a comparison group, a change over time could have other causes.");
    }

    if (count) return k >= 2 || predict || relate || compare ? say("poisson", "Poisson regression, or negative binomial if the counts are very spread out", "Your outcome is a count: whole numbers, often small, never below zero.", "negative binomial regression when the dispersion is above about 1.5.", CAUSE) : null;

    if (yes) {
      if (predict || /\bpredictors?\b/i.test(q) || !k) return say("logistic", "binary logistic regression", "Your outcome has two possible values, so an ordinary regression line doesn't fit. You'll read the results as odds ratios.", "", CAUSE);
      return say("chisq", "a chi-square test of association", "You're comparing a yes/no rate between groups, so both variables are categories.", "Fisher's exact test when expected counts are small.");
    }

    // "are gender and promotion related?": two variables that are both categories
    const cats = new Set((q.match(/\b(?:gender|sex|region|department|promotion|promoted|work arrangement|remote status|store size|industry|job title|marital status|ethnicity|race|country|membership|brand)\b/gi) || []).map(w => w.toLowerCase()));
    if (relate && cats.size >= 2) return say("chisq", "a chi-square test of association", "Both of your variables are categories.", "Fisher's exact test when expected counts are small.");
    if (/\b(?:two|2|both) (?:categorical|nominal) variables?\b|\bcategorical (?:outcome|dependent)\b/i.test(q) || (CATEGORICAL.test(q) && relate && !/\bnumeric|continuous\b/i.test(q))) return say("chisq", "a chi-square test of association", "Both of your variables are categories.", "Fisher's exact test when expected counts are small.");
    if (/\b(?:several|multiple|two|three|many) (?:outcomes|dependent variables)\b/i.test(q)) return { id: null, text: `Use **MANOVA**. You have several related numeric outcomes and want to compare the groups on all of them together. Read Pillai's trace first, then look at each outcome.\n\nThe idea is explained in ${link("10.5")}. In jamovi it's under **ANOVA → MANCOVA**.` };
    if (/\btwo factors\b|\b(?:jointly|two grouping variables)\b/i.test(q)) return say("factorial", "a factorial (two-way) ANOVA", "You have two grouping variables and one numeric outcome. It also tests whether the two work together (the interaction).", "robust ANOVA (Chapter 13).");
    if (/\brank(?:s|ed|ings?)\b/i.test(q) && (relate || /\bagree/i.test(q))) return say("correlation", "Spearman's ρ (or Kendall's τ for small samples)", "Your data are ranks, so use a rank correlation.", "");

    const ordinal = /\b(?:ordinal|skewed|not normal\w*|non-?normal\w*|ranks?|ranked)\b/i.test(q);
    if (k === 2 && compare) return ordinal ? say("mannwhitney", "the Mann-Whitney U test", "You have two separate groups, and the outcome is ordinal or far from normal. Report the medians.", "") : say("indt", "Welch's independent-samples t-test", "You have two separate groups and, I assume, a numeric outcome.", "the Mann-Whitney U test.", "If the outcome is a yes/no answer, use a chi-square test instead.");
    if (k > 2 && compare) return ordinal ? say("kruskal", "the Kruskal-Wallis test", `You have ${k > 3 ? k + " " : "three or more "}separate groups, and the outcome is ordinal or far from normal.`, "") : say("anova", "one-way ANOVA (Welch's version)", `You have ${k > 3 ? k + " " : "three or more "}separate groups and, I assume, a numeric outcome. Follow it with Games-Howell post hoc tests to see *which* groups differ.`, "the Kruskal-Wallis test, then DSCF comparisons.", "If the outcome is a yes/no answer, use a chi-square test instead.");
    if (relate) return say("correlation", "a correlation", "You want to know whether two numeric variables move together. Use Pearson's r for a straight-line pattern.", "Spearman's ρ, which only needs a steady up or down pattern.", "If one of them is a set of groups, compare averages instead: a t-test for two groups, ANOVA for more.");
    if (predict) return say("linreg", "linear regression", "You want to predict or explain a numeric outcome from one or more predictors.", "robust standard errors or the bootstrap.", CAUSE || "If the outcome is yes/no, use logistic regression instead. If it's a count, use Poisson regression.");
    return null;   // not enough detail: the general list is shown
  }

  /* ---------- confidence intervals ---------- */
  const N = "[-−–]?\\s?(?:\\d{1,3}(?:,\\d{3})+(?:\\.\\d+)?|\\d+(?:\\.\\d+)?|\\.\\d+)";
  const toNum = s => parseFloat(s.replace(/[−–]/, "-").replace(/[\s,$%]/g, ""));
  const RANGE = [new RegExp(`[\\[(]\\s*(\\$?${N})\\s*%?\\s*[,;]\\s*(\\$?${N})\\s*%?\\s*[\\])]`), new RegExp(`(?:from |between |of |is |was |: ?|= ?|interval |CI )(\\$?${N})\\s*%?\\s*(?:to|and|–|-)\\s*(\\$?${N})\\s*%?(?![\\d.])`, "i")];
  function interval(question) {
    const q = question.replace(/[’‘]/g, "'");
    const named = /\b(?:confidence|credible|CI|CIs|intervals?)\b/i.test(q);
    // take the level out first, so "95%" is not read as an end of the interval
    const lv = q.match(/\b(80|90|95|99)(?:\.\d+)?\s?%/), level = lv ? Number(lv[1]) : 95;
    const s = lv ? q.replace(lv[0], " ") : q;
    const m = s.match(RANGE[0]) || (named && s.match(RANGE[1]));
    if (!m || (!named && !/^[\s\S]*\[/.test(s))) return null;
    const lo = toNum(m[1]), hi = toNum(m[2]);
    if (!Number.isFinite(lo) || !Number.isFinite(hi)) return null;
    const a = m[1].replace(/\s/g, "").replace("-", "−"), b = m[2].replace(/\s/g, "").replace("-", "−");
    if (lo > hi) return `The first number in an interval should be the smaller one, but you typed ${a} and ${b}. Could you check them? A lost minus sign is the usual suspect.`;
    const bayes = /\bcredible\b/i.test(q);
    const ratio = /\b(?:odds|OR|rate ratio|risk ratio|relative risk|RR|IRR|hazard|HR|exp\(b\)|ratios?)\b/.test(q) || /\bodds ratio|rate ratio|risk ratio\b/i.test(q);
    const single = !ratio && /\b(?:of|for|around) (?:a |the |my |our )?(?:mean|average|proportion|percentage|rate|median|alpha|auc)\b(?! (?:difference|change))|\b(?:mean|average) (?!difference|change)\w+ (?:is|was)\b/i.test(q);
    const alpha = String(Math.round(100 - level) / 100).replace(/^0/, "");
    const start = bayes ? `**A ${level}% credible interval from ${a} to ${b}** means that, given your data and prior, there's a ${level}% probability the true value lies in that range.` : `**A ${level}% confidence interval from ${a} to ${b}** means the true value is plausibly anywhere in that range, and values outside it fit your data poorly.`;
    const out = [start];
    if (!single) {
      const nil = ratio ? 1 : 0, inside = lo <= nil && hi >= nil;
      if (ratio && lo < 0) return `Ratios such as odds ratios can't be negative, but your interval starts at ${a}. You may be looking at the coefficient (the log odds) instead of the Exp(B) or odds ratio column.`;
      const what = ratio ? "**1**, which means no effect for a ratio," : "**0**, which means no effect for a difference, correlation or slope,";
      out.push(inside ? `It includes ${what} so ${bayes ? "no effect is still a believable value" : `the result is **not significant** at the ${alpha} level`}. That isn't proof of no effect: the range also contains effects ${ratio ? "in both directions" : `as large as ${Math.abs(lo) > hi ? a : b}`}.`
        : `It leaves out ${what} so ${bayes ? "an effect in that direction is very likely" : `the result is **statistically significant** at the ${alpha} level`}, and the direction is ${(ratio ? lo > 1 : lo > 0) ? "positive" : "negative"}.`);
      if (!ratio) out.push("(If this is an odds ratio or another ratio, compare it with 1 instead of 0. If it's the interval of a single average, neither matters.)");
    }
    out.push(`Now ask the practical question: would you make the same decision if the truth were ${a} as you would if it were ${b}? If not, the interval is too wide to settle it, and more data would help.${bayes ? "" : ` (Strictly, ${level}% describes the method: ${level} of 100 such intervals would capture the truth.)`}`);
    return out.join("\n\n");
  }

  /* ---------- sample size: normal approximations that match jpower and the chapter to the person ---------- */
  const Z80 = 1.959964 + 0.841621, Z90 = 1.959964 + 1.281552;
  const perGroup = (d, z = Z80) => Math.ceil(2 * (z / d) ** 2 + 0.96), pairs = (d, z = Z80) => Math.ceil((z / d) ** 2 + 1.92), forR = (r, z = Z80) => Math.ceil((z / Math.atanh(r)) ** 2 + 3);
  const f2 = x => String(Math.round(x * 100) / 100);
  const size = d => d < .3 ? "small" : d < .65 ? "medium" : d < 1 ? "large" : "very large";
  function sampleSize(question) {
    const q = norm(question);
    const PEOPLE = "(?:people|participants|employees|cases|responses|respondents|customers|stores|persons|students|observations|surveys|subjects|managers|companies|firms|per group|in each group|each|rows)";
    const paired = /\b(?:before|paired|same (?:people|employees|participants)|twice|pre[- ]?post)\b/i.test(q);
    // planning: "how many people do I need for d = 0.4?"
    const e = q.match(/\b(d|r)\s?(?:=|of|is)\s?-?(0?\.\d+|1(?:\.\d+)?)/);
    const word = q.match(/\b(small|medium|large) (?:effect|difference|correlation|relationship)/i);
    if (/\bhow many|\bwhat sample|\bsample size (?:do|for|to)|\bneed\b/i.test(q) && (e || word)) {
      const corr = e ? e[1] === "r" : /correlation|relationship/i.test(word[2] || word[0]);
      const v = e ? Number(e[2]) : (corr ? { small: .1, medium: .3, large: .5 } : { small: .2, medium: .5, large: .8 })[word[1].toLowerCase()];
      if (v < .02 || (corr && v >= .99)) return null;
      const w = corr ? `**about ${forR(v)} people** in total for a correlation of ${f2(v)} (${forR(v, Z90)} for 90% power)` : paired ? `**about ${pairs(v)} people**, each measured twice, for d = ${f2(v)} (${pairs(v, Z90)} for 90% power)` : `**about ${perGroup(v)} people per group**, ${2 * perGroup(v)} in total, for d = ${f2(v)} (${perGroup(v, Z90)} per group for 90% power)`;
      const need = corr ? forR(v) : paired ? pairs(v) : 2 * perGroup(v);
      return `You'd need ${w}. That gives 80% power with a two-tailed test at α = .05. Not everyone answers, so invite more: at a 70% response rate, invite about ${Math.ceil(need / .7)}.${corr || paired ? "" : ` Measuring the *same* people twice is far cheaper: about ${pairs(v)} people for the same effect.`}\n\nThe reasoning is in ${link("5.3")}.${nextAsk(howAsk("power"))}`;
    }
    // judging: "I have 60 people, is that enough?"
    if (!/\b(?:enough|too (?:small|few|little|low)|sufficient|adequate|detect|underpowered)\b|\bsample(?: size)? (?:ok(?:ay)?|good|fine)\b|\bis (?:that|this|it) (?:an? )?(?:ok(?:ay)?|good|fine|big|large)\b/i.test(q)) return null;
    const m = q.match(new RegExp(`\\b(\\d{1,3}(?:,\\d{3})+|\\d+)\\s+(?:\\w+\\s+)?${PEOPLE}\\b`, "i")) || q.match(/\bsample(?: size)? (?:of|is) (\d[\d,]*)/i) || q.match(/\bn\s?=\s?(\d[\d,]*)/i) || q.match(/\bis (\d[\d,]*) (?:enough|too|big|a (?:big|large|good) enough)/i);
    if (!m) return null;
    const n = Number(m[1].replace(/,/g, ""));
    if (n < 1) return null;
    if (n < 6) return `**${n} is too few** for a statistical test to tell you much. Describe the cases one by one instead, or collect more.`;
    const each = /\b(?:per|in each|each) group\b|\beach\b/i.test(q), g = each ? n : Math.floor(n / 2), total = each ? 2 * n : n;
    if (g < 4) return `**${n} is very few.** Only an enormous effect would show up. Treat it as a pilot, describe what you see, and collect more before you test anything.`;
    const d2 = Z80 / Math.sqrt((g - .96) / 2), dp = Z80 / Math.sqrt(n - 1.92), r = Math.tanh(Z80 / Math.sqrt(total - 3));
    return `It depends on how small an effect you'd care about. With **${each ? `${n} per group` : n}**, you have an 80% chance (α = .05) of detecting:\n\n- **Two groups of ${g}:** a difference of d = ${f2(d2)} or more, which is ${size(d2)}\n${each ? "" : `- **The same ${n} people measured twice:** d = ${f2(dp)} or more, which is ${size(dp)}\n`}- **A correlation${each ? ` across all ${total}` : ""}:** r = ${f2(r)} or more, which is ${r < .2 ? "small" : r < .4 ? "medium" : "large"}\n\nIf the effect that matters to you is smaller than that, ${n} ${each ? "per group " : ""}is not enough, and a non-significant result wouldn't tell you much.\n\nMore on this in ${link("5.4")}.${nextAsk("How many people do I need for a medium difference?")}`;
  }

  /* ---------- why, and what now ---------- */
  const has = s => new RegExp(s, "i");
  const ADVICE = [
    { all: ["\\b(?:answers?|solutions?)\\b", "\\b(?:check your understanding|chapter \\d+|exercises?|assignments?|quiz|exam|homework|locked|password)\\b"], sec: null, text: "Those answers are locked, and I can't see them. Instructors can email the author for the password. But I'm happy to work on one with you! Type the question, tell me what you think the answer is and why, and we'll take it from there." },
    { all: ["\\bwelch", "\\b(?:student|why|instead|difference|vs|versus|better|or)\\b"], sec: "4.5", text: "**Student's t-test assumes both groups are equally spread out; Welch's doesn't.** When the spreads or group sizes differ, Student's p-value can be misleading. When they're equal, the two give almost the same answer, so you lose next to nothing with Welch. That's why Welch is the sensible default, and why its degrees of freedom can be a decimal.", ask: ["indt"] },
    { all: ["\\b(?:tukey|games[- ]howell)", "\\b(?:or|vs|versus|difference|which|when|instead|why)\\b"], sec: "10.1", text: "Match the post hoc test to your ANOVA. **Games-Howell** goes with Welch's ANOVA and doesn't assume equal spread. **Tukey** goes with the classic Fisher ANOVA and does. If Levene's test is significant or you're unsure, choose Games-Howell.", ask: ["anova"] },
    { all: ["\\b(?:shapiro|normality|not normal\\w*|non-?normal\\w*|isn'?t normal\\w*|aren'?t normal\\w*|skewed)\\b", "\\b(?:significant|what (?:now|next|do|should)|fail\\w*|violat\\w*|not normal\\w*|non-?normal\\w*|n'?t normal\\w*|skewed)\\b"], not: "\\bnot significant|non-?significant\\b", sec: "3.5", text: "Don't panic, and don't throw your data away. A significant Shapiro-Wilk test only says your data aren't *perfectly* normal, and in a big sample it flags tiny departures. Do this:\n\n1. **Look at the Q-Q plot and histogram.** Points close to the line? Carry on as planned.\n2. **Check your sample size.** With large groups, t-tests, ANOVA and regression cope well.\n3. **If the skew is strong or the sample is small,** use a rank-based test: Mann-Whitney for two groups, Wilcoxon for pairs, Kruskal-Wallis for three or more, Spearman for a correlation.\n4. **For money or other long-tailed amounts,** a log transformation often helps.\n\nFor regression, it's the *residuals* that should look normal, not the variables.", ask: ["normality"] },
    { all: ["\\b(?:levene|homogeneity|unequal variances?|equal variances?|homoscedasticity|heteroscedasticity)\\b"], any: "\\b(?:significant|what (?:now|next|do|should)|fail\\w*|violat\\w*|unequal|heteroscedasticity)\\b", sec: "10.1", text: "The groups are not equally spread out. That's easy to fix: report the **Welch** version, which doesn't assume equal spread. For two groups that's Welch's t-test; for three or more, Welch's ANOVA with **Games-Howell** post hoc tests. In a regression, use robust standard errors (HC3) instead.", ask: ["anova"] },
    { all: ["\\binteraction", "\\b(?:significant|what (?:now|next|does)|mean|interpret)\\b"], sec: "10.2", text: "A significant interaction means **\"it depends\"**: the effect of one variable changes with the level of the other. So don't describe either one on its own. Plot the averages, or look at the simple effects, and say for *whom* or *when* the effect is bigger. Example: a promotion may lift sales in large stores and do nothing in small ones.", ask: ["moderation"] },
    { all: ["\\banova\\b", "\\b(?:significant|what (?:now|next)|after)\\b"], not: "\\bnot significant|non-?significant|n't significant\\b", sec: "10.1", text: "A significant ANOVA says that *some* group averages differ, but not which ones. Next: run **post hoc tests** (Games-Howell with Welch, Tukey with Fisher) to compare every pair fairly, and report the effect size, η². Then show the group means, so readers see the size of the gaps.", ask: ["anova"] },
    { all: ["\\b(?:many|several|multiple|separate|three|lots of) t[- ]?tests\\b"], sec: "10.1", text: "Because false alarms add up. Every test at .05 has a 5% chance of a false alarm, and comparing five groups takes ten t-tests, which pushes the chance of *at least one* to about 40%. **ANOVA** asks one overall question first, and its post hoc tests then keep the total risk under control.", ask: ["anova"] },
    { all: ["\\b(?:not|isn'?t|non-?|wasn'?t|aren'?t|no) ?(?:statistically )?significan(?:t|ce)\\b"], sec: "5.4", text: "A non-significant result means **you don't have enough evidence of an effect**, not that there is none. Do three things:\n\n1. **Read the confidence interval.** If it still contains effects big enough to matter, the study is inconclusive.\n2. **Ask what you could have detected.** A small sample misses real effects. Tell me your sample size and I'll work it out.\n3. **Report it honestly,** with the exact p, the effect size and the interval. Don't keep trying other tests until one \"works\"." },
    { all: ["\\b(?:statistical\\w*)\\b", "\\bpractical\\w*\\b"], sec: "4.1", text: "**Statistical significance** says an effect is probably not just luck. **Practical significance** says it's big enough to care about. With thousands of customers, a 10-cent difference in spending can be highly significant and worthless. So read the p-value for the first question, and the effect size and confidence interval for the second." },
    { all: ["\\beffect sizes?\\b", "\\b(?:why|need|important|matter|which|besides)\\b"], sec: "4.1", text: "Because a p-value can't tell you how *big* something is. It mixes the size of the effect with the size of the sample, so a huge sample makes trifles significant. The **effect size** answers the manager's question: how much? Use d for two groups, η² for ANOVA, r for a correlation, Cramer's V for a chi-square test and the odds ratio for a logistic regression." },
    { all: ["\\blikert\\b"], any: "\\b(?:continuous|interval|numeric|mean|average|ordinal|treat|parametric|t-?tests?)\\b", sec: "1.2", text: "**One Likert item is ordinal.** We can't be sure that the step from \"agree\" to \"strongly agree\" equals the step from \"neutral\" to \"agree\", so counts, medians and rank-based tests are the careful choice.\n\n**The average of several items is usually treated as continuous,** and that's widely accepted. So with a multi-item scale, check its reliability, average the items, and use the ordinary tests.", ask: ["likert"] },
    { all: ["\\b(?:correlation|associat\\w+|relationship|related)\\b", "\\b(?:caus\\w+|prove)\\b"], sec: "13.1", text: "No, a correlation alone doesn't show that one thing causes the other. There are three other explanations: **X and Y both follow a third variable** (large stores spend more on ads *and* sell more), **Y causes X**, or **plain luck**. To argue for a cause, assign people at random, or measure and control for the likely third variables and say what you couldn't rule out." },
    { all: ["\\b(?:confound\\w*|third variable|control variables?|covariates?)\\b", "\\b(?:why|what|which|should|when|how)\\b"], sec: "13.5", text: "A **confounder** affects both your predictor and your outcome, so it can create or hide a link between them. Store size, for example, raises both ad spending and sales. **Control for confounders** by adding them to the model. Don't control for everything, though: if a variable lies *on the path* from X to Y (a mediator), or is *caused by* both, controlling for it makes the answer worse. A quick sketch of what causes what will help you decide." },
    { all: ["\\boutliers?\\b", "\\b(?:remove|delete|drop|do|handle|deal|keep|exclude|now|should)\\b"], not: "\\bjamovi\\b", sec: "3.3", text: "Treat an outlier as a question, not an error. Look it up, then choose:\n\n- **It's a mistake:** correct it from the source, or set it to missing, and log it.\n- **It's real:** keep it, and check whether your results change without it. Report both if they do.\n- **It's from a different population,** like an executive among frontline staff: consider analyzing it separately.\n\nNever delete one just to get a nicer result.", ask: ["boxplot"] },
    { all: ["\\bmissing\\b", "\\b(?:do|handle|deal|replace|fill|impute|delete|now|should|much|many)\\b"], not: "\\bjamovi\\b", sec: "3.2", text: "First count what's missing, and ask *why* it's missing.\n\n- **Only a few values (under about 5%) and no pattern:** leave those cases out of the analyses that need them. jamovi does that by itself.\n- **More than that, or a pattern you can explain with other variables:** multiple imputation is the research standard.\n- **People skip a question *because of* the answer,** such as unhappy staff skipping satisfaction items: no quick fix. Say so as a limitation.\n\nAvoid filling many gaps with the mean, because it makes your data look less varied than they are.", ask: ["missing"] },
    { all: ["\\b(?:one|two|1|2)[- ](?:tailed|sided)\\b"], sec: "4.1", text: "**Use a two-tailed test unless you decided on one direction before seeing the data,** and a result the other way would lead to the same action as no result. A two-tailed test looks for a difference either way. A one-tailed test looks only one way, so it needs fewer people, but switching to it after seeing the results is cheating." },
    { all: ["\\b(?:alpha|reliability|cronbach)\\b", "\\b(?:low|poor|bad|improve|increase|raise|too small|below)\\b"], sec: "6.1", text: "Check these in order:\n\n1. **A reverse-worded item you forgot to flip.** This is the most common cause; look for a negative item-rest correlation.\n2. **A weak item.** See whether α rises clearly \"if item is dropped\", and reread its wording before removing it.\n3. **Too few items.** Short scales have lower α even when the items are good.\n4. **More than one idea in the scale.** Run a factor analysis to see whether it splits in two.", ask: ["reliability"] },
    { all: ["\\b(?:vif|multicollinearity|collinearity)\\b", "\\b(?:high|fix|reduce|what (?:now|do|should)|handle|deal|solve|problem)\\b"], sec: "9.3", text: "High VIFs mean your predictors tell the model nearly the same story, so it can't separate them. Your options: **drop one** of the overlapping predictors, **combine them** into one score, or, if you only want predictions and not explanations, **leave it alone**. Don't drop a variable you need as a control just to tidy up the VIF.", ask: ["regassume"] },
    { all: ["\\bmean\\b", "\\bmedian\\b"], any: "\\b(?:or|vs|versus|difference|when|which|instead|better|report|rather)\\b", sec: "2.1", text: "**Use the median when the data are skewed or have extreme values,** like salaries, house prices or delivery times. One executive's pay drags the mean up but barely moves the median. **Use the mean when the data are roughly symmetric,** or when the total matters, as in a budget. When the two are far apart, report both: the gap itself is news.", ask: ["descriptives"] },
    { all: ["\\bpearson", "\\b(?:spearman|kendall)"], sec: "4.2", text: "**Pearson's r** measures a *straight-line* relationship between two numeric variables, and outliers can distort it. **Spearman's ρ** works on ranks, so it suits ordinal data, skewed data and curved-but-steady patterns. **Kendall's τ** is similar and good for small samples or many ties. If Pearson and Spearman disagree clearly, look at the scatter plot: there's usually an outlier or a curve.", ask: ["correlation"] },
    { all: ["\\bcorrelation", "\\bregression"], any: "\\b(?:difference|vs|versus|or|instead|when|which)\\b", sec: "9.1", text: "**Correlation** tells you how closely two variables move together, and it's the same both ways round. **Regression** picks an outcome and tells you how much it changes for each extra unit of the predictor, which lets you make predictions and add more predictors. Want strength? Correlation. Want \"how much more\"? Regression.", ask: ["linreg"] },
    { all: ["\\b(?:parametric|rank[- ]based|mann[- ]whitney)\\b", "\\b(?:when|why|difference|vs|versus|instead|or|should)\\b"], sec: "4.5", text: "Use a **rank-based (nonparametric) test** when the outcome is ordinal, or when it's clearly skewed or has outliers and the sample is small. It compares ranks instead of averages, so extreme values can't take over. With decent samples and roughly symmetric data, the ordinary t-test or ANOVA is fine and gives you a difference in real units. Unsure? Run both. If they agree, your conclusion is safe.", ask: ["mannwhitney"] },
    { all: ["\\bodds\\b", "\\b(?:probability|risk|chance|difference|vs|versus)\\b"], not: "=", sec: "11.1", text: "**Probability** is \"how many out of all\": 20 leavers out of 100 is 20%. **Odds** are \"how many for each one who didn't\": 20 leavers to 80 stayers is 0.25. So an odds ratio of 2 doubles the *odds*, not the probability. For rare events the two are close; for common ones, an odds ratio sounds more dramatic than the change in probability really is.", ask: ["logistic"] },
    { all: ["\\b(?:prove|accept)\\b", "\\bnull\\b"], sec: "4.1", text: "You never *accept* or prove the null hypothesis. You either **reject** it or **fail to reject** it, like a court that says \"not guilty\" rather than \"innocent\". If you want evidence *for* no effect, use a Bayes factor, or show that the whole confidence interval contains only effects too small to matter." },
    { all: ["\\b(?:expected (?:counts?|frequenc\\w+)|small cells?|fisher'?s? exact)\\b"], sec: "4.3", text: "The chi-square test needs reasonably large *expected* counts; the usual rule is 5 or more in at least 80% of the cells. If yours are smaller, use **Fisher's exact test**, or combine categories that belong together.", ask: ["chisq"] },
    { all: ["\\bpoisson\\b", "\\b(?:negative binomial|overdispers\\w+)\\b"], sec: "11.4", text: "**Poisson** assumes that the variance of your counts equals their mean. Real counts usually vary more than that (*overdispersion*), and then Poisson's p-values are too optimistic. Check the dispersion value: near 1, use Poisson; above about 1.5, use **negative binomial**.", ask: ["poisson"] },
    { all: ["\\b(?:observed|post[- ]?hoc|achieved) power\\b"], sec: "5.4", text: "Skip it. Power calculated from the effect you happened to find just repeats the p-value in other words: a non-significant result *always* shows low observed power. Report the confidence interval instead, or ask which effect your sample could have detected. Give me your sample size and I'll work that out." },
    { all: ["\\brevers\\w+"], any: "\\b(?:why|what|when|need|mean)\\b", sec: "6.1", text: "A **reverse-worded item** points the other way, like \"I often think about quitting\" in a satisfaction scale. Agreeing with it means *low* satisfaction. If you don't flip it before averaging, it cancels out the other items and wrecks your reliability. On a 1–5 scale, the flipped score is 6 minus the answer.", ask: ["reverse"] },
    { all: ["\\badjusted r(?:2|[- ]squared?)", "\\b(?:why|difference|vs|versus|or|instead|when|which)\\b"], sec: "9.2", text: "**R² never goes down when you add a predictor,** even a useless one. **Adjusted R²** charges a small penalty for each predictor, so it only rises when a new one earns its place. Use R² to say how much your model explains, and adjusted R² to compare models of different sizes.", ask: ["hierreg"] }
  ].map(a => ({ ...a, all: a.all.map(has), any: a.any && has(a.any), not: a.not && has(a.not) }));

  function advice(question) {
    const q = norm(question);
    for (const a of ADVICE) if (a.all.every(r => r.test(q)) && (!a.any || a.any.test(q)) && !(a.not && a.not.test(q)))
      return a.text + (a.sec ? `\n\nMore in ${link(a.sec)}.` : "") + (a.ask ? a.ask.map(id => Ideas.ask(id)).join("") : "");
    return null;
  }

  window.PUGuide = { howTo, chooseTest, interval, sampleSize, advice, STEPS, SPLIT: "\u0001" };
})();
