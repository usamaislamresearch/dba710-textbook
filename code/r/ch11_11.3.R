library(MASS); library(nnet)
d <- read.csv("DBA710_Employee_Survey_clean.csv", na.strings = c("", "NA"))
d$performance_rating <- factor(d$performance_rating, ordered = TRUE)
o <- polr(performance_rating ~ training_hours + engagement_mean, d, Hess = TRUE)
summary(o)                                            # coefficients and thresholds
exp(cbind(OR = coef(o), confint.default(o)))
leavers <- subset(d, left_company == 1)
leavers$exit_reason <- relevel(factor(leavers$exit_reason), ref = "Manager")
mn <- multinom(exit_reason ~ job_sat_mean + tenure_years, leavers, trace = FALSE)
s <- summary(mn); exp(s$coefficients); s$coefficients / s$standard.errors  # ORs and z
