d <- read.csv("DBA710_Employee_Survey_clean.csv", na.strings = c("", "NA"))
tapply(d$training_hours, d$department, median, na.rm = TRUE)
kw <- kruskal.test(training_hours ~ department, d); kw
n <- sum(!is.na(d$training_hours))
unname(kw$statistic / ((n^2 - 1) / (n + 1)))          # epsilon squared
pairwise.wilcox.test(d$training_hours, d$department, p.adjust.method = "holm")
