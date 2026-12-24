p <- read.csv("DBA710_Practice_Set.csv")
m1 <- lm(performance_score ~ tenure_years + remote_status, p)
m2 <- update(m1, . ~ . + training_hours + self_efficacy)
anova(m1, m2)                                     # Delta R² F test
c(R2_1 = summary(m1)$r.squared, R2_2 = summary(m2)$r.squared)
AIC(m1, m2); BIC(m1, m2)
c(RMSE_1 = sqrt(mean(residuals(m1)^2)), RMSE_2 = sqrt(mean(residuals(m2)^2)))
