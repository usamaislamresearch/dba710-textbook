d <- read.csv("DBA710_Employee_Survey_clean.csv", na.strings = c("", "NA"))
d$JS3r <- 6 - d$JS3
items <- c("JS1", "JS2", "JS3r", "JS4", "JS5", paste0("EN", 1:6), paste0("OC", 1:4))
summary(prcomp(na.omit(d[items]), scale. = TRUE))   # PCA, for comparison
