o <- read.csv("DBA710_Online_Orders_raw.csv", colClasses = "character")
table(o$rating, useNA = "ifany")                         # spot the missing codes
o$rating[o$rating %in% c("", "N/A", "-", "unknown")] <- NA
o$rating <- as.numeric(o$rating)
o[!is.na(o$rating) & !o$rating %in% 1:5, c("order_id", "rating")]   # impossible values
o$rating[!o$rating %in% 1:5] <- NA
q <- suppressWarnings(as.numeric(o$quantity))
o[!is.na(q) & (q < 1 | q > 20), c("order_id", "quantity")]           # rule: 1 to 20 items
q <- abs(q); q[q == 500] <- 5                             # sign typos; 500 was meant as 5
sum(is.na(o$rating))
