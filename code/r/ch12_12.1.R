library(lavaan)
d <- read.csv("DBA710_Employee_Survey_clean.csv", na.strings = c("", "NA"))
d$JS3r <- 6 - d$JS3
three <- 'JS =~ JS1 + JS2 + JS3r + JS4 + JS5
          EN =~ EN1 + EN2 + EN3 + EN4 + EN5 + EN6
          OC =~ OC1 + OC2 + OC3 + OC4'
one <- 'G =~ JS1 + JS2 + JS3r + JS4 + JS5 + EN1 + EN2 + EN3 + EN4 + EN5 + EN6 +
             OC1 + OC2 + OC3 + OC4'
f3 <- cfa(three, d, missing = "ml"); f1 <- cfa(one, d, missing = "ml")
fitMeasures(f3, c("chisq", "df", "pvalue", "cfi", "tli", "rmsea", "srmr", "aic"))
fitMeasures(f1, c("chisq", "df", "pvalue", "cfi", "tli", "rmsea", "srmr", "aic"))
anova(f1, f3)
subset(standardizedSolution(f3), op == "=~")[, c("lhs", "rhs", "est.std")]
