import pandas as pd, pingouin as pg
lp = pd.read_csv("DBA710_Layout_Pilot.csv")
print(lp.groupby("layout_pilot")["sales"].mean())
print(pg.ttest(lp.loc[lp.layout_pilot == "New", "sales"], lp.loc[lp.layout_pilot == "Old", "sales"]))
print(pg.anova(lp, dv="sales", between=["layout_pilot", "size_pair"], ss_type=2))  # block design
w = lp.pivot(index="size_pair", columns="layout_pilot", values="sales")
print(pg.ttest(w["New"], w["Old"], paired=True))            # same as a paired test
# The block ANOVA has one store per cell, so pingouin cannot estimate an interaction;
# its layout row matches the jamovi main-effects model
