import pandas as pd
d = pd.read_csv("DBA710_Employee_Survey.csv")
d["education"] = pd.Categorical(d["education"], ordered=True,
    categories=["High school", "Associate", "Bachelor", "Master", "Doctorate"])
d["promoted"] = d["promoted"].map({0: "No", 1: "Yes"}).astype("category")
d["left_company"] = d["left_company"].map({0: "Stayed", 1: "Left"}).astype("category")
for v in ["performance_rating", "manager_rating"]:
    d[v] = pd.Categorical(d[v], ordered=True)
print(d[["education", "promoted", "left_company", "performance_rating"]].dtypes)
d.to_pickle("Employee_Survey.pkl")     # keeps the settings, like a .omv file
