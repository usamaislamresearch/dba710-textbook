# DBA 710 course data: Practice Set and Store Sales (simulated; fixed seeds)
clamp <- function(x, lo, hi) pmin(pmax(x, lo), hi)

# ---------------- Practice Set: 200 employees followed through the hybrid policy
set.seed(4710); n <- 200
employee_id <- sprintf("P%03d", 1:n)
satisfaction_before <- clamp(round(rnorm(n, 3.30, 0.70), 1), 1, 5)
satisfaction_after  <- clamp(round(satisfaction_before + rnorm(n, 0.18, 0.45), 1), 1, 5)
rb <- rbinom(n, 1, 0.55)
ra <- ifelse(rb == 1, rbinom(n, 1, 0.90), rbinom(n, 1, 0.35))
recommend_before <- factor(rb, 0:1, c("No", "Yes"))
recommend_after  <- factor(ra, 0:1, c("No", "Yes"))
# added in a second draw so the variables above are unchanged
set.seed(4711)
remote_status <- sample(c("On-site", "Hybrid"), n, TRUE, c(.5, .5))
base <- rnorm(n, 3.3, 0.6)
lift <- ifelse(remote_status == "Hybrid", 0.25, 0.05)
sat_q1 <- clamp(round(base + rnorm(n, 0, .35), 1), 1, 5)
sat_q2 <- clamp(round(base + lift * 0.6 + rnorm(n, 0, .35), 1), 1, 5)
sat_q3 <- clamp(round(base + lift + rnorm(n, 0, .35), 1), 1, 5)
training_hours <- round(rgamma(n, 2.2, 0.13))
self_efficacy <- clamp(round(3 + 0.045 * training_hours + rnorm(n, 0, .6), 1), 1, 5)
performance_score <- round(clamp(50 + 6 * self_efficacy + 0.15 * training_hours + rnorm(n, 0, 6), 0, 100))
tenure_years <- round(rgamma(n, 1.6, 0.3), 1)
p <- data.frame(employee_id, remote_status, satisfaction_before, satisfaction_after,
                recommend_before, recommend_after, sat_q1, sat_q2, sat_q3,
                training_hours, self_efficacy, performance_score, tenure_years)
write.csv(p, "DBA710_Practice_Set.csv", row.names = FALSE)

# ---------------- Store Sales: 60 stores x 24 months
set.seed(9710)
stores <- data.frame(store_id = sprintf("S%02d", 1:60),
                     state = sample(c("MN", "WI", "IA", "ND", "SD", "IL", "MI", "NE"), 60, TRUE),
                     store_size = sample(c("Small", "Medium", "Large"), 60, TRUE, c(.35, .4, .25)))
stores$region <- ifelse(stores$state %in% c("MN", "WI", "MI"), "North",
                 ifelse(stores$state %in% c("ND", "SD", "NE"), "Plains", "Central"))
stores$sqft <- round(c(Small = 8000, Medium = 14000, Large = 22000)[stores$store_size] * runif(60, .85, 1.15), -2)
stores$store_effect <- rnorm(60, 0, 18)
# size pairs for the layout pilot: 20 pairs matched on size
o <- order(stores$sqft)[1:40]
stores$size_pair <- NA; stores$layout_pilot <- NA
for (k in 1:20) { ids <- o[(2 * k - 1):(2 * k)]; stores$size_pair[ids] <- k
  stores$layout_pilot[ids] <- sample(c("Old", "New")) }
g <- expand.grid(month = 1:24, s = 1:60)
d <- cbind(stores[g$s, ], month = g$month)
d$season <- sin(2 * pi * (d$month - 4) / 12)
d$ad_spend <- round(clamp(rnorm(nrow(d), 6 + d$sqft / 4000, 1.5), 1, 20), 1)          # $ thousands
d$promotion <- rbinom(nrow(d), 1, 0.3)
d$foot_traffic <- round(clamp(rnorm(nrow(d), 3000 + d$sqft * 0.25 + 400 * d$season + 350 * d$promotion, 500), 500, 12000))
new_layout <- !is.na(d$layout_pilot) & d$layout_pilot == "New" & d$month >= 13
d$sales <- round(clamp(40 + d$sqft * 0.006 + 3.2 * d$ad_spend + 0.012 * d$foot_traffic + 12 * d$promotion +
                       8 * new_layout + d$store_effect + rnorm(nrow(d), 0, 12), 20, 400), 1)   # $ thousands
d$returns_per_week <- rnbinom(nrow(d), mu = exp(0.6 + 0.00004 * d$sqft + 0.35 * d$promotion), size = 6)
d$customer_sat <- clamp(round(3.6 + 0.004 * d$store_effect + 0.15 * new_layout + rnorm(nrow(d), 0, .35), 1), 1, 5)
out <- d[, c("store_id", "state", "region", "store_size", "sqft", "size_pair", "layout_pilot", "month",
             "ad_spend", "promotion", "foot_traffic", "sales", "returns_per_week", "customer_sat")]
write.csv(out, "DBA710_Store_Sales.csv", row.names = FALSE, na = "")
cat("practice", nrow(p), "store-months", nrow(out), "\n")
