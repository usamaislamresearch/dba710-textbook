d <- read.csv("DBA710_Employee_Survey_clean.csv", na.strings = c("", "NA"))
d$left_company <- factor(d$left_company, 0:1, c("Stayed", "Left"))
tab <- table(d$remote_status, d$left_company)
tab
round(100 * prop.table(tab, 1), 1)            # row percentages
test <- chisq.test(tab, correct = FALSE)
test; test$expected
sqrt(test$statistic / (sum(tab) * (min(dim(tab)) - 1)))   # Cramer's V
barplot(t(prop.table(tab, 1)), beside = TRUE, legend.text = TRUE)
