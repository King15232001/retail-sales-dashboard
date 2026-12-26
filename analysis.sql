-- Compare sales growth with margin movement, holding the channel constant.
WITH annual AS (
 SELECT year, channel, SUM(revenue) sales, SUM(profit) contribution,
 100.0*SUM(profit)/SUM(revenue) margin
 FROM orders GROUP BY year,channel
)
SELECT b.channel,b.sales,b.contribution,ROUND(b.margin,2) margin_pct,
 ROUND(100.0*(b.sales-a.sales)/a.sales,2) growth_pct,
 ROUND(b.margin-a.margin,2) margin_change_pp
FROM annual a JOIN annual b ON b.year=a.year+1 AND b.channel=a.channel;

-- Compare realised economics, including reverse shipping.
SELECT category,channel,SUM(revenue) sales,SUM(profit) contribution,
 ROUND(100.0*SUM(profit)/SUM(revenue),2) margin_pct,
 ROUND(100.0*SUM(status='Returned')/SUM(status!='Cancelled'),2) return_pct,
 SUM(fees) fees_inr FROM orders WHERE year=2025
 GROUP BY category,channel ORDER BY margin_pct;
