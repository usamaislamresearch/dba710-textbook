# Generates DBA710_Online_Orders_raw.csv (messy, for Chapter 0) and
# DBA710_Online_Orders_clean.csv (the answer key). Fixed seed: reruns give the same files.
set.seed(2710)
n <- 300
states_true <- sample(c("MN", "WI", "IA", "ND", "SD", "IL", "MI", "NE"), n, TRUE,
                      prob = c(.40, .15, .10, .05, .05, .10, .10, .05))
channel_true <- sample(c("Web", "App", "Store"), n, TRUE, prob = c(.45, .35, .20))
cat_true <- sample(c("Apparel", "Footwear", "Camping", "Climbing", "Accessories"), n, TRUE)
base_price <- c(Apparel = 49, Footwear = 119, Camping = 189, Climbing = 79, Accessories = 24)
price <- round(base_price[cat_true] * runif(n, .6, 1.5), 2) - 0.01
price <- round(price, 2)
qty <- sample(1:6, n, TRUE, prob = c(.45, .25, .12, .08, .06, .04))
disc <- sample(c(0, .10, .15, .20), n, TRUE, prob = c(.55, .25, .12, .08))
date_true <- sort(as.Date("2026-01-01") + sample(0:364, n, TRUE))
rating <- sample(1:5, n, TRUE, prob = c(.05, .08, .2, .35, .32))
rating[sample(n, 30)] <- NA
clean <- data.frame(
  order_id = sprintf("O%05d", 10001:(10000 + n)),
  order_date = date_true,
  customer_id = sprintf("C%04d", sample(1000:1999, n, TRUE)),
  state = states_true, channel = channel_true, category = cat_true,
  quantity = qty, unit_price = price, discount = disc, rating = rating)

# ---- introduce the flaws ----
raw <- clean
raw$order_date <- format(clean$order_date, "%Y-%m-%d")
i <- sample(n, 75); raw$order_date[i] <- format(clean$order_date[i], "%m/%d/%Y")
j <- sample(setdiff(1:n, i), 45); raw$order_date[j] <- format(clean$order_date[j], "%b %d, %Y")
full <- c(MN = "Minnesota", WI = "Wisconsin", IA = "Iowa", ND = "North Dakota",
          SD = "South Dakota", IL = "Illinois", MI = "Michigan", NE = "Nebraska")
k <- sample(n, 30); raw$state[k] <- full[clean$state[k]]
k <- sample(n, 20); raw$state[k] <- tolower(clean$state[k])
k <- sample(n, 12); raw$state[k] <- paste0(" ", clean$state[k], " ")
ch_var <- list(Web = c("web", "WEB", "Web "), App = c("app", "Mobile App", "APP"),
               Store = c("In-store", "store"))
k <- sample(n, 50); raw$channel[k] <- sapply(clean$channel[k], function(x) sample(ch_var[[x]], 1))
k <- sample(n, 15); raw$category[k] <- paste0(clean$category[k], " ")
raw$customer_id <- as.character(raw$customer_id)
k <- sample(n, 10); raw$customer_id[k] <- tolower(clean$customer_id[k])
raw$quantity <- as.character(clean$quantity)
neg <- sample(n, 3); raw$quantity[neg] <- as.character(-clean$quantity[neg])   # sign typos
big <- sample(setdiff(1:n, neg), 1); raw$quantity[big] <- "500"                 # typo for 5
clean$quantity[big] <- 5
txt <- sample(setdiff(1:n, c(neg, big)), 2); raw$quantity[txt] <- c("two", "3 units")
clean$quantity[txt] <- c(2, 3)
raw$unit_price <- as.character(clean$unit_price)
k <- sample(n, 120); raw$unit_price[k] <- paste0("$", formatC(clean$unit_price[k], format = "f", digits = 2))
k2 <- sample(setdiff(1:n, k), 15); raw$unit_price[k2] <- paste(clean$unit_price[k2], "USD")
raw$discount <- as.character(clean$discount)
k <- sample(which(clean$discount > 0), 40); raw$discount[k] <- paste0(round(100 * clean$discount[k]), "%")
raw$rating <- as.character(clean$rating)
miss <- which(is.na(clean$rating))
raw$rating[miss] <- sample(c("", "N/A", "-", "unknown"), length(miss), TRUE)
bad <- sample(setdiff(1:n, miss), 2); raw$rating[bad] <- c("0", "55")
clean$rating[bad] <- NA                                                       # impossible: set missing
dups <- sample(n, 8)
raw <- rbind(raw, raw[dups, ]); raw <- raw[order(raw$order_id), ]
# negative quantities: the sign is a typo, so the clean value is positive (already in clean)
clean$order_total <- round(clean$quantity * clean$unit_price * (1 - clean$discount), 2)
write.csv(raw, "DBA710_Online_Orders_raw.csv", row.names = FALSE)
clean$order_date <- format(clean$order_date, "%Y-%m-%d")
write.csv(clean, "DBA710_Online_Orders_clean.csv", row.names = FALSE)
