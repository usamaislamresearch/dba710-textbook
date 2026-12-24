# Read the raw survey and look at the job-satisfaction items
d <- read.csv("DBA710_Employee_Survey.csv", na.strings = c("", "NA"))
dim(d)                                   # rows (employees) and columns (variables)
head(d[, c("employee_id", "JS1", "JS2", "JS3", "JS4", "JS5", "job_sat_mean")])
# Keep a note that JS3 is reverse-worded
attr(d$JS3, "description") <- "Reverse-worded: I often think about quitting"
