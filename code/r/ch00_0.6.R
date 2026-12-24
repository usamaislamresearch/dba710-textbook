# The whole cleaning script: raw file in, clean file and log out
o <- read.csv("DBA710_Online_Orders_raw.csv", colClasses = "character")
log <- c(sprintf("Read %d rows", nrow(o)))
o <- o[!duplicated(o), ]; log <- c(log, sprintf("Removed duplicates: %d rows left", nrow(o)))
full <- c(MINNESOTA = "MN", WISCONSIN = "WI", IOWA = "IA", "NORTH DAKOTA" = "ND",
          "SOUTH DAKOTA" = "SD", ILLINOIS = "IL", MICHIGAN = "MI", NEBRASKA = "NE")
o$state <- toupper(trimws(o$state))
o$state <- ifelse(o$state %in% names(full), full[o$state], o$state)
o$channel <- c(web = "Web", app = "App", "mobile app" = "App", store = "Store",
               "in-store" = "Store")[tolower(trimws(o$channel))]
o$category <- trimws(o$category); o$customer_id <- toupper(trimws(o$customer_id))
log <- c(log, "Standardized state, channel, category and customer_id")
d <- as.Date(o$order_date, "%Y-%m-%d")
d[is.na(d)] <- as.Date(o$order_date[is.na(d)], "%m/%d/%Y")
d[is.na(d)] <- as.Date(o$order_date[is.na(d)], "%b %d, %Y"); o$order_date <- d
o$unit_price <- as.numeric(gsub("[$, ]|USD", "", o$unit_price))
pct <- grepl("%", o$discount)
o$discount <- as.numeric(sub("%", "", o$discount)) / ifelse(pct, 100, 1)
q <- o$quantity; q[q == "two"] <- "2"; q <- abs(as.numeric(sub(" units", "", q)))
q[q == 500] <- 5; o$quantity <- q
log <- c(log, "Converted dates, prices, discounts and quantities; fixed 3 negative and 1 x100 quantity")
o$rating[o$rating %in% c("", "N/A", "-", "unknown")] <- NA
o$rating <- as.numeric(o$rating); o$rating[!o$rating %in% 1:5] <- NA
log <- c(log, sprintf("Rating: missing codes and 2 impossible values set to missing (%d missing)",
                      sum(is.na(o$rating))))
o$order_total <- round(o$quantity * o$unit_price * (1 - o$discount), 2)
stopifnot(!anyDuplicated(o$order_id), all(o$quantity >= 1), all(o$rating %in% c(1:5, NA)))
write.csv(o, "Online_Orders_clean_mine.csv", row.names = FALSE)
writeLines(log, "cleaning_log.txt"); cat(log, sep = "\n")
