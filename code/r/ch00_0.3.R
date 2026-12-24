o <- read.csv("DBA710_Online_Orders_raw.csv", colClasses = "character")
o$state <- toupper(trimws(o$state))                    # trim spaces, one case
full <- c(MINNESOTA = "MN", WISCONSIN = "WI", IOWA = "IA", "NORTH DAKOTA" = "ND",
          "SOUTH DAKOTA" = "SD", ILLINOIS = "IL", MICHIGAN = "MI", NEBRASKA = "NE")
o$state <- ifelse(o$state %in% names(full), full[o$state], o$state)   # names to codes
ch <- tolower(trimws(o$channel))
o$channel <- c(web = "Web", app = "App", "mobile app" = "App",
               store = "Store", "in-store" = "Store")[ch]            # a lookup table
o$category <- trimws(o$category)
o$customer_id <- toupper(trimws(o$customer_id))
table(o$state); table(o$channel, useNA = "ifany"); table(o$category)
