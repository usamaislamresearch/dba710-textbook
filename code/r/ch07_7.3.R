library(psych)
d <- read.csv("DBA710_Employee_Survey_clean.csv", na.strings = c("", "NA"))
d$JS3r <- 6 - d$JS3
items <- c("JS1", "JS2", "JS3r", "JS4", "JS5", paste0("EN", 1:6), paste0("OC", 1:4))
efa <- fa(d[items], nfactors = 3, fm = "ml", rotate = "oblimin", scores = "regression")
head(efa$scores)                                     # factor scores
d$oc_mean <- rowMeans(d[, paste0("OC", 1:4)], na.rm = TRUE)   # item-mean score
