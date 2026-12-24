library(boot); library(car)
p <- read.csv("DBA710_Practice_Set.csv")
a  <- lm(self_efficacy ~ training_hours, p)
bc <- lm(performance_score ~ self_efficacy + training_hours, p)
c(a = coef(a)[2], b = coef(bc)["self_efficacy"], direct = coef(bc)["training_hours"],
  indirect = coef(a)[2] * coef(bc)["self_efficacy"],
  total = coef(lm(performance_score ~ training_hours, p))[2])
ind <- function(x, i) { y <- x[i, ]
  coef(lm(self_efficacy ~ training_hours, y))[2] *
  coef(lm(performance_score ~ self_efficacy + training_hours, y))["self_efficacy"] }
set.seed(710); boot.ci(boot(p, ind, R = 5000), type = "perc")
# Moderation: does the tenure premium differ by department?
d <- read.csv("DBA710_Employee_Survey_clean.csv", na.strings = c("", "NA"))
s <- subset(d, salary < 200000)
m0 <- lm(salary ~ department + tenure_years, s); m1 <- lm(salary ~ department * tenure_years, s)
anova(m0, m1)
emmeans::emtrends(m1, ~ department, var = "tenure_years")   # simple slopes
# Sensitivity check: the interaction without the 41-year tenure record
s2 <- subset(s, employee_id != "E1071")
anova(lm(salary ~ department + tenure_years, s2), lm(salary ~ department * tenure_years, s2))
