p <- read.csv("DBA710_Practice_Set.csv")
m <- lm(performance_score ~ training_hours, p)
summary(m)                       # intercept, slope, R², F
confint(m)
sigma(m)                         # standard error of the estimate
plot(performance_score ~ training_hours, p); abline(m, lwd = 2)
