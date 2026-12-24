library(cluster)
d <- read.csv("DBA710_Employee_Survey_clean.csv", na.strings = c("", "NA"))
x <- na.omit(d[, c("left_company", "job_sat_mean", "engagement_mean",
                   "training_hours", "salary", "tenure_years")])
x <- subset(x, salary < 200000)
z <- scale(x[, -1])                                   # standardize first
set.seed(710)
wss <- sapply(1:8, function(k) kmeans(z, k, nstart = 50)$tot.withinss)
plot(1:8, wss, type = "b", xlab = "k", ylab = "Within-cluster SS")   # elbow
set.seed(710); km <- kmeans(z, 3, nstart = 50)
table(km$cluster)
round(aggregate(x[, -1], list(cluster = km$cluster), mean), 2)       # profiles
km$betweenss / km$totss
mean(silhouette(km$cluster, dist(z))[, 3])
round(tapply(x$left_company, km$cluster, mean), 3)                   # turnover by cluster
