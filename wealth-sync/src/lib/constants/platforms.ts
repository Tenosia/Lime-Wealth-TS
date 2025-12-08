import { Routes } from "./routes";
import { ApiKeyStrings } from "./apiKeyStrings";

export interface Platform {
  id: string;
  name: string;
  logo?: string;
  connectUrl?: string;
  isConnected?: boolean;
}

export const Platforms: Platform[] = [
  {
    id: "add-your-own-asset",
    name: "Add Your Own Asset",
    logo: "/platforms/add-your-own-asset-icon.png",
    connectUrl: Routes.ADD_YOUR_OWN_ASSET,
    isConnected: false,
  },
  {
    id: ApiKeyStrings.TRADING_212,
    name: "Trading212",
    logo: "/platforms/trading-212-icon.png",
    connectUrl: Routes.CONNECT_TRADING212,
    isConnected: false,
  },
  {
    id: ApiKeyStrings.E_TORO,
    name: "eToro",
    logo: "/platforms/etoro-logo-icon.png",
    connectUrl: Routes.CONNECT_ETORO,
    isConnected: false,
  },
  {
    id: ApiKeyStrings.BINANCE,
    name: "Binance",
    logo: "/platforms/binance-logo.jpg",
    connectUrl: Routes.CONNECT_BINANCE,
    isConnected: false,
  },
  {
    id: ApiKeyStrings.CRYPTO_COM,
    name: "Crypto.com",
    logo: "/platforms/crypto-com-logo.png",
    connectUrl: Routes.CONNECT_CRYPTO_COM,
    isConnected: false,
  },
  {
    id: ApiKeyStrings.COINBASE,
    name: "Coinbase",
    logo: "/platforms/coinbase-logo.jpg",
    connectUrl: Routes.COMING_SOON,
    isConnected: false,
  },
  {
    id: ApiKeyStrings.META_MASK,
    name: "MetaMask",
    logo: "/platforms/meta-mask-logo.png",
    connectUrl: Routes.COMING_SOON,
    isConnected: false,
  },
  {
    id: ApiKeyStrings.INTERACTIVE_BROKERS,
    name: "Interactive Brokers",
    logo: "/platforms/ib-logo-icon.png",
    connectUrl: Routes.COMING_SOON,
    isConnected: false,
  },
  {
    id: ApiKeyStrings.TAKION,
    name: "Takion",
    logo: "/platforms/takion-logo-icon.png",
    connectUrl: Routes.COMING_SOON,
    isConnected: false,
  },
  {
    id: ApiKeyStrings.ROBINHOOD,
    name: "Robinhood",
    logo: "/platforms/robinhood-logo.png",
    connectUrl: Routes.COMING_SOON,
    isConnected: false,
  },
];
