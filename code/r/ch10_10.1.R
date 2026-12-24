library(car)
d <- read.csv("DBA710_Employee_Survey_clean.csv", na.strings = c("", "NA"))
s <- subset(d, salary < 200000)
aggregate(salary ~ department, s, function(x) c(n = length(x), mean = mean(x), sd = sd(x)))
leveneTest(salary ~ factor(department), s)
a <- aov(salary ~ department, s); summary(a)          # Fisher's ANOVA
effectsize::eta_squared(a); effectsize::omega_squared(a)
oneway.test(salary ~ department, s)                   # Welch's ANOVA
TukeyHSD(a)
boxplot(salary ~ department, s, las = 2)
