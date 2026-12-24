o <- read.csv("DBA710_Online_Orders_raw.csv", colClasses = "character")
sum(duplicated(o))                       # exact duplicate rows
o[o$order_id %in% o$order_id[duplicated(o$order_id)], c("order_id", "order_date", "quantity")]
o <- o[!duplicated(o), ]                 # keep the first copy
nrow(o); anyDuplicated(o$order_id)       # 300 rows, IDs now unique
