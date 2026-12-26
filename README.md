# Retail sales and channel margins

[Open the live demo](https://king15232001.github.io/retail-sales-dashboard/) · [Browser test](browser-check.cjs)

![Retail sales and channel margins](preview.png)

Should we invest more in marketplace promotions?

Open **index.html** in Chrome after extracting the entire folder. Select **Contribution margin** to compare monthly margins with the previous year. Choose Marketplace, then Wearables. Switch the breakdown to product and download the CSV. Reset to see all sales.



### Decision memo

2025 sales grew 17.2% to ₹3.21 crore. Contribution grew only 10.3% to ₹72.84 lakh. Overall margin fell from 24.1% to 22.7%.

Marketplace sales grew 43.46%, well above website growth of 5.63%. The marketplace generated ₹12.55 million in sales but only ₹1.39 million in contribution. Stores earned almost twice as much contribution on ₹8.15 million in sales. A shift towards a lower-margin channel helps explain the gap between sales growth and contribution growth.

**Investigate wearables first.** On the marketplace, ₹35,93,195 in net sales yielded ₹1,74,246 in contribution (4.85%). Website wearables earned 22.16%. The simulated marketplace has a higher fee, deeper discounts and higher wearable returns. This comparison alone cannot isolate their individual effects.

**Proposed test.** Randomly assign eligible marketplace wearable shoppers to the current offer or a three-percentage-point smaller discount, holding listings and delivery promises constant. Compare contribution per eligible visitor after the return window. Track conversion and returns as guardrails. Collect exposure and visitor IDs first. The order data cannot measure lost conversions.

### Reproduce the BI report

- Open data/Monthly.xlsx for a 288-row monthly channel and regional extract. Calculate aggregate margin by dividing total contribution by total net sales. Do not average row percentages.
- In Power BI Desktop create a blank query, paste PowerQuery.m into Advanced Editor and change its file path to the extracted orders.csv. Name the query Orders and apply. Add each measure in Measures.dax separately. Format ratios as percentages.
- Use 2025 as the year filter, add region, channel and category slicers, and place Net Sales, Contribution, Contribution Margin and Kept Orders on cards. Plot month against Net Sales and Previous Sales. Add channel bars and a region matrix using the same measures. Check against ₹32,142,262 sales and 15,309 kept orders. Sales.png provides a layout reference. Power BI files are source instructions and expressions, with no native PBIX included.
- Run analysis.sql against data/retail.db in SQLite to reproduce channel growth and category comparisons.

## Rebuild

Use Python 3.10+ to run `python build.py` in this directory. The generator creates its own SQLite database and CSV from a fixed seed. Run `node test_ui.cjs` to verify the annual total and product breakdown. The workbook is a snapshot. Each id represents a single-product order with one or more units. The day, year and month refer to placement. Region and city describe the market. Channel describes the purchase route. Product rolls up to category. Gross is listed value before discount. Revenue is gross less discount for kept orders only. Returned stock is fully recoverable. Fees include shipping and channel charges, including reverse shipping for online returns. Cancelled orders have no revenue or costs. Profit in the database is contribution (revenue minus cost and fees), before fixed costs. Return rate is returned orders divided by kept plus returned orders. Outcomes are final and attributed to the order month.

Prices, promotions, seasonality, fees, regional mix and return probabilities are assumptions in build.py. No customer records or employer data were used.


## Browser check

In this folder, run `npm install --no-save --package-lock=false playwright` and `node browser-check.cjs` with Google Chrome installed. Supply the published URL as an argument to test it instead of the local file.

Font and icon licences are in [THIRD_PARTY.txt](THIRD_PARTY.txt).
