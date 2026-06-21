var __dai_window=typeof window!=="undefined"?window:undefined;var __dai_navigator=typeof __dai_window!=="undefined"?navigator:undefined;
var __defProp = Object.defineProperty;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __esm = (fn, res) => function __init() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// http-url:https://framerusercontent.com/modules/ieMSnIJVCiFKJmsg1OmM/KWFJj6n258MVreTmJoNk/Zustand.js
import e2 from "react";
function c2() {
  if (t2)
    return n2;
  t2 = 1;
  const e3 = (e4) => {
    let t3;
    const r3 = /* @__PURE__ */ new Set(), n3 = (e5, n4) => {
      const c4 = "function" == typeof e5 ? e5(t3) : e5;
      if (!Object.is(c4, t3)) {
        const e6 = t3;
        t3 = (null != n4 ? n4 : "object" != typeof c4 || null === c4) ? c4 : Object.assign({}, t3, c4), r3.forEach((r4) => r4(t3, e6));
      }
    }, c3 = () => t3, o3 = { setState: n3, getState: c3, getInitialState: () => a3, subscribe: (e5) => (r3.add(e5), () => r3.delete(e5)) }, a3 = t3 = e4(n3, c3, o3);
    return o3;
  };
  return n2.createStore = (t3) => t3 ? e3(t3) : e3, n2;
}
function s2() {
  if (o2)
    return u2;
  o2 = 1;
  var t3 = e2, r3 = c2();
  const n3 = (e3) => e3;
  function a3(e3, r4 = n3) {
    const c3 = t3.useSyncExternalStore(e3.subscribe, t3.useCallback(() => r4(e3.getState()), [e3, r4]), t3.useCallback(() => r4(e3.getInitialState()), [e3, r4]));
    return t3.useDebugValue(c3), c3;
  }
  const s3 = (e3) => {
    const t4 = r3.createStore(e3), n4 = (e4) => a3(t4, e4);
    return Object.assign(n4, t4), n4;
  };
  return u2.create = (e3) => e3 ? s3(e3) : s3, u2.useStore = a3, u2;
}
function i2() {
  return a2 || (a2 = 1, function(e3) {
    var t3 = c2(), r3 = s2();
    Object.keys(t3).forEach(function(r4) {
      "default" === r4 || Object.prototype.hasOwnProperty.call(e3, r4) || Object.defineProperty(e3, r4, { enumerable: true, get: function() {
        return t3[r4];
      } });
    }), Object.keys(r3).forEach(function(t4) {
      "default" === t4 || Object.prototype.hasOwnProperty.call(e3, t4) || Object.defineProperty(e3, t4, { enumerable: true, get: function() {
        return r3[t4];
      } });
    });
  }(r2)), r2;
}
var t2, r2, n2, o2, a2, u2, f2;
var init_Zustand = __esm({
  "http-url:https://framerusercontent.com/modules/ieMSnIJVCiFKJmsg1OmM/KWFJj6n258MVreTmJoNk/Zustand.js"() {
    r2 = {};
    n2 = {};
    u2 = {};
    f2 = i2().create;
  }
});

// http-url:https://framerusercontent.com/modules/0cFx6PDS8kp3yxNfnoIw/3wFcPS10LYSFljb1q710/Framer_utils.js
import { RenderTarget } from "./_framer-runtime.js";
import { useEffect as useEffect2, useState as useState2 } from "react";
function isOnFramerCanvasFn() {
  return RenderTarget.hasRestrictions();
}
function isBrowserFn() {
  return typeof __dai_window !== "undefined";
}
function useIsInFramerPreview() {
  const [isInFramerPreview, setIsInFramerPreview] = useState2(false);
  useEffect2(() => {
    if (typeof __dai_window == "undefined")
      return;
    const currrentUrl = __dai_window.location.href;
    const isInFramerPreview2 = currrentUrl.includes("framercanvas.com");
    setIsInFramerPreview(isInFramerPreview2);
  }, []);
  return isInFramerPreview;
}
var init_Framer_utils = __esm({
  "http-url:https://framerusercontent.com/modules/0cFx6PDS8kp3yxNfnoIw/3wFcPS10LYSFljb1q710/Framer_utils.js"() {
  }
});

// http-url:https://framerusercontent.com/modules/TgekT24FCXsp3m1M9KnX/51KiLjOfRPpzwxhbKXBD/Get_shopify_config.js
function getShopifyConfig() {
  const isBrowser = isBrowserFn();
  if (!isBrowser)
    return null;
  if (_cfg)
    return _cfg;
  const el = document.getElementById("frameship-shopify-config");
  if (el?.textContent) {
    try {
      _cfg = JSON.parse(el.textContent);
      if (_cfg?.shop && _cfg?.storefrontToken)
        return _cfg;
    } catch (error) {
      console.error("Error parsing Shopify config:", error);
      return null;
    }
  }
  return null;
}
function getLicenseId() {
  const config = getShopifyConfig();
  return config?.licenseId || null;
}
function getIncludeSellingPlansFlag() {
  const config = getShopifyConfig();
  return config?.ff_include_selling_plans === true;
}
var _cfg;
var init_Get_shopify_config = __esm({
  "http-url:https://framerusercontent.com/modules/TgekT24FCXsp3m1M9KnX/51KiLjOfRPpzwxhbKXBD/Get_shopify_config.js"() {
    init_Framer_utils();
    _cfg = null;
  }
});

// http-url:https://framerusercontent.com/modules/c5gtsBimYk7u4sSXwOlt/qYF6ekN6aOwuxUWbCTWd/Shopify_client.js
async function shopifyClient({ query, variables }) {
  try {
    const config = getShopifyConfig();
    if (!config || !config.shop || !config.storefrontToken) {
      return { data: null, errors: [{ message: "Shopify configuration is not available. Make sure the frameship-shopify-config script is present on the page." }] };
    }
    const endpoint = `https://${config.shop}/api/${config.apiVersion}/graphql.json`;
    const requestBody = { query, ...variables && { variables } };
    const response = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json", "X-Shopify-Storefront-Access-Token": config.storefrontToken }, body: JSON.stringify(requestBody) });
    if (!response.ok) {
      return { data: null, errors: [{ message: `Shopify API request failed: ${response.status} ${response.statusText}` }] };
    }
    const result = await response.json();
    if (result.errors && result.errors.length > 0) {
      const errorMessages = result.errors.map((error) => error.message).join(", ");
      return { data: null, errors: [{ message: `GraphQL errors: ${errorMessages}` }] };
    }
    return { data: result.data, errors: [] };
  } catch (error) {
    return { data: null, errors: [{ message: `Unexpected error occurred: ${String(error)}` }] };
  }
}
var init_Shopify_client = __esm({
  "http-url:https://framerusercontent.com/modules/c5gtsBimYk7u4sSXwOlt/qYF6ekN6aOwuxUWbCTWd/Shopify_client.js"() {
    init_Get_shopify_config();
  }
});

// http-url:https://framerusercontent.com/modules/rf7AA1DfRPDSrhfmrmpj/dKau7FhYy42WCs2fsPCY/Live_pricing_config.js
var LIVE_PRICING_CONFIG;
var init_Live_pricing_config = __esm({
  "http-url:https://framerusercontent.com/modules/rf7AA1DfRPDSrhfmrmpj/dKau7FhYy42WCs2fsPCY/Live_pricing_config.js"() {
    LIVE_PRICING_CONFIG = { CACHE_TTL_MINUTES: 10, DEFAULT_CURRENCY: "USD", MAX_PRODUCTS_PER_QUERY: 250, ENABLE_LIVE_PRICING: true };
  }
});

// http-url:https://framerusercontent.com/modules/we4CziCpeycopbrILvTY/EVa1LORMEgcp0AY9EZq8/Live_pricing_service.js
function normalizePricingData(products) {
  const normalized = {};
  for (const product of products) {
    for (const { node: variant } of product.variants.edges) {
      const variantId = variant.id.replace("gid://shopify/ProductVariant/", "");
      normalized[variantId] = { price: variant.price, compareAtPrice: variant.compareAtPrice };
    }
  }
  return normalized;
}
async function fetchAllPagesLivePricing(country, after, accumulatedProducts = []) {
  const variables = { first: LIVE_PRICING_CONFIG.MAX_PRODUCTS_PER_QUERY, after, ...country && { country } };
  const result = await shopifyClient({ query: LIVE_PRICING_QUERY, variables });
  if (result.errors.length > 0) {
    return { data: null, errors: result.errors };
  }
  if (!result.data || !result.data.products) {
    return { data: null, errors: [{ message: "No products data in response" }] };
  }
  const products = result.data.products.edges.map((e3) => e3.node);
  const allProducts = [...accumulatedProducts, ...products];
  if (result.data.products.pageInfo.hasNextPage && result.data.products.pageInfo.endCursor) {
    return fetchAllPagesLivePricing(country, result.data.products.pageInfo.endCursor, allProducts);
  }
  const normalized = normalizePricingData(allProducts);
  return { data: normalized, errors: [] };
}
async function fetchLivePricing(country) {
  try {
    const result = await fetchAllPagesLivePricing(country);
    return result;
  } catch (error) {
    console.error("[Live Pricing] Error fetching live pricing:", error);
    return { data: null, errors: [{ message: error instanceof Error ? error.message : "Unknown error fetching live pricing" }] };
  }
}
var LIVE_PRICING_QUERY;
var init_Live_pricing_service = __esm({
  "http-url:https://framerusercontent.com/modules/we4CziCpeycopbrILvTY/EVa1LORMEgcp0AY9EZq8/Live_pricing_service.js"() {
    init_Shopify_client();
    init_Live_pricing_config();
    LIVE_PRICING_QUERY = `#graphql
  query GetLivePricing($country: CountryCode, $first: Int!, $after: String) 
    @inContext(country: $country) {
    products(first: $first, after: $after) {
      edges {
        node {
          id
          variants(first: 100) {
            edges {
              node {
                id
                price {
                  amount
                  currencyCode
                }
                compareAtPrice {
                  amount
                  currencyCode
                }
              }
            }
          }
        }
      }
      pageInfo {
        hasNextPage
        endCursor
      }
    }
  }
`;
  }
});

// http-url:https://framerusercontent.com/modules/CyNT4Zo4FfF9Gv96WuEJ/2uJZkLBTWEMjZMRXEI9e/Live_pricing_cache.js
function getLivePricingFromCache() {
  try {
    const cached = localStorage.getItem(CACHE_KEY);
    if (!cached)
      return null;
    const parsed = JSON.parse(cached);
    return parsed;
  } catch (error) {
    console.error("Error reading live pricing cache:", error);
    return null;
  }
}
function saveLivePricingToCache(data, market) {
  try {
    const cacheData = { data, timestamp: Date.now(), market, defaultCurrency: LIVE_PRICING_CONFIG.DEFAULT_CURRENCY };
    localStorage.setItem(CACHE_KEY, JSON.stringify(cacheData));
  } catch (error) {
    console.error("Error saving live pricing cache:", error);
  }
}
function isCacheValid(cache, ttlMinutes = LIVE_PRICING_CONFIG.CACHE_TTL_MINUTES) {
  if (!cache)
    return false;
  const ageMinutes = (Date.now() - cache.timestamp) / 1e3 / 60;
  return ageMinutes < ttlMinutes;
}
function shouldFetchLivePricing(currentMarket) {
  const cache = getLivePricingFromCache();
  if (!cache) {
    return true;
  }
  if (!isCacheValid(cache)) {
    return true;
  }
  if (currentMarket && cache.market !== currentMarket) {
    return true;
  }
  return false;
}
function clearLivePricingCache() {
  try {
    localStorage.removeItem(CACHE_KEY);
  } catch (error) {
    console.error("Error clearing live pricing cache:", error);
  }
}
var CACHE_KEY;
var init_Live_pricing_cache = __esm({
  "http-url:https://framerusercontent.com/modules/CyNT4Zo4FfF9Gv96WuEJ/2uJZkLBTWEMjZMRXEI9e/Live_pricing_cache.js"() {
    init_Live_pricing_config();
    CACHE_KEY = "frameship_live_pricing_cache";
  }
});

// http-url:https://framerusercontent.com/modules/3C9wF5reOoO0EZmRXDu0/ygnGnGXVxi5aqDsPa5BS/Live_pricing_store.js
var Live_pricing_store_exports = {};
__export(Live_pricing_store_exports, {
  __FramerMetadata__: () => __FramerMetadata__,
  useLivePricingStore: () => useLivePricingStore
});
var useLivePricingStore, __FramerMetadata__;
var init_Live_pricing_store = __esm({
  "http-url:https://framerusercontent.com/modules/3C9wF5reOoO0EZmRXDu0/ygnGnGXVxi5aqDsPa5BS/Live_pricing_store.js"() {
    init_Zustand();
    init_Live_pricing_service();
    init_Live_pricing_cache();
    init_Live_pricing_config();
    useLivePricingStore = f2((set, get) => {
      const cachedData = getLivePricingFromCache();
      const initialData = cachedData?.data || null;
      return { livePricing: initialData, isLoading: false, isFetching: false, error: null, setLivePricing: (data) => {
        set({ livePricing: data, error: null });
      }, fetchLivePricingData: async (market, force) => {
        if (!LIVE_PRICING_CONFIG.ENABLE_LIVE_PRICING) {
          return;
        }
        if (!force && !shouldFetchLivePricing(market)) {
          return;
        }
        const currentData = get().livePricing;
        const hasExistingData = currentData !== null;
        if (hasExistingData) {
          set({ isFetching: true, error: null });
        } else {
          set({ isLoading: true, error: null });
        }
        try {
          const result = await fetchLivePricing(market);
          if (result.errors.length > 0) {
            const errorMsg = result.errors.map((e3) => e3.message).join(", ");
            console.error("[Live Pricing] Fetch errors:", errorMsg);
            set({ error: errorMsg, isLoading: false, isFetching: false });
            return;
          }
          if (result.data) {
            set({ livePricing: result.data, error: null, isLoading: false, isFetching: false });
            saveLivePricingToCache(result.data, market || "default");
          } else {
            set({ error: "No data received", isLoading: false, isFetching: false });
          }
        } catch (error) {
          const errorMsg = error instanceof Error ? error.message : "Unknown error";
          console.error("[Live Pricing] Unexpected error:", errorMsg);
          set({ error: errorMsg, isLoading: false, isFetching: false });
        }
      }, getLivePrice: (variantId) => {
        const { livePricing } = get();
        if (!livePricing)
          return null;
        const cleanVariantId = variantId.replace("gid://shopify/ProductVariant/", "");
        return livePricing[cleanVariantId] || null;
      }, clearLivePricing: () => {
        clearLivePricingCache();
        set({ livePricing: null, error: null, isLoading: false, isFetching: false });
      } };
    });
    __FramerMetadata__ = { "exports": { "useLivePricingStore": { "type": "variable", "annotations": { "framerContractVersion": "1" } }, "__FramerMetadata__": { "type": "variable" } } };
  }
});

// http-url:https://framerusercontent.com/modules/EZOis6MPy2OJystzWTy9/wDGPhzJjg5i8UwTm2o9z/xk94Gtrlp.js
import { jsx as _jsx36, jsxs as _jsxs15 } from "react/jsx-runtime";
import { addFonts as addFonts10, addPropertyControls as addPropertyControls18, ComponentViewportProvider as ComponentViewportProvider6, ControlType as ControlType25, cx as cx9, forwardLoader as forwardLoader4, getFonts as getFonts6, ResolveLinks, SmartComponentScopedContainer as SmartComponentScopedContainer6, useActiveVariantCallback as useActiveVariantCallback4, useComponentViewport as useComponentViewport9, useLocaleInfo as useLocaleInfo9, useRouter as useRouter2, useVariantState as useVariantState9, withCSS as withCSS12, withFX } from "./_framer-runtime.js";
import { LayoutGroup as LayoutGroup9, motion as motion12, MotionConfigContext as MotionConfigContext9 } from "framer-motion";
import * as React13 from "react";
import { useRef as useRef13 } from "react";

// http-url:https://framerusercontent.com/modules/0tcOJ5Ivfq9nrf7Q5sGQ/lNrEUrJnmd7RveBYgej1/H8_sCpPev.js
import { jsx as _jsx32, jsxs as _jsxs13 } from "react/jsx-runtime";
import { addFonts as addFonts8, addPropertyControls as addPropertyControls15, ComponentViewportProvider as ComponentViewportProvider4, ControlType as ControlType21, cx as cx7, forwardLoader as forwardLoader3, getFonts as getFonts4, SmartComponentScopedContainer as SmartComponentScopedContainer4, useActiveVariantCallback as useActiveVariantCallback2, useComponentViewport as useComponentViewport7, useLocaleInfo as useLocaleInfo7, useVariantState as useVariantState7, withCSS as withCSS10 } from "./_framer-runtime.js";
import { LayoutGroup as LayoutGroup7, motion as motion9, MotionConfigContext as MotionConfigContext7 } from "framer-motion";
import * as React9 from "react";
import { useRef as useRef10 } from "react";

// http-url:https://framerusercontent.com/modules/x4iznnWCFzlO58eAPoaa/PhxpwGLNcbXIKQZSJ3Z1/Heh21QtLn.js
import { jsx as _jsx29, jsxs as _jsxs11 } from "react/jsx-runtime";
import { addFonts as addFonts5, addPropertyControls as addPropertyControls12, ComponentViewportProvider as ComponentViewportProvider3, ControlType as ControlType18, cx as cx4, forwardLoader as forwardLoader2, getFonts as getFonts3, SmartComponentScopedContainer as SmartComponentScopedContainer3, useComponentViewport as useComponentViewport4, useLocaleInfo as useLocaleInfo4, useVariantState as useVariantState4, withCSS as withCSS7 } from "./_framer-runtime.js";
import { LayoutGroup as LayoutGroup4, motion as motion6, MotionConfigContext as MotionConfigContext4 } from "framer-motion";
import * as React6 from "react";
import { useRef as useRef7 } from "react";

// http-url:https://framerusercontent.com/modules/KJJ6ZKAId8MUIKKnSUTh/g84IhFGoEFDQ4599kMcG/Cart_info_label.js
import { jsx as _jsx3 } from "react/jsx-runtime";
import { addPropertyControls, ControlType as ControlType5 } from "./_framer-runtime.js";

// http-url:https://framerusercontent.com/modules/EsOvuK0xi7z7RIQRkokm/o6ldhcInFD0f6tYPAqS1/Tanstack_query.js
import * as t from "react";
import { jsx as e } from "react/jsx-runtime";
function _check_private_redeclaration(obj, privateCollection) {
  if (privateCollection.has(obj)) {
    throw new TypeError("Cannot initialize the same private elements twice on an object");
  }
}
function _class_apply_descriptor_get(receiver, descriptor) {
  if (descriptor.get) {
    return descriptor.get.call(receiver);
  }
  return descriptor.value;
}
function _class_apply_descriptor_set(receiver, descriptor, value) {
  if (descriptor.set) {
    descriptor.set.call(receiver, value);
  } else {
    if (!descriptor.writable) {
      throw new TypeError("attempted to set read only private field");
    }
    descriptor.value = value;
  }
}
function _class_apply_descriptor_update(receiver, descriptor) {
  if (descriptor.set) {
    if (!descriptor.get) {
      throw new TypeError("attempted to read set only private field");
    }
    if (!("__destrWrapper" in descriptor)) {
      descriptor.__destrWrapper = { set value(v) {
        descriptor.set.call(receiver, v);
      }, get value() {
        return descriptor.get.call(receiver);
      } };
    }
    return descriptor.__destrWrapper;
  } else {
    if (!descriptor.writable) {
      throw new TypeError("attempted to set read only private field");
    }
    return descriptor;
  }
}
function _class_extract_field_descriptor(receiver, privateMap, action) {
  if (!privateMap.has(receiver)) {
    throw new TypeError("attempted to " + action + " private field on non-instance");
  }
  return privateMap.get(receiver);
}
function _class_private_field_get(receiver, privateMap) {
  var descriptor = _class_extract_field_descriptor(receiver, privateMap, "get");
  return _class_apply_descriptor_get(receiver, descriptor);
}
function _class_private_field_init(obj, privateMap, value) {
  _check_private_redeclaration(obj, privateMap);
  privateMap.set(obj, value);
}
function _class_private_field_set(receiver, privateMap, value) {
  var descriptor = _class_extract_field_descriptor(receiver, privateMap, "set");
  _class_apply_descriptor_set(receiver, descriptor, value);
  return value;
}
function _class_private_field_update(receiver, privateMap) {
  var descriptor = _class_extract_field_descriptor(receiver, privateMap, "update");
  return _class_apply_descriptor_update(receiver, descriptor);
}
function _class_private_method_get(receiver, privateSet, fn) {
  if (!privateSet.has(receiver)) {
    throw new TypeError("attempted to get private field on non-instance");
  }
  return fn;
}
function _class_private_method_init(obj, privateSet) {
  _check_private_redeclaration(obj, privateSet);
  privateSet.add(obj);
}
var _t;
var _e;
var _s;
var _r;
var _e1;
var _s1;
var _i;
var _n;
var _a;
var _o;
var _u;
var _c;
var _h;
var _l;
var _d;
var _class;
var _p;
var _f;
var _y;
var _c1;
var _d1;
var _class1;
var _m;
var _b;
var _v;
var _g;
var _y1;
var _h1;
var _O;
var _R;
var _C;
var _w;
var _S;
var _u1;
var _E;
var _P;
var _F;
var _D;
var _M;
var _Q;
var _q;
var _x;
var _T;
var _I;
var _A;
var _U;
var _k;
var _j;
var _K;
var _G;
var _B;
var _V;
var _L;
var _H;
var __;
var _N;
var _W;
var _class2;
var _u2;
var _z;
var _p1;
var _$;
var _f1;
var _J;
var _X;
var _Y;
var _Z;
var _rt;
var _st;
var _et;
var _tt;
var _W1;
var _class3;
var _u3;
var _F1;
var _it;
var _nt;
var _at;
var _W2;
var _class4;
var s = class {
  subscribe(t3) {
    return this.listeners.add(t3), this.onSubscribe(), () => {
      this.listeners.delete(t3), this.onUnsubscribe();
    };
  }
  hasListeners() {
    return this.listeners.size > 0;
  }
  onSubscribe() {
  }
  onUnsubscribe() {
  }
  constructor() {
    this.listeners = /* @__PURE__ */ new Set(), this.subscribe = this.subscribe.bind(this);
  }
};
var r = "undefined" == typeof __dai_window || "Deno" in globalThis;
function i() {
}
function n(t3) {
  return "number" == typeof t3 && t3 >= 0 && t3 !== 1 / 0;
}
function a(t3, e3) {
  return Math.max(t3 + (e3 || 0) - Date.now(), 0);
}
function o(t3, e3) {
  return "function" == typeof t3 ? t3(e3) : t3;
}
function u(t3, e3) {
  return "function" == typeof t3 ? t3(e3) : t3;
}
function c(t3, e3) {
  const { type: s3 = "all", exact: r3, fetchStatus: i3, predicate: n3, queryKey: a3, stale: o3 } = t3;
  if (a3) {
    if (r3) {
      if (e3.queryHash !== l(a3, e3.options))
        return false;
    } else if (!p(e3.queryKey, a3))
      return false;
  }
  if ("all" !== s3) {
    const t4 = e3.isActive();
    if ("active" === s3 && !t4)
      return false;
    if ("inactive" === s3 && t4)
      return false;
  }
  return ("boolean" != typeof o3 || e3.isStale() === o3) && (!i3 || i3 === e3.state.fetchStatus) && !(n3 && !n3(e3));
}
function h(t3, e3) {
  const { exact: s3, status: r3, predicate: i3, mutationKey: n3 } = t3;
  if (n3) {
    if (!e3.options.mutationKey)
      return false;
    if (s3) {
      if (d(e3.options.mutationKey) !== d(n3))
        return false;
    } else if (!p(e3.options.mutationKey, n3))
      return false;
  }
  return (!r3 || e3.state.status === r3) && !(i3 && !i3(e3));
}
function l(t3, e3) {
  return (e3?.queryKeyHashFn || d)(t3);
}
function d(t3) {
  return JSON.stringify(t3, (t4, e3) => b(e3) ? Object.keys(e3).sort().reduce((t5, s3) => (t5[s3] = e3[s3], t5), {}) : e3);
}
function p(t3, e3) {
  return t3 === e3 || typeof t3 == typeof e3 && !(!t3 || !e3 || "object" != typeof t3 || "object" != typeof e3) && Object.keys(e3).every((s3) => p(t3[s3], e3[s3]));
}
function f(t3, e3) {
  if (t3 === e3)
    return t3;
  const s3 = m(t3) && m(e3);
  if (s3 || b(t3) && b(e3)) {
    const r3 = s3 ? t3 : Object.keys(t3), i3 = r3.length, n3 = s3 ? e3 : Object.keys(e3), a3 = n3.length, o3 = s3 ? [] : {}, u3 = new Set(r3);
    let c3 = 0;
    for (let r4 = 0; r4 < a3; r4++) {
      const i4 = s3 ? r4 : n3[r4];
      (!s3 && u3.has(i4) || s3) && void 0 === t3[i4] && void 0 === e3[i4] ? (o3[i4] = void 0, c3++) : (o3[i4] = f(t3[i4], e3[i4]), o3[i4] === t3[i4] && void 0 !== t3[i4] && c3++);
    }
    return i3 === a3 && c3 === i3 ? t3 : o3;
  }
  return e3;
}
function y(t3, e3) {
  if (!e3 || Object.keys(t3).length !== Object.keys(e3).length)
    return false;
  for (const s3 in t3)
    if (t3[s3] !== e3[s3])
      return false;
  return true;
}
function m(t3) {
  return Array.isArray(t3) && t3.length === Object.keys(t3).length;
}
function b(t3) {
  if (!v1(t3))
    return false;
  const e3 = t3.constructor;
  if (void 0 === e3)
    return true;
  const s3 = e3.prototype;
  return !!v1(s3) && !!s3.hasOwnProperty("isPrototypeOf") && Object.getPrototypeOf(t3) === Object.prototype;
}
function v1(t3) {
  return "[object Object]" === Object.prototype.toString.call(t3);
}
function g(t3, e3, s3) {
  if ("function" == typeof s3.structuralSharing)
    return s3.structuralSharing(t3, e3);
  if (false !== s3.structuralSharing) {
    if (false)
      try {
        return f(t3, e3);
      } catch (t4) {
        throw t4;
      }
    return f(t3, e3);
  }
  return e3;
}
function O(t3, e3, s3 = 0) {
  const r3 = [...t3, e3];
  return s3 && r3.length > s3 ? r3.slice(1) : r3;
}
function R(t3, e3, s3 = 0) {
  const r3 = [e3, ...t3];
  return s3 && r3.length > s3 ? r3.slice(0, -1) : r3;
}
var C = Symbol();
function w(t3, e3) {
  return false, !t3.queryFn && e3?.initialPromise ? () => e3.initialPromise : t3.queryFn && t3.queryFn !== C ? t3.queryFn : () => Promise.reject(new Error(`Missing queryFn: '${t3.queryHash}'`));
}
function S(t3, e3) {
  return "function" == typeof t3 ? t3(...e3) : !!t3;
}
var q = new (_t = /* @__PURE__ */ new WeakMap(), _e = /* @__PURE__ */ new WeakMap(), _s = /* @__PURE__ */ new WeakMap(), class extends s {
  onSubscribe() {
    _class_private_field_get(this, _e) || this.setEventListener(_class_private_field_get(this, _s));
  }
  onUnsubscribe() {
    this.hasListeners() || (_class_private_field_get(this, _e)?.call(this), _class_private_field_set(this, _e, void 0));
  }
  setEventListener(t3) {
    _class_private_field_set(this, _s, t3), _class_private_field_get(this, _e)?.call(this), _class_private_field_set(this, _e, t3((t4) => {
      "boolean" == typeof t4 ? this.setFocused(t4) : this.onFocus();
    }));
  }
  setFocused(t3) {
    _class_private_field_get(this, _t) !== t3 && (_class_private_field_set(this, _t, t3), this.onFocus());
  }
  onFocus() {
    const t3 = this.isFocused();
    this.listeners.forEach((e3) => {
      e3(t3);
    });
  }
  isFocused() {
    return "boolean" == typeof _class_private_field_get(this, _t) ? _class_private_field_get(this, _t) : "hidden" !== globalThis.document?.visibilityState;
  }
  constructor() {
    var _temp;
    _temp = super(), _class_private_field_init(this, _t, { writable: true, value: void 0 }), _class_private_field_init(this, _e, { writable: true, value: void 0 }), _class_private_field_init(this, _s, { writable: true, value: void 0 }), _temp, _class_private_field_set(this, _s, (t3) => {
      if (!r && __dai_window.addEventListener) {
        const e3 = () => t3();
        return __dai_window.addEventListener("visibilitychange", e3, false), () => {
          __dai_window.removeEventListener("visibilitychange", e3);
        };
      }
    });
  }
})();
var Q = new (_r = /* @__PURE__ */ new WeakMap(), _e1 = /* @__PURE__ */ new WeakMap(), _s1 = /* @__PURE__ */ new WeakMap(), class extends s {
  onSubscribe() {
    _class_private_field_get(this, _e1) || this.setEventListener(_class_private_field_get(this, _s1));
  }
  onUnsubscribe() {
    this.hasListeners() || (_class_private_field_get(this, _e1)?.call(this), _class_private_field_set(this, _e1, void 0));
  }
  setEventListener(t3) {
    _class_private_field_set(this, _s1, t3), _class_private_field_get(this, _e1)?.call(this), _class_private_field_set(this, _e1, t3(this.setOnline.bind(this)));
  }
  setOnline(t3) {
    _class_private_field_get(this, _r) !== t3 && (_class_private_field_set(this, _r, t3), this.listeners.forEach((e3) => {
      e3(t3);
    }));
  }
  isOnline() {
    return _class_private_field_get(this, _r);
  }
  constructor() {
    var _temp;
    _temp = super(), _class_private_field_init(this, _r, { writable: true, value: true }), _class_private_field_init(this, _e1, { writable: true, value: void 0 }), _class_private_field_init(this, _s1, { writable: true, value: void 0 }), _temp, _class_private_field_set(this, _s1, (t3) => {
      if (!r && __dai_window.addEventListener) {
        const e3 = () => t3(true), s3 = () => t3(false);
        return __dai_window.addEventListener("online", e3, false), __dai_window.addEventListener("offline", s3, false), () => {
          __dai_window.removeEventListener("online", e3), __dai_window.removeEventListener("offline", s3);
        };
      }
    });
  }
})();
function E() {
  let t3, e3;
  const s3 = new Promise((s4, r4) => {
    t3 = s4, e3 = r4;
  });
  function r3(t4) {
    Object.assign(s3, t4), delete s3.resolve, delete s3.reject;
  }
  return s3.status = "pending", s3.catch(() => {
  }), s3.resolve = (e4) => {
    r3({ status: "fulfilled", value: e4 }), t3(e4);
  }, s3.reject = (t4) => {
    r3({ status: "rejected", reason: t4 }), e3(t4);
  }, s3;
}
function P(t3) {
  return Math.min(1e3 * 2 ** t3, 3e4);
}
function F(t3) {
  return "online" !== (t3 ?? "online") || Q.isOnline();
}
var D = class extends Error {
  constructor(t3) {
    super("CancelledError"), this.revert = t3?.revert, this.silent = t3?.silent;
  }
};
function M(t3) {
  let e3, s3 = false, i3 = 0;
  const n3 = E(), a3 = () => "pending" !== n3.status, o3 = () => q.isFocused() && ("always" === t3.networkMode || Q.isOnline()) && t3.canRun(), u3 = () => F(t3.networkMode) && t3.canRun(), c3 = (t4) => {
    a3() || (e3?.(), n3.resolve(t4));
  }, h2 = (t4) => {
    a3() || (e3?.(), n3.reject(t4));
  }, l2 = () => new Promise((s4) => {
    e3 = (t4) => {
      (a3() || o3()) && s4(t4);
    }, t3.onPause?.();
  }).then(() => {
    e3 = void 0, a3() || t3.onContinue?.();
  }), d3 = () => {
    if (a3())
      return;
    let e4;
    const n4 = 0 === i3 ? t3.initialPromise : void 0;
    try {
      e4 = n4 ?? t3.fn();
    } catch (t4) {
      e4 = Promise.reject(t4);
    }
    Promise.resolve(e4).then(c3).catch((e5) => {
      if (a3())
        return;
      const n5 = t3.retry ?? (r ? 0 : 3), u4 = t3.retryDelay ?? P, c4 = "function" == typeof u4 ? u4(i3, e5) : u4, p2 = true === n5 || "number" == typeof n5 && i3 < n5 || "function" == typeof n5 && n5(i3, e5);
      var f3;
      !s3 && p2 ? (i3++, t3.onFail?.(i3, e5), (f3 = c4, new Promise((t4) => {
        setTimeout(t4, f3);
      })).then(() => o3() ? void 0 : l2()).then(() => {
        s3 ? h2(e5) : d3();
      })) : h2(e5);
    });
  };
  return { promise: n3, status: () => n3.status, cancel: (e4) => {
    a3() || (h2(new D(e4)), t3.abort?.());
  }, continue: () => (e3?.(), n3), cancelRetry: () => {
    s3 = true;
  }, continueRetry: () => {
    s3 = false;
  }, canStart: u3, start: () => (u3() ? d3() : l2().then(d3), n3) };
}
var x = (t3) => setTimeout(t3, 0);
var T = /* @__PURE__ */ function() {
  let t3 = [], e3 = 0, s3 = (t4) => {
    t4();
  }, r3 = (t4) => {
    t4();
  }, i3 = x;
  const n3 = (r4) => {
    e3 ? t3.push(r4) : i3(() => {
      s3(r4);
    });
  };
  return { batch: (n4) => {
    let a3;
    e3++;
    try {
      a3 = n4();
    } finally {
      e3--, e3 || (() => {
        const e4 = t3;
        t3 = [], e4.length && i3(() => {
          r3(() => {
            e4.forEach((t4) => {
              s3(t4);
            });
          });
        });
      })();
    }
    return a3;
  }, batchCalls: (t4) => (...e4) => {
    n3(() => {
      t4(...e4);
    });
  }, schedule: n3, setNotifyFunction: (t4) => {
    s3 = t4;
  }, setBatchNotifyFunction: (t4) => {
    r3 = t4;
  }, setScheduler: (t4) => {
    i3 = t4;
  } };
}();
var I = (_i = /* @__PURE__ */ new WeakMap(), class {
  destroy() {
    this.clearGcTimeout();
  }
  scheduleGc() {
    this.clearGcTimeout(), n(this.gcTime) && _class_private_field_set(this, _i, setTimeout(() => {
      this.optionalRemove();
    }, this.gcTime));
  }
  updateGcTime(t3) {
    this.gcTime = Math.max(this.gcTime || 0, t3 ?? (r ? 1 / 0 : 3e5));
  }
  clearGcTimeout() {
    _class_private_field_get(this, _i) && (clearTimeout(_class_private_field_get(this, _i)), _class_private_field_set(this, _i, void 0));
  }
  constructor() {
    _class_private_field_init(this, _i, { writable: true, value: void 0 });
  }
});
var A = (_n = /* @__PURE__ */ new WeakMap(), _a = /* @__PURE__ */ new WeakMap(), _o = /* @__PURE__ */ new WeakMap(), _u = /* @__PURE__ */ new WeakMap(), _c = /* @__PURE__ */ new WeakMap(), _h = /* @__PURE__ */ new WeakMap(), _l = /* @__PURE__ */ new WeakMap(), _d = /* @__PURE__ */ new WeakSet(), _class = class extends I {
  get meta() {
    return this.options.meta;
  }
  get promise() {
    return _class_private_field_get(this, _c)?.promise;
  }
  setOptions(t3) {
    this.options = { ..._class_private_field_get(this, _h), ...t3 }, this.updateGcTime(this.options.gcTime);
  }
  optionalRemove() {
    this.observers.length || "idle" !== this.state.fetchStatus || _class_private_field_get(this, _o).remove(this);
  }
  setData(t3, e3) {
    const s3 = g(this.state.data, t3, this.options);
    return _class_private_method_get(this, _d, d1).call(this, { data: s3, type: "success", dataUpdatedAt: e3?.updatedAt, manual: e3?.manual }), s3;
  }
  setState(t3, e3) {
    _class_private_method_get(this, _d, d1).call(this, { type: "setState", state: t3, setStateOptions: e3 });
  }
  cancel(t3) {
    const e3 = _class_private_field_get(this, _c)?.promise;
    return _class_private_field_get(this, _c)?.cancel(t3), e3 ? e3.then(i).catch(i) : Promise.resolve();
  }
  destroy() {
    super.destroy(), this.cancel({ silent: true });
  }
  reset() {
    this.destroy(), this.setState(_class_private_field_get(this, _n));
  }
  isActive() {
    return this.observers.some((t3) => false !== u(t3.options.enabled, this));
  }
  isDisabled() {
    return this.getObserversCount() > 0 ? !this.isActive() : this.options.queryFn === C || this.state.dataUpdateCount + this.state.errorUpdateCount === 0;
  }
  isStatic() {
    return this.getObserversCount() > 0 && this.observers.some((t3) => "static" === o(t3.options.staleTime, this));
  }
  isStale() {
    return this.getObserversCount() > 0 ? this.observers.some((t3) => t3.getCurrentResult().isStale) : void 0 === this.state.data || this.state.isInvalidated;
  }
  isStaleByTime(t3 = 0) {
    return void 0 === this.state.data || "static" !== t3 && (!!this.state.isInvalidated || !a(this.state.dataUpdatedAt, t3));
  }
  onFocus() {
    const t3 = this.observers.find((t4) => t4.shouldFetchOnWindowFocus());
    t3?.refetch({ cancelRefetch: false }), _class_private_field_get(this, _c)?.continue();
  }
  onOnline() {
    const t3 = this.observers.find((t4) => t4.shouldFetchOnReconnect());
    t3?.refetch({ cancelRefetch: false }), _class_private_field_get(this, _c)?.continue();
  }
  addObserver(t3) {
    this.observers.includes(t3) || (this.observers.push(t3), this.clearGcTimeout(), _class_private_field_get(this, _o).notify({ type: "observerAdded", query: this, observer: t3 }));
  }
  removeObserver(t3) {
    this.observers.includes(t3) && (this.observers = this.observers.filter((e3) => e3 !== t3), this.observers.length || (_class_private_field_get(this, _c) && (_class_private_field_get(this, _l) ? _class_private_field_get(this, _c).cancel({ revert: true }) : _class_private_field_get(this, _c).cancelRetry()), this.scheduleGc()), _class_private_field_get(this, _o).notify({ type: "observerRemoved", query: this, observer: t3 }));
  }
  getObserversCount() {
    return this.observers.length;
  }
  invalidate() {
    this.state.isInvalidated || _class_private_method_get(this, _d, d1).call(this, { type: "invalidate" });
  }
  async fetch(t3, e3) {
    if ("idle" !== this.state.fetchStatus && "rejected" !== _class_private_field_get(this, _c)?.status()) {
      if (void 0 !== this.state.data && e3?.cancelRefetch)
        this.cancel({ silent: true });
      else if (_class_private_field_get(this, _c))
        return _class_private_field_get(this, _c).continueRetry(), _class_private_field_get(this, _c).promise;
    }
    if (t3 && this.setOptions(t3), !this.options.queryFn) {
      const t4 = this.observers.find((t5) => t5.options.queryFn);
      t4 && this.setOptions(t4.options);
    }
    const s3 = new AbortController(), r3 = (t4) => {
      Object.defineProperty(t4, "signal", { enumerable: true, get: () => (_class_private_field_set(this, _l, true), s3.signal) });
    }, i3 = () => {
      const t4 = w(this.options, e3), s4 = (() => {
        const t5 = { client: _class_private_field_get(this, _u), queryKey: this.queryKey, meta: this.meta };
        return r3(t5), t5;
      })();
      return _class_private_field_set(this, _l, false), this.options.persister ? this.options.persister(t4, s4, this) : t4(s4);
    }, n3 = (() => {
      const t4 = { fetchOptions: e3, options: this.options, queryKey: this.queryKey, client: _class_private_field_get(this, _u), state: this.state, fetchFn: i3 };
      return r3(t4), t4;
    })();
    this.options.behavior?.onFetch(n3, this), _class_private_field_set(this, _a, this.state), "idle" !== this.state.fetchStatus && this.state.fetchMeta === n3.fetchOptions?.meta || _class_private_method_get(this, _d, d1).call(this, { type: "fetch", meta: n3.fetchOptions?.meta }), _class_private_field_set(this, _c, M({ initialPromise: e3?.initialPromise, fn: n3.fetchFn, abort: s3.abort.bind(s3), onFail: (t4, e4) => {
      _class_private_method_get(this, _d, d1).call(this, { type: "failed", failureCount: t4, error: e4 });
    }, onPause: () => {
      _class_private_method_get(this, _d, d1).call(this, { type: "pause" });
    }, onContinue: () => {
      _class_private_method_get(this, _d, d1).call(this, { type: "continue" });
    }, retry: n3.options.retry, retryDelay: n3.options.retryDelay, networkMode: n3.options.networkMode, canRun: () => true }));
    try {
      const t4 = await _class_private_field_get(this, _c).start();
      if (void 0 === t4)
        throw "production", new Error(`${this.queryHash} data is undefined`);
      return this.setData(t4), _class_private_field_get(this, _o).config.onSuccess?.(t4, this), _class_private_field_get(this, _o).config.onSettled?.(t4, this.state.error, this), t4;
    } catch (t4) {
      if (t4 instanceof D) {
        if (t4.silent)
          return _class_private_field_get(this, _c).promise;
        if (t4.revert) {
          if (this.setState({ ..._class_private_field_get(this, _a), fetchStatus: "idle" }), void 0 === this.state.data)
            throw t4;
          return this.state.data;
        }
      }
      throw _class_private_method_get(this, _d, d1).call(this, { type: "error", error: t4 }), _class_private_field_get(this, _o).config.onError?.(t4, this), _class_private_field_get(this, _o).config.onSettled?.(this.state.data, t4, this), t4;
    } finally {
      this.scheduleGc();
    }
  }
  constructor(t3) {
    var _temp;
    _temp = super(), _class_private_method_init(this, _d), _class_private_field_init(this, _n, { writable: true, value: void 0 }), _class_private_field_init(this, _a, { writable: true, value: void 0 }), _class_private_field_init(this, _o, { writable: true, value: void 0 }), _class_private_field_init(this, _u, { writable: true, value: void 0 }), _class_private_field_init(this, _c, { writable: true, value: void 0 }), _class_private_field_init(this, _h, { writable: true, value: void 0 }), _class_private_field_init(this, _l, { writable: true, value: void 0 }), _temp, _class_private_field_set(this, _l, false), _class_private_field_set(this, _h, t3.defaultOptions), this.setOptions(t3.options), this.observers = [], _class_private_field_set(this, _u, t3.client), _class_private_field_set(this, _o, _class_private_field_get(this, _u).getQueryCache()), this.queryKey = t3.queryKey, this.queryHash = t3.queryHash, _class_private_field_set(this, _n, function(t4) {
      const e3 = "function" == typeof t4.initialData ? t4.initialData() : t4.initialData, s3 = void 0 !== e3, r3 = s3 ? "function" == typeof t4.initialDataUpdatedAt ? t4.initialDataUpdatedAt() : t4.initialDataUpdatedAt : 0;
      return { data: e3, dataUpdateCount: 0, dataUpdatedAt: s3 ? r3 ?? Date.now() : 0, error: null, errorUpdateCount: 0, errorUpdatedAt: 0, fetchFailureCount: 0, fetchFailureReason: null, fetchMeta: null, isInvalidated: false, status: s3 ? "success" : "pending", fetchStatus: "idle" };
    }(this.options)), this.state = t3.state ?? _class_private_field_get(this, _n), this.scheduleGc();
  }
}, _class);
function U(t3, e3) {
  return { fetchFailureCount: 0, fetchFailureReason: null, fetchStatus: F(e3.networkMode) ? "fetching" : "paused", ...void 0 === t3 && { error: null, status: "pending" } };
}
var k = (_p = /* @__PURE__ */ new WeakMap(), class extends s {
  build(t3, e3, s3) {
    const r3 = e3.queryKey, i3 = e3.queryHash ?? l(r3, e3);
    let n3 = this.get(i3);
    return n3 || (n3 = new A({ client: t3, queryKey: r3, queryHash: i3, options: t3.defaultQueryOptions(e3), state: s3, defaultOptions: t3.getQueryDefaults(r3) }), this.add(n3)), n3;
  }
  add(t3) {
    _class_private_field_get(this, _p).has(t3.queryHash) || (_class_private_field_get(this, _p).set(t3.queryHash, t3), this.notify({ type: "added", query: t3 }));
  }
  remove(t3) {
    const e3 = _class_private_field_get(this, _p).get(t3.queryHash);
    e3 && (t3.destroy(), e3 === t3 && _class_private_field_get(this, _p).delete(t3.queryHash), this.notify({ type: "removed", query: t3 }));
  }
  clear() {
    T.batch(() => {
      this.getAll().forEach((t3) => {
        this.remove(t3);
      });
    });
  }
  get(t3) {
    return _class_private_field_get(this, _p).get(t3);
  }
  getAll() {
    return [..._class_private_field_get(this, _p).values()];
  }
  find(t3) {
    const e3 = { exact: true, ...t3 };
    return this.getAll().find((t4) => c(e3, t4));
  }
  findAll(t3 = {}) {
    const e3 = this.getAll();
    return Object.keys(t3).length > 0 ? e3.filter((e4) => c(t3, e4)) : e3;
  }
  notify(t3) {
    T.batch(() => {
      this.listeners.forEach((e3) => {
        e3(t3);
      });
    });
  }
  onFocus() {
    T.batch(() => {
      this.getAll().forEach((t3) => {
        t3.onFocus();
      });
    });
  }
  onOnline() {
    T.batch(() => {
      this.getAll().forEach((t3) => {
        t3.onOnline();
      });
    });
  }
  constructor(t3 = {}) {
    var _temp;
    _temp = super(), _class_private_field_init(this, _p, { writable: true, value: void 0 }), _temp, this.config = t3, _class_private_field_set(this, _p, /* @__PURE__ */ new Map());
  }
});
var j = (_f = /* @__PURE__ */ new WeakMap(), _y = /* @__PURE__ */ new WeakMap(), _c1 = /* @__PURE__ */ new WeakMap(), _d1 = /* @__PURE__ */ new WeakSet(), _class1 = class extends I {
  setOptions(t3) {
    this.options = t3, this.updateGcTime(this.options.gcTime);
  }
  get meta() {
    return this.options.meta;
  }
  addObserver(t3) {
    _class_private_field_get(this, _f).includes(t3) || (_class_private_field_get(this, _f).push(t3), this.clearGcTimeout(), _class_private_field_get(this, _y).notify({ type: "observerAdded", mutation: this, observer: t3 }));
  }
  removeObserver(t3) {
    _class_private_field_set(this, _f, _class_private_field_get(this, _f).filter((e3) => e3 !== t3)), this.scheduleGc(), _class_private_field_get(this, _y).notify({ type: "observerRemoved", mutation: this, observer: t3 });
  }
  optionalRemove() {
    _class_private_field_get(this, _f).length || ("pending" === this.state.status ? this.scheduleGc() : _class_private_field_get(this, _y).remove(this));
  }
  continue() {
    return _class_private_field_get(this, _c1)?.continue() ?? this.execute(this.state.variables);
  }
  async execute(t3) {
    const e3 = () => {
      _class_private_method_get(this, _d1, d2).call(this, { type: "continue" });
    };
    _class_private_field_set(this, _c1, M({ fn: () => this.options.mutationFn ? this.options.mutationFn(t3) : Promise.reject(new Error("No mutationFn found")), onFail: (t4, e4) => {
      _class_private_method_get(this, _d1, d2).call(this, { type: "failed", failureCount: t4, error: e4 });
    }, onPause: () => {
      _class_private_method_get(this, _d1, d2).call(this, { type: "pause" });
    }, onContinue: e3, retry: this.options.retry ?? 0, retryDelay: this.options.retryDelay, networkMode: this.options.networkMode, canRun: () => _class_private_field_get(this, _y).canRun(this) }));
    const s3 = "pending" === this.state.status, r3 = !_class_private_field_get(this, _c1).canStart();
    try {
      if (s3)
        e3();
      else {
        _class_private_method_get(this, _d1, d2).call(this, { type: "pending", variables: t3, isPaused: r3 }), await _class_private_field_get(this, _y).config.onMutate?.(t3, this);
        const e4 = await this.options.onMutate?.(t3);
        e4 !== this.state.context && _class_private_method_get(this, _d1, d2).call(this, { type: "pending", context: e4, variables: t3, isPaused: r3 });
      }
      const i3 = await _class_private_field_get(this, _c1).start();
      return await _class_private_field_get(this, _y).config.onSuccess?.(i3, t3, this.state.context, this), await this.options.onSuccess?.(i3, t3, this.state.context), await _class_private_field_get(this, _y).config.onSettled?.(i3, null, this.state.variables, this.state.context, this), await this.options.onSettled?.(i3, null, t3, this.state.context), _class_private_method_get(this, _d1, d2).call(this, { type: "success", data: i3 }), i3;
    } catch (e4) {
      try {
        throw await _class_private_field_get(this, _y).config.onError?.(e4, t3, this.state.context, this), await this.options.onError?.(e4, t3, this.state.context), await _class_private_field_get(this, _y).config.onSettled?.(void 0, e4, this.state.variables, this.state.context, this), await this.options.onSettled?.(void 0, e4, t3, this.state.context), e4;
      } finally {
        _class_private_method_get(this, _d1, d2).call(this, { type: "error", error: e4 });
      }
    } finally {
      _class_private_field_get(this, _y).runNext(this);
    }
  }
  constructor(t3) {
    var _temp;
    _temp = super(), _class_private_method_init(this, _d1), _class_private_field_init(this, _f, { writable: true, value: void 0 }), _class_private_field_init(this, _y, { writable: true, value: void 0 }), _class_private_field_init(this, _c1, { writable: true, value: void 0 }), _temp, this.mutationId = t3.mutationId, _class_private_field_set(this, _y, t3.mutationCache), _class_private_field_set(this, _f, []), this.state = t3.state || { context: void 0, data: void 0, error: null, failureCount: 0, failureReason: null, isPaused: false, status: "idle", variables: void 0, submittedAt: 0 }, this.setOptions(t3.options), this.scheduleGc();
  }
}, _class1);
var K = (_m = /* @__PURE__ */ new WeakMap(), _b = /* @__PURE__ */ new WeakMap(), _v = /* @__PURE__ */ new WeakMap(), class extends s {
  build(t3, e3, s3) {
    const r3 = new j({ mutationCache: this, mutationId: ++_class_private_field_update(this, _v).value, options: t3.defaultMutationOptions(e3), state: s3 });
    return this.add(r3), r3;
  }
  add(t3) {
    _class_private_field_get(this, _m).add(t3);
    const e3 = L(t3);
    if ("string" == typeof e3) {
      const s3 = _class_private_field_get(this, _b).get(e3);
      s3 ? s3.push(t3) : _class_private_field_get(this, _b).set(e3, [t3]);
    }
    this.notify({ type: "added", mutation: t3 });
  }
  remove(t3) {
    if (_class_private_field_get(this, _m).delete(t3)) {
      const e3 = L(t3);
      if ("string" == typeof e3) {
        const s3 = _class_private_field_get(this, _b).get(e3);
        if (s3)
          if (s3.length > 1) {
            const e4 = s3.indexOf(t3);
            -1 !== e4 && s3.splice(e4, 1);
          } else
            s3[0] === t3 && _class_private_field_get(this, _b).delete(e3);
      }
    }
    this.notify({ type: "removed", mutation: t3 });
  }
  canRun(t3) {
    const e3 = L(t3);
    if ("string" == typeof e3) {
      const s3 = _class_private_field_get(this, _b).get(e3), r3 = s3?.find((t4) => "pending" === t4.state.status);
      return !r3 || r3 === t3;
    }
    return true;
  }
  runNext(t3) {
    const e3 = L(t3);
    if ("string" == typeof e3) {
      const s3 = _class_private_field_get(this, _b).get(e3)?.find((e4) => e4 !== t3 && e4.state.isPaused);
      return s3?.continue() ?? Promise.resolve();
    }
    return Promise.resolve();
  }
  clear() {
    T.batch(() => {
      _class_private_field_get(this, _m).forEach((t3) => {
        this.notify({ type: "removed", mutation: t3 });
      }), _class_private_field_get(this, _m).clear(), _class_private_field_get(this, _b).clear();
    });
  }
  getAll() {
    return Array.from(_class_private_field_get(this, _m));
  }
  find(t3) {
    const e3 = { exact: true, ...t3 };
    return this.getAll().find((t4) => h(e3, t4));
  }
  findAll(t3 = {}) {
    return this.getAll().filter((e3) => h(t3, e3));
  }
  notify(t3) {
    T.batch(() => {
      this.listeners.forEach((e3) => {
        e3(t3);
      });
    });
  }
  resumePausedMutations() {
    const t3 = this.getAll().filter((t4) => t4.state.isPaused);
    return T.batch(() => Promise.all(t3.map((t4) => t4.continue().catch(i))));
  }
  constructor(t3 = {}) {
    var _temp;
    _temp = super(), _class_private_field_init(this, _m, { writable: true, value: void 0 }), _class_private_field_init(this, _b, { writable: true, value: void 0 }), _class_private_field_init(this, _v, { writable: true, value: void 0 }), _temp, this.config = t3, _class_private_field_set(this, _m, /* @__PURE__ */ new Set()), _class_private_field_set(this, _b, /* @__PURE__ */ new Map()), _class_private_field_set(this, _v, 0);
  }
});
function L(t3) {
  return t3.options.scope?.id;
}
function H(t3) {
  return { onFetch: (e3, s3) => {
    const r3 = e3.options, i3 = e3.fetchOptions?.meta?.fetchMore?.direction, n3 = e3.state.data?.pages || [], a3 = e3.state.data?.pageParams || [];
    let o3 = { pages: [], pageParams: [] }, u3 = 0;
    const c3 = async () => {
      let s4 = false;
      const c4 = w(e3.options, e3.fetchOptions), h2 = async (t4, r4, i4) => {
        if (s4)
          return Promise.reject();
        if (null == r4 && t4.pages.length)
          return Promise.resolve(t4);
        const n4 = (() => {
          const t5 = { client: e3.client, queryKey: e3.queryKey, pageParam: r4, direction: i4 ? "backward" : "forward", meta: e3.options.meta };
          var n5;
          return n5 = t5, Object.defineProperty(n5, "signal", { enumerable: true, get: () => (e3.signal.aborted ? s4 = true : e3.signal.addEventListener("abort", () => {
            s4 = true;
          }), e3.signal) }), t5;
        })(), a4 = await c4(n4), { maxPages: o4 } = e3.options, u4 = i4 ? R : O;
        return { pages: u4(t4.pages, a4, o4), pageParams: u4(t4.pageParams, r4, o4) };
      };
      if (i3 && n3.length) {
        const t4 = "backward" === i3, e4 = { pages: n3, pageParams: a3 }, s5 = (t4 ? N : _)(r3, e4);
        o3 = await h2(e4, s5, t4);
      } else {
        const e4 = t3 ?? n3.length;
        do {
          const t4 = 0 === u3 ? a3[0] ?? r3.initialPageParam : _(r3, o3);
          if (u3 > 0 && null == t4)
            break;
          o3 = await h2(o3, t4), u3++;
        } while (u3 < e4);
      }
      return o3;
    };
    e3.options.persister ? e3.fetchFn = () => e3.options.persister?.(c3, { client: e3.client, queryKey: e3.queryKey, meta: e3.options.meta, signal: e3.signal }, s3) : e3.fetchFn = c3;
  } };
}
function _(t3, { pages: e3, pageParams: s3 }) {
  const r3 = e3.length - 1;
  return e3.length > 0 ? t3.getNextPageParam(e3[r3], e3, s3[r3], s3) : void 0;
}
function N(t3, { pages: e3, pageParams: s3 }) {
  return e3.length > 0 ? t3.getPreviousPageParam?.(e3[0], e3, s3[0], s3) : void 0;
}
var G = (_g = /* @__PURE__ */ new WeakMap(), _y1 = /* @__PURE__ */ new WeakMap(), _h1 = /* @__PURE__ */ new WeakMap(), _O = /* @__PURE__ */ new WeakMap(), _R = /* @__PURE__ */ new WeakMap(), _C = /* @__PURE__ */ new WeakMap(), _w = /* @__PURE__ */ new WeakMap(), _S = /* @__PURE__ */ new WeakMap(), class {
  mount() {
    _class_private_field_update(this, _C).value++, 1 === _class_private_field_get(this, _C) && (_class_private_field_set(this, _w, q.subscribe(async (t3) => {
      t3 && (await this.resumePausedMutations(), _class_private_field_get(this, _g).onFocus());
    })), _class_private_field_set(this, _S, Q.subscribe(async (t3) => {
      t3 && (await this.resumePausedMutations(), _class_private_field_get(this, _g).onOnline());
    })));
  }
  unmount() {
    _class_private_field_update(this, _C).value--, 0 === _class_private_field_get(this, _C) && (_class_private_field_get(this, _w)?.call(this), _class_private_field_set(this, _w, void 0), _class_private_field_get(this, _S)?.call(this), _class_private_field_set(this, _S, void 0));
  }
  isFetching(t3) {
    return _class_private_field_get(this, _g).findAll({ ...t3, fetchStatus: "fetching" }).length;
  }
  isMutating(t3) {
    return _class_private_field_get(this, _y1).findAll({ ...t3, status: "pending" }).length;
  }
  getQueryData(t3) {
    const e3 = this.defaultQueryOptions({ queryKey: t3 });
    return _class_private_field_get(this, _g).get(e3.queryHash)?.state.data;
  }
  ensureQueryData(t3) {
    const e3 = this.defaultQueryOptions(t3), s3 = _class_private_field_get(this, _g).build(this, e3), r3 = s3.state.data;
    return void 0 === r3 ? this.fetchQuery(t3) : (t3.revalidateIfStale && s3.isStaleByTime(o(e3.staleTime, s3)) && this.prefetchQuery(e3), Promise.resolve(r3));
  }
  getQueriesData(t3) {
    return _class_private_field_get(this, _g).findAll(t3).map(({ queryKey: t4, state: e3 }) => [t4, e3.data]);
  }
  setQueryData(t3, e3, s3) {
    const r3 = this.defaultQueryOptions({ queryKey: t3 }), i3 = _class_private_field_get(this, _g).get(r3.queryHash), n3 = i3?.state.data, a3 = function(t4, e4) {
      return "function" == typeof t4 ? t4(e4) : t4;
    }(e3, n3);
    if (void 0 !== a3)
      return _class_private_field_get(this, _g).build(this, r3).setData(a3, { ...s3, manual: true });
  }
  setQueriesData(t3, e3, s3) {
    return T.batch(() => _class_private_field_get(this, _g).findAll(t3).map(({ queryKey: t4 }) => [t4, this.setQueryData(t4, e3, s3)]));
  }
  getQueryState(t3) {
    const e3 = this.defaultQueryOptions({ queryKey: t3 });
    return _class_private_field_get(this, _g).get(e3.queryHash)?.state;
  }
  removeQueries(t3) {
    const e3 = _class_private_field_get(this, _g);
    T.batch(() => {
      e3.findAll(t3).forEach((t4) => {
        e3.remove(t4);
      });
    });
  }
  resetQueries(t3, e3) {
    const s3 = _class_private_field_get(this, _g);
    return T.batch(() => (s3.findAll(t3).forEach((t4) => {
      t4.reset();
    }), this.refetchQueries({ type: "active", ...t3 }, e3)));
  }
  cancelQueries(t3, e3 = {}) {
    const s3 = { revert: true, ...e3 }, r3 = T.batch(() => _class_private_field_get(this, _g).findAll(t3).map((t4) => t4.cancel(s3)));
    return Promise.all(r3).then(i).catch(i);
  }
  invalidateQueries(t3, e3 = {}) {
    return T.batch(() => (_class_private_field_get(this, _g).findAll(t3).forEach((t4) => {
      t4.invalidate();
    }), "none" === t3?.refetchType ? Promise.resolve() : this.refetchQueries({ ...t3, type: t3?.refetchType ?? t3?.type ?? "active" }, e3)));
  }
  refetchQueries(t3, e3 = {}) {
    const s3 = { ...e3, cancelRefetch: e3.cancelRefetch ?? true }, r3 = T.batch(() => _class_private_field_get(this, _g).findAll(t3).filter((t4) => !t4.isDisabled() && !t4.isStatic()).map((t4) => {
      let e4 = t4.fetch(void 0, s3);
      return s3.throwOnError || (e4 = e4.catch(i)), "paused" === t4.state.fetchStatus ? Promise.resolve() : e4;
    }));
    return Promise.all(r3).then(i);
  }
  fetchQuery(t3) {
    const e3 = this.defaultQueryOptions(t3);
    void 0 === e3.retry && (e3.retry = false);
    const s3 = _class_private_field_get(this, _g).build(this, e3);
    return s3.isStaleByTime(o(e3.staleTime, s3)) ? s3.fetch(e3) : Promise.resolve(s3.state.data);
  }
  prefetchQuery(t3) {
    return this.fetchQuery(t3).then(i).catch(i);
  }
  fetchInfiniteQuery(t3) {
    return t3.behavior = H(t3.pages), this.fetchQuery(t3);
  }
  prefetchInfiniteQuery(t3) {
    return this.fetchInfiniteQuery(t3).then(i).catch(i);
  }
  ensureInfiniteQueryData(t3) {
    return t3.behavior = H(t3.pages), this.ensureQueryData(t3);
  }
  resumePausedMutations() {
    return Q.isOnline() ? _class_private_field_get(this, _y1).resumePausedMutations() : Promise.resolve();
  }
  getQueryCache() {
    return _class_private_field_get(this, _g);
  }
  getMutationCache() {
    return _class_private_field_get(this, _y1);
  }
  getDefaultOptions() {
    return _class_private_field_get(this, _h1);
  }
  setDefaultOptions(t3) {
    _class_private_field_set(this, _h1, t3);
  }
  setQueryDefaults(t3, e3) {
    _class_private_field_get(this, _O).set(d(t3), { queryKey: t3, defaultOptions: e3 });
  }
  getQueryDefaults(t3) {
    const e3 = [..._class_private_field_get(this, _O).values()], s3 = {};
    return e3.forEach((e4) => {
      p(t3, e4.queryKey) && Object.assign(s3, e4.defaultOptions);
    }), s3;
  }
  setMutationDefaults(t3, e3) {
    _class_private_field_get(this, _R).set(d(t3), { mutationKey: t3, defaultOptions: e3 });
  }
  getMutationDefaults(t3) {
    const e3 = [..._class_private_field_get(this, _R).values()], s3 = {};
    return e3.forEach((e4) => {
      p(t3, e4.mutationKey) && Object.assign(s3, e4.defaultOptions);
    }), s3;
  }
  defaultQueryOptions(t3) {
    if (t3._defaulted)
      return t3;
    const e3 = { ..._class_private_field_get(this, _h1).queries, ...this.getQueryDefaults(t3.queryKey), ...t3, _defaulted: true };
    return e3.queryHash || (e3.queryHash = l(e3.queryKey, e3)), void 0 === e3.refetchOnReconnect && (e3.refetchOnReconnect = "always" !== e3.networkMode), void 0 === e3.throwOnError && (e3.throwOnError = !!e3.suspense), !e3.networkMode && e3.persister && (e3.networkMode = "offlineFirst"), e3.queryFn === C && (e3.enabled = false), e3;
  }
  defaultMutationOptions(t3) {
    return t3?._defaulted ? t3 : { ..._class_private_field_get(this, _h1).mutations, ...t3?.mutationKey && this.getMutationDefaults(t3.mutationKey), ...t3, _defaulted: true };
  }
  clear() {
    _class_private_field_get(this, _g).clear(), _class_private_field_get(this, _y1).clear();
  }
  constructor(t3 = {}) {
    _class_private_field_init(this, _g, { writable: true, value: void 0 });
    _class_private_field_init(this, _y1, { writable: true, value: void 0 });
    _class_private_field_init(this, _h1, { writable: true, value: void 0 });
    _class_private_field_init(this, _O, { writable: true, value: void 0 });
    _class_private_field_init(this, _R, { writable: true, value: void 0 });
    _class_private_field_init(this, _C, { writable: true, value: void 0 });
    _class_private_field_init(this, _w, { writable: true, value: void 0 });
    _class_private_field_init(this, _S, { writable: true, value: void 0 });
    _class_private_field_set(this, _g, t3.queryCache || new k()), _class_private_field_set(this, _y1, t3.mutationCache || new K()), _class_private_field_set(this, _h1, t3.defaultOptions || {}), _class_private_field_set(this, _O, /* @__PURE__ */ new Map()), _class_private_field_set(this, _R, /* @__PURE__ */ new Map()), _class_private_field_set(this, _C, 0);
  }
});
var B = (_u1 = /* @__PURE__ */ new WeakMap(), _E = /* @__PURE__ */ new WeakMap(), _P = /* @__PURE__ */ new WeakMap(), _F = /* @__PURE__ */ new WeakMap(), _D = /* @__PURE__ */ new WeakMap(), _M = /* @__PURE__ */ new WeakMap(), _Q = /* @__PURE__ */ new WeakMap(), _q = /* @__PURE__ */ new WeakMap(), _x = /* @__PURE__ */ new WeakMap(), _T = /* @__PURE__ */ new WeakMap(), _I = /* @__PURE__ */ new WeakMap(), _A = /* @__PURE__ */ new WeakMap(), _U = /* @__PURE__ */ new WeakMap(), _k = /* @__PURE__ */ new WeakMap(), _j = /* @__PURE__ */ new WeakMap(), _K = /* @__PURE__ */ new WeakSet(), _G = /* @__PURE__ */ new WeakSet(), _B = /* @__PURE__ */ new WeakSet(), _V = /* @__PURE__ */ new WeakSet(), _L = /* @__PURE__ */ new WeakSet(), _H = /* @__PURE__ */ new WeakSet(), __ = /* @__PURE__ */ new WeakSet(), _N = /* @__PURE__ */ new WeakSet(), _W = /* @__PURE__ */ new WeakSet(), _class2 = class extends s {
  bindMethods() {
    this.refetch = this.refetch.bind(this);
  }
  onSubscribe() {
    1 === this.listeners.size && (_class_private_field_get(this, _E).addObserver(this), V(_class_private_field_get(this, _E), this.options) ? _class_private_method_get(this, _K, K1).call(this) : this.updateResult(), _class_private_method_get(this, _L, L1).call(this));
  }
  onUnsubscribe() {
    this.hasListeners() || this.destroy();
  }
  shouldFetchOnReconnect() {
    return W(_class_private_field_get(this, _E), this.options, this.options.refetchOnReconnect);
  }
  shouldFetchOnWindowFocus() {
    return W(_class_private_field_get(this, _E), this.options, this.options.refetchOnWindowFocus);
  }
  destroy() {
    this.listeners = /* @__PURE__ */ new Set(), _class_private_method_get(this, _H, H1).call(this), _class_private_method_get(this, __, _1).call(this), _class_private_field_get(this, _E).removeObserver(this);
  }
  setOptions(t3) {
    const e3 = this.options, s3 = _class_private_field_get(this, _E);
    if (this.options = _class_private_field_get(this, _u1).defaultQueryOptions(t3), void 0 !== this.options.enabled && "boolean" != typeof this.options.enabled && "function" != typeof this.options.enabled && "boolean" != typeof u(this.options.enabled, _class_private_field_get(this, _E)))
      throw new Error("Expected enabled to be a boolean or a callback that returns a boolean");
    _class_private_method_get(this, _N, N1).call(this), _class_private_field_get(this, _E).setOptions(this.options), e3._defaulted && !y(this.options, e3) && _class_private_field_get(this, _u1).getQueryCache().notify({ type: "observerOptionsUpdated", query: _class_private_field_get(this, _E), observer: this });
    const r3 = this.hasListeners();
    r3 && z(_class_private_field_get(this, _E), s3, this.options, e3) && _class_private_method_get(this, _K, K1).call(this), this.updateResult(), !r3 || _class_private_field_get(this, _E) === s3 && u(this.options.enabled, _class_private_field_get(this, _E)) === u(e3.enabled, _class_private_field_get(this, _E)) && o(this.options.staleTime, _class_private_field_get(this, _E)) === o(e3.staleTime, _class_private_field_get(this, _E)) || _class_private_method_get(this, _G, G1).call(this);
    const i3 = _class_private_method_get(this, _B, B1).call(this);
    !r3 || _class_private_field_get(this, _E) === s3 && u(this.options.enabled, _class_private_field_get(this, _E)) === u(e3.enabled, _class_private_field_get(this, _E)) && i3 === _class_private_field_get(this, _k) || _class_private_method_get(this, _V, V1).call(this, i3);
  }
  getOptimisticResult(t3) {
    const e3 = _class_private_field_get(this, _u1).getQueryCache().build(_class_private_field_get(this, _u1), t3), s3 = this.createResult(e3, t3);
    return function(t4, e4) {
      if (!y(t4.getCurrentResult(), e4))
        return true;
      return false;
    }(this, s3) && (_class_private_field_set(this, _F, s3), _class_private_field_set(this, _M, this.options), _class_private_field_set(this, _D, _class_private_field_get(this, _E).state)), s3;
  }
  getCurrentResult() {
    return _class_private_field_get(this, _F);
  }
  trackResult(t3, e3) {
    return new Proxy(t3, { get: (t4, s3) => (this.trackProp(s3), e3?.(s3), "promise" !== s3 || this.options.experimental_prefetchInRender || "pending" !== _class_private_field_get(this, _Q).status || _class_private_field_get(this, _Q).reject(new Error("experimental_prefetchInRender feature flag is not enabled")), Reflect.get(t4, s3)) });
  }
  trackProp(t3) {
    _class_private_field_get(this, _j).add(t3);
  }
  getCurrentQuery() {
    return _class_private_field_get(this, _E);
  }
  refetch({ ...t3 } = {}) {
    return this.fetch({ ...t3 });
  }
  fetchOptimistic(t3) {
    const e3 = _class_private_field_get(this, _u1).defaultQueryOptions(t3), s3 = _class_private_field_get(this, _u1).getQueryCache().build(_class_private_field_get(this, _u1), e3);
    return s3.fetch().then(() => this.createResult(s3, e3));
  }
  fetch(t3) {
    return _class_private_method_get(this, _K, K1).call(this, { ...t3, cancelRefetch: t3.cancelRefetch ?? true }).then(() => (this.updateResult(), _class_private_field_get(this, _F)));
  }
  createResult(t3, e3) {
    const s3 = _class_private_field_get(this, _E), r3 = this.options, i3 = _class_private_field_get(this, _F), n3 = _class_private_field_get(this, _D), a3 = _class_private_field_get(this, _M), o3 = t3 !== s3 ? t3.state : _class_private_field_get(this, _P), { state: c3 } = t3;
    let h2, l2 = { ...c3 }, d3 = false;
    if (e3._optimisticResults) {
      const i4 = this.hasListeners(), n4 = !i4 && V(t3, e3), a4 = i4 && z(t3, s3, e3, r3);
      (n4 || a4) && (l2 = { ...l2, ...U(c3.data, t3.options) }), "isRestoring" === e3._optimisticResults && (l2.fetchStatus = "idle");
    }
    let { error: p2, errorUpdatedAt: f3, status: y2 } = l2;
    h2 = l2.data;
    let m2 = false;
    if (void 0 !== e3.placeholderData && void 0 === h2 && "pending" === y2) {
      let t4;
      i3?.isPlaceholderData && e3.placeholderData === a3?.placeholderData ? (t4 = i3.data, m2 = true) : t4 = "function" == typeof e3.placeholderData ? e3.placeholderData(_class_private_field_get(this, _I)?.state.data, _class_private_field_get(this, _I)) : e3.placeholderData, void 0 !== t4 && (y2 = "success", h2 = g(i3?.data, t4, e3), d3 = true);
    }
    if (e3.select && void 0 !== h2 && !m2)
      if (i3 && h2 === n3?.data && e3.select === _class_private_field_get(this, _x))
        h2 = _class_private_field_get(this, _T);
      else
        try {
          _class_private_field_set(this, _x, e3.select), h2 = e3.select(h2), h2 = g(i3?.data, h2, e3), _class_private_field_set(this, _T, h2), _class_private_field_set(this, _q, null);
        } catch (t4) {
          _class_private_field_set(this, _q, t4);
        }
    _class_private_field_get(this, _q) && (p2 = _class_private_field_get(this, _q), h2 = _class_private_field_get(this, _T), f3 = Date.now(), y2 = "error");
    const b2 = "fetching" === l2.fetchStatus, v12 = "pending" === y2, O2 = "error" === y2, R2 = v12 && b2, C2 = void 0 !== h2, w2 = { status: y2, fetchStatus: l2.fetchStatus, isPending: v12, isSuccess: "success" === y2, isError: O2, isInitialLoading: R2, isLoading: R2, data: h2, dataUpdatedAt: l2.dataUpdatedAt, error: p2, errorUpdatedAt: f3, failureCount: l2.fetchFailureCount, failureReason: l2.fetchFailureReason, errorUpdateCount: l2.errorUpdateCount, isFetched: l2.dataUpdateCount > 0 || l2.errorUpdateCount > 0, isFetchedAfterMount: l2.dataUpdateCount > o3.dataUpdateCount || l2.errorUpdateCount > o3.errorUpdateCount, isFetching: b2, isRefetching: b2 && !v12, isLoadingError: O2 && !C2, isPaused: "paused" === l2.fetchStatus, isPlaceholderData: d3, isRefetchError: O2 && C2, isStale: $(t3, e3), refetch: this.refetch, promise: _class_private_field_get(this, _Q), isEnabled: false !== u(e3.enabled, t3) };
    if (this.options.experimental_prefetchInRender) {
      const e4 = (t4) => {
        "error" === w2.status ? t4.reject(w2.error) : void 0 !== w2.data && t4.resolve(w2.data);
      }, r4 = () => {
        const t4 = _class_private_field_set(this, _Q, w2.promise = E());
        e4(t4);
      }, i4 = _class_private_field_get(this, _Q);
      switch (i4.status) {
        case "pending":
          t3.queryHash === s3.queryHash && e4(i4);
          break;
        case "fulfilled":
          "error" !== w2.status && w2.data === i4.value || r4();
          break;
        case "rejected":
          "error" === w2.status && w2.error === i4.reason || r4();
      }
    }
    return w2;
  }
  updateResult() {
    const t3 = _class_private_field_get(this, _F), e3 = this.createResult(_class_private_field_get(this, _E), this.options);
    if (_class_private_field_set(this, _D, _class_private_field_get(this, _E).state), _class_private_field_set(this, _M, this.options), void 0 !== _class_private_field_get(this, _D).data && _class_private_field_set(this, _I, _class_private_field_get(this, _E)), y(e3, t3))
      return;
    _class_private_field_set(this, _F, e3);
    _class_private_method_get(this, _W, W1).call(this, { listeners: (() => {
      if (!t3)
        return true;
      const { notifyOnChangeProps: e4 } = this.options, s3 = "function" == typeof e4 ? e4() : e4;
      if ("all" === s3 || !s3 && !_class_private_field_get(this, _j).size)
        return true;
      const r3 = new Set(s3 ?? _class_private_field_get(this, _j));
      return this.options.throwOnError && r3.add("error"), Object.keys(_class_private_field_get(this, _F)).some((e5) => {
        const s4 = e5;
        return _class_private_field_get(this, _F)[s4] !== t3[s4] && r3.has(s4);
      });
    })() });
  }
  onQueryUpdate() {
    this.updateResult(), this.hasListeners() && _class_private_method_get(this, _L, L1).call(this);
  }
  constructor(t3, e3) {
    var _temp;
    _temp = super(), _class_private_method_init(this, _K), _class_private_method_init(this, _G), _class_private_method_init(this, _B), _class_private_method_init(this, _V), _class_private_method_init(this, _L), _class_private_method_init(this, _H), _class_private_method_init(this, __), _class_private_method_init(this, _N), _class_private_method_init(this, _W), _class_private_field_init(this, _u1, { writable: true, value: void 0 }), _class_private_field_init(this, _E, { writable: true, value: void 0 }), _class_private_field_init(this, _P, { writable: true, value: void 0 }), _class_private_field_init(this, _F, { writable: true, value: void 0 }), _class_private_field_init(this, _D, { writable: true, value: void 0 }), _class_private_field_init(this, _M, { writable: true, value: void 0 }), _class_private_field_init(this, _Q, { writable: true, value: void 0 }), _class_private_field_init(this, _q, { writable: true, value: void 0 }), _class_private_field_init(this, _x, { writable: true, value: void 0 }), _class_private_field_init(this, _T, { writable: true, value: void 0 }), _class_private_field_init(this, _I, { writable: true, value: void 0 }), _class_private_field_init(this, _A, { writable: true, value: void 0 }), _class_private_field_init(this, _U, { writable: true, value: void 0 }), _class_private_field_init(this, _k, { writable: true, value: void 0 }), _class_private_field_init(this, _j, { writable: true, value: /* @__PURE__ */ new Set() }), _temp, this.options = e3, _class_private_field_set(this, _u1, t3), _class_private_field_set(this, _q, null), _class_private_field_set(this, _Q, E()), this.bindMethods(), this.setOptions(e3);
  }
}, _class2);
function V(t3, e3) {
  return function(t4, e4) {
    return false !== u(e4.enabled, t4) && void 0 === t4.state.data && !("error" === t4.state.status && false === e4.retryOnMount);
  }(t3, e3) || void 0 !== t3.state.data && W(t3, e3, e3.refetchOnMount);
}
function W(t3, e3, s3) {
  if (false !== u(e3.enabled, t3) && "static" !== o(e3.staleTime, t3)) {
    const r3 = "function" == typeof s3 ? s3(t3) : s3;
    return "always" === r3 || false !== r3 && $(t3, e3);
  }
  return false;
}
function z(t3, e3, s3, r3) {
  return (t3 !== e3 || false === u(r3.enabled, t3)) && (!s3.suspense || "error" !== t3.state.status) && $(t3, s3);
}
function $(t3, e3) {
  return false !== u(e3.enabled, t3) && t3.isStaleByTime(o(e3.staleTime, t3));
}
function J(t3, e3) {
  const s3 = new Set(e3);
  return t3.filter((t4) => !s3.has(t4));
}
var X = (_u2 = /* @__PURE__ */ new WeakMap(), _z = /* @__PURE__ */ new WeakMap(), _p1 = /* @__PURE__ */ new WeakMap(), _$ = /* @__PURE__ */ new WeakMap(), _f1 = /* @__PURE__ */ new WeakMap(), _J = /* @__PURE__ */ new WeakMap(), _X = /* @__PURE__ */ new WeakMap(), _Y = /* @__PURE__ */ new WeakMap(), _Z = /* @__PURE__ */ new WeakMap(), _rt = /* @__PURE__ */ new WeakSet(), _st = /* @__PURE__ */ new WeakSet(), _et = /* @__PURE__ */ new WeakSet(), _tt = /* @__PURE__ */ new WeakSet(), _W1 = /* @__PURE__ */ new WeakSet(), _class3 = class extends s {
  onSubscribe() {
    1 === this.listeners.size && _class_private_field_get(this, _f1).forEach((t3) => {
      t3.subscribe((e3) => {
        _class_private_method_get(this, _tt, tt1).call(this, t3, e3);
      });
    });
  }
  onUnsubscribe() {
    this.listeners.size || this.destroy();
  }
  destroy() {
    this.listeners = /* @__PURE__ */ new Set(), _class_private_field_get(this, _f1).forEach((t3) => {
      t3.destroy();
    });
  }
  setQueries(t3, e3) {
    if (_class_private_field_set(this, _p1, t3), _class_private_field_set(this, _$, e3), false) {
      const e4 = t3.map((t4) => _class_private_field_get(this, _u2).defaultQueryOptions(t4).queryHash);
      new Set(e4).size, e4.length;
    }
    T.batch(() => {
      const t4 = _class_private_field_get(this, _f1), e4 = _class_private_method_get(this, _et, et1).call(this, _class_private_field_get(this, _p1));
      _class_private_field_set(this, _Z, e4), e4.forEach((t5) => t5.observer.setOptions(t5.defaultedQueryOptions));
      const s3 = e4.map((t5) => t5.observer), r3 = s3.map((t5) => t5.getCurrentResult()), i3 = s3.some((e5, s4) => e5 !== t4[s4]);
      (t4.length !== s3.length || i3) && (_class_private_field_set(this, _f1, s3), _class_private_field_set(this, _z, r3), this.hasListeners() && (J(t4, s3).forEach((t5) => {
        t5.destroy();
      }), J(s3, t4).forEach((t5) => {
        t5.subscribe((e5) => {
          _class_private_method_get(this, _tt, tt1).call(this, t5, e5);
        });
      }), _class_private_method_get(this, _W1, W2).call(this)));
    });
  }
  getCurrentResult() {
    return _class_private_field_get(this, _z);
  }
  getQueries() {
    return _class_private_field_get(this, _f1).map((t3) => t3.getCurrentQuery());
  }
  getObservers() {
    return _class_private_field_get(this, _f1);
  }
  getOptimisticResult(t3, e3) {
    const s3 = _class_private_method_get(this, _et, et1).call(this, t3), r3 = s3.map((t4) => t4.observer.getOptimisticResult(t4.defaultedQueryOptions));
    return [r3, (t4) => _class_private_method_get(this, _st, st1).call(this, t4 ?? r3, e3), () => _class_private_method_get(this, _rt, rt1).call(this, r3, s3)];
  }
  constructor(t3, e3, s3) {
    var _temp;
    _temp = super(), _class_private_method_init(this, _rt), _class_private_method_init(this, _st), _class_private_method_init(this, _et), _class_private_method_init(this, _tt), _class_private_method_init(this, _W1), _class_private_field_init(this, _u2, { writable: true, value: void 0 }), _class_private_field_init(this, _z, { writable: true, value: void 0 }), _class_private_field_init(this, _p1, { writable: true, value: void 0 }), _class_private_field_init(this, _$, { writable: true, value: void 0 }), _class_private_field_init(this, _f1, { writable: true, value: void 0 }), _class_private_field_init(this, _J, { writable: true, value: void 0 }), _class_private_field_init(this, _X, { writable: true, value: void 0 }), _class_private_field_init(this, _Y, { writable: true, value: void 0 }), _class_private_field_init(this, _Z, { writable: true, value: [] }), _temp, _class_private_field_set(this, _u2, t3), _class_private_field_set(this, _$, s3), _class_private_field_set(this, _p1, []), _class_private_field_set(this, _f1, []), _class_private_field_set(this, _z, []), this.setQueries(e3);
  }
}, _class3);
var Y = (_u3 = /* @__PURE__ */ new WeakMap(), _F1 = /* @__PURE__ */ new WeakMap(), _it = /* @__PURE__ */ new WeakMap(), _nt = /* @__PURE__ */ new WeakMap(), _at = /* @__PURE__ */ new WeakSet(), _W2 = /* @__PURE__ */ new WeakSet(), _class4 = class extends s {
  bindMethods() {
    this.mutate = this.mutate.bind(this), this.reset = this.reset.bind(this);
  }
  setOptions(t3) {
    const e3 = this.options;
    this.options = _class_private_field_get(this, _u3).defaultMutationOptions(t3), y(this.options, e3) || _class_private_field_get(this, _u3).getMutationCache().notify({ type: "observerOptionsUpdated", mutation: _class_private_field_get(this, _it), observer: this }), e3?.mutationKey && this.options.mutationKey && d(e3.mutationKey) !== d(this.options.mutationKey) ? this.reset() : "pending" === _class_private_field_get(this, _it)?.state.status && _class_private_field_get(this, _it).setOptions(this.options);
  }
  onUnsubscribe() {
    this.hasListeners() || _class_private_field_get(this, _it)?.removeObserver(this);
  }
  onMutationUpdate(t3) {
    _class_private_method_get(this, _at, at1).call(this), _class_private_method_get(this, _W2, W3).call(this, t3);
  }
  getCurrentResult() {
    return _class_private_field_get(this, _F1);
  }
  reset() {
    _class_private_field_get(this, _it)?.removeObserver(this), _class_private_field_set(this, _it, void 0), _class_private_method_get(this, _at, at1).call(this), _class_private_method_get(this, _W2, W3).call(this);
  }
  mutate(t3, e3) {
    return _class_private_field_set(this, _nt, e3), _class_private_field_get(this, _it)?.removeObserver(this), _class_private_field_set(this, _it, _class_private_field_get(this, _u3).getMutationCache().build(_class_private_field_get(this, _u3), this.options)), _class_private_field_get(this, _it).addObserver(this), _class_private_field_get(this, _it).execute(t3);
  }
  constructor(t3, e3) {
    var _temp;
    _temp = super(), _class_private_method_init(this, _at), _class_private_method_init(this, _W2), _class_private_field_init(this, _u3, { writable: true, value: void 0 }), _class_private_field_init(this, _F1, { writable: true, value: void 0 }), _class_private_field_init(this, _it, { writable: true, value: void 0 }), _class_private_field_init(this, _nt, { writable: true, value: void 0 }), _temp, _class_private_field_set(this, _u3, t3), this.setOptions(e3), this.bindMethods(), _class_private_method_get(this, _at, at1).call(this);
  }
}, _class4);
var Z = /* @__PURE__ */ t.createContext(void 0);
var tt = (e3) => {
  const s3 = t.useContext(Z);
  if (e3)
    return e3;
  if (!s3)
    throw new Error("No QueryClient set, use QueryClientProvider to set one");
  return s3;
};
var et = ({ client: s3, children: r3 }) => (t.useEffect(() => (s3.mount(), () => {
  s3.unmount();
}), [s3]), e(Z.Provider, { value: s3, children: r3 }));
var st = /* @__PURE__ */ t.createContext(false);
var rt = () => t.useContext(st);
st.Provider;
var it = /* @__PURE__ */ t.createContext(/* @__PURE__ */ function() {
  let t3 = false;
  return { clearReset: () => {
    t3 = false;
  }, reset: () => {
    t3 = true;
  }, isReset: () => t3 };
}());
var nt = () => t.useContext(it);
var at = (t3, e3) => {
  (t3.suspense || t3.throwOnError || t3.experimental_prefetchInRender) && (e3.isReset() || (t3.retryOnMount = false));
};
var ot = (e3) => {
  t.useEffect(() => {
    e3.clearReset();
  }, [e3]);
};
var ut = ({ result: t3, errorResetBoundary: e3, throwOnError: s3, query: r3, suspense: i3 }) => t3.isError && !e3.isReset() && !t3.isFetching && r3 && (i3 && void 0 === t3.data || S(s3, [t3.error, r3]));
var ct = (t3) => {
  if (t3.suspense) {
    const e3 = (t4) => "static" === t4 ? t4 : Math.max(t4 ?? 1e3, 1e3), s3 = t3.staleTime;
    t3.staleTime = "function" == typeof s3 ? (...t4) => e3(s3(...t4)) : e3(s3), "number" == typeof t3.gcTime && (t3.gcTime = Math.max(t3.gcTime, 1e3));
  }
};
var ht = (t3, e3) => t3.isLoading && t3.isFetching && !e3;
var lt = (t3, e3) => t3?.suspense && e3.isPending;
var dt = (t3, e3, s3) => e3.fetchOptimistic(t3).catch(() => {
  s3.clearReset();
});
function pt({ queries: e3, ...s3 }, r3) {
  const n3 = tt(r3), a3 = rt(), o3 = nt(), u3 = t.useMemo(() => e3.map((t3) => {
    const e4 = n3.defaultQueryOptions(t3);
    return e4._optimisticResults = a3 ? "isRestoring" : "optimistic", e4;
  }), [e3, n3, a3]);
  u3.forEach((t3) => {
    ct(t3), at(t3, o3);
  }), ot(o3);
  const [c3] = t.useState(() => new X(n3, u3, s3)), [h2, l2, d3] = c3.getOptimisticResult(u3, s3.combine), p2 = !a3 && false !== s3.subscribed;
  t.useSyncExternalStore(t.useCallback((t3) => p2 ? c3.subscribe(T.batchCalls(t3)) : i, [c3, p2]), () => c3.getCurrentResult(), () => c3.getCurrentResult()), t.useEffect(() => {
    c3.setQueries(u3, s3);
  }, [u3, s3, c3]);
  const f3 = h2.some((t3, e4) => lt(u3[e4], t3)) ? h2.flatMap((t3, e4) => {
    const s4 = u3[e4];
    if (s4) {
      const e5 = new B(n3, s4);
      if (lt(s4, t3))
        return dt(s4, e5, o3);
      ht(t3, a3) && dt(s4, e5, o3);
    }
    return [];
  }) : [];
  if (f3.length > 0)
    throw Promise.all(f3);
  const y2 = h2.find((t3, e4) => {
    const s4 = u3[e4];
    return s4 && ut({ result: t3, errorResetBoundary: o3, throwOnError: s4.throwOnError, query: n3.getQueryCache().get(s4.queryHash), suspense: s4.suspense });
  });
  if (y2?.error)
    throw y2.error;
  return l2(d3());
}
function ft(e3, s3) {
  return function(e4, s4, n3) {
    if (false)
      throw new Error('Bad argument type. Starting with v5, only the "Object" form is allowed when calling query related functions. Please use the error stack to find the culprit call. More info here: https://tanstack.com/query/latest/docs/react/guides/migrating-to-v5#supports-a-single-signature-one-object');
    const a3 = rt(), o3 = nt(), u3 = tt(n3), c3 = u3.defaultQueryOptions(e4);
    u3.getDefaultOptions().queries?._experimental_beforeQuery?.(c3), false, c3._optimisticResults = a3 ? "isRestoring" : "optimistic", ct(c3), at(c3, o3), ot(o3);
    const h2 = !u3.getQueryCache().get(c3.queryHash), [l2] = t.useState(() => new s4(u3, c3)), d3 = l2.getOptimisticResult(c3), p2 = !a3 && false !== e4.subscribed;
    if (t.useSyncExternalStore(t.useCallback((t3) => {
      const e5 = p2 ? l2.subscribe(T.batchCalls(t3)) : i;
      return l2.updateResult(), e5;
    }, [l2, p2]), () => l2.getCurrentResult(), () => l2.getCurrentResult()), t.useEffect(() => {
      l2.setOptions(c3);
    }, [c3, l2]), lt(c3, d3))
      throw dt(c3, l2, o3);
    if (ut({ result: d3, errorResetBoundary: o3, throwOnError: c3.throwOnError, query: u3.getQueryCache().get(c3.queryHash), suspense: c3.suspense }))
      throw d3.error;
    if (u3.getDefaultOptions().queries?._experimental_afterQuery?.(c3, d3), c3.experimental_prefetchInRender && !r && ht(d3, a3)) {
      const t3 = h2 ? dt(c3, l2, o3) : u3.getQueryCache().get(c3.queryHash)?.promise;
      t3?.catch(i).finally(() => {
        l2.updateResult();
      });
    }
    return c3.notifyOnChangeProps ? d3 : l2.trackResult(d3);
  }(e3, B, s3);
}
function yt(e3, s3) {
  const r3 = tt(s3), [n3] = t.useState(() => new Y(r3, e3));
  t.useEffect(() => {
    n3.setOptions(e3);
  }, [n3, e3]);
  const a3 = t.useSyncExternalStore(t.useCallback((t3) => n3.subscribe(T.batchCalls(t3)), [n3]), () => n3.getCurrentResult(), () => n3.getCurrentResult()), o3 = t.useCallback((t3, e4) => {
    n3.mutate(t3, e4).catch(i);
  }, [n3]);
  if (a3.error && S(n3.options.throwOnError, [a3.error]))
    throw a3.error;
  return { ...a3, mutate: o3, mutateAsync: a3.mutate };
}
function d1(t3) {
  this.state = ((e3) => {
    switch (t3.type) {
      case "failed":
        return { ...e3, fetchFailureCount: t3.failureCount, fetchFailureReason: t3.error };
      case "pause":
        return { ...e3, fetchStatus: "paused" };
      case "continue":
        return { ...e3, fetchStatus: "fetching" };
      case "fetch":
        return { ...e3, ...U(e3.data, this.options), fetchMeta: t3.meta ?? null };
      case "success":
        const s3 = { ...e3, data: t3.data, dataUpdateCount: e3.dataUpdateCount + 1, dataUpdatedAt: t3.dataUpdatedAt ?? Date.now(), error: null, isInvalidated: false, status: "success", ...!t3.manual && { fetchStatus: "idle", fetchFailureCount: 0, fetchFailureReason: null } };
        return _class_private_field_set(this, _a, t3.manual ? s3 : void 0), s3;
      case "error":
        const r3 = t3.error;
        return { ...e3, error: r3, errorUpdateCount: e3.errorUpdateCount + 1, errorUpdatedAt: Date.now(), fetchFailureCount: e3.fetchFailureCount + 1, fetchFailureReason: r3, fetchStatus: "idle", status: "error" };
      case "invalidate":
        return { ...e3, isInvalidated: true };
      case "setState":
        return { ...e3, ...t3.state };
    }
  })(this.state), T.batch(() => {
    this.observers.forEach((t4) => {
      t4.onQueryUpdate();
    }), _class_private_field_get(this, _o).notify({ query: this, type: "updated", action: t3 });
  });
}
function d2(t3) {
  this.state = ((e3) => {
    switch (t3.type) {
      case "failed":
        return { ...e3, failureCount: t3.failureCount, failureReason: t3.error };
      case "pause":
        return { ...e3, isPaused: true };
      case "continue":
        return { ...e3, isPaused: false };
      case "pending":
        return { ...e3, context: t3.context, data: void 0, failureCount: 0, failureReason: null, error: null, isPaused: t3.isPaused, status: "pending", variables: t3.variables, submittedAt: Date.now() };
      case "success":
        return { ...e3, data: t3.data, failureCount: 0, failureReason: null, error: null, status: "success", isPaused: false };
      case "error":
        return { ...e3, data: void 0, error: t3.error, failureCount: e3.failureCount + 1, failureReason: t3.error, isPaused: false, status: "error" };
    }
  })(this.state), T.batch(() => {
    _class_private_field_get(this, _f).forEach((e3) => {
      e3.onMutationUpdate(t3);
    }), _class_private_field_get(this, _y).notify({ mutation: this, type: "updated", action: t3 });
  });
}
function K1(t3) {
  _class_private_method_get(this, _N, N1).call(this);
  let e3 = _class_private_field_get(this, _E).fetch(this.options, t3);
  return t3?.throwOnError || (e3 = e3.catch(i)), e3;
}
function G1() {
  _class_private_method_get(this, _H, H1).call(this);
  const t3 = o(this.options.staleTime, _class_private_field_get(this, _E));
  if (r || _class_private_field_get(this, _F).isStale || !n(t3))
    return;
  const e3 = a(_class_private_field_get(this, _F).dataUpdatedAt, t3) + 1;
  _class_private_field_set(this, _A, setTimeout(() => {
    _class_private_field_get(this, _F).isStale || this.updateResult();
  }, e3));
}
function B1() {
  return ("function" == typeof this.options.refetchInterval ? this.options.refetchInterval(_class_private_field_get(this, _E)) : this.options.refetchInterval) ?? false;
}
function V1(t3) {
  _class_private_method_get(this, __, _1).call(this), _class_private_field_set(this, _k, t3), !r && false !== u(this.options.enabled, _class_private_field_get(this, _E)) && n(_class_private_field_get(this, _k)) && 0 !== _class_private_field_get(this, _k) && _class_private_field_set(this, _U, setInterval(() => {
    (this.options.refetchIntervalInBackground || q.isFocused()) && _class_private_method_get(this, _K, K1).call(this);
  }, _class_private_field_get(this, _k)));
}
function L1() {
  _class_private_method_get(this, _G, G1).call(this), _class_private_method_get(this, _V, V1).call(this, _class_private_method_get(this, _B, B1).call(this));
}
function H1() {
  _class_private_field_get(this, _A) && (clearTimeout(_class_private_field_get(this, _A)), _class_private_field_set(this, _A, void 0));
}
function _1() {
  _class_private_field_get(this, _U) && (clearInterval(_class_private_field_get(this, _U)), _class_private_field_set(this, _U, void 0));
}
function N1() {
  const t3 = _class_private_field_get(this, _u1).getQueryCache().build(_class_private_field_get(this, _u1), this.options);
  if (t3 === _class_private_field_get(this, _E))
    return;
  const e3 = _class_private_field_get(this, _E);
  _class_private_field_set(this, _E, t3), _class_private_field_set(this, _P, t3.state), this.hasListeners() && (e3?.removeObserver(this), t3.addObserver(this));
}
function W1(t3) {
  T.batch(() => {
    t3.listeners && this.listeners.forEach((t4) => {
      t4(_class_private_field_get(this, _F));
    }), _class_private_field_get(this, _u1).getQueryCache().notify({ query: _class_private_field_get(this, _E), type: "observerResultsUpdated" });
  });
}
function rt1(t3, e3) {
  return e3.map((s3, r3) => {
    const i3 = t3[r3];
    return s3.defaultedQueryOptions.notifyOnChangeProps ? i3 : s3.observer.trackResult(i3, (t4) => {
      e3.forEach((e4) => {
        e4.observer.trackProp(t4);
      });
    });
  });
}
function st1(t3, e3) {
  return e3 ? (_class_private_field_get(this, _J) && _class_private_field_get(this, _z) === _class_private_field_get(this, _Y) && e3 === _class_private_field_get(this, _X) || (_class_private_field_set(this, _X, e3), _class_private_field_set(this, _Y, _class_private_field_get(this, _z)), _class_private_field_set(this, _J, f(_class_private_field_get(this, _J), e3(t3)))), _class_private_field_get(this, _J)) : t3;
}
function et1(t3) {
  const e3 = new Map(_class_private_field_get(this, _f1).map((t4) => [t4.options.queryHash, t4])), s3 = [];
  return t3.forEach((t4) => {
    const r3 = _class_private_field_get(this, _u2).defaultQueryOptions(t4), i3 = e3.get(r3.queryHash);
    i3 ? s3.push({ defaultedQueryOptions: r3, observer: i3 }) : s3.push({ defaultedQueryOptions: r3, observer: new B(_class_private_field_get(this, _u2), r3) });
  }), s3;
}
function tt1(t3, e3) {
  const s3 = _class_private_field_get(this, _f1).indexOf(t3);
  -1 !== s3 && (_class_private_field_set(this, _z, function(t4, e4, s4) {
    const r3 = t4.slice(0);
    return r3[e4] = s4, r3;
  }(_class_private_field_get(this, _z), s3, e3)), _class_private_method_get(this, _W1, W2).call(this));
}
function W2() {
  if (this.hasListeners()) {
    const t3 = _class_private_field_get(this, _J), e3 = _class_private_method_get(this, _rt, rt1).call(this, _class_private_field_get(this, _z), _class_private_field_get(this, _Z));
    t3 !== _class_private_method_get(this, _st, st1).call(this, e3, _class_private_field_get(this, _$)?.combine) && T.batch(() => {
      this.listeners.forEach((t4) => {
        t4(_class_private_field_get(this, _z));
      });
    });
  }
}
function at1() {
  const t3 = _class_private_field_get(this, _it)?.state ?? { context: void 0, data: void 0, error: null, failureCount: 0, failureReason: null, isPaused: false, status: "idle", variables: void 0, submittedAt: 0 };
  _class_private_field_set(this, _F1, { ...t3, isPending: "pending" === t3.status, isSuccess: "success" === t3.status, isError: "error" === t3.status, isIdle: "idle" === t3.status, mutate: this.mutate, reset: this.reset });
}
function W3(t3) {
  T.batch(() => {
    if (_class_private_field_get(this, _nt) && this.hasListeners()) {
      const e3 = _class_private_field_get(this, _F1).variables, s3 = _class_private_field_get(this, _F1).context;
      "success" === t3?.type ? (_class_private_field_get(this, _nt).onSuccess?.(t3.data, e3, s3), _class_private_field_get(this, _nt).onSettled?.(t3.data, null, e3, s3)) : "error" === t3?.type && (_class_private_field_get(this, _nt).onError?.(t3.error, e3, s3), _class_private_field_get(this, _nt).onSettled?.(void 0, t3.error, e3, s3));
    }
    this.listeners.forEach((t4) => {
      t4(_class_private_field_get(this, _F1));
    });
  });
}

// http-url:https://framerusercontent.com/modules/qNwuWLbXbcYKugmCfVBu/prh0moF8FWnc4xpyXN8Z/Use_cart.js
import { useEffect as useEffect3, useRef } from "react";

// http-url:https://framerusercontent.com/modules/OnWAqZZNYQ9JhDoMpqGD/ky0aqyH28XdVmVjx9fGI/Cart_local_storage.js
var CART_ID_KEY = "frameship_cart_id";
var getCartIdFromStorage = () => {
  try {
    return localStorage.getItem(CART_ID_KEY);
  } catch (error) {
    console.error("Error getting cart ID from localStorage:", error);
    return null;
  }
};
var saveCartIdToStorage = (cartId) => {
  try {
    localStorage.setItem(CART_ID_KEY, cartId);
  } catch (error) {
    console.error("Error saving cart ID to localStorage:", error);
  }
};

// http-url:https://framerusercontent.com/modules/NBp7ctFhtxfP8UPi4nze/fUaoM7XYyZTvyuzINICR/Market_store.js
init_Zustand();

// http-url:https://framerusercontent.com/modules/LC4yzgmOxZwXoP8NKAM5/kNhgpNsSAYdlHQ1fRhxQ/Market_local_storage.js
var MARKET_KEY = "frameship_selected_market";
var getMarketFromStorage = () => {
  try {
    const stored = localStorage.getItem(MARKET_KEY);
    if (!stored)
      return null;
    return JSON.parse(stored);
  } catch (error) {
    console.error("Error getting market from localStorage:", error);
    return null;
  }
};

// http-url:https://framerusercontent.com/modules/NBp7ctFhtxfP8UPi4nze/fUaoM7XYyZTvyuzINICR/Market_store.js
var useMarketStore = f2((set, get) => ({ selectedMarket: getMarketFromStorage(), defaultMarket: null, setMarket: (market) => {
  set({ selectedMarket: market });
  Promise.resolve().then(() => (init_Live_pricing_store(), Live_pricing_store_exports)).then(({ useLivePricingStore: useLivePricingStore2 }) => {
    const livePricingStore = useLivePricingStore2.getState();
    livePricingStore.fetchLivePricingData(market.countryCode);
  }).catch((error) => {
    console.error("[Market Store] Error importing live pricing store:", error);
  });
}, getMarket: () => {
  return get().selectedMarket || get().defaultMarket;
}, setDefaultMarket: (market) => {
  set({ defaultMarket: market });
  if (!get().selectedMarket) {
    set({ selectedMarket: market });
  }
}, clearMarket: () => {
  set({ selectedMarket: null });
} }));

// http-url:https://framerusercontent.com/modules/HRm4FfVJHrd62RjWhV4c/nUNvmMzj3jcUZauIAaHc/Cart_service.js
init_Shopify_client();
var SELLING_PLAN_ALLOCATION_FRAGMENT = `
              sellingPlanAllocation {
                sellingPlan {
                  id
                  name
                  options {
                    name
                    value
                  }
                }
                priceAdjustments {
                  price { amount currencyCode }
                  compareAtPrice { amount currencyCode }
                  perDeliveryPrice { amount currencyCode }
                }
              }
`;
var injectSellingPlanFragment = (query, includeSellingPlans) => {
  const fragment = includeSellingPlans ? SELLING_PLAN_ALLOCATION_FRAGMENT : "";
  return query.split("SELLING_PLAN_ALLOCATION_PLACEHOLDER").join(fragment);
};
var getShopifyCart = async (country, includeSellingPlans) => {
  const existingCartId = getCartIdFromStorage();
  const getCartQuery = `#graphql
          query getCart($cartId: ID!, $country: CountryCode)
          @inContext(country: $country) {
            cart(id: $cartId) {
              id
              createdAt
              updatedAt
              checkoutUrl
              lines(first: 100) {
                edges {
                  node {
                    id
                    quantity
                    merchandise {
                      ... on ProductVariant {
                        id
                        title
                        product {
                          id
                          title
                          handle
                        }
                        image {
                          url
                          altText
                        }
                        price {
                          amount
                          currencyCode
                        }
                      }
                    }
                    SELLING_PLAN_ALLOCATION_PLACEHOLDER
                  discountAllocations {
                    discountedAmount {
                      amount
                      currencyCode
                    }
                    discountApplication {
                      allocationMethod
                      targetSelection
                      targetType
                    }
                  }
                  }
                }
                pageInfo {
                  hasNextPage
                  hasPreviousPage
                }
              }
              cost {
                totalAmount {
                  amount
                  currencyCode
                }
                subtotalAmount {
                  amount
                  currencyCode
                }
                totalTaxAmount {
                  amount
                  currencyCode
                }
              }
              discountAllocations {
          discountedAmount {
            amount
            currencyCode
          }
          discountApplication {
            allocationMethod
            targetSelection
            targetType
          }
        }
        discountCodes {
                code
                applicable
              }
            }
          }
  `;
  const queryWithSellingPlans = injectSellingPlanFragment(getCartQuery, includeSellingPlans);
  const result = await shopifyClient({ query: queryWithSellingPlans, variables: { cartId: existingCartId, ...country && { country } } });
  return result;
};
var createShopifyCart = async (country, includeSellingPlans) => {
  const cartCreateQuery = `#graphql
  mutation cartCreate($country: CountryCode)
  @inContext(country: $country) {
    cartCreate {
      cart {
        id
        createdAt
        updatedAt
        checkoutUrl
        lines(first: 100) {
          edges {
            node {
              id
              quantity
              merchandise {
                ... on ProductVariant {
                  id
                  title
                  product {
                    id
                    title
                    handle
                  }
                  image {
                    url
                    altText
                  }
                  price {
                    amount
                    currencyCode
                  }
                }
              }
              SELLING_PLAN_ALLOCATION_PLACEHOLDER
            discountAllocations {
              discountedAmount {
                amount
                currencyCode
              }
              discountApplication {
                allocationMethod
                targetSelection
                targetType
              }
            }
            }
          }
          pageInfo {
            hasNextPage
            hasPreviousPage
          }
        }
        cost {
          totalAmount {
            amount
            currencyCode
          }
          subtotalAmount {
            amount
            currencyCode
          }
          totalTaxAmount {
            amount
            currencyCode
          }
        }
        discountAllocations {
          discountedAmount {
            amount
            currencyCode
          }
          discountApplication {
            allocationMethod
            targetSelection
            targetType
          }
        }
        discountCodes {
          code
          applicable
        }
      }
    }
  }
  `;
  const queryWithSellingPlans = injectSellingPlanFragment(cartCreateQuery, includeSellingPlans);
  const result = await shopifyClient({ query: queryWithSellingPlans, variables: { ...country && { country } } });
  if (result.data?.cartCreate?.cart?.id) {
    saveCartIdToStorage(result.data.cartCreate.cart.id);
  }
  return result;
};
var addToShopifyCart = async ({ cartId, variantId, quantity = 1, country, sellingPlanId, includeSellingPlans }) => {
  const addToCartMutation = `#graphql
  mutation cartLinesAdd($cartId: ID!, $lines: [CartLineInput!]!, $country: CountryCode)
  @inContext(country: $country) {
    cartLinesAdd(cartId: $cartId, lines: $lines) {
      cart {
        id
        createdAt
        updatedAt
        checkoutUrl
        lines(first: 100) {
          edges {
            node {
              id
              quantity
              merchandise {
                ... on ProductVariant {
                  id
                  title
                  product {
                    id
                    title
                    handle
                  }
                  image {
                    url
                    altText
                  }
                  price {
                    amount
                    currencyCode
                  }
                }
              }
              SELLING_PLAN_ALLOCATION_PLACEHOLDER
            discountAllocations {
              discountedAmount {
                amount
                currencyCode
              }
              discountApplication {
                allocationMethod
                targetSelection
                targetType
              }
            }
            }
          }
          pageInfo {
            hasNextPage
            hasPreviousPage
          }
        }
        cost {
          totalAmount {
            amount
            currencyCode
          }
          subtotalAmount {
            amount
            currencyCode
          }
          totalTaxAmount {
            amount
            currencyCode
          }
        }
        discountAllocations {
          discountedAmount {
            amount
            currencyCode
          }
          discountApplication {
            allocationMethod
            targetSelection
            targetType
          }
        }
        discountCodes {
          code
          applicable
        }
      }
    }
  }
  `;
  const mutationWithSellingPlans = injectSellingPlanFragment(addToCartMutation, includeSellingPlans);
  const lineInput = { merchandiseId: variantId, quantity };
  if (sellingPlanId) {
    lineInput.sellingPlanId = sellingPlanId;
  }
  const result = await shopifyClient({ query: mutationWithSellingPlans, variables: { cartId, lines: [lineInput], ...country && { country } } });
  return result;
};
var updateQuantityShopifyCart = async ({ cartId, lineId, quantity, country, includeSellingPlans }) => {
  const updateQuantityMutation = `#graphql
  mutation cartLinesUpdate($cartId: ID!, $lines: [CartLineUpdateInput!]!, $country: CountryCode)
  @inContext(country: $country) {
    cartLinesUpdate(cartId: $cartId, lines: $lines) {
      cart {
        id
        createdAt
        updatedAt
        checkoutUrl
        lines(first: 100) {
          edges {
            node {
              id
              quantity
              merchandise {
                ... on ProductVariant {
                  id
                  title
                  product {
                    id
                    title
                    handle
                  }
                  image {
                    url
                    altText
                  }
                  price {
                    amount
                    currencyCode
                  }
                }
              }
              SELLING_PLAN_ALLOCATION_PLACEHOLDER
            discountAllocations {
              discountedAmount {
                amount
                currencyCode
              }
              discountApplication {
                allocationMethod
                targetSelection
                targetType
              }
            }
            }
          }
          pageInfo {
            hasNextPage
            hasPreviousPage
          }
        }
        cost {
          totalAmount {
            amount
            currencyCode
          }
          subtotalAmount {
            amount
            currencyCode
          }
          totalTaxAmount {
            amount
            currencyCode
          }
        }
        discountAllocations {
          discountedAmount {
            amount
            currencyCode
          }
          discountApplication {
            allocationMethod
            targetSelection
            targetType
          }
        }
        discountCodes {
          code
          applicable
        }
      }
    }
  }
`;
  const mutationWithSellingPlans = injectSellingPlanFragment(updateQuantityMutation, includeSellingPlans);
  const result = await shopifyClient({ query: mutationWithSellingPlans, variables: { cartId, lines: [{ id: lineId, quantity }], ...country && { country } } });
  return result;
};
var removeLineShopifyCart = async ({ cartId, lineId, country, includeSellingPlans }) => {
  const removeLineMutation = `#graphql
  mutation cartLinesRemove($cartId: ID!, $lineIds: [ID!]!, $country: CountryCode)
  @inContext(country: $country) {
    cartLinesRemove(cartId: $cartId, lineIds: $lineIds) {
      cart {
        id
        createdAt
        updatedAt
        checkoutUrl
        lines(first: 100) {
          edges {
            node {
              id
              quantity
              merchandise {
                ... on ProductVariant {
                  id
                  title
                  product {
                    id
                    title
                    handle
                  }
                  price {
                    amount
                    currencyCode
                  }
                  image {
                    url
                    altText
                  }
                }
              }
              SELLING_PLAN_ALLOCATION_PLACEHOLDER
            discountAllocations {
              discountedAmount {
                amount
                currencyCode
              }
              discountApplication {
                allocationMethod
                targetSelection
                targetType
              }
            }
            }
          }
          pageInfo {
            hasNextPage
            hasPreviousPage
          }
        }
        cost {
          totalAmount {
            amount
            currencyCode
          }
          subtotalAmount {
            amount
            currencyCode
          }
          totalTaxAmount {
            amount
            currencyCode
          }
        }
        discountAllocations {
          discountedAmount {
            amount
            currencyCode
          }
          discountApplication {
            allocationMethod
            targetSelection
            targetType
          }
        }
        discountCodes {
          code
          applicable
        }
      }
    }
  }
`;
  const mutationWithSellingPlans = injectSellingPlanFragment(removeLineMutation, includeSellingPlans);
  const result = await shopifyClient({ query: mutationWithSellingPlans, variables: { cartId, lineIds: [lineId], ...country && { country } } });
  return result;
};
var updateDiscountCodesShopifyCart = async ({ cartId, discountCodes, country, includeSellingPlans }) => {
  const updateDiscountCodesMutation = `#graphql
  mutation cartDiscountCodesUpdate($cartId: ID!, $discountCodes: [String!], $country: CountryCode)
  @inContext(country: $country) {
    cartDiscountCodesUpdate(cartId: $cartId, discountCodes: $discountCodes) {
      cart {
        id
        createdAt
        updatedAt
        checkoutUrl
        lines(first: 100) {
          edges {
            node {
              id
              quantity
              merchandise {
                ... on ProductVariant {
                  id
                  title
                  product {
                    id
                    title
                    handle
                  }
                  image {
                    url
                    altText
                  }
                  price {
                    amount
                    currencyCode
                  }
                }
              }
              SELLING_PLAN_ALLOCATION_PLACEHOLDER
            discountAllocations {
              discountedAmount {
                amount
                currencyCode
              }
              discountApplication {
                allocationMethod
                targetSelection
                targetType
              }
            }
            }
          }
          pageInfo {
            hasNextPage
            hasPreviousPage
          }
        }
        cost {
          totalAmount {
            amount
            currencyCode
          }
          subtotalAmount {
            amount
            currencyCode
          }
          totalTaxAmount {
            amount
            currencyCode
          }
        }
        discountAllocations {
          discountedAmount {
            amount
            currencyCode
          }
          discountApplication {
            allocationMethod
            targetSelection
            targetType
          }
        }
        discountCodes {
          code
          applicable
        }
      }
      userErrors {
        field
        message
      }
    }
  }
`;
  const mutationWithSellingPlans = injectSellingPlanFragment(updateDiscountCodesMutation, includeSellingPlans);
  return shopifyClient({ query: mutationWithSellingPlans, variables: { cartId, discountCodes, ...country && { country } } });
};
var updateCartBuyerIdentity = async ({ cartId, countryCode, includeSellingPlans }) => {
  const updateBuyerIdentityMutation = `#graphql
  mutation cartBuyerIdentityUpdate($cartId: ID!, $buyerIdentity: CartBuyerIdentityInput!) {
    cartBuyerIdentityUpdate(cartId: $cartId, buyerIdentity: $buyerIdentity) {
      cart {
        id
        createdAt
        updatedAt
        checkoutUrl
        lines(first: 100) {
          edges {
            node {
              id
              quantity
              merchandise {
                ... on ProductVariant {
                  id
                  title
                  product {
                    id
                    title
                    handle
                  }
                  image {
                    url
                    altText
                  }
                  price {
                    amount
                    currencyCode
                  }
                }
              }
              SELLING_PLAN_ALLOCATION_PLACEHOLDER
            discountAllocations {
              discountedAmount {
                amount
                currencyCode
              }
              discountApplication {
                allocationMethod
                targetSelection
                targetType
              }
            }
            }
          }
          pageInfo {
            hasNextPage
            hasPreviousPage
          }
        }
        cost {
          totalAmount {
            amount
            currencyCode
          }
          subtotalAmount {
            amount
            currencyCode
          }
          totalTaxAmount {
            amount
            currencyCode
          }
        }
        discountAllocations {
          discountedAmount {
            amount
            currencyCode
          }
          discountApplication {
            allocationMethod
            targetSelection
            targetType
          }
        }
        discountCodes {
          code
          applicable
        }
      }
    }
  }
  `;
  const mutationWithSellingPlans = injectSellingPlanFragment(updateBuyerIdentityMutation, includeSellingPlans);
  const result = await shopifyClient({ query: mutationWithSellingPlans, variables: { cartId, buyerIdentity: { countryCode } } });
  return result;
};

// http-url:https://framerusercontent.com/modules/qNwuWLbXbcYKugmCfVBu/prh0moF8FWnc4xpyXN8Z/Use_cart.js
init_Framer_utils();
init_Get_shopify_config();
var lastDesiredQuantityByLine = /* @__PURE__ */ new Map();
var pendingRemovals = /* @__PURE__ */ new Set();
var pendingAdds = /* @__PURE__ */ new Map();
var addCounter = 0;
var useCreateCart = () => {
  const isOnFramerCanvas = isOnFramerCanvasFn();
  const { getMarket } = useMarketStore();
  const currentMarket = getMarket();
  const country = currentMarket?.countryCode;
  const includeSellingPlans = getIncludeSellingPlansFlag();
  const { data, isLoading, error } = ft({ queryKey: ["cart", country], queryFn: async () => {
    if (isOnFramerCanvas) {
      return { data: null };
    }
    const existingCartId = getCartIdFromStorage();
    if (existingCartId) {
      const result = await getShopifyCart(country, includeSellingPlans);
      if (result.data?.cart === null) {
        const createResult = await createShopifyCart(country, includeSellingPlans);
        return createResult;
      }
      return result;
    } else {
      const result = await createShopifyCart(country, includeSellingPlans);
      if (!result.data?.cartCreate?.cart?.id) {
        console.error("[useCreateCart] Failed to create cart. Response:", result);
      }
      return result;
    }
  }, enabled: !isOnFramerCanvas, staleTime: 5 * 60 * 1e3 });
  if (isOnFramerCanvas) {
    return { data: null, isLoading: false, error: null };
  }
  return { data, isLoading, error };
};
var useAddToCart = () => {
  const queryClient = tt();
  const { getMarket } = useMarketStore();
  const currentMarket = getMarket();
  const country = currentMarket?.countryCode;
  const includeSellingPlans = getIncludeSellingPlansFlag();
  const mutation = yt({ mutationFn: async ({ cartId, variantId, quantity = 1, sellingPlanId }) => {
    return addToShopifyCart({ cartId, variantId, quantity, country, sellingPlanId, includeSellingPlans });
  }, onMutate: async ({ variantId, quantity = 1, sellingPlanId, variantData }) => {
    const cartQueryKey = ["cart", country];
    const counter = ++addCounter;
    const addKey = `${variantId}-${sellingPlanId || "none"}`;
    pendingAdds.set(addKey, { counter, variantId, quantity, sellingPlanId });
    await queryClient.cancelQueries({ queryKey: cartQueryKey });
    const previousCart = queryClient.getQueryData(cartQueryKey);
    const cart = getCartFromResponse(previousCart);
    if (!cart || !variantData)
      return { previousCart, addKey, counter };
    const existingLine = findExistingLine(cart, variantId, sellingPlanId);
    let updatedCart;
    if (existingLine) {
      const updatedLines = cart.lines.edges.map((edge) => {
        if (edge.node.id !== existingLine.id)
          return edge;
        return { ...edge, node: { ...edge.node, quantity: edge.node.quantity + quantity } };
      });
      updatedCart = recalculateCartTotals({ ...cart, lines: { ...cart.lines, edges: updatedLines } });
    } else {
      const tempId = `temp-${variantId}-${counter}`;
      const newLine = { id: tempId, quantity, merchandise: { id: variantId, title: variantData.title, product: { id: variantData.productId, title: variantData.productTitle, handle: variantData.productHandle }, image: variantData.image, price: variantData.price }, discountAllocations: [] };
      const updatedLines = [{ node: newLine }, ...cart.lines.edges];
      updatedCart = recalculateCartTotals({ ...cart, lines: { ...cart.lines, edges: updatedLines } });
    }
    queryClient.setQueryData(cartQueryKey, (old) => old ? updateCartInResponse(old, updatedCart) : old);
    return { previousCart, addKey, counter };
  }, onError: (_err, _variables, context) => {
    if (!context)
      return;
    const { previousCart, addKey, counter } = context;
    const pending = pendingAdds.get(addKey);
    if (pending && pending.counter !== counter)
      return;
    if (previousCart) {
      const cartQueryKey = ["cart", country];
      queryClient.setQueryData(cartQueryKey, previousCart);
    }
  }, onSettled: (_data, _error, _variables, context) => {
    if (!context)
      return;
    const { addKey, counter } = context;
    const pending = pendingAdds.get(addKey);
    if (pending && pending.counter !== counter)
      return;
    pendingAdds.delete(addKey);
    const cartQueryKey = ["cart", country];
    queryClient.invalidateQueries({ queryKey: cartQueryKey });
  } });
  return { addToCart: mutation.mutate, addToCartAsync: mutation.mutateAsync, isAdding: mutation.isPending, error: mutation.error };
};
var useCartMutations = () => {
  const queryClient = tt();
  const { getMarket } = useMarketStore();
  const currentMarket = getMarket();
  const country = currentMarket?.countryCode;
  const includeSellingPlans = getIncludeSellingPlansFlag();
  const updateQuantity = yt({ mutationFn: async ({ cartId, lineId, quantity }) => {
    return updateQuantityShopifyCart({ cartId, lineId, quantity, country, includeSellingPlans });
  }, onMutate: async ({ lineId, quantity }) => {
    lastDesiredQuantityByLine.set(lineId, quantity);
    const cartQueryKey = ["cart", country];
    await queryClient.cancelQueries({ queryKey: cartQueryKey });
    const previousCart = queryClient.getQueryData(cartQueryKey);
    const cart = getCartFromResponse(previousCart);
    if (!cart)
      return { previousCart };
    const updatedLines = cart.lines.edges.map((edge) => {
      if (edge.node.id !== lineId)
        return edge;
      return { ...edge, node: { ...edge.node, quantity } };
    });
    const updatedCart = recalculateCartTotals({ ...cart, lines: { ...cart.lines, edges: updatedLines } });
    queryClient.setQueryData(cartQueryKey, (old) => old ? updateCartInResponse(old, updatedCart) : old);
    return { previousCart };
  }, onError: (_err, variables, context) => {
    const latest = lastDesiredQuantityByLine.get(variables.lineId);
    if (latest !== variables.quantity)
      return;
    if (!context)
      return;
    const { previousCart } = context;
    if (previousCart) {
      const cartQueryKey = ["cart", country];
      queryClient.setQueryData(cartQueryKey, previousCart);
    }
  }, onSettled: (_data, _error, variables) => {
    const latest = lastDesiredQuantityByLine.get(variables.lineId);
    if (latest !== variables.quantity)
      return;
    lastDesiredQuantityByLine.delete(variables.lineId);
    const cartQueryKey = ["cart", country];
    queryClient.invalidateQueries({ queryKey: cartQueryKey });
  } });
  const removeLine = yt({ mutationFn: async ({ cartId, lineId }) => {
    return await removeLineShopifyCart({ cartId, lineId, country, includeSellingPlans });
  }, onMutate: async ({ lineId }) => {
    pendingRemovals.add(lineId);
    const cartQueryKey = ["cart", country];
    await queryClient.cancelQueries({ queryKey: cartQueryKey });
    const previousCart = queryClient.getQueryData(cartQueryKey);
    const cart = getCartFromResponse(previousCart);
    if (!cart)
      return { previousCart };
    const updatedLines = cart.lines.edges.filter((edge) => edge.node.id !== lineId);
    const updatedCart = recalculateCartTotals({ ...cart, lines: { ...cart.lines, edges: updatedLines } });
    queryClient.setQueryData(cartQueryKey, (old) => old ? updateCartInResponse(old, updatedCart) : old);
    return { previousCart };
  }, onError: (_err, variables, context) => {
    if (!pendingRemovals.has(variables.lineId))
      return;
    if (!context)
      return;
    const { previousCart } = context;
    if (previousCart) {
      const cartQueryKey = ["cart", country];
      queryClient.setQueryData(cartQueryKey, previousCart);
    }
  }, onSuccess: (_data, variables) => {
    pendingRemovals.delete(variables.lineId);
  } });
  const updateDiscountCodes = yt({ mutationFn: async ({ cartId, discountCodes }) => {
    return updateDiscountCodesShopifyCart({ cartId, discountCodes, country, includeSellingPlans });
  }, onSuccess: (response) => {
    const updatedCart = response.data?.cartDiscountCodesUpdate?.cart;
    if (!updatedCart)
      return;
    const cartQueryKey = ["cart", country];
    queryClient.setQueryData(cartQueryKey, (old) => old ? updateCartInResponse(old, updatedCart) : { data: { cart: updatedCart }, errors: response.errors ?? [] });
  }, onSettled: () => {
    const cartQueryKey = ["cart", country];
    queryClient.invalidateQueries({ queryKey: cartQueryKey });
  } });
  return { updateQuantity: { mutate: updateQuantity.mutate, mutateAsync: updateQuantity.mutateAsync, isPending: updateQuantity.isPending, error: updateQuantity.error }, removeLine: { mutate: removeLine.mutate, mutateAsync: removeLine.mutateAsync, isPending: removeLine.isPending, error: removeLine.error }, discountCodes: { mutate: updateDiscountCodes.mutate, mutateAsync: updateDiscountCodes.mutateAsync, isPending: updateDiscountCodes.isPending, error: updateDiscountCodes.error } };
};
var useCart = () => {
  const queryClient = tt();
  const { getMarket } = useMarketStore();
  const currentMarket = getMarket();
  const previousMarketRef = useRef();
  const isOnFramerCanvas = isOnFramerCanvasFn();
  const { data: cartData, isLoading: isCreatingCart, error: cartError } = useCreateCart();
  const cart = cartData?.data?.cart || cartData?.data?.cartCreate?.cart || null;
  const cartId = cart?.id || getCartIdFromStorage();
  const { addToCart: addToCartMutate, addToCartAsync: addToCartAsyncFn, isAdding, error: addError } = useAddToCart();
  const { updateQuantity, removeLine, discountCodes: discountCodesMutation } = useCartMutations();
  const includeSellingPlans = getIncludeSellingPlansFlag();
  const applyDiscountCode = async (code) => {
    if (!cartId) {
      return { ok: false, errorMessage: "Cart ID not available. Please wait for cart to initialize." };
    }
    const normalizedCode = normalizeDiscountCode(code);
    if (!normalizedCode) {
      return { ok: false, errorMessage: "Discount code cannot be empty." };
    }
    const applicableCodes = getApplicableDiscountCodes(cart);
    const discountCodes = toUniqueValues([...applicableCodes, normalizedCode]);
    try {
      const response = await discountCodesMutation.mutateAsync({ cartId, discountCodes });
      const errorMessage = getDiscountMutationErrorMessage(response);
      if (errorMessage) {
        return { ok: false, errorMessage };
      }
      const responseDiscountCodes = response.data?.cartDiscountCodesUpdate?.cart?.discountCodes || [];
      const newCodeEntry = responseDiscountCodes.find((dc) => dc.code.toUpperCase() === normalizedCode.toUpperCase());
      if (newCodeEntry && !newCodeEntry.applicable) {
        return { ok: false, errorMessage: `Discount code ${normalizedCode} is not applicable.` };
      }
      return { ok: true };
    } catch (error) {
      return { ok: false, errorMessage: error instanceof Error ? error.message : "Failed to apply discount code." };
    }
  };
  const removeDiscountCode = async (code) => {
    if (!cartId) {
      return { ok: false, errorMessage: "Cart ID not available. Please wait for cart to initialize." };
    }
    const normalizedCode = normalizeDiscountCode(code);
    if (!normalizedCode) {
      return { ok: false, errorMessage: "Discount code cannot be empty." };
    }
    const applicableCodes = getApplicableDiscountCodes(cart);
    if (!applicableCodes.includes(normalizedCode)) {
      return { ok: true };
    }
    const discountCodes = applicableCodes.filter((existingCode) => existingCode !== normalizedCode);
    try {
      const response = await discountCodesMutation.mutateAsync({ cartId, discountCodes });
      const errorMessage = getDiscountMutationErrorMessage(response);
      if (errorMessage) {
        return { ok: false, errorMessage };
      }
      return { ok: true };
    } catch (error) {
      return { ok: false, errorMessage: error instanceof Error ? error.message : "Failed to remove discount code." };
    }
  };
  useEffect3(() => {
    if (isOnFramerCanvas)
      return;
    const updateCartMarket = async () => {
      const currentCountry = currentMarket?.countryCode;
      const previousCountry = previousMarketRef.current;
      if (previousCountry && currentCountry && previousCountry !== currentCountry && cartId) {
        try {
          await updateCartBuyerIdentity({ cartId, countryCode: currentCountry, includeSellingPlans });
          const cartQueryKey = ["cart", currentCountry];
          queryClient.invalidateQueries({ queryKey: cartQueryKey });
        } catch (error) {
          console.error("[Cart] Failed to update cart market:", error);
        }
      }
      previousMarketRef.current = currentCountry;
    };
    updateCartMarket();
  }, [currentMarket?.countryCode, cartId, queryClient, isOnFramerCanvas, includeSellingPlans]);
  if (isOnFramerCanvas) {
    return { cart: null, cartId: void 0, isLoading: false, isAdding: false, isUpdatingDiscountCodes: false, error: null, addToCart: () => {
    }, addToCartAsync: () => Promise.reject(new Error("Cart not available on Framer canvas")), updateQuantity: () => {
    }, removeLine: () => {
    }, applyDiscountCode: () => Promise.resolve({ ok: false, errorMessage: "Cart not available on Framer canvas." }), removeDiscountCode: () => Promise.resolve({ ok: false, errorMessage: "Cart not available on Framer canvas." }) };
  }
  if (!isOnFramerCanvas) {
    if (!cartId && !isCreatingCart && cartError) {
      console.error("[useCart] Cart initialization failed:", cartError, "Response data:", cartData);
    } else if (!cartId && !isCreatingCart && !cartError) {
      console.warn("[useCart] Cart ID is missing and loading finished, but no error. Response:", cartData);
    }
  }
  return { cart, cartId, isLoading: isCreatingCart, isAdding, isUpdatingDiscountCodes: discountCodesMutation.isPending, error: cartError || addError, addToCart: (variantId, quantity = 1, sellingPlanId, variantData) => {
    if (!cartId) {
      console.warn("[useCart] Cannot add to cart: cartId is not available.", "isLoading:", isCreatingCart, "error:", cartError);
      return;
    }
    addToCartMutate({ cartId, variantId, quantity, sellingPlanId, variantData });
  }, addToCartAsync: (variantId, quantity = 1, sellingPlanId, variantData) => {
    if (!cartId) {
      console.warn("[useCart] Cannot add to cart async: cartId is not available.", "isLoading:", isCreatingCart, "error:", cartError);
      return Promise.reject(new Error("Cart ID not available. Please wait for cart to initialize."));
    }
    return addToCartAsyncFn({ cartId, variantId, quantity, sellingPlanId, variantData });
  }, updateQuantity: (lineId, quantity) => {
    if (!cartId) {
      console.warn("[useCart] Cannot update quantity: cartId is not available.");
      return;
    }
    updateQuantity.mutate({ cartId, lineId, quantity });
  }, removeLine: (lineId) => {
    if (!cartId) {
      console.warn("[useCart] Cannot remove line: cartId is not available.");
      return;
    }
    removeLine.mutate({ cartId, lineId });
  }, applyDiscountCode, removeDiscountCode };
};
var getCartFromResponse = (response) => {
  if (!response?.data)
    return null;
  return response.data.cart || response.data.cartCreate?.cart || response.data.cartLinesAdd?.cart || response.data.cartLinesUpdate?.cart || response.data.cartLinesRemove?.cart || response.data.cartDiscountCodesUpdate?.cart || null;
};
var updateCartInResponse = (response, updatedCart) => {
  if (!response.data)
    return response;
  if (response.data.cart) {
    return { ...response, data: { ...response.data, cart: updatedCart } };
  }
  if (response.data.cartCreate?.cart) {
    return { ...response, data: { ...response.data, cartCreate: { cart: updatedCart } } };
  }
  if (response.data.cartLinesAdd?.cart) {
    return { ...response, data: { ...response.data, cartLinesAdd: { cart: updatedCart } } };
  }
  if (response.data.cartLinesUpdate?.cart) {
    return { ...response, data: { ...response.data, cartLinesUpdate: { cart: updatedCart } } };
  }
  if (response.data.cartLinesRemove?.cart) {
    return { ...response, data: { ...response.data, cartLinesRemove: { cart: updatedCart } } };
  }
  if (response.data.cartDiscountCodesUpdate?.cart) {
    return { ...response, data: { ...response.data, cartDiscountCodesUpdate: { ...response.data.cartDiscountCodesUpdate, cart: updatedCart } } };
  }
  return response;
};
var normalizeDiscountCode = (code) => code.trim().toUpperCase();
var getApplicableDiscountCodes = (cart) => {
  if (!cart?.discountCodes)
    return [];
  return cart.discountCodes.filter((discountCode) => discountCode.applicable).map((discountCode) => normalizeDiscountCode(discountCode.code)).filter((discountCode) => discountCode.length > 0);
};
var toUniqueValues = (values) => {
  return Array.from(new Set(values));
};
var getDiscountMutationErrorMessage = (response) => {
  return response.data?.cartDiscountCodesUpdate?.userErrors?.[0]?.message || response.errors?.[0]?.message;
};
var findExistingLine = (cart, variantId, sellingPlanId) => {
  if (!cart)
    return void 0;
  return cart.lines.edges.find((edge) => {
    const matchesVariant = edge.node.merchandise.id === variantId;
    const lineSellingPlanId = edge.node.sellingPlanAllocation?.sellingPlan?.id;
    const matchesSellingPlan = sellingPlanId ? lineSellingPlanId === sellingPlanId : !lineSellingPlanId;
    return matchesVariant && matchesSellingPlan;
  })?.node;
};
var recalculateCartTotals = (cart) => {
  const subtotal = cart.lines.edges.reduce((acc, edge) => {
    const unit = parseFloat(edge.node.merchandise.price.amount || "0");
    return acc + unit * edge.node.quantity;
  }, 0);
  const currencyCode = cart.cost.subtotalAmount.currencyCode || cart.lines.edges[0]?.node.merchandise.price.currencyCode || "USD";
  return { ...cart, cost: { ...cart.cost, subtotalAmount: { amount: subtotal.toFixed(2), currencyCode }, totalAmount: { amount: subtotal.toFixed(2), currencyCode } } };
};

// http-url:https://framerusercontent.com/modules/hfxq8MeR8YqgxUjDt3zM/SevNFArcD3y2JLRMZBW2/Tanstack_query_client.js
var globalQueryClient = null;
var getQueryClient = () => {
  if (!globalQueryClient) {
    globalQueryClient = new G({ defaultOptions: { queries: { staleTime: 5 * 60 * 1e3, gcTime: 10 * 60 * 1e3 } } });
  }
  return globalQueryClient;
};

// http-url:https://framerusercontent.com/modules/KJJ6ZKAId8MUIKKnSUTh/g84IhFGoEFDQ4599kMcG/Cart_info_label.js
init_Framer_utils();

// http-url:https://framerusercontent.com/modules/Nrs4jz2AAEOfEZRQEQij/7Ao2SBt1Ssf683HHXgzl/Shared_styles.js
var SHARED_COLORS = { background: "#F3F3F3", backgroundHover: "#E6E6E6", backgroundMuted: "#D9D9D9", foreground: "#111111", foregroundHover: "#2A2A2A", foregroundMuted: "#757575", primary: "#40D41A" };
var SHARED_STYLES = { borderRadius: "10px", buttonPadding: "8px 16px 8px 16px" };

// http-url:https://framerusercontent.com/modules/mHaK3bedwyJwyNxfaowX/hWKLWGrPdtcuWvTxZqnK/Shared_currency_props.js
import { ControlType } from "./_framer-runtime.js";

// http-url:https://framerusercontent.com/modules/gNrx5shePoNxbUKTvliC/HLQJlFFZMsPSLpGIiDtr/Currency_symbols.js
var CURRENCY_SYMBOLS = { AED: "\u062F.\u0625", AFN: "\u060B", ALL: "L", AMD: "\u058F", ANG: "\u0192", AOA: "Kz", ARS: "$", AUD: "$", AWG: "\u0192", AZN: "\u20BC", BAM: "KM", BBD: "$", BDT: "\u09F3", BGN: "\u043B\u0432", BHD: ".\u062F.\u0628", BIF: "FBu", BMD: "$", BND: "$", BOB: "$b", BOV: "BOV", BRL: "R$", BSD: "$", BTC: "\u20BF", BTN: "Nu.", BWP: "P", BYN: "Br", BYR: "Br", BZD: "BZ$", CAD: "$", CDF: "FC", CHE: "CHE", CHF: "CHF", CHW: "CHW", CLF: "CLF", CLP: "$", CNH: "\xA5", CNY: "\xA5", COP: "$", COU: "COU", CRC: "\u20A1", CUC: "$", CUP: "\u20B1", CVE: "$", CZK: "K\u010D", DJF: "Fdj", DKK: "kr", DOP: "RD$", DZD: "\u062F\u062C", EEK: "kr", EGP: "\xA3", ERN: "Nfk", ETB: "Br", ETH: "\u039E", EUR: "\u20AC", FJD: "$", FKP: "\xA3", GBP: "\xA3", GEL: "\u20BE", GGP: "\xA3", GHC: "\u20B5", GHS: "GH\u20B5", GIP: "\xA3", GMD: "D", GNF: "FG", GTQ: "Q", GYD: "$", HKD: "$", HNL: "L", HRK: "kn", HTG: "G", HUF: "Ft", IDR: "Rp", ILS: "\u20AA", IMP: "\xA3", INR: "\u20B9", IQD: "\u0639.\u062F", IRR: "\uFDFC", ISK: "kr", JEP: "\xA3", JMD: "J$", JOD: "JD", JPY: "\xA5", KES: "KSh", KGS: "\u043B\u0432", KHR: "\u17DB", KMF: "CF", KPW: "\u20A9", KRW: "\u20A9", KWD: "KD", KYD: "$", KZT: "\u20B8", LAK: "\u20AD", LBP: "\xA3", LKR: "\u20A8", LRD: "$", LSL: "M", LTC: "\u0141", LTL: "Lt", LVL: "Ls", LYD: "LD", MAD: "MAD", MDL: "lei", MGA: "Ar", MKD: "\u0434\u0435\u043D", MMK: "K", MNT: "\u20AE", MOP: "MOP$", MRO: "UM", MRU: "UM", MUR: "\u20A8", MVR: "Rf", MWK: "MK", MXN: "$", MXV: "MXV", MYR: "RM", MZN: "MT", NAD: "$", NGN: "\u20A6", NIO: "C$", NOK: "kr", NPR: "\u20A8", NZD: "$", OMR: "\uFDFC", PAB: "B/.", PEN: "S/.", PGK: "K", PHP: "\u20B1", PKR: "\u20A8", PLN: "z\u0142", PYG: "Gs", QAR: "\uFDFC", RMB: "\uFFE5", RON: "lei", RSD: "\u0414\u0438\u043D.", RUB: "\u20BD", RWF: "R\u20A3", SAR: "\uFDFC", SBD: "$", SCR: "\u20A8", SDG: "\u062C.\u0633.", SEK: "kr", SGD: "S$", SHP: "\xA3", SLL: "Le", SOS: "S", SRD: "$", SSP: "\xA3", STD: "Db", STN: "Db", SVC: "$", SYP: "\xA3", SZL: "E", THB: "\u0E3F", TJS: "SM", TMT: "T", TND: "\u062F.\u062A", TOP: "T$", TRL: "\u20A4", TRY: "\u20BA", TTD: "TT$", TVD: "$", TWD: "NT$", TZS: "TSh", UAH: "\u20B4", UGX: "USh", USD: "$", UYI: "UYI", UYU: "$U", UYW: "UYW", UZS: "\u043B\u0432", VEF: "Bs", VES: "Bs.S", VND: "\u20AB", VUV: "VT", WST: "WS$", XAF: "FCFA", XBT: "\u0243", XCD: "$", XOF: "CFA", XPF: "\u20A3", XSU: "Sucre", XUA: "XUA", YER: "\uFDFC", ZAR: "R", ZMW: "ZK", ZWD: "Z$", ZWL: "$" };

// http-url:https://framerusercontent.com/modules/mHaK3bedwyJwyNxfaowX/hWKLWGrPdtcuWvTxZqnK/Shared_currency_props.js
function formatCurrency({ amount, currencyCode, options }) {
  amount = amount || 0;
  const showDecimals = options.decimals == "auto" ? amount % 1 !== 0 : options.decimals == "always";
  const decimals = showDecimals ? 2 : 0;
  let formattedAmount = "";
  if (options.formatted && typeof Intl !== "undefined") {
    const locale = options.locale || (typeof __dai_navigator !== "undefined" ? __dai_navigator.language : "en-us");
    const formatter = new Intl.NumberFormat(locale, { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
    formattedAmount = formatter.format(amount);
  } else {
    formattedAmount = amount.toFixed(decimals);
  }
  if (!currencyCode || currencyCode === "XXX") {
    return formattedAmount;
  }
  const symbol = CURRENCY_SYMBOLS[currencyCode];
  if (options.style === "code") {
    return options.location === "before" ? `${currencyCode} ${formattedAmount}` : `${formattedAmount} ${currencyCode}`;
  } else {
    return options.location === "before" ? `${symbol}${formattedAmount}` : `${formattedAmount}${symbol}`;
  }
}
var CurrencyFormatControls = { currencyFormat: { type: ControlType.Object, title: "Format", controls: { style: { type: ControlType.Enum, defaultValue: "symbol", options: ["symbol", "code"], optionTitles: ["Symbol ($)", "Code (USD)"], displaySegmentedControl: true, segmentedControlDirection: "vertical" }, location: { type: ControlType.Enum, defaultValue: "before", options: ["before", "after"], optionTitles: ["Before", "After"], displaySegmentedControl: true }, decimals: { type: ControlType.Enum, defaultValue: "auto", options: ["auto", "always", "never"], optionTitles: ["Auto", "Show (10.00)", "Hide (10)"], displaySegmentedControl: true, segmentedControlDirection: "vertical" }, formatted: { type: ControlType.Boolean, defaultValue: true }, locale: { type: ControlType.String, defaultValue: "", placeholder: `Auto (${typeof __dai_navigator !== "undefined" ? __dai_navigator.language : ""})`, description: "Formatting examples:\n*1,000* | *1.000* | *1 000*", hidden: (props) => !props.formatted } }, hidden: (props) => props.type !== "subtotal" } };

// http-url:https://framerusercontent.com/modules/N0h2Mv73o8xtz2My1yiB/RR9fj2DVzBXn0Wwu7ijL/Loading_skeleton.js
import { jsx as _jsx, Fragment as _Fragment } from "react/jsx-runtime";
import { withCSS } from "./_framer-runtime.js";
var pulseKeyframes = `
  @keyframes pulse {
    0%, 100% {
      opacity: 1;
    }
    50% {
      opacity: 0.5;
    }
  }
`;
function LoadingSkeletonWithoutCss({ style }) {
  return /* @__PURE__ */ _jsx(_Fragment, { children: /* @__PURE__ */ _jsx("div", { style: { width: "100%", height: "16px", backgroundColor: SHARED_COLORS.backgroundMuted, borderRadius: "10px", animation: "pulse 1.5s ease-in-out infinite", ...style } }) });
}
var LoadingSkeleton = withCSS(LoadingSkeletonWithoutCss, [pulseKeyframes], "");
var Loading_skeleton_default = LoadingSkeleton;

// http-url:https://framerusercontent.com/modules/cmJdj1YCmFSsS6n95OKk/9t9XeEHurZ6w5fbXeCsJ/Shared_tag_props.js
import { jsx as _jsx2 } from "react/jsx-runtime";
import { ControlType as ControlType2 } from "./_framer-runtime.js";
function renderWithTag(tag, content, style) {
  const finalStyle = { ...style, margin: 0, padding: 0, whiteSpace: "nowrap" };
  switch (tag) {
    case "p":
      return /* @__PURE__ */ _jsx2("p", { style: finalStyle, children: content });
    case "span":
      return /* @__PURE__ */ _jsx2("span", { style: finalStyle, children: content });
    case "h1":
      return /* @__PURE__ */ _jsx2("h1", { style: finalStyle, children: content });
    case "h2":
      return /* @__PURE__ */ _jsx2("h2", { style: finalStyle, children: content });
    case "h3":
      return /* @__PURE__ */ _jsx2("h3", { style: finalStyle, children: content });
    case "h4":
      return /* @__PURE__ */ _jsx2("h4", { style: finalStyle, children: content });
    case "h5":
      return /* @__PURE__ */ _jsx2("h5", { style: finalStyle, children: content });
    case "h6":
      return /* @__PURE__ */ _jsx2("h6", { style: finalStyle, children: content });
  }
}
var TagPropertyControls = { tag: { type: ControlType2.Enum, options: ["p", "span", "h1", "h2", "h3", "h4", "h5", "h6"], defaultValue: "p" } };

// http-url:https://framerusercontent.com/modules/KJJ6ZKAId8MUIKKnSUTh/g84IhFGoEFDQ4599kMcG/Cart_info_label.js
init_Framer_utils();

// http-url:https://framerusercontent.com/modules/G9UZNzEc4NZQrMJzPvWx/zpYQI5Hzt8wx5QiaCjMr/Shared_props.js
import { ControlType as ControlType3 } from "./_framer-runtime.js";
var SUPPORT_CONTROL = { needHelp: { type: ControlType3.Object, title: "Need help?", buttonTitle: "Get Support", icon: "interaction", controls: { info: { type: ControlType3.Enum, defaultValue: "info", options: ["info"], optionTitles: ["Support \u{1F6DF}"], displaySegmentedControl: true, title: "Get Support", description: "We're here to help! The best place to get support is to visit our documentation to find your answers. We're also available on live chat.\n\n[Visit Frameship docs](https://insertframe.io/docs/frameship)" } } } };

// http-url:https://framerusercontent.com/modules/TxqscBcbPXl18geyBROf/S7yZKjtqtHfQ0qiR18ts/Shared_loading_skeleton_props.js
import { ControlType as ControlType4 } from "./_framer-runtime.js";
var LoadingSkeletonPropertyControls = { loaderStyle: { type: ControlType4.Object, title: "\u{1F3A8} Loader Style", buttonTitle: "Show, Size, Color", controls: { showLoader: { type: ControlType4.Boolean, title: "Visible", defaultValue: true }, backgroundColor: { type: ControlType4.Color, title: "Background", defaultValue: SHARED_COLORS.backgroundMuted, hidden: (props) => !props.showLoader }, width: { type: ControlType4.Number, title: "Width", defaultValue: 16, min: 1, step: 1, unit: "px", hidden: (props) => !props.showLoader }, height: { type: ControlType4.Number, title: "Height", defaultValue: 16, min: 1, step: 1, unit: "px", hidden: (props) => !props.showLoader }, previewLoader: { type: ControlType4.Boolean, title: "Preview", defaultValue: false, hidden: (props) => !props.showLoader, description: "Preview the loader on the Framer canvas." } }, description: "Pulsing-frame animation displayed while the component loads data from Shopify, usually for a split second on first page load." } };

// http-url:https://framerusercontent.com/modules/KJJ6ZKAId8MUIKKnSUTh/g84IhFGoEFDQ4599kMcG/Cart_info_label.js
function CartInfoLabel(props) {
  const queryClient = getQueryClient();
  return /* @__PURE__ */ _jsx3(et, { client: queryClient, children: /* @__PURE__ */ _jsx3(CartInfoLabelInner, { ...props }) });
}
function CartInfoLabelInner(props) {
  const { cart, isLoading, error } = useCart();
  const { getMarket } = useMarketStore();
  const currentMarket = getMarket();
  const isOnFramerCanvas = isOnFramerCanvasFn();
  const isInFramerPreview = useIsInFramerPreview();
  const isInPreviewMode = isOnFramerCanvas || isInFramerPreview;
  const style = { ...props.font, color: props.color };
  if (isLoading && props.loaderStyle.showLoader || isOnFramerCanvas && props.loaderStyle.previewLoader) {
    return /* @__PURE__ */ _jsx3(Loading_skeleton_default, { style: { width: props.loaderStyle.width, height: props.loaderStyle.height, backgroundColor: props.loaderStyle.backgroundColor } });
  }
  if (error) {
    return null;
  }
  if (!cart) {
    if (!isInPreviewMode || props.whenZero === "hide") {
      return null;
    }
    if (props.type === "itemCount") {
      return renderWithTag(props.tag, "0", style);
    }
    const currencyCode = currentMarket?.currencyCode || "USD";
    return renderWithTag(props.tag, formatCurrency({ amount: 0, currencyCode, options: props.currencyFormat }), style);
  }
  const cartItems = cart.lines?.edges || [];
  const totalItems = cartItems.reduce((total, { node: item }) => total + item.quantity, 0);
  const itemCountValue = isInPreviewMode ? 0 : totalItems;
  let displayValue = "0";
  let zeroComparableValue = 0;
  if (props.type === "itemCount") {
    displayValue = itemCountValue.toString();
    zeroComparableValue = itemCountValue;
  } else {
    const moneyValue = getMoneyValueByType(props.type, cart);
    const displayedMoneyValue = isInPreviewMode ? 0 : moneyValue;
    zeroComparableValue = displayedMoneyValue;
    displayValue = formatCurrency({ amount: displayedMoneyValue, currencyCode: getCurrencyCodeForMoneyType(props.type, cart), options: props.currencyFormat });
  }
  if (props.whenZero === "hide" && Math.abs(zeroComparableValue) < ZERO_EPSILON) {
    return null;
  }
  return renderWithTag(props.tag, displayValue, style);
}
var ZERO_EPSILON = 1e-6;
function toSafeNumber(value) {
  const numericValue = Number(value);
  return Number.isFinite(numericValue) ? numericValue : 0;
}
function getMoneyValueByType(type, cart) {
  switch (type) {
    case "subtotal":
      return toSafeNumber(cart.cost?.subtotalAmount?.amount);
    case "total":
      return toSafeNumber(cart.cost?.totalAmount?.amount);
  }
}
function getCurrencyCodeForMoneyType(type, cart) {
  if (type === "subtotal") {
    return cart.cost?.subtotalAmount?.currencyCode || "USD";
  }
  return cart.cost?.totalAmount?.currencyCode || cart.cost?.subtotalAmount?.currencyCode || "USD";
}
addPropertyControls(CartInfoLabel, { type: { type: ControlType5.Enum, options: ["subtotal", "total", "itemCount"], optionTitles: ["Subtotal", "Total", "Item Count"], defaultValue: "subtotal", displaySegmentedControl: true, segmentedControlDirection: "vertical" }, ...CurrencyFormatControls, currencyFormat: { ...CurrencyFormatControls.currencyFormat, hidden: (props) => props.type === "itemCount" }, font: { type: ControlType5.Font, title: "Font", controls: "extended", defaultFontType: "sans-serif" }, color: { type: ControlType5.Color, title: "Color", defaultValue: SHARED_COLORS.foreground }, whenZero: { type: ControlType5.Enum, title: "When Zero", options: ["show", "hide"], optionTitles: ["Show", "Hide"], defaultValue: "show", displaySegmentedControl: true, description: "Hides the component when the value is 0" }, ...TagPropertyControls, ...LoadingSkeletonPropertyControls, ...SUPPORT_CONTROL });
CartInfoLabel.displayName = "Cart Info Label";

// http-url:https://framerusercontent.com/modules/t0DOE0rPObRn86ULNCpK/sTSKLFcD7F1WZnMlCkA4/Cart_open_button.js
import { jsx as _jsx9, jsxs as _jsxs4, Fragment as _Fragment4 } from "react/jsx-runtime";
import React2, { useState as useState3, useEffect as useEffect5, useRef as useRef3 } from "react";
import { createPortal } from "react-dom";
import { addPropertyControls as addPropertyControls2, ControlType as ControlType7, RenderTarget as RenderTarget2, withCSS as withCSS2 } from "./_framer-runtime.js";
import { motion as motion2, AnimatePresence } from "framer-motion";

// http-url:https://framerusercontent.com/modules/ULfRcpFPm40RheG8xy3S/Pfxgjc633U68bx2ecZz0/Shared_config.js
var OPEN_CART_EVENT = "framership-open-cart";
var CLOSE_CART_EVENT = "framership-close-cart";

// http-url:https://framerusercontent.com/modules/t0DOE0rPObRn86ULNCpK/sTSKLFcD7F1WZnMlCkA4/Cart_open_button.js
init_Framer_utils();

// http-url:https://framerusercontent.com/modules/zzfzgZ7pO3t6JQJMkHo3/ZueuducC1DyN2VURmw7J/Use_disable_scroll.js
init_Framer_utils();
import { useEffect as useEffect4, useRef as useRef2 } from "react";
function useDisableScroll(isOpen) {
  const isBrowser = isBrowserFn();
  const restoreRef = useRef2(null);
  useEffect4(() => {
    if (!isBrowser)
      return;
    restoreRef.current?.();
    restoreRef.current = null;
    const applyLock = () => {
      const previousBodyOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      const lenis = __dai_window.lenis;
      const wrapperEl = (lenis?.options?.wrapper instanceof HTMLElement ? lenis.options.wrapper : null) ?? (lenis?.wrapper instanceof HTMLElement ? lenis.wrapper : null);
      const previousWrapperStyles = wrapperEl ? { overflowX: wrapperEl.style.overflowX, overflowY: wrapperEl.style.overflowY, touchAction: wrapperEl.style.touchAction ?? "", overscrollBehavior: wrapperEl.style.overscrollBehavior ?? "" } : null;
      try {
        lenis?.stop?.();
      } catch {
      }
      if (wrapperEl) {
        wrapperEl.style.overflowX = "hidden";
        wrapperEl.style.overflowY = "hidden";
        wrapperEl.style.touchAction = "none";
        wrapperEl.style.overscrollBehavior = "none";
      }
      restoreRef.current = () => {
        document.body.style.overflow = previousBodyOverflow;
        if (wrapperEl && previousWrapperStyles) {
          wrapperEl.style.overflowX = previousWrapperStyles.overflowX;
          wrapperEl.style.overflowY = previousWrapperStyles.overflowY;
          wrapperEl.style.touchAction = previousWrapperStyles.touchAction;
          wrapperEl.style.overscrollBehavior = previousWrapperStyles.overscrollBehavior;
        }
        try {
          lenis?.start?.();
        } catch {
        }
      };
    };
    if (isOpen) {
      applyLock();
    } else {
      document.body.style.overflow = "";
      try {
        const lenis = __dai_window.lenis;
        lenis?.start?.();
      } catch {
      }
    }
    return () => {
      if (!isBrowser)
        return;
      restoreRef.current?.();
      restoreRef.current = null;
      document.body.style.overflow = "";
    };
  }, [isOpen, isBrowser]);
}

// http-url:https://framerusercontent.com/modules/a6C1Qq7kxeKULOsvIpdv/qJhHdmQsP7KnXdnJHkkc/Preset_button.js
import { jsx as _jsx6, jsxs as _jsxs2 } from "react/jsx-runtime";
import { motion } from "framer-motion";

// http-url:https://framerusercontent.com/modules/jSzgfFOp8vV7JiKIMM1a/BHRSzpNTK9tPbKGRIYxx/Shared_button_props.js
import { ControlType as ControlType6 } from "./_framer-runtime.js";

// http-url:https://framerusercontent.com/modules/sX6hfMwzhWlvBxIp2fG2/XYjOFKV8IbjZPPCo0JWD/Inventory_service.js
init_Shopify_client();

// http-url:https://framerusercontent.com/modules/tzN8qHzrVYThnxhKObeP/oWpbtfeZjvritjXviKiH/Shopify_utils.js
function createShopifyGid(type, id) {
  return `gid://shopify/${type}/${id}`;
}
function createProductGid(productId) {
  return createShopifyGid("Product", productId);
}
function parseShopifyGid(gid) {
  const match = gid.match(/^gid:\/\/shopify\/([^\/]+)\/(.+)$/);
  if (!match) {
    throw new Error(`Invalid Shopify GID format: ${gid}`);
  }
  return { type: match[1], id: match[2] };
}
function extractProductId(gid) {
  const { type, id } = parseShopifyGid(gid);
  if (type !== "Product") {
    throw new Error(`Expected Product GID, got ${type}: ${gid}`);
  }
  return id;
}
function extractVariantId(gid) {
  const { type, id } = parseShopifyGid(gid);
  if (type !== "ProductVariant") {
    throw new Error(`Expected ProductVariant GID, got ${type}: ${gid}`);
  }
  return id;
}

// http-url:https://framerusercontent.com/modules/sX6hfMwzhWlvBxIp2fG2/XYjOFKV8IbjZPPCo0JWD/Inventory_service.js
var getInventory = async (productId) => {
  const productGid = createProductGid(productId);
  const getInventoryQuery = `#graphql
    query getInventory($productId: ID!) {
      product(id: $productId) {
        variants(first: 100) {
          edges {
            node {
              id
							quantityAvailable
            }
          }
        }
      }
    }
  `;
  const result = await shopifyClient({ query: getInventoryQuery, variables: { productId: productGid } });
  return result;
};

// http-url:https://framerusercontent.com/modules/DW1wzS65glja20YJJb0w/BVuIt9pNWmm6EXzrBswo/Use_inventory.js
var INVENTORY_QUERY_KEYS = { all: ["inventory"], byId: (productId) => ["inventory", productId] };
var useInventory = (productId) => {
  const { data, isLoading, error } = ft({ queryKey: INVENTORY_QUERY_KEYS.byId(productId), queryFn: () => getInventory(productId), enabled: !!productId });
  return { data, isLoading, error };
};

// http-url:https://framerusercontent.com/modules/jSzgfFOp8vV7JiKIMM1a/BHRSzpNTK9tPbKGRIYxx/Shared_button_props.js
init_Framer_utils();
var PresetPrimaryButtonStyleDefaultValues = { presetButtonStyle: { alignItems: "center", justifyContent: "center", gap: 8, padding: SHARED_STYLES.buttonPadding, border: { borderWidth: 0, borderStyle: "solid", borderColor: SHARED_COLORS.foregroundMuted }, borderRadius: SHARED_STYLES.borderRadius, textColor: SHARED_COLORS.background, backgroundColor: SHARED_COLORS.foreground, shadow: void 0, hover: { textColor: SHARED_COLORS.backgroundHover, backgroundColor: SHARED_COLORS.foregroundHover, shadow: void 0, border: { borderWidth: 0, borderStyle: "solid", borderColor: SHARED_COLORS.foregroundMuted } }, tapScale: 0.98 } };
var PresetSecondaryButtonStyleDefaultValues = { presetButtonStyle: { ...PresetPrimaryButtonStyleDefaultValues.presetButtonStyle, backgroundColor: SHARED_COLORS.background, textColor: SHARED_COLORS.foreground, hover: { ...PresetPrimaryButtonStyleDefaultValues.presetButtonStyle.hover, backgroundColor: SHARED_COLORS.backgroundHover, textColor: SHARED_COLORS.foreground } } };
var OUT_OF_STOCK_STYLE_DEFAULT_VALUES = { text: "Out of Stock", textColor: SHARED_COLORS.background, backgroundColor: SHARED_COLORS.foregroundMuted, border: { borderWidth: 0, borderStyle: "solid", borderColor: SHARED_COLORS.foregroundMuted }, opacity: 0.7 };
var PresetPrimaryButtonDisabledStyleDefaultValues = { disabledStyle: { alignItems: "center", justifyContent: "center", gap: 8, padding: SHARED_STYLES.buttonPadding, border: { borderWidth: 0, borderStyle: "solid", borderColor: SHARED_COLORS.foregroundMuted }, borderRadius: SHARED_STYLES.borderRadius, textColor: SHARED_COLORS.foregroundMuted, backgroundColor: SHARED_COLORS.backgroundMuted, shadow: void 0, tapScale: 1 } };
var PresetPrimaryButtonStyleControls = { presetButtonStyle: { title: "\u{1F3A8} Styling", type: ControlType6.Object, controls: { alignItems: { title: "Align", type: ControlType6.Enum, defaultValue: PresetPrimaryButtonStyleDefaultValues.presetButtonStyle?.alignItems, options: ["start", "center", "end"], optionTitles: ["Start", "Center", "End"], optionIcons: ["align-bottom", "align-middle", "align-top"], displaySegmentedControl: true }, justifyContent: { title: "Distribute", type: ControlType6.Enum, options: ["center", "start", "end", "space-between"], optionTitles: ["Center", "Start", "End", "Space Between"], defaultValue: PresetPrimaryButtonStyleDefaultValues.presetButtonStyle?.justifyContent }, gap: { type: ControlType6.Number, title: "Gap", defaultValue: PresetPrimaryButtonStyleDefaultValues.presetButtonStyle?.gap, unit: "px" }, padding: {
  // @ts-expect-error - Padding is not a valid control type in this Framer npm version
  type: ControlType6.Padding,
  title: "Padding",
  defaultValue: PresetPrimaryButtonStyleDefaultValues.presetButtonStyle?.padding
}, border: {
  // @ts-expect-error - Border is not a valid control type in this Framer npm version
  type: ControlType6.Border,
  title: "Border",
  defaultValue: { borderWidth: (PresetPrimaryButtonStyleDefaultValues.presetButtonStyle?.border).borderWidth, borderStyle: (PresetPrimaryButtonStyleDefaultValues.presetButtonStyle?.border).borderStyle, borderColor: (PresetPrimaryButtonStyleDefaultValues.presetButtonStyle?.border).borderColor }
}, borderRadius: {
  // @ts-expect-error - BorderRadius is not a valid control type in this Framer npm version
  type: ControlType6.BorderRadius,
  title: "Border Radius",
  defaultValue: PresetPrimaryButtonStyleDefaultValues.presetButtonStyle?.borderRadius
}, textColor: { title: "Text Color", type: ControlType6.Color, defaultValue: PresetPrimaryButtonStyleDefaultValues.presetButtonStyle?.textColor }, backgroundColor: { title: "Background", type: ControlType6.Color, defaultValue: PresetPrimaryButtonStyleDefaultValues.presetButtonStyle?.backgroundColor }, shadow: {
  title: "Shadow",
  // @ts-expect-error - BoxShadow is not a valid control type in this Framer npm version
  type: ControlType6.BoxShadow,
  defaultValue: PresetPrimaryButtonStyleDefaultValues.presetButtonStyle?.shadow
}, hover: { title: "Hover", type: ControlType6.Object, controls: { textColor: { title: "Text", type: ControlType6.Color, defaultValue: PresetPrimaryButtonStyleDefaultValues.presetButtonStyle?.hover?.textColor }, backgroundColor: { title: "Background", type: ControlType6.Color, defaultValue: PresetPrimaryButtonStyleDefaultValues.presetButtonStyle?.hover?.backgroundColor }, shadow: {
  title: "Shadow",
  // @ts-expect-error - BoxShadow is not a valid control type in this Framer npm version
  type: ControlType6.BoxShadow,
  defaultValue: PresetPrimaryButtonStyleDefaultValues.presetButtonStyle?.hover?.shadow
}, border: {
  title: "Border",
  // @ts-expect-error - Border is not a valid control type in this Framer npm version
  type: ControlType6.Border,
  defaultValue: PresetPrimaryButtonStyleDefaultValues.presetButtonStyle?.hover?.border
} }, buttonTitle: "Style" }, tapScale: { title: "Tap Scale", type: ControlType6.Number, defaultValue: PresetPrimaryButtonStyleDefaultValues.presetButtonStyle?.tapScale, min: 0, max: 1, step: 0.01 }, font: { title: "Font", type: ControlType6.Font, defaultFontType: "sans-serif", controls: "extended", defaultValue: {
  // @ts-expect-error - fontSize is a string in this Framer npm version
  fontSize: "16px",
  variant: "Regular",
  lineHeight: "1em"
}, hidden: (props) => props.buttonType === "custom" } }, hidden: (props) => props.buttonType === "custom" } };
var PresetPrimaryButtonDisabledStyleControls = { disabledStyle: { title: "\u{1F3A8} Disabled Styling", type: ControlType6.Object, controls: { alignItems: { title: "Align", type: ControlType6.Enum, defaultValue: PresetPrimaryButtonDisabledStyleDefaultValues.disabledStyle?.alignItems, options: ["start", "center", "end"], optionTitles: ["Start", "Center", "End"], optionIcons: ["align-bottom", "align-middle", "align-top"], displaySegmentedControl: true }, justifyContent: { title: "Distribute", type: ControlType6.Enum, options: ["center", "start", "end", "space-between"], optionTitles: ["Center", "Start", "End", "Space Between"], defaultValue: PresetPrimaryButtonDisabledStyleDefaultValues.disabledStyle?.justifyContent }, gap: { type: ControlType6.Number, title: "Gap", defaultValue: PresetPrimaryButtonDisabledStyleDefaultValues.disabledStyle?.gap, unit: "px" }, padding: {
  // @ts-expect-error - Padding is not a valid control type in this Framer npm version
  type: ControlType6.Padding,
  title: "Padding",
  defaultValue: PresetPrimaryButtonDisabledStyleDefaultValues.disabledStyle?.padding
}, border: {
  // @ts-expect-error - Border is not a valid control type in this Framer npm version
  type: ControlType6.Border,
  title: "Border",
  defaultValue: { borderWidth: (PresetPrimaryButtonDisabledStyleDefaultValues.disabledStyle?.border).borderWidth, borderStyle: (PresetPrimaryButtonDisabledStyleDefaultValues.disabledStyle?.border).borderStyle, borderColor: (PresetPrimaryButtonDisabledStyleDefaultValues.disabledStyle?.border).borderColor }
}, borderRadius: {
  // @ts-expect-error - BorderRadius is not a valid control type in this Framer npm version
  type: ControlType6.BorderRadius,
  title: "Border Radius",
  defaultValue: PresetPrimaryButtonDisabledStyleDefaultValues.disabledStyle?.borderRadius
}, textColor: { title: "Text Color", type: ControlType6.Color, defaultValue: PresetPrimaryButtonDisabledStyleDefaultValues.disabledStyle?.textColor }, backgroundColor: { title: "Background", type: ControlType6.Color, defaultValue: PresetPrimaryButtonDisabledStyleDefaultValues.disabledStyle?.backgroundColor }, shadow: {
  title: "Shadow",
  // @ts-expect-error - BoxShadow is not a valid control type in this Framer npm version
  type: ControlType6.BoxShadow,
  defaultValue: PresetPrimaryButtonDisabledStyleDefaultValues.disabledStyle?.shadow
}, tapScale: { title: "Tap Scale", type: ControlType6.Number, defaultValue: PresetPrimaryButtonDisabledStyleDefaultValues.disabledStyle?.tapScale, min: 0, max: 1, step: 0.01 }, font: { title: "Font", type: ControlType6.Font, defaultFontType: "sans-serif", controls: "extended", hidden: (props) => props.buttonType === "custom" } }, hidden: (props) => props.buttonType === "custom" } };
var PresetSecondaryButtonStyleControls = { presetButtonStyle: { title: "\u{1F3A8} Styling", type: ControlType6.Object, controls: { alignItems: { title: "Align", type: ControlType6.Enum, defaultValue: PresetSecondaryButtonStyleDefaultValues.presetButtonStyle?.alignItems, options: ["start", "center", "end"], optionTitles: ["Start", "Center", "End"], optionIcons: ["align-bottom", "align-middle", "align-top"], displaySegmentedControl: true }, justifyContent: { title: "Distribute", type: ControlType6.Enum, options: ["center", "start", "end", "space-between"], optionTitles: ["Center", "Start", "End", "Space Between"], defaultValue: PresetSecondaryButtonStyleDefaultValues.presetButtonStyle?.justifyContent }, gap: { type: ControlType6.Number, title: "Gap", defaultValue: PresetSecondaryButtonStyleDefaultValues.presetButtonStyle?.gap, unit: "px" }, padding: {
  // @ts-expect-error - Padding is not a valid control type in this Framer npm version
  type: ControlType6.Padding,
  title: "Padding",
  defaultValue: PresetSecondaryButtonStyleDefaultValues.presetButtonStyle?.padding
}, border: {
  // @ts-expect-error - Border is not a valid control type in this Framer npm version
  type: ControlType6.Border,
  title: "Border",
  defaultValue: { borderWidth: (PresetSecondaryButtonStyleDefaultValues.presetButtonStyle?.border).borderWidth, borderStyle: (PresetSecondaryButtonStyleDefaultValues.presetButtonStyle?.border).borderStyle, borderColor: (PresetSecondaryButtonStyleDefaultValues.presetButtonStyle?.border).borderColor }
}, borderRadius: {
  // @ts-expect-error - BorderRadius is not a valid control type in this Framer npm version
  type: ControlType6.BorderRadius,
  title: "Border Radius",
  defaultValue: PresetSecondaryButtonStyleDefaultValues.presetButtonStyle?.borderRadius
}, textColor: { title: "Text Color", type: ControlType6.Color, defaultValue: PresetSecondaryButtonStyleDefaultValues.presetButtonStyle?.textColor }, backgroundColor: { title: "Background", type: ControlType6.Color, defaultValue: PresetSecondaryButtonStyleDefaultValues.presetButtonStyle?.backgroundColor }, shadow: {
  title: "Shadow",
  // @ts-expect-error - BoxShadow is not a valid control type in this Framer npm version
  type: ControlType6.BoxShadow,
  defaultValue: PresetSecondaryButtonStyleDefaultValues.presetButtonStyle?.shadow
}, hover: { title: "Hover", type: ControlType6.Object, controls: { textColor: { title: "Text", type: ControlType6.Color, defaultValue: PresetSecondaryButtonStyleDefaultValues.presetButtonStyle?.hover?.textColor }, backgroundColor: { title: "Background", type: ControlType6.Color, defaultValue: PresetSecondaryButtonStyleDefaultValues.presetButtonStyle?.hover?.backgroundColor }, shadow: {
  title: "Shadow",
  // @ts-expect-error - BoxShadow is not a valid control type in this Framer npm version
  type: ControlType6.BoxShadow,
  defaultValue: PresetSecondaryButtonStyleDefaultValues.presetButtonStyle?.hover?.shadow
}, border: {
  title: "Border",
  // @ts-expect-error - Border is not a valid control type in this Framer npm version
  type: ControlType6.Border,
  defaultValue: PresetSecondaryButtonStyleDefaultValues.presetButtonStyle?.hover?.border
} }, buttonTitle: "Style" }, tapScale: { title: "Tap Scale", type: ControlType6.Number, defaultValue: PresetSecondaryButtonStyleDefaultValues.presetButtonStyle?.tapScale, min: 0, max: 1, step: 0.01 }, font: { title: "Font", type: ControlType6.Font, defaultFontType: "sans-serif", controls: "extended", hidden: (props) => props.buttonType === "custom" } }, hidden: (props) => props.buttonType === "custom" } };
var PresetButtonContentControls = { showDefaultIcon: {
  title: "Default Icon",
  type: ControlType6.Boolean,
  defaultValue: true,
  hidden: () => true,
  // hidden: (props: any) => props.buttonType === "custom", // shown only on add to cart button
  enabledTitle: "Show",
  disabledTitle: "Hide"
}, text: { title: "Text", type: ControlType6.String, defaultValue: "Button", hidden: (props) => props.buttonType === "custom" }, leftIcon: { title: "Left Icon", type: ControlType6.ComponentInstance, hidden: (props) => props.buttonType === "custom" }, rightIcon: { title: "Right Icon", type: ControlType6.ComponentInstance, hidden: (props) => props.buttonType === "custom" } };
var CustomButtonControls = { buttonType: { title: "Button Type", type: ControlType6.Enum, options: ["preset", "custom"], optionTitles: ["Preset", "Custom"], displaySegmentedControl: true, defaultValue: "preset" }, customButton: { title: "Button", type: ControlType6.ComponentInstance, hidden: (props) => props.buttonType === "preset" }, customButtonDisabled: { title: "Button Disabled", type: ControlType6.ComponentInstance, hidden: (props) => props.buttonType === "preset" }, customButtonSize: { title: "Button Size", type: ControlType6.Object, controls: { width: { type: ControlType6.Enum, title: "Width", options: ["default", "fill"], optionTitles: ["Default", "Fill"], defaultValue: "default", displaySegmentedControl: true, segmentedControlDirection: "vertical" }, height: { type: ControlType6.Enum, title: "Height", options: ["default", "fill"], optionTitles: ["Default", "Fill"], defaultValue: "default", displaySegmentedControl: true, segmentedControlDirection: "vertical" } }, hidden: (props) => props.buttonType === "preset" } };
var OutOfStockStyleControls = { outOfStockStyle: { title: "Out of Stock Style", type: ControlType6.Object, controls: { text: { title: "Text", type: ControlType6.String, defaultValue: OUT_OF_STOCK_STYLE_DEFAULT_VALUES.text }, textColor: { title: "Text Color", type: ControlType6.Color, defaultValue: OUT_OF_STOCK_STYLE_DEFAULT_VALUES.textColor }, backgroundColor: { title: "Background", type: ControlType6.Color, defaultValue: OUT_OF_STOCK_STYLE_DEFAULT_VALUES.backgroundColor }, border: {
  title: "Border",
  // @ts-expect-error - Border is not a valid control type in this Framer npm version
  type: ControlType6.Border,
  defaultValue: OUT_OF_STOCK_STYLE_DEFAULT_VALUES.border
}, shadow: {
  title: "Shadow",
  // @ts-expect-error - BoxShadow is not a valid control type in this Framer npm version
  type: ControlType6.BoxShadow,
  defaultValue: OUT_OF_STOCK_STYLE_DEFAULT_VALUES.shadow
}, opacity: { title: "Opacity", type: ControlType6.Number, defaultValue: OUT_OF_STOCK_STYLE_DEFAULT_VALUES.opacity, min: 0, max: 1, step: 0.01 } }, hidden: (props) => props.buttonType === "custom" } };
var MarketButtonStylingActiveControls = { stylingActive: { title: "\u{1F3A8} Styling Selected", type: ControlType6.Object, controls: { alignItems: { title: "Align", type: ControlType6.Enum, defaultValue: PresetSecondaryButtonStyleDefaultValues.presetButtonStyle?.alignItems, options: ["start", "center", "end"], optionTitles: ["Start", "Center", "End"], optionIcons: ["align-bottom", "align-middle", "align-top"], displaySegmentedControl: true }, justifyContent: { title: "Distribute", type: ControlType6.Enum, options: ["center", "start", "end", "space-between"], optionTitles: ["Center", "Start", "End", "Space Between"], defaultValue: PresetSecondaryButtonStyleDefaultValues.presetButtonStyle?.justifyContent }, gap: { type: ControlType6.Number, title: "Gap", defaultValue: PresetSecondaryButtonStyleDefaultValues.presetButtonStyle?.gap, unit: "px" }, padding: {
  // @ts-expect-error - Padding is not a valid control type in this Framer npm version
  type: ControlType6.Padding,
  title: "Padding",
  defaultValue: PresetSecondaryButtonStyleDefaultValues.presetButtonStyle?.padding
}, border: {
  // @ts-expect-error - Border is not a valid control type in this Framer npm version
  type: ControlType6.Border,
  title: "Border",
  defaultValue: { borderWidth: (PresetSecondaryButtonStyleDefaultValues.presetButtonStyle?.border).borderWidth, borderStyle: (PresetSecondaryButtonStyleDefaultValues.presetButtonStyle?.border).borderStyle, borderColor: (PresetSecondaryButtonStyleDefaultValues.presetButtonStyle?.border).borderColor }
}, borderRadius: {
  // @ts-expect-error - BorderRadius is not a valid control type in this Framer npm version
  type: ControlType6.BorderRadius,
  title: "Border Radius",
  defaultValue: PresetSecondaryButtonStyleDefaultValues.presetButtonStyle?.borderRadius
}, textColor: { title: "Text Color", type: ControlType6.Color, defaultValue: SHARED_COLORS.background }, backgroundColor: { title: "Background", type: ControlType6.Color, defaultValue: SHARED_COLORS.primary }, shadow: {
  title: "Shadow",
  // @ts-expect-error - BoxShadow is not a valid control type in this Framer npm version
  type: ControlType6.BoxShadow,
  defaultValue: PresetSecondaryButtonStyleDefaultValues.presetButtonStyle?.shadow
}, hover: { title: "Hover", type: ControlType6.Object, controls: { textColor: { title: "Text", type: ControlType6.Color, defaultValue: SHARED_COLORS.background }, backgroundColor: { title: "Background", type: ControlType6.Color, defaultValue: SHARED_COLORS.primary }, shadow: {
  title: "Shadow",
  // @ts-expect-error - BoxShadow is not a valid control type in this Framer npm version
  type: ControlType6.BoxShadow,
  defaultValue: PresetSecondaryButtonStyleDefaultValues.presetButtonStyle?.hover?.shadow
}, border: {
  title: "Border",
  // @ts-expect-error - Border is not a valid control type in this Framer npm version
  type: ControlType6.Border,
  defaultValue: PresetSecondaryButtonStyleDefaultValues.presetButtonStyle?.hover?.border
} }, buttonTitle: "Style" }, tapScale: { title: "Tap Scale", type: ControlType6.Number, defaultValue: PresetSecondaryButtonStyleDefaultValues.presetButtonStyle?.tapScale, min: 0, max: 1, step: 0.01 }, font: { title: "Font", type: ControlType6.Font, defaultFontType: "sans-serif", controls: "extended", hidden: (props) => props.buttonType === "custom" } }, hidden: (props) => props.buttonType === "custom" || !props.showWhenActive, description: "Styling when the market is currently selected" } };
function overrideControlDefaults(baseControls, overrides) {
  const deepClone = (obj) => {
    if (obj === null || typeof obj !== "object")
      return obj;
    if (typeof obj === "function")
      return obj;
    if (Array.isArray(obj))
      return obj.map(deepClone);
    const cloned = {};
    for (const key in obj) {
      if (obj.hasOwnProperty(key)) {
        cloned[key] = deepClone(obj[key]);
      }
    }
    return cloned;
  };
  const clonedControls = deepClone(baseControls);
  Object.entries(overrides).forEach(([path, value]) => {
    const pathParts = path.split(".");
    let current = clonedControls;
    let controlLevel = null;
    let lastControlKey = null;
    for (let i3 = 0; i3 < pathParts.length; i3++) {
      const part = pathParts[i3];
      if (i3 === pathParts.length - 1) {
        if (part === "defaultValue" && controlLevel && lastControlKey) {
          const control = controlLevel[lastControlKey];
          if (control && typeof control === "object" && control.defaultValue !== void 0) {
            control.defaultValue = value;
          }
        } else if (part === "hidden") {
          if (current[part] && typeof current[part] === "object" && current[part].controls) {
            current[part].hidden = value;
          } else if (controlLevel && lastControlKey) {
            const control = controlLevel[lastControlKey];
            if (control) {
              control.hidden = value;
            }
          } else if (current[part] && typeof current[part] === "object") {
            current[part].hidden = value;
          }
        } else if (part === "title") {
          if (current[part] && typeof current[part] === "object" && current[part].controls) {
            current[part].title = value;
          } else if (controlLevel && lastControlKey) {
            const control = controlLevel[lastControlKey];
            if (control) {
              control.title = value;
            }
          } else if (current[part] && typeof current[part] === "object") {
            current[part].title = value;
          }
        } else if (current[part] && typeof current[part] === "object") {
          if (current[part].controls) {
            console.warn(`Cannot override ${path} - it's a parent control with nested controls`);
          } else if (current[part].defaultValue !== void 0) {
            current[part].defaultValue = value;
          } else if (controlLevel && lastControlKey) {
            const control = controlLevel[lastControlKey];
            if (control?.defaultValue && typeof control.defaultValue === "object") {
              control.defaultValue[part] = value;
            }
          }
        } else if (controlLevel && lastControlKey) {
          const control = controlLevel[lastControlKey];
          if (control?.defaultValue && typeof control.defaultValue === "object") {
            control.defaultValue[part] = value;
          }
        }
      } else {
        if (current[part]?.controls) {
          controlLevel = current;
          lastControlKey = part;
          current = current[part].controls;
        } else if (current[part] && typeof current[part] === "object") {
          if (current[part].defaultValue !== void 0) {
            controlLevel = current;
            lastControlKey = part;
            if (typeof current[part].defaultValue === "object" && current[part].defaultValue !== null) {
              current = current[part].defaultValue;
            } else {
              current = current[part];
            }
          } else {
            controlLevel = current;
            lastControlKey = part;
            current = current[part];
          }
        } else {
          console.warn(`Path ${path} not found in controls`);
          return;
        }
      }
    }
  });
  return clonedControls;
}

// http-url:https://framerusercontent.com/modules/J14wQOiI0O01kyXMgenS/ODFPbfbc3Lw68NQPcyta/Loading_spinner.js
import { jsx as _jsx5, jsxs as _jsxs, Fragment as _Fragment2 } from "react/jsx-runtime";

// http-url:https://framerusercontent.com/modules/z7s7d2NhYNciN7G09hdf/Am5BTAlgzE3rws6PH1Qt/Loader.js
import { jsx as _jsx4 } from "react/jsx-runtime";
function LoaderSvg({ style }) {
  return /* @__PURE__ */ _jsx4("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: "lucide lucide-loader-circle-icon lucide-loader-circle", style: { ...style }, children: /* @__PURE__ */ _jsx4("path", { d: "M21 12a9 9 0 1 1-6.219-8.56" }) });
}

// http-url:https://framerusercontent.com/modules/J14wQOiI0O01kyXMgenS/ODFPbfbc3Lw68NQPcyta/Loading_spinner.js
function LoadingSpinner({ style }) {
  return /* @__PURE__ */ _jsxs(_Fragment2, { children: [/* @__PURE__ */ _jsx5("style", { children: `
          @keyframes loading-spinner {
            from {
              transform: rotate(0deg);
            }
            to {
              transform: rotate(360deg);
            }
          }
        ` }), /* @__PURE__ */ _jsx5(LoaderSvg, { style: { animation: "loading-spinner 1s linear infinite", ...style } })] });
}

// http-url:https://framerusercontent.com/modules/a6C1Qq7kxeKULOsvIpdv/qJhHdmQsP7KnXdnJHkkc/Preset_button.js
function PresetButton(props) {
  const { leftIcon, rightIcon, font, text, onClick, presetButtonStyle, disabledStyle, style, disabled, isLoading, ...restProps } = props;
  const mergedPresetButtonStyle = { ...PresetPrimaryButtonStyleDefaultValues.presetButtonStyle, ...presetButtonStyle || {}, hover: { ...PresetPrimaryButtonStyleDefaultValues.presetButtonStyle?.hover, ...presetButtonStyle?.hover || {} } };
  const mergedDisabledStyle = { ...PresetPrimaryButtonDisabledStyleDefaultValues.disabledStyle, ...disabledStyle || {} };
  const activeStyle = disabled ? mergedDisabledStyle : mergedPresetButtonStyle;
  const handleClick = (e3) => {
    onClick(e3);
  };
  return /* @__PURE__ */ _jsxs2(motion.button, { onClick: handleClick, style: { width: "100%", height: "100%", display: "flex", cursor: disabled ? "not-allowed" : "pointer", alignItems: activeStyle?.alignItems, justifyContent: activeStyle?.justifyContent, gap: activeStyle?.gap, padding: activeStyle?.padding, whiteSpace: "nowrap", overflow: "hidden", border: typeof activeStyle?.border === "string" ? activeStyle.border : activeStyle?.border ? `${activeStyle.border.borderWidth || 0}px ${activeStyle.border.borderStyle || "solid"} ${activeStyle.border.borderColor || "transparent"}` : void 0, borderRadius: activeStyle?.borderRadius, backgroundColor: activeStyle?.backgroundColor, color: activeStyle?.textColor, boxShadow: activeStyle?.shadow, ...disabled && disabledStyle?.font ? disabledStyle.font : font, ...style }, animate: { backgroundColor: activeStyle?.backgroundColor, color: activeStyle?.textColor, boxShadow: activeStyle?.shadow, border: typeof activeStyle?.border === "string" ? activeStyle.border : activeStyle?.border ? `${activeStyle.border.borderWidth || 0}px ${activeStyle.border.borderStyle || "solid"} ${activeStyle.border.borderColor || "transparent"}` : void 0 }, whileHover: disabled ? void 0 : { backgroundColor: mergedPresetButtonStyle?.hover?.backgroundColor, color: mergedPresetButtonStyle?.hover?.textColor, boxShadow: mergedPresetButtonStyle?.hover?.shadow, border: typeof mergedPresetButtonStyle?.hover?.border === "string" ? mergedPresetButtonStyle.hover.border : mergedPresetButtonStyle?.hover?.border ? `${mergedPresetButtonStyle.hover.border.borderWidth || 0}px ${mergedPresetButtonStyle.hover.border.borderStyle || "solid"} ${mergedPresetButtonStyle.hover.border.borderColor || "transparent"}` : void 0, transition: { duration: 0.3, ease: "easeOut" } }, whileTap: { scale: activeStyle?.tapScale, transition: { duration: 0.1, ease: "easeOut" } }, disabled: disabled || isLoading, ...restProps, children: [isLoading && /* @__PURE__ */ _jsx6(LoadingSpinner, { style: { width: restProps.loadingSpinnerSize || 24, height: restProps.loadingSpinnerSize || 24 } }), leftIcon && !isLoading && /* @__PURE__ */ _jsx6("span", { children: leftIcon }), text && !isLoading && /* @__PURE__ */ _jsx6("span", { style: { overflow: "hidden", textOverflow: "ellipsis" }, children: text }), rightIcon && !isLoading && /* @__PURE__ */ _jsx6("span", { children: rightIcon })] });
}

// http-url:https://framerusercontent.com/modules/KkMHEXBTzNGLCAGsRLrm/C2sk9cjUnc3YE4Ebu9Zq/Custom_button_wrapper.js
import { jsx as _jsx7, Fragment as _Fragment3 } from "react/jsx-runtime";
import React from "react";
function renderWithSize(children, customButtonSize) {
  return React.Children.map(children, (child) => {
    return /* @__PURE__ */ React.cloneElement(child, { style: { ...child.props.style, width: customButtonSize?.width === "fill" ? "100%" : child.props.width, height: customButtonSize?.height === "fill" ? "100%" : child.props.height } });
  });
}
function CustomButtonWrapper(props) {
  const useDisabledSlot = props.disabled && props.disabledButton != null;
  return /* @__PURE__ */ _jsx7("div", { onClick: props.disabled ? void 0 : props.onClick, style: { overflow: "visible", width: props.customButtonSize?.width === "default" ? "fit-content" : "100%", height: props.customButtonSize?.height === "default" ? "fit-content" : "100%", display: "flex", cursor: props.disabled ? "not-allowed" : "pointer", opacity: useDisabledSlot ? 1 : props.disabled ? 0.5 : 1 }, children: /* @__PURE__ */ _jsx7(_Fragment3, { children: useDisabledSlot ? renderWithSize(props.disabledButton, props.customButtonSize) : renderWithSize(props.children, props.customButtonSize) }) });
}

// http-url:https://framerusercontent.com/modules/qGSs7SULtHSo8Msf1WUy/vraFd5f3jmKFoHJ9xWa7/Cart.js
import { jsx as _jsx8, jsxs as _jsxs3 } from "react/jsx-runtime";
function CartSvg({ style }) {
  return /* @__PURE__ */ _jsxs3("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", style: { ...style }, children: [/* @__PURE__ */ _jsx8("circle", { cx: "8", cy: "21", r: "1" }), /* @__PURE__ */ _jsx8("circle", { cx: "19", cy: "21", r: "1" }), /* @__PURE__ */ _jsx8("path", { d: "m2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" })] });
}

// http-url:https://framerusercontent.com/modules/t0DOE0rPObRn86ULNCpK/sTSKLFcD7F1WZnMlCkA4/Cart_open_button.js
function CartOpenButtonContent(props) {
  const isOnFramerCanvas = RenderTarget2.hasRestrictions();
  const [isOpen, setIsOpen] = useState3(false);
  const handleOpenCart = () => setIsOpen(true);
  const handleCloseCart = () => setIsOpen(false);
  const { overlayParentClasses, ref } = useOverlayParentClasses(isOnFramerCanvas);
  useCartEventListeners(handleOpenCart, handleCloseCart);
  return /* @__PURE__ */ _jsxs4("div", { ref, style: { width: "100%", height: "100%" }, children: [props.buttonType === "custom" && /* @__PURE__ */ _jsx9(CustomButtonWrapper, { onClick: handleOpenCart, customButtonSize: props.customButtonSize, disabledButton: props.customButtonDisabled?.[0], children: props.customButton }), props.buttonType === "preset" && /* @__PURE__ */ _jsx9(PresetButton, { onClick: handleOpenCart, leftIcon: props.leftIcon?.[0] ?? /* @__PURE__ */ _jsx9(CartSvg, { style: { width: "16px", height: "16px" } }), rightIcon: props.rightIcon?.[0], font: props.presetButtonStyle.font, text: props.text ? props.text : void 0, presetButtonStyle: props.presetButtonStyle }), !isOnFramerCanvas && /* @__PURE__ */ _jsx9(CartPortal, { isOpen, onClose: handleCloseCart, cartLayer: props.cartLayer, overlayParentClasses, backdropOverlay: props.backdropOverlay, cartLayerAnimation: props.cartLayerConfig.cartLayerAnimation, cartLayerHeight: props.cartLayerConfig.cartLayerHeight, cartLayerPosition: props.cartLayerConfig.cartLayerPosition, shadow: props.cartLayerConfig.shadow })] });
}
function CartPortal({ isOpen, onClose, cartLayer, overlayParentClasses, backdropOverlay, cartLayerAnimation, cartLayerHeight, cartLayerPosition, shadow }) {
  const isBrowser = isBrowserFn();
  const overlayRef = useRef3(null);
  useDisableScroll(isOpen);
  useSyncCartLayerCursor(isBrowser, isOpen, overlayRef, cartLayer);
  const portalTarget = isBrowser ? document.querySelector("[data-framer-root]") || document.getElementById("main") || document.body : null;
  const portalContent = /* @__PURE__ */ _jsx9(AnimatePresence, { mode: "wait", children: isOpen && /* @__PURE__ */ _jsxs4(_Fragment4, { children: [/* @__PURE__ */ _jsx9(motion2.div, { ref: overlayRef, initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, onClick: onClose, style: { position: "fixed", top: 0, left: 0, width: "100vw", height: "100vh", backgroundColor: backdropOverlay.backgroundColor, backdropFilter: `blur(${backdropOverlay.blur}px)`, zIndex: 11 }, transition: backdropOverlay.transition, id: "frameship-cart-overlay" }), /* @__PURE__ */ _jsx9(motion2.div, { initial: { x: cartLayerAnimation.offsetX, y: cartLayerAnimation.offsetY, opacity: cartLayerAnimation.opacity, scale: cartLayerAnimation.scale, rotate: cartLayerAnimation.rotate }, animate: { x: 0, y: 0, opacity: 1, scale: 1, rotate: 0 }, exit: { x: cartLayerAnimation.offsetX, y: cartLayerAnimation.offsetY, opacity: cartLayerAnimation.opacity, scale: cartLayerAnimation.scale, rotate: cartLayerAnimation.rotate }, transition: cartLayerAnimation.transition, style: { position: "fixed", ...getCartLayerPosition(cartLayerPosition), width: "fit-content", maxWidth: "100%", height: "100dvh", zIndex: 12, boxShadow: shadow, overflowY: "auto" }, id: "frameship-cart-layer", children: React2.Children.map(cartLayer, (child) => {
    return /* @__PURE__ */ React2.cloneElement(child, { ...child.props, style: { ...child.props.style, height: cartLayerHeight === "viewport" ? "100dvh" : child.props.height, maxWidth: "100%" } });
  }) })] }) });
  if (!portalTarget) {
    return null;
  }
  const wrappedContent = overlayParentClasses.reduce((children, className5) => /* @__PURE__ */ _jsx9("div", { className: `${className5} frameship-contents`, children }), portalContent);
  return /* @__PURE__ */ createPortal(wrappedContent, portalTarget);
}
var getCartLayerPosition = (cartLayerPosition) => {
  const { position, offsetX, offsetY } = cartLayerPosition;
  switch (position) {
    case "top left":
      return { top: `${offsetY}px`, left: `${offsetX}px` };
    case "top right":
      return { top: `${offsetY}px`, right: `${offsetX}px` };
    case "bottom right":
      return { bottom: `${offsetY}px`, right: `${offsetX}px` };
    case "bottom left":
      return { bottom: `${offsetY}px`, left: `${offsetX}px` };
    default:
      return { top: `${offsetY}px`, right: `${offsetX}px` };
  }
};
function useOverlayParentClasses(isOnFramerCanvas) {
  const [overlayParentClasses, setOverlayParentClasses] = useState3([]);
  const ref = useRef3(null);
  useEffect5(() => {
    if (!isOnFramerCanvas && ref.current) {
      const getParentClasses = () => {
        const classes = [];
        let currentElement = ref.current;
        while (currentElement && currentElement.tagName.toLowerCase() !== "main") {
          if (currentElement.className) {
            classes.push(currentElement.className);
          }
          currentElement = currentElement.parentElement;
        }
        return classes.reverse();
      };
      setOverlayParentClasses(getParentClasses());
    }
  }, [isOnFramerCanvas]);
  return { overlayParentClasses, ref };
}
function useCartEventListeners(handleOpenCart, handleCloseCart) {
  const isBrowser = isBrowserFn();
  useEffect5(() => {
    if (!isBrowser)
      return;
    const handleOpenEvent = () => handleOpenCart();
    const handleCloseEvent = () => handleCloseCart();
    document.addEventListener(OPEN_CART_EVENT, handleOpenEvent);
    document.addEventListener(CLOSE_CART_EVENT, handleCloseEvent);
    return () => {
      document.removeEventListener(OPEN_CART_EVENT, handleOpenEvent);
      document.removeEventListener(CLOSE_CART_EVENT, handleCloseEvent);
    };
  }, [isBrowser, handleOpenCart, handleCloseCart]);
}
function useSyncCartLayerCursor(isBrowser, isOpen, overlayRef, cartLayer) {
  useEffect5(() => {
    if (!isBrowser || !isOpen)
      return;
    const cartLayerElement = document.getElementById("frameship-cart-layer");
    const overlayElement = overlayRef.current;
    if (cartLayerElement && overlayElement) {
      const firstChild = cartLayerElement.firstElementChild;
      if (firstChild?.hasAttribute("data-framer-cursor")) {
        const cursorValue = firstChild.getAttribute("data-framer-cursor");
        if (cursorValue) {
          overlayElement.setAttribute("data-framer-cursor", cursorValue);
        }
      } else {
        overlayElement.removeAttribute("data-framer-cursor");
      }
    }
  }, [isBrowser, isOpen, cartLayer, overlayRef]);
}
var CartOpenButtonContentWithCSS = withCSS2(CartOpenButtonContent, [".frameship-contents { display: contents !important }"], "");
function CartOpenButton(props) {
  return /* @__PURE__ */ _jsx9(CartOpenButtonContentWithCSS, { ...props });
}
addPropertyControls2(CartOpenButton, { cartLayer: { type: ControlType7.ComponentInstance, description: "Connect a layer. Must be a component, not a stack." }, cartLayerConfig: { title: "Cart Layer Config", buttonTitle: "Height, Position, Animation", type: ControlType7.Object, controls: { cartLayerHeight: { title: "Height", type: ControlType7.Enum, defaultValue: "viewport", options: ["viewport", "default"], optionTitles: ["Viewport", "Default"], displaySegmentedControl: true }, cartLayerPosition: { title: "Position", type: ControlType7.Object, controls: { position: { title: "Position", type: ControlType7.Enum, defaultValue: "top right", options: ["top left", "top right", "bottom right", "bottom left"], optionTitles: ["Top Left", "Top Right", "Bottom Right", "Bottom Left"] }, offsetX: { title: "Offset X", type: ControlType7.Number, defaultValue: 0, unit: "px" }, offsetY: { title: "Offset Y", type: ControlType7.Number, defaultValue: 0, unit: "px" } } }, cartLayerAnimation: { title: "Animation", type: ControlType7.Object, buttonTitle: "Enter Effect", icon: "effect", controls: { opacity: { title: "Opacity", type: ControlType7.Number, min: 0, max: 1, step: 0.1, defaultValue: 0 }, scale: { title: "Scale", type: ControlType7.Number, min: 0, max: 2, step: 0.1, defaultValue: 1 }, rotate: { title: "Rotate", type: ControlType7.Number, min: -360, max: 360, step: 1, defaultValue: 0, unit: "deg" }, offsetX: { title: "Offset X", type: ControlType7.Number, defaultValue: 100, unit: "px" }, offsetY: { title: "Offset Y", type: ControlType7.Number, defaultValue: 0, unit: "px" }, transition: { title: "Transition", type: ControlType7.Transition, defaultValue: { type: "spring", duration: 0.3, bounce: 0 } } } }, shadow: {
  title: "Shadow",
  // @ts-expect-error - BoxShadow is not a valid control type in this Framer npm version
  type: ControlType7.BoxShadow,
  defaultValue: "-2px 0 10px rgba(0, 0, 0, 0.1)"
} } }, backdropOverlay: { title: "Overlay", type: ControlType7.Object, buttonTitle: "Background, Blur, Transition", controls: { backgroundColor: { title: "Background", type: ControlType7.Color, defaultValue: "rgba(0, 0, 0, 0.5)", optional: true }, blur: { title: "Blur", type: ControlType7.Number, displayStepper: true, defaultValue: 0 }, transition: { title: "Transition", type: ControlType7.Transition, defaultValue: { type: "spring", duration: 0.3, bounce: 0 }, description: "A solid overlay shown behind the cart" } } }, ...CustomButtonControls, ...PresetPrimaryButtonStyleControls, ...overrideControlDefaults(PresetButtonContentControls, { "leftIcon.title": "Button Left Icon", "rightIcon.title": "Button Right Icon", "text.title": "Button Text", "text.defaultValue": "" }), ...SUPPORT_CONTROL });
CartOpenButton.displayName = "Cart Open Button";

// http-url:https://framerusercontent.com/modules/s21hKOhcxAyq1ob1xTpG/K2zaNsr7Sp9BtJKh1MAj/tdYVjvQEi.js
import { jsx as _jsx28, jsxs as _jsxs10 } from "react/jsx-runtime";
import { addFonts as addFonts4, addPropertyControls as addPropertyControls11, ComponentViewportProvider as ComponentViewportProvider2, ControlType as ControlType17, cx as cx3, forwardLoader, getFonts as getFonts2, getFontsFromSharedStyle, RichText as RichText3, SmartComponentScopedContainer as SmartComponentScopedContainer2, useComponentViewport as useComponentViewport3, useLocaleInfo as useLocaleInfo3, useVariantState as useVariantState3, withCSS as withCSS6 } from "./_framer-runtime.js";
import { LayoutGroup as LayoutGroup3, motion as motion5, MotionConfigContext as MotionConfigContext3 } from "framer-motion";
import * as React5 from "react";
import { useRef as useRef6 } from "react";

// http-url:https://framerusercontent.com/modules/hQDzOBDDNESYIdn83POX/kJAVn1s03R5UwlWygvtO/Cart_close_button.js
import { jsx as _jsx11 } from "react/jsx-runtime";
import { addPropertyControls as addPropertyControls3 } from "./_framer-runtime.js";

// http-url:https://framerusercontent.com/modules/4QYSju9HzJBAL9oBW7ci/jwJJur1kuX4yfIC3vp3T/Close.js
import { jsx as _jsx10, jsxs as _jsxs5 } from "react/jsx-runtime";
function CloseSvg({ style, strokeWidth = 2 }) {
  return /* @__PURE__ */ _jsxs5("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth, strokeLinecap: "round", strokeLinejoin: "round", style, children: [/* @__PURE__ */ _jsx10("line", { x1: "18", y1: "6", x2: "6", y2: "18" }), /* @__PURE__ */ _jsx10("line", { x1: "6", y1: "6", x2: "18", y2: "18" })] });
}

// http-url:https://framerusercontent.com/modules/hQDzOBDDNESYIdn83POX/kJAVn1s03R5UwlWygvtO/Cart_close_button.js
function CartCloseButtonContent(props) {
  const handleCloseCart = () => {
    document.dispatchEvent(new CustomEvent(CLOSE_CART_EVENT));
  };
  if (props.buttonType === "custom") {
    return /* @__PURE__ */ _jsx11(CustomButtonWrapper, { onClick: handleCloseCart, customButtonSize: props.customButtonSize, disabledButton: props.customButtonDisabled?.[0], children: props.customButton });
  }
  return /* @__PURE__ */ _jsx11(PresetButton, { onClick: handleCloseCart, font: props.presetButtonStyle.font, leftIcon: props.leftIcon?.[0] ?? /* @__PURE__ */ _jsx11(CloseSvg, {}), rightIcon: props.rightIcon?.[0], presetButtonStyle: props.presetButtonStyle });
}
function CartCloseButton(props) {
  return /* @__PURE__ */ _jsx11(CartCloseButtonContent, { ...props });
}
addPropertyControls3(CartCloseButton, { ...CustomButtonControls, ...overrideControlDefaults(PresetSecondaryButtonStyleControls, { "presetButtonStyle.backgroundColor": "rgba(0, 0, 0, 0)", "presetButtonStyle.textColor": "rgba(0, 0, 0, 1)", "presetButtonStyle.hover.backgroundColor": "rgba(0, 0, 0, 0)", "presetButtonStyle.hover.textColor": "rgba(0, 0, 0, 1)", "presetButtonStyle.border.borderWidth": 0, "presetButtonStyle.border.borderStyle": "solid", "presetButtonStyle.border.borderColor": "rgba(0, 0, 0, 0.1)" }), ...PresetButtonContentControls, ...SUPPORT_CONTROL });
CartCloseButton.displayName = "Cart Close Button";

// http-url:https://framerusercontent.com/modules/RLUl2XsqpTmBCu5gztrO/U7xEt3KkLf3WTjR8PsKg/Checkout_button.js
import { jsx as _jsx13 } from "react/jsx-runtime";
import { addPropertyControls as addPropertyControls4, ControlType as ControlType8 } from "./_framer-runtime.js";

// http-url:https://framerusercontent.com/modules/zParpRuqXNNcrHNZHUCA/c79VKYmrBl02dZ0c2Deg/Query_client_wrapper.js
import { jsx as _jsx12 } from "react/jsx-runtime";
function QueryClientWrapper(props) {
  const queryClient = getQueryClient();
  return /* @__PURE__ */ _jsx12(et, { client: queryClient, children: props.children });
}

// http-url:https://framerusercontent.com/modules/U32JRYBcPmO9IzIRP4Rj/GrFKLNDUaXKzMFWb6e2Q/License_cache.js
function _define_property(obj, key, value) {
  if (key in obj) {
    Object.defineProperty(obj, key, { value, enumerable: true, configurable: true, writable: true });
  } else {
    obj[key] = value;
  }
  return obj;
}
var LicenseCache = class {
  // Get cached license data
  get() {
    if (this.memoryCache && this.memoryCacheTime && Date.now() - this.memoryCacheTime < this.cacheDuration) {
      return this.memoryCache;
    }
    try {
      const stored = localStorage.getItem(this.cacheKey);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed.data && parsed.timestamp && Date.now() - parsed.timestamp < this.cacheDuration) {
          this.memoryCache = parsed.data;
          this.memoryCacheTime = parsed.timestamp;
          return parsed.data;
        }
      }
    } catch (error) {
      console.warn("Error reading license cache from localStorage:", error);
    }
    return null;
  }
  // Set license data in cache
  set(data) {
    const cacheData = { data, timestamp: Date.now() };
    this.memoryCache = data;
    this.memoryCacheTime = cacheData.timestamp;
    try {
      localStorage.setItem(this.cacheKey, JSON.stringify(cacheData));
    } catch (error) {
      console.warn("Error saving license cache to localStorage:", error);
    }
  }
  // Clear cache
  clear() {
    this.memoryCache = null;
    this.memoryCacheTime = null;
    try {
      localStorage.removeItem(this.cacheKey);
    } catch (error) {
      console.warn("Error clearing license cache from localStorage:", error);
    }
  }
  // Check if cache is valid
  isValid() {
    const cached = this.get();
    return cached !== null;
  }
  constructor(cacheDuration = 6e4) {
    _define_property(this, "cacheDuration", void 0);
    _define_property(this, "cacheKey", void 0);
    _define_property(this, "memoryCache", void 0);
    _define_property(this, "memoryCacheTime", void 0);
    this.cacheDuration = cacheDuration;
    this.cacheKey = "frameship-license-cache";
    this.memoryCache = null;
    this.memoryCacheTime = null;
  }
};
var licenseCache = new LicenseCache(6e4);

// http-url:https://framerusercontent.com/modules/JhvDT64z5Z8fFnafHobq/42SKJ2i3RMQ8bM7VMKUY/Licence_service.js
init_Get_shopify_config();

// http-url:https://framerusercontent.com/modules/pKQXtSIFOkUZHJ1ZIH57/NoFEn9zQllmpSUGUHGAx/Env.js
var ENV = { ENVIRONMENT: { development: "localReact", staging: "framer", production: "framer" }, BACKEND_URL: { development: "http://localhost:8787", staging: "https://frameship-backend-staging.account-ba7.workers.dev", production: "https://frameship-backend.account-ba7.workers.dev" }, BACKEND_API_KEY: { development: "9692aec79a1b5ad3546e7fa02e1046195a85ff2dee60c1fdecf95d446ff16789", staging: "58b5bdccbf6f33a5f381fcfbe85bfa5e242bf5d62fadcb5fc30029290434142d", production: "9c170a2a758c830a7b191139343767cea3734f5e8c499e8f21d0dcc3a7979805" } };

// http-url:https://framerusercontent.com/modules/b3e85pFcNFtqTX3XSv9e/zlEwUvz0VIXD7QVrXdd1/Backend_client.js
async function backendClient(props) {
  const { method, endpoint, params, body } = props;
  const queryString = new URLSearchParams(params).toString();
  const url = params ? `${ENV.BACKEND_URL.production}${endpoint}?${queryString}` : `${ENV.BACKEND_URL.production}${endpoint}`;
  const response = await fetch(url, { method, headers: { "Content-Type": "application/json", "X-API-Key": ENV.BACKEND_API_KEY.production }, body });
  if (!response.ok) {
    throw new Error(`Backend API request failed: ${response.status} ${response.statusText}`);
  }
  const data = await response.json();
  return data;
}

// http-url:https://framerusercontent.com/modules/JhvDT64z5Z8fFnafHobq/42SKJ2i3RMQ8bM7VMKUY/Licence_service.js
async function fetchLicense() {
  const cached = licenseCache.get();
  if (cached) {
    return cached;
  }
  if (typeof __dai_window === "undefined") {
    throw new Error("License check requires browser environment");
  }
  const licenseId = getLicenseId();
  if (!licenseId) {
    return { free: true };
  }
  const currentUrl = encodeURIComponent(__dai_window.location.href);
  const licenseData = await backendClient({ method: "GET", endpoint: "/license-check", params: { url: currentUrl, license_id: licenseId } });
  licenseCache.set(licenseData);
  return licenseData;
}

// http-url:https://framerusercontent.com/modules/kGyAHPbQwKZr1zBe6pP6/RbuQS97niWMvAeN1meX9/Use_license.js
var LICENSE_QUERY_KEYS = { all: ["license"] };
var useLicense = () => {
  const { data, isLoading, error } = ft({ queryKey: LICENSE_QUERY_KEYS.all, queryFn: fetchLicense, staleTime: 6e4, gcTime: 5 * 60 * 1e3, retry: 1 });
  const cachedData = licenseCache.get();
  const licenseData = data || cachedData;
  return { isFree: licenseData?.free === true, isLoading, error: error || null };
};

// http-url:https://framerusercontent.com/modules/RLUl2XsqpTmBCu5gztrO/U7xEt3KkLf3WTjR8PsKg/Checkout_button.js
init_Framer_utils();
function CheckoutButtonContent(props) {
  const { cart, cartId, isLoading } = useCart();
  const { isFree } = useLicense();
  const isOnFramerCanvas = isOnFramerCanvasFn();
  const handleCheckout = () => {
    if (isFree) {
      return;
    }
    try {
      if (!cartId) {
        throw new Error("No cart available");
      }
      const hasItems2 = Boolean(cart?.lines?.edges?.length && cart.lines.edges.length > 0);
      if (!hasItems2) {
        throw new Error("Cart is empty");
      }
      if (!cart?.checkoutUrl) {
        throw new Error("Checkout URL not available");
      }
      props.onCheckoutStart?.();
      const checkoutUrl = cart.checkoutUrl;
      const finalCheckoutUrl = `${checkoutUrl}&return_url=${encodeURIComponent(__dai_window.location.origin + "/checkout-complete")}`;
      if (props.newTab) {
        __dai_window.open(finalCheckoutUrl, "_blank", "noopener,noreferrer");
      } else {
        __dai_window.location.href = finalCheckoutUrl;
      }
    } catch (error) {
      console.error("Checkout error:", error);
      props.onCheckoutError?.(error);
    }
  };
  const hasItems = Boolean(cart?.lines?.edges?.length && cart.lines.edges.length > 0);
  const isDisabled = props.disabled || !hasItems || isLoading || isFree;
  const finalDisabled = isOnFramerCanvas ? props.previewType === "disabled" : isDisabled;
  const buttonText = props.text ? props.text : "Checkout";
  if (props.buttonType === "custom") {
    return /* @__PURE__ */ _jsx13(CustomButtonWrapper, { onClick: handleCheckout, customButtonSize: props.customButtonSize, disabledButton: props.customButtonDisabled?.[0], children: props.customButton });
  }
  return /* @__PURE__ */ _jsx13(PresetButton, { onClick: handleCheckout, disabled: finalDisabled, font: props.presetButtonStyle.font, leftIcon: props.leftIcon?.[0], rightIcon: props.rightIcon?.[0], text: isLoading ? "Loading..." : buttonText, presetButtonStyle: props.presetButtonStyle, disabledStyle: props.disabledStyle });
}
function CheckoutButton(props) {
  return /* @__PURE__ */ _jsx13(QueryClientWrapper, { children: /* @__PURE__ */ _jsx13(CheckoutButtonContent, { ...props }) });
}
addPropertyControls4(CheckoutButton, { ...CustomButtonControls, ...overrideControlDefaults(PresetPrimaryButtonStyleControls, { "presetButtonStyle.tapScale": 0.995 }), ...overrideControlDefaults(PresetButtonContentControls, { text: "Checkout" }), disabled: { type: ControlType8.Boolean, title: "Disabled", defaultValue: false }, ...PresetPrimaryButtonDisabledStyleControls, newTab: { type: ControlType8.Boolean, title: "Open in New Tab", defaultValue: true }, previewType: { type: ControlType8.Enum, title: "Preview", options: ["default", "disabled"], optionTitles: ["Default", "Disabled"], defaultValue: "default", displaySegmentedControl: true }, ...SUPPORT_CONTROL });
CheckoutButton.displayName = "Checkout Button";

// http-url:https://framerusercontent.com/modules/wEMK1SRSZFOatw3ciue6/Mh5gfZSiwcKuPx8zPH0Q/Cart_product_list.js
import { jsx as _jsx19, jsxs as _jsxs8, Fragment as _Fragment5 } from "react/jsx-runtime";
import { Children, cloneElement, isValidElement } from "react";
import { addFonts as addFonts2, addPropertyControls as addPropertyControls5, ControlType as ControlType9 } from "./_framer-runtime.js";

// http-url:https://framerusercontent.com/modules/heb2iTDQkKAqORmVdsfS/HusTY4qOcwalid24ZT5q/Bundle_products_service.js
init_Shopify_client();
var BUNDLE_PRODUCTS_QUERY = `#graphql
  query getBundleProductsByVariant($variantId: ID!, $country: CountryCode)
    @inContext(country: $country) {
    node(id: $variantId) {
      ... on ProductVariant {
        requiresComponents
        components(first: 250) {
          nodes {
            quantity
            productVariant {
              id
              title
              image {
                url
                altText
              }
              product {
                id
                title
                handle
              }
            }
          }
        }
      }
    }
  }
`;
var getBundleProductsByVariant = async (variantId, country) => {
  if (!variantId) {
    return { data: [], errors: [{ message: "Variant ID is required" }] };
  }
  const result = await shopifyClient({ query: BUNDLE_PRODUCTS_QUERY, variables: { variantId, ...country && { country } } });
  if (result.errors.length > 0) {
    return { data: [], errors: result.errors };
  }
  const variant = result.data?.node;
  if (!variant || !variant.requiresComponents || !variant.components) {
    return { data: [], errors: [] };
  }
  const bundleProducts = (variant.components.nodes || []).filter((component) => !!component?.productVariant);
  return { data: bundleProducts, errors: [] };
};

// http-url:https://framerusercontent.com/modules/yD9tq7dDUICPa25uLGK4/jIal3ekYe5uKLU4Y1XuD/Use_bundle_products.js
var BUNDLE_PRODUCTS_QUERY_KEYS = { all: ["bundleProducts"], byVariantId: (variantId, country) => ["bundleProducts", variantId, country] };
var BUNDLE_PRODUCTS_STALE_TIME_MS = 60 * 60 * 1e3;
var BUNDLE_PRODUCTS_GC_TIME_MS = 24 * 60 * 60 * 1e3;
var useBundleProductsByVariantIds = (variantIds) => {
  const { getMarket } = useMarketStore();
  const currentMarket = getMarket();
  const country = currentMarket?.countryCode;
  const uniqueVariantIds = Array.from(new Set(variantIds.filter((variantId) => !!variantId)));
  const queryResults = pt({ queries: uniqueVariantIds.map((variantId) => ({ queryKey: BUNDLE_PRODUCTS_QUERY_KEYS.byVariantId(variantId, country), queryFn: () => getBundleProductsByVariant(variantId, country), enabled: !!variantId, staleTime: BUNDLE_PRODUCTS_STALE_TIME_MS, gcTime: BUNDLE_PRODUCTS_GC_TIME_MS, refetchOnWindowFocus: false })) });
  const bundleProductsByVariantId = uniqueVariantIds.reduce((accumulator, variantId, index) => {
    const result = queryResults[index];
    accumulator[variantId] = result?.data?.data || [];
    return accumulator;
  }, {});
  return { bundleProductsByVariantId, isLoading: queryResults.some((result) => result.isLoading), isError: queryResults.some((result) => result.isError) };
};

// http-url:https://framerusercontent.com/modules/a6DVEwKxzlS6D6qBIVTI/4nAFsKTAVSYf274I7U6n/Warning.js
import { jsx as _jsx14 } from "react/jsx-runtime";
function WarningSvg({ style }) {
  return /* @__PURE__ */ _jsx14("svg", { xmlns: "http://www.w3.org/2000/svg", width: "32", height: "32", fill: "currentColor", viewBox: "0 0 256 256", style, children: /* @__PURE__ */ _jsx14("path", { d: "M236.8,188.09,149.35,36.22h0a24.76,24.76,0,0,0-42.7,0L19.2,188.09a23.51,23.51,0,0,0,0,23.72A24.35,24.35,0,0,0,40.55,224h174.9a24.35,24.35,0,0,0,21.33-12.19A23.51,23.51,0,0,0,236.8,188.09ZM120,104a8,8,0,0,1,16,0v40a8,8,0,0,1-16,0Zm8,88a12,12,0,1,1,12-12A12,12,0,0,1,128,192Z" }) });
}

// http-url:https://framerusercontent.com/modules/WV8eeq99gLbdYaxMkvFc/GxKoQVAXm8Rg9pMiCokW/Missing_props_warning.js
import { jsx as _jsx15, jsxs as _jsxs6 } from "react/jsx-runtime";
function MissingPropsWarning({ missingProps }) {
  return /* @__PURE__ */ _jsxs6("div", { style: { width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "start", justifyContent: "center", gap: "4px", borderRadius: "4px", border: "2px dashed #FF4D4D", padding: "12px 16px", backgroundColor: "#FF4D4D10", boxSizing: "border-box", fontSize: "14px", lineHeight: "20px" }, children: [/* @__PURE__ */ _jsxs6("div", { style: { display: "flex", gap: "8px", alignItems: "center" }, children: [/* @__PURE__ */ _jsx15(WarningSvg, { style: { width: "20px", height: "20px", color: "#FF4D4D" } }), /* @__PURE__ */ _jsx15("p", { style: { margin: 0, fontWeight: "600" }, children: missingProps.length > 1 ? "Missing Component Properties" : "Missing Component Property" })] }), /* @__PURE__ */ _jsxs6("p", { style: { margin: 0 }, children: ["Set up the component by connecting", " ", /* @__PURE__ */ _jsx15("strong", { children: missingProps.join(", ") }), " to the component or by selecting ", /* @__PURE__ */ _jsx15("strong", { children: missingProps.join(", ") }), " from the component properties."] })] });
}

// http-url:https://framerusercontent.com/modules/H5MU1OoYNh8lyG2VELX6/2WJQLl0pFF6huaKd3FJt/License_context.js
import { jsx as _jsx16 } from "react/jsx-runtime";
import { createContext as createContext2, useContext as useContext2 } from "react";
var LicenseContext = /* @__PURE__ */ createContext2(void 0);
function LicenseProvider({ children }) {
  const licenseData = useLicense();
  return /* @__PURE__ */ _jsx16(LicenseContext.Provider, { value: licenseData, children });
}
function useLicenseContext() {
  const context = useContext2(LicenseContext);
  if (context === void 0) {
    throw new Error("useLicenseContext must be used within a LicenseProvider");
  }
  return context;
}

// http-url:https://framerusercontent.com/modules/xTvcEoSLlFRJZIseEqZ8/HlcGBeMrqR49cmaD1pTC/ZrUsU8aFu.js
import { jsx as _jsx17, jsxs as _jsxs7 } from "react/jsx-runtime";
import { addFonts, cx, Link, RichText, SVG, useComponentViewport, useLocaleInfo, useVariantState, withCSS as withCSS3 } from "./_framer-runtime.js";
import { LayoutGroup, motion as motion3, MotionConfigContext } from "framer-motion";
import * as React3 from "react";
import { useRef as useRef4 } from "react";
var serializationHash = "framer-4axim";
var variantClassNames = { nAcSi0Q4q: "framer-v-1dx2m24" };
var transition1 = { bounce: 0.2, delay: 0, duration: 0.4, type: "spring" };
var Transition = ({ value, children }) => {
  const config = React3.useContext(MotionConfigContext);
  const transition = value ?? config.transition;
  const contextValue = React3.useMemo(() => ({ ...config, transition }), [JSON.stringify(transition)]);
  return /* @__PURE__ */ _jsx17(MotionConfigContext.Provider, { value: contextValue, children });
};
var Variants = motion3.create(React3.Fragment);
var getProps = ({ height, id, width, ...props }) => {
  return { ...props };
};
var createLayoutDependency = (props, variants) => {
  if (props.layoutDependency)
    return variants.join("-") + props.layoutDependency;
  return variants.join("-");
};
var Component = /* @__PURE__ */ React3.forwardRef(function(props, ref) {
  const fallbackRef = useRef4(null);
  const refBinding = ref ?? fallbackRef;
  const defaultLayoutId = React3.useId();
  const { activeLocale, setLocale } = useLocaleInfo();
  const componentViewport = useComponentViewport();
  const { style, className: className5, layoutId, variant, ...restProps } = getProps(props);
  const { baseVariant, classNames, clearLoadingGesture, gestureHandlers, gestureVariant, isLoading, setGestureState, setVariant, variants } = useVariantState({ defaultVariant: "nAcSi0Q4q", ref: refBinding, variant, variantClassNames });
  const layoutDependency = createLayoutDependency(props, variants);
  const sharedStyleClassNames = [];
  const scopingClassNames = cx(serializationHash, ...sharedStyleClassNames);
  return /* @__PURE__ */ _jsx17(LayoutGroup, { id: layoutId ?? defaultLayoutId, children: /* @__PURE__ */ _jsx17(Variants, { animate: variants, initial: false, children: /* @__PURE__ */ _jsx17(Transition, { value: transition1, children: /* @__PURE__ */ _jsxs7(motion3.div, { ...restProps, ...gestureHandlers, className: cx(scopingClassNames, "framer-1dx2m24", className5, classNames), "data-border": true, "data-framer-name": "Variant 1", layoutDependency, layoutId: "contentNAVBAR__nAcSi0Q4q", ref: refBinding, style: { "--border-bottom-width": "1px", "--border-color": "rgba(0, 0, 0, 0.4)", "--border-left-width": "1px", "--border-right-width": "1px", "--border-style": "solid", "--border-top-width": "1px", borderBottomLeftRadius: 6, borderBottomRightRadius: 6, borderTopLeftRadius: 6, borderTopRightRadius: 6, ...style }, children: [/* @__PURE__ */ _jsxs7(motion3.div, { className: "framer-qgxcaq", "data-framer-name": "Text", layoutDependency, layoutId: "contentNAVBAR__TVNkLFV9a", children: [/* @__PURE__ */ _jsxs7(motion3.div, { className: "framer-1nubdde", layoutDependency, layoutId: "contentNAVBAR__wFJRnI40a", children: [/* @__PURE__ */ _jsxs7(SVG, { className: "framer-ezi7fp", layoutDependency, layoutId: "contentNAVBAR__aNdvEZwcH", requiresOverflowVisible: false, svg: '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 16 16" overflow="visible"><g><path d="M 0 0 L 16 0 L 16 16 L 0 16 Z" fill="transparent"></path><path d="M 8 1.333 C 9.841 1.333 11.333 2.826 11.333 4.667 L 11.333 6.667 C 12.438 6.667 13.333 7.562 13.333 8.667 L 13.333 12.667 C 13.333 13.771 12.438 14.667 11.333 14.667 L 4.667 14.667 C 3.562 14.667 2.667 13.771 2.667 12.667 L 2.667 8.667 C 2.667 7.562 3.562 6.667 4.667 6.667 L 4.667 4.667 C 4.667 2.826 6.159 1.333 8 1.333 M 8 9.333 C 7.302 9.333 6.722 9.871 6.67 10.567 L 6.667 10.667 C 6.667 11.403 7.264 12 8 12 C 8.736 12 9.333 11.403 9.333 10.667 C 9.333 9.93 8.736 9.333 8 9.333 M 8 2.667 C 6.895 2.667 6 3.562 6 4.667 L 6 6.667 L 10 6.667 L 10 4.667 C 10 3.562 9.105 2.667 8 2.667" fill="rgb(0,0,0)"></path></g></svg>', withExternalLayout: true, children: [/* @__PURE__ */ _jsx17(SVG, { className: "framer-stwm1e", layoutDependency, layoutId: "contentNAVBAR__Rp27oX084", requiresOverflowVisible: false, svg: '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 16 16" overflow="visible"><path d="M 0 0 L 16 0 L 16 16 L 0 16 Z" fill="transparent"></path></svg>', withExternalLayout: true }), /* @__PURE__ */ _jsxs7(SVG, { className: "framer-197lgmt", layoutDependency, layoutId: "contentNAVBAR__ShjwPumuw", requiresOverflowVisible: false, svg: '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 10.667 13.333" overflow="visible"><path d="M 5.333 0 C 7.174 0 8.667 1.492 8.667 3.333 L 8.667 5.333 C 9.771 5.333 10.667 6.229 10.667 7.333 L 10.667 11.333 C 10.667 12.438 9.771 13.333 8.667 13.333 L 2 13.333 C 0.895 13.333 0 12.438 0 11.333 L 0 7.333 C 0 6.229 0.895 5.333 2 5.333 L 2 3.333 C 2 1.492 3.492 0 5.333 0 M 5.333 8 C 4.636 8 4.056 8.538 4.003 9.233 L 4 9.333 C 4 10.07 4.597 10.667 5.333 10.667 C 6.07 10.667 6.667 10.07 6.667 9.333 C 6.667 8.597 6.07 8 5.333 8 M 5.333 1.333 C 4.229 1.333 3.333 2.229 3.333 3.333 L 3.333 5.333 L 7.333 5.333 L 7.333 3.333 C 7.333 2.229 6.438 1.333 5.333 1.333" fill="rgb(0,0,0)"></path></svg>', withExternalLayout: true, children: [/* @__PURE__ */ _jsx17(SVG, { className: "framer-1y3tsak", layoutDependency, layoutId: "contentNAVBAR__GLHlL4s1w", requiresOverflowVisible: false, svg: '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 10.667 13.333" overflow="visible"><path d="M 5.333 0 C 7.174 0 8.667 1.492 8.667 3.333 L 8.667 5.333 C 9.771 5.333 10.667 6.229 10.667 7.333 L 10.667 11.333 C 10.667 12.438 9.771 13.333 8.667 13.333 L 2 13.333 C 0.895 13.333 0 12.438 0 11.333 L 0 7.333 C 0 6.229 0.895 5.333 2 5.333 L 2 3.333 C 2 1.492 3.492 0 5.333 0" fill="transparent"></path></svg>', withExternalLayout: true }), /* @__PURE__ */ _jsx17(SVG, { className: "framer-1saqngk", layoutDependency, layoutId: "contentNAVBAR__hkGZlWS5n", requiresOverflowVisible: false, svg: '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 2.667 2.667" overflow="visible"><path d="M 1.333 0 C 0.636 0 0.056 0.538 0.003 1.233 L 0 1.333 C 0 2.07 0.597 2.667 1.333 2.667 C 2.07 2.667 2.667 2.07 2.667 1.333 C 2.667 0.597 2.07 0 1.333 0" fill="transparent"></path></svg>', withExternalLayout: true }), /* @__PURE__ */ _jsx17(SVG, { className: "framer-5chj6a", layoutDependency, layoutId: "contentNAVBAR__z7l8p8rYy", requiresOverflowVisible: false, svg: '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 4 4" overflow="visible"><path d="M 2 0 C 0.895 0 0 0.895 0 2 L 0 4 L 4 4 L 4 2 C 4 0.895 3.105 0 2 0" fill="transparent"></path></svg>', withExternalLayout: true })] })] }), /* @__PURE__ */ _jsx17(RichText, { __fromCanvasComponent: true, children: /* @__PURE__ */ _jsx17(React3.Fragment, { children: /* @__PURE__ */ _jsx17(motion3.p, { dir: "auto", style: { "--font-selector": "R0Y7QnJpY29sYWdlIEdyb3Rlc3F1ZS12YXJpYWJsZS1yZWd1bGFyVkY9SW05d2Mzb2lJRGsyTENBaWQyZG9kQ0lnT0RBd0xDQWlkMlIwYUNJZ01UQXc=", "--framer-font-family": '"Bricolage Grotesque Variable", "Bricolage Grotesque Variable Placeholder", sans-serif', "--framer-font-variation-axes": 'var(--extracted-2gg91v, "opsz" 96, "wght" 800, "wdth" 100)', "--framer-line-height": "100%", "--framer-text-alignment": "center", "--framer-text-transform": "uppercase" }, children: "BUY LICENSE TO PUBLISH YOUR STORE" }) }), className: "framer-1daoptz", "data-framer-name": "Online Course", fonts: ["GF;Bricolage Grotesque-variable-regular"], layoutDependency, layoutId: "contentNAVBAR__mjecyYYdr", style: { "--extracted-2gg91v": '"opsz" 96, "wght" 800, "wdth" 100', "--framer-paragraph-spacing": "0px" }, verticalAlignment: "center", withExternalLayout: true })] }), /* @__PURE__ */ _jsx17(RichText, { __fromCanvasComponent: true, children: /* @__PURE__ */ _jsx17(React3.Fragment, { children: /* @__PURE__ */ _jsx17(motion3.p, { dir: "auto", style: { "--font-selector": "R0Y7RE0gU2Fucy1yZWd1bGFy", "--framer-font-family": '"DM Sans", "DM Sans Placeholder", sans-serif', "--framer-font-size": "12px", "--framer-line-height": "120%", "--framer-text-alignment": "center", "--framer-text-color": "var(--extracted-r6o4lv, rgba(0, 0, 0, 0.6))" }, children: "Ready to remove this banner? Purchase & activate a license to go live." }) }), className: "framer-la1ndd", "data-framer-name": "Create engaging learning experiences", fonts: ["GF;DM Sans-regular"], layoutDependency, layoutId: "contentNAVBAR__R3_znsqdM", style: { "--extracted-r6o4lv": "rgba(0, 0, 0, 0.6)", "--framer-paragraph-spacing": "0px" }, verticalAlignment: "center", withExternalLayout: true })] }), /* @__PURE__ */ _jsxs7(motion3.div, { className: "framer-1q02xf5", layoutDependency, layoutId: "contentNAVBAR__gdOTAqUTy", children: [/* @__PURE__ */ _jsx17(Link, { href: "https://buy.stripe.com/bJeaEXbcN0Oid5ZaQV5EY0M", motionChild: true, nodeId: "azwEH0J2C", openInNewTab: true, scopeId: "ZrUsU8aFu", children: /* @__PURE__ */ _jsx17(motion3.a, { className: "framer-bbg7j7 framer-vlpx12", "data-framer-name": "CTA", layoutDependency, layoutId: "contentNAVBAR__azwEH0J2C", style: { backgroundColor: "rgb(64, 212, 27)", borderBottomLeftRadius: 8, borderBottomRightRadius: 8, borderTopLeftRadius: 8, borderTopRightRadius: 8 }, children: /* @__PURE__ */ _jsx17(RichText, { __fromCanvasComponent: true, children: /* @__PURE__ */ _jsx17(React3.Fragment, { children: /* @__PURE__ */ _jsx17(motion3.p, { style: { "--font-selector": "R0Y7QnJpY29sYWdlIEdyb3Rlc3F1ZS04MDA=", "--framer-font-family": '"Bricolage Grotesque", "Bricolage Grotesque Placeholder", sans-serif', "--framer-font-size": "12px", "--framer-font-weight": "800", "--framer-line-height": "100%", "--framer-text-alignment": "center", "--framer-text-color": "var(--extracted-r6o4lv, rgb(255, 255, 255))", "--framer-text-transform": "uppercase" }, children: "BUY LICENCE" }) }), className: "framer-1wdwxz3", "data-framer-name": "CONTINUE", fonts: ["GF;Bricolage Grotesque-800"], layoutDependency, layoutId: "contentNAVBAR__wM9v_325f", style: { "--extracted-r6o4lv": "rgb(255, 255, 255)", "--framer-paragraph-spacing": "0px" }, verticalAlignment: "center", withExternalLayout: true }) }) }), /* @__PURE__ */ _jsxs7(SVG, { className: "framer-1as0hep", layoutDependency, layoutId: "contentNAVBAR__AkJZpoNBN", requiresOverflowVisible: false, svg: '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 61 7" overflow="visible"><g><path d="M 56.834 4.955 L 56.834 3.632 L 58.081 3.632 C 58.493 3.632 58.8 3.551 59.003 3.388 C 59.206 3.219 59.307 2.94 59.307 2.554 C 59.307 2.187 59.213 1.916 59.024 1.74 C 58.841 1.557 58.561 1.465 58.182 1.465 L 56.834 1.465 L 56.834 0.142 L 58.273 0.142 C 58.659 0.142 59.017 0.19 59.348 0.285 C 59.679 0.373 59.966 0.516 60.209 0.712 C 60.459 0.909 60.652 1.156 60.787 1.455 C 60.929 1.754 61 2.113 61 2.533 C 61 3.069 60.878 3.517 60.635 3.876 C 60.399 4.236 60.054 4.507 59.601 4.69 C 59.148 4.867 58.594 4.955 57.939 4.955 Z M 55.608 6.857 L 55.608 0.143 L 57.25 0.143 L 57.25 6.858 L 55.608 6.858 Z M 53.143 6.858 L 53.143 0.142 L 54.795 0.142 L 54.795 6.858 Z M 50.693 6.858 L 50.693 0.142 L 52.335 0.142 L 52.335 6.858 Z M 46.689 6.858 L 46.689 0.142 L 48.331 0.142 L 48.331 6.858 Z M 47.915 4.172 L 47.915 2.788 L 51.554 2.788 L 51.554 4.172 Z M 43.385 7 C 42.912 7 42.496 6.946 42.138 6.837 C 41.787 6.729 41.493 6.573 41.256 6.369 C 41.024 6.172 40.843 5.92 40.729 5.637 C 40.621 5.345 40.574 5.023 40.587 4.67 L 42.108 4.334 C 42.121 4.646 42.185 4.901 42.3 5.097 C 42.418 5.284 42.587 5.432 42.787 5.525 C 42.99 5.613 43.216 5.657 43.466 5.657 C 43.669 5.657 43.848 5.633 44.003 5.586 C 44.159 5.531 44.28 5.46 44.368 5.372 C 44.463 5.277 44.51 5.169 44.51 5.047 C 44.51 4.884 44.449 4.751 44.328 4.65 C 44.206 4.541 44.037 4.45 43.821 4.375 C 43.584 4.292 43.344 4.217 43.101 4.151 C 42.809 4.069 42.518 3.981 42.229 3.887 C 41.956 3.79 41.695 3.664 41.449 3.51 C 41.215 3.363 41.017 3.165 40.871 2.93 C 40.729 2.693 40.658 2.398 40.658 2.045 C 40.658 1.611 40.766 1.241 40.983 0.936 C 41.206 0.631 41.51 0.4 41.895 0.244 C 42.287 0.082 42.733 0 43.233 0 C 43.76 0 44.229 0.092 44.642 0.275 C 45.054 0.451 45.371 0.712 45.594 1.058 C 45.817 1.404 45.905 1.828 45.858 2.33 L 44.358 2.574 C 44.365 2.371 44.344 2.191 44.297 2.035 C 44.25 1.879 44.175 1.747 44.074 1.638 C 43.979 1.53 43.858 1.448 43.709 1.394 C 43.561 1.333 43.385 1.302 43.182 1.302 C 42.973 1.302 42.797 1.33 42.655 1.384 C 42.52 1.438 42.415 1.513 42.341 1.608 C 42.273 1.702 42.238 1.817 42.239 1.933 C 42.239 2.076 42.294 2.194 42.402 2.289 C 42.51 2.384 42.665 2.469 42.868 2.544 C 43.071 2.611 43.31 2.683 43.588 2.757 C 43.881 2.839 44.172 2.931 44.459 3.032 C 44.749 3.123 45.025 3.253 45.28 3.419 C 45.526 3.57 45.731 3.78 45.878 4.029 C 46.034 4.28 46.111 4.599 46.111 4.985 C 46.111 5.433 45.993 5.806 45.757 6.105 C 45.527 6.403 45.206 6.627 44.794 6.776 C 44.388 6.926 43.919 7 43.385 7 Z M 35.356 6.858 L 35.356 0.142 L 36.998 0.142 L 36.998 6.858 Z M 36.582 6.858 L 36.582 5.484 L 40.14 5.484 L 40.14 6.858 Z M 36.582 4.09 L 36.582 2.859 L 39.674 2.859 L 39.674 4.09 Z M 36.582 1.516 L 36.582 0.142 L 40.14 0.142 L 40.14 1.516 Z M 27.021 6.858 L 27.021 0.142 L 29.484 0.142 L 30.852 4.914 L 30.872 4.914 L 32.21 0.142 L 34.542 0.142 L 34.542 6.858 L 33.021 6.858 L 33.021 1.801 L 33.001 1.801 L 31.491 6.858 L 30.051 6.858 L 28.561 1.801 L 28.541 1.801 L 28.541 6.858 Z M 19.974 6.858 L 22.214 0.142 L 24.343 0.142 L 26.573 6.858 L 24.799 6.858 L 23.299 1.475 L 23.238 1.475 L 21.728 6.858 Z M 21.241 5.667 L 21.241 4.507 L 25.509 4.507 L 25.509 5.667 Z M 14.044 6.858 L 14.044 0.142 L 16.821 0.142 C 17.118 0.142 17.399 0.17 17.662 0.224 C 17.933 0.271 18.176 0.346 18.392 0.448 C 18.615 0.549 18.808 0.678 18.97 0.834 C 19.133 0.992 19.261 1.183 19.345 1.394 C 19.433 1.604 19.476 1.845 19.476 2.116 C 19.476 2.327 19.439 2.527 19.365 2.717 C 19.297 2.9 19.186 3.066 19.031 3.215 C 18.882 3.364 18.686 3.49 18.443 3.592 C 18.206 3.687 17.922 3.754 17.591 3.795 L 17.591 3.876 C 18.024 3.897 18.358 3.982 18.595 4.131 C 18.831 4.28 19.007 4.47 19.122 4.701 C 19.246 4.931 19.338 5.178 19.395 5.433 L 19.75 6.858 L 17.936 6.858 L 17.683 5.525 C 17.642 5.294 17.578 5.108 17.49 4.965 C 17.409 4.823 17.29 4.718 17.135 4.65 C 16.98 4.582 16.774 4.548 16.517 4.548 L 15.686 4.548 L 15.686 6.858 Z M 15.686 3.276 L 16.638 3.276 C 17.01 3.276 17.294 3.205 17.49 3.063 C 17.686 2.92 17.784 2.703 17.784 2.411 C 17.784 2.093 17.693 1.855 17.51 1.699 C 17.328 1.543 17.051 1.465 16.679 1.465 L 15.686 1.465 L 15.686 3.276 Z M 8.877 6.858 L 8.877 0.142 L 10.519 0.142 L 10.519 6.858 Z M 9.698 4.467 L 9.698 3.124 L 13.104 3.124 L 13.104 4.467 Z M 9.698 1.516 L 9.698 0.142 L 13.448 0.142 L 13.448 1.516 Z" fill="rgb(0,0,0)"></path><path d="M 6.673 5.258 C 6.673 6.143 5.959 6.86 5.078 6.86 L 1.596 6.86 C 0.716 6.86 0.002 6.143 0.002 5.258 L 0.002 3.512 C 0.886 4.4 2.086 4.899 3.337 4.899 C 4.588 4.899 5.789 4.4 6.673 3.511 L 6.673 5.258 Z M 0.001 3.512 L 0 3.511 L 0.001 3.51 L 0.001 3.513 Z M 6.674 3.511 L 6.673 3.511 L 6.673 3.51 Z M 6.407 1.861 C 6.554 1.861 6.673 1.981 6.673 2.128 L 6.673 3.51 L 5.03 1.861 Z M 1.643 1.861 L 0.002 3.51 L 0.002 2.128 C 0.002 1.981 0.121 1.861 0.267 1.861 L 1.643 1.861 Z M 5.03 1.861 L 1.643 1.861 L 3.337 0.161 Z" fill="rgb(64,212,27)"></path></g></svg>', withExternalLayout: true, children: [/* @__PURE__ */ _jsxs7(SVG, { className: "framer-wnk5gx", layoutDependency, layoutId: "contentNAVBAR__aaA4tuwIc", requiresOverflowVisible: false, svg: '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 52.123 7" overflow="visible"><path d="M 47.957 4.955 L 47.957 3.632 L 49.204 3.632 C 49.616 3.632 49.924 3.551 50.126 3.388 C 50.329 3.219 50.43 2.94 50.43 2.554 C 50.43 2.187 50.336 1.916 50.147 1.74 C 49.964 1.557 49.684 1.465 49.305 1.465 L 47.957 1.465 L 47.957 0.142 L 49.397 0.142 C 49.782 0.142 50.14 0.19 50.471 0.285 C 50.802 0.373 51.089 0.516 51.332 0.712 C 51.582 0.909 51.775 1.156 51.91 1.455 C 52.052 1.754 52.123 2.113 52.123 2.533 C 52.123 3.069 52.002 3.517 51.758 3.876 C 51.522 4.236 51.177 4.507 50.724 4.69 C 50.272 4.867 49.718 4.955 49.062 4.955 Z M 46.731 6.857 L 46.731 0.143 L 48.373 0.143 L 48.373 6.858 L 46.731 6.858 Z M 44.266 6.858 L 44.266 0.142 L 45.918 0.142 L 45.918 6.858 Z M 41.816 6.858 L 41.816 0.142 L 43.458 0.142 L 43.458 6.858 Z M 37.812 6.858 L 37.812 0.142 L 39.454 0.142 L 39.454 6.858 Z M 39.038 4.172 L 39.038 2.788 L 42.677 2.788 L 42.677 4.172 Z M 34.508 7 C 34.035 7 33.619 6.946 33.261 6.837 C 32.91 6.729 32.616 6.573 32.379 6.369 C 32.147 6.172 31.966 5.92 31.852 5.637 C 31.744 5.345 31.697 5.023 31.71 4.67 L 33.231 4.334 C 33.244 4.646 33.308 4.901 33.423 5.097 C 33.541 5.284 33.71 5.432 33.91 5.525 C 34.113 5.613 34.339 5.657 34.589 5.657 C 34.792 5.657 34.971 5.633 35.126 5.586 C 35.282 5.531 35.403 5.46 35.491 5.372 C 35.586 5.277 35.633 5.169 35.633 5.047 C 35.633 4.884 35.572 4.751 35.451 4.65 C 35.329 4.541 35.16 4.45 34.944 4.375 C 34.707 4.292 34.467 4.217 34.224 4.151 C 33.932 4.069 33.641 3.981 33.352 3.887 C 33.079 3.79 32.818 3.664 32.572 3.51 C 32.338 3.363 32.14 3.165 31.994 2.93 C 31.852 2.693 31.781 2.398 31.781 2.045 C 31.781 1.611 31.889 1.241 32.106 0.936 C 32.329 0.631 32.633 0.4 33.018 0.244 C 33.41 0.082 33.856 0 34.356 0 C 34.883 0 35.353 0.092 35.765 0.275 C 36.177 0.451 36.495 0.712 36.718 1.058 C 36.94 1.404 37.028 1.828 36.981 2.33 L 35.481 2.574 C 35.488 2.371 35.467 2.191 35.42 2.035 C 35.373 1.879 35.298 1.747 35.197 1.638 C 35.103 1.53 34.981 1.448 34.832 1.394 C 34.684 1.333 34.508 1.302 34.305 1.302 C 34.096 1.302 33.92 1.33 33.778 1.384 C 33.643 1.438 33.538 1.513 33.464 1.608 C 33.396 1.702 33.361 1.817 33.363 1.933 C 33.363 2.076 33.417 2.194 33.525 2.289 C 33.633 2.384 33.788 2.469 33.991 2.544 C 34.194 2.611 34.434 2.683 34.711 2.757 C 35.004 2.839 35.295 2.931 35.582 3.032 C 35.872 3.123 36.148 3.253 36.403 3.419 C 36.649 3.57 36.854 3.78 37.001 4.029 C 37.157 4.28 37.234 4.599 37.234 4.985 C 37.234 5.433 37.116 5.806 36.88 6.105 C 36.65 6.403 36.329 6.627 35.917 6.776 C 35.511 6.926 35.042 7 34.508 7 Z M 26.479 6.858 L 26.479 0.142 L 28.121 0.142 L 28.121 6.858 Z M 27.705 6.858 L 27.705 5.484 L 31.263 5.484 L 31.263 6.858 Z M 27.705 4.09 L 27.705 2.859 L 30.797 2.859 L 30.797 4.09 Z M 27.705 1.516 L 27.705 0.142 L 31.263 0.142 L 31.263 1.516 Z M 18.144 6.858 L 18.144 0.142 L 20.607 0.142 L 21.975 4.914 L 21.995 4.914 L 23.333 0.142 L 25.665 0.142 L 25.665 6.858 L 24.144 6.858 L 24.144 1.801 L 24.124 1.801 L 22.614 6.858 L 21.174 6.858 L 19.684 1.801 L 19.664 1.801 L 19.664 6.858 Z M 11.097 6.858 L 13.337 0.142 L 15.466 0.142 L 17.696 6.858 L 15.922 6.858 L 14.422 1.475 L 14.361 1.475 L 12.851 6.858 Z M 12.364 5.667 L 12.364 4.507 L 16.632 4.507 L 16.632 5.667 Z M 5.167 6.858 L 5.167 0.142 L 7.944 0.142 C 8.241 0.142 8.522 0.17 8.785 0.224 C 9.056 0.271 9.299 0.346 9.515 0.448 C 9.738 0.549 9.931 0.678 10.093 0.834 C 10.256 0.992 10.384 1.183 10.468 1.394 C 10.556 1.604 10.6 1.845 10.6 2.116 C 10.6 2.327 10.562 2.527 10.488 2.717 C 10.421 2.9 10.309 3.066 10.154 3.215 C 10.005 3.364 9.809 3.49 9.566 3.592 C 9.329 3.687 9.045 3.754 8.714 3.795 L 8.714 3.876 C 9.147 3.897 9.481 3.982 9.718 4.131 C 9.954 4.28 10.13 4.47 10.245 4.701 C 10.369 4.931 10.461 5.178 10.518 5.433 L 10.873 6.858 L 9.059 6.858 L 8.806 5.525 C 8.765 5.294 8.701 5.108 8.613 4.965 C 8.532 4.823 8.414 4.718 8.258 4.65 C 8.103 4.582 7.897 4.548 7.64 4.548 L 6.809 4.548 L 6.809 6.858 Z M 6.809 3.276 L 7.761 3.276 C 8.133 3.276 8.417 3.205 8.613 3.063 C 8.809 2.92 8.907 2.703 8.907 2.411 C 8.907 2.093 8.816 1.855 8.633 1.699 C 8.451 1.543 8.174 1.465 7.802 1.465 L 6.809 1.465 L 6.809 3.276 Z M 0 6.858 L 0 0.142 L 1.642 0.142 L 1.642 6.858 Z M 0.821 4.467 L 0.821 3.124 L 4.227 3.124 L 4.227 4.467 Z M 0.821 1.516 L 0.821 0.142 L 4.571 0.142 L 4.571 1.516 Z" fill="rgb(0,0,0)"></path></svg>', withExternalLayout: true, children: [/* @__PURE__ */ _jsx17(SVG, { className: "framer-1qv3pw", layoutDependency, layoutId: "contentNAVBAR__bJLKN413m", requiresOverflowVisible: false, svg: '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 4.166 4.812" overflow="visible"><path d="M 0 4.812 L 0 3.49 L 1.247 3.49 C 1.659 3.49 1.966 3.408 2.169 3.246 C 2.372 3.076 2.473 2.798 2.473 2.411 C 2.473 2.045 2.379 1.774 2.189 1.597 C 2.007 1.414 1.727 1.323 1.348 1.323 L 0 1.323 L 0 0 L 1.439 0 C 1.824 0 2.183 0.048 2.514 0.142 C 2.845 0.231 3.132 0.373 3.375 0.57 C 3.625 0.766 3.818 1.014 3.953 1.312 C 4.095 1.611 4.166 1.97 4.166 2.391 C 4.166 2.927 4.044 3.375 3.801 3.734 C 3.565 4.094 3.22 4.365 2.767 4.548 C 2.314 4.724 1.76 4.812 1.105 4.812 Z" fill="transparent"></path></svg>', withExternalLayout: true }), /* @__PURE__ */ _jsx17(SVG, { className: "framer-1oyhy3g", layoutDependency, layoutId: "contentNAVBAR__razXpsy3j", requiresOverflowVisible: false, svg: '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 1.642 6.715" overflow="visible"><path d="M 0 6.715 L 0 0 L 1.642 0 L 1.642 6.715 L 0 6.715 Z" fill="transparent"></path></svg>', withExternalLayout: true }), /* @__PURE__ */ _jsx17(SVG, { className: "framer-zhdych", layoutDependency, layoutId: "contentNAVBAR__NHkAkiHbG", requiresOverflowVisible: false, svg: '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 1.652 6.715" overflow="visible"><path d="M 0 6.715 L 0 0 L 1.652 0 L 1.652 6.715 Z" fill="transparent"></path></svg>', withExternalLayout: true }), /* @__PURE__ */ _jsx17(SVG, { className: "framer-1tgqpfl", layoutDependency, layoutId: "contentNAVBAR__eAsJgxYzY", requiresOverflowVisible: false, svg: '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 1.642 6.715" overflow="visible"><path d="M 0 6.715 L 0 0 L 1.642 0 L 1.642 6.715 Z" fill="transparent"></path></svg>', withExternalLayout: true }), /* @__PURE__ */ _jsx17(SVG, { className: "framer-16wkrwm", layoutDependency, layoutId: "contentNAVBAR__aror3vyM6", requiresOverflowVisible: false, svg: '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 1.642 6.715" overflow="visible"><path d="M 0 6.715 L 0 0 L 1.642 0 L 1.642 6.715 Z" fill="transparent"></path></svg>', withExternalLayout: true }), /* @__PURE__ */ _jsx17(SVG, { className: "framer-dbcf63", layoutDependency, layoutId: "contentNAVBAR__PenSh6mMb", requiresOverflowVisible: false, svg: '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 3.639 1.384" overflow="visible"><path d="M 0 1.384 L 0 0 L 3.639 0 L 3.639 1.384 Z" fill="transparent"></path></svg>', withExternalLayout: true }), /* @__PURE__ */ _jsx17(SVG, { className: "framer-h4zafe", layoutDependency, layoutId: "contentNAVBAR__Kpqk8Bilp", requiresOverflowVisible: false, svg: '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 5.526 7" overflow="visible"><path d="M 2.8 7 C 2.327 7 1.911 6.946 1.553 6.837 C 1.202 6.729 0.908 6.573 0.671 6.369 C 0.439 6.172 0.258 5.92 0.144 5.637 C 0.036 5.345 -0.011 5.023 0.002 4.67 L 1.523 4.334 C 1.536 4.646 1.6 4.901 1.715 5.097 C 1.833 5.284 2.002 5.432 2.202 5.525 C 2.405 5.613 2.631 5.657 2.881 5.657 C 3.084 5.657 3.263 5.633 3.418 5.586 C 3.574 5.531 3.695 5.46 3.783 5.372 C 3.878 5.277 3.925 5.169 3.925 5.047 C 3.925 4.884 3.864 4.751 3.743 4.65 C 3.621 4.541 3.452 4.45 3.236 4.375 C 2.999 4.292 2.759 4.217 2.516 4.151 C 2.224 4.069 1.933 3.981 1.644 3.887 C 1.371 3.79 1.11 3.664 0.864 3.51 C 0.63 3.363 0.432 3.165 0.286 2.93 C 0.144 2.693 0.073 2.398 0.073 2.045 C 0.073 1.611 0.181 1.241 0.398 0.936 C 0.621 0.631 0.925 0.4 1.31 0.244 C 1.702 0.082 2.148 0 2.648 0 C 3.175 0 3.644 0.092 4.057 0.275 C 4.469 0.451 4.786 0.712 5.009 1.058 C 5.232 1.404 5.32 1.828 5.273 2.33 L 3.773 2.574 C 3.78 2.371 3.759 2.191 3.712 2.035 C 3.665 1.879 3.59 1.747 3.489 1.638 C 3.394 1.53 3.273 1.448 3.124 1.394 C 2.976 1.333 2.8 1.302 2.597 1.302 C 2.388 1.302 2.212 1.33 2.07 1.384 C 1.935 1.438 1.83 1.513 1.756 1.608 C 1.688 1.702 1.653 1.817 1.654 1.933 C 1.654 2.076 1.709 2.194 1.817 2.289 C 1.925 2.384 2.08 2.469 2.283 2.544 C 2.486 2.611 2.725 2.683 3.003 2.757 C 3.296 2.839 3.587 2.931 3.874 3.032 C 4.164 3.123 4.44 3.253 4.695 3.419 C 4.941 3.57 5.146 3.78 5.293 4.029 C 5.449 4.28 5.526 4.599 5.526 4.985 C 5.526 5.433 5.408 5.806 5.172 6.105 C 4.942 6.403 4.621 6.627 4.209 6.776 C 3.803 6.926 3.334 7 2.8 7 Z" fill="transparent"></path></svg>', withExternalLayout: true }), /* @__PURE__ */ _jsx17(SVG, { className: "framer-1obu94e", layoutDependency, layoutId: "contentNAVBAR__zFNAGJzDl", requiresOverflowVisible: false, svg: '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 1.642 6.715" overflow="visible"><path d="M 0 6.715 L 0 0 L 1.642 0 L 1.642 6.715 Z" fill="transparent"></path></svg>', withExternalLayout: true }), /* @__PURE__ */ _jsx17(SVG, { className: "framer-k37omh", layoutDependency, layoutId: "contentNAVBAR__Ogxjg46WD", requiresOverflowVisible: false, svg: '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 3.558 1.374" overflow="visible"><path d="M 0 1.374 L 0 0 L 3.558 0 L 3.558 1.374 Z" fill="transparent"></path></svg>', withExternalLayout: true }), /* @__PURE__ */ _jsx17(SVG, { className: "framer-5c1bje", layoutDependency, layoutId: "contentNAVBAR__MQ1XMr1H6", requiresOverflowVisible: false, svg: '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 3.092 1.231" overflow="visible"><path d="M 0 1.231 L 0 0 L 3.092 0 L 3.092 1.231 Z" fill="transparent"></path></svg>', withExternalLayout: true }), /* @__PURE__ */ _jsx17(SVG, { className: "framer-1u1grab", layoutDependency, layoutId: "contentNAVBAR__sNg1qhz1N", requiresOverflowVisible: false, svg: '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 3.558 1.374" overflow="visible"><path d="M 0 1.374 L 0 0 L 3.558 0 L 3.558 1.374 Z" fill="transparent"></path></svg>', withExternalLayout: true }), /* @__PURE__ */ _jsx17(SVG, { className: "framer-1aqol5v", layoutDependency, layoutId: "contentNAVBAR__cFiIDov4p", requiresOverflowVisible: false, svg: '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 7.521 6.715" overflow="visible"><path d="M 0 6.715 L 0 0 L 2.463 0 L 3.831 4.772 L 3.852 4.772 L 5.19 0 L 7.521 0 L 7.521 6.715 L 6 6.715 L 6 1.658 L 5.98 1.658 L 4.47 6.715 L 3.031 6.715 L 1.541 1.658 L 1.52 1.658 L 1.52 6.715 Z" fill="transparent"></path></svg>', withExternalLayout: true }), /* @__PURE__ */ _jsx17(SVG, { className: "framer-1m7xi0p", layoutDependency, layoutId: "contentNAVBAR__e0TQk5QHe", requiresOverflowVisible: false, svg: '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 6.599 6.715" overflow="visible"><path d="M 0 6.715 L 2.24 0 L 4.369 0 L 6.599 6.715 L 4.825 6.715 L 3.325 1.333 L 3.264 1.333 L 1.753 6.715 Z" fill="transparent"></path></svg>', withExternalLayout: true }), /* @__PURE__ */ _jsx17(SVG, { className: "framer-fn24q3", layoutDependency, layoutId: "contentNAVBAR__fZshb_Bbl", requiresOverflowVisible: false, svg: '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 4.267 1.16" overflow="visible"><path d="M 0 1.16 L 0 0 L 4.267 0 L 4.267 1.16 Z" fill="transparent"></path></svg>', withExternalLayout: true }), /* @__PURE__ */ _jsx17(SVG, { className: "framer-qt0z67", layoutDependency, layoutId: "contentNAVBAR__cM3DHCLiQ", requiresOverflowVisible: false, svg: '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 5.707 6.715" overflow="visible"><path d="M 0 6.715 L 0 0 L 2.777 0 C 3.075 0 3.355 0.027 3.619 0.081 C 3.889 0.129 4.132 0.203 4.348 0.305 C 4.571 0.407 4.764 0.536 4.926 0.692 C 5.089 0.85 5.217 1.04 5.301 1.251 C 5.389 1.462 5.433 1.703 5.433 1.974 C 5.433 2.184 5.396 2.384 5.321 2.574 C 5.254 2.757 5.142 2.923 4.987 3.073 C 4.838 3.222 4.642 3.347 4.399 3.449 C 4.163 3.544 3.879 3.612 3.548 3.653 L 3.548 3.734 C 3.98 3.754 4.315 3.839 4.551 3.988 C 4.788 4.138 4.963 4.328 5.078 4.558 C 5.202 4.789 5.294 5.035 5.352 5.291 L 5.707 6.715 L 3.892 6.715 L 3.639 5.382 C 3.598 5.152 3.534 4.965 3.446 4.823 C 3.365 4.68 3.247 4.575 3.091 4.507 C 2.936 4.44 2.73 4.406 2.473 4.406 L 1.642 4.406 L 1.642 6.715 Z" fill="transparent"></path></svg>', withExternalLayout: true }), /* @__PURE__ */ _jsx17(SVG, { className: "framer-msv4k7", layoutDependency, layoutId: "contentNAVBAR__eF7DRcte_", requiresOverflowVisible: false, svg: '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 2.098 1.811" overflow="visible"><path d="M 0 1.811 L 0.953 1.811 C 1.325 1.811 1.608 1.74 1.804 1.597 C 2 1.455 2.098 1.238 2.098 0.946 C 2.098 0.627 2.007 0.39 1.824 0.234 C 1.642 0.078 1.365 0 0.993 0 L 0 0 L 0 1.811 Z" fill="transparent"></path></svg>', withExternalLayout: true }), /* @__PURE__ */ _jsx17(SVG, { className: "framer-1rrq731", layoutDependency, layoutId: "contentNAVBAR__QMsq5KeTb", requiresOverflowVisible: false, svg: '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 1.642 6.715" overflow="visible"><path d="M 0 6.715 L 0 0 L 1.642 0 L 1.642 6.715 Z" fill="transparent"></path></svg>', withExternalLayout: true }), /* @__PURE__ */ _jsx17(SVG, { className: "framer-1aa6vsk", layoutDependency, layoutId: "contentNAVBAR__RjfgMkYbX", requiresOverflowVisible: false, svg: '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 3.406 1.343" overflow="visible"><path d="M 0 1.343 L 0 0 L 3.406 0 L 3.406 1.343 Z" fill="transparent"></path></svg>', withExternalLayout: true }), /* @__PURE__ */ _jsx17(SVG, { className: "framer-rfuxf6", layoutDependency, layoutId: "contentNAVBAR__G1W7rHD34", requiresOverflowVisible: false, svg: '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 3.75 1.374" overflow="visible"><path d="M 0 1.374 L 0 0 L 3.75 0 L 3.75 1.374 Z" fill="transparent"></path></svg>', withExternalLayout: true })] }), /* @__PURE__ */ _jsxs7(SVG, { className: "framer-9ypvph", layoutDependency, layoutId: "contentNAVBAR__IkiLcFGw_", requiresOverflowVisible: false, svg: '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 6.674 6.699" overflow="visible"><path d="M 6.673 5.098 C 6.673 5.982 5.959 6.699 5.078 6.699 L 1.596 6.699 C 0.716 6.699 0.002 5.982 0.002 5.098 L 0.002 3.352 C 0.886 4.24 2.086 4.738 3.337 4.738 C 4.588 4.738 5.789 4.239 6.673 3.351 L 6.673 5.098 Z M 0.001 3.352 L 0 3.351 L 0.001 3.349 L 0.001 3.352 Z M 6.674 3.351 L 6.673 3.351 L 6.673 3.35 Z M 6.407 1.701 C 6.554 1.701 6.673 1.82 6.673 1.967 L 6.673 3.35 L 5.03 1.701 Z M 1.643 1.701 L 0.002 3.349 L 0.002 1.967 C 0.002 1.82 0.121 1.701 0.267 1.701 L 1.643 1.701 Z M 5.03 1.701 L 1.643 1.701 L 3.337 0 Z" fill="rgb(64,212,27)"></path></svg>', withExternalLayout: true, children: [/* @__PURE__ */ _jsx17(SVG, { className: "framer-1bwc2bh", layoutDependency, layoutId: "contentNAVBAR__jVkTs9wff", requiresOverflowVisible: false, svg: '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 6.672 3.348" overflow="visible"><path d="M 6.672 1.747 C 6.672 2.631 5.957 3.348 5.076 3.348 L 1.595 3.348 C 0.714 3.348 0 2.631 0 1.747 L 0 0.001 C 0.885 0.889 2.084 1.387 3.335 1.388 C 4.587 1.388 5.787 0.888 6.672 0 L 6.672 1.747 Z" fill="transparent"></path></svg>', withExternalLayout: true }), /* @__PURE__ */ _jsx17(SVG, { className: "framer-p5ejtx", layoutDependency, layoutId: "contentNAVBAR__NcHxVGC62", requiresOverflowVisible: false, svg: '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 1 1" overflow="visible"><path d="M 0.001 0.003 L 0 0.002 L 0.001 0 L 0.001 0.003 Z" fill="transparent"></path></svg>', withExternalLayout: true }), /* @__PURE__ */ _jsx17(SVG, { className: "framer-ph4iho", layoutDependency, layoutId: "contentNAVBAR__Ed9ZQmn9P", requiresOverflowVisible: false, svg: '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 1 1" overflow="visible"><path d="M 0 0.001 L 0 0.001 L 0 0 Z" fill="transparent"></path></svg>', withExternalLayout: true }), /* @__PURE__ */ _jsx17(SVG, { className: "framer-ckjcp2", layoutDependency, layoutId: "contentNAVBAR__mQPbeyk3b", requiresOverflowVisible: false, svg: '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 1.643 1.649" overflow="visible"><path d="M 1.377 0 C 1.524 0 1.643 0.119 1.643 0.267 L 1.643 1.649 L 0 0 Z" fill="transparent"></path></svg>', withExternalLayout: true }), /* @__PURE__ */ _jsx17(SVG, { className: "framer-jk22rq", layoutDependency, layoutId: "contentNAVBAR__zQsjB4yH4", requiresOverflowVisible: false, svg: '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 1.642 1.649" overflow="visible"><path d="M 1.642 0 L 0 1.649 L 0 0.267 C 0 0.119 0.119 0 0.266 0 L 1.642 0 Z" fill="transparent"></path></svg>', withExternalLayout: true }), /* @__PURE__ */ _jsx17(SVG, { className: "framer-14x091", layoutDependency, layoutId: "contentNAVBAR__BBcSmJfaY", requiresOverflowVisible: false, svg: '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 3.387 1.701" overflow="visible"><path d="M 3.387 1.701 L 0 1.701 L 1.693 0 Z" fill="transparent"></path></svg>', withExternalLayout: true })] })] })] })] }) }) }) });
});
var css = ["@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }", ".framer-4axim.framer-vlpx12, .framer-4axim .framer-vlpx12 { display: block; }", ".framer-4axim.framer-1dx2m24 { align-content: center; align-items: center; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: center; min-height: 180px; min-width: 235px; overflow: hidden; padding: 15px; position: relative; width: 100%; will-change: var(--framer-will-change-override, transform); }", ".framer-4axim .framer-qgxcaq { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 6px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 100%; }", ".framer-4axim .framer-1nubdde { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 5px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 100%; }", ".framer-4axim .framer-ezi7fp { height: 16px; position: relative; width: 16px; }", ".framer-4axim .framer-stwm1e { height: 16px; left: 0px; position: absolute; top: 0px; width: 16px; }", ".framer-4axim .framer-197lgmt { height: 14px; left: 3px; position: absolute; top: 2px; width: 11px; }", ".framer-4axim .framer-1y3tsak { height: 14px; left: 0px; position: absolute; top: 0px; width: 11px; }", ".framer-4axim .framer-1saqngk { height: 3px; left: 4px; position: absolute; top: 8px; width: 3px; }", ".framer-4axim .framer-5chj6a { height: 4px; left: 4px; position: absolute; top: 2px; width: 4px; }", ".framer-4axim .framer-1daoptz { flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }", ".framer-4axim .framer-la1ndd { flex: none; height: auto; max-width: 250px; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }", ".framer-4axim .framer-1q02xf5 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 100%; }", ".framer-4axim .framer-bbg7j7 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: 30px; justify-content: center; overflow: hidden; padding: 0px; position: relative; text-decoration: none; width: 100%; will-change: var(--framer-will-change-override, transform); }", ".framer-4axim .framer-1wdwxz3 { flex: none; height: auto; position: relative; white-space: pre; width: auto; }", ".framer-4axim .framer-1as0hep { height: 7px; position: relative; width: 61px; }", ".framer-4axim .framer-wnk5gx { height: 7px; left: 9px; position: absolute; top: 0px; width: 52px; }", ".framer-4axim .framer-1qv3pw { height: 5px; left: 48px; position: absolute; top: 0px; width: 4px; }", ".framer-4axim .framer-1oyhy3g { height: 7px; left: 47px; position: absolute; top: 0px; width: 2px; }", ".framer-4axim .framer-zhdych { height: 7px; left: 45px; position: absolute; top: 0px; width: 2px; }", ".framer-4axim .framer-1tgqpfl { height: 7px; left: 42px; position: absolute; top: 0px; width: 2px; }", ".framer-4axim .framer-16wkrwm { height: 7px; left: 38px; position: absolute; top: 0px; width: 2px; }", ".framer-4axim .framer-dbcf63 { height: 2px; left: 39px; position: absolute; top: 3px; width: 4px; }", ".framer-4axim .framer-h4zafe { height: 7px; left: 32px; position: absolute; top: 0px; width: 6px; }", ".framer-4axim .framer-1obu94e { height: 7px; left: 27px; position: absolute; top: 0px; width: 2px; }", ".framer-4axim .framer-k37omh { height: 2px; left: 28px; position: absolute; top: 6px; width: 4px; }", ".framer-4axim .framer-5c1bje { height: 1px; left: 28px; position: absolute; top: 3px; width: 3px; }", ".framer-4axim .framer-1u1grab { height: 2px; left: 28px; position: absolute; top: 0px; width: 4px; }", ".framer-4axim .framer-1aqol5v { height: 7px; left: 18px; position: absolute; top: 0px; width: 8px; }", ".framer-4axim .framer-1m7xi0p { height: 7px; left: 11px; position: absolute; top: 0px; width: 7px; }", ".framer-4axim .framer-fn24q3 { height: 1px; left: 13px; position: absolute; top: 5px; width: 5px; }", ".framer-4axim .framer-qt0z67 { height: 7px; left: 5px; position: absolute; top: 0px; width: 6px; }", ".framer-4axim .framer-msv4k7 { height: 2px; left: 7px; position: absolute; top: 2px; width: 2px; }", ".framer-4axim .framer-1rrq731 { height: 7px; left: 0px; position: absolute; top: 0px; width: 2px; }", ".framer-4axim .framer-1aa6vsk { height: 2px; left: 1px; position: absolute; top: 3px; width: 4px; }", ".framer-4axim .framer-rfuxf6 { height: 2px; left: 1px; position: absolute; top: 0px; width: 4px; }", ".framer-4axim .framer-9ypvph { height: 7px; left: 0px; position: absolute; top: 0px; width: 7px; }", ".framer-4axim .framer-1bwc2bh { height: 4px; left: 0px; position: absolute; top: 4px; width: 7px; }", ".framer-4axim .framer-p5ejtx { height: 1px; left: 0px; position: absolute; top: 4px; width: 1px; }", ".framer-4axim .framer-ph4iho { height: 1px; left: 7px; position: absolute; top: 4px; width: 1px; }", ".framer-4axim .framer-ckjcp2 { height: 2px; left: 5px; position: absolute; top: 2px; width: 2px; }", ".framer-4axim .framer-jk22rq { height: 2px; left: 0px; position: absolute; top: 2px; width: 2px; }", ".framer-4axim .framer-14x091 { height: 2px; left: 2px; position: absolute; top: 0px; width: 4px; }", '.framer-4axim[data-border="true"]::after, .framer-4axim [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }'];
var FramerZrUsU8aFu = withCSS3(Component, css, "framer-4axim");
var ZrUsU8aFu_default = FramerZrUsU8aFu;
FramerZrUsU8aFu.displayName = "Upgrade Banner";
FramerZrUsU8aFu.defaultProps = { height: 194, width: 235 };
var variationAxes = [{ defaultValue: 96, maxValue: 96, minValue: 12, name: "Optical size", tag: "opsz" }, { defaultValue: 800, maxValue: 800, minValue: 200, name: "Weight", tag: "wght" }, { defaultValue: 100, maxValue: 100, minValue: 75, name: "Width", tag: "wdth" }];
addFonts(FramerZrUsU8aFu, [{ explicitInter: true, fonts: [{ cssFamilyName: "Bricolage Grotesque Variable", source: "google", style: "normal", uiFamilyName: "Bricolage Grotesque", url: "https://fonts.gstatic.com/s/bricolagegrotesque/v9/3y996as8bTXq_nANBjzKo3IeZx8z6up5H-qHGN6NLPo.woff2", variationAxes, weight: "400" }, { cssFamilyName: "DM Sans", source: "google", style: "normal", uiFamilyName: "DM Sans", url: "https://fonts.gstatic.com/s/dmsans/v17/rP2tp2ywxg089UriI5-g4vlH9VoD8CmcqZG40F9JadbnoEwAopxhS2f3ZGMZpg.woff2", weight: "400" }, { cssFamilyName: "Bricolage Grotesque", source: "google", style: "normal", uiFamilyName: "Bricolage Grotesque", url: "https://fonts.gstatic.com/s/bricolagegrotesque/v9/3y9U6as8bTXq_nANBjzKo3IeZx8z6up5BeSl5jBNz_19PpbpMXuECpwUxJBOm_OJWiaaD30YfKfjZZoLvZvlyMgvs-wJDtw.woff2", weight: "800" }] }], { supportsExplicitInterCodegen: true });

// http-url:https://framerusercontent.com/modules/wEMK1SRSZFOatw3ciue6/Mh5gfZSiwcKuPx8zPH0Q/Cart_product_list.js
init_Framer_utils();
init_Framer_utils();

// http-url:https://framerusercontent.com/modules/biKipS1zWpT4tZ0cZhyk/1l8XdClJld0xwptzsD73/UseCurrentLocation.js
import { jsx as _jsx18 } from "react/jsx-runtime";
import { useRouter, useCurrentRouteId } from "./_framer-runtime.js";
var useCurrentLocation = (params) => {
  const { navigate, routes } = useRouter();
  const currentRouteId = useCurrentRouteId();
  const currentLocation = routes?.[currentRouteId]?.path;
  const setCurrentLocation = (pathWithHash) => {
    const [path, hash] = pathWithHash.split("#");
    const routeID = Object.entries(routes)?.find(([, value]) => value?.path === path)?.[0];
    if (routeID) {
      navigate(routeID, hash);
    } else if (!params?.strict) {
      __dai_window.location.assign(path);
    }
  };
  return [currentLocation, setCurrentLocation];
};

// http-url:https://framerusercontent.com/modules/wEMK1SRSZFOatw3ciue6/Mh5gfZSiwcKuPx8zPH0Q/Cart_product_list.js
function CartProductListInner(props) {
  const hasCartListItem = props.cartListItem && props.cartListItem.length > 0;
  const hasEmptyState = props.emptyState && props.emptyState.length > 0;
  const { cart, isLoading, error } = useCart();
  const { isFree } = useLicenseContext();
  const isInFramerPreview = useIsInFramerPreview();
  const isOnFramerCanvas = isOnFramerCanvasFn();
  const [, setCurrentLocation] = useCurrentLocation();
  const cartItems = cart?.lines?.edges || [];
  const cartLineVariantIds = cartItems.map((edge) => edge.node.merchandise.id);
  const { bundleProductsByVariantId } = useBundleProductsByVariantIds(cartLineVariantIds);
  const missingProps = [];
  if (!hasCartListItem) {
    missingProps.push("Cart List Item");
  }
  if (!hasEmptyState) {
    missingProps.push("Empty State");
  }
  if (missingProps.length > 0) {
    return /* @__PURE__ */ _jsx19(MissingPropsWarning, { missingProps });
  }
  if (isLoading) {
    return /* @__PURE__ */ _jsx19(EmptyState, { emptyState: props.emptyState });
  }
  if (error) {
    return /* @__PURE__ */ _jsx19(ErrorState, { error });
  }
  const handleProductClick = (event, item) => {
    if (!props.collectionRoute) {
      return;
    }
    const target = event.target;
    const isClickableOrInButton = target.tagName === "BUTTON" || target.closest("button") !== null || target.tagName === "INPUT" || target.closest("input") !== null || target.tagName === "A" || target.closest("a") !== null;
    if (isClickableOrInButton) {
      return;
    }
    if (!props.collectionRoute) {
      return;
    }
    const productHandle = item.merchandise.product.handle;
    const url = `${props.collectionRoute}/${productHandle}`;
    document.dispatchEvent(new CustomEvent(CLOSE_CART_EVENT));
    setCurrentLocation(url);
  };
  return /* @__PURE__ */ _jsxs8(_Fragment5, { children: [!props.scrollbar && /* @__PURE__ */ _jsx19("style", { children: NO_SCROLL_BAR_STYLE }), /* @__PURE__ */ _jsxs8("div", { className: "frameship-cart-product-list", style: { width: "100%", height: "100%", display: "flex", flexDirection: "column", gap: props.gap, overflowY: "auto" }, children: [isFree && !isInFramerPreview && !isOnFramerCanvas && /* @__PURE__ */ _jsx19(ZrUsU8aFu_default, { style: { width: "100%", minWidth: "100%" } }), cartItems.length === 0 && /* @__PURE__ */ _jsx19(EmptyState, { emptyState: props.emptyState }), cartItems.length > 0 && /* @__PURE__ */ _jsx19(_Fragment5, { children: cartItems.map(({ node: item }, index) => /* @__PURE__ */ _jsxs8("div", { onClick: (event) => handleProductClick(event, item), children: [/* @__PURE__ */ _jsx19(CartListItemMapper, { item, cartListItem: props.cartListItem, bundleProductsByVariantId }), props.divider.show && index < cartItems.length - 1 && /* @__PURE__ */ _jsx19(Divider, { divider: props.divider, marginTop: props.gap })] }, item.id)) })] })] });
}
function CartListItemMapper({ item, cartListItem, bundleProductsByVariantId }) {
  const bundleProducts = bundleProductsByVariantId[item.merchandise.id] || [];
  const bundleProductsForLine = bundleProducts.map((bundleProduct) => ({ ...bundleProduct, totalQuantity: bundleProduct.quantity * item.quantity }));
  return /* @__PURE__ */ _jsx19(_Fragment5, { children: Children.map(cartListItem, (child) => {
    if (/* @__PURE__ */ isValidElement(child)) {
      const sellingPlanAllocation = item.sellingPlanAllocation;
      const isSubscription = !!sellingPlanAllocation;
      const sellingPlanName = sellingPlanAllocation?.sellingPlan?.name || "";
      const deliveryFrequency = sellingPlanAllocation?.sellingPlan?.options?.[0]?.value;
      const unitPrice = sellingPlanAllocation?.priceAdjustments?.[0]?.perDeliveryPrice?.amount || item.merchandise.price.amount;
      const itemData = { imageUrl: item.merchandise.image?.url || "", imageAlt: item.merchandise.image?.altText || "", productTitle: item.merchandise.product.title || "", productVariantTitle: item.merchandise.title.replace("Default Title", "") || "", productSubtotal: Number(Number(unitPrice) * item.quantity).toFixed(2) || "", productCurrency: item.merchandise.price.currencyCode || "", lineId: item.id, quantity: item.quantity, sellingPlanName, isSubscription, deliveryFrequency, bundleProducts: bundleProductsForLine.length > 0 ? JSON.stringify(bundleProductsForLine) : "" };
      if (ENV.ENVIRONMENT.production === "framer") {
        return mapItemDataToFramerChild(itemData, child);
      }
      return /* @__PURE__ */ cloneElement(child, itemData);
    }
    return child;
  }) });
}
function Divider({ divider, marginTop }) {
  return /* @__PURE__ */ _jsx19("div", { style: { width: "100%", height: divider.height, backgroundColor: divider.color, marginTop } });
}
function EmptyState({ emptyState }) {
  return /* @__PURE__ */ _jsx19("div", { style: { width: "100%", height: "100%", display: "flex", justifyContent: "center", alignItems: "center" }, children: Children.map(emptyState, (child) => {
    if (/* @__PURE__ */ isValidElement(child)) {
      return /* @__PURE__ */ cloneElement(child, { style: { ...child.props.style, width: "100%", height: "100%" } });
    }
    return child;
  }) });
}
function ErrorState({ error }) {
  return /* @__PURE__ */ _jsxs8("div", { style: { width: "100%", display: "flex", flexDirection: "column", gap: "4px", borderRadius: "4px", border: "2px solid #FF4D4D", padding: "12px 16px", backgroundColor: "#FF4D4D10", boxSizing: "border-box", fontSize: "14px", lineHeight: "20px" }, children: [/* @__PURE__ */ _jsxs8("div", { style: { display: "flex", gap: "8px", alignItems: "center" }, children: [/* @__PURE__ */ _jsx19(WarningSvg, { style: { width: "20px", height: "20px", color: "#FF4D4D" } }), /* @__PURE__ */ _jsx19("p", { style: { margin: 0, fontWeight: "600" }, children: "Cart Error" })] }), /* @__PURE__ */ _jsxs8("p", { style: { margin: 0 }, children: [error.message, " Please try again later."] })] });
}
function mapItemDataToFramerChild(itemData, child) {
  const nestedChild = child.props?.children?.props?.children;
  const propertyControls = nestedChild?.type?.propertyControls;
  if (!propertyControls || !nestedChild) {
    return /* @__PURE__ */ cloneElement(child, itemData);
  }
  const framerProps = {};
  Object.entries(propertyControls).forEach(([propId, control]) => {
    const controlTitle = control.title;
    switch (controlTitle) {
      case "Image Url":
        framerProps[propId] = itemData.imageUrl;
        break;
      case "Image Alt":
        framerProps[propId] = itemData.imageAlt;
        break;
      case "Product Title":
        framerProps[propId] = itemData.productTitle;
        break;
      case "Product Variant Title":
        framerProps[propId] = itemData.productVariantTitle;
        break;
      case "Product Subtotal":
        framerProps[propId] = itemData.productSubtotal;
        break;
      case "Product Currency":
        framerProps[propId] = itemData.productCurrency;
        break;
      case "Line Id":
        framerProps[propId] = itemData.lineId;
        break;
      case "Quantity":
        framerProps[propId] = itemData.quantity;
        break;
      case "Selling Plan Name":
        framerProps[propId] = itemData.sellingPlanName;
        break;
      case "Delivery Frequency":
        framerProps[propId] = itemData.deliveryFrequency || "";
        break;
      case "Bundle Products":
        framerProps[propId] = itemData.bundleProducts;
        break;
    }
  });
  if (nestedChild.props.layoutId) {
    framerProps.layoutId = `${nestedChild.props.layoutId}-${itemData.lineId}`;
  }
  if (nestedChild.props.id) {
    framerProps.id = `${nestedChild.props.id}-${itemData.lineId}`;
  }
  const updatedNestedChild = /* @__PURE__ */ cloneElement(nestedChild, framerProps);
  const middleChild = child.props.children;
  const middleProps = { children: updatedNestedChild };
  if (middleChild?.props?.layoutId) {
    middleProps.layoutId = `${middleChild.props.layoutId}-${itemData.lineId}`;
  }
  if (middleChild?.props?.id) {
    middleProps.id = `${middleChild.props.id}-${itemData.lineId}`;
  }
  const updatedMiddleChild = /* @__PURE__ */ cloneElement(middleChild, middleProps);
  const updatedChild = /* @__PURE__ */ cloneElement(child, { children: updatedMiddleChild, style: { ...child.props?.style || {}, width: "100%" } });
  return updatedChild;
}
var NO_SCROLL_BAR_STYLE = `
.frameship-cart-product-list::-webkit-scrollbar {
  display: none;
}
.frameship-cart-product-list {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
`;
function CartProductList(props) {
  const queryClient = getQueryClient();
  return /* @__PURE__ */ _jsx19(et, { client: queryClient, children: /* @__PURE__ */ _jsx19(LicenseProvider, { children: /* @__PURE__ */ _jsx19(CartProductListInner, { ...props }) }) });
}
addPropertyControls5(CartProductList, { cartListItem: { type: ControlType9.ComponentInstance, description: "Connect this to a *Cart List Item* component." }, emptyState: { type: ControlType9.ComponentInstance, description: "Connect this to a *Empty State* component." }, gap: { type: ControlType9.Number, defaultValue: 20, min: 0, step: 1, unit: "px", description: "The gap between each cart item" }, divider: { type: ControlType9.Object, controls: { show: { type: ControlType9.Boolean, defaultValue: false }, color: { type: ControlType9.Color, defaultValue: SHARED_COLORS.backgroundMuted }, height: { type: ControlType9.Number, defaultValue: 1, min: 0, unit: "px", description: "A divider line is added between each cart item" } }, defaultValue: { show: false, color: SHARED_COLORS.backgroundMuted, height: 1 } }, scrollbar: { type: ControlType9.Boolean, title: "Scroll Bar", defaultValue: false, enabledTitle: "Show", disabledTitle: "Hide" }, collectionRoute: { type: ControlType9.Link, title: "Collection Route", description: "The route to the collection of products (CMS Index Page). Get it from Pages tab in the left sidebar. E.g. /products" }, ...SUPPORT_CONTROL });
var variationAxes2 = [{ defaultValue: 96, maxValue: 96, minValue: 12, name: "Optical size", tag: "opsz" }, { defaultValue: 800, maxValue: 800, minValue: 200, name: "Weight", tag: "wght" }, { defaultValue: 100, maxValue: 100, minValue: 75, name: "Width", tag: "wdth" }];
addFonts2(
  CartProductList,
  [{ explicitInter: true, fonts: [{ cssFamilyName: "Bricolage Grotesque Variable", source: "google", style: "normal", uiFamilyName: "Bricolage Grotesque", url: "https://fonts.gstatic.com/s/bricolagegrotesque/v9/3y996as8bTXq_nANBjzKo3IeZx8z6up5H-qHGN6NLPo.woff2", variationAxes: variationAxes2, weight: "400" }, { cssFamilyName: "DM Sans", source: "google", style: "normal", uiFamilyName: "DM Sans", url: "https://fonts.gstatic.com/s/dmsans/v17/rP2tp2ywxg089UriI5-g4vlH9VoD8CmcqZG40F9JadbnoEwAopxhS2f3ZGMZpg.woff2", weight: "400" }, { cssFamilyName: "Bricolage Grotesque", source: "google", style: "normal", uiFamilyName: "Bricolage Grotesque", url: "https://fonts.gstatic.com/s/bricolagegrotesque/v9/3y9U6as8bTXq_nANBjzKo3IeZx8z6up5BeSl5jBNz_19PpbpMXuECpwUxJBOm_OJWiaaD30YfKfjZZoLvZvlyMgvs-wJDtw.woff2", weight: "800" }] }],
  // @ts-expect-error - supportsExplicitInterCodegen is not a valid option in this Framer npm version
  { supportsExplicitInterCodegen: true }
);
CartProductList.displayName = "Cart Product List";

// http-url:https://framerusercontent.com/modules/Rsiqd09xIuUMVCEJqrzP/zy2QEXuHPwGdMubcAJZe/a45QyXXVv.js
import { fontStore } from "./_framer-runtime.js";
fontStore.loadFonts(["FS;Poppins-regular", "FS;Poppins-bold", "FS;Poppins-bold italic", "FS;Poppins-italic"]);
var fonts = [{ explicitInter: true, fonts: [{ cssFamilyName: "Poppins", source: "fontshare", style: "normal", uiFamilyName: "Poppins", url: "https://framerusercontent.com/third-party-assets/fontshare/wf/NC2MP33RO4WQTSTEEAWBJLAEXNCNEQVF/7F4U3COKLHQH4WUH3AXPC7N4UELEWJQN/JMWNCAGBH3TLANIVQPVABVAVNV5QERTH.woff2", weight: "400" }, { cssFamilyName: "Poppins", source: "fontshare", style: "normal", uiFamilyName: "Poppins", url: "https://framerusercontent.com/third-party-assets/fontshare/wf/EOHGWBZYYKO6R4PWP4S2B3FFWHHBEZN6/UWQLMF4AFWLXCJQCFV3WRVYC77KZXPRB/FYG6OCH7XOLUUSZTIZE65ATBZWF623O4.woff2", weight: "700" }, { cssFamilyName: "Poppins", source: "fontshare", style: "italic", uiFamilyName: "Poppins", url: "https://framerusercontent.com/third-party-assets/fontshare/wf/JQL34MORONR7D7BXOVTX3KBGJGEJQ5BJ/CKUZVY5SFANCFAT7FS3MP6ZL4BMEWCJE/NOLRWF3JBJ434MILPG5RB6R2B4HGRSZB.woff2", weight: "700" }, { cssFamilyName: "Poppins", source: "fontshare", style: "italic", uiFamilyName: "Poppins", url: "https://framerusercontent.com/third-party-assets/fontshare/wf/7LLTLAW3NRWOADG4II2JGKZC6OSEMBQC/EYFXWX77PEMPU645EAWOTG22E375GULW/SSNNTU67MMJH4CSWT443B4KJ7OB4WFHF.woff2", weight: "400" }] }];
var css2 = [`.framer-o0eW0 .framer-styles-preset-1jaskim:not(.rich-text-wrapper), .framer-o0eW0 .framer-styles-preset-1jaskim.rich-text-wrapper p { --framer-font-family: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-family-bold: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-family-bold-italic: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-family-italic: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 16px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 400; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 400; --framer-letter-spacing: -0.02em; --framer-line-height: 1.6em; --framer-paragraph-spacing: 16px; --framer-text-alignment: left; --framer-text-color: #666666; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; }`, `@media (max-width: 1199px) and (min-width: 768px) { .framer-o0eW0 .framer-styles-preset-1jaskim:not(.rich-text-wrapper), .framer-o0eW0 .framer-styles-preset-1jaskim.rich-text-wrapper p { --framer-font-family: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-family-bold: "Geist", "Geist Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 16px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-variation-axes: normal; --framer-font-weight: 400; --framer-font-weight-bold: 700; --framer-letter-spacing: -0.02em; --framer-line-height: 1.3em; --framer-paragraph-spacing: 16px; --framer-text-alignment: left; --framer-text-color: #666666; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`, `@media (max-width: 767px) and (min-width: 0px) { .framer-o0eW0 .framer-styles-preset-1jaskim:not(.rich-text-wrapper), .framer-o0eW0 .framer-styles-preset-1jaskim.rich-text-wrapper p { --framer-font-family: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-family-bold: "Geist", "Geist Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 16px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-variation-axes: normal; --framer-font-weight: 400; --framer-font-weight-bold: 700; --framer-letter-spacing: -0.02em; --framer-line-height: 1.3em; --framer-paragraph-spacing: 16px; --framer-text-alignment: left; --framer-text-color: #666666; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`, `@media (max-width: -1px) and (min-width: 0px) { .framer-o0eW0 .framer-styles-preset-1jaskim:not(.rich-text-wrapper), .framer-o0eW0 .framer-styles-preset-1jaskim.rich-text-wrapper p { --framer-font-family: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-family-bold: "Geist", "Geist Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 14px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-variation-axes: normal; --framer-font-weight: 400; --framer-font-weight-bold: 700; --framer-letter-spacing: -0.02em; --framer-line-height: 1.3em; --framer-paragraph-spacing: 16px; --framer-text-alignment: left; --framer-text-color: #666666; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`];
var className = "framer-o0eW0";

// http-url:https://framerusercontent.com/modules/sEKywFvI5dL1G1HMTX4T/75l93Uv7LW1If2s5oJlt/oHcapGxU6.js
import { fontStore as fontStore2 } from "./_framer-runtime.js";
fontStore2.loadFonts(["FS;Poppins-medium", "FS;Poppins-bold", "FS;Poppins-bold italic", "FS;Poppins-medium italic"]);
var fonts2 = [{ explicitInter: true, fonts: [{ cssFamilyName: "Poppins", source: "fontshare", style: "normal", uiFamilyName: "Poppins", url: "https://framerusercontent.com/third-party-assets/fontshare/wf/K4RHKGAGLQZBXEZQT2O2AGSLKJF2E4YC/JRUTXNFPWLFGIEVSSEYOW7EP7TYM3V6A/UCDYLFFGLZRGCFY5GYDYM5LDB52BAR5M.woff2", weight: "500" }, { cssFamilyName: "Poppins", source: "fontshare", style: "normal", uiFamilyName: "Poppins", url: "https://framerusercontent.com/third-party-assets/fontshare/wf/EOHGWBZYYKO6R4PWP4S2B3FFWHHBEZN6/UWQLMF4AFWLXCJQCFV3WRVYC77KZXPRB/FYG6OCH7XOLUUSZTIZE65ATBZWF623O4.woff2", weight: "700" }, { cssFamilyName: "Poppins", source: "fontshare", style: "italic", uiFamilyName: "Poppins", url: "https://framerusercontent.com/third-party-assets/fontshare/wf/JQL34MORONR7D7BXOVTX3KBGJGEJQ5BJ/CKUZVY5SFANCFAT7FS3MP6ZL4BMEWCJE/NOLRWF3JBJ434MILPG5RB6R2B4HGRSZB.woff2", weight: "700" }, { cssFamilyName: "Poppins", source: "fontshare", style: "italic", uiFamilyName: "Poppins", url: "https://framerusercontent.com/third-party-assets/fontshare/wf/4HH4RITHYMRL7VREMN2WV2L6LQZKPRWE/ZWMGJ4LKTJ4NT5NKCHS5WLI6CRRRO2SE/OFRM3ATAEVJKZWGG6S4JN4P6SBPN2BLD.woff2", weight: "500" }] }];
var css3 = [`.framer-GrbuG .framer-styles-preset-os5gy0:not(.rich-text-wrapper), .framer-GrbuG .framer-styles-preset-os5gy0.rich-text-wrapper p { --framer-font-family: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-family-bold: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-family-bold-italic: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-family-italic: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 16px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 500; --framer-letter-spacing: -0.02em; --framer-line-height: 1.6em; --framer-paragraph-spacing: 16px; --framer-text-alignment: left; --framer-text-color: #666666; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; }`, `@media (max-width: 1199px) and (min-width: 768px) { .framer-GrbuG .framer-styles-preset-os5gy0:not(.rich-text-wrapper), .framer-GrbuG .framer-styles-preset-os5gy0.rich-text-wrapper p { --framer-font-family: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-family-bold: "Geist", "Geist Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 16px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-letter-spacing: -0.02em; --framer-line-height: 1.6em; --framer-paragraph-spacing: 16px; --framer-text-alignment: left; --framer-text-color: #666666; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`, `@media (max-width: 767px) and (min-width: 0px) { .framer-GrbuG .framer-styles-preset-os5gy0:not(.rich-text-wrapper), .framer-GrbuG .framer-styles-preset-os5gy0.rich-text-wrapper p { --framer-font-family: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-family-bold: "Geist", "Geist Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 16px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-letter-spacing: -0.02em; --framer-line-height: 1.6em; --framer-paragraph-spacing: 16px; --framer-text-alignment: left; --framer-text-color: #666666; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`, `@media (max-width: -1px) and (min-width: 0px) { .framer-GrbuG .framer-styles-preset-os5gy0:not(.rich-text-wrapper), .framer-GrbuG .framer-styles-preset-os5gy0.rich-text-wrapper p { --framer-font-family: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-family-bold: "Geist", "Geist Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 14px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-letter-spacing: -0.02em; --framer-line-height: 1.6em; --framer-paragraph-spacing: 16px; --framer-text-alignment: left; --framer-text-color: #666666; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`];
var className2 = "framer-GrbuG";

// http-url:https://framerusercontent.com/modules/PfHMF9cAGb4yF5awCilH/JMQgOG4wZfU5gIIXQwrb/oqWrvQVZS.js
import { fontStore as fontStore3 } from "./_framer-runtime.js";
fontStore3.loadFonts(["FS;Poppins-medium", "FS;Poppins-bold", "FS;Poppins-bold italic", "FS;Poppins-medium italic"]);
var fonts3 = [{ explicitInter: true, fonts: [{ cssFamilyName: "Poppins", source: "fontshare", style: "normal", uiFamilyName: "Poppins", url: "https://framerusercontent.com/third-party-assets/fontshare/wf/K4RHKGAGLQZBXEZQT2O2AGSLKJF2E4YC/JRUTXNFPWLFGIEVSSEYOW7EP7TYM3V6A/UCDYLFFGLZRGCFY5GYDYM5LDB52BAR5M.woff2", weight: "500" }, { cssFamilyName: "Poppins", source: "fontshare", style: "normal", uiFamilyName: "Poppins", url: "https://framerusercontent.com/third-party-assets/fontshare/wf/EOHGWBZYYKO6R4PWP4S2B3FFWHHBEZN6/UWQLMF4AFWLXCJQCFV3WRVYC77KZXPRB/FYG6OCH7XOLUUSZTIZE65ATBZWF623O4.woff2", weight: "700" }, { cssFamilyName: "Poppins", source: "fontshare", style: "italic", uiFamilyName: "Poppins", url: "https://framerusercontent.com/third-party-assets/fontshare/wf/JQL34MORONR7D7BXOVTX3KBGJGEJQ5BJ/CKUZVY5SFANCFAT7FS3MP6ZL4BMEWCJE/NOLRWF3JBJ434MILPG5RB6R2B4HGRSZB.woff2", weight: "700" }, { cssFamilyName: "Poppins", source: "fontshare", style: "italic", uiFamilyName: "Poppins", url: "https://framerusercontent.com/third-party-assets/fontshare/wf/4HH4RITHYMRL7VREMN2WV2L6LQZKPRWE/ZWMGJ4LKTJ4NT5NKCHS5WLI6CRRRO2SE/OFRM3ATAEVJKZWGG6S4JN4P6SBPN2BLD.woff2", weight: "500" }] }];
var css4 = [`.framer-ELwQ6 .framer-styles-preset-8po0z1:not(.rich-text-wrapper), .framer-ELwQ6 .framer-styles-preset-8po0z1.rich-text-wrapper p { --framer-font-family: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-family-bold: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-family-bold-italic: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-family-italic: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 18px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 500; --framer-letter-spacing: -0.02em; --framer-line-height: 1.6em; --framer-paragraph-spacing: 16px; --framer-text-alignment: left; --framer-text-color: #333333; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; }`, `@media (max-width: 1199px) and (min-width: 768px) { .framer-ELwQ6 .framer-styles-preset-8po0z1:not(.rich-text-wrapper), .framer-ELwQ6 .framer-styles-preset-8po0z1.rich-text-wrapper p { --framer-font-family: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-family-bold: "Geist", "Geist Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 18px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-letter-spacing: -0.02em; --framer-line-height: 1.3em; --framer-paragraph-spacing: 16px; --framer-text-alignment: left; --framer-text-color: #333333; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`, `@media (max-width: 767px) and (min-width: 0px) { .framer-ELwQ6 .framer-styles-preset-8po0z1:not(.rich-text-wrapper), .framer-ELwQ6 .framer-styles-preset-8po0z1.rich-text-wrapper p { --framer-font-family: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-family-bold: "Geist", "Geist Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 16px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-letter-spacing: -0.02em; --framer-line-height: 1.3em; --framer-paragraph-spacing: 16px; --framer-text-alignment: left; --framer-text-color: #333333; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`, `@media (max-width: -1px) and (min-width: 0px) { .framer-ELwQ6 .framer-styles-preset-8po0z1:not(.rich-text-wrapper), .framer-ELwQ6 .framer-styles-preset-8po0z1.rich-text-wrapper p { --framer-font-family: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-family-bold: "Geist", "Geist Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 16px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-letter-spacing: -0.02em; --framer-line-height: 1.3em; --framer-paragraph-spacing: 16px; --framer-text-alignment: left; --framer-text-color: #333333; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`];
var className3 = "framer-ELwQ6";

// http-url:https://framerusercontent.com/modules/ho79RqArn9U3i3oLUeVH/mfevoIXMWKh4CxoJ1gBn/zqkJWEVJT.js
import { jsx as _jsx27, jsxs as _jsxs9 } from "react/jsx-runtime";
import { addFonts as addFonts3, addPropertyControls as addPropertyControls10, ComponentViewportProvider, ControlType as ControlType16, cx as cx2, getFonts, RichText as RichText2, SmartComponentScopedContainer, useComponentViewport as useComponentViewport2, useLocaleInfo as useLocaleInfo2, useVariantState as useVariantState2, withCSS as withCSS5 } from "./_framer-runtime.js";
import { LayoutGroup as LayoutGroup2, motion as motion4, MotionConfigContext as MotionConfigContext2 } from "framer-motion";
import * as React4 from "react";
import { useRef as useRef5 } from "react";

// http-url:https://framerusercontent.com/modules/CzCV8XLmF4NsbjhhT6di/ONdL5QXsvqsNEkYbiQJ1/Cart_list_item_subtotal.js
import { jsx as _jsx20, Fragment as _Fragment6 } from "react/jsx-runtime";
import { addPropertyControls as addPropertyControls6, ControlType as ControlType11 } from "./_framer-runtime.js";

// http-url:https://framerusercontent.com/modules/br9bXgadWgfJaD0swwuT/jUc9YNpAtX8KUoSpiBD2/Shared_text_decoration_props.js
import { ControlType as ControlType10 } from "./_framer-runtime.js";
var TextDecorationControls = { decoration: { type: ControlType10.Enum, title: "Decoration", options: ["none", "underline", "line-through"], optionTitles: ["None", "Underline", "Strikethrough"], defaultValue: "none" } };

// http-url:https://framerusercontent.com/modules/3QrZAq5uElJQ8m88NKWY/5xJkuuHwMm3iKqkoNzBk/Subscriptions_utils.js
function formatDeliveryFrequencyShorthand(frequency) {
  const normalized = frequency.toLowerCase().trim();
  const numberMatch = normalized.match(/^(\d+)\s*/);
  const number = numberMatch ? numberMatch[1] : "";
  const text = normalized.replace(/^\d+\s*/, "").trim();
  const unitMap = { day: "d", days: "d", daily: "d", week: "w", weeks: "w", weekly: "w", month: "m", months: "m", monthly: "m", year: "y", years: "y", yearly: "y" };
  const shorthand = unitMap[text] || text;
  return number ? `${number}${shorthand}` : shorthand;
}

// http-url:https://framerusercontent.com/modules/CzCV8XLmF4NsbjhhT6di/ONdL5QXsvqsNEkYbiQJ1/Cart_list_item_subtotal.js
function CartListItemSubtotal(props) {
  const style = { ...props.font, color: props.color, textDecoration: props.decoration === "none" ? "none" : props.decoration };
  const formattedPrice = formatCurrency({ amount: Number(props.subtotal), currencyCode: props.currencyCode, options: props.currencyFormat });
  let content = formattedPrice;
  if (props.deliveryFrequency && props.deliveryFrequency !== "") {
    const shorthand = formatDeliveryFrequencyShorthand(props.deliveryFrequency);
    const suffix = `/${shorthand}`;
    content = `${formattedPrice}${suffix}`;
  }
  return /* @__PURE__ */ _jsx20(_Fragment6, { children: renderWithTag(props.tag, content, style) });
}
addPropertyControls6(CartListItemSubtotal, { subtotal: { type: ControlType11.Number, title: "Subtotal", defaultValue: 0, description: "Connect this to a *Product Subtotal* variable from Cart List Item component" }, currencyCode: { type: ControlType11.String, title: "Currency Code", defaultValue: "USD", description: "Connect this to a *Product Currency* variable from Cart List Item component" }, deliveryFrequency: { type: ControlType11.String, title: "Delivery Frequency", defaultValue: "", description: "Connect this to a *Delivery Frequency* variable from Cart List Item component. Will append /month or /year to the price." }, font: { type: ControlType11.Font, title: "Font", controls: "extended", defaultFontType: "sans-serif" }, color: { type: ControlType11.Color, title: "Color", defaultValue: SHARED_COLORS.foreground }, ...overrideControlDefaults(CurrencyFormatControls, { "currencyFormat.hidden": false }), ...TagPropertyControls, ...TextDecorationControls, ...SUPPORT_CONTROL });
CartListItemSubtotal.displayName = "Cart List Item Subtotal";

// http-url:https://framerusercontent.com/modules/th0jSp3HeOJvYPA882Rd/hJ2U41saaM6622P73TmU/Cart_remove_product_button.js
import { jsx as _jsx21 } from "react/jsx-runtime";
import { addPropertyControls as addPropertyControls7, ControlType as ControlType12 } from "./_framer-runtime.js";
function CartRemoveProductButtonContent(props) {
  const { removeLine } = useCart();
  const handleRemoveProduct = () => {
    removeLine(props.lineId);
  };
  if (props.buttonType === "custom") {
    return /* @__PURE__ */ _jsx21(CustomButtonWrapper, { onClick: handleRemoveProduct, customButtonSize: props.customButtonSize, disabledButton: props.customButtonDisabled?.[0], children: props.customButton });
  }
  return /* @__PURE__ */ _jsx21(PresetButton, { onClick: handleRemoveProduct, font: props.presetButtonStyle.font, leftIcon: props.leftIcon?.[0] ?? /* @__PURE__ */ _jsx21(CloseSvg, { style: { width: "20px", height: "20px" } }), rightIcon: props.rightIcon?.[0], text: props.text, presetButtonStyle: props.presetButtonStyle });
}
function CartRemoveProductButton(props) {
  return /* @__PURE__ */ _jsx21(QueryClientWrapper, { children: /* @__PURE__ */ _jsx21(CartRemoveProductButtonContent, { ...props }) });
}
addPropertyControls7(CartRemoveProductButton, { lineId: { type: ControlType12.String, description: "Connect this to a *Line Id* variable from Cart List Item component" }, ...CustomButtonControls, ...PresetSecondaryButtonStyleControls, ...overrideControlDefaults(PresetButtonContentControls, { text: "" }), ...SUPPORT_CONTROL });
CartRemoveProductButton.displayName = "Remove Product from Cart Button";

// http-url:https://framerusercontent.com/modules/umhPoCJ6IEOUsQhC88gA/cNKdG6y4w9l4qjVeFanP/Cart_product_image.js
import { jsx as _jsx22 } from "react/jsx-runtime";
import { addPropertyControls as addPropertyControls8, ControlType as ControlType13 } from "./_framer-runtime.js";

// http-url:https://framerusercontent.com/modules/KV16nQZJzK2PakIJS3ds/mMwI0Z7Bn85AP14ADxu9/Shared_images.js
var SHARED_IMAGES = { defaultProductImage: "https://framerusercontent.com/images/sFKjyv5OwGE92YZ3xS9WwreFGQ.webp", defaultProductBundleImage1: "https://framerusercontent.com/images/snSeXEa7LUq2PApQHiAp0AEK9A.webp", defaultProductBundleImage2: "https://framerusercontent.com/images/Bg1fLvrV6AtLNlbTE9c15oMxaE.webp" };

// http-url:https://framerusercontent.com/modules/umhPoCJ6IEOUsQhC88gA/cNKdG6y4w9l4qjVeFanP/Cart_product_image.js
addPropertyControls8(CartProductImage, {
  image: { type: ControlType13.String, title: "Image URL", defaultValue: SHARED_IMAGES.defaultProductImage, description: "Connect this to a *Image Url* variable from Cart List Item component" },
  alt: { type: ControlType13.String, title: "Alt Text", defaultValue: "Cart Product Image", description: "Connect this to a *Image Alt* variable from Cart List Item component" },
  objectFit: { title: "Image Fit", type: ControlType13.Enum, options: ["fill", "fit", "stretch"], optionTitles: ["Fill", "Fit", "Stretch"], defaultValue: "fill" },
  border: {
    // @ts-expect-error - Border is not a valid control type in this Framer npm version
    type: ControlType13.Border,
    title: "Border",
    optional: true
  },
  borderRadius: {
    // @ts-expect-error - BorderRadius is not a valid control type in this Framer npm version
    type: ControlType13.BorderRadius,
    title: "Border Radius",
    defaultValue: "6px"
  },
  backgroundColor: { type: ControlType13.Color, title: "Background", defaultValue: "#FFFFFF", optional: true },
  // @ts-expect-error - needHelp not in props type
  needHelp: { ...SUPPORT_CONTROL.needHelp, description: "This component is meant to be used *only in the Cart List Item component.*" }
});
function CartProductImage(props) {
  if (!props.image || props.image === "")
    return /* @__PURE__ */ _jsx22("div", { style: { width: "100%", height: "100%", background: "repeating-linear-gradient(135deg, #eaeaea 0 16px, #fafafa 16px 32px)" } });
  return /* @__PURE__ */ _jsx22("img", { src: props.image, alt: props.alt, loading: "lazy", style: { width: "100%", height: "100%", objectFit: getObjectFit(props.objectFit), borderRadius: props.borderRadius, border: typeof props.border === "string" ? props.border : void 0, borderWidth: typeof props.border === "object" ? props.border.borderWidth : void 0, borderStyle: typeof props.border === "object" ? props.border.borderStyle : void 0, borderColor: typeof props.border === "object" ? props.border.borderColor : void 0, backgroundColor: props.backgroundColor } });
}
function getObjectFit(objectFit) {
  if (objectFit === "fill")
    return "cover";
  if (objectFit === "fit")
    return "contain";
  if (objectFit === "stretch")
    return "fill";
  return "cover";
}
CartProductImage.displayName = "Cart Product Image";

// http-url:https://framerusercontent.com/modules/wN7TJYKLX3uECaqP2vef/YHIOrlHiyXwSobPMQGVv/Cart_quantity_input.js
import { jsx as _jsx26 } from "react/jsx-runtime";
import { addPropertyControls as addPropertyControls9, ControlType as ControlType15 } from "./_framer-runtime.js";
import { useMemo as useMemo3, useState as useState4, useEffect as useEffect6 } from "react";

// http-url:https://framerusercontent.com/modules/CgNesoEVhclZxcf3DGoV/KiFqdjKmxFukmUMhyMDX/Plus.js
import { jsx as _jsx23 } from "react/jsx-runtime";
function PlusSvg({ style }) {
  return /* @__PURE__ */ _jsx23("svg", { xmlns: "http://www.w3.org/2000/svg", width: "32", height: "32", fill: "currentColor", viewBox: "0 0 256 256", style, children: /* @__PURE__ */ _jsx23("path", { d: "M228,128a12,12,0,0,1-12,12H140v76a12,12,0,0,1-24,0V140H40a12,12,0,0,1,0-24h76V40a12,12,0,0,1,24,0v76h76A12,12,0,0,1,228,128Z" }) });
}

// http-url:https://framerusercontent.com/modules/rg6FA2ZzLed1GXAPqbZS/mzbz3S2bGl9kzIhDyRAM/Minus.js
import { jsx as _jsx24 } from "react/jsx-runtime";
function MinusSvg({ style }) {
  return /* @__PURE__ */ _jsx24("svg", { xmlns: "http://www.w3.org/2000/svg", width: "32", height: "32", fill: "currentColor", viewBox: "0 0 256 256", style, children: /* @__PURE__ */ _jsx24("path", { d: "M228,128a12,12,0,0,1-12,12H40a12,12,0,0,1,0-24H216A12,12,0,0,1,228,128Z" }) });
}

// http-url:https://framerusercontent.com/modules/8tTWwqu9i87Vk9zESDn0/jLTB1STPCM3FZ9dtVImL/Input.js
import { jsx as _jsx25 } from "react/jsx-runtime";
import { forwardRef as forwardRef2 } from "react";
import { ControlType as ControlType14, withCSS as withCSS4 } from "./_framer-runtime.js";
var InputComponent = /* @__PURE__ */ forwardRef2((props, ref) => {
  const { inputStyle: inputStyleProp, placeholder = InputContentControlsDefaultValues.placeholder, type = InputContentControlsDefaultValues.inputType, disabled = InputContentControlsDefaultValues.disabled, onChange, value, ...restProps } = props;
  const inputStyle = { ...InputStyleControlsDefaultValues.inputStyle, ...inputStyleProp || {} };
  const font = { ...InputStyleControlsDefaultValues.inputStyle.font, ...inputStyleProp?.font || {} };
  const handleChange = (event) => {
    if (onChange) {
      onChange(event);
    }
  };
  const combinedStyle = {
    // Default input styles
    fontFamily: "inherit",
    fontSize: "16px",
    lineHeight: "1.4",
    width: "100%",
    height: "100%",
    boxSizing: "border-box",
    textAlign: "center",
    // Apply input style controls
    ...mapInputControlsToStyle({ inputStyle }),
    // Override with font prop if provided
    ...font
  };
  if (inputStyle?.focusOutlineColor) {
    combinedStyle["--focus-outline-color"] = inputStyle.focusOutlineColor;
  }
  return /* @__PURE__ */ _jsx25("input", { id: "frameship-input", ref, type, placeholder, disabled, value, onChange: handleChange, style: combinedStyle, ...restProps });
});
function mapInputControlsToStyle(controls) {
  if (!controls)
    return {};
  const style = { width: "100%", boxSizing: "border-box" };
  if (controls.inputStyle?.padding) {
    style.padding = controls.inputStyle.padding;
  }
  if (typeof controls.inputStyle?.border === "string") {
    style.border = controls.inputStyle.border;
  } else if (controls.inputStyle?.border) {
    const b2 = controls.inputStyle.border;
    if (b2.borderWidth !== void 0)
      style.borderWidth = b2.borderWidth;
    if (b2.borderStyle !== void 0)
      style.borderStyle = b2.borderStyle;
    if (b2.borderColor !== void 0)
      style.borderColor = b2.borderColor;
    if (b2.border !== void 0)
      style.border = b2.border;
    if (b2.borderTopWidth !== void 0)
      style.borderTopWidth = b2.borderTopWidth;
    if (b2.borderRightWidth !== void 0)
      style.borderRightWidth = b2.borderRightWidth;
    if (b2.borderBottomWidth !== void 0)
      style.borderBottomWidth = b2.borderBottomWidth;
    if (b2.borderLeftWidth !== void 0)
      style.borderLeftWidth = b2.borderLeftWidth;
  }
  if (controls.inputStyle?.borderRadius !== void 0) {
    style.borderRadius = controls.inputStyle.borderRadius;
  }
  if (controls.inputStyle?.textColor !== void 0) {
    style.color = controls.inputStyle.textColor;
  }
  if (controls.inputStyle?.backgroundColor !== void 0) {
    style.backgroundColor = controls.inputStyle.backgroundColor;
  }
  if (controls.inputStyle?.textAlign !== void 0) {
    style.textAlign = controls.inputStyle.textAlign;
  }
  return style;
}
var InputStyleControlsDefaultValues = { inputStyle: { padding: "8px 12px 8px 12px", border: { borderWidth: 0, borderStyle: "solid", borderColor: "rgba(0, 0, 0, 0.2)" }, borderRadius: SHARED_STYLES.borderRadius, textColor: SHARED_COLORS.foreground, backgroundColor: SHARED_COLORS.background, focusOutlineColor: SHARED_COLORS.backgroundMuted, font: { fontFamily: "inherit", fontSize: "16px", lineHeight: "1.2" }, textAlign: "center" } };
var InputContentControlsDefaultValues = { placeholder: "", inputType: "text", disabled: false };
var InputStyleControls = { inputStyle: { title: "Input Style", buttonTitle: "Padding, Border, Colors, etc.", type: ControlType14.Object, controls: { padding: {
  // @ts-expect-error - Padding is not a valid control type in this Framer npm version
  type: ControlType14.Padding,
  title: "Padding",
  defaultValue: InputStyleControlsDefaultValues.inputStyle.padding
}, border: {
  // @ts-expect-error - Border is not a valid control type in this Framer npm version
  type: ControlType14.Border,
  title: "Border",
  defaultValue: { borderWidth: InputStyleControlsDefaultValues.inputStyle.border.borderWidth, borderStyle: InputStyleControlsDefaultValues.inputStyle.border.borderStyle, borderColor: InputStyleControlsDefaultValues.inputStyle.border.borderColor }
}, borderRadius: {
  // @ts-expect-error - BorderRadius is not a valid control type in this Framer npm version
  type: ControlType14.BorderRadius,
  title: "Border Radius",
  defaultValue: InputStyleControlsDefaultValues.inputStyle.borderRadius
}, textColor: { title: "Text Color", type: ControlType14.Color, defaultValue: InputStyleControlsDefaultValues.inputStyle.textColor }, backgroundColor: { title: "Background", type: ControlType14.Color, defaultValue: InputStyleControlsDefaultValues.inputStyle.backgroundColor }, focusOutlineColor: { title: "Focus Outline Color", type: ControlType14.Color, defaultValue: InputStyleControlsDefaultValues.inputStyle.focusOutlineColor }, font: { title: "Font", type: ControlType14.Font, controls: "extended", defaultFontType: "sans-serif", defaultValue: InputStyleControlsDefaultValues.inputStyle.font }, textAlign: {
  title: "Text Align",
  type: ControlType14.Enum,
  options: ["left", "center", "right"],
  // optionTitles: ["Left", "Center", "Right"],
  optionIcons: ["align-left", "align-center", "align-right"],
  defaultValue: InputStyleControlsDefaultValues.inputStyle.textAlign,
  displaySegmentedControl: true
} } } };
var InputContentControls = { placeholder: { title: "Placeholder", type: ControlType14.String, defaultValue: InputContentControlsDefaultValues.placeholder }, inputType: { title: "Input Type", type: ControlType14.Enum, options: ["text", "email", "password", "number", "tel", "url"], optionTitles: ["Text", "Email", "Password", "Number", "Phone", "URL"], defaultValue: InputContentControlsDefaultValues.inputType }, disabled: { title: "Disabled", type: ControlType14.Boolean, defaultValue: InputContentControlsDefaultValues.disabled } };
var InputComponentWithCSS = withCSS4(InputComponent, [
  // Hide number input spinner buttons
  `input[type="number"] {
      -webkit-appearance: none;
      -moz-appearance: textfield;
    }`,
  `input[type="number"]::-webkit-outer-spin-button,
     input[type="number"]::-webkit-inner-spin-button {
      -webkit-appearance: none;
      margin: 0;
    }`,
  // Focus outline style
  `#frameship-input:focus, #frameship-input:focus-visible {
      outline: 2px solid var(--focus-outline-color, #007bff);
      outline-offset: 0px;
    }`
], "");
var Input_default = InputComponentWithCSS;
InputComponent.displayName = "Input";

// http-url:https://framerusercontent.com/modules/wN7TJYKLX3uECaqP2vef/YHIOrlHiyXwSobPMQGVv/Cart_quantity_input.js
function CartQuantityInputInner(props) {
  const { cart, updateQuantity } = useCart();
  const line = useMemo3(() => cart?.lines.edges.find((e3) => e3.node.id === props.lineId)?.node, [cart, props.lineId]);
  const productId = line ? extractProductId(line.merchandise.product.id) : "";
  const variantGid = line?.merchandise.id ?? "";
  const { data: inventoryData } = useInventory(productId);
  const inventoryMax = useMemo3(() => {
    const variants = inventoryData?.data?.product?.variants?.edges ?? [];
    const variant = variants.find((v) => extractVariantId(v.node.id) === extractVariantId(variantGid));
    const qty = variant?.node?.quantityAvailable;
    if (qty === null || qty === void 0 || qty === -1)
      return Infinity;
    return qty;
  }, [inventoryData, variantGid]);
  const [inputValue, setInputValue] = useState4(String(props.quantity));
  useEffect6(() => {
    setInputValue(String(props.quantity));
  }, [props.quantity]);
  const ariaLabel = useMemo3(() => {
    if (props.type === "add")
      return "Increase quantity";
    if (props.type === "subtract")
      return "Decrease quantity";
    return "Quantity";
  }, [props.type]);
  const min = props.min ?? 1;
  const max = Math.min(props.max ?? Infinity, inventoryMax);
  const step = props.step ?? 1;
  const handleClickAdd = () => {
    if (props.quantity >= max)
      return;
    updateQuantity(props.lineId, Math.min(max, props.quantity + step));
  };
  const handleClickSubtract = () => {
    if (props.quantity <= min)
      return;
    updateQuantity(props.lineId, Math.max(min, props.quantity - step));
  };
  const handleChangeInput = (e3) => {
    const value = e3.target.value;
    setInputValue(value);
    if (value === "") {
      return;
    }
    const numValue = Number(value);
    if (!Number.isFinite(numValue))
      return;
    if (numValue < 1) {
      return;
    }
    updateQuantity(props.lineId, Math.min(max, Math.floor(numValue)));
  };
  const handleBlurInput = (e3) => {
    const value = e3.target.value;
    const numValue = Number(value);
    if (value === "" || !Number.isFinite(numValue) || numValue < min) {
      updateQuantity(props.lineId, min);
      setInputValue(String(min));
    } else if (numValue > max) {
      updateQuantity(props.lineId, max);
      setInputValue(String(max));
    }
  };
  const addDisabled = props.quantity >= max;
  if (props.type === "add" && props.buttonType === "custom") {
    return /* @__PURE__ */ _jsx26(CustomButtonWrapper, { onClick: handleClickAdd, customButtonSize: props.customButtonSize, disabled: addDisabled, disabledButton: props.customButtonDisabled?.[0], children: props.customButton });
  }
  if (props.type === "add" && props.buttonType === "preset") {
    return /* @__PURE__ */ _jsx26(PresetButton, { onClick: handleClickAdd, font: props.presetButtonStyle.font, leftIcon: props.leftIcon?.[0] ?? /* @__PURE__ */ _jsx26(PlusSvg, { style: { width: "16px", height: "16px" } }), rightIcon: props.rightIcon?.[0], presetButtonStyle: props.presetButtonStyle, disabled: addDisabled });
  }
  if (props.type === "subtract" && props.buttonType === "custom") {
    return /* @__PURE__ */ _jsx26(CustomButtonWrapper, { onClick: handleClickSubtract, customButtonSize: props.customButtonSize, disabledButton: props.customButtonDisabled?.[0], children: props.customButton });
  }
  if (props.type === "subtract" && props.buttonType === "preset") {
    return /* @__PURE__ */ _jsx26(PresetButton, { onClick: handleClickSubtract, font: props.presetButtonStyle.font, leftIcon: props.leftIcon?.[0] ?? /* @__PURE__ */ _jsx26(MinusSvg, { style: { width: "16px", height: "16px" } }), rightIcon: props.rightIcon?.[0], presetButtonStyle: props.presetButtonStyle });
  }
  return /* @__PURE__ */ _jsx26(Input_default, { "aria-label": ariaLabel, type: props.inputType, min: props.min, max: props.max, step: props.step, value: inputValue, onChange: handleChangeInput, onBlur: handleBlurInput, onFocus: (e3) => e3.currentTarget.select(), inputStyle: props.inputStyle });
}
function CartQuantityInput(props) {
  return /* @__PURE__ */ _jsx26(QueryClientWrapper, { children: /* @__PURE__ */ _jsx26(CartQuantityInputInner, { ...props }) });
}
addPropertyControls9(CartQuantityInput, { type: { type: ControlType15.Enum, options: ["subtract", "input", "add"], optionTitles: ["-", "123", "+"], defaultValue: "input", displaySegmentedControl: true }, quantity: { type: ControlType15.Number, defaultValue: 1, min: 1, step: 1, displayStepper: true, description: "Connect this to a *Quantity* variable from Cart List Item component" }, lineId: { type: ControlType15.String, defaultValue: "", description: "Connect this to a *Line Id* variable from Cart List Item component" }, step: { type: ControlType15.Number, defaultValue: 1, min: 1, step: 1, displayStepper: true }, min: { type: ControlType15.Number, defaultValue: 1, min: 1, step: 1, displayStepper: true }, max: { type: ControlType15.Number, defaultValue: 99, min: 1, step: 1, displayStepper: true }, ...overrideControlDefaults(CustomButtonControls, { "buttonType.hidden": (props) => props.type === "input", "customButton.hidden": (props) => props.buttonType === "preset" || props.type === "input", "customButtonSize.hidden": (props) => props.buttonType === "preset" || props.type === "input" }), ...overrideControlDefaults(PresetSecondaryButtonStyleControls, { "presetButtonStyle.hidden": (props) => props.buttonType === "custom" || props.type === "input" }), ...overrideControlDefaults(PresetButtonContentControls, { "leftIcon.hidden": (props) => props.buttonType === "custom" || props.type === "input", "leftIcon.title": "Icon", "rightIcon.hidden": true, "text.hidden": true }), ...overrideControlDefaults(InputStyleControls, { "inputStyle.hidden": (props) => props.type !== "input" }), ...overrideControlDefaults(InputContentControls, { "placeholder.hidden": (props) => props.type !== "input", "inputType.hidden": true, "disabled.hidden": (props) => props.type !== "input" }), ...SUPPORT_CONTROL });
CartQuantityInput.displayName = "Cart Quantity Input";

// http-url:https://framerusercontent.com/modules/ho79RqArn9U3i3oLUeVH/mfevoIXMWKh4CxoJ1gBn/zqkJWEVJT.js
var CartProductImageFonts = getFonts(CartProductImage);
var CartQuantityInputFonts = getFonts(CartQuantityInput);
var CartListItemSubtotalFonts = getFonts(CartListItemSubtotal);
var RemoveProductFromCartButtonFonts = getFonts(CartRemoveProductButton);
var serializationHash2 = "framer-0RXKh";
var variantClassNames2 = { S9wGVF2Zx: "framer-v-1lw36hj" };
var transition12 = { bounce: 0.2, delay: 0, duration: 0.4, type: "spring" };
var Transition2 = ({ value, children }) => {
  const config = React4.useContext(MotionConfigContext2);
  const transition = value ?? config.transition;
  const contextValue = React4.useMemo(() => ({ ...config, transition }), [JSON.stringify(transition)]);
  return /* @__PURE__ */ _jsx27(MotionConfigContext2.Provider, { value: contextValue, children });
};
var Variants2 = motion4.create(React4.Fragment);
var getProps2 = ({ deliveryFrequency, height, id, imageAlt, imageUrl, lineId, productCurrency, productSubtotal, productTitle, productVariantTitle, quantity, sellingPlanName, width, ...props }) => {
  return { ...props, Bymbo9djN: quantity ?? props.Bymbo9djN ?? 1, ePm014j4d: productTitle ?? props.ePm014j4d ?? "Product Title", hBopjUGQO: imageAlt ?? props.hBopjUGQO ?? "Product Alt", ISMHKMS3u: sellingPlanName ?? props.ISMHKMS3u ?? "Subscription Plan Name", KDGMZhb_7: productSubtotal ?? props.KDGMZhb_7 ?? 99, keb4Sytxv: lineId ?? props.keb4Sytxv ?? "123456789", mkKIwAzfX: productVariantTitle ?? props.mkKIwAzfX ?? "Product Variant Title", oeLTCl7xr: deliveryFrequency ?? props.oeLTCl7xr, T02EN5Ncd: productCurrency ?? props.T02EN5Ncd ?? "USD", VO32SQDEf: imageUrl ?? props.VO32SQDEf ?? "https://framerusercontent.com/images/sFKjyv5OwGE92YZ3xS9WwreFGQ.webp" };
};
var createLayoutDependency2 = (props, variants) => {
  if (props.layoutDependency)
    return variants.join("-") + props.layoutDependency;
  return variants.join("-");
};
var Component2 = /* @__PURE__ */ React4.forwardRef(function(props, ref) {
  const fallbackRef = useRef5(null);
  const refBinding = ref ?? fallbackRef;
  const defaultLayoutId = React4.useId();
  const { activeLocale, setLocale } = useLocaleInfo2();
  const componentViewport = useComponentViewport2();
  const { style, className: className5, layoutId, variant, VO32SQDEf, hBopjUGQO, ePm014j4d, mkKIwAzfX, KDGMZhb_7, T02EN5Ncd, keb4Sytxv, Bymbo9djN, ISMHKMS3u, oeLTCl7xr, ...restProps } = getProps2(props);
  const { baseVariant, classNames, clearLoadingGesture, gestureHandlers, gestureVariant, isLoading, setGestureState, setVariant, variants } = useVariantState2({ defaultVariant: "S9wGVF2Zx", ref: refBinding, variant, variantClassNames: variantClassNames2 });
  const layoutDependency = createLayoutDependency2(props, variants);
  const sharedStyleClassNames = [];
  const scopingClassNames = cx2(serializationHash2, ...sharedStyleClassNames);
  return /* @__PURE__ */ _jsx27(LayoutGroup2, { id: layoutId ?? defaultLayoutId, children: /* @__PURE__ */ _jsx27(Variants2, { animate: variants, initial: false, children: /* @__PURE__ */ _jsx27(Transition2, { value: transition12, children: /* @__PURE__ */ _jsxs9(motion4.div, { ...restProps, ...gestureHandlers, className: cx2(scopingClassNames, "framer-1lw36hj", className5, classNames), "data-framer-name": "Cart List Item", layoutDependency, layoutId: "contentNAVBAR__S9wGVF2Zx", ref: refBinding, style: { ...style }, children: [/* @__PURE__ */ _jsx27(motion4.div, { className: "framer-1w3eq9e", "data-framer-name": "Image", layoutDependency, layoutId: "contentNAVBAR__Ra9evzt_n", children: /* @__PURE__ */ _jsx27(ComponentViewportProvider, { children: /* @__PURE__ */ _jsx27(SmartComponentScopedContainer, { className: "framer-1egvmp-container", "data-code-component-plugin-id": "63896a", isAuthoredByUser: true, isModuleExternal: true, layoutDependency, layoutId: "contentNAVBAR__ORxjN01e5-container", nodeId: "ORxjN01e5", rendersWithMotion: true, scopeId: "zqkJWEVJT", children: /* @__PURE__ */ _jsx27(CartProductImage, { alt: hBopjUGQO, backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", height: "100%", id: "ORxjN01e5", image: VO32SQDEf, layoutId: "contentNAVBAR__ORxjN01e5", needHelp: { info: "info" }, objectFit: "fill", style: { height: "100%", width: "100%" }, width: "100%" }) }) }) }), /* @__PURE__ */ _jsxs9(motion4.div, { className: "framer-18ifbdp", "data-framer-name": "Variant Info", layoutDependency, layoutId: "contentNAVBAR__Mg0XOvUdU", children: [/* @__PURE__ */ _jsxs9(motion4.div, { className: "framer-1i04gca", "data-framer-name": "Title & Quantity", layoutDependency, layoutId: "contentNAVBAR__P9pXNbeac", children: [/* @__PURE__ */ _jsxs9(motion4.div, { className: "framer-15a4ozm", "data-framer-name": "Title", layoutDependency, layoutId: "contentNAVBAR__kn20dA3LN", children: [/* @__PURE__ */ _jsx27(RichText2, { __fromCanvasComponent: true, children: /* @__PURE__ */ _jsx27(React4.Fragment, { children: /* @__PURE__ */ _jsx27(motion4.p, { dir: "auto", style: { "--framer-font-size": "14px" }, children: "Product Title" }) }), className: "framer-irgqy6", fonts: ["Inter"], layoutDependency, layoutId: "contentNAVBAR__ClYMdZT4D", text: ePm014j4d, verticalAlignment: "top", withExternalLayout: true }), /* @__PURE__ */ _jsx27(RichText2, { __fromCanvasComponent: true, children: /* @__PURE__ */ _jsx27(React4.Fragment, { children: /* @__PURE__ */ _jsx27(motion4.p, { dir: "auto", style: { "--framer-font-size": "12px" }, children: "Variant" }) }), className: "framer-19frvib", fonts: ["Inter"], layoutDependency, layoutId: "contentNAVBAR__kuvgMJaEJ", style: { "--framer-link-text-color": "rgb(0, 153, 255)", "--framer-link-text-decoration": "underline" }, text: mkKIwAzfX, verticalAlignment: "top", withExternalLayout: true }), /* @__PURE__ */ _jsx27(RichText2, { __fromCanvasComponent: true, children: /* @__PURE__ */ _jsx27(React4.Fragment, { children: /* @__PURE__ */ _jsx27(motion4.p, { dir: "auto", style: { "--framer-font-size": "10px" }, children: "Content" }) }), className: "framer-v5xfq", "data-framer-name": "Selling Plan Name", fonts: ["Inter"], layoutDependency, layoutId: "contentNAVBAR__SnJArk8Fz", style: { "--framer-link-text-color": "rgb(0, 153, 255)", "--framer-link-text-decoration": "underline" }, text: ISMHKMS3u, verticalAlignment: "top", withExternalLayout: true })] }), /* @__PURE__ */ _jsxs9(motion4.div, { className: "framer-lox2ui", "data-framer-name": "Quantity", layoutDependency, layoutId: "contentNAVBAR__FCtR5RcNg", children: [/* @__PURE__ */ _jsx27(ComponentViewportProvider, { children: /* @__PURE__ */ _jsx27(SmartComponentScopedContainer, { className: "framer-m9lafw-container", "data-code-component-plugin-id": "63896a", isAuthoredByUser: true, isModuleExternal: true, layoutDependency, layoutId: "contentNAVBAR__r4ymY3kFf-container", nodeId: "r4ymY3kFf", rendersWithMotion: true, scopeId: "zqkJWEVJT", children: /* @__PURE__ */ _jsx27(CartQuantityInput, { buttonType: "preset", customButton: [], customButtonDisabled: [], customButtonSize: { height: "default", width: "default" }, disabled: false, height: "100%", id: "r4ymY3kFf", inputStyle: { backgroundColor: "rgb(243, 243, 243)", border: { borderColor: "rgba(0, 0, 0, 0.2)", borderStyle: "solid", borderWidth: 0 }, borderRadius: "10px", focusOutlineColor: "rgb(217, 217, 217)", font: { fontFamily: '"Inter", "Inter Placeholder", sans-serif', fontSize: "16px", fontStyle: "normal", fontWeight: 400, letterSpacing: "0em", lineHeight: "1em" }, padding: "8px 12px 8px 12px", textAlign: "center", textColor: "rgb(17, 17, 17)" }, inputType: "text", layoutId: "contentNAVBAR__r4ymY3kFf", leftIcon: [], lineId: keb4Sytxv, max: 99, min: 1, needHelp: { info: "info" }, placeholder: "", presetButtonStyle: { alignItems: "center", backgroundColor: "rgb(243, 243, 243)", border: { borderColor: "rgb(117, 117, 117)", borderStyle: "solid", borderWidth: 0 }, borderRadius: "10px", font: { fontFamily: '"Inter", "Inter Placeholder", sans-serif', fontSize: "16px", fontStyle: "normal", fontWeight: 400, letterSpacing: "0em", lineHeight: "1em" }, gap: 8, hover: { backgroundColor: "rgb(230, 230, 230)", border: { borderColor: "rgb(117, 117, 117)", borderStyle: "solid", borderWidth: 0 }, shadow: "", textColor: "rgb(17, 17, 17)" }, justifyContent: "center", padding: "8px 16px 8px 16px", shadow: "", tapScale: 0.98, textColor: "rgb(17, 17, 17)" }, quantity: Bymbo9djN, rightIcon: [], showDefaultIcon: true, step: 1, style: { height: "100%", width: "100%" }, text: "Button", type: "subtract", width: "100%" }) }) }), /* @__PURE__ */ _jsx27(ComponentViewportProvider, { children: /* @__PURE__ */ _jsx27(SmartComponentScopedContainer, { className: "framer-1uh4eo5-container", "data-code-component-plugin-id": "63896a", isAuthoredByUser: true, isModuleExternal: true, layoutDependency, layoutId: "contentNAVBAR__fkiO0LJWv-container", nodeId: "fkiO0LJWv", rendersWithMotion: true, scopeId: "zqkJWEVJT", children: /* @__PURE__ */ _jsx27(CartQuantityInput, { buttonType: "preset", customButton: [], customButtonDisabled: [], customButtonSize: { height: "default", width: "default" }, disabled: false, height: "100%", id: "fkiO0LJWv", inputStyle: { backgroundColor: "rgb(243, 243, 243)", border: { borderColor: "rgba(0, 0, 0, 0.2)", borderStyle: "solid", borderWidth: 0 }, borderRadius: "10px", focusOutlineColor: "rgb(217, 217, 217)", font: { fontFamily: '"Inter", "Inter Placeholder", sans-serif', fontSize: "16px", fontStyle: "normal", fontWeight: 400, letterSpacing: "0em", lineHeight: "1em" }, padding: "8px 12px 8px 12px", textAlign: "center", textColor: "rgb(17, 17, 17)" }, inputType: "number", layoutId: "contentNAVBAR__fkiO0LJWv", leftIcon: [], lineId: keb4Sytxv, max: 99, min: 1, needHelp: { info: "info" }, placeholder: "", presetButtonStyle: { alignItems: "center", backgroundColor: "rgb(243, 243, 243)", border: { borderColor: "rgb(117, 117, 117)", borderStyle: "solid", borderWidth: 0 }, borderRadius: "10px", font: { fontFamily: '"Inter", "Inter Placeholder", sans-serif', fontSize: "16px", fontStyle: "normal", fontWeight: 400, letterSpacing: "0em", lineHeight: "1em" }, gap: 8, hover: { backgroundColor: "rgb(230, 230, 230)", border: { borderColor: "rgb(117, 117, 117)", borderStyle: "solid", borderWidth: 0 }, shadow: "", textColor: "rgb(17, 17, 17)" }, justifyContent: "center", padding: "8px 16px 8px 16px", shadow: "", tapScale: 0.98, textColor: "rgb(17, 17, 17)" }, quantity: Bymbo9djN, rightIcon: [], showDefaultIcon: true, step: 1, style: { height: "100%", width: "100%" }, text: "Button", type: "input", width: "100%" }) }) }), /* @__PURE__ */ _jsx27(ComponentViewportProvider, { children: /* @__PURE__ */ _jsx27(SmartComponentScopedContainer, { className: "framer-159yafw-container", "data-code-component-plugin-id": "63896a", isAuthoredByUser: true, isModuleExternal: true, layoutDependency, layoutId: "contentNAVBAR__vOZfT6F7b-container", nodeId: "vOZfT6F7b", rendersWithMotion: true, scopeId: "zqkJWEVJT", children: /* @__PURE__ */ _jsx27(CartQuantityInput, { buttonType: "preset", customButton: [], customButtonDisabled: [], customButtonSize: { height: "default", width: "default" }, disabled: false, height: "100%", id: "vOZfT6F7b", inputStyle: { backgroundColor: "rgb(243, 243, 243)", border: { borderColor: "rgba(0, 0, 0, 0.2)", borderStyle: "solid", borderWidth: 0 }, borderRadius: "10px", focusOutlineColor: "rgb(217, 217, 217)", font: { fontFamily: '"Inter", "Inter Placeholder", sans-serif', fontSize: "16px", fontStyle: "normal", fontWeight: 400, letterSpacing: "0em", lineHeight: "1em" }, padding: "8px 12px 8px 12px", textAlign: "center", textColor: "rgb(17, 17, 17)" }, inputType: "text", layoutId: "contentNAVBAR__vOZfT6F7b", leftIcon: [], lineId: keb4Sytxv, max: 99, min: 1, needHelp: { info: "info" }, placeholder: "", presetButtonStyle: { alignItems: "center", backgroundColor: "rgb(243, 243, 243)", border: { borderColor: "rgb(117, 117, 117)", borderStyle: "solid", borderWidth: 0 }, borderRadius: "10px", font: { fontFamily: '"Inter", "Inter Placeholder", sans-serif', fontSize: "16px", fontStyle: "normal", fontWeight: 400, letterSpacing: "0em", lineHeight: "1em" }, gap: 8, hover: { backgroundColor: "rgb(230, 230, 230)", border: { borderColor: "rgb(117, 117, 117)", borderStyle: "solid", borderWidth: 0 }, shadow: "", textColor: "rgb(17, 17, 17)" }, justifyContent: "center", padding: "8px 16px 8px 16px", shadow: "", tapScale: 0.98, textColor: "rgb(17, 17, 17)" }, quantity: Bymbo9djN, rightIcon: [], showDefaultIcon: true, step: 1, style: { height: "100%", width: "100%" }, text: "Button", type: "add", width: "100%" }) }) })] })] }), /* @__PURE__ */ _jsxs9(motion4.div, { className: "framer-1ms4e6d", "data-framer-name": "Price & Remove", layoutDependency, layoutId: "contentNAVBAR__c6rQpq0Zu", children: [/* @__PURE__ */ _jsx27(ComponentViewportProvider, { children: /* @__PURE__ */ _jsx27(SmartComponentScopedContainer, { className: "framer-5cyntf-container", "data-code-component-plugin-id": "63896a", isAuthoredByUser: true, isModuleExternal: true, layoutDependency, layoutId: "contentNAVBAR__T9IiYCm59-container", nodeId: "T9IiYCm59", rendersWithMotion: true, scopeId: "zqkJWEVJT", children: /* @__PURE__ */ _jsx27(CartListItemSubtotal, { color: "rgb(17, 17, 17)", currencyCode: T02EN5Ncd, currencyFormat: { decimals: "auto", formatted: true, locale: "", location: "after", style: "symbol" }, decoration: "none", deliveryFrequency: oeLTCl7xr, font: { fontFamily: '"Inter", "Inter Placeholder", sans-serif', fontSize: "14px", fontStyle: "normal", fontWeight: 600, letterSpacing: "0em", lineHeight: "1em" }, height: "100%", id: "T9IiYCm59", layoutId: "contentNAVBAR__T9IiYCm59", needHelp: { info: "info" }, subtotal: KDGMZhb_7, tag: "p", width: "100%" }) }) }), /* @__PURE__ */ _jsx27(motion4.div, { className: "framer-nlfpx4", layoutDependency, layoutId: "contentNAVBAR__oD8fX8fWp", style: { borderBottomLeftRadius: 8, borderBottomRightRadius: 8, borderTopLeftRadius: 8, borderTopRightRadius: 8 }, children: /* @__PURE__ */ _jsx27(ComponentViewportProvider, { children: /* @__PURE__ */ _jsx27(SmartComponentScopedContainer, { className: "framer-1mywce3-container", "data-code-component-plugin-id": "63896a", isAuthoredByUser: true, isModuleExternal: true, layoutDependency, layoutId: "contentNAVBAR__arflJHied-container", nodeId: "arflJHied", rendersWithMotion: true, scopeId: "zqkJWEVJT", children: /* @__PURE__ */ _jsx27(CartRemoveProductButton, { buttonType: "preset", customButton: [], customButtonDisabled: [], customButtonSize: { height: "default", width: "default" }, height: "100%", id: "arflJHied", layoutId: "contentNAVBAR__arflJHied", leftIcon: [], lineId: keb4Sytxv, needHelp: { info: "info" }, presetButtonStyle: { alignItems: "center", backgroundColor: "rgb(243, 243, 243)", border: { borderColor: "rgb(117, 117, 117)", borderStyle: "solid", borderWidth: 0 }, borderRadius: "10px", font: { fontFamily: '"Inter", "Inter Placeholder", sans-serif', fontSize: "16px", fontStyle: "normal", fontWeight: 400, letterSpacing: "0em", lineHeight: "1em" }, gap: 8, hover: { backgroundColor: "rgb(230, 230, 230)", border: { borderColor: "rgb(117, 117, 117)", borderStyle: "solid", borderWidth: 0 }, shadow: "", textColor: "rgb(17, 17, 17)" }, justifyContent: "center", padding: "8px 16px 8px 16px", shadow: "", tapScale: 0.98, textColor: "rgb(17, 17, 17)" }, rightIcon: [], showDefaultIcon: true, style: { height: "100%", width: "100%" }, text: "", width: "100%" }) }) }) })] })] })] }) }) }) });
});
var css5 = ["@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }", ".framer-0RXKh.framer-13pswsl, .framer-0RXKh .framer-13pswsl { display: block; }", ".framer-0RXKh.framer-1lw36hj { align-content: flex-start; align-items: flex-start; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }", ".framer-0RXKh .framer-1w3eq9e { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: 100px; justify-content: center; padding: 0px; position: relative; width: 100px; }", ".framer-0RXKh .framer-1egvmp-container, .framer-0RXKh .framer-1mywce3-container { flex: 1 0 0px; height: 100%; position: relative; width: 1px; }", ".framer-0RXKh .framer-18ifbdp { align-content: center; align-items: center; align-self: stretch; display: flex; flex: 1 0 0px; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: auto; justify-content: center; padding: 0px; position: relative; width: 1px; }", ".framer-0RXKh .framer-1i04gca { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; height: 100%; justify-content: space-between; overflow: visible; padding: 0px; position: relative; width: 1px; }", ".framer-0RXKh .framer-15a4ozm { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 4px; height: min-content; justify-content: flex-start; overflow: hidden; padding: 0px; position: relative; width: 100%; }", '.framer-0RXKh .framer-irgqy6, .framer-0RXKh .framer-19frvib, .framer-0RXKh .framer-v5xfq { --text-truncation-display-inline-for-safari-16: inline; --text-truncation-display-none-for-safari-16: none; --text-truncation-line-break-for-safari-16: "\\A"; -webkit-box-orient: vertical; -webkit-line-clamp: 1; display: -webkit-box; flex: none; height: auto; overflow: var(--overflow-clip-fallback, clip); position: relative; white-space: pre-line; width: 100%; word-break: break-word; word-wrap: break-word; }', ".framer-0RXKh .framer-lox2ui { align-content: flex-end; align-items: flex-end; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 4px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }", ".framer-0RXKh .framer-m9lafw-container, .framer-0RXKh .framer-159yafw-container { flex: none; height: 36px; position: relative; width: 36px; }", ".framer-0RXKh .framer-1uh4eo5-container { flex: none; height: 36px; position: relative; width: 60px; }", ".framer-0RXKh .framer-1ms4e6d { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; height: 100%; justify-content: space-between; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: min-content; }", ".framer-0RXKh .framer-5cyntf-container { flex: none; height: auto; position: relative; width: auto; }", ".framer-0RXKh .framer-nlfpx4 { align-content: center; align-items: center; aspect-ratio: 1 / 1; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: var(--framer-aspect-ratio-supported, 40px); justify-content: center; padding: 0px; position: relative; width: 36px; }"];
var FramerzqkJWEVJT = withCSS5(Component2, css5, "framer-0RXKh");
var zqkJWEVJT_default = FramerzqkJWEVJT;
FramerzqkJWEVJT.displayName = "Cart List Item";
FramerzqkJWEVJT.defaultProps = { height: 100, width: 400 };
addPropertyControls10(FramerzqkJWEVJT, { VO32SQDEf: { defaultValue: "https://framerusercontent.com/images/sFKjyv5OwGE92YZ3xS9WwreFGQ.webp", title: "Image Url", type: ControlType16.String }, onVO32SQDEfChange: { changes: "VO32SQDEf", type: ControlType16.ChangeHandler }, hBopjUGQO: { defaultValue: "Product Alt", title: "Image Alt", type: ControlType16.String }, onhBopjUGQOChange: { changes: "hBopjUGQO", type: ControlType16.ChangeHandler }, ePm014j4d: { defaultValue: "Product Title", placeholder: "", title: "Product Title", type: ControlType16.String }, onePm014j4dChange: { changes: "ePm014j4d", type: ControlType16.ChangeHandler }, mkKIwAzfX: { defaultValue: "Product Variant Title", title: "Product Variant Title", type: ControlType16.String }, onmkKIwAzfXChange: { changes: "mkKIwAzfX", type: ControlType16.ChangeHandler }, KDGMZhb_7: { defaultValue: 99, displayStepper: true, min: 0, title: "Product Subtotal", type: ControlType16.Number }, onKDGMZhb_7Change: { changes: "KDGMZhb_7", type: ControlType16.ChangeHandler }, T02EN5Ncd: { defaultValue: "USD", title: "Product Currency", type: ControlType16.String }, onT02EN5NcdChange: { changes: "T02EN5Ncd", type: ControlType16.ChangeHandler }, keb4Sytxv: { defaultValue: "123456789", title: "Line Id", type: ControlType16.String }, onkeb4SytxvChange: { changes: "keb4Sytxv", type: ControlType16.ChangeHandler }, Bymbo9djN: { defaultValue: 1, displayStepper: true, title: "Quantity", type: ControlType16.Number }, onBymbo9djNChange: { changes: "Bymbo9djN", type: ControlType16.ChangeHandler }, ISMHKMS3u: { defaultValue: "Subscription Plan Name", title: "Selling Plan Name", type: ControlType16.String }, onISMHKMS3uChange: { changes: "ISMHKMS3u", type: ControlType16.ChangeHandler }, oeLTCl7xr: { defaultValue: "", title: "Delivery Frequency", type: ControlType16.String }, onoeLTCl7xrChange: { changes: "oeLTCl7xr", type: ControlType16.ChangeHandler } });
addFonts3(FramerzqkJWEVJT, [{ explicitInter: true, fonts: [{ cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/EOr0mi4hNtlgWNn9if640EZzXCo.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/b6Y37FthZeALduNqHicBT6FutY.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/hyOgCu0Xnghbimh0pE8QTvtt2AU.woff2", weight: "600" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/NeGmSOXrPBfEFIy5YZeHq17LEDA.woff2", weight: "600" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/oYaAX5himiTPYuN8vLWnqBbfD2s.woff2", weight: "600" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/lEJLP4R0yuCaMCjSXYHtJw72M.woff2", weight: "600" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/cRJyLNuTJR5jbyKzGi33wU9cqIQ.woff2", weight: "600" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/yDtI2UI8XcEg1W2je9XPN3Noo.woff2", weight: "600" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/A0Wcc7NgXMjUuFdquHDrIZpzZw0.woff2", weight: "600" }] }, ...CartProductImageFonts, ...CartQuantityInputFonts, ...CartListItemSubtotalFonts, ...RemoveProductFromCartButtonFonts], { supportsExplicitInterCodegen: true });

// http-url:https://framerusercontent.com/modules/s21hKOhcxAyq1ob1xTpG/K2zaNsr7Sp9BtJKh1MAj/tdYVjvQEi.js
var CartInfoLabelFonts = getFonts2(CartInfoLabel);
var CartCloseButtonFonts = getFonts2(CartCloseButton);
var CartListItemFonts = getFonts2(zqkJWEVJT_default);
var CartProductListFonts = getFonts2(CartProductList);
var CheckoutButtonFonts = getFonts2(CheckoutButton);
var cycleOrder = ["EknxEGA2x", "WbMLccpsK"];
var serializationHash3 = "framer-lMdzc";
var variantClassNames3 = { EknxEGA2x: "framer-v-30rc2n", WbMLccpsK: "framer-v-6bohwl" };
function addPropertyOverrides(overrides, ...variants) {
  const nextOverrides = {};
  variants?.forEach((variant) => variant && Object.assign(nextOverrides, overrides[variant]));
  return nextOverrides;
}
var transition13 = { bounce: 0.2, delay: 0, duration: 0.4, type: "spring" };
var Transition3 = ({ value, children }) => {
  const config = React5.useContext(MotionConfigContext3);
  const transition = value ?? config.transition;
  const contextValue = React5.useMemo(() => ({ ...config, transition }), [JSON.stringify(transition)]);
  return /* @__PURE__ */ _jsx28(MotionConfigContext3.Provider, { value: contextValue, children });
};
var humanReadableVariantMap = { "Cart open overlay": "EknxEGA2x", Variant: "WbMLccpsK" };
var Variants3 = motion5.create(React5.Fragment);
var getProps3 = ({ height, id, width, ...props }) => {
  return { ...props, variant: humanReadableVariantMap[props.variant] ?? props.variant ?? "EknxEGA2x" };
};
var createLayoutDependency3 = (props, variants) => {
  if (props.layoutDependency)
    return variants.join("-") + props.layoutDependency;
  return variants.join("-");
};
var Component3 = /* @__PURE__ */ React5.forwardRef(function(props, ref) {
  const fallbackRef = useRef6(null);
  const refBinding = ref ?? fallbackRef;
  const defaultLayoutId = React5.useId();
  const { activeLocale, setLocale } = useLocaleInfo3();
  const componentViewport = useComponentViewport3();
  const { style, className: className5, layoutId, variant, ...restProps } = getProps3(props);
  const { baseVariant, classNames, clearLoadingGesture, gestureHandlers, gestureVariant, isLoading, setGestureState, setVariant, variants } = useVariantState3({ cycleOrder, defaultVariant: "EknxEGA2x", ref: refBinding, variant, variantClassNames: variantClassNames3 });
  const layoutDependency = createLayoutDependency3(props, variants);
  const sharedStyleClassNames = [className3, className, className2];
  const scopingClassNames = cx3(serializationHash3, ...sharedStyleClassNames);
  const isDisplayed = () => {
    if (baseVariant === "WbMLccpsK")
      return false;
    return true;
  };
  return /* @__PURE__ */ _jsx28(LayoutGroup3, { id: layoutId ?? defaultLayoutId, children: /* @__PURE__ */ _jsx28(Variants3, { animate: variants, initial: false, children: /* @__PURE__ */ _jsx28(Transition3, { value: transition13, children: /* @__PURE__ */ _jsx28(motion5.div, { ...restProps, ...gestureHandlers, className: cx3(scopingClassNames, "framer-30rc2n", className5, classNames), "data-framer-name": "Cart open overlay", layoutDependency, layoutId: "contentNAVBAR__EknxEGA2x", ref: refBinding, style: { backgroundColor: "var(--token-33520c8a-8f94-4344-be35-2051f71f3c37, rgb(255, 255, 255))", ...style }, ...addPropertyOverrides({ WbMLccpsK: { "data-framer-name": void 0 } }, baseVariant, gestureVariant), children: /* @__PURE__ */ _jsxs10(motion5.div, { className: "framer-1myb1u1", "data-framer-name": "Cart Wrapper", layoutDependency, layoutId: "contentNAVBAR__yN0bur1T4", children: [/* @__PURE__ */ _jsxs10(motion5.div, { className: "framer-jgq9b1", "data-framer-name": "Header", layoutDependency, layoutId: "contentNAVBAR__SO3djt5CJ", children: [/* @__PURE__ */ _jsxs10(motion5.div, { className: "framer-3vklif", "data-framer-name": "Your Cart", layoutDependency, layoutId: "contentNAVBAR__rraxfo8dC", children: [/* @__PURE__ */ _jsx28(RichText3, { __fromCanvasComponent: true, children: /* @__PURE__ */ _jsx28(React5.Fragment, { children: /* @__PURE__ */ _jsx28(motion5.p, { className: "framer-styles-preset-8po0z1", "data-styles-preset": "oqWrvQVZS", dir: "auto", children: "Your cart" }) }), className: "framer-1ge9t5t", fonts: ["Inter"], layoutDependency, layoutId: "contentNAVBAR__uVRk3fj0l", verticalAlignment: "top", withExternalLayout: true }), /* @__PURE__ */ _jsx28(motion5.div, { className: "framer-odlvri", "data-framer-name": "Cart Item", layoutDependency, layoutId: "contentNAVBAR__mNeD6hwn_", style: { backgroundColor: "var(--token-971fd5df-7cc1-49e7-858a-a0abf5c7895b, rgb(247, 248, 250))", borderBottomLeftRadius: 999, borderBottomRightRadius: 999, borderTopLeftRadius: 999, borderTopRightRadius: 999 }, children: isDisplayed() && /* @__PURE__ */ _jsx28(ComponentViewportProvider2, { children: /* @__PURE__ */ _jsx28(SmartComponentScopedContainer2, { className: "framer-7skqso-container", "data-code-component-plugin-id": "63896a", isAuthoredByUser: true, isModuleExternal: true, layoutDependency, layoutId: "contentNAVBAR__e2WmeSmUJ-container", nodeId: "e2WmeSmUJ", rendersWithMotion: true, scopeId: "tdYVjvQEi", children: /* @__PURE__ */ _jsx28(CartInfoLabel, { color: "var(--token-dc658d7b-72fa-4aad-a27d-bece44c5358e, rgb(0, 0, 0))", currencyFormat: { decimals: "auto", formatted: true, locale: "", location: "before", style: "symbol" }, font: { fontFamily: '"Inter", "Inter Placeholder", sans-serif', fontSize: "14px", fontStyle: "normal", fontWeight: 400, letterSpacing: "0em", lineHeight: "1em" }, height: "100%", id: "e2WmeSmUJ", layoutId: "contentNAVBAR__e2WmeSmUJ", loaderStyle: { backgroundColor: "rgb(217, 217, 217)", height: 16, previewLoader: false, showLoader: true, width: 16 }, needHelp: { info: "info" }, tag: "p", type: "itemCount", whenZero: "show", width: "100%" }) }) }) })] }), isDisplayed() && /* @__PURE__ */ _jsx28(ComponentViewportProvider2, { children: /* @__PURE__ */ _jsx28(SmartComponentScopedContainer2, { className: "framer-1696mp3-container", "data-code-component-plugin-id": "63896a", isAuthoredByUser: true, isModuleExternal: true, layoutDependency, layoutId: "contentNAVBAR__zUWoawhuv-container", nodeId: "zUWoawhuv", rendersWithMotion: true, scopeId: "tdYVjvQEi", children: /* @__PURE__ */ _jsx28(CartCloseButton, { buttonType: "preset", customButton: [], customButtonDisabled: [], customButtonSize: { height: "default", width: "default" }, height: "100%", id: "zUWoawhuv", layoutId: "contentNAVBAR__zUWoawhuv", leftIcon: [], needHelp: { info: "info" }, presetButtonStyle: { alignItems: "center", backgroundColor: "rgba(0, 0, 0, 0)", border: { borderColor: "rgba(0, 0, 0, 0.1)", borderStyle: "solid", borderWidth: 0 }, borderRadius: "4px", font: { fontFamily: '"Inter", "Inter Placeholder", sans-serif', fontSize: "16px", fontStyle: "normal", fontWeight: 400, letterSpacing: "0em", lineHeight: "1em" }, gap: 8, hover: { backgroundColor: "rgba(0, 0, 0, 0)", border: { borderColor: "rgb(117, 117, 117)", borderStyle: "solid", borderWidth: 0 }, shadow: "", textColor: "rgb(0, 0, 0)" }, justifyContent: "center", padding: "0px", shadow: "", tapScale: 0.98, textColor: "rgb(0, 0, 0)" }, rightIcon: [], showDefaultIcon: true, style: { height: "100%", width: "100%" }, text: "Button", width: "100%" }) }) })] }), /* @__PURE__ */ _jsx28(motion5.div, { className: "framer-pplfig", "data-framer-name": "Product List", layoutDependency, layoutId: "contentNAVBAR__EpWUIjkgg", children: isDisplayed() && /* @__PURE__ */ _jsx28(ComponentViewportProvider2, { children: /* @__PURE__ */ _jsx28(SmartComponentScopedContainer2, { className: "framer-nuno9u-container", "data-code-component-plugin-id": "63896a", isAuthoredByUser: true, isModuleExternal: true, layoutDependency, layoutId: "contentNAVBAR__unY6BBuCB-container", nodeId: "unY6BBuCB", rendersWithMotion: true, scopeId: "tdYVjvQEi", children: /* @__PURE__ */ _jsx28(CartProductList, { cartListItem: [/* @__PURE__ */ _jsx28(ComponentViewportProvider2, { height: 95, width: "400px", children: /* @__PURE__ */ _jsx28(SmartComponentScopedContainer2, { className: "framer-156b9eg-container", inComponentSlot: true, layoutDependency, layoutId: "contentNAVBAR__bWaROBnTG-container", nodeId: "bWaROBnTG", rendersWithMotion: true, scopeId: "tdYVjvQEi", children: /* @__PURE__ */ _jsx28(zqkJWEVJT_default, { Bymbo9djN: 1, ePm014j4d: "Product Title", hBopjUGQO: "Product Alt", height: "100%", id: "bWaROBnTG", ISMHKMS3u: "Subscription Plan Name", KDGMZhb_7: 99, keb4Sytxv: "123456789", layoutId: "contentNAVBAR__bWaROBnTG", mkKIwAzfX: "Product Variant Title", oeLTCl7xr: "", style: { height: "100%", width: "100%" }, T02EN5Ncd: "USD", VO32SQDEf: "https://framerusercontent.com/images/sFKjyv5OwGE92YZ3xS9WwreFGQ.webp", width: "100%" }) }) })], divider: { color: "rgb(217, 217, 217)", height: 1, show: true }, emptyState: [/* @__PURE__ */ _jsx28(motion5.div, { className: "framer-1rqkjgs", "data-framer-name": "Empty cart", layoutDependency, layoutId: "contentNAVBAR__aERRCsOas", style: { backgroundColor: "var(--token-33520c8a-8f94-4344-be35-2051f71f3c37, rgb(255, 255, 255))" }, children: /* @__PURE__ */ _jsx28(RichText3, { __fromCanvasComponent: true, children: /* @__PURE__ */ _jsx28(React5.Fragment, { children: /* @__PURE__ */ _jsx28(motion5.p, { className: "framer-styles-preset-1jaskim", "data-styles-preset": "a45QyXXVv", dir: "auto", children: "Your cart is empty" }) }), className: "framer-im8ta2", fonts: ["Inter"], layoutDependency, layoutId: "contentNAVBAR__aiohGRGST", verticalAlignment: "top", withExternalLayout: true }) })], gap: 20, height: "100%", id: "unY6BBuCB", layoutId: "contentNAVBAR__unY6BBuCB", needHelp: { info: "info" }, scrollbar: false, style: { height: "100%", width: "100%" }, width: "100%" }) }) }) }), /* @__PURE__ */ _jsxs10(motion5.div, { className: "framer-1v3opj6", "data-framer-name": "Footer", layoutDependency, layoutId: "contentNAVBAR__JEgfBkkcP", children: [/* @__PURE__ */ _jsxs10(motion5.div, { className: "framer-1em94ig", "data-framer-name": "Subtotal Wrapper", layoutDependency, layoutId: "contentNAVBAR__wy2K_Lqw3", children: [/* @__PURE__ */ _jsx28(RichText3, { __fromCanvasComponent: true, children: /* @__PURE__ */ _jsx28(React5.Fragment, { children: /* @__PURE__ */ _jsx28(motion5.p, { className: "framer-styles-preset-os5gy0", "data-styles-preset": "oHcapGxU6", dir: "auto", style: { "--framer-text-color": "var(--extracted-r6o4lv, var(--token-dc658d7b-72fa-4aad-a27d-bece44c5358e, rgb(0, 0, 0)))" }, children: "Subtotal" }) }), className: "framer-1a24tf1", fonts: ["Inter"], layoutDependency, layoutId: "contentNAVBAR__uJTPFq4hq", style: { "--extracted-r6o4lv": "var(--token-dc658d7b-72fa-4aad-a27d-bece44c5358e, rgb(0, 0, 0))" }, verticalAlignment: "top", withExternalLayout: true }), isDisplayed() && /* @__PURE__ */ _jsx28(ComponentViewportProvider2, { children: /* @__PURE__ */ _jsx28(SmartComponentScopedContainer2, { className: "framer-1hme3ij-container", "data-code-component-plugin-id": "63896a", isAuthoredByUser: true, isModuleExternal: true, layoutDependency, layoutId: "contentNAVBAR__FD4duJUc_-container", nodeId: "FD4duJUc_", rendersWithMotion: true, scopeId: "tdYVjvQEi", children: /* @__PURE__ */ _jsx28(CartInfoLabel, { color: "var(--token-dc658d7b-72fa-4aad-a27d-bece44c5358e, rgb(0, 0, 0))", currencyFormat: { decimals: "auto", formatted: true, locale: "", location: "after", style: "symbol" }, font: { fontFamily: '"Inter", "Inter Placeholder", sans-serif', fontSize: "16px", fontStyle: "normal", fontWeight: 600, letterSpacing: "0em", lineHeight: "1em" }, height: "100%", id: "FD4duJUc_", layoutId: "contentNAVBAR__FD4duJUc_", loaderStyle: { backgroundColor: "rgb(217, 217, 217)", height: 16, previewLoader: false, showLoader: true, width: 16 }, needHelp: { info: "info" }, tag: "p", type: "subtotal", whenZero: "show", width: "100%" }) }) })] }), isDisplayed() && /* @__PURE__ */ _jsx28(ComponentViewportProvider2, { children: /* @__PURE__ */ _jsx28(SmartComponentScopedContainer2, { className: "framer-838lsv-container", "data-code-component-plugin-id": "63896a", isAuthoredByUser: true, isModuleExternal: true, layoutDependency, layoutId: "contentNAVBAR__rZpTwxw6q-container", nodeId: "rZpTwxw6q", rendersWithMotion: true, scopeId: "tdYVjvQEi", children: /* @__PURE__ */ _jsx28(CheckoutButton, { buttonType: "preset", customButton: [], customButtonDisabled: [], customButtonSize: { height: "default", width: "default" }, disabled: false, disabledStyle: { alignItems: "center", backgroundColor: "rgb(217, 217, 217)", border: { borderColor: "rgb(117, 117, 117)", borderStyle: "solid", borderWidth: 0 }, borderRadius: "10px", font: { fontFamily: '"Inter", "Inter Placeholder", sans-serif', fontSize: "16px", fontStyle: "normal", fontWeight: 400, letterSpacing: "0em", lineHeight: "1em" }, gap: 8, justifyContent: "center", padding: "8px 16px 8px 16px", shadow: "", tapScale: 1, textColor: "rgb(117, 117, 117)" }, height: "100%", id: "rZpTwxw6q", layoutId: "contentNAVBAR__rZpTwxw6q", leftIcon: [], needHelp: { info: "info" }, newTab: true, presetButtonStyle: { alignItems: "center", backgroundColor: "rgb(17, 17, 17)", border: { borderColor: "rgb(117, 117, 117)", borderStyle: "solid", borderWidth: 0 }, borderRadius: "10px", font: { fontFamily: '"Inter", "Inter Placeholder", sans-serif', fontSize: "16px", fontStyle: "normal", fontWeight: 400, letterSpacing: "0em", lineHeight: "1em" }, gap: 8, hover: { backgroundColor: "rgb(42, 42, 42)", border: { borderColor: "rgb(117, 117, 117)", borderStyle: "solid", borderWidth: 0 }, shadow: "", textColor: "rgb(230, 230, 230)" }, justifyContent: "center", padding: "8px 16px 8px 16px", shadow: "", tapScale: 0.995, textColor: "rgb(243, 243, 243)" }, previewType: "default", rightIcon: [], showDefaultIcon: true, style: { height: "100%", width: "100%" }, text: "Checkout", width: "100%" }) }) })] })] }) }) }) }) });
});
var css6 = ["@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }", ".framer-lMdzc.framer-1jk0n4m, .framer-lMdzc .framer-1jk0n4m { display: block; }", ".framer-lMdzc.framer-30rc2n { align-content: center; align-items: center; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 20px; height: auto; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 20px; position: relative; width: 100%; }", ".framer-lMdzc .framer-1myb1u1 { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: 1px; justify-content: center; max-width: 500px; overflow: visible; padding: 0px; position: relative; width: 100%; }", ".framer-lMdzc .framer-jgq9b1 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; height: min-content; justify-content: space-between; overflow: visible; padding: 0px; position: relative; width: 100%; }", ".framer-lMdzc .framer-3vklif { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: min-content; }", ".framer-lMdzc .framer-1ge9t5t, .framer-lMdzc .framer-im8ta2, .framer-lMdzc .framer-1a24tf1 { flex: none; height: auto; position: relative; white-space: pre; width: auto; }", ".framer-lMdzc .framer-odlvri { align-content: center; align-items: center; aspect-ratio: 1 / 1; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: var(--framer-aspect-ratio-supported, 24px); justify-content: center; overflow: visible; padding: 0px; position: relative; width: 24px; }", ".framer-lMdzc .framer-7skqso-container, .framer-lMdzc .framer-1hme3ij-container { flex: none; height: auto; position: relative; width: auto; }", ".framer-lMdzc .framer-1696mp3-container { flex: none; height: 26px; position: relative; width: 27px; }", ".framer-lMdzc .framer-pplfig { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: 1px; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 100%; }", ".framer-lMdzc .framer-nuno9u-container { flex: 1 0 0px; height: 100%; position: relative; width: 1px; }", ".framer-lMdzc .framer-156b9eg-container { height: 95px; position: relative; width: 400px; }", ".framer-lMdzc .framer-1rqkjgs { align-content: center; align-items: center; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: 180px; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 389px; }", ".framer-lMdzc .framer-1v3opj6 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 100%; }", ".framer-lMdzc .framer-1em94ig { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; height: min-content; justify-content: space-between; padding: 0px; position: relative; width: 100%; }", ".framer-lMdzc .framer-838lsv-container { flex: none; height: 40px; position: relative; width: 100%; }", ...css4, ...css2, ...css3];
var FramertdYVjvQEi = withCSS6(Component3, css6, "framer-lMdzc");
var tdYVjvQEi_default = FramertdYVjvQEi;
FramertdYVjvQEi.displayName = "Cart open overlay";
FramertdYVjvQEi.defaultProps = { height: 800, width: 500 };
addPropertyControls11(FramertdYVjvQEi, { variant: { options: ["EknxEGA2x", "WbMLccpsK"], optionTitles: ["Cart open overlay", "Variant"], title: "Variant", type: ControlType17.Enum } });
addFonts4(FramertdYVjvQEi, [{ explicitInter: true, fonts: [{ cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/EOr0mi4hNtlgWNn9if640EZzXCo.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/b6Y37FthZeALduNqHicBT6FutY.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/hyOgCu0Xnghbimh0pE8QTvtt2AU.woff2", weight: "600" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/NeGmSOXrPBfEFIy5YZeHq17LEDA.woff2", weight: "600" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/oYaAX5himiTPYuN8vLWnqBbfD2s.woff2", weight: "600" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/lEJLP4R0yuCaMCjSXYHtJw72M.woff2", weight: "600" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/cRJyLNuTJR5jbyKzGi33wU9cqIQ.woff2", weight: "600" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/yDtI2UI8XcEg1W2je9XPN3Noo.woff2", weight: "600" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/A0Wcc7NgXMjUuFdquHDrIZpzZw0.woff2", weight: "600" }] }, ...CartInfoLabelFonts, ...CartCloseButtonFonts, ...CartListItemFonts, ...CartProductListFonts, ...CheckoutButtonFonts, ...getFontsFromSharedStyle(fonts3), ...getFontsFromSharedStyle(fonts), ...getFontsFromSharedStyle(fonts2)], { supportsExplicitInterCodegen: true });
FramertdYVjvQEi.loader = { load: (props, context) => {
  const locale = context.locale;
  return Promise.allSettled([forwardLoader(zqkJWEVJT_default, {}, context)]);
} };

// http-url:https://framerusercontent.com/modules/x4iznnWCFzlO58eAPoaa/PhxpwGLNcbXIKQZSJ3Z1/Heh21QtLn.js
var CartOpenOverlayFonts = getFonts3(tdYVjvQEi_default);
var CartOpenButtonFonts = getFonts3(CartOpenButton);
var CartInfoLabelFonts2 = getFonts3(CartInfoLabel);
var serializationHash4 = "framer-VivNt";
var variantClassNames4 = { UGZUf7Mrt: "framer-v-e90ycp" };
var transition14 = { bounce: 0.2, delay: 0, duration: 0.4, type: "spring" };
var Transition4 = ({ value, children }) => {
  const config = React6.useContext(MotionConfigContext4);
  const transition = value ?? config.transition;
  const contextValue = React6.useMemo(() => ({ ...config, transition }), [JSON.stringify(transition)]);
  return /* @__PURE__ */ _jsx29(MotionConfigContext4.Provider, { value: contextValue, children });
};
var Variants4 = motion6.create(React6.Fragment);
var getProps4 = ({ cursor, height, id, width, ...props }) => {
  return { ...props, tvxvAn2xE: cursor ?? props.tvxvAn2xE };
};
var createLayoutDependency4 = (props, variants) => {
  if (props.layoutDependency)
    return variants.join("-") + props.layoutDependency;
  return variants.join("-");
};
var Component4 = /* @__PURE__ */ React6.forwardRef(function(props, ref) {
  const fallbackRef = useRef7(null);
  const refBinding = ref ?? fallbackRef;
  const defaultLayoutId = React6.useId();
  const { activeLocale, setLocale } = useLocaleInfo4();
  const componentViewport = useComponentViewport4();
  const { style, className: className5, layoutId, variant, tvxvAn2xE, ...restProps } = getProps4(props);
  const { baseVariant, classNames, clearLoadingGesture, gestureHandlers, gestureVariant, isLoading, setGestureState, setVariant, variants } = useVariantState4({ defaultVariant: "UGZUf7Mrt", ref: refBinding, variant, variantClassNames: variantClassNames4 });
  const layoutDependency = createLayoutDependency4(props, variants);
  const sharedStyleClassNames = [];
  const scopingClassNames = cx4(serializationHash4, ...sharedStyleClassNames);
  return /* @__PURE__ */ _jsx29(LayoutGroup4, { id: layoutId ?? defaultLayoutId, children: /* @__PURE__ */ _jsx29(Variants4, { animate: variants, initial: false, children: /* @__PURE__ */ _jsx29(Transition4, { value: transition14, children: /* @__PURE__ */ _jsxs11(motion6.div, { ...restProps, ...gestureHandlers, className: cx4(scopingClassNames, "framer-e90ycp", className5, classNames), "data-framer-name": "Cart Button", layoutDependency, layoutId: "contentNAVBAR__UGZUf7Mrt", ref: refBinding, style: { ...style }, children: [/* @__PURE__ */ _jsx29(ComponentViewportProvider3, { children: /* @__PURE__ */ _jsx29(SmartComponentScopedContainer3, { className: "framer-1ite096-container", "data-code-component-plugin-id": "63896a", isAuthoredByUser: true, isModuleExternal: true, layoutDependency, layoutId: "contentNAVBAR__RbkU5VfRT-container", nodeId: "RbkU5VfRT", rendersWithMotion: true, scopeId: "Heh21QtLn", children: /* @__PURE__ */ _jsx29(CartOpenButton, { backdropOverlay: { backgroundColor: "rgba(0, 0, 0, 0.5)", blur: 0, transition: { bounce: 0, delay: 0, duration: 0.3, type: "spring" } }, buttonType: "preset", cartLayer: [/* @__PURE__ */ _jsx29(ComponentViewportProvider3, { height: 800, width: "500px", children: /* @__PURE__ */ _jsx29(SmartComponentScopedContainer3, { className: "framer-12jpn7-container", "data-framer-cursor": tvxvAn2xE, "data-framer-name": "Cart Open Overlay", inComponentSlot: true, layoutDependency, layoutId: "contentNAVBAR__wXzKCnxiM-container", name: "Cart Open Overlay", nodeId: "wXzKCnxiM", rendersWithMotion: true, scopeId: "Heh21QtLn", children: /* @__PURE__ */ _jsx29(tdYVjvQEi_default, { height: "100%", id: "wXzKCnxiM", layoutId: "contentNAVBAR__wXzKCnxiM", name: "Cart Open Overlay", style: { height: "100%", width: "100%" }, width: "100%" }) }) })], cartLayerConfig: { cartLayerAnimation: { offsetX: 100, offsetY: 0, opacity: 0, rotate: 0, scale: 1, transition: { bounce: 0, delay: 0, duration: 0.3, type: "spring" } }, cartLayerHeight: "viewport", cartLayerPosition: { offsetX: 0, offsetY: 0, position: "top right" }, shadow: "" }, customButton: [], customButtonDisabled: [], customButtonSize: { height: "default", width: "default" }, height: "100%", id: "RbkU5VfRT", layoutId: "contentNAVBAR__RbkU5VfRT", leftIcon: [], needHelp: { info: "info" }, presetButtonStyle: { alignItems: "center", backgroundColor: "var(--token-33520c8a-8f94-4344-be35-2051f71f3c37, rgb(255, 255, 255))", border: { borderColor: "var(--token-f34d08e2-f74a-4c24-9f74-951552762b8b, rgb(226, 232, 240))", borderStyle: "solid", borderWidth: 1 }, borderRadius: "12px", font: { fontFamily: '"Inter", "Inter Placeholder", sans-serif', fontSize: "16px", fontStyle: "normal", fontWeight: 400, letterSpacing: "0em", lineHeight: "1em" }, gap: 8, hover: { backgroundColor: "var(--token-33520c8a-8f94-4344-be35-2051f71f3c37, rgb(255, 255, 255))", border: { borderColor: "var(--token-f34d08e2-f74a-4c24-9f74-951552762b8b, rgb(226, 232, 240))", borderStyle: "solid", borderWidth: 1 }, shadow: "", textColor: "var(--token-9edc5328-3990-4fd5-83dc-e38a4e5e1c7a, rgb(51, 51, 51))" }, justifyContent: "center", padding: "8px 16px 8px 16px", shadow: "", tapScale: 0.98, textColor: "rgb(28, 28, 28)" }, rightIcon: [], showDefaultIcon: true, style: { height: "100%" }, text: "", width: "100%" }) }) }), /* @__PURE__ */ _jsx29(motion6.div, { className: "framer-uh9z9q", "data-framer-name": "Number of Cart Items", layoutDependency, layoutId: "contentNAVBAR__o7BpWwua2", style: { backgroundColor: "var(--token-dc658d7b-72fa-4aad-a27d-bece44c5358e, rgb(0, 0, 0))", borderBottomLeftRadius: 100, borderBottomRightRadius: 100, borderTopLeftRadius: 100, borderTopRightRadius: 100 }, children: /* @__PURE__ */ _jsx29(ComponentViewportProvider3, { children: /* @__PURE__ */ _jsx29(SmartComponentScopedContainer3, { className: "framer-1rk5v9-container", "data-code-component-plugin-id": "63896a", isAuthoredByUser: true, isModuleExternal: true, layoutDependency, layoutId: "contentNAVBAR__qQBE7VqG1-container", nodeId: "qQBE7VqG1", rendersWithMotion: true, scopeId: "Heh21QtLn", children: /* @__PURE__ */ _jsx29(CartInfoLabel, { color: "var(--token-33520c8a-8f94-4344-be35-2051f71f3c37, rgb(255, 255, 255))", currencyFormat: { decimals: "auto", formatted: true, locale: "", location: "before", style: "symbol" }, font: { fontFamily: '"Inter", "Inter Placeholder", sans-serif', fontSize: "12px", fontStyle: "normal", fontWeight: 400, letterSpacing: "0em", lineHeight: "1em" }, height: "100%", id: "qQBE7VqG1", layoutId: "contentNAVBAR__qQBE7VqG1", loaderStyle: { backgroundColor: "rgb(217, 217, 217)", height: 16, previewLoader: false, showLoader: true, width: 16 }, needHelp: { info: "info" }, tag: "p", type: "itemCount", whenZero: "show", width: "100%" }) }) }) })] }) }) }) });
});
var css7 = ["@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }", ".framer-VivNt.framer-hnka93, .framer-VivNt .framer-hnka93 { display: block; }", ".framer-VivNt.framer-e90ycp { align-content: center; align-items: center; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: min-content; }", ".framer-VivNt .framer-1ite096-container { flex: none; height: 48px; position: relative; width: auto; }", ".framer-VivNt .framer-12jpn7-container { height: 800px; position: relative; width: 500px; }", ".framer-VivNt .framer-uh9z9q { align-content: center; align-items: center; aspect-ratio: 1 / 1; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: var(--framer-aspect-ratio-supported, 16px); justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: absolute; right: -4px; top: -4px; width: 16px; will-change: var(--framer-will-change-override, transform); z-index: 1; }", ".framer-VivNt .framer-1rk5v9-container { flex: none; height: auto; position: relative; width: auto; }"];
var FramerHeh21QtLn = withCSS7(Component4, css7, "framer-VivNt");
var Heh21QtLn_default = FramerHeh21QtLn;
FramerHeh21QtLn.displayName = "Cart icon Button";
FramerHeh21QtLn.defaultProps = { height: 48, width: 50 };
addPropertyControls12(FramerHeh21QtLn, { tvxvAn2xE: { title: "Cursor", type: ControlType18.CustomCursor } });
addFonts5(FramerHeh21QtLn, [{ explicitInter: true, fonts: [{ cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/EOr0mi4hNtlgWNn9if640EZzXCo.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/b6Y37FthZeALduNqHicBT6FutY.woff2", weight: "400" }] }, ...CartOpenOverlayFonts, ...CartOpenButtonFonts, ...CartInfoLabelFonts2], { supportsExplicitInterCodegen: true });
FramerHeh21QtLn.loader = { load: (props, context) => {
  const locale = context.locale;
  return Promise.allSettled([forwardLoader2(tdYVjvQEi_default, {}, context)]);
} };

// http-url:https://framerusercontent.com/modules/HjdEvkt5f4yVlrGYdGE8/D0IuVKqakaMhH92s2va4/iV9HRdqVh.js
import { jsx as _jsx30, jsxs as _jsxs12 } from "react/jsx-runtime";
import { addFonts as addFonts6, addPropertyControls as addPropertyControls13, ControlType as ControlType19, cx as cx5, useActiveVariantCallback, useComponentViewport as useComponentViewport5, useLocaleInfo as useLocaleInfo5, useVariantState as useVariantState5, withCSS as withCSS8 } from "./_framer-runtime.js";
import { LayoutGroup as LayoutGroup5, motion as motion7, MotionConfigContext as MotionConfigContext5 } from "framer-motion";
import * as React7 from "react";
import { useRef as useRef8 } from "react";
var enabledGestures = { iZnfCRvRX: { hover: true }, w1G05DBlp: { hover: true } };
var cycleOrder2 = ["w1G05DBlp", "iZnfCRvRX"];
var serializationHash5 = "framer-J9pAc";
var variantClassNames5 = { iZnfCRvRX: "framer-v-78tej9", w1G05DBlp: "framer-v-v5ato5" };
function addPropertyOverrides2(overrides, ...variants) {
  const nextOverrides = {};
  variants?.forEach((variant) => variant && Object.assign(nextOverrides, overrides[variant]));
  return nextOverrides;
}
var transition15 = { bounce: 0.2, delay: 0, duration: 0.4, type: "spring" };
var Transition5 = ({ value, children }) => {
  const config = React7.useContext(MotionConfigContext5);
  const transition = value ?? config.transition;
  const contextValue = React7.useMemo(() => ({ ...config, transition }), [JSON.stringify(transition)]);
  return /* @__PURE__ */ _jsx30(MotionConfigContext5.Provider, { value: contextValue, children });
};
var humanReadableVariantMap2 = { Close: "iZnfCRvRX", Default: "w1G05DBlp" };
var Variants5 = motion7.create(React7.Fragment);
var getProps5 = ({ click, height, id, width, ...props }) => {
  return { ...props, variant: humanReadableVariantMap2[props.variant] ?? props.variant ?? "w1G05DBlp", xziRj2ur1: click ?? props.xziRj2ur1 };
};
var createLayoutDependency5 = (props, variants) => {
  if (props.layoutDependency)
    return variants.join("-") + props.layoutDependency;
  return variants.join("-");
};
var Component5 = /* @__PURE__ */ React7.forwardRef(function(props, ref) {
  const fallbackRef = useRef8(null);
  const refBinding = ref ?? fallbackRef;
  const defaultLayoutId = React7.useId();
  const { activeLocale, setLocale } = useLocaleInfo5();
  const componentViewport = useComponentViewport5();
  const { style, className: className5, layoutId, variant, xziRj2ur1, ...restProps } = getProps5(props);
  const { baseVariant, classNames, clearLoadingGesture, gestureHandlers, gestureVariant, isLoading, setGestureState, setVariant, variants } = useVariantState5({ cycleOrder: cycleOrder2, defaultVariant: "w1G05DBlp", enabledGestures, ref: refBinding, variant, variantClassNames: variantClassNames5 });
  const layoutDependency = createLayoutDependency5(props, variants);
  const { activeVariantCallback, delay } = useActiveVariantCallback(baseVariant);
  const onTapz5euos = activeVariantCallback(async (...args) => {
    setGestureState({ isPressed: false });
    if (xziRj2ur1) {
      const res = await xziRj2ur1(...args);
      if (res === false)
        return false;
    }
  });
  const sharedStyleClassNames = [];
  const scopingClassNames = cx5(serializationHash5, ...sharedStyleClassNames);
  return /* @__PURE__ */ _jsx30(LayoutGroup5, { id: layoutId ?? defaultLayoutId, children: /* @__PURE__ */ _jsx30(Variants5, { animate: variants, initial: false, children: /* @__PURE__ */ _jsx30(Transition5, { value: transition15, children: /* @__PURE__ */ _jsxs12(motion7.div, { ...restProps, ...gestureHandlers, className: cx5(scopingClassNames, "framer-v5ato5", className5, classNames), "data-border": true, "data-framer-name": "Default", "data-highlight": true, layoutDependency, layoutId: "contentNAVBAR__w1G05DBlp", onTap: onTapz5euos, ref: refBinding, style: { "--border-bottom-width": "1px", "--border-color": "var(--token-f34d08e2-f74a-4c24-9f74-951552762b8b, rgb(226, 232, 240))", "--border-left-width": "1px", "--border-right-width": "1px", "--border-style": "solid", "--border-top-width": "1px", backgroundColor: "var(--token-33520c8a-8f94-4344-be35-2051f71f3c37, rgb(255, 255, 255))", borderBottomLeftRadius: 12, borderBottomRightRadius: 12, borderTopLeftRadius: 12, borderTopRightRadius: 12, ...style }, ...addPropertyOverrides2({ "iZnfCRvRX-hover": { "data-framer-name": void 0 }, "w1G05DBlp-hover": { "data-framer-name": void 0 }, iZnfCRvRX: { "data-framer-name": "Close" } }, baseVariant, gestureVariant), children: [/* @__PURE__ */ _jsx30(motion7.div, { className: "framer-l9l25m", "data-framer-name": "line-01", layoutDependency, layoutId: "contentNAVBAR__wMQyy7t0s", style: { backgroundColor: "var(--token-9edc5328-3990-4fd5-83dc-e38a4e5e1c7a, rgb(51, 51, 51))", borderBottomLeftRadius: 1, borderBottomRightRadius: 1, borderTopLeftRadius: 1, borderTopRightRadius: 1, rotate: 0 }, variants: { "iZnfCRvRX-hover": { rotate: -45 }, "w1G05DBlp-hover": { rotate: 0 }, iZnfCRvRX: { backgroundColor: "var(--token-dc658d7b-72fa-4aad-a27d-bece44c5358e, rgb(0, 0, 0))", rotate: 45 } } }), /* @__PURE__ */ _jsx30(motion7.div, { className: "framer-igg45", "data-framer-name": "line-02", layoutDependency, layoutId: "contentNAVBAR__u1BW5BTk8", style: { backgroundColor: "var(--token-9edc5328-3990-4fd5-83dc-e38a4e5e1c7a, rgb(51, 51, 51))", borderBottomLeftRadius: 1, borderBottomRightRadius: 1, borderTopLeftRadius: 1, borderTopRightRadius: 1, rotate: 0 }, variants: { "iZnfCRvRX-hover": { rotate: 45 }, "w1G05DBlp-hover": { rotate: 0 }, iZnfCRvRX: { backgroundColor: "var(--token-dc658d7b-72fa-4aad-a27d-bece44c5358e, rgb(0, 0, 0))", rotate: -45 } } })] }) }) }) });
});
var css8 = ["@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }", ".framer-J9pAc.framer-18sv2ic, .framer-J9pAc .framer-18sv2ic { display: block; }", ".framer-J9pAc.framer-v5ato5 { align-content: center; align-items: center; cursor: pointer; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 24px; height: auto; justify-content: center; overflow: hidden; padding: 0px 24px 0px 24px; position: relative; width: 100%; will-change: var(--framer-will-change-override, transform); }", ".framer-J9pAc .framer-l9l25m { flex: none; height: 1px; left: calc(50.00000000000002% - 24px / 2); overflow: hidden; position: absolute; top: 19px; width: 24px; will-change: var(--framer-will-change-override, transform); z-index: 1; }", ".framer-J9pAc .framer-igg45 { bottom: 19px; flex: none; height: 1px; left: calc(50.00000000000002% - 24px / 2); overflow: hidden; position: absolute; width: 24px; will-change: var(--framer-will-change-override, transform); z-index: 1; }", ".framer-J9pAc.framer-v-78tej9 .framer-l9l25m { top: calc(50.00000000000002% - 1px / 2); }", ".framer-J9pAc.framer-v-78tej9 .framer-igg45 { bottom: unset; top: calc(50.00000000000002% - 1px / 2); }", ".framer-J9pAc.framer-v-v5ato5.hover .framer-l9l25m { bottom: 19px; top: unset; }", ".framer-J9pAc.framer-v-v5ato5.hover .framer-igg45 { bottom: unset; top: 19px; }", ".framer-J9pAc.framer-v-78tej9.hover .framer-igg45 { bottom: unset; }", '.framer-J9pAc[data-border="true"]::after, .framer-J9pAc [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }'];
var FrameriV9HRdqVh = withCSS8(Component5, css8, "framer-J9pAc");
var iV9HRdqVh_default = FrameriV9HRdqVh;
FrameriV9HRdqVh.displayName = "Menu Icons";
FrameriV9HRdqVh.defaultProps = { height: 48, width: 48 };
addPropertyControls13(FrameriV9HRdqVh, { variant: { options: ["w1G05DBlp", "iZnfCRvRX"], optionTitles: ["Default", "Close"], title: "Variant", type: ControlType19.Enum }, xziRj2ur1: { title: "Click", type: ControlType19.EventHandler } });
addFonts6(FrameriV9HRdqVh, [{ explicitInter: true, fonts: [] }], { supportsExplicitInterCodegen: true });

// http-url:https://framerusercontent.com/modules/vkoxveFKwMIVOEWNw962/UflG9dcdoNKrxKVvlTSx/YUuUrigPN.js
import { jsx as _jsx31 } from "react/jsx-runtime";
import { addFonts as addFonts7, addPropertyControls as addPropertyControls14, ControlType as ControlType20, cx as cx6, Link as Link2, SVG as SVG2, useComponentViewport as useComponentViewport6, useLocaleInfo as useLocaleInfo6, useVariantState as useVariantState6, withCSS as withCSS9 } from "./_framer-runtime.js";
import { LayoutGroup as LayoutGroup6, motion as motion8, MotionConfigContext as MotionConfigContext6 } from "framer-motion";
import * as React8 from "react";
import { useRef as useRef9 } from "react";
var cycleOrder3 = ["bU2AE9E11", "RZ0hy6snP"];
var serializationHash6 = "framer-pKpX2";
var variantClassNames6 = { bU2AE9E11: "framer-v-bi27kn", RZ0hy6snP: "framer-v-1qdc04t" };
function addPropertyOverrides3(overrides, ...variants) {
  const nextOverrides = {};
  variants?.forEach((variant) => variant && Object.assign(nextOverrides, overrides[variant]));
  return nextOverrides;
}
var transition16 = { bounce: 0.2, delay: 0, duration: 0.4, type: "spring" };
var Transition6 = ({ value, children }) => {
  const config = React8.useContext(MotionConfigContext6);
  const transition = value ?? config.transition;
  const contextValue = React8.useMemo(() => ({ ...config, transition }), [JSON.stringify(transition)]);
  return /* @__PURE__ */ _jsx31(MotionConfigContext6.Provider, { value: contextValue, children });
};
var humanReadableVariantMap3 = { "Black Logo": "bU2AE9E11", "White logo": "RZ0hy6snP" };
var Variants6 = motion8.create(React8.Fragment);
var getProps6 = ({ height, id, width, ...props }) => {
  return { ...props, variant: humanReadableVariantMap3[props.variant] ?? props.variant ?? "bU2AE9E11" };
};
var createLayoutDependency6 = (props, variants) => {
  if (props.layoutDependency)
    return variants.join("-") + props.layoutDependency;
  return variants.join("-");
};
var Component6 = /* @__PURE__ */ React8.forwardRef(function(props, ref) {
  const fallbackRef = useRef9(null);
  const refBinding = ref ?? fallbackRef;
  const defaultLayoutId = React8.useId();
  const { activeLocale, setLocale } = useLocaleInfo6();
  const componentViewport = useComponentViewport6();
  const { style, className: className5, layoutId, variant, ...restProps } = getProps6(props);
  const { baseVariant, classNames, clearLoadingGesture, gestureHandlers, gestureVariant, isLoading, setGestureState, setVariant, variants } = useVariantState6({ cycleOrder: cycleOrder3, defaultVariant: "bU2AE9E11", ref: refBinding, variant, variantClassNames: variantClassNames6 });
  const layoutDependency = createLayoutDependency6(props, variants);
  const sharedStyleClassNames = [];
  const scopingClassNames = cx6(serializationHash6, ...sharedStyleClassNames);
  return /* @__PURE__ */ _jsx31(LayoutGroup6, { id: layoutId ?? defaultLayoutId, children: /* @__PURE__ */ _jsx31(Variants6, { animate: variants, initial: false, children: /* @__PURE__ */ _jsx31(Transition6, { value: transition16, children: /* @__PURE__ */ _jsx31(motion8.div, { ...restProps, ...gestureHandlers, className: cx6(scopingClassNames, "framer-bi27kn", className5, classNames), "data-framer-name": "Black Logo", layoutDependency, layoutId: "contentNAVBAR__bU2AE9E11", ref: refBinding, style: { ...style }, ...addPropertyOverrides3({ RZ0hy6snP: { "data-framer-name": "White logo" } }, baseVariant, gestureVariant), children: /* @__PURE__ */ _jsx31(Link2, { href: { webPageId: "augiA20Il" }, motionChild: true, nodeId: "dfb1hgY4k", openInNewTab: false, scopeId: "YUuUrigPN", children: /* @__PURE__ */ _jsx31(SVG2, { as: "a", className: "framer-cenxm0 framer-4st7oj", "data-framer-name": "Logo Container", layout: "position", layoutDependency, layoutId: "contentNAVBAR__dfb1hgY4k", opacity: 1, svg: '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 128 32"><path d="M 126.956 30.117 L 127.129 30.325 C 126.991 30.498 126.055 31.538 124.217 31.538 C 120.335 31.538 118.74 29.285 118.74 24.674 C 118.74 21.762 118.463 19.266 113.02 19.266 L 110.42 19.266 L 110.42 30.567 L 113.297 30.567 L 113.297 31.191 L 103.729 31.191 L 103.729 30.567 L 106.641 30.567 L 106.641 7.549 L 103.729 7.549 L 103.729 6.925 L 113.159 6.925 C 118.185 6.925 122.172 8.693 122.172 13.095 C 122.172 16.423 119.849 18.261 116.556 18.954 C 120.508 19.647 122.727 21.242 122.727 25.541 C 122.727 28.279 122.9 30.914 124.876 30.914 C 126.193 30.914 126.783 30.255 126.956 30.117 Z M 110.42 18.642 L 113.193 18.642 C 117.423 18.642 118.22 15.765 118.22 13.095 C 118.22 10.426 117.423 7.549 113.193 7.549 L 110.42 7.549 Z" fill="var(--token-dc658d7b-72fa-4aad-a27d-bece44c5358e, rgb(0, 0, 0))"></path><path d="M 102.061 23.738 L 102.685 23.738 L 100.466 31.191 L 83.687 31.191 L 83.687 30.602 L 86.599 30.602 L 86.599 7.549 L 83.687 7.549 L 83.687 6.925 L 99.53 6.925 L 101.783 13.269 L 101.159 13.269 C 99.495 8.831 97.034 7.549 93.013 7.549 L 90.378 7.549 L 90.378 18.33 L 92.493 18.33 C 96.063 18.33 96.375 17.117 96.549 14.031 L 97.173 14.031 L 97.173 23.218 L 96.549 23.218 C 96.375 20.167 96.063 18.954 92.493 18.954 L 90.378 18.954 L 90.378 30.602 L 94.157 30.602 C 98.178 30.602 100.397 28.175 102.061 23.738 Z" fill="var(--token-dc658d7b-72fa-4aad-a27d-bece44c5358e, rgb(0, 0, 0))"></path><path d="M 81.949 7.549 L 79.037 7.549 L 79.037 30.602 L 81.949 30.602 L 81.949 31.191 L 72.346 31.191 L 72.346 30.602 L 75.258 30.602 L 75.258 7.549 L 72.346 7.549 L 72.346 6.925 L 81.949 6.925 Z" fill="var(--token-dc658d7b-72fa-4aad-a27d-bece44c5358e, rgb(0, 0, 0))"></path><path d="M 70.614 7.549 L 67.702 7.549 L 67.702 30.602 L 70.614 30.602 L 70.614 31.191 L 61.046 31.191 L 61.046 30.602 L 63.958 30.602 L 63.958 7.583 L 56.192 31.538 L 54.979 31.538 L 46.971 7.549 L 46.971 30.602 L 49.883 30.602 L 49.883 31.191 L 43.435 31.191 L 43.435 30.602 L 46.347 30.602 L 46.347 7.549 L 43.435 7.549 L 43.435 6.925 L 50.75 6.925 L 57.232 26.234 L 63.472 6.925 L 70.614 6.925 Z" fill="var(--token-dc658d7b-72fa-4aad-a27d-bece44c5358e, rgb(0, 0, 0))"></path><path d="M 35.251 6.925 L 41.699 6.925 L 41.699 7.549 L 38.787 7.549 L 38.787 23.461 C 38.787 28.938 35.459 31.538 30.744 31.538 C 25.891 31.538 21.904 29.701 21.904 23.53 L 21.904 7.549 L 18.992 7.549 L 18.992 6.925 L 28.595 6.925 L 28.595 7.549 L 25.683 7.549 L 25.683 23.322 C 25.683 28.487 27.069 30.914 31.091 30.914 C 35.632 30.914 38.163 28.175 38.163 23.218 L 38.163 7.549 L 35.251 7.549 Z" fill="var(--token-dc658d7b-72fa-4aad-a27d-bece44c5358e, rgb(0, 0, 0))"></path><path d="M 18.408 23.738 L 18.997 23.738 L 16.779 31.191 L 0 31.191 L 0 30.602 L 2.912 30.602 L 2.912 7.549 L 0 7.549 L 0 6.925 L 9.603 6.925 L 9.603 7.549 L 6.691 7.549 L 6.691 30.602 L 10.469 30.602 C 14.491 30.602 16.744 28.175 18.408 23.738 Z" fill="var(--token-dc658d7b-72fa-4aad-a27d-bece44c5358e, rgb(0, 0, 0))"></path><path d="M 96.306 0.497 L 93.567 0.462 L 91.73 5.835 L 92.25 5.835 Z" fill="var(--token-0638d9e5-02be-4d70-bbff-92933074afef, rgb(255, 43, 93))"></path></svg>', svgContentId: 10863734614, withExternalLayout: true, ...addPropertyOverrides3({ RZ0hy6snP: { svg: '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 128 32"><path d="M 127.063 30.142 L 127.236 30.35 C 127.098 30.524 126.161 31.565 124.322 31.565 C 120.436 31.565 118.84 29.309 118.84 24.695 C 118.84 21.78 118.563 19.282 113.115 19.282 L 110.513 19.282 L 110.513 30.593 L 113.393 30.593 L 113.393 31.218 L 103.817 31.218 L 103.817 30.593 L 106.731 30.593 L 106.731 7.555 L 103.817 7.555 L 103.817 6.931 L 113.254 6.931 C 118.285 6.931 122.275 8.7 122.275 13.106 C 122.275 16.437 119.95 18.276 116.654 18.97 C 120.61 19.664 122.83 21.26 122.83 25.562 C 122.83 28.303 123.004 30.94 124.981 30.94 C 126.3 30.94 126.89 30.281 127.063 30.142 Z M 110.513 18.658 L 113.289 18.658 C 117.522 18.658 118.32 15.778 118.32 13.106 C 118.32 10.435 117.522 7.555 113.289 7.555 L 110.513 7.555 Z" fill="var(--token-33520c8a-8f94-4344-be35-2051f71f3c37, rgb(255, 255, 255))"></path><path d="M 102.147 23.758 L 102.771 23.758 L 100.551 31.218 L 83.758 31.218 L 83.758 30.628 L 86.673 30.628 L 86.673 7.555 L 83.758 7.555 L 83.758 6.931 L 99.614 6.931 L 101.869 13.28 L 101.245 13.28 C 99.579 8.839 97.116 7.555 93.091 7.555 L 90.454 7.555 L 90.454 18.345 L 92.571 18.345 C 96.145 18.345 96.457 17.131 96.63 14.043 L 97.255 14.043 L 97.255 23.238 L 96.63 23.238 C 96.457 20.184 96.145 18.97 92.571 18.97 L 90.454 18.97 L 90.454 30.628 L 94.236 30.628 C 98.261 30.628 100.482 28.199 102.147 23.758 Z" fill="var(--token-33520c8a-8f94-4344-be35-2051f71f3c37, rgb(255, 255, 255))"></path><path d="M 82.018 7.555 L 79.104 7.555 L 79.104 30.628 L 82.018 30.628 L 82.018 31.218 L 72.407 31.218 L 72.407 30.628 L 75.322 30.628 L 75.322 7.555 L 72.407 7.555 L 72.407 6.931 L 82.018 6.931 Z" fill="var(--token-33520c8a-8f94-4344-be35-2051f71f3c37, rgb(255, 255, 255))"></path><path d="M 70.673 7.555 L 67.759 7.555 L 67.759 30.628 L 70.673 30.628 L 70.673 31.218 L 61.097 31.218 L 61.097 30.628 L 64.012 30.628 L 64.012 7.59 L 56.24 31.565 L 55.025 31.565 L 47.011 7.555 L 47.011 30.628 L 49.925 30.628 L 49.925 31.218 L 43.472 31.218 L 43.472 30.628 L 46.386 30.628 L 46.386 7.555 L 43.472 7.555 L 43.472 6.931 L 50.792 6.931 L 57.281 26.256 L 63.526 6.931 L 70.673 6.931 Z" fill="var(--token-33520c8a-8f94-4344-be35-2051f71f3c37, rgb(255, 255, 255))"></path><path d="M 35.281 6.931 L 41.734 6.931 L 41.734 7.555 L 38.82 7.555 L 38.82 23.48 C 38.82 28.962 35.489 31.565 30.77 31.565 C 25.913 31.565 21.923 29.726 21.923 23.55 L 21.923 7.555 L 19.008 7.555 L 19.008 6.931 L 28.619 6.931 L 28.619 7.555 L 25.704 7.555 L 25.704 23.342 C 25.704 28.511 27.092 30.94 31.117 30.94 C 35.662 30.94 38.195 28.199 38.195 23.238 L 38.195 7.555 L 35.281 7.555 Z" fill="var(--token-33520c8a-8f94-4344-be35-2051f71f3c37, rgb(255, 255, 255))"></path><path d="M 18.424 23.758 L 19.013 23.758 L 16.793 31.218 L 0 31.218 L 0 30.628 L 2.914 30.628 L 2.914 7.555 L 0 7.555 L 0 6.931 L 9.611 6.931 L 9.611 7.555 L 6.696 7.555 L 6.696 30.628 L 10.478 30.628 C 14.503 30.628 16.758 28.199 18.424 23.758 Z" fill="var(--token-33520c8a-8f94-4344-be35-2051f71f3c37, rgb(255, 255, 255))"></path><path d="M 96.387 0.497 L 93.646 0.462 L 91.808 5.84 L 92.328 5.84 Z" fill="var(--token-0638d9e5-02be-4d70-bbff-92933074afef, rgb(255, 43, 93))"></path></svg>', svgContentId: 10574992121 } }, baseVariant, gestureVariant) }) }) }) }) }) });
});
var css9 = ["@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }", ".framer-pKpX2.framer-4st7oj, .framer-pKpX2 .framer-4st7oj { display: block; }", ".framer-pKpX2.framer-bi27kn { align-content: center; align-items: center; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: min-content; }", ".framer-pKpX2 .framer-cenxm0 { flex: none; height: 32px; position: relative; text-decoration: none; width: 128px; }"];
var FramerYUuUrigPN = withCSS9(Component6, css9, "framer-pKpX2");
var YUuUrigPN_default = FramerYUuUrigPN;
FramerYUuUrigPN.displayName = "Logo Wrapper";
FramerYUuUrigPN.defaultProps = { height: 32, width: 128 };
addPropertyControls14(FramerYUuUrigPN, { variant: { options: ["bU2AE9E11", "RZ0hy6snP"], optionTitles: ["Black Logo", "White logo"], title: "Variant", type: ControlType20.Enum } });
addFonts7(FramerYUuUrigPN, [{ explicitInter: true, fonts: [] }], { supportsExplicitInterCodegen: true });

// http-url:https://framerusercontent.com/modules/0tcOJ5Ivfq9nrf7Q5sGQ/lNrEUrJnmd7RveBYgej1/H8_sCpPev.js
var LogoWrapperFonts = getFonts4(YUuUrigPN_default);
var CartIconButtonFonts = getFonts4(Heh21QtLn_default);
var MenuIconsFonts = getFonts4(iV9HRdqVh_default);
var serializationHash7 = "framer-Fo4Y3";
var variantClassNames7 = { GIOUKlgeK: "framer-v-p4st2f" };
var transition17 = { bounce: 0.2, delay: 0, duration: 0.4, type: "spring" };
var matchVariant = (...args) => {
  for (const arg of args) {
    if (arg && typeof arg === "string")
      return arg;
  }
  return void 0;
};
var Transition7 = ({ value, children }) => {
  const config = React9.useContext(MotionConfigContext7);
  const transition = value ?? config.transition;
  const contextValue = React9.useMemo(() => ({ ...config, transition }), [JSON.stringify(transition)]);
  return /* @__PURE__ */ _jsx32(MotionConfigContext7.Provider, { value: contextValue, children });
};
var Variants7 = motion9.create(React9.Fragment);
var getProps7 = ({ click, height, id, width, ...props }) => {
  return { ...props, hzDGakmZj: click ?? props.hzDGakmZj };
};
var createLayoutDependency7 = (props, variants) => {
  if (props.layoutDependency)
    return variants.join("-") + props.layoutDependency;
  return variants.join("-");
};
var Component7 = /* @__PURE__ */ React9.forwardRef(function(props, ref) {
  const fallbackRef = useRef10(null);
  const refBinding = ref ?? fallbackRef;
  const defaultLayoutId = React9.useId();
  const { activeLocale, setLocale } = useLocaleInfo7();
  const componentViewport = useComponentViewport7();
  const { style, className: className5, layoutId, variant, hzDGakmZj, ...restProps } = getProps7(props);
  const { baseVariant, classNames, clearLoadingGesture, gestureHandlers, gestureVariant, isLoading, setGestureState, setVariant, variants } = useVariantState7({ defaultVariant: "GIOUKlgeK", ref: refBinding, variant, variantClassNames: variantClassNames7 });
  const layoutDependency = createLayoutDependency7(props, variants);
  const { activeVariantCallback, delay } = useActiveVariantCallback2(baseVariant);
  const xziRj2ur1e1iw4y = activeVariantCallback(async (...args) => {
    if (hzDGakmZj) {
      const res = await hzDGakmZj(...args);
      if (res === false)
        return false;
    }
  });
  const sharedStyleClassNames = [];
  const scopingClassNames = cx7(serializationHash7, ...sharedStyleClassNames);
  return /* @__PURE__ */ _jsx32(LayoutGroup7, { id: layoutId ?? defaultLayoutId, children: /* @__PURE__ */ _jsx32(Variants7, { animate: variants, initial: false, children: /* @__PURE__ */ _jsx32(Transition7, { value: transition17, children: /* @__PURE__ */ _jsxs13(motion9.div, { ...restProps, ...gestureHandlers, className: cx7(scopingClassNames, "framer-p4st2f", className5, classNames), "data-framer-name": "Variant 1", layoutDependency, layoutId: "contentNAVBAR__GIOUKlgeK", ref: refBinding, style: { borderBottomLeftRadius: 15, borderBottomRightRadius: 15, borderTopLeftRadius: 15, borderTopRightRadius: 15, ...style }, children: [/* @__PURE__ */ _jsx32(ComponentViewportProvider4, { height: 32, y: (componentViewport?.y || 0) + (10 + ((componentViewport?.height || 68) - 20 - 32) / 2), children: /* @__PURE__ */ _jsx32(SmartComponentScopedContainer4, { className: "framer-4qra92-container", layoutDependency, layoutId: "contentNAVBAR__pgFVK9qAc-container", nodeId: "pgFVK9qAc", rendersWithMotion: true, scopeId: "H8_sCpPev", children: /* @__PURE__ */ _jsx32(YUuUrigPN_default, { height: "100%", id: "pgFVK9qAc", layoutId: "contentNAVBAR__pgFVK9qAc", variant: matchVariant("RZ0hy6snP"), width: "100%" }) }) }), /* @__PURE__ */ _jsxs13(motion9.div, { className: "framer-10y1mkk", "data-framer-name": "Right Nav", layoutDependency, layoutId: "contentNAVBAR__JU7KXOCRQ", children: [/* @__PURE__ */ _jsx32(ComponentViewportProvider4, { height: 48, y: (componentViewport?.y || 0) + (10 + ((componentViewport?.height || 68) - 20 - 48) / 2) + 0, children: /* @__PURE__ */ _jsx32(SmartComponentScopedContainer4, { className: "framer-299fy4-container", layoutDependency, layoutId: "contentNAVBAR__sssQ4zB4D-container", nodeId: "sssQ4zB4D", rendersWithMotion: true, scopeId: "H8_sCpPev", children: /* @__PURE__ */ _jsx32(Heh21QtLn_default, { height: "100%", id: "sssQ4zB4D", layoutId: "contentNAVBAR__sssQ4zB4D", width: "100%" }) }) }), /* @__PURE__ */ _jsx32(ComponentViewportProvider4, { height: 48, width: "48px", y: (componentViewport?.y || 0) + (10 + ((componentViewport?.height || 68) - 20 - 48) / 2) + 0, children: /* @__PURE__ */ _jsx32(SmartComponentScopedContainer4, { className: "framer-1szf1pq-container", layoutDependency, layoutId: "contentNAVBAR__UTJk7RCxl-container", nodeId: "UTJk7RCxl", rendersWithMotion: true, scopeId: "H8_sCpPev", children: /* @__PURE__ */ _jsx32(iV9HRdqVh_default, { height: "100%", id: "UTJk7RCxl", layoutId: "contentNAVBAR__UTJk7RCxl", style: { height: "100%", width: "100%" }, variant: matchVariant("w1G05DBlp"), width: "100%", xziRj2ur1: xziRj2ur1e1iw4y }) }) })] })] }) }) }) });
});
var css10 = ["@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }", ".framer-Fo4Y3.framer-93wfcg, .framer-Fo4Y3 .framer-93wfcg { display: block; }", ".framer-Fo4Y3.framer-p4st2f { align-content: center; align-items: center; display: flex; flex-direction: row; flex-wrap: nowrap; height: min-content; justify-content: space-between; overflow: visible; padding: 10px 10px 10px 20px; position: relative; width: 100%; }", ".framer-Fo4Y3 .framer-4qra92-container, .framer-Fo4Y3 .framer-299fy4-container { flex: none; height: auto; position: relative; width: auto; }", ".framer-Fo4Y3 .framer-10y1mkk { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: min-content; }", ".framer-Fo4Y3 .framer-1szf1pq-container { flex: none; height: 48px; position: relative; width: 48px; }"];
var FramerH8_sCpPev = withCSS10(Component7, css10, "framer-Fo4Y3");
var H8_sCpPev_default = FramerH8_sCpPev;
FramerH8_sCpPev.displayName = "Top Nav";
FramerH8_sCpPev.defaultProps = { height: 68, width: 700 };
addPropertyControls15(FramerH8_sCpPev, { hzDGakmZj: { title: "Click", type: ControlType21.EventHandler } });
addFonts8(FramerH8_sCpPev, [{ explicitInter: true, fonts: [] }, ...LogoWrapperFonts, ...CartIconButtonFonts, ...MenuIconsFonts], { supportsExplicitInterCodegen: true });
FramerH8_sCpPev.loader = { load: (props, context) => {
  const locale = context.locale;
  return Promise.allSettled([forwardLoader3(YUuUrigPN_default, {}, context), forwardLoader3(Heh21QtLn_default, {}, context), forwardLoader3(iV9HRdqVh_default, {}, context)]);
} };

// http-url:https://framerusercontent.com/modules/mxRTmPhbXCJr5dQZjAmU/coVbYDlakhf0F3T1B1zX/kpsTyNtdH.js
import { jsx as _jsx35, jsxs as _jsxs14 } from "react/jsx-runtime";
import { addFonts as addFonts9, addPropertyControls as addPropertyControls17, ComponentViewportProvider as ComponentViewportProvider5, ControlType as ControlType24, cx as cx8, getFonts as getFonts5, getFontsFromSharedStyle as getFontsFromSharedStyle2, Link as Link3, RichText as RichText4, SmartComponentScopedContainer as SmartComponentScopedContainer5, useActiveVariantCallback as useActiveVariantCallback3, useComponentViewport as useComponentViewport8, useLocaleInfo as useLocaleInfo8, useVariantState as useVariantState8, withCSS as withCSS11 } from "./_framer-runtime.js";
import { LayoutGroup as LayoutGroup8, motion as motion11, MotionConfigContext as MotionConfigContext8 } from "framer-motion";
import * as React12 from "react";
import { useRef as useRef12 } from "react";

// http-url:https://framerusercontent.com/modules/tYScH7LTqUtz5KUaUAYP/p8dptk4UIND8hbFWz9V7/Phosphor.js
import { jsx as _jsx34 } from "react/jsx-runtime";
import * as React11 from "react";
import { useState as useState5, useEffect as useEffect7, useRef as useRef11 } from "react";
import { addPropertyControls as addPropertyControls16, ControlType as ControlType23, RenderTarget as RenderTarget3 } from "./_framer-runtime.js";
import { motion as motion10 } from "framer-motion";

// http-url:https://framerusercontent.com/modules/DyldKav0OOAWR3bCAlhK/8c3l9FzyOlGpbPncYhfc/nullstate.js
import { jsx as _jsx33 } from "react/jsx-runtime";
import * as React10 from "react";
var containerStyles = {
  width: "100%",
  height: "100%",
  display: "flex",
  justifyContent: "center",
  alignItems: "center"
};
var emptyStateStyle = {
  ...containerStyles,
  borderRadius: 6,
  background: "rgba(149, 149, 149, 0.1)",
  border: "1px dashed rgba(149, 149, 149, 0.15)",
  color: "#a5a5a5",
  flexDirection: "column"
};
var NullState = /* @__PURE__ */ React10.forwardRef((_2, ref) => {
  return /* @__PURE__ */ _jsx33("div", {
    style: emptyStateStyle,
    ref
  });
});

// http-url:https://framerusercontent.com/modules/Qc8yuHkQmGO0kFiSWbkX/rVmMAFttOHuuiwSg6KjZ/House.js
var Component8;
var IconInner;
var Icon = (React14) => {
  if (!Component8) {
    Component8 = /* @__PURE__ */ new Map([
      [
        "bold",
        /* @__PURE__ */ React14.createElement(React14.Fragment, null, /* @__PURE__ */ React14.createElement("path", { d: "M222.14,105.85l-80-80a20,20,0,0,0-28.28,0l-80,80A19.86,19.86,0,0,0,28,120v96a12,12,0,0,0,12,12h64a12,12,0,0,0,12-12V164h24v52a12,12,0,0,0,12,12h64a12,12,0,0,0,12-12V120A19.86,19.86,0,0,0,222.14,105.85ZM204,204H164V152a12,12,0,0,0-12-12H104a12,12,0,0,0-12,12v52H52V121.65l76-76,76,76Z" }))
      ],
      [
        "duotone",
        /* @__PURE__ */ React14.createElement(React14.Fragment, null, /* @__PURE__ */ React14.createElement(
          "path",
          {
            d: "M216,120v96H152V152H104v64H40V120a8,8,0,0,1,2.34-5.66l80-80a8,8,0,0,1,11.32,0l80,80A8,8,0,0,1,216,120Z",
            opacity: "0.2"
          }
        ), /* @__PURE__ */ React14.createElement("path", { d: "M219.31,108.68l-80-80a16,16,0,0,0-22.62,0l-80,80A15.87,15.87,0,0,0,32,120v96a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V160h32v56a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V120A15.87,15.87,0,0,0,219.31,108.68ZM208,208H160V152a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8v56H48V120l80-80,80,80Z" }))
      ],
      [
        "fill",
        /* @__PURE__ */ React14.createElement(React14.Fragment, null, /* @__PURE__ */ React14.createElement("path", { d: "M224,120v96a8,8,0,0,1-8,8H160a8,8,0,0,1-8-8V164a4,4,0,0,0-4-4H108a4,4,0,0,0-4,4v52a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V120a16,16,0,0,1,4.69-11.31l80-80a16,16,0,0,1,22.62,0l80,80A16,16,0,0,1,224,120Z" }))
      ],
      [
        "light",
        /* @__PURE__ */ React14.createElement(React14.Fragment, null, /* @__PURE__ */ React14.createElement("path", { d: "M217.9,110.1l-80-80a14,14,0,0,0-19.8,0l-80,80A13.92,13.92,0,0,0,34,120v96a6,6,0,0,0,6,6h64a6,6,0,0,0,6-6V158h36v58a6,6,0,0,0,6,6h64a6,6,0,0,0,6-6V120A13.92,13.92,0,0,0,217.9,110.1ZM210,210H158V152a6,6,0,0,0-6-6H104a6,6,0,0,0-6,6v58H46V120a2,2,0,0,1,.58-1.42l80-80a2,2,0,0,1,2.84,0l80,80A2,2,0,0,1,210,120Z" }))
      ],
      [
        "regular",
        /* @__PURE__ */ React14.createElement(React14.Fragment, null, /* @__PURE__ */ React14.createElement("path", { d: "M219.31,108.68l-80-80a16,16,0,0,0-22.62,0l-80,80A15.87,15.87,0,0,0,32,120v96a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V160h32v56a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V120A15.87,15.87,0,0,0,219.31,108.68ZM208,208H160V152a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8v56H48V120l80-80,80,80Z" }))
      ],
      [
        "thin",
        /* @__PURE__ */ React14.createElement(React14.Fragment, null, /* @__PURE__ */ React14.createElement("path", { d: "M216.49,111.51l-80-80a12,12,0,0,0-17,0l-80,80A12,12,0,0,0,36,120v96a4,4,0,0,0,4,4h64a4,4,0,0,0,4-4V156h40v60a4,4,0,0,0,4,4h64a4,4,0,0,0,4-4V120A12,12,0,0,0,216.49,111.51ZM212,212H156V152a4,4,0,0,0-4-4H104a4,4,0,0,0-4,4v60H44V120a4,4,0,0,1,1.17-2.83l80-80a4,4,0,0,1,5.66,0l80,80A4,4,0,0,1,212,120Z" }))
      ]
    ]);
    IconInner = React14.forwardRef((props, ref) => /* @__PURE__ */ React14.createElement("g", { ref, ...props }, Component8.get(props.weight)));
  }
  return IconInner;
};
var House_default = Icon;

// http-url:https://framerusercontent.com/modules/Ma20hU0GGRxLxZphbywl/OSpwWF91FHPVFyQJjMHt/utils.js
import { useMemo as useMemo10 } from "react";
import { ControlType as ControlType22 } from "./_framer-runtime.js";
var defaultEvents = { onClick: { type: ControlType22.EventHandler }, onMouseDown: { type: ControlType22.EventHandler }, onMouseUp: { type: ControlType22.EventHandler }, onMouseEnter: { type: ControlType22.EventHandler }, onMouseLeave: { type: ControlType22.EventHandler } };
var findByArray = (arr, search) => arr.find((a3) => a3.toLowerCase().includes(search));
function useIconSelection(iconKeys2, selectByList, iconSearch = "", iconSelection, lowercaseIconKeyPairs2) {
  const iconSearchResult = useMemo10(() => {
    if (iconSearch == null || (iconSearch === null || iconSearch === void 0 ? void 0 : iconSearch.length) === 0)
      return null;
    const iconSearchTerm = iconSearch.toLowerCase().replace(/-|\s/g, "");
    var _iconSearchTerm;
    const searchResult = (_iconSearchTerm = lowercaseIconKeyPairs2[iconSearchTerm]) !== null && _iconSearchTerm !== void 0 ? _iconSearchTerm : findByArray(iconKeys2, iconSearchTerm);
    return searchResult;
  }, [iconSelection, iconSearch]);
  const name = selectByList ? iconSelection : iconSearchResult;
  return name;
}

// http-url:https://framerusercontent.com/modules/tYScH7LTqUtz5KUaUAYP/p8dptk4UIND8hbFWz9V7/Phosphor.js
var iconKeys = ["Acorn", "AddressBook", "AddressBookTabs", "AirTrafficControl", "Airplane", "AirplaneInFlight", "AirplaneLanding", "AirplaneTakeoff", "AirplaneTaxiing", "AirplaneTilt", "Airplay", "Alarm", "Alien", "AlignBottom", "AlignBottomSimple", "AlignCenterVertical", "AlignLeft", "AlignLeftSimple", "AlignRight", "AlignRightSimple", "AlignTop", "AlignTopSimple", "AmazonLogo", "Ambulance", "Anchor", "AnchorSimple", "AndroidLogo", "Angle", "AngularLogo", "Aperture", "AppStoreLogo", "AppWindow", "AppleLogo", "ApplePodcastsLogo", "ApproximateEquals", "Archive", "ArchiveBox", "ArchiveTray", "Armchair", "ArrowArcLeft", "ArrowArcRight", "ArrowBendDownLeft", "ArrowBendDownRight", "ArrowBendLeftDown", "ArrowBendLeftUp", "ArrowBendRightDown", "ArrowBendRightUp", "ArrowBendUpLeft", "ArrowBendUpRight", "ArrowCircleDown", "ArrowCircleDownLeft", "ArrowCircleDownRight", "ArrowCircleLeft", "ArrowCircleRight", "ArrowCircleUp", "ArrowCircleUpLeft", "ArrowCircleUpRight", "ArrowClockwise", "ArrowDown", "ArrowDownLeft", "ArrowDownRight", "ArrowElbowDownLeft", "ArrowElbowDownRight", "ArrowElbowLeft", "ArrowElbowLeftDown", "ArrowElbowLeftUp", "ArrowElbowRight", "ArrowElbowRightDown", "ArrowElbowRightUp", "ArrowElbowUpLeft", "ArrowElbowUpRight", "ArrowFatDown", "ArrowFatLeft", "ArrowFatLineDown", "ArrowFatLineLeft", "ArrowFatLineRight", "ArrowFatLineUp", "ArrowFatLinesDown", "ArrowFatLinesLeft", "ArrowFatLinesRight", "ArrowFatLinesUp", "ArrowFatRight", "ArrowFatUp", "ArrowLeft", "ArrowLineDown", "ArrowLineDownLeft", "ArrowLineDownRight", "ArrowLineLeft", "ArrowLineRight", "ArrowLineUp", "ArrowLineUpLeft", "ArrowLineUpRight", "ArrowRight", "ArrowSquareDown", "ArrowSquareDownLeft", "ArrowSquareDownRight", "ArrowSquareIn", "ArrowSquareLeft", "ArrowSquareOut", "ArrowSquareRight", "ArrowSquareUp", "ArrowSquareUpLeft", "ArrowSquareUpRight", "ArrowUDownLeft", "ArrowUDownRight", "ArrowULeftDown", "ArrowULeftUp", "ArrowURightDown", "ArrowURightUp", "ArrowUUpLeft", "ArrowUUpRight", "ArrowUp", "ArrowUpLeft", "ArrowUpRight", "ArrowsClockwise", "ArrowsDownUp", "ArrowsHorizontal", "ArrowsIn", "ArrowsInCardinal", "ArrowsInLineVertical", "ArrowsInSimple", "ArrowsLeftRight", "ArrowsMerge", "ArrowsOut", "ArrowsOutCardinal", "ArrowsOutSimple", "ArrowsSplit", "ArrowsVertical", "Article", "ArticleMedium", "ArticleNyTimes", "Asclepius", "Asterisk", "AsteriskSimple", "At", "Atom", "Avocado", "Axe", "Baby", "BabyCarriage", "Backpack", "Backspace", "Bag", "BagSimple", "Balloon", "Bandaids", "Bank", "Barbell", "Barcode", "Barn", "Barricade", "Baseball", "BaseballCap", "BaseballHelmet", "Basket", "Basketball", "Bathtub", "BatteryCharging", "BatteryEmpty", "BatteryFull", "BatteryHigh", "BatteryLow", "BatteryMedium", "BatteryPlus", "BatteryPlusVertical", "BatteryVerticalEmpty", "BatteryVerticalFull", "BatteryVerticalHigh", "BatteryVerticalLow", "BatteryWarning", "BeachBall", "Beanie", "Bed", "BeerBottle", "BeerStein", "BehanceLogo", "Bell", "BellRinging", "BellSimple", "BellSimpleRinging", "BellSimpleSlash", "BellSimpleZ", "BellSlash", "BellZ", "Belt", "BezierCurve", "Bicycle", "Binary", "Binoculars", "Biohazard", "Bird", "Blueprint", "Bluetooth", "BluetoothConnected", "BluetoothSlash", "BluetoothX", "Boat", "Bomb", "Bone", "Book", "BookBookmark", "BookOpen", "BookOpenText", "BookOpenUser", "BookUser", "Bookmark", "BookmarkSimple", "Bookmarks", "BookmarksSimple", "Books", "Boot", "Boules", "BoundingBox", "BowlFood", "BowlSteam", "BowlingBall", "BoxArrowDown", "BoxArrowUp", "BoxingGlove", "BracketsAngle", "BracketsCurly", "BracketsRound", "BracketsSquare", "Brain", "Brandy", "Bread", "Bridge", "Briefcase", "BriefcaseMetal", "Broadcast", "Broom", "Browser", "Browsers", "Bug", "BugBeetle", "BugDroid", "Building", "BuildingApartment", "BuildingOffice", "Buildings", "Bulldozer", "Bus", "Butterfly", "CableCar", "Cactus", "Cake", "Calculator", "Calendar", "CalendarBlank", "CalendarCheck", "CalendarDot", "CalendarDots", "CalendarHeart", "CalendarMinus", "CalendarPlus", "CalendarSlash", "CalendarStar", "CalendarX", "CallBell", "Camera", "CameraPlus", "CameraRotate", "CameraSlash", "Campfire", "Car", "CarBattery", "CarProfile", "CarSimple", "Cardholder", "Cards", "CardsThree", "CaretCircleDoubleUp", "CaretCircleDown", "CaretCircleLeft", "CaretCircleRight", "CaretCircleUp", "CaretCircleUpDown", "CaretDoubleDown", "CaretDoubleLeft", "CaretDoubleRight", "CaretDoubleUp", "CaretDown", "CaretLeft", "CaretLineDown", "CaretLineLeft", "CaretLineRight", "CaretLineUp", "CaretRight", "CaretUp", "CaretUpDown", "Carrot", "CashRegister", "CassetteTape", "CastleTurret", "Cat", "CellSignalFull", "CellSignalHigh", "CellSignalLow", "CellSignalMedium", "CellSignalNone", "CellSignalSlash", "CellSignalX", "CellTower", "Certificate", "Chair", "Chalkboard", "ChalkboardSimple", "ChalkboardTeacher", "Champagne", "ChargingStation", "ChartBar", "ChartBarHorizontal", "ChartDonut", "ChartLine", "ChartLineDown", "ChartLineUp", "ChartPie", "ChartPieSlice", "ChartPolar", "ChartScatter", "Chat", "ChatCentered", "ChatCenteredDots", "ChatCenteredSlash", "ChatCenteredText", "ChatCircle", "ChatCircleDots", "ChatCircleSlash", "ChatCircleText", "ChatDots", "ChatSlash", "ChatTeardrop", "ChatTeardropDots", "ChatTeardropSlash", "ChatTeardropText", "ChatText", "Chats", "ChatsCircle", "ChatsTeardrop", "Check", "CheckCircle", "CheckFat", "CheckSquare", "CheckSquareOffset", "Checkerboard", "Checks", "Cheers", "Cheese", "ChefHat", "Cherries", "Church", "Cigarette", "CigaretteSlash", "Circle", "CircleDashed", "CircleHalf", "CircleHalfTilt", "CircleNotch", "CirclesFour", "CirclesThree", "CirclesThreePlus", "Circuitry", "City", "Clipboard", "ClipboardText", "Clock", "ClockAfternoon", "ClockClockwise", "ClockCountdown", "ClockUser", "ClosedCaptioning", "Cloud", "CloudArrowDown", "CloudArrowUp", "CloudCheck", "CloudFog", "CloudLightning", "CloudMoon", "CloudRain", "CloudSlash", "CloudSnow", "CloudSun", "CloudWarning", "CloudX", "Clover", "Club", "CoatHanger", "CodaLogo", "Code", "CodeBlock", "CodeSimple", "CodepenLogo", "CodesandboxLogo", "Coffee", "CoffeeBean", "Coin", "CoinVertical", "Coins", "Columns", "ColumnsPlusLeft", "ColumnsPlusRight", "Command", "Compass", "CompassRose", "CompassTool", "ComputerTower", "Confetti", "ContactlessPayment", "Control", "Cookie", "CookingPot", "Copy", "CopySimple", "Copyleft", "Copyright", "CornersIn", "CornersOut", "Couch", "CourtBasketball", "Cow", "CowboyHat", "Cpu", "Crane", "CraneTower", "CreditCard", "Cricket", "Crop", "Cross", "Crosshair", "CrosshairSimple", "Crown", "CrownCross", "CrownSimple", "Cube", "CubeFocus", "CubeTransparent", "CurrencyBtc", "CurrencyCircleDollar", "CurrencyCny", "CurrencyDollar", "CurrencyDollarSimple", "CurrencyEth", "CurrencyEur", "CurrencyGbp", "CurrencyInr", "CurrencyJpy", "CurrencyKrw", "CurrencyKzt", "CurrencyNgn", "CurrencyRub", "Cursor", "CursorClick", "CursorText", "Cylinder", "Database", "Desk", "Desktop", "DesktopTower", "Detective", "DevToLogo", "DeviceMobile", "DeviceMobileCamera", "DeviceMobileSlash", "DeviceMobileSpeaker", "DeviceRotate", "DeviceTablet", "DeviceTabletCamera", "DeviceTabletSpeaker", "Devices", "Diamond", "DiamondsFour", "DiceFive", "DiceFour", "DiceOne", "DiceSix", "DiceThree", "DiceTwo", "Disc", "DiscoBall", "DiscordLogo", "Divide", "Dna", "Dog", "Door", "DoorOpen", "Dot", "DotOutline", "DotsNine", "DotsSix", "DotsSixVertical", "DotsThree", "DotsThreeCircle", "DotsThreeOutline", "DotsThreeVertical", "Download", "DownloadSimple", "Dress", "Dresser", "DribbbleLogo", "Drone", "Drop", "DropHalf", "DropHalfBottom", "DropSimple", "DropSlash", "DropboxLogo", "Ear", "EarSlash", "Egg", "EggCrack", "Eject", "EjectSimple", "Elevator", "Empty", "Engine", "Envelope", "EnvelopeOpen", "EnvelopeSimple", "EnvelopeSimpleOpen", "Equalizer", "Equals", "Eraser", "EscalatorDown", "EscalatorUp", "Exam", "ExclamationMark", "Exclude", "ExcludeSquare", "Export", "Eye", "EyeClosed", "EyeSlash", "Eyedropper", "EyedropperSample", "Eyeglasses", "Eyes", "FaceMask", "FacebookLogo", "Factory", "Faders", "FadersHorizontal", "FalloutShelter", "Fan", "Farm", "FastForward", "FastForwardCircle", "Feather", "FediverseLogo", "FigmaLogo", "File", "FileArchive", "FileArrowDown", "FileArrowUp", "FileAudio", "FileC", "FileCloud", "FileCode", "FileCpp", "FileCss", "FileCsv", "FileDashed", "FileDoc", "FileHtml", "FileImage", "FileIni", "FileJpg", "FileJs", "FileJsx", "FileLock", "FileMagnifyingGlass", "FileMd", "FileMinus", "FilePdf", "FilePlus", "FilePng", "FilePpt", "FilePy", "FileRs", "FileSql", "FileSvg", "FileText", "FileTs", "FileTsx", "FileTxt", "FileVideo", "FileVue", "FileX", "FileXls", "FileZip", "Files", "FilmReel", "FilmScript", "FilmSlate", "FilmStrip", "Fingerprint", "FingerprintSimple", "FinnTheHuman", "Fire", "FireExtinguisher", "FireSimple", "FireTruck", "FirstAid", "FirstAidKit", "Fish", "FishSimple", "Flag", "FlagBanner", "FlagBannerFold", "FlagCheckered", "FlagPennant", "Flame", "Flashlight", "Flask", "FlipHorizontal", "FlipVertical", "FloppyDisk", "FloppyDiskBack", "FlowArrow", "Flower", "FlowerLotus", "FlowerTulip", "FlyingSaucer", "Folder", "FolderDashed", "FolderLock", "FolderMinus", "FolderNotch", "FolderNotchMinus", "FolderNotchOpen", "FolderNotchPlus", "FolderOpen", "FolderPlus", "FolderSimple", "FolderSimpleDashed", "FolderSimpleLock", "FolderSimpleMinus", "FolderSimplePlus", "FolderSimpleStar", "FolderSimpleUser", "FolderStar", "FolderUser", "Folders", "Football", "FootballHelmet", "Footprints", "ForkKnife", "FourK", "FrameCorners", "FramerLogo", "Function", "Funnel", "FunnelSimple", "FunnelSimpleX", "FunnelX", "GameController", "Garage", "GasCan", "GasPump", "Gauge", "Gavel", "Gear", "GearFine", "GearSix", "GenderFemale", "GenderIntersex", "GenderMale", "GenderNeuter", "GenderNonbinary", "GenderTransgender", "Ghost", "Gif", "Gift", "GitBranch", "GitCommit", "GitDiff", "GitFork", "GitMerge", "GitPullRequest", "GithubLogo", "GitlabLogo", "GitlabLogoSimple", "Globe", "GlobeHemisphereEast", "GlobeHemisphereWest", "GlobeSimple", "GlobeSimpleX", "GlobeStand", "GlobeX", "Goggles", "Golf", "GoodreadsLogo", "GoogleCardboardLogo", "GoogleChromeLogo", "GoogleDriveLogo", "GoogleLogo", "GooglePhotosLogo", "GooglePlayLogo", "GooglePodcastsLogo", "Gps", "GpsFix", "GpsSlash", "Gradient", "GraduationCap", "Grains", "GrainsSlash", "Graph", "GraphicsCard", "GreaterThan", "GreaterThanOrEqual", "GridFour", "GridNine", "Guitar", "HairDryer", "Hamburger", "Hammer", "Hand", "HandArrowDown", "HandArrowUp", "HandCoins", "HandDeposit", "HandEye", "HandFist", "HandGrabbing", "HandHeart", "HandPalm", "HandPeace", "HandPointing", "HandSoap", "HandSwipeLeft", "HandSwipeRight", "HandTap", "HandWaving", "HandWithdraw", "Handbag", "HandbagSimple", "HandsClapping", "HandsPraying", "Handshake", "HardDrive", "HardDrives", "HardHat", "Hash", "HashStraight", "HeadCircuit", "Headlights", "Headphones", "Headset", "Heart", "HeartBreak", "HeartHalf", "HeartStraight", "HeartStraightBreak", "Heartbeat", "Hexagon", "HighDefinition", "HighHeel", "Highlighter", "HighlighterCircle", "Hockey", "Hoodie", "Horse", "Hospital", "Hourglass", "HourglassHigh", "HourglassLow", "HourglassMedium", "HourglassSimple", "HourglassSimpleHigh", "HourglassSimpleLow", "House", "HouseLine", "HouseSimple", "Hurricane", "IceCream", "IdentificationBadge", "IdentificationCard", "Image", "ImageBroken", "ImageSquare", "Images", "ImagesSquare", "Infinity", "Info", "InstagramLogo", "Intersect", "IntersectSquare", "IntersectThree", "Intersection", "Invoice", "Island", "Jar", "JarLabel", "Jeep", "Joystick", "Kanban", "Key", "KeyReturn", "Keyboard", "Keyhole", "Knife", "Ladder", "LadderSimple", "Lamp", "LampPendant", "Laptop", "Lasso", "LastfmLogo", "Layout", "Leaf", "Lectern", "Lego", "LegoSmiley", "LessThan", "LessThanOrEqual", "LetterCircleH", "LetterCircleP", "LetterCircleV", "Lifebuoy", "Lightbulb", "LightbulbFilament", "Lighthouse", "Lightning", "LightningA", "LightningSlash", "LineSegment", "LineSegments", "LineVertical", "Link", "LinkBreak", "LinkSimple", "LinkSimpleBreak", "LinkSimpleHorizontal", "LinkedinLogo", "LinktreeLogo", "LinuxLogo", "List", "ListBullets", "ListChecks", "ListDashes", "ListHeart", "ListMagnifyingGlass", "ListNumbers", "ListPlus", "ListStar", "Lock", "LockKey", "LockKeyOpen", "LockLaminated", "LockLaminatedOpen", "LockOpen", "LockSimple", "LockSimpleOpen", "Lockers", "Log", "MagicWand", "Magnet", "MagnetStraight", "MagnifyingGlass", "MagnifyingGlassMinus", "MagnifyingGlassPlus", "Mailbox", "MapPin", "MapPinArea", "MapPinLine", "MapPinPlus", "MapPinSimple", "MapPinSimpleArea", "MapPinSimpleLine", "MapTrifold", "MarkdownLogo", "MarkerCircle", "Martini", "MaskHappy", "MaskSad", "MastodonLogo", "MathOperations", "MatrixLogo", "Medal", "MedalMilitary", "MediumLogo", "Megaphone", "MegaphoneSimple", "MemberOf", "Memory", "MessengerLogo", "MetaLogo", "Meteor", "Metronome", "Microphone", "MicrophoneSlash", "MicrophoneStage", "Microscope", "MicrosoftExcelLogo", "MicrosoftOutlookLogo", "MicrosoftTeamsLogo", "MicrosoftWordLogo", "Minus", "MinusCircle", "MinusSquare", "Money", "MoneyWavy", "Monitor", "MonitorArrowUp", "MonitorPlay", "Moon", "MoonStars", "Moped", "MopedFront", "Mosque", "Motorcycle", "Mountains", "Mouse", "MouseLeftClick", "MouseMiddleClick", "MouseRightClick", "MouseScroll", "MouseSimple", "MusicNote", "MusicNoteSimple", "MusicNotes", "MusicNotesMinus", "MusicNotesPlus", "MusicNotesSimple", "NavigationArrow", "Needle", "Network", "NetworkSlash", "NetworkX", "Newspaper", "NewspaperClipping", "NotEquals", "NotMemberOf", "NotSubsetOf", "NotSupersetOf", "Notches", "Note", "NoteBlank", "NotePencil", "Notebook", "Notepad", "Notification", "NotionLogo", "NuclearPlant", "NumberCircleEight", "NumberCircleFive", "NumberCircleFour", "NumberCircleNine", "NumberCircleOne", "NumberCircleSeven", "NumberCircleSix", "NumberCircleThree", "NumberCircleTwo", "NumberCircleZero", "NumberEight", "NumberFive", "NumberFour", "NumberNine", "NumberOne", "NumberSeven", "NumberSix", "NumberSquareEight", "NumberSquareFive", "NumberSquareFour", "NumberSquareNine", "NumberSquareOne", "NumberSquareSeven", "NumberSquareSix", "NumberSquareThree", "NumberSquareTwo", "NumberSquareZero", "NumberThree", "NumberTwo", "NumberZero", "Numpad", "Nut", "NyTimesLogo", "Octagon", "OfficeChair", "Onigiri", "OpenAiLogo", "Option", "Orange", "OrangeSlice", "Oven", "Package", "PaintBrush", "PaintBrushBroad", "PaintBrushHousehold", "PaintBucket", "PaintRoller", "Palette", "Panorama", "Pants", "PaperPlane", "PaperPlaneRight", "PaperPlaneTilt", "Paperclip", "PaperclipHorizontal", "Parachute", "Paragraph", "Parallelogram", "Park", "Password", "Path", "PatreonLogo", "Pause", "PauseCircle", "PawPrint", "PaypalLogo", "Peace", "Pen", "PenNib", "PenNibStraight", "Pencil", "PencilCircle", "PencilLine", "PencilRuler", "PencilSimple", "PencilSimpleLine", "PencilSimpleSlash", "PencilSlash", "Pentagon", "Pentagram", "Pepper", "Percent", "Person", "PersonArmsSpread", "PersonSimple", "PersonSimpleBike", "PersonSimpleCircle", "PersonSimpleHike", "PersonSimpleRun", "PersonSimpleSki", "PersonSimpleSwim", "PersonSimpleTaiChi", "PersonSimpleThrow", "PersonSimpleWalk", "Perspective", "Phone", "PhoneCall", "PhoneDisconnect", "PhoneIncoming", "PhoneList", "PhoneOutgoing", "PhonePause", "PhonePlus", "PhoneSlash", "PhoneTransfer", "PhoneX", "PhosphorLogo", "Pi", "PianoKeys", "PicnicTable", "PictureInPicture", "PiggyBank", "Pill", "PingPong", "PintGlass", "PinterestLogo", "Pinwheel", "Pipe", "PipeWrench", "PixLogo", "Pizza", "Placeholder", "Planet", "Plant", "Play", "PlayCircle", "PlayPause", "Playlist", "Plug", "PlugCharging", "Plugs", "PlugsConnected", "Plus", "PlusCircle", "PlusMinus", "PlusSquare", "PokerChip", "PoliceCar", "Polygon", "Popcorn", "Popsicle", "PottedPlant", "Power", "Prescription", "Presentation", "PresentationChart", "Printer", "Prohibit", "ProhibitInset", "ProjectorScreen", "ProjectorScreenChart", "Pulse", "PushPin", "PushPinSimple", "PushPinSimpleSlash", "PushPinSlash", "PuzzlePiece", "QrCode", "Question", "QuestionMark", "Queue", "Quotes", "Rabbit", "Racquet", "Radical", "Radio", "RadioButton", "Radioactive", "Rainbow", "RainbowCloud", "Ranking", "ReadCvLogo", "Receipt", "ReceiptX", "Record", "Rectangle", "RectangleDashed", "Recycle", "RedditLogo", "Repeat", "RepeatOnce", "ReplitLogo", "Resize", "Rewind", "RewindCircle", "RoadHorizon", "Robot", "Rocket", "RocketLaunch", "Rows", "RowsPlusBottom", "RowsPlusTop", "Rss", "RssSimple", "Rug", "Ruler", "Sailboat", "Scales", "Scan", "ScanSmiley", "Scissors", "Scooter", "Screencast", "Screwdriver", "Scribble", "ScribbleLoop", "Scroll", "Seal", "SealCheck", "SealPercent", "SealQuestion", "SealWarning", "Seat", "Seatbelt", "SecurityCamera", "Selection", "SelectionAll", "SelectionBackground", "SelectionForeground", "SelectionInverse", "SelectionPlus", "SelectionSlash", "Shapes", "Share", "ShareFat", "ShareNetwork", "Shield", "ShieldCheck", "ShieldCheckered", "ShieldChevron", "ShieldPlus", "ShieldSlash", "ShieldStar", "ShieldWarning", "ShippingContainer", "ShirtFolded", "ShootingStar", "ShoppingBag", "ShoppingBagOpen", "ShoppingCart", "ShoppingCartSimple", "Shovel", "Shower", "Shrimp", "Shuffle", "ShuffleAngular", "ShuffleSimple", "Sidebar", "SidebarSimple", "Sigma", "SignIn", "SignOut", "Signature", "Signpost", "SimCard", "Siren", "SketchLogo", "SkipBack", "SkipBackCircle", "SkipForward", "SkipForwardCircle", "Skull", "SkypeLogo", "SlackLogo", "Sliders", "SlidersHorizontal", "Slideshow", "Smiley", "SmileyAngry", "SmileyBlank", "SmileyMeh", "SmileyMelting", "SmileyNervous", "SmileySad", "SmileySticker", "SmileyWink", "SmileyXEyes", "SnapchatLogo", "Sneaker", "SneakerMove", "Snowflake", "SoccerBall", "Sock", "SolarPanel", "SolarRoof", "SortAscending", "SortDescending", "SoundcloudLogo", "Spade", "Sparkle", "SpeakerHifi", "SpeakerHigh", "SpeakerLow", "SpeakerNone", "SpeakerSimpleHigh", "SpeakerSimpleLow", "SpeakerSimpleNone", "SpeakerSimpleSlash", "SpeakerSimpleX", "SpeakerSlash", "SpeakerX", "Speedometer", "Sphere", "Spinner", "SpinnerBall", "SpinnerGap", "Spiral", "SplitHorizontal", "SplitVertical", "SpotifyLogo", "SprayBottle", "Square", "SquareHalf", "SquareHalfBottom", "SquareLogo", "SquareSplitVertical", "SquaresFour", "Stack", "StackMinus", "StackOverflowLogo", "StackPlus", "StackSimple", "Stairs", "Stamp", "StandardDefinition", "Star", "StarAndCrescent", "StarFour", "StarHalf", "StarOfDavid", "SteamLogo", "SteeringWheel", "Steps", "Stethoscope", "Sticker", "Stool", "Stop", "StopCircle", "Storefront", "Strategy", "StripeLogo", "Student", "SubsetOf", "SubsetProperOf", "Subtitles", "SubtitlesSlash", "Subtract", "SubtractSquare", "Subway", "Suitcase", "SuitcaseRolling", "SuitcaseSimple", "Sun", "SunDim", "SunHorizon", "Sunglasses", "SupersetOf", "SupersetProperOf", "Swap", "Swatches", "SwimmingPool", "Sword", "Synagogue", "Syringe", "TShirt", "Table", "Tabs", "Tag", "TagChevron", "TagSimple", "Target", "Taxi", "TeaBag", "TelegramLogo", "Television", "TelevisionSimple", "TennisBall", "Tent", "Terminal", "TerminalWindow", "TestTube", "TextAUnderline", "TextAa", "TextAlignCenter", "TextAlignJustify", "TextAlignLeft", "TextAlignRight", "TextB", "TextColumns", "TextH", "TextHFive", "TextHFour", "TextHOne", "TextHSix", "TextHThree", "TextHTwo", "TextIndent", "TextItalic", "TextOutdent", "TextStrikethrough", "TextSubscript", "TextSuperscript", "TextT", "TextTSlash", "TextUnderline", "Textbox", "Thermometer", "ThermometerCold", "ThermometerHot", "ThermometerSimple", "ThreadsLogo", "ThreeD", "ThumbsDown", "ThumbsUp", "Ticket", "TidalLogo", "TiktokLogo", "Tilde", "Timer", "TipJar", "Tipi", "Tire", "ToggleLeft", "ToggleRight", "Toilet", "ToiletPaper", "Toolbox", "Tooth", "Tornado", "Tote", "ToteSimple", "Towel", "Tractor", "Trademark", "TrademarkRegistered", "TrafficCone", "TrafficSign", "TrafficSignal", "Train", "TrainRegional", "TrainSimple", "Tram", "Translate", "Trash", "TrashSimple", "Tray", "TrayArrowDown", "TrayArrowUp", "TreasureChest", "Tree", "TreeEvergreen", "TreePalm", "TreeStructure", "TreeView", "TrendDown", "TrendUp", "Triangle", "TriangleDashed", "Trolley", "TrolleySuitcase", "Trophy", "Truck", "TruckTrailer", "TumblrLogo", "TwitchLogo", "TwitterLogo", "Umbrella", "UmbrellaSimple", "Union", "Unite", "UniteSquare", "Upload", "UploadSimple", "Usb", "User", "UserCheck", "UserCircle", "UserCircleCheck", "UserCircleDashed", "UserCircleGear", "UserCircleMinus", "UserCirclePlus", "UserFocus", "UserGear", "UserList", "UserMinus", "UserPlus", "UserRectangle", "UserSound", "UserSquare", "UserSwitch", "Users", "UsersFour", "UsersThree", "Van", "Vault", "VectorThree", "VectorTwo", "Vibrate", "Video", "VideoCamera", "VideoCameraSlash", "VideoConference", "Vignette", "VinylRecord", "VirtualReality", "Virus", "Visor", "Voicemail", "Volleyball", "Wall", "Wallet", "Warehouse", "Warning", "WarningCircle", "WarningDiamond", "WarningOctagon", "WashingMachine", "Watch", "WaveSawtooth", "WaveSine", "WaveSquare", "WaveTriangle", "Waveform", "WaveformSlash", "Waves", "Webcam", "WebcamSlash", "WebhooksLogo", "WechatLogo", "WhatsappLogo", "Wheelchair", "WheelchairMotion", "WifiHigh", "WifiLow", "WifiMedium", "WifiNone", "WifiSlash", "WifiX", "Wind", "Windmill", "WindowsLogo", "Wine", "Wrench", "X", "XCircle", "XLogo", "XSquare", "Yarn", "YinYang", "YoutubeLogo"];
var moduleBaseUrl = "https://framer.com/m/phosphor-icons/";
var weightOptions = ["thin", "light", "regular", "bold", "fill", "duotone"];
var lowercaseIconKeyPairs = iconKeys.reduce((res, key) => {
  res[key.toLowerCase()] = key;
  return res;
}, {});
function Icon2(props) {
  const { color, selectByList, iconSearch, iconSelection, onClick, onMouseDown, onMouseUp, onMouseEnter, onMouseLeave, weight, mirrored } = props;
  const isMounted = useRef11(false);
  const iconKey = useIconSelection(iconKeys, selectByList, iconSearch, iconSelection, lowercaseIconKeyPairs);
  const [SelectedIcon, setSelectedIcon] = useState5(iconKey === "Home" ? House_default(React11) : null);
  async function importModule() {
    try {
      const version = "0.0.57";
      const iconModuleUrl = `${moduleBaseUrl}${iconKey}.js@${version}`;
      const module = await import(
        /* webpackIgnore: true */
        iconModuleUrl
      );
      if (isMounted.current)
        setSelectedIcon(module.default(React11));
    } catch (err) {
      if (isMounted.current)
        setSelectedIcon(null);
    }
  }
  useEffect7(() => {
    isMounted.current = true;
    importModule();
    return () => {
      isMounted.current = false;
    };
  }, [iconKey]);
  const isOnCanvas = RenderTarget3.current() === RenderTarget3.canvas;
  const emptyState = isOnCanvas ? /* @__PURE__ */ _jsx34(NullState, {}) : null;
  return /* @__PURE__ */ _jsx34(motion10.div, { style: { display: "contents" }, onClick, onMouseEnter, onMouseLeave, onMouseDown, onMouseUp, children: SelectedIcon ? /* @__PURE__ */ _jsx34("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 256 256", style: { userSelect: "none", width: "100%", height: "100%", display: "inline-block", fill: color, color, flexShrink: 0, transform: mirrored ? "scale(-1, 1)" : void 0 }, focusable: "false", color, children: /* @__PURE__ */ _jsx34(SelectedIcon, { color, weight }) }) : emptyState });
}
Icon2.displayName = "Phosphor";
Icon2.defaultProps = { width: 24, height: 24, iconSelection: "House", iconSearch: "House", color: "#66F", selectByList: true, weight: "regular", mirrored: false };
addPropertyControls16(Icon2, { selectByList: { type: ControlType23.Boolean, title: "Select", enabledTitle: "List", disabledTitle: "Search", defaultValue: Icon2.defaultProps.selectByList }, iconSelection: { type: ControlType23.Enum, options: iconKeys, defaultValue: Icon2.defaultProps.iconSelection, title: "Name", hidden: ({ selectByList }) => !selectByList, description: "Find every icon name on the [Phosphor site](https://phosphoricons.com/)" }, iconSearch: { type: ControlType23.String, title: "Name", placeholder: "Menu, Wifi, Box\u2026", hidden: ({ selectByList }) => selectByList }, color: { type: ControlType23.Color, title: "Color", defaultValue: Icon2.defaultProps.color }, weight: { type: ControlType23.Enum, title: "Weight", optionTitles: weightOptions.map((piece) => piece.charAt(0).toUpperCase() + piece.slice(1)), options: weightOptions, defaultValue: Icon2.defaultProps.weight }, mirrored: { type: ControlType23.Boolean, enabledTitle: "Yes", disabledTitle: "No", defaultValue: Icon2.defaultProps.mirrored }, ...defaultEvents });

// http-url:https://framerusercontent.com/modules/9PzovomOFXmo1P68BT3O/mxMtVkEcUDxslt9DyCdj/DiCseM47V.js
import { fontStore as fontStore4 } from "./_framer-runtime.js";
fontStore4.loadFonts(["FS;Poppins-medium", "FS;Poppins-bold", "FS;Poppins-bold italic", "FS;Poppins-medium italic"]);
var fonts4 = [{ explicitInter: true, fonts: [{ cssFamilyName: "Poppins", source: "fontshare", style: "normal", uiFamilyName: "Poppins", url: "https://framerusercontent.com/third-party-assets/fontshare/wf/K4RHKGAGLQZBXEZQT2O2AGSLKJF2E4YC/JRUTXNFPWLFGIEVSSEYOW7EP7TYM3V6A/UCDYLFFGLZRGCFY5GYDYM5LDB52BAR5M.woff2", weight: "500" }, { cssFamilyName: "Poppins", source: "fontshare", style: "normal", uiFamilyName: "Poppins", url: "https://framerusercontent.com/third-party-assets/fontshare/wf/EOHGWBZYYKO6R4PWP4S2B3FFWHHBEZN6/UWQLMF4AFWLXCJQCFV3WRVYC77KZXPRB/FYG6OCH7XOLUUSZTIZE65ATBZWF623O4.woff2", weight: "700" }, { cssFamilyName: "Poppins", source: "fontshare", style: "italic", uiFamilyName: "Poppins", url: "https://framerusercontent.com/third-party-assets/fontshare/wf/JQL34MORONR7D7BXOVTX3KBGJGEJQ5BJ/CKUZVY5SFANCFAT7FS3MP6ZL4BMEWCJE/NOLRWF3JBJ434MILPG5RB6R2B4HGRSZB.woff2", weight: "700" }, { cssFamilyName: "Poppins", source: "fontshare", style: "italic", uiFamilyName: "Poppins", url: "https://framerusercontent.com/third-party-assets/fontshare/wf/4HH4RITHYMRL7VREMN2WV2L6LQZKPRWE/ZWMGJ4LKTJ4NT5NKCHS5WLI6CRRRO2SE/OFRM3ATAEVJKZWGG6S4JN4P6SBPN2BLD.woff2", weight: "500" }] }];
var css11 = [`.framer-PBnh9 .framer-styles-preset-28so70:not(.rich-text-wrapper), .framer-PBnh9 .framer-styles-preset-28so70.rich-text-wrapper h3 { --framer-font-family: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-family-bold: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-family-bold-italic: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-family-italic: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 30px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 500; --framer-letter-spacing: 0px; --framer-line-height: 1.4em; --framer-paragraph-spacing: 40px; --framer-text-alignment: left; --framer-text-color: #000000; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; }`, `@media (max-width: 1199px) and (min-width: 810px) { .framer-PBnh9 .framer-styles-preset-28so70:not(.rich-text-wrapper), .framer-PBnh9 .framer-styles-preset-28so70.rich-text-wrapper h3 { --framer-font-family: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-family-bold: "Geist", "Geist Placeholder", sans-serif; --framer-font-family-bold-italic: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-family-italic: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 26px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 500; --framer-letter-spacing: 0px; --framer-line-height: 1.3em; --framer-paragraph-spacing: 40px; --framer-text-alignment: left; --framer-text-color: #000000; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`, `@media (max-width: 809px) and (min-width: 0px) { .framer-PBnh9 .framer-styles-preset-28so70:not(.rich-text-wrapper), .framer-PBnh9 .framer-styles-preset-28so70.rich-text-wrapper h3 { --framer-font-family: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-family-bold: "Geist", "Geist Placeholder", sans-serif; --framer-font-family-bold-italic: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-family-italic: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 22px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 500; --framer-letter-spacing: 0px; --framer-line-height: 1.3em; --framer-paragraph-spacing: 40px; --framer-text-alignment: left; --framer-text-color: #000000; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`];
var className4 = "framer-PBnh9";

// http-url:https://framerusercontent.com/modules/mxRTmPhbXCJr5dQZjAmU/coVbYDlakhf0F3T1B1zX/kpsTyNtdH.js
var PhosphorFonts = getFonts5(Icon2);
var enabledGestures2 = { MXL0GplFD: { hover: true } };
var cycleOrder4 = ["MXL0GplFD", "cusGd_dJK"];
var serializationHash8 = "framer-C0xia";
var variantClassNames8 = { cusGd_dJK: "framer-v-gverk3", MXL0GplFD: "framer-v-1ak6yty" };
function addPropertyOverrides4(overrides, ...variants) {
  const nextOverrides = {};
  variants?.forEach((variant) => variant && Object.assign(nextOverrides, overrides[variant]));
  return nextOverrides;
}
var transition18 = { delay: 0, duration: 0.3, ease: [0.44, 0, 0.56, 1], type: "tween" };
var Transition8 = ({ value, children }) => {
  const config = React12.useContext(MotionConfigContext8);
  const transition = value ?? config.transition;
  const contextValue = React12.useMemo(() => ({ ...config, transition }), [JSON.stringify(transition)]);
  return /* @__PURE__ */ _jsx35(MotionConfigContext8.Provider, { value: contextValue, children });
};
var humanReadableVariantMap4 = { Desktop: "MXL0GplFD", Mobile: "cusGd_dJK" };
var Variants8 = motion11.create(React12.Fragment);
var getProps8 = ({ click, color, height, hoverColor, id, link, newTab, title, width, ...props }) => {
  return { ...props, c5y5jGib6: hoverColor ?? props.c5y5jGib6 ?? "rgba(255, 255, 255, 0.8)", geKc3MUeQ: click ?? props.geKc3MUeQ, L6SMpqYTz: color ?? props.L6SMpqYTz ?? "rgb(0, 0, 0)", rRIZ3sxHm: title ?? props.rRIZ3sxHm ?? "Home", ujxcJ9Iyw: newTab ?? props.ujxcJ9Iyw, variant: humanReadableVariantMap4[props.variant] ?? props.variant ?? "MXL0GplFD", zMQuUDEFX: link ?? props.zMQuUDEFX };
};
var createLayoutDependency8 = (props, variants) => {
  if (props.layoutDependency)
    return variants.join("-") + props.layoutDependency;
  return variants.join("-");
};
var Component9 = /* @__PURE__ */ React12.forwardRef(function(props, ref) {
  const fallbackRef = useRef12(null);
  const refBinding = ref ?? fallbackRef;
  const defaultLayoutId = React12.useId();
  const { activeLocale, setLocale } = useLocaleInfo8();
  const componentViewport = useComponentViewport8();
  const { style, className: className5, layoutId, variant, rRIZ3sxHm, zMQuUDEFX, ujxcJ9Iyw, geKc3MUeQ, L6SMpqYTz, c5y5jGib6, ...restProps } = getProps8(props);
  const { baseVariant, classNames, clearLoadingGesture, gestureHandlers, gestureVariant, isLoading, setGestureState, setVariant, variants } = useVariantState8({ cycleOrder: cycleOrder4, defaultVariant: "MXL0GplFD", enabledGestures: enabledGestures2, ref: refBinding, variant, variantClassNames: variantClassNames8 });
  const layoutDependency = createLayoutDependency8(props, variants);
  const { activeVariantCallback, delay } = useActiveVariantCallback3(baseVariant);
  const onTapuh26d0 = activeVariantCallback(async (...args) => {
    setGestureState({ isPressed: false });
    if (geKc3MUeQ) {
      const res = await geKc3MUeQ(...args);
      if (res === false)
        return false;
    }
  });
  const sharedStyleClassNames = [className4];
  const scopingClassNames = cx8(serializationHash8, ...sharedStyleClassNames);
  return /* @__PURE__ */ _jsx35(LayoutGroup8, { id: layoutId ?? defaultLayoutId, children: /* @__PURE__ */ _jsx35(Variants8, { animate: variants, initial: false, children: /* @__PURE__ */ _jsx35(Transition8, { value: transition18, children: /* @__PURE__ */ _jsx35(Link3, { href: zMQuUDEFX, motionChild: true, nodeId: "MXL0GplFD", openInNewTab: ujxcJ9Iyw, scopeId: "kpsTyNtdH", children: /* @__PURE__ */ _jsxs14(motion11.a, { ...restProps, ...gestureHandlers, className: `${cx8(scopingClassNames, "framer-1ak6yty", className5, classNames)} framer-17y1p2j`, "data-framer-name": "Desktop", "data-highlight": true, layoutDependency, layoutId: "contentNAVBAR__MXL0GplFD", onTap: onTapuh26d0, ref: refBinding, style: { ...style }, ...addPropertyOverrides4({ "MXL0GplFD-hover": { "data-framer-name": void 0 }, cusGd_dJK: { "data-framer-name": "Mobile" } }, baseVariant, gestureVariant), children: [/* @__PURE__ */ _jsx35(RichText4, { __fromCanvasComponent: true, children: /* @__PURE__ */ _jsx35(React12.Fragment, { children: /* @__PURE__ */ _jsx35(motion11.h3, { className: "framer-styles-preset-28so70", "data-styles-preset": "DiCseM47V", dir: "auto", style: { "--framer-text-color": "var(--extracted-a0htzi, var(--variable-reference-L6SMpqYTz-kpsTyNtdH))" }, children: "Home" }) }), className: "framer-1spwrl7", fonts: ["Inter"], layoutDependency, layoutId: "contentNAVBAR__m8Nxww31a", style: { "--extracted-a0htzi": "var(--variable-reference-L6SMpqYTz-kpsTyNtdH)", "--framer-link-text-color": "rgb(0, 153, 255)", "--framer-link-text-decoration": "underline", "--variable-reference-c5y5jGib6-kpsTyNtdH": c5y5jGib6, "--variable-reference-L6SMpqYTz-kpsTyNtdH": L6SMpqYTz }, text: rRIZ3sxHm, variants: { "MXL0GplFD-hover": { "--extracted-a0htzi": "var(--variable-reference-c5y5jGib6-kpsTyNtdH)", "--variable-reference-c5y5jGib6-kpsTyNtdH": c5y5jGib6 }, cusGd_dJK: { "--extracted-a0htzi": "var(--token-922bf7e2-6566-450d-a5db-d314f15d527e, rgb(51, 51, 51))" } }, verticalAlignment: "top", withExternalLayout: true, ...addPropertyOverrides4({ "MXL0GplFD-hover": { children: /* @__PURE__ */ _jsx35(React12.Fragment, { children: /* @__PURE__ */ _jsx35(motion11.h3, { className: "framer-styles-preset-28so70", "data-styles-preset": "DiCseM47V", dir: "auto", style: { "--framer-text-color": "var(--extracted-a0htzi, var(--variable-reference-c5y5jGib6-kpsTyNtdH))" }, children: "Home" }) }) }, cusGd_dJK: { children: /* @__PURE__ */ _jsx35(React12.Fragment, { children: /* @__PURE__ */ _jsx35(motion11.h3, { className: "framer-styles-preset-28so70", "data-styles-preset": "DiCseM47V", dir: "auto", style: { "--framer-text-color": "var(--extracted-a0htzi, var(--token-922bf7e2-6566-450d-a5db-d314f15d527e, rgb(51, 51, 51)))" }, children: "Home" }) }) } }, baseVariant, gestureVariant) }), /* @__PURE__ */ _jsx35(motion11.div, { className: "framer-1nevvk5", "data-framer-name": "Line", layoutDependency, layoutId: "contentNAVBAR__RlxHV8AvI", children: /* @__PURE__ */ _jsx35(motion11.div, { className: "framer-1qeb2k", "data-framer-name": "line", layoutDependency, layoutId: "contentNAVBAR__KzSWsPWDw", style: { backgroundColor: "var(--token-7e281586-9489-4b51-ad42-92f75d4c867a, rgb(153, 153, 153))", opacity: 0 }, variants: { "MXL0GplFD-hover": { opacity: 1 }, cusGd_dJK: { opacity: 1 } } }) }), /* @__PURE__ */ _jsx35(motion11.div, { className: "framer-13e6rii", "data-framer-name": "Arrow", layoutDependency, layoutId: "contentNAVBAR__mSoWrZmeh", children: /* @__PURE__ */ _jsx35(ComponentViewportProvider5, { children: /* @__PURE__ */ _jsx35(SmartComponentScopedContainer5, { className: "framer-zvt8i5-container", isAuthoredByUser: true, isModuleExternal: true, layoutDependency, layoutId: "contentNAVBAR__lGRzL5wCD-container", nodeId: "lGRzL5wCD", rendersWithMotion: true, scopeId: "kpsTyNtdH", style: { scale: 0.4 }, variants: { "MXL0GplFD-hover": { scale: 1 }, cusGd_dJK: { scale: 1 } }, children: /* @__PURE__ */ _jsx35(Icon2, { color: "var(--token-922bf7e2-6566-450d-a5db-d314f15d527e, rgb(51, 51, 51))", height: "100%", iconSearch: "House", iconSelection: "ArrowRight", id: "lGRzL5wCD", layoutId: "contentNAVBAR__lGRzL5wCD", mirrored: false, selectByList: true, style: { height: "100%", width: "100%" }, weight: "light", width: "100%", ...addPropertyOverrides4({ "MXL0GplFD-hover": { color: "var(--token-7e281586-9489-4b51-ad42-92f75d4c867a, rgb(153, 153, 153))" } }, baseVariant, gestureVariant) }) }) }) })] }) }) }) }) });
});
var css12 = ["@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }", ".framer-C0xia.framer-17y1p2j, .framer-C0xia .framer-17y1p2j { display: block; }", ".framer-C0xia.framer-1ak6yty { align-content: center; align-items: center; cursor: pointer; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px 0px 0px 20px; position: relative; text-decoration: none; width: 400px; }", ".framer-C0xia .framer-1spwrl7 { flex: none; height: auto; position: relative; white-space: pre; width: auto; }", ".framer-C0xia .framer-1nevvk5 { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: 1px; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 1px; }", ".framer-C0xia .framer-1qeb2k { bottom: 0px; flex: none; left: 0px; overflow: hidden; position: absolute; top: 0px; width: 1px; z-index: 1; }", ".framer-C0xia .framer-13e6rii { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; min-height: 48px; overflow: hidden; padding: 0px; position: relative; width: 48px; }", ".framer-C0xia .framer-zvt8i5-container { flex: none; height: 25px; left: -48px; position: absolute; top: calc(50.00000000000002% - 25px / 2); width: 24px; z-index: 1; }", ".framer-C0xia.framer-v-gverk3 .framer-1qeb2k, .framer-C0xia.framer-v-1ak6yty.hover .framer-1qeb2k { right: 0px; width: unset; }", ".framer-C0xia.framer-v-gverk3 .framer-zvt8i5-container { height: 18px; left: calc(50.00000000000002% - 18px / 2); top: calc(50.00000000000002% - 18px / 2); width: 18px; }", ".framer-C0xia.framer-v-1ak6yty.hover.framer-1ak6yty { padding: 0px 0px 0px 20px; }", ".framer-C0xia.framer-v-1ak6yty.hover .framer-zvt8i5-container { left: calc(50.00000000000002% - 24px / 2); }", ...css11];
var FramerkpsTyNtdH = withCSS11(Component9, css12, "framer-C0xia");
var kpsTyNtdH_default = FramerkpsTyNtdH;
FramerkpsTyNtdH.displayName = "Menu Link";
FramerkpsTyNtdH.defaultProps = { height: 48, width: 400 };
addPropertyControls17(FramerkpsTyNtdH, { variant: { options: ["MXL0GplFD", "cusGd_dJK"], optionTitles: ["Desktop", "Mobile"], title: "Variant", type: ControlType24.Enum }, rRIZ3sxHm: { defaultValue: "Home", displayTextArea: false, title: "Title", type: ControlType24.String }, onrRIZ3sxHmChange: { changes: "rRIZ3sxHm", type: ControlType24.ChangeHandler }, zMQuUDEFX: { title: "Link", type: ControlType24.Link }, ujxcJ9Iyw: { defaultValue: false, title: "New Tab", type: ControlType24.Boolean }, onujxcJ9IywChange: { changes: "ujxcJ9Iyw", type: ControlType24.ChangeHandler }, geKc3MUeQ: { title: "Click", type: ControlType24.EventHandler }, L6SMpqYTz: { defaultValue: "rgb(0, 0, 0)", title: "Color", type: ControlType24.Color }, c5y5jGib6: { defaultValue: "rgba(255, 255, 255, 0.8)", title: "Hover Color", type: ControlType24.Color } });
addFonts9(FramerkpsTyNtdH, [{ explicitInter: true, fonts: [{ cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/EOr0mi4hNtlgWNn9if640EZzXCo.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/b6Y37FthZeALduNqHicBT6FutY.woff2", weight: "400" }] }, ...PhosphorFonts, ...getFontsFromSharedStyle2(fonts4)], { supportsExplicitInterCodegen: true });

// http-url:https://framerusercontent.com/modules/EZOis6MPy2OJystzWTy9/wDGPhzJjg5i8UwTm2o9z/xk94Gtrlp.js
var TopNavFonts = getFonts6(H8_sCpPev_default);
var MenuLinkFonts = getFonts6(kpsTyNtdH_default);
var SmartComponentScopedContainerWithFX = withFX(SmartComponentScopedContainer6);
var cycleOrder5 = ["VMNv7iSJG", "m0Ad3nMll", "Fazx9PwZ0", "p2yOVTjBW", "vldecbmYq", "i6iGqhvC7"];
var serializationHash9 = "framer-QHqOB";
var variantClassNames9 = { Fazx9PwZ0: "framer-v-hdpf0d", i6iGqhvC7: "framer-v-1rf0ufn", m0Ad3nMll: "framer-v-uzphqb", p2yOVTjBW: "framer-v-1s4eo9f", vldecbmYq: "framer-v-yxw2g2", VMNv7iSJG: "framer-v-o31g7i" };
function addPropertyOverrides5(overrides, ...variants) {
  const nextOverrides = {};
  variants?.forEach((variant) => variant && Object.assign(nextOverrides, overrides[variant]));
  return nextOverrides;
}
var transition19 = { bounce: 0.2, delay: 0, duration: 0.4, type: "spring" };
var matchVariant2 = (...args) => {
  for (const arg of args) {
    if (arg && typeof arg === "string")
      return arg;
  }
  return void 0;
};
var Transition9 = ({ value, children }) => {
  const config = React13.useContext(MotionConfigContext9);
  const transition = value ?? config.transition;
  const contextValue = React13.useMemo(() => ({ ...config, transition }), [JSON.stringify(transition)]);
  return /* @__PURE__ */ _jsx36(MotionConfigContext9.Provider, { value: contextValue, children });
};
var humanReadableVariantMap5 = { "Dark header open": "p2yOVTjBW", "Dark Header": "Fazx9PwZ0", "Desktop Default - Opened": "m0Ad3nMll", "Desktop Default": "VMNv7iSJG", "Mobile default": "vldecbmYq", "Mobile open": "i6iGqhvC7" };
var Variants9 = motion12.create(React13.Fragment);
var getProps9 = ({ click, height, id, width, ...props }) => {
  return { ...props, V4rnJlDL4: click ?? props.V4rnJlDL4, variant: humanReadableVariantMap5[props.variant] ?? props.variant ?? "VMNv7iSJG" };
};
var createLayoutDependency9 = (props, variants) => {
  if (props.layoutDependency)
    return variants.join("-") + props.layoutDependency;
  return variants.join("-");
};
var Component10 = /* @__PURE__ */ React13.forwardRef(function(props, ref) {
  const fallbackRef = useRef13(null);
  const refBinding = ref ?? fallbackRef;
  const defaultLayoutId = React13.useId();
  const { activeLocale, setLocale } = useLocaleInfo9();
  const componentViewport = useComponentViewport9();
  const { style, className: className5, layoutId, variant, V4rnJlDL4, ...restProps } = getProps9(props);
  const { baseVariant, classNames, clearLoadingGesture, gestureHandlers, gestureVariant, isLoading, setGestureState, setVariant, variants } = useVariantState9({ cycleOrder: cycleOrder5, defaultVariant: "VMNv7iSJG", ref: refBinding, variant, variantClassNames: variantClassNames9 });
  const layoutDependency = createLayoutDependency9(props, variants);
  const { activeVariantCallback, delay } = useActiveVariantCallback4(baseVariant);
  const hzDGakmZj1bza3rj = activeVariantCallback(async (...args) => {
    if (V4rnJlDL4) {
      const res = await V4rnJlDL4(...args);
      if (res === false)
        return false;
    }
  });
  const geKc3MUeQssd9fh = activeVariantCallback(async (...args) => {
    await delay(() => setVariant("N1flrMHfn"), 100);
  });
  const geKc3MUeQq0q3ex = activeVariantCallback(async (...args) => {
    await delay(() => setVariant("XlYa_11Bh"), 100);
  });
  const geKc3MUeQ1oj0h9x = activeVariantCallback(async (...args) => {
    setVariant("cbgZHPpuF");
  });
  const sharedStyleClassNames = [];
  const scopingClassNames = cx9(serializationHash9, ...sharedStyleClassNames);
  const isDisplayed = () => {
    if (["m0Ad3nMll", "p2yOVTjBW", "i6iGqhvC7"].includes(baseVariant))
      return true;
    return false;
  };
  const router = useRouter2();
  return /* @__PURE__ */ _jsx36(LayoutGroup9, { id: layoutId ?? defaultLayoutId, children: /* @__PURE__ */ _jsx36(Variants9, { animate: variants, initial: false, children: /* @__PURE__ */ _jsx36(Transition9, { value: transition19, children: /* @__PURE__ */ _jsxs15(motion12.div, { ...restProps, ...gestureHandlers, className: cx9(scopingClassNames, "framer-o31g7i", className5, classNames), "data-framer-name": "Desktop Default", layoutDependency, layoutId: "contentNAVBAR__VMNv7iSJG", ref: refBinding, style: { backdropFilter: "blur(5px)", backgroundColor: "var(--token-470c3898-1aa0-48b7-b2bb-95138f428efa, rgba(255, 255, 255, 0.15))", borderBottomLeftRadius: 10, borderBottomRightRadius: 10, borderTopLeftRadius: 10, borderTopRightRadius: 10, boxShadow: "none", WebkitBackdropFilter: "blur(5px)", ...style }, variants: { Fazx9PwZ0: { backdropFilter: "blur(12px)", backgroundColor: "var(--token-33520c8a-8f94-4344-be35-2051f71f3c37, rgb(255, 255, 255))", boxShadow: "0px 0px 10px 0px rgba(0, 0, 0, 0.08)", WebkitBackdropFilter: "blur(12px)" }, i6iGqhvC7: { boxShadow: "none" }, m0Ad3nMll: { backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)" }, p2yOVTjBW: { backdropFilter: "blur(20px)", backgroundColor: "var(--token-33520c8a-8f94-4344-be35-2051f71f3c37, rgb(255, 255, 255))", boxShadow: "none", WebkitBackdropFilter: "blur(20px)" }, vldecbmYq: { boxShadow: "none" } }, ...addPropertyOverrides5({ Fazx9PwZ0: { "data-framer-name": "Dark Header" }, i6iGqhvC7: { "data-framer-name": "Mobile open" }, m0Ad3nMll: { "data-framer-name": "Desktop Default - Opened" }, p2yOVTjBW: { "data-framer-name": "Dark header open" }, vldecbmYq: { "data-framer-name": "Mobile default" } }, baseVariant, gestureVariant), children: [/* @__PURE__ */ _jsx36(ComponentViewportProvider6, { height: 68, width: componentViewport?.width || "100vw", y: (componentViewport?.y || 0) + 0 + (((componentViewport?.height || 68) - 0 - 68) / 2 + 0 + 0), ...addPropertyOverrides5({ i6iGqhvC7: { y: (componentViewport?.y || 0) + 0 + (((componentViewport?.height || 500) - 0 - 500) / 2 + 0 + 0) }, m0Ad3nMll: { y: (componentViewport?.y || 0) + 0 + (((componentViewport?.height || 396) - 0 - 396) / 2 + 0 + 0) }, p2yOVTjBW: { y: (componentViewport?.y || 0) + 0 + (((componentViewport?.height || 396) - 0 - 396) / 2 + 0 + 0) } }, baseVariant, gestureVariant), children: /* @__PURE__ */ _jsx36(SmartComponentScopedContainer6, { className: "framer-wnkpv6-container", layoutDependency, layoutId: "contentNAVBAR__BFCx1n33r-container", nodeId: "BFCx1n33r", rendersWithMotion: true, scopeId: "xk94Gtrlp", children: /* @__PURE__ */ _jsx36(H8_sCpPev_default, { height: "100%", hzDGakmZj: hzDGakmZj1bza3rj, id: "BFCx1n33r", layoutId: "contentNAVBAR__BFCx1n33r", style: { width: "100%" }, width: "100%" }) }) }), isDisplayed() && /* @__PURE__ */ _jsxs15(motion12.div, { className: "framer-1ko2djn", "data-framer-name": "Menu", layoutDependency, layoutId: "contentNAVBAR__oYoEWQBcf", children: [/* @__PURE__ */ _jsx36(ResolveLinks, { links: [{ href: { webPageId: "augiA20Il" }, implicitPathVariables: void 0 }, { href: { webPageId: "augiA20Il" }, implicitPathVariables: void 0 }, { href: { webPageId: "augiA20Il" }, implicitPathVariables: void 0 }, { href: { webPageId: "augiA20Il" }, implicitPathVariables: void 0 }], children: (resolvedLinks) => /* @__PURE__ */ _jsx36(ComponentViewportProvider6, { height: 48, ...addPropertyOverrides5({ i6iGqhvC7: { width: `calc(min(${componentViewport?.width || "100vw"}, 1528px) - 48px)`, y: (componentViewport?.y || 0) + 0 + (((componentViewport?.height || 500) - 0 - 500) / 2 + 68 + 0) + 48 + 0 }, m0Ad3nMll: { width: `calc(${componentViewport?.width || "100vw"} - 48px)`, y: (componentViewport?.y || 0) + 0 + (((componentViewport?.height || 396) - 0 - 396) / 2 + 68 + 0) + 24 + 0 }, p2yOVTjBW: { width: `calc(${componentViewport?.width || "100vw"} - 48px)`, y: (componentViewport?.y || 0) + 0 + (((componentViewport?.height || 396) - 0 - 396) / 2 + 68 + 0) + 24 + 0 } }, baseVariant, gestureVariant), children: /* @__PURE__ */ _jsx36(SmartComponentScopedContainerWithFX, { __framer__spring: { bounce: 0.2, damping: 60, delay: 0, duration: 0.3, durationBasedSpring: true, ease: [0.44, 0, 0.56, 1], mass: 1, stiffness: 200, type: "spring" }, __framer__styleTransformEffectEnabled: true, __framer__transformTargets: [{ target: { opacity: 0, rotate: 0, rotateX: 0, rotateY: 0, scale: 1, skewX: 0, skewY: 0, x: 0, y: 96 } }, { target: { opacity: 1, rotate: 0, rotateX: 0, rotateY: 0, scale: 1, skewX: 0, skewY: 0, x: 0, y: 0 } }], __framer__transformTrigger: "onInView", __perspectiveFX: false, __smartComponentFX: true, __targetOpacity: 1, className: "framer-1whhi7b-container", "data-framer-name": "Home", layoutDependency, layoutId: "contentNAVBAR__UtjpAwv3e-container", name: "Home", nodeId: "UtjpAwv3e", rendersWithMotion: true, scopeId: "xk94Gtrlp", ...addPropertyOverrides5({ m0Ad3nMll: { __framer__styleTransformEffectEnabled: void 0 }, p2yOVTjBW: { __framer__styleTransformEffectEnabled: void 0 } }, baseVariant, gestureVariant), children: /* @__PURE__ */ _jsx36(kpsTyNtdH_default, { c5y5jGib6: "var(--token-33520c8a-8f94-4344-be35-2051f71f3c37, rgb(255, 255, 255))", height: "100%", id: "UtjpAwv3e", L6SMpqYTz: "var(--token-dc658d7b-72fa-4aad-a27d-bece44c5358e, rgb(0, 0, 0))", layoutId: "contentNAVBAR__UtjpAwv3e", name: "Home", rRIZ3sxHm: "Home", style: { width: "100%" }, ujxcJ9Iyw: false, variant: matchVariant2("MXL0GplFD"), width: "100%", zMQuUDEFX: resolvedLinks[0], ...addPropertyOverrides5({ i6iGqhvC7: { geKc3MUeQ: geKc3MUeQ1oj0h9x, zMQuUDEFX: resolvedLinks[3] }, m0Ad3nMll: { geKc3MUeQ: geKc3MUeQssd9fh, L6SMpqYTz: "var(--token-33520c8a-8f94-4344-be35-2051f71f3c37, rgb(255, 255, 255))", zMQuUDEFX: resolvedLinks[1] }, p2yOVTjBW: { c5y5jGib6: "var(--token-9edc5328-3990-4fd5-83dc-e38a4e5e1c7a, rgb(51, 51, 51))", geKc3MUeQ: geKc3MUeQq0q3ex, zMQuUDEFX: resolvedLinks[2] } }, baseVariant, gestureVariant) }) }) }) }), /* @__PURE__ */ _jsx36(ResolveLinks, { links: [{ href: { webPageId: "n4MkuPy2M" }, implicitPathVariables: void 0 }, { href: { webPageId: "hTMJ7lysq" }, implicitPathVariables: void 0 }, { href: { webPageId: "hTMJ7lysq" }, implicitPathVariables: void 0 }, { href: { webPageId: "hTMJ7lysq" }, implicitPathVariables: void 0 }], children: (resolvedLinks1) => /* @__PURE__ */ _jsx36(ComponentViewportProvider6, { height: 48, ...addPropertyOverrides5({ i6iGqhvC7: { width: `calc(min(${componentViewport?.width || "100vw"}, 1528px) - 48px)`, y: (componentViewport?.y || 0) + 0 + (((componentViewport?.height || 500) - 0 - 500) / 2 + 68 + 0) + 48 + 72 }, m0Ad3nMll: { width: `calc(${componentViewport?.width || "100vw"} - 48px)`, y: (componentViewport?.y || 0) + 0 + (((componentViewport?.height || 396) - 0 - 396) / 2 + 68 + 0) + 24 + 58 }, p2yOVTjBW: { width: `calc(${componentViewport?.width || "100vw"} - 48px)`, y: (componentViewport?.y || 0) + 0 + (((componentViewport?.height || 396) - 0 - 396) / 2 + 68 + 0) + 24 + 58 } }, baseVariant, gestureVariant), children: /* @__PURE__ */ _jsx36(SmartComponentScopedContainerWithFX, { __framer__spring: { bounce: 0.2, damping: 60, delay: 0, duration: 0.3, durationBasedSpring: true, ease: [0.44, 0, 0.56, 1], mass: 1, stiffness: 200, type: "spring" }, __framer__styleTransformEffectEnabled: true, __framer__transformTargets: [{ target: { opacity: 0, rotate: 0, rotateX: 0, rotateY: 0, scale: 1, skewX: 0, skewY: 0, x: 0, y: 96 } }, { target: { opacity: 1, rotate: 0, rotateX: 0, rotateY: 0, scale: 1, skewX: 0, skewY: 0, x: 0, y: 0 } }], __framer__transformTrigger: "onInView", __perspectiveFX: false, __smartComponentFX: true, __targetOpacity: 1, className: "framer-6lbhq2-container", "data-framer-name": "Shop", layoutDependency, layoutId: "contentNAVBAR__BFddetFSd-container", name: "Shop", nodeId: "BFddetFSd", rendersWithMotion: true, scopeId: "xk94Gtrlp", ...addPropertyOverrides5({ m0Ad3nMll: { __framer__styleTransformEffectEnabled: void 0 }, p2yOVTjBW: { __framer__styleTransformEffectEnabled: void 0 } }, baseVariant, gestureVariant), children: /* @__PURE__ */ _jsx36(kpsTyNtdH_default, { c5y5jGib6: "var(--token-33520c8a-8f94-4344-be35-2051f71f3c37, rgb(255, 255, 255))", height: "100%", id: "BFddetFSd", L6SMpqYTz: "var(--token-dc658d7b-72fa-4aad-a27d-bece44c5358e, rgb(0, 0, 0))", layoutId: "contentNAVBAR__BFddetFSd", name: "Shop", rRIZ3sxHm: "Shop", style: { width: "100%" }, ujxcJ9Iyw: false, variant: matchVariant2("MXL0GplFD"), width: "100%", zMQuUDEFX: resolvedLinks1[0], ...addPropertyOverrides5({ i6iGqhvC7: { geKc3MUeQ: geKc3MUeQ1oj0h9x, rRIZ3sxHm: "Product", zMQuUDEFX: resolvedLinks1[3] }, m0Ad3nMll: { geKc3MUeQ: geKc3MUeQssd9fh, L6SMpqYTz: "var(--token-33520c8a-8f94-4344-be35-2051f71f3c37, rgb(255, 255, 255))", zMQuUDEFX: resolvedLinks1[1] }, p2yOVTjBW: { c5y5jGib6: "var(--token-9edc5328-3990-4fd5-83dc-e38a4e5e1c7a, rgb(51, 51, 51))", geKc3MUeQ: geKc3MUeQq0q3ex, zMQuUDEFX: resolvedLinks1[2] } }, baseVariant, gestureVariant) }) }) }) }), /* @__PURE__ */ _jsx36(ResolveLinks, { links: [{ href: { webPageId: "fOKz2OYL7" }, implicitPathVariables: void 0 }, { href: { hash: ":p3vbfCSYT", webPageId: "augiA20Il" }, implicitPathVariables: void 0 }, { href: { hash: ":p3vbfCSYT", webPageId: "augiA20Il" }, implicitPathVariables: void 0 }, { href: { webPageId: "augiA20Il" }, implicitPathVariables: void 0 }], children: (resolvedLinks2) => /* @__PURE__ */ _jsx36(ComponentViewportProvider6, { height: 48, ...addPropertyOverrides5({ i6iGqhvC7: { width: `calc(min(${componentViewport?.width || "100vw"}, 1528px) - 48px)`, y: (componentViewport?.y || 0) + 0 + (((componentViewport?.height || 500) - 0 - 500) / 2 + 68 + 0) + 48 + 144 }, m0Ad3nMll: { width: `calc(${componentViewport?.width || "100vw"} - 48px)`, y: (componentViewport?.y || 0) + 0 + (((componentViewport?.height || 396) - 0 - 396) / 2 + 68 + 0) + 24 + 116 }, p2yOVTjBW: { width: `calc(${componentViewport?.width || "100vw"} - 48px)`, y: (componentViewport?.y || 0) + 0 + (((componentViewport?.height || 396) - 0 - 396) / 2 + 68 + 0) + 24 + 116 } }, baseVariant, gestureVariant), children: /* @__PURE__ */ _jsx36(SmartComponentScopedContainerWithFX, { __framer__spring: { bounce: 0.2, damping: 60, delay: 0, duration: 0.3, durationBasedSpring: true, ease: [0.44, 0, 0.56, 1], mass: 1, stiffness: 200, type: "spring" }, __framer__styleTransformEffectEnabled: true, __framer__transformTargets: [{ target: { opacity: 0, rotate: 0, rotateX: 0, rotateY: 0, scale: 1, skewX: 0, skewY: 0, x: 0, y: 96 } }, { target: { opacity: 1, rotate: 0, rotateX: 0, rotateY: 0, scale: 1, skewX: 0, skewY: 0, x: 0, y: 0 } }], __framer__transformTrigger: "onInView", __perspectiveFX: false, __smartComponentFX: true, __targetOpacity: 1, className: "framer-1qk9ew9-container", "data-framer-name": "Benefits", layoutDependency, layoutId: "contentNAVBAR__Sw8GjnYf5-container", name: "Benefits", nodeId: "Sw8GjnYf5", rendersWithMotion: true, scopeId: "xk94Gtrlp", ...addPropertyOverrides5({ m0Ad3nMll: { __framer__styleTransformEffectEnabled: void 0 }, p2yOVTjBW: { __framer__styleTransformEffectEnabled: void 0 } }, baseVariant, gestureVariant), children: /* @__PURE__ */ _jsx36(kpsTyNtdH_default, { c5y5jGib6: "var(--token-33520c8a-8f94-4344-be35-2051f71f3c37, rgb(255, 255, 255))", height: "100%", id: "Sw8GjnYf5", L6SMpqYTz: "var(--token-dc658d7b-72fa-4aad-a27d-bece44c5358e, rgb(0, 0, 0))", layoutId: "contentNAVBAR__Sw8GjnYf5", name: "Benefits", rRIZ3sxHm: "Services", style: { width: "100%" }, ujxcJ9Iyw: false, variant: matchVariant2("MXL0GplFD"), width: "100%", zMQuUDEFX: resolvedLinks2[0], ...addPropertyOverrides5({ i6iGqhvC7: { geKc3MUeQ: geKc3MUeQ1oj0h9x, rRIZ3sxHm: "Benefits", zMQuUDEFX: resolvedLinks2[3] }, m0Ad3nMll: { geKc3MUeQ: geKc3MUeQssd9fh, L6SMpqYTz: "var(--token-33520c8a-8f94-4344-be35-2051f71f3c37, rgb(255, 255, 255))", rRIZ3sxHm: "Benefits", zMQuUDEFX: resolvedLinks2[1] }, p2yOVTjBW: { c5y5jGib6: "var(--token-9edc5328-3990-4fd5-83dc-e38a4e5e1c7a, rgb(51, 51, 51))", geKc3MUeQ: geKc3MUeQq0q3ex, rRIZ3sxHm: "Benefits", zMQuUDEFX: resolvedLinks2[2] } }, baseVariant, gestureVariant) }) }) }) }), /* @__PURE__ */ _jsx36(ResolveLinks, { links: [{ href: { webPageId: "x6E38T055" }, implicitPathVariables: void 0 }, { href: { webPageId: "C6wdjcg_q" }, implicitPathVariables: void 0 }, { href: { webPageId: "C6wdjcg_q" }, implicitPathVariables: void 0 }, { href: { webPageId: "C6wdjcg_q" }, implicitPathVariables: void 0 }], children: (resolvedLinks3) => /* @__PURE__ */ _jsx36(ComponentViewportProvider6, { height: 48, ...addPropertyOverrides5({ i6iGqhvC7: { width: `calc(min(${componentViewport?.width || "100vw"}, 1528px) - 48px)`, y: (componentViewport?.y || 0) + 0 + (((componentViewport?.height || 500) - 0 - 500) / 2 + 68 + 0) + 48 + 216 }, m0Ad3nMll: { width: `calc(${componentViewport?.width || "100vw"} - 48px)`, y: (componentViewport?.y || 0) + 0 + (((componentViewport?.height || 396) - 0 - 396) / 2 + 68 + 0) + 24 + 174 }, p2yOVTjBW: { width: `calc(${componentViewport?.width || "100vw"} - 48px)`, y: (componentViewport?.y || 0) + 0 + (((componentViewport?.height || 396) - 0 - 396) / 2 + 68 + 0) + 24 + 174 } }, baseVariant, gestureVariant), children: /* @__PURE__ */ _jsx36(SmartComponentScopedContainerWithFX, { __framer__spring: { bounce: 0.2, damping: 60, delay: 0, duration: 0.3, durationBasedSpring: true, ease: [0.44, 0, 0.56, 1], mass: 1, stiffness: 200, type: "spring" }, __framer__styleTransformEffectEnabled: true, __framer__transformTargets: [{ target: { opacity: 0, rotate: 0, rotateX: 0, rotateY: 0, scale: 1, skewX: 0, skewY: 0, x: 0, y: 96 } }, { target: { opacity: 1, rotate: 0, rotateX: 0, rotateY: 0, scale: 1, skewX: 0, skewY: 0, x: 0, y: 0 } }], __framer__transformTrigger: "onInView", __perspectiveFX: false, __smartComponentFX: true, __targetOpacity: 1, className: "framer-1bjhgh1-container", "data-framer-name": "About Us", layoutDependency, layoutId: "contentNAVBAR__OLnnr3SQC-container", name: "About Us", nodeId: "OLnnr3SQC", rendersWithMotion: true, scopeId: "xk94Gtrlp", ...addPropertyOverrides5({ m0Ad3nMll: { __framer__styleTransformEffectEnabled: void 0 }, p2yOVTjBW: { __framer__styleTransformEffectEnabled: void 0 } }, baseVariant, gestureVariant), children: /* @__PURE__ */ _jsx36(kpsTyNtdH_default, { c5y5jGib6: "var(--token-33520c8a-8f94-4344-be35-2051f71f3c37, rgb(255, 255, 255))", height: "100%", id: "OLnnr3SQC", L6SMpqYTz: "var(--token-dc658d7b-72fa-4aad-a27d-bece44c5358e, rgb(0, 0, 0))", layoutId: "contentNAVBAR__OLnnr3SQC", name: "About Us", rRIZ3sxHm: "Packages", style: { width: "100%" }, ujxcJ9Iyw: false, variant: matchVariant2("MXL0GplFD"), width: "100%", zMQuUDEFX: resolvedLinks3[0], ...addPropertyOverrides5({ i6iGqhvC7: { geKc3MUeQ: geKc3MUeQ1oj0h9x, rRIZ3sxHm: "About Us", zMQuUDEFX: resolvedLinks3[3] }, m0Ad3nMll: { geKc3MUeQ: geKc3MUeQssd9fh, L6SMpqYTz: "var(--token-33520c8a-8f94-4344-be35-2051f71f3c37, rgb(255, 255, 255))", rRIZ3sxHm: "About Us", zMQuUDEFX: resolvedLinks3[1] }, p2yOVTjBW: { c5y5jGib6: "var(--token-9edc5328-3990-4fd5-83dc-e38a4e5e1c7a, rgb(51, 51, 51))", geKc3MUeQ: geKc3MUeQq0q3ex, rRIZ3sxHm: "About Us", zMQuUDEFX: resolvedLinks3[2] } }, baseVariant, gestureVariant) }) }) }) }), /* @__PURE__ */ _jsx36(ResolveLinks, { links: [{ href: { webPageId: "IODW2dStc" }, implicitPathVariables: void 0 }, { href: { webPageId: "rMmgtvr7r" }, implicitPathVariables: void 0 }, { href: { webPageId: "rMmgtvr7r" }, implicitPathVariables: void 0 }, { href: { webPageId: "rMmgtvr7r" }, implicitPathVariables: void 0 }], children: (resolvedLinks4) => /* @__PURE__ */ _jsx36(ComponentViewportProvider6, { height: 48, ...addPropertyOverrides5({ i6iGqhvC7: { width: `calc(min(${componentViewport?.width || "100vw"}, 1528px) - 48px)`, y: (componentViewport?.y || 0) + 0 + (((componentViewport?.height || 500) - 0 - 500) / 2 + 68 + 0) + 48 + 288 }, m0Ad3nMll: { width: `calc(${componentViewport?.width || "100vw"} - 48px)`, y: (componentViewport?.y || 0) + 0 + (((componentViewport?.height || 396) - 0 - 396) / 2 + 68 + 0) + 24 + 232 }, p2yOVTjBW: { width: `calc(${componentViewport?.width || "100vw"} - 48px)`, y: (componentViewport?.y || 0) + 0 + (((componentViewport?.height || 396) - 0 - 396) / 2 + 68 + 0) + 24 + 232 } }, baseVariant, gestureVariant), children: /* @__PURE__ */ _jsx36(SmartComponentScopedContainerWithFX, { __framer__spring: { bounce: 0.2, damping: 60, delay: 0, duration: 0.3, durationBasedSpring: true, ease: [0.44, 0, 0.56, 1], mass: 1, stiffness: 200, type: "spring" }, __framer__styleTransformEffectEnabled: true, __framer__transformTargets: [{ target: { opacity: 0, rotate: 0, rotateX: 0, rotateY: 0, scale: 1, skewX: 0, skewY: 0, x: 0, y: 96 } }, { target: { opacity: 1, rotate: 0, rotateX: 0, rotateY: 0, scale: 1, skewX: 0, skewY: 0, x: 0, y: 0 } }], __framer__transformTrigger: "onInView", __perspectiveFX: false, __smartComponentFX: true, __targetOpacity: 1, className: "framer-1uczgth-container", "data-framer-name": "Contact Us", layoutDependency, layoutId: "contentNAVBAR__wzlor_wcV-container", name: "Contact Us", nodeId: "wzlor_wcV", rendersWithMotion: true, scopeId: "xk94Gtrlp", ...addPropertyOverrides5({ m0Ad3nMll: { __framer__styleTransformEffectEnabled: void 0 }, p2yOVTjBW: { __framer__styleTransformEffectEnabled: void 0 } }, baseVariant, gestureVariant), children: /* @__PURE__ */ _jsx36(kpsTyNtdH_default, { c5y5jGib6: "var(--token-33520c8a-8f94-4344-be35-2051f71f3c37, rgb(255, 255, 255))", height: "100%", id: "wzlor_wcV", L6SMpqYTz: "var(--token-dc658d7b-72fa-4aad-a27d-bece44c5358e, rgb(0, 0, 0))", layoutId: "contentNAVBAR__wzlor_wcV", name: "Contact Us", rRIZ3sxHm: "Shop", style: { width: "100%" }, ujxcJ9Iyw: false, variant: matchVariant2("MXL0GplFD"), width: "100%", zMQuUDEFX: resolvedLinks4[0], ...addPropertyOverrides5({ i6iGqhvC7: { geKc3MUeQ: geKc3MUeQ1oj0h9x, rRIZ3sxHm: "Contact Us", zMQuUDEFX: resolvedLinks4[3] }, m0Ad3nMll: { geKc3MUeQ: geKc3MUeQssd9fh, L6SMpqYTz: "var(--token-33520c8a-8f94-4344-be35-2051f71f3c37, rgb(255, 255, 255))", rRIZ3sxHm: "Contact Us", zMQuUDEFX: resolvedLinks4[1] }, p2yOVTjBW: { c5y5jGib6: "var(--token-9edc5328-3990-4fd5-83dc-e38a4e5e1c7a, rgb(51, 51, 51))", geKc3MUeQ: geKc3MUeQq0q3ex, rRIZ3sxHm: "Contact Us", zMQuUDEFX: resolvedLinks4[2] } }, baseVariant, gestureVariant) }) }) }) })] })] }) }) }) });
});
var css13 = ["@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }", ".framer-QHqOB.framer-j4wze4, .framer-QHqOB .framer-j4wze4 { display: block; }", ".framer-QHqOB.framer-o31g7i { align-content: center; align-items: center; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; max-width: 700px; overflow: visible; padding: 0px; position: relative; width: 100%; }", ".framer-QHqOB .framer-wnkpv6-container, .framer-QHqOB .framer-1whhi7b-container, .framer-QHqOB .framer-6lbhq2-container, .framer-QHqOB .framer-1qk9ew9-container, .framer-QHqOB .framer-1bjhgh1-container, .framer-QHqOB .framer-1uczgth-container { flex: none; height: auto; position: relative; width: 100%; }", ".framer-QHqOB .framer-1ko2djn { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: center; max-width: 1528px; overflow: visible; padding: 48px 24px 24px 24px; position: relative; width: 100%; }", ".framer-QHqOB.framer-v-uzphqb .framer-1ko2djn, .framer-QHqOB.framer-v-1s4eo9f .framer-1ko2djn { gap: 10px; max-width: unset; padding: 24px; z-index: 10; }", ".framer-QHqOB.framer-v-yxw2g2.framer-o31g7i, .framer-QHqOB.framer-v-1rf0ufn.framer-o31g7i { width: 100%; }", ".framer-QHqOB.framer-v-1rf0ufn .framer-1ko2djn { padding: 48px 24px 48px 24px; }"];
var Framerxk94Gtrlp = withCSS12(Component10, css13, "framer-QHqOB");
var xk94Gtrlp_default = Framerxk94Gtrlp;
Framerxk94Gtrlp.displayName = "content NAVBAR";
Framerxk94Gtrlp.defaultProps = { height: 68, width: 700 };
addPropertyControls18(Framerxk94Gtrlp, { variant: { options: ["VMNv7iSJG", "m0Ad3nMll", "Fazx9PwZ0", "p2yOVTjBW", "vldecbmYq", "i6iGqhvC7"], optionTitles: ["Desktop Default", "Desktop Default - Opened", "Dark Header", "Dark header open", "Mobile default", "Mobile open"], title: "Variant", type: ControlType25.Enum }, V4rnJlDL4: { title: "Click", type: ControlType25.EventHandler } });
addFonts10(Framerxk94Gtrlp, [{ explicitInter: true, fonts: [] }, ...TopNavFonts, ...MenuLinkFonts], { supportsExplicitInterCodegen: true });
Framerxk94Gtrlp.loader = { load: (props, context) => {
  const locale = context.locale;
  return Promise.allSettled([forwardLoader4(H8_sCpPev_default, {}, context), forwardLoader4(kpsTyNtdH_default, {}, context)]);
} };
var __FramerMetadata__2 = { "exports": { "default": { "type": "reactComponent", "name": "Framerxk94Gtrlp", "slots": [], "annotations": { "framerVariables": '{"V4rnJlDL4":"click"}', "framerColorSyntax": "true", "framerImmutableVariables": "true", "framerCanvasComponentVariantDetails": '{"propertyName":"variant","data":{"default":{"layout":["fixed","auto"],"constraints":[null,"700px",null,null]},"m0Ad3nMll":{"layout":["fixed","auto"],"constraints":[null,"700px",null,null]},"Fazx9PwZ0":{"layout":["fixed","auto"],"constraints":[null,"700px",null,null]},"p2yOVTjBW":{"layout":["fixed","auto"],"constraints":[null,"700px",null,null]},"vldecbmYq":{"layout":["fixed","auto"],"constraints":[null,"700px",null,null]},"i6iGqhvC7":{"layout":["fixed","auto"],"constraints":[null,"700px",null,null]}}}', "framerContractVersion": "1", "framerDisplayContentsDiv": "false", "framerIntrinsicWidth": "700", "framerComponentViewportWidth": "true", "framerAutoSizeImages": "true", "framerIntrinsicHeight": "68" } }, "Props": { "type": "tsType", "annotations": { "framerContractVersion": "1" } }, "__FramerMetadata__": { "type": "variable" } } };
export {
  __FramerMetadata__2 as __FramerMetadata__,
  xk94Gtrlp_default as default
};
