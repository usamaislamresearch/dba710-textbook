p <- read.csv("DBA710_Practice_Set.csv")
L <- reshape(p[, c("employee_id", "remote_status", "sat_q1", "sat_q2", "sat_q3")],
             direction = "long", varying = c("sat_q1", "sat_q2", "sat_q3"),
             v.names = "sat", timevar = "quarter", idvar = "employee_id")
L$quarter <- factor(L$quarter, labels = c("Q1", "Q2", "Q3"))
L$employee_id <- factor(L$employee_id)
summary(aov(sat ~ remote_status * quarter + Error(employee_id / quarter), L))
round(with(L, tapply(sat, list(remote_status, quarter), mean)), 2)
with(L, interaction.plot(quarter, remote_status, sat))
friedman.test(as.matrix(p[, c("sat_q1", "sat_q2", "sat_q3")]))
# Sphericity test and Greenhouse-Geisser: afex::aov_ez(...) reports both
# Simple effects: did satisfaction change within each group?
for (g in c("Hybrid", "On-site")) {
  m <- aov(sat ~ quarter + Error(employee_id / quarter), droplevels(subset(L, remote_status == g)))
  cat(g, "\n"); print(summary(m)[[2]]) }
