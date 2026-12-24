library(psych)
d <- read.csv("DBA710_Employee_Survey_clean.csv", na.strings = c("", "NA"))
v <- c("engagement_mean", "salary", "tenure_years")
describe(d[v])[, c("n", "mean", "sd", "skew", "kurtosis")]
sapply(d[v], function(x) shapiro.test(x)$p.value)
qqnorm(d$salary); qqline(d$salary)
d$ln_salary <- log(d$salary)
c(skew = skew(d$ln_salary, na.rm = TRUE), shapiro_p = shapiro.test(d$ln_salary)$p.value)
