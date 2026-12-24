library(car); library(emmeans)
d <- read.csv("DBA710_Employee_Survey_clean.csv", na.strings = c("", "NA"))
s <- subset(d, salary < 200000)
m <- lm(salary ~ department + tenure_years, s)
Anova(m, type = 3)
effectsize::eta_squared(Anova(m, type = 3), partial = TRUE)
emmeans(m, ~ department)                              # adjusted (marginal) means
plot(emmeans(m, ~ department))
Anova(lm(salary ~ department * tenure_years, s), type = 3)   # equal-slopes check
