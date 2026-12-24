library(lavaan)
d <- read.csv("DBA710_Employee_Survey_clean.csv", na.strings = c("", "NA"))
d$JS3r <- 6 - d$JS3
f <- cfa('JS =~ JS1 + JS2 + JS3r + JS4 + JS5
          EN =~ EN1 + EN2 + EN3 + EN4 + EN5 + EN6
          OC =~ OC1 + OC2 + OC3 + OC4', d, missing = "ml")
ss <- subset(standardizedSolution(f), op == "=~")
lam <- split(ss$est.std, ss$lhs)
t(sapply(lam, function(l) c(CR = sum(l)^2 / (sum(l)^2 + sum(1 - l^2)),
                             AVE = mean(l^2), sqrtAVE = sqrt(mean(l^2)))))
lavInspect(f, "cor.lv")                               # factor correlations
# HTMT: semTools::htmt(model, data = d)  (install.packages("semTools"))
