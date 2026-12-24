s <- read.csv("DBA710_Store_Sales.csv")
s$store_size <- factor(s$store_size, levels = c("Small", "Medium", "Large"))
aggregate(cbind(ad_spend, sales) ~ store_size, s, mean)       # the confounder's two links
unadj <- lm(sales ~ ad_spend, s)                              # unadjusted
adj   <- lm(sales ~ ad_spend + store_size, s)                 # adjusted for store size
cbind(unadjusted = coef(unadj)["ad_spend"], adjusted = coef(adj)["ad_spend"])
confint(unadj)["ad_spend", ]; confint(adj)["ad_spend", ]
c(R2_unadj = summary(unadj)$r.squared, R2_adj = summary(adj)$r.squared)
(coef(unadj)["ad_spend"] - coef(adj)["ad_spend"]) / coef(unadj)["ad_spend"]   # % change
sapply(split(s, s$store_size), function(x) coef(lm(sales ~ ad_spend, x))[2])  # stratified slopes
# Store-clustered standard error: allows for the 24 months from each store
adj <- lm(sales ~ ad_spend + store_size, s)
sqrt(sandwich::vcovCL(adj, cluster = s$store_id)["ad_spend", "ad_spend"])
