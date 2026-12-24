d <- read.csv("DBA710_Employee_Survey.csv", na.strings = c("", "NA"))
# Ordinal: ordered factor with the levels in order
d$education <- factor(d$education, ordered = TRUE,
  levels = c("High school", "Associate", "Bachelor", "Master", "Doctorate"))
# Nominal with labels
d$promoted     <- factor(d$promoted, levels = c(0, 1), labels = c("No", "Yes"))
d$left_company <- factor(d$left_company, levels = c(0, 1), labels = c("Stayed", "Left"))
d$performance_rating <- factor(d$performance_rating, ordered = TRUE)
d$manager_rating     <- factor(d$manager_rating, ordered = TRUE)
str(d[, c("education", "promoted", "left_company", "performance_rating")])
saveRDS(d, "Employee_Survey.rds")        # keeps the settings, like a .omv file
