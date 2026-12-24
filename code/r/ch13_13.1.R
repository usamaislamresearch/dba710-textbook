d <- read.csv("DBA710_Employee_Survey_clean.csv", na.strings = c("", "NA"))
s <- subset(d, salary < 200000 & gender %in% c("Man", "Woman"))
s$gender <- relevel(factor(s$gender), ref = "Man")
total  <- lm(salary ~ gender, s)
within <- lm(salary ~ gender + department + education + tenure_years, s)
rbind(total = coef(total)["genderWoman"], within = coef(within)["genderWoman"])
confint(total)["genderWoman", ]; confint(within)["genderWoman", ]
# Draw the DAG at dagitty.net (or with the dagitty R package)
