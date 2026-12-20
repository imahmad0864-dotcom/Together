import Icon from "../Icon";

const sparklinePaths = [
  "M2 25 12 20 21 22 32 12 42 17 53 7 65 12 78 3",
  "M2 24 13 17 23 19 32 10 43 14 53 5 64 9 78 2",
  "M2 6 13 10 22 8 33 17 43 13 53 22 65 17 78 25",
  "M2 22 12 16 22 18 32 9 43 12 53 6 65 11 78 3",
];

export default function AssetPriceCard({ coin, index }) {
  const positive = typeof coin.change24hPercent === "number" && coin.change24hPercent >= 0;
  const price = typeof coin.priceUsd === "number"
    ? new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: coin.priceUsd < 1 ? 5 : 2 }).format(coin.priceUsd)
    : "—";

  return (
    <article className={`master-asset-card${index === 0 ? " master-asset-highlight" : ""}`}>
      <div className="asset-titlebar">
        <span className="asset-color-dot" />
        <span className="asset-symbol">{coin.symbol}/USD</span>
        <span className="asset-live-dot" title="Live quote" />
      </div>
      <div className="asset-card-body">
        <div>
          <strong className="asset-price">{price}</strong>
          <span className={`asset-change${positive ? " positive" : " negative"}`}>
            {typeof coin.change24hPercent === "number" ? `${positive ? "+" : ""}${coin.change24hPercent.toFixed(2)}% 24h` : "24h change unavailable"}
          </span>
        </div>
        <svg className={`asset-sparkline ${positive ? "spark-positive" : "spark-negative"}`} viewBox="0 0 80 28" aria-hidden="true">
          <path d={sparklinePaths[index % sparklinePaths.length]} />
        </svg>
      </div>
      <span className="asset-name">{coin.name}</span>
      <Icon name="close" size={13} className="asset-window-close" />
    </article>
  );
}
