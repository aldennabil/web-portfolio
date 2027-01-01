"""Rebuild the two aggregate Olist charts without exporting individual records.
Run with Python, pandas and matplotlib. Pass the Olist CSV folder as argument.
"""
from pathlib import Path
import sys

import matplotlib.pyplot as plt
from matplotlib.ticker import PercentFormatter
import pandas as pd

source = Path(sys.argv[1])
target = Path(__file__).parent / "figures"
target.mkdir(exist_ok=True)
orders = pd.read_csv(source / "olist_orders_dataset.csv")
assert orders.order_id.is_unique
dates = ["order_delivered_customer_date", "order_estimated_delivery_date"]
valid = orders.loc[orders.order_status.eq("delivered")].dropna(subset=dates).copy()
actual, estimate = [pd.to_datetime(valid[c]).dt.normalize() for c in dates]
valid["late"] = actual > estimate
reviews = pd.read_csv(source / "olist_order_reviews_dataset.csv")
scores = reviews.groupby("order_id").review_score.mean()
reviewed = valid.join(scores, on="order_id")
summary = reviewed.groupby("late").review_score.agg(["size", "count", "mean"])
print(summary, valid.late.mean())
assert len(valid) == 96470 and valid.late.sum() == 6534
assert summary["count"].sum() == 95824
assert summary["mean"].round(2).tolist() == [4.29, 2.27]
orange = "#c83709"
ink = "#252420"


def plot(title, note):
    fig, ax = plt.subplots(figsize=(10, 5.7))
    fig.subplots_adjust(left=.09, right=.95, top=.74, bottom=.21)
    fig.text(.06, .865, title, size=21, color=ink, weight="bold")
    fig.text(.06, .797, note, size=12, color="#605f5b")
    ax.spines[:].set_visible(False)
    ax.tick_params(length=0, pad=12, colors=ink, labelsize=11)
    return fig, ax


fig, ax = plot("Ratings by delivery status", "Mean score out of 5, with one vote per reviewed order")
values = summary["mean"].to_numpy()[::-1]
ax.barh(["Late", "On time"], values, height=.54, color=[orange, ink])
ax.set_xlim(0, 5)
ax.set_axisbelow(True)
ax.grid(axis="x", color="#eeeae7")
fig.subplots_adjust(left=.16)
for i, value in enumerate(values):
    ax.text(value + .07, i, f"{value:.2f}", va="center", size=15, weight="bold")
fig.text(.06, .052, "Olist  /  89,443 on-time and 6,381 late orders with reviews. Same-day arrivals count as on time.", size=10)
fig.savefig(target / "20_0.svg")
q = valid.groupby(pd.to_datetime(valid.order_purchase_timestamp).dt.to_period("Q")).late.mean()
q = q.loc["2017Q1":"2018Q2"]
fig, ax = plot("Late deliveries by purchase quarter", "Share of delivered orders that arrived after the estimated date")
ax.bar([str(x)[:4] + " Q" + str(x.quarter) for x in q.index], q, color=[orange if x == q.max() else ink for x in q], width=.56)
for i, value in enumerate(q):
    ax.text(i, value + .005, f"{value:.1%}", ha="center", weight="bold", size=12)
ax.set_ylim(0, .155)
ax.set_yticks([0,.05,.10,.15])
ax.yaxis.set_major_formatter(PercentFormatter(1,0))
ax.grid(axis="y", color="#eeeae7")
ax.set_axisbelow(True)
fig.text(.06, .052, "Olist  /  Full quarters from January 2017 to June 2018. Both delivery dates must be recorded.", size=10)
fig.savefig(target / "20_1.svg")
