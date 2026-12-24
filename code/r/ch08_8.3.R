d <- read.csv("DBA710_Employee_Survey_clean.csv", na.strings = c("", "NA"))
m <- glm(left_company ~ job_sat_mean, family = binomial, data = d)
summary(m)
exp(cbind(OR = coef(m), confint.default(m)))          # odds ratios
s <- read.csv("DBA710_Store_Sales.csv")
p <- glm(returns_per_week ~ factor(promotion), family = poisson, data = s)
exp(cbind(IRR = coef(p), confint.default(p)))         # rate ratios
# Store-clustered interval: allows for the 24 months from each store
se <- sqrt(diag(sandwich::vcovCL(p, cluster = s$store_id)))
round(exp(coef(p)[2] + c(low = -1.96, high = 1.96) * se[2]), 2)
