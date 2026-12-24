d <- read.csv("DBA710_Employee_Survey.csv", na.strings = c("", "NA"))
for (v in c("department", "remote_status", "education")) {
  tab <- table(d[[v]])
  print(cbind(n = tab, percent = round(100 * prop.table(tab), 1)))
  barplot(sort(tab, decreasing = TRUE), main = v, las = 2)
}
