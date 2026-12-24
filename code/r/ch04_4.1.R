# The five steps in code: hypotheses, alpha, test, p-value, decision
p <- read.csv("DBA710_Practice_Set.csv")
res <- t.test(p$training_hours, mu = 20)                          # two-tailed
res_one <- t.test(p$training_hours, mu = 20, alternative = "less") # one-tailed
c(two_tailed_p = res$p.value, one_tailed_p = res_one$p.value)
