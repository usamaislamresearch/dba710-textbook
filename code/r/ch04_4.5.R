library(effectsize)
d <- read.csv("DBA710_Employee_Survey_clean.csv", na.strings = c("", "NA"))
# One sample
t.test(d$training_hours, mu = 20); cohens_d(d$training_hours, mu = 20)
wilcox.test(d$training_hours, mu = 20, exact = FALSE)
shapiro.test(d$training_hours); qqnorm(d$training_hours); qqline(d$training_hours)
# Independent samples (Welch by default in R)
t.test(engagement_mean ~ promoted, d); cohens_d(engagement_mean ~ promoted, data = d)
wilcox.test(engagement_mean ~ promoted, d, exact = FALSE)
car::leveneTest(engagement_mean ~ factor(promoted), d)
# Paired samples
p <- read.csv("DBA710_Practice_Set.csv")
t.test(p$satisfaction_after, p$satisfaction_before, paired = TRUE)
cohens_d(p$satisfaction_after, p$satisfaction_before, paired = TRUE)
wilcox.test(p$satisfaction_after, p$satisfaction_before, paired = TRUE, exact = FALSE)
# Did the change differ between hybrid and on-site employees?
change <- p$satisfaction_after - p$satisfaction_before
tapply(change, p$remote_status, mean); t.test(change ~ p$remote_status)
