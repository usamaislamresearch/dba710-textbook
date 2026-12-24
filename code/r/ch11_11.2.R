library(pROC)
d <- read.csv("DBA710_Employee_Survey_clean.csv", na.strings = c("", "NA"))
m <- glm(left_company ~ job_sat_mean + engagement_mean + tenure_years + remote_status,
         family = binomial, data = d)
prob <- fitted(m); y <- m$y
for (cut in c(0.5, 0.3, 0.2)) {
  pred <- as.integer(prob > cut)
  cat("cut-off", cut, " accuracy", round(mean(pred == y), 3),
      " sensitivity", round(mean(pred[y == 1] == 1), 3),
      " specificity", round(mean(pred[y == 0] == 0), 3), "\n")
}
table(predicted = prob > 0.2, actual = y)
r <- roc(y, prob); auc(r); plot(r)
