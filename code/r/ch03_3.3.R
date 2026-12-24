d <- read.csv("DBA710_Employee_Survey.csv", na.strings = c("", "NA"))
d <- d[!duplicated(d$employee_id), ]
b <- boxplot(d[, c("salary", "tenure_years")])     # points beyond the whiskers
b$out                                              # the IQR-rule outliers
which(d$salary %in% boxplot.stats(d$salary)$out)   # their row numbers
d$tenure_z <- as.numeric(scale(d$tenure_years))
d[abs(d$tenure_z) > 3, c("employee_id", "tenure_years", "tenure_z")]
