library(car)
p <- read.csv("DBA710_Practice_Set.csv")
m <- lm(performance_score ~ tenure_years + remote_status + training_hours + self_efficacy, p)
vif(m)
cd <- cooks.distance(m); max(cd); sum(cd > 4 / nrow(p))
shapiro.test(residuals(m))
durbinWatsonTest(m)
par(mfrow = c(2, 2)); plot(m); par(mfrow = c(1, 1))   # residual, Q-Q and Cook's plots
