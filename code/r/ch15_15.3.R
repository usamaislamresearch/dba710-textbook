library(lme4)
s <- read.csv("DBA710_Store_Sales.csv")
m0 <- lmer(sales ~ 1 + (1 | store_id), s)
vc <- as.data.frame(VarCorr(m0)); vc$vcov[1] / sum(vc$vcov)   # ICC
mm <- lmer(sales ~ ad_spend + promotion + foot_traffic + (1 | store_id), s)
summary(mm)$coefficients
summary(lm(sales ~ ad_spend + promotion + foot_traffic, s))$coefficients  # ignores stores
# Total promotion effect: leave out foot traffic, which promotions raise
summary(lmer(sales ~ ad_spend + promotion + (1 | store_id), s))$coefficients
