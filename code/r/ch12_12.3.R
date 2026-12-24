library(lavaan)
d <- read.csv("DBA710_Employee_Survey_clean.csv", na.strings = c("", "NA"))
d$JS3r <- 6 - d$JS3
model <- 'JS =~ JS1 + JS2 + JS3r + JS4 + JS5
          EN =~ EN1 + EN2 + EN3 + EN4 + EN5 + EN6
          OC =~ OC1 + OC2 + OC3 + OC4
          EN ~ JS
          OC ~ EN + JS'
g <- sem(model, d, missing = "ml")
fitMeasures(g, c("chisq", "df", "cfi", "tli", "rmsea", "srmr"))
subset(standardizedSolution(g), op == "~")[, c("lhs", "rhs", "est.std", "pvalue")]
lavInspect(g, "r2")
