d <- read.csv("DBA710_Employee_Survey_clean.csv", na.strings = c("", "NA"))
msd <- function(x) sprintf("%.2f (%.2f)", mean(x, na.rm = TRUE), sd(x, na.rm = TRUE))
mdn <- function(x) { q <- quantile(x, c(.5, .25, .75), na.rm = TRUE)
  sprintf("%s [%s, %s]", q[1], q[2], q[3]) }
g <- factor(d$remote_status, levels = c("On-site", "Hybrid", "Remote"))
pct <- function(x) sprintf("%.1f", 100 * mean(x, na.rm = TRUE))
deg <- d$education %in% c("Bachelor", "Master", "Doctorate")
table1 <- rbind(
  "Tenure, M (SD)"          = c(msd(d$tenure_years), tapply(d$tenure_years, g, msd)),
  "Training, M (SD)"        = c(msd(d$training_hours), tapply(d$training_hours, g, msd)),
  "Salary, Mdn [IQR]"       = c(mdn(d$salary), tapply(d$salary, g, mdn)),
  "Job satisfaction, M (SD)"= c(msd(d$job_sat_mean), tapply(d$job_sat_mean, g, msd)),
  "Engagement, M (SD)"      = c(msd(d$engagement_mean), tapply(d$engagement_mean, g, msd)),
  "Women, %"                = c(pct(d$gender == "Woman"), tapply(d$gender == "Woman", g, pct)),
  "Bachelor's or higher, %" = c(pct(deg), tapply(deg, g, pct)),
  "Left, %"                 = c(pct(d$left_company), tapply(d$left_company, g, pct)))
colnames(table1) <- c("All", levels(g)); table1
# gtsummary::tbl_summary(d, by = remote_status) builds the same table automatically
