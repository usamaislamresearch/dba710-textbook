d <- read.csv("DBA710_Employee_Survey.csv", na.strings = c("", "NA"))
# Recode the mistyped departments
table(d$department)
d$department_clean <- d$department
d$department_clean[d$department == "sales"]       <- "Sales"
d$department_clean[d$department == "Opperations"] <- "Operations"
d$department_clean[d$department == "Mktg"]        <- "Marketing"
table(d$department_clean)
# Declare 999 as missing
d$training_hours[d$training_hours == 999] <- NA
# Find and remove the duplicate
d$employee_id[duplicated(d$employee_id)]
d <- d[!duplicated(d$employee_id), ]
nrow(d)
write.csv(d, "Employee_Survey_clean_mine.csv", row.names = FALSE)
