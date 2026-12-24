library(car)
d <- read.csv("DBA710_Employee_Survey_clean.csv", na.strings = c("", "NA"))
s <- subset(d, salary < 200000)
s$degree <- ifelse(s$education %in% c("Bachelor", "Master", "Doctorate"), "Degree", "No degree")
m <- lm(salary ~ department * degree, s,
        contrasts = list(department = contr.sum, degree = contr.sum))
Anova(m, type = 3)
effectsize::eta_squared(Anova(m, type = 3), partial = TRUE)
with(s, interaction.plot(department, degree, salary, las = 2))
