o <- read.csv("DBA710_Online_Orders_raw.csv", colClasses = "character")
# Dates in three formats: try each format in turn
d <- as.Date(o$order_date, "%Y-%m-%d")
d[is.na(d)] <- as.Date(o$order_date[is.na(d)], "%m/%d/%Y")
d[is.na(d)] <- as.Date(o$order_date[is.na(d)], "%b %d, %Y")
sum(is.na(d)); o$order_date <- d
# Prices: strip "$" and "USD", then convert
o$unit_price <- as.numeric(gsub("[$, ]|USD", "", o$unit_price))
# Discounts: "15%" and 0.15 mean the same thing
pct <- grepl("%", o$discount)
o$discount <- as.numeric(sub("%", "", o$discount)) / ifelse(pct, 100, 1)
# Quantities written as words
o$quantity[o$quantity == "two"] <- "2"
o$quantity <- as.numeric(sub(" units", "", o$quantity))
summary(o[c("order_date", "unit_price", "discount", "quantity")])
