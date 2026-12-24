library(psych)
d <- read.csv("DBA710_Employee_Survey_clean.csv", na.strings = c("", "NA"))
d$JS3r <- 6 - d$JS3
items <- c("JS1", "JS2", "JS3r", "JS4", "JS5", paste0("EN", 1:6), paste0("OC", 1:4))
x <- na.omit(d[items])
KMO(x)$MSA
cortest.bartlett(cor(x), n = nrow(x))
fa.parallel(x, fm = "ml", fa = "fa")                 # parallel analysis and scree
efa <- fa(x, nfactors = 3, fm = "ml", rotate = "oblimin")
print(efa$loadings, cutoff = 0.3, sort = TRUE)
round(efa$Phi, 2)                                    # factor correlations
round(eigen(cor(x))$values, 2)                       # initial eigenvalues
