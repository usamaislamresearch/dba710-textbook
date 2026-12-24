p <- read.csv("DBA710_Practice_Set.csv")
tab <- table(before = p$recommend_before, after = p$recommend_after)
tab
round(100 * prop.table(tab, 1), 1); round(100 * prop.table(tab, 2), 1)
mcnemar.test(tab, correct = FALSE)
