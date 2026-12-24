o <- read.csv("DBA710_Online_Orders_raw.csv", colClasses = "character")
dim(o)                      # 308 rows, 10 columns
str(o)                      # every column read as text: a first warning sign
sapply(o[c("state", "channel", "category")], function(x) length(unique(x)))
table(o$channel)            # spelling variants of the same three channels
head(o$unit_price, 10); head(o$order_date, 10)
