# DBA 710 course data: Prairie Ridge Outfitters Employee Survey
# Fictional, simulated data. Re-running this script with the same seed
# reproduces the same file exactly.
# Output: DBA710_Employee_Survey.csv (400 employees in 60 stores + 1 duplicate row)

set.seed(710)
n <- 400

clamp <- function(x, lo, hi) pmin(pmax(x, lo), hi)
likert <- function(latent, k, noise = 0.8) clamp(round(latent + rnorm(length(latent), 0, noise)), 1, k)

employee_id <- sprintf("E%04d", 1001:(1000 + n))
store_id    <- sprintf("S%02d", sample(1:60, n, replace = TRUE))

department <- sample(c("Sales", "Operations", "Marketing", "Finance", "HR"), n,
                     replace = TRUE, prob = c(.38, .30, .14, .10, .08))
remote_status <- ifelse(department %in% c("Sales", "Operations"),
                        sample(c("On-site", "Hybrid", "Remote"), n, TRUE, c(.70, .25, .05)),
                        sample(c("On-site", "Hybrid", "Remote"), n, TRUE, c(.25, .50, .25)))
education <- sample(c("High school", "Associate", "Bachelor", "Master", "Doctorate"), n,
                    replace = TRUE, prob = c(.22, .20, .38, .17, .03))
gender <- sample(c("Woman", "Man", "Another identity"), n, TRUE, c(.49, .48, .03))

tenure_years <- round(rgamma(n, shape = 1.6, rate = 0.3), 1)          # right-skewed
edu_num <- match(education, c("High school", "Associate", "Bachelor", "Master", "Doctorate"))
dept_pay <- c(Sales = 0, Operations = -0.05, Marketing = 0.10, Finance = 0.18, HR = 0.06)[department]
salary <- round(exp(10.55 + 0.09 * edu_num + 0.015 * tenure_years + dept_pay + rnorm(n, 0, 0.18)), -2)
salary[sample(n, 3)] <- c(245000, 268000, 312000)                       # executive outliers

training_hours <- round(rgamma(n, shape = 2, rate = 0.12))
absences <- rpois(n, lambda = 3.2)

# latent attitudes
js_lat <- rnorm(n)
en_lat <- 0.6 * js_lat + rnorm(n, 0, 0.8)
oc_lat <- 0.5 * js_lat + rnorm(n, 0, 0.85)

JS <- sapply(1:5, function(i) likert(3.3 + 0.9 * js_lat, 5))
JS[, 3] <- 6 - JS[, 3]                                                  # JS3 is reverse-worded
EN <- sapply(1:6, function(i) likert(4.6 + 1.1 * en_lat, 7, 0.9))
OC <- sapply(1:4, function(i) likert(3.4 + 0.8 * oc_lat, 5))
colnames(JS) <- paste0("JS", 1:5); colnames(EN) <- paste0("EN", 1:6); colnames(OC) <- paste0("OC", 1:4)

job_sat_mean    <- round(rowMeans(cbind(JS[, -3], 6 - JS[, 3])), 2)
engagement_mean <- round(rowMeans(EN), 2)

perf_lat <- 0.35 * scale(training_hours)[, 1] + 0.30 * en_lat + rnorm(n, 0, 0.9)
performance_rating <- clamp(round(3.2 + 0.8 * perf_lat), 1, 5)
manager_rating     <- clamp(round(3.2 + 0.7 * perf_lat + rnorm(n, 0, 0.6)), 1, 5)

promoted <- rbinom(n, 1, plogis(-2.2 + 0.6 * (performance_rating - 3) + 0.08 * tenure_years))
left_company <- rbinom(n, 1, plogis(-1.4 - 0.8 * js_lat - 0.05 * tenure_years))
exit_reason <- ifelse(left_company == 1,
                      sample(c("Pay", "Manager", "Relocation"), n, TRUE, c(.45, .35, .20)), NA)

ability <- rnorm(n)                                                     # skills test: 10 items, easy to hard
SK <- sapply(seq(-1.5, 1.5, length.out = 10), function(b) rbinom(n, 1, plogis(1.2 * ability - b)))
colnames(SK) <- paste0("SK", 1:10)

sample_flag <- rbinom(n, 1, 0.5)
sample_half <- sample(rep(c("A", "B"), n / 2))

d <- data.frame(employee_id, store_id, department, remote_status, education, gender,
                tenure_years, salary, training_hours, absences, promoted, left_company, exit_reason,
                performance_rating, manager_rating, JS, EN, OC, job_sat_mean, engagement_mean,
                SK, sample_flag, sample_half, stringsAsFactors = FALSE)

# ---- planted data problems (found and fixed in Module 3) ----
d$department[c(17, 88, 203)] <- c("sales", "Opperations", "Mktg")       # mistyped codes
d$training_hours[c(12, 145, 301, 377)] <- 999                            # 999 = "not recorded"
d$salary[c(40, 222, 350)] <- NA                                          # missing values
d$JS2[c(5, 66, 190, 260, 333)] <- NA
d$EN4[c(9, 120, 288)] <- NA
d$tenure_years[c(71)] <- 41.0                                            # long-tenure outlier
d <- rbind(d, d[250, ])                                                  # duplicate employee ID

write.csv(d, "DBA710_Employee_Survey.csv", row.names = FALSE, na = "")
cat("Wrote", nrow(d), "rows and", ncol(d), "columns\n")
