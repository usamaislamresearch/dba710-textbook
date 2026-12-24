lp <- read.csv("DBA710_Layout_Pilot.csv")
lp$size_pair <- factor(lp$size_pair)
tapply(lp$sales, lp$layout_pilot, mean)
t.test(sales ~ layout_pilot, lp)                        # ignores the pairs
a <- aov(sales ~ layout_pilot + size_pair, lp); summary(a)   # randomized block
effectsize::eta_squared(a, partial = TRUE)
w <- reshape(lp[, c("size_pair", "layout_pilot", "sales")], idvar = "size_pair",
             timevar = "layout_pilot", direction = "wide")
t.test(w$sales.New, w$sales.Old, paired = TRUE)        # same result as a paired test
