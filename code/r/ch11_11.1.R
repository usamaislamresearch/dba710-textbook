d <- read.csv("DBA710_Employee_Survey_clean.csv", na.strings = c("", "NA"))
d$remote_status <- relevel(factor(d$remote_status), ref = "On-site")
m <- glm(left_company ~ job_sat_mean + engagement_mean + tenure_years + remote_status,
         family = binomial, data = d)
summary(m)
exp(cbind(OR = coef(m), confint.default(m)))
m0 <- glm(left_company ~ 1, family = binomial, data = m$model)
anova(m0, m, test = "Chisq")                           # overall model test
1 - m$deviance / m0$deviance                           # McFadden R²
new <- data.frame(job_sat_mean = c(2.5, 3.5, 4.5), engagement_mean = mean(d$engagement_mean),
                  tenure_years = mean(d$tenure_years), remote_status = "On-site")
predict(m, new, type = "response")                     # predicted probabilities
