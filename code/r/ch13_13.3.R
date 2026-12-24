library(sandwich); library(lmtest)
d <- read.csv("DBA710_Employee_Survey_clean.csv", na.strings = c("", "NA"))
a <- subset(d, !is.na(salary))
c(mean = mean(a$salary), median = median(a$salary), trimmed20 = mean(a$salary, trim = 0.2),
  huber_M = MASS::huber(a$salary)$mu)
m_all <- lm(salary ~ tenure_years, a)
coeftest(m_all)                                         # ordinary SE
coeftest(m_all, vcov = vcovHC(m_all, type = "HC3"))     # robust SE
summary(lm(salary ~ tenure_years, subset(a, salary < 200000)))   # without executives
