d <- read.csv("DBA710_Employee_Survey.csv", na.strings = c("", "NA"))
# Probability mass: the percent column of a frequency table
tab <- table(d$absences)
round(100 * prop.table(tab), 1)
barplot(tab, main = "Absences", xlab = "Days absent")
# Probability of a salary range: share of cases in the range
mean(d$salary >= 50000 & d$salary < 60000, na.rm = TRUE)
