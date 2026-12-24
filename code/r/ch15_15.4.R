library(psych); library(lavaan)
d <- read.csv("DBA710_Employee_Survey_clean.csv", na.strings = c("", "NA"))
d$JS3r <- 6 - d$JS3
items <- c("JS1", "JS2", "JS3r", "JS4", "JS5", paste0("EN", 1:6), paste0("OC", 1:4))
A <- subset(d, sample_half == "A"); B <- subset(d, sample_half == "B")
efa <- fa(na.omit(A[items]), nfactors = 3, fm = "ml", rotate = "oblimin")
print(efa$loadings, cutoff = 0.3, sort = TRUE)
f <- cfa('JS =~ JS1 + JS2 + JS3r + JS4 + JS5
          EN =~ EN1 + EN2 + EN3 + EN4 + EN5 + EN6
          OC =~ OC1 + OC2 + OC3 + OC4', B, missing = "ml")
fitMeasures(f, c("chisq", "df", "pvalue", "cfi", "tli", "rmsea", "srmr"))
