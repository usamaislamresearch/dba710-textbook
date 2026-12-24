library(MASS)
s <- read.csv("DBA710_Store_Sales.csv")
c(mean = mean(s$returns_per_week), variance = var(s$returns_per_week))
pm <- glm(returns_per_week ~ foot_traffic + promotion + store_size, family = poisson, s)
sum(residuals(pm, "pearson")^2) / pm$df.residual       # dispersion
nb <- glm.nb(returns_per_week ~ foot_traffic + promotion + store_size, s)
AIC(pm, nb)
exp(cbind(IRR = coef(nb), confint.default(nb)))
