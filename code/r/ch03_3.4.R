d <- read.csv("DBA710_Employee_Survey_clean.csv", na.strings = c("", "NA"))
d$engagement_z <- as.numeric(scale(d$engagement_mean))
summary(d$engagement_z)
x <- d$engagement_mean
hist(x, freq = FALSE, breaks = 25, main = "Engagement")
curve(dnorm(x, mean(d$engagement_mean), sd(d$engagement_mean)), add = TRUE, lwd = 2)
pnorm(1.5)      # share of a normal distribution below z = 1.5
