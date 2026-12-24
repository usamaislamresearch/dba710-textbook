d <- read.csv("DBA710_Employee_Survey.csv", na.strings = c("", "NA"))
d$training_hours[d$training_hours == 999] <- NA   # 999 = missing code
for (v in c("salary", "tenure_years", "training_hours")) {
  x <- na.omit(d[[v]])
  hist(x, breaks = 30, freq = FALSE, main = v, xlab = v)
  lines(density(x), lwd = 2)
}
