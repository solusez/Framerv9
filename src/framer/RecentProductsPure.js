
// ─────────────────────────────────────────────────────────────
// CMS Data Stub (Framer plugin v15)
//
// This component was bound to a Framer Collection. The runtime CMS
// machinery has been stripped — wire up your own data source by
// populating this object. Keys are the query aliases used internally
// by the design; values are arrays of items.
//
// AI INTEGRATION NOTE: identify the .map(item => ...) call(s) in
// the component below to learn what fields each item needs. Then
// replace the empty arrays here with your data (fetched from your
// CMS, an API, a JSON file, props, etc.).
// ─────────────────────────────────────────────────────────────
const __FRAMER_CMS_DATA__ = {
  // alias "n1D6Vmdgx" → Products collection (limit 6). Item fields:
  //   lCTN4kC09 = name · rJMtpEeOI = type · SF8boBwuP = price ·
  //   sO3hLea7B = image · eqtZUPY6h = slug · id
  // Data sourced from the published Lumier site.
  n1D6Vmdgx: [
    { id: "p1", eqtZUPY6h: "acne-control-spot-gel", lCTN4kC09: "Acne Control Spot Gel", rJMtpEeOI: "Acne Patches", SF8boBwuP: "55", sO3hLea7B: "https://framerusercontent.com/images/ERqeXhVz5e0zqM3zI4ZsmrT9I.png" },
    { id: "p2", eqtZUPY6h: "clarifying-face-wash", lCTN4kC09: "Clarifying Face Wash", rJMtpEeOI: "Skin Care", SF8boBwuP: "30", sO3hLea7B: "https://framerusercontent.com/images/XJbKtkthXKLafWQoK85EA6NM.png" },
    { id: "p3", eqtZUPY6h: "eye-gel", lCTN4kC09: "Eye Gel", rJMtpEeOI: "Skin Care", SF8boBwuP: "15", sO3hLea7B: "https://framerusercontent.com/images/2JFqDu8FOO8ap2fOOfhUkKcgV0.png" },
    { id: "p4", eqtZUPY6h: "purifying-clay-mask", lCTN4kC09: "Purifying Clay Mask", rJMtpEeOI: "Skin Care", SF8boBwuP: "50", sO3hLea7B: "https://framerusercontent.com/images/9hMNTal0HL4wjU1TUjNF2avqkIE.png" },
    { id: "p5", eqtZUPY6h: "glow-elixir-facial-oil", lCTN4kC09: "Glow Elixir Facial Oil", rJMtpEeOI: "Skin Care", SF8boBwuP: "45", sO3hLea7B: "https://framerusercontent.com/images/4MIRG4BDWIWmh4Q7nkau3HbslTc.png" },
    { id: "p6", eqtZUPY6h: "hydration-boost-mist", lCTN4kC09: "Hydration Boost Mist", rJMtpEeOI: "Fragrance Oil", SF8boBwuP: "30", sO3hLea7B: "https://framerusercontent.com/images/cde09WvpEkjTikKANZA440TyDQA.png" },
  ],
};
const __framer_useQueryData = (query) => {
  const alias = query && query.from && query.from.alias;
  return (alias && __FRAMER_CMS_DATA__[alias]) || [];
};

var __dai_window=typeof window!=="undefined"?window:undefined;var __dai_navigator=typeof __dai_window!=="undefined"?navigator:undefined;

// http-url:https://framerusercontent.com/modules/RvxmJYdmXQtPW4FSvg4l/CKd0zKTRX7E3zcaamtKV/FbYjk512M.js
import { jsx as _jsx4, jsxs as _jsxs4, Fragment as _Fragment } from "react/jsx-runtime";
import { addFonts as addFonts4, addPropertyControls as addPropertyControls4, ChildrenCanSuspend, ComponentViewportProvider, ControlType as ControlType4, cx as cx4, forwardLoader, getFonts, PathVariablesContext, queryCache, ResolveLinks, SmartComponentScopedContainer, useComponentViewport as useComponentViewport4, useLocaleInfo as useLocaleInfo4, useQueryData, useRouter, useVariantState as useVariantState4, withCSS as withCSS4, withFX as withFX3 } from "./_framer-runtime.js";
import { LayoutGroup as LayoutGroup4, motion as motion4, MotionConfigContext as MotionConfigContext4 } from "framer-motion";
import * as React4 from "react";
import { useRef as useRef4 } from "react";

// http-url:https://framerusercontent.com/modules/hnOh5clyPdNGqYGrcS4m/2cc4I7ESvZ452Ke2zPW3/zQIiFaqOn.js
import { addPropertyControls as e5, ControlType as l3, QueryEngine as t4 } from "./_framer-runtime.js";

// http-url:https://framerusercontent.com/modules/hnOh5clyPdNGqYGrcS4m/2cc4I7ESvZ452Ke2zPW3/zQIiFaqOn-0.js
import { ControlType as y } from "./_framer-runtime.js";
import { ControlType as P } from "./_framer-runtime.js";
var t;
var e = Object.create;
var r = Object.defineProperty;
var n = Object.getOwnPropertyDescriptor;
var i = Object.getOwnPropertyNames;
var s = Object.getPrototypeOf;
var a = Object.prototype.hasOwnProperty;
var o = (t5, e6, n4) => e6 in t5 ? r(t5, e6, { enumerable: true, configurable: true, writable: true, value: n4 }) : t5[e6] = n4;
var u = (t5, e6) => function() {
  return e6 || (0, t5[i(t5)[0]])((e6 = { exports: {} }).exports, e6), e6.exports;
};
var l = (t5, e6, s4, o4) => {
  if (e6 && "object" == typeof e6 || "function" == typeof e6)
    for (let u4 of i(e6))
      a.call(t5, u4) || u4 === s4 || r(t5, u4, { get: () => e6[u4], enumerable: !(o4 = n(e6, u4)) || o4.enumerable });
  return t5;
};
var h = (t5, n4, i3) => (i3 = null != t5 ? e(s(t5)) : {}, l(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  !n4 && t5 && t5.__esModule ? i3 : r(i3, "default", { value: t5, enumerable: true }),
  t5
));
var c = (t5, e6, r3) => o(t5, "symbol" != typeof e6 ? e6 + "" : e6, r3);
var f = u({ "../../../node_modules/dataloader/index.js"(t5, e6) {
  var r3, n4 = /* @__PURE__ */ function() {
    function t6(t7, e8) {
      if ("function" != typeof t7)
        throw TypeError("DataLoader must be constructed with a function which accepts Array<key> and returns Promise<Array<value>>, but got: " + t7 + ".");
      this._batchLoadFn = t7, this._maxBatchSize = function(t8) {
        if (!(!t8 || false !== t8.batch))
          return 1;
        var e9 = t8 && t8.maxBatchSize;
        if (void 0 === e9)
          return 1 / 0;
        if ("number" != typeof e9 || e9 < 1)
          throw TypeError("maxBatchSize must be a positive number: " + e9);
        return e9;
      }(e8), this._batchScheduleFn = function(t8) {
        var e9 = t8 && t8.batchScheduleFn;
        if (void 0 === e9)
          return i3;
        if ("function" != typeof e9)
          throw TypeError("batchScheduleFn must be a function: " + e9);
        return e9;
      }(e8), this._cacheKeyFn = function(t8) {
        var e9 = t8 && t8.cacheKeyFn;
        if (void 0 === e9)
          return function(t9) {
            return t9;
          };
        if ("function" != typeof e9)
          throw TypeError("cacheKeyFn must be a function: " + e9);
        return e9;
      }(e8), this._cacheMap = function(t8) {
        if (!(!t8 || false !== t8.cache))
          return null;
        var e9 = t8 && t8.cacheMap;
        if (void 0 === e9)
          return /* @__PURE__ */ new Map();
        if (null !== e9) {
          var r4 = ["get", "set", "delete", "clear"].filter(function(t9) {
            return e9 && "function" != typeof e9[t9];
          });
          if (0 !== r4.length)
            throw TypeError("Custom cacheMap missing methods: " + r4.join(", "));
        }
        return e9;
      }(e8), this._batch = null, this.name = e8 && e8.name ? e8.name : null;
    }
    var e7 = t6.prototype;
    return e7.load = function(t7) {
      if (null == t7)
        throw TypeError("The loader.load() function must be called with a value, but got: " + String(t7) + ".");
      var e8 = function(t8) {
        var e9 = t8._batch;
        if (null !== e9 && !e9.hasDispatched && e9.keys.length < t8._maxBatchSize)
          return e9;
        var r5 = { hasDispatched: false, keys: [], callbacks: [] };
        return t8._batch = r5, t8._batchScheduleFn(function() {
          (function(t9, e10) {
            var r6;
            if (e10.hasDispatched = true, 0 === e10.keys.length) {
              a3(e10);
              return;
            }
            try {
              r6 = t9._batchLoadFn(e10.keys);
            } catch (r7) {
              return s4(t9, e10, TypeError("DataLoader must be constructed with a function which accepts Array<key> and returns Promise<Array<value>>, but the function errored synchronously: " + String(r7) + "."));
            }
            if (!r6 || "function" != typeof r6.then)
              return s4(t9, e10, TypeError("DataLoader must be constructed with a function which accepts Array<key> and returns Promise<Array<value>>, but the function did not return a Promise: " + String(r6) + "."));
            r6.then(function(t10) {
              if (!o4(t10))
                throw TypeError("DataLoader must be constructed with a function which accepts Array<key> and returns Promise<Array<value>>, but the function did not return a Promise of an Array: " + String(t10) + ".");
              if (t10.length !== e10.keys.length)
                throw TypeError("DataLoader must be constructed with a function which accepts Array<key> and returns Promise<Array<value>>, but the function did not return a Promise of an Array of the same length as the Array of keys.\n\nKeys:\n" + String(e10.keys) + "\n\nValues:\n" + String(t10));
              a3(e10);
              for (var r7 = 0; r7 < e10.callbacks.length; r7++) {
                var n6 = t10[r7];
                n6 instanceof Error ? e10.callbacks[r7].reject(n6) : e10.callbacks[r7].resolve(n6);
              }
            }).catch(function(r7) {
              s4(t9, e10, r7);
            });
          })(t8, r5);
        }), r5;
      }(this), r4 = this._cacheMap, n5 = this._cacheKeyFn(t7);
      if (r4) {
        var i4 = r4.get(n5);
        if (i4) {
          var u4 = e8.cacheHits || (e8.cacheHits = []);
          return new Promise(function(t8) {
            u4.push(function() {
              t8(i4);
            });
          });
        }
      }
      e8.keys.push(t7);
      var l4 = new Promise(function(t8, r5) {
        e8.callbacks.push({ resolve: t8, reject: r5 });
      });
      return r4 && r4.set(n5, l4), l4;
    }, e7.loadMany = function(t7) {
      if (!o4(t7))
        throw TypeError("The loader.loadMany() function must be called with Array<key> but got: " + t7 + ".");
      for (var e8 = [], r4 = 0; r4 < t7.length; r4++)
        e8.push(this.load(t7[r4]).catch(function(t8) {
          return t8;
        }));
      return Promise.all(e8);
    }, e7.clear = function(t7) {
      var e8 = this._cacheMap;
      if (e8) {
        var r4 = this._cacheKeyFn(t7);
        e8.delete(r4);
      }
      return this;
    }, e7.clearAll = function() {
      var t7 = this._cacheMap;
      return t7 && t7.clear(), this;
    }, e7.prime = function(t7, e8) {
      var r4 = this._cacheMap;
      if (r4) {
        var n5, i4 = this._cacheKeyFn(t7);
        void 0 === r4.get(i4) && (e8 instanceof Error ? (n5 = Promise.reject(e8)).catch(function() {
        }) : n5 = Promise.resolve(e8), r4.set(i4, n5));
      }
      return this;
    }, t6;
  }(), i3 = "object" == typeof process && "function" == typeof process.nextTick ? function(t6) {
    r3 || (r3 = Promise.resolve()), r3.then(function() {
      process.nextTick(t6);
    });
  } : "function" == typeof setImmediate ? function(t6) {
    setImmediate(t6);
  } : function(t6) {
    setTimeout(t6);
  };
  function s4(t6, e7, r4) {
    a3(e7);
    for (var n5 = 0; n5 < e7.keys.length; n5++)
      t6.clear(e7.keys[n5]), e7.callbacks[n5].reject(r4);
  }
  function a3(t6) {
    if (t6.cacheHits)
      for (var e7 = 0; e7 < t6.cacheHits.length; e7++)
        t6.cacheHits[e7]();
  }
  function o4(t6) {
    return "object" == typeof t6 && null !== t6 && "number" == typeof t6.length && (0 === t6.length || t6.length > 0 && Object.prototype.hasOwnProperty.call(t6, t6.length - 1));
  }
  e6.exports = n4;
} });
var d = h(f(), 1);
var g = { Uint8: 1, Uint16: 2, Uint32: 4, BigUint64: 8, Int8: 1, Int16: 2, Int32: 4, BigInt64: 8, Float32: 4, Float64: 8 };
var p = class {
  getOffset() {
    return this.offset;
  }
  ensureLength(t5) {
    let e6 = this.bytes.length;
    if (!(this.offset + t5 <= e6))
      throw Error("Reading out of bounds");
  }
  readUint8() {
    let t5 = g.Uint8;
    this.ensureLength(t5);
    let e6 = this.view.getUint8(this.offset);
    return this.offset += t5, e6;
  }
  readUint16() {
    let t5 = g.Uint16;
    this.ensureLength(t5);
    let e6 = this.view.getUint16(this.offset);
    return this.offset += t5, e6;
  }
  readUint32() {
    let t5 = g.Uint32;
    this.ensureLength(t5);
    let e6 = this.view.getUint32(this.offset);
    return this.offset += t5, e6;
  }
  readUint64() {
    let t5 = this.readBigUint64();
    return Number(t5);
  }
  readBigUint64() {
    let t5 = g.BigUint64;
    this.ensureLength(t5);
    let e6 = this.view.getBigUint64(this.offset);
    return this.offset += t5, e6;
  }
  readInt8() {
    let t5 = g.Int8;
    this.ensureLength(t5);
    let e6 = this.view.getInt8(this.offset);
    return this.offset += t5, e6;
  }
  readInt16() {
    let t5 = g.Int16;
    this.ensureLength(t5);
    let e6 = this.view.getInt16(this.offset);
    return this.offset += t5, e6;
  }
  readInt32() {
    let t5 = g.Int32;
    this.ensureLength(t5);
    let e6 = this.view.getInt32(this.offset);
    return this.offset += t5, e6;
  }
  readInt64() {
    let t5 = this.readBigInt64();
    return Number(t5);
  }
  readBigInt64() {
    let t5 = g.BigInt64;
    this.ensureLength(t5);
    let e6 = this.view.getBigInt64(this.offset);
    return this.offset += t5, e6;
  }
  readFloat32() {
    let t5 = g.Float32;
    this.ensureLength(t5);
    let e6 = this.view.getFloat32(this.offset);
    return this.offset += t5, e6;
  }
  readFloat64() {
    let t5 = g.Float64;
    this.ensureLength(t5);
    let e6 = this.view.getFloat64(this.offset);
    return this.offset += t5, e6;
  }
  readBytes(t5) {
    let e6 = this.offset, r3 = e6 + t5, n4 = this.bytes.subarray(e6, r3);
    return this.offset = r3, n4;
  }
  readString() {
    let t5 = this.readUint32(), e6 = this.readBytes(t5);
    return this.decoder.decode(e6);
  }
  readJson() {
    let t5 = this.readString();
    return JSON.parse(t5);
  }
  constructor(t5) {
    this.bytes = t5, c(this, "offset", 0), c(this, "view"), c(this, "decoder", new TextDecoder()), this.view = v(this.bytes);
  }
};
function v(t5) {
  return new DataView(t5.buffer, t5.byteOffset, t5.byteLength);
}
var m = "undefined" != typeof __dai_window;
var w = m && "function" == typeof __dai_window.requestIdleCallback;
function I(t5, ...e6) {
  if (!t5)
    throw Error("Assertion Error" + (e6.length > 0 ? ": " + e6.join(" ") : ""));
}
function b(t5) {
  throw Error(`Unexpected value: ${t5}`);
}
var U = 1024;
var S = 1.5;
var k = (t5) => 2 ** t5 - 1;
var L = (t5) => -(2 ** (t5 - 1));
var B = (t5) => 2 ** (t5 - 1) - 1;
var E = { Uint8: 0, Uint16: 0, Uint32: 0, Uint64: 0, BigUint64: 0, Int8: L(8), Int16: L(16), Int32: L(32), Int64: Number.MIN_SAFE_INTEGER, BigInt64: -(BigInt(2) ** BigInt(63)) };
var M = { Uint8: k(8), Uint16: k(16), Uint32: k(32), Uint64: Number.MAX_SAFE_INTEGER, BigUint64: BigInt(2) ** BigInt(64) - BigInt(1), Int8: B(8), Int16: B(16), Int32: B(32), Int64: Number.MAX_SAFE_INTEGER, BigInt64: BigInt(2) ** BigInt(63) - BigInt(1) };
function T(t5, e6, r3, n4) {
  I(t5 >= e6, t5, "outside lower bound for", n4), I(t5 <= r3, t5, "outside upper bound for", n4);
}
var F = class {
  getOffset() {
    return this.offset;
  }
  slice(t5 = 0, e6 = this.offset) {
    return this.bytes.slice(t5, e6);
  }
  subarray(t5 = 0, e6 = this.offset) {
    return this.bytes.subarray(t5, e6);
  }
  ensureLength(t5) {
    let e6 = this.bytes.length;
    if (this.offset + t5 <= e6)
      return;
    let r3 = new Uint8Array(Math.ceil(e6 * S) + t5);
    r3.set(this.bytes), this.bytes = r3, this.view = v(r3);
  }
  writeUint8(t5) {
    T(t5, E.Uint8, M.Uint8, "Uint8");
    let e6 = g.Uint8;
    this.ensureLength(e6), this.view.setUint8(this.offset, t5), this.offset += e6;
  }
  writeUint16(t5) {
    T(t5, E.Uint16, M.Uint16, "Uint16");
    let e6 = g.Uint16;
    this.ensureLength(e6), this.view.setUint16(this.offset, t5), this.offset += e6;
  }
  writeUint32(t5) {
    T(t5, E.Uint32, M.Uint32, "Uint32");
    let e6 = g.Uint32;
    this.ensureLength(e6), this.view.setUint32(this.offset, t5), this.offset += e6;
  }
  writeUint64(t5) {
    T(t5, E.Uint64, M.Uint64, "Uint64");
    let e6 = BigInt(t5);
    this.writeBigUint64(e6);
  }
  writeBigUint64(t5) {
    T(t5, E.BigUint64, M.BigUint64, "BigUint64");
    let e6 = g.BigUint64;
    this.ensureLength(e6), this.view.setBigUint64(this.offset, t5), this.offset += e6;
  }
  writeInt8(t5) {
    T(t5, E.Int8, M.Int8, "Int8");
    let e6 = g.Int8;
    this.ensureLength(e6), this.view.setInt8(this.offset, t5), this.offset += e6;
  }
  writeInt16(t5) {
    T(t5, E.Int16, M.Int16, "Int16");
    let e6 = g.Int16;
    this.ensureLength(e6), this.view.setInt16(this.offset, t5), this.offset += e6;
  }
  writeInt32(t5) {
    T(t5, E.Int32, M.Int32, "Int32");
    let e6 = g.Int32;
    this.ensureLength(e6), this.view.setInt32(this.offset, t5), this.offset += e6;
  }
  writeInt64(t5) {
    T(t5, E.Int64, M.Int64, "Int64");
    let e6 = BigInt(t5);
    this.writeBigInt64(e6);
  }
  writeBigInt64(t5) {
    T(t5, E.BigInt64, M.BigInt64, "BigInt64");
    let e6 = g.BigInt64;
    this.ensureLength(e6), this.view.setBigInt64(this.offset, t5), this.offset += e6;
  }
  writeFloat32(t5) {
    let e6 = g.Float32;
    this.ensureLength(e6), this.view.setFloat32(this.offset, t5), this.offset += e6;
  }
  writeFloat64(t5) {
    let e6 = g.Float64;
    this.ensureLength(e6), this.view.setFloat64(this.offset, t5), this.offset += e6;
  }
  writeBytes(t5) {
    let e6 = t5.length;
    this.ensureLength(e6), this.bytes.set(t5, this.offset), this.offset += e6;
  }
  encodeString(t5) {
    let e6 = this.encodedStrings.get(t5);
    if (e6)
      return e6;
    let r3 = this.encoder.encode(t5);
    return this.encodedStrings.set(t5, r3), r3;
  }
  writeString(t5) {
    let e6 = this.encodeString(t5), r3 = e6.length;
    this.writeUint32(r3), this.writeBytes(e6);
  }
  writeJson(t5) {
    let e6 = JSON.stringify(t5);
    this.writeString(e6);
  }
  constructor() {
    c(this, "offset", 0), c(this, "bytes", new Uint8Array(U)), c(this, "view", v(this.bytes)), c(this, "encoder", new TextEncoder()), c(this, "encodedStrings", /* @__PURE__ */ new Map());
  }
};
function x(t5) {
  return "string" == typeof t5;
}
function N(t5) {
  return Number.isFinite(t5);
}
function A(t5) {
  return null === t5;
}
var O = class t2 {
  static fromString(e6) {
    let [r3, n4, i3] = e6.split("/").map(Number);
    return I(N(r3), "Invalid chunkId"), I(N(n4), "Invalid offset"), I(N(i3), "Invalid length"), new t2(r3, n4, i3);
  }
  toString() {
    return `${this.chunkId}/${this.offset}/${this.length}`;
  }
  static read(e6) {
    let r3 = e6.readUint16(), n4 = e6.readUint32(), i3 = e6.readUint32();
    return new t2(r3, n4, i3);
  }
  write(t5) {
    t5.writeUint16(this.chunkId), t5.writeUint32(this.offset), t5.writeUint32(this.length);
  }
  compare(t5) {
    return this.chunkId < t5.chunkId ? -1 : this.chunkId > t5.chunkId ? 1 : this.offset < t5.offset ? -1 : this.offset > t5.offset ? 1 : (I(this.length === t5.length), 0);
  }
  constructor(t5, e6, r3) {
    this.chunkId = t5, this.offset = e6, this.length = r3;
  }
};
function R(t5) {
  if (A(t5))
    return 0;
  switch (t5.type) {
    case P.Array:
      return 1;
    case P.Boolean:
      return 2;
    case P.Color:
      return 3;
    case P.Date:
      return 4;
    case P.Enum:
      return 5;
    case P.File:
      return 6;
    case P.ResponsiveImage:
      return 10;
    case P.Link:
      return 7;
    case P.Number:
      return 8;
    case P.Object:
      return 9;
    case P.RichText:
      return 11;
    case P.String:
      return 12;
    case P.VectorSetItem:
      return 13;
    default:
      b(t5);
  }
}
function q(e6) {
  let r3 = e6.readUint16(), n4 = [];
  for (let i3 = 0; i3 < r3; i3++) {
    let r4 = t.read(e6);
    n4.push(r4);
  }
  return { type: P.Array, value: n4 };
}
function _(e6, r3) {
  for (let n4 of (e6.writeUint16(r3.value.length), r3.value))
    t.write(e6, n4);
}
function D(e6, r3, n4) {
  let i3 = e6.value.length, s4 = r3.value.length;
  if (i3 < s4)
    return -1;
  if (i3 > s4)
    return 1;
  for (let s5 = 0; s5 < i3; s5++) {
    let i4 = e6.value[s5], a3 = r3.value[s5], o4 = t.compare(i4, a3, n4);
    if (0 !== o4)
      return o4;
  }
  return 0;
}
function j(t5) {
  return { type: P.Boolean, value: 0 !== t5.readUint8() };
}
function C(t5, e6) {
  t5.writeUint8(e6.value ? 1 : 0);
}
function J(t5, e6) {
  return t5.value < e6.value ? -1 : t5.value > e6.value ? 1 : 0;
}
function V(t5) {
  return { type: P.Color, value: t5.readString() };
}
function W(t5, e6) {
  t5.writeString(e6.value);
}
function $(t5, e6) {
  return t5.value < e6.value ? -1 : t5.value > e6.value ? 1 : 0;
}
function z(t5) {
  let e6 = t5.readInt64(), r3 = new Date(e6);
  return { type: P.Date, value: r3.toISOString() };
}
function G(t5, e6) {
  let r3 = new Date(e6.value), n4 = r3.getTime();
  t5.writeInt64(n4);
}
function K(t5, e6) {
  let r3 = new Date(t5.value), n4 = new Date(e6.value);
  return r3 < n4 ? -1 : r3 > n4 ? 1 : 0;
}
function H(t5) {
  return { type: P.Enum, value: t5.readString() };
}
function X(t5, e6) {
  t5.writeString(e6.value);
}
function Q(t5, e6) {
  return t5.value < e6.value ? -1 : t5.value > e6.value ? 1 : 0;
}
function Y(t5) {
  return { type: P.File, value: t5.readString() };
}
function Z(t5, e6) {
  t5.writeString(e6.value);
}
function tt(t5, e6) {
  return t5.value < e6.value ? -1 : t5.value > e6.value ? 1 : 0;
}
function te(t5) {
  return { type: P.Link, value: t5.readJson() };
}
function tr(t5, e6) {
  t5.writeJson(e6.value);
}
function tn(t5, e6) {
  let r3 = JSON.stringify(t5.value), n4 = JSON.stringify(e6.value);
  return r3 < n4 ? -1 : r3 > n4 ? 1 : 0;
}
function ti(t5) {
  return { type: P.Number, value: t5.readFloat64() };
}
function ts(t5, e6) {
  t5.writeFloat64(e6.value);
}
function ta(t5, e6) {
  return t5.value < e6.value ? -1 : t5.value > e6.value ? 1 : 0;
}
function to(e6) {
  let r3 = e6.readUint16(), n4 = {};
  for (let i3 = 0; i3 < r3; i3++) {
    let r4 = e6.readString();
    n4[r4] = t.read(e6);
  }
  return { type: P.Object, value: n4 };
}
function tu(e6, r3) {
  let n4 = Object.entries(r3.value);
  for (let [r4, i3] of (e6.writeUint16(n4.length), n4))
    e6.writeString(r4), t.write(e6, i3);
}
function tl(e6, r3, n4) {
  let i3 = Object.keys(e6.value).sort(), s4 = Object.keys(r3.value).sort();
  if (i3.length < s4.length)
    return -1;
  if (i3.length > s4.length)
    return 1;
  for (let a3 = 0; a3 < i3.length; a3++) {
    let o4 = i3[a3], u4 = s4[a3];
    if (o4 < u4)
      return -1;
    if (o4 > u4)
      return 1;
    let l4 = e6.value[o4] ?? null, h3 = r3.value[u4] ?? null, c4 = t.compare(l4, h3, n4);
    if (0 !== c4)
      return c4;
  }
  return 0;
}
function th(t5) {
  return { type: P.ResponsiveImage, value: t5.readJson() };
}
function tc(t5, e6) {
  t5.writeJson(e6.value);
}
function tf(t5, e6) {
  let r3 = JSON.stringify(t5.value), n4 = JSON.stringify(e6.value);
  return r3 < n4 ? -1 : r3 > n4 ? 1 : 0;
}
function td(t5) {
  let e6 = t5.readInt8();
  if (0 === e6)
    return { type: P.RichText, value: t5.readUint32() };
  if (1 === e6)
    return { type: P.RichText, value: t5.readString() };
  throw Error("Invalid rich text pointer");
}
function tg(t5, e6) {
  if (N(e6.value)) {
    t5.writeInt8(0), t5.writeUint32(e6.value);
    return;
  }
  if (x(e6.value)) {
    t5.writeInt8(1), t5.writeString(e6.value);
    return;
  }
  throw Error("Invalid rich text pointer");
}
function tp(t5, e6) {
  let r3 = t5.value, n4 = e6.value;
  if (N(r3) && N(n4) || x(r3) && x(n4))
    return r3 < n4 ? -1 : r3 > n4 ? 1 : 0;
  throw Error("Invalid rich text pointer");
}
function tv(t5) {
  return { type: P.String, value: t5.readString() };
}
function ty(t5, e6) {
  t5.writeString(e6.value);
}
function tm(t5, e6, r3) {
  let n4 = t5.value, i3 = e6.value;
  return (0 === r3.type && (n4 = t5.value.toLowerCase(), i3 = e6.value.toLowerCase()), n4 < i3) ? -1 : n4 > i3 ? 1 : 0;
}
function tw(t5) {
  return { type: P.VectorSetItem, value: t5.readUint32() };
}
function tI(t5, e6) {
  t5.writeUint32(e6.value);
}
function tb(t5, e6) {
  let r3 = t5.value, n4 = e6.value;
  return r3 < n4 ? -1 : r3 > n4 ? 1 : 0;
}
((t5) => {
  t5.read = function(t6) {
    let e6 = t6.readUint8();
    switch (e6) {
      case 0:
        return null;
      case 1:
        return q(t6);
      case 2:
        return j(t6);
      case 3:
        return V(t6);
      case 4:
        return z(t6);
      case 5:
        return H(t6);
      case 6:
        return Y(t6);
      case 7:
        return te(t6);
      case 8:
        return ti(t6);
      case 9:
        return to(t6);
      case 10:
        return th(t6);
      case 11:
        return td(t6);
      case 12:
        return tv(t6);
      case 13:
        return tw(t6);
      default:
        b(e6);
    }
  }, t5.write = function(t6, e6) {
    let r3 = R(e6);
    if (t6.writeUint8(r3), !A(e6))
      switch (e6.type) {
        case P.Array:
          return _(t6, e6);
        case P.Boolean:
          return C(t6, e6);
        case P.Color:
          return W(t6, e6);
        case P.Date:
          return G(t6, e6);
        case P.Enum:
          return X(t6, e6);
        case P.File:
          return Z(t6, e6);
        case P.Link:
          return tr(t6, e6);
        case P.Number:
          return ts(t6, e6);
        case P.Object:
          return tu(t6, e6);
        case P.ResponsiveImage:
          return tc(t6, e6);
        case P.RichText:
          return tg(t6, e6);
        case P.VectorSetItem:
          return tI(t6, e6);
        case P.String:
          return ty(t6, e6);
        default:
          b(e6);
      }
  }, t5.compare = function(t6, e6, r3) {
    let n4 = R(t6), i3 = R(e6);
    if (n4 < i3)
      return -1;
    if (n4 > i3)
      return 1;
    if (A(t6) || A(e6))
      return 0;
    switch (t6.type) {
      case P.Array:
        return I(e6.type === P.Array), D(t6, e6, r3);
      case P.Boolean:
        return I(e6.type === P.Boolean), J(t6, e6);
      case P.Color:
        return I(e6.type === P.Color), $(t6, e6);
      case P.Date:
        return I(e6.type === P.Date), K(t6, e6);
      case P.Enum:
        return I(e6.type === P.Enum), Q(t6, e6);
      case P.File:
        return I(e6.type === P.File), tt(t6, e6);
      case P.Link:
        return I(e6.type === P.Link), tn(t6, e6);
      case P.Number:
        return I(e6.type === P.Number), ta(t6, e6);
      case P.Object:
        return I(e6.type === P.Object), tl(t6, e6, r3);
      case P.ResponsiveImage:
        return I(e6.type === P.ResponsiveImage), tf(t6, e6);
      case P.RichText:
        return I(e6.type === P.RichText), tp(t6, e6);
      case P.VectorSetItem:
        return I(e6.type === P.VectorSetItem), tb(t6, e6);
      case P.String:
        return I(e6.type === P.String), tm(t6, e6, r3);
      default:
        b(t6);
    }
  };
})(t || (t = {}));
var tU = class e2 {
  sortEntries() {
    this.entries.sort((e6, r3) => {
      for (let n4 = 0; n4 < this.fieldNames.length; n4++) {
        let i3 = e6.values[n4], s4 = r3.values[n4], a3 = t.compare(i3, s4, this.options.collation);
        if (0 !== a3)
          return a3;
      }
      return e6.pointer.compare(r3.pointer);
    });
  }
  static deserialize(r3) {
    let n4 = new p(r3), i3 = n4.readJson(), s4 = n4.readUint8(), a3 = [];
    for (let t5 = 0; t5 < s4; t5++) {
      let t6 = n4.readString();
      a3.push(t6);
    }
    let o4 = new e2(a3, { collation: i3 }), u4 = n4.readUint32();
    for (let e6 = 0; e6 < u4; e6++) {
      let e7 = [];
      for (let r5 = 0; r5 < s4; r5++) {
        let r6 = t.read(n4);
        e7.push(r6);
      }
      let r4 = O.read(n4);
      o4.entries.push({ values: e7, pointer: r4 });
    }
    return o4;
  }
  serialize() {
    let e6 = new F();
    for (let t5 of (e6.writeJson(this.options.collation), e6.writeUint8(this.fieldNames.length), this.fieldNames))
      e6.writeString(t5);
    for (let r3 of (this.sortEntries(), e6.writeUint32(this.entries.length), this.entries)) {
      let { values: n4, pointer: i3 } = r3;
      for (let r4 of n4)
        t.write(e6, r4);
      i3.write(e6);
    }
    return e6.subarray();
  }
  addItem(t5, e6) {
    let r3 = this.fieldNames.map((e7) => t5.getField(e7) ?? null);
    this.entries.push({ values: r3, pointer: e6 });
  }
  constructor(t5, e6) {
    this.fieldNames = t5, this.options = e6, c(this, "entries", []);
  }
};
var tS = 3;
var tk = 250;
var tL = [
  408,
  // Request Timeout
  429,
  // Too Many Requests
  500,
  // Internal Server Error
  502,
  // Bad Gateway
  503,
  // Service Unavailable
  504
];
var tB = async (t5, e6) => {
  let r3 = 0;
  for (; ; ) {
    try {
      let n4 = await fetch(t5, e6);
      if (!tL.includes(n4.status) || ++r3 > tS)
        return n4;
    } catch (t6) {
      if (e6?.signal?.aborted || ++r3 > tS)
        throw t6;
    }
    await tE(r3);
  }
};
async function tE(t5) {
  let e6 = Math.floor(tk * (Math.random() + 1) * 2 ** (t5 - 1));
  await new Promise((t6) => {
    setTimeout(t6, e6);
  });
}
async function tM(t5, e6) {
  let r3 = tx(e6), n4 = [], i3 = 0;
  for (let t6 of r3)
    n4.push(`${t6.from}-${t6.to - 1}`), i3 += t6.to - t6.from;
  let s4 = new URL(t5), a3 = n4.join(",");
  s4.searchParams.set("range", a3);
  let o4 = await tB(s4);
  if (200 !== o4.status)
    throw Error(`Request failed: ${o4.status} ${o4.statusText}`);
  let u4 = await o4.arrayBuffer(), l4 = new Uint8Array(u4);
  if (l4.length !== i3)
    throw Error("Request failed: Unexpected response length");
  let h3 = new tT(), c4 = 0;
  for (let t6 of r3) {
    let e7 = t6.to - t6.from, r4 = c4 + e7, n5 = l4.subarray(c4, r4);
    h3.write(t6.from, n5), c4 = r4;
  }
  return e6.map((t6) => h3.read(t6.from, t6.to - t6.from));
}
var tT = class {
  read(t5, e6) {
    for (let r3 of this.chunks) {
      if (t5 < r3.start)
        break;
      if (t5 > r3.end)
        continue;
      if (t5 + e6 > r3.end)
        break;
      let n4 = t5 - r3.start, i3 = n4 + e6;
      return r3.data.slice(n4, i3);
    }
    throw Error("Missing data");
  }
  write(t5, e6) {
    let r3 = t5, n4 = r3 + e6.length, i3 = 0, s4 = this.chunks.length;
    for (; i3 < s4; i3++) {
      let t6 = this.chunks[i3];
      if (I(t6, "Missing chunk"), !(r3 > t6.end)) {
        if (r3 > t6.start) {
          let n5 = r3 - t6.start, i4 = t6.data.subarray(0, n5);
          e6 = tF(i4, e6), r3 = t6.start;
        }
        break;
      }
    }
    for (; s4 > i3; s4--) {
      let t6 = this.chunks[s4 - 1];
      if (I(t6, "Missing chunk"), !(n4 < t6.start)) {
        if (n4 < t6.end) {
          let r4 = n4 - t6.start, i4 = t6.data.subarray(r4);
          e6 = tF(e6, i4), n4 = t6.end;
        }
        break;
      }
    }
    let a3 = { start: r3, end: n4, data: e6 }, o4 = s4 - i3;
    this.chunks.splice(i3, o4, a3);
  }
  constructor() {
    c(this, "chunks", []);
  }
};
function tF(t5, e6) {
  let r3 = t5.length + e6.length, n4 = new Uint8Array(r3);
  return n4.set(t5, 0), n4.set(e6, t5.length), n4;
}
function tx(t5) {
  I(t5.length > 0, "Must have at least one range");
  let e6 = [...t5].sort((t6, e7) => t6.from - e7.from), r3 = [];
  for (let t6 of e6) {
    let e7 = r3.length - 1, n4 = r3[e7];
    n4 && t6.from <= n4.to ? r3[e7] = { from: n4.from, to: Math.max(n4.to, t6.to) } : r3.push(t6);
  }
  return r3;
}
var tN = class {
  async loadModel() {
    let [t5] = await tM(this.options.url, [this.options.range]);
    return I(t5, "Failed to load model"), tU.deserialize(t5);
  }
  async getModel() {
    return this.modelPromise ?? (this.modelPromise = this.loadModel()), this.model ?? (this.model = await this.modelPromise), this.model;
  }
  async lookupItems(t5) {
    I(t5.length === this.fields.length, "Invalid query length");
    let e6 = await this.getModel(), r3 = t5.reduce((t6, e7, r4) => t6.flatMap((t7) => {
      switch (e7.type) {
        case "All":
          return [t7];
        case "Equals":
          return this.queryEquals(t7, e7, r4);
        case "NotEquals":
          return this.queryNotEquals(t7, e7, r4);
        case "LessThan":
          return this.queryLessThan(t7, e7, r4);
        case "GreaterThan":
          return this.queryGreaterThan(t7, e7, r4);
        case "Contains":
          return this.queryContains(t7, e7, r4);
        case "StartsWith":
          return this.queryStartsWith(t7, e7, r4);
        case "EndsWith":
          return this.queryEndsWith(t7, e7, r4);
        default:
          b(e7);
      }
    }), [e6.entries]), n4 = [];
    for (let t6 of r3)
      for (let e7 of t6) {
        let t7 = {};
        for (let r4 = 0; r4 < this.options.fieldNames.length; r4++) {
          let n5 = this.options.fieldNames[r4], i3 = e7.values[r4];
          t7[n5] = i3;
        }
        n4.push({ pointer: e7.pointer.toString(), data: t7 });
      }
    return n4;
  }
  queryEquals(t5, e6, r3) {
    let n4 = this.getLeftMost(t5, r3, e6.value), i3 = this.getRightMost(t5, r3, e6.value), s4 = t5.slice(n4, i3 + 1);
    return s4.length > 0 ? [s4] : [];
  }
  queryNotEquals(t5, e6, r3) {
    let n4 = this.getLeftMost(t5, r3, e6.value), i3 = this.getRightMost(t5, r3, e6.value), s4 = [], a3 = t5.slice(0, n4);
    a3.length > 0 && s4.push(a3);
    let o4 = t5.slice(i3 + 1);
    return o4.length > 0 && s4.push(o4), s4;
  }
  queryLessThan(t5, e6, r3) {
    let n4 = this.getRightMost(t5, r3, null);
    if (t5 = t5.slice(n4 + 1), e6.inclusive) {
      let n5 = this.getRightMost(t5, r3, e6.value), i4 = t5.slice(0, n5 + 1);
      return i4.length > 0 ? [i4] : [];
    }
    let i3 = this.getLeftMost(t5, r3, e6.value), s4 = t5.slice(0, i3);
    return s4.length > 0 ? [s4] : [];
  }
  queryGreaterThan(t5, e6, r3) {
    let n4 = this.getRightMost(t5, r3, null);
    if (t5 = t5.slice(n4 + 1), e6.inclusive) {
      let n5 = this.getLeftMost(t5, r3, e6.value), i4 = t5.slice(n5);
      return i4.length > 0 ? [i4] : [];
    }
    let i3 = this.getRightMost(t5, r3, e6.value), s4 = t5.slice(i3 + 1);
    return s4.length > 0 ? [s4] : [];
  }
  queryContains(t5, e6, r3) {
    return this.findItems(t5, r3, (t6) => {
      if (t6?.type !== y.String || e6.value?.type !== y.String)
        return false;
      let r4 = t6.value, n4 = e6.value.value;
      return 0 === this.collation.type && (r4 = r4.toLowerCase(), n4 = n4.toLowerCase()), r4.includes(n4);
    });
  }
  queryStartsWith(t5, e6, r3) {
    return this.findItems(t5, r3, (t6) => {
      if (t6?.type !== y.String || e6.value?.type !== y.String)
        return false;
      let r4 = t6.value, n4 = e6.value.value;
      return 0 === this.collation.type && (r4 = r4.toLowerCase(), n4 = n4.toLowerCase()), r4.startsWith(n4);
    });
  }
  queryEndsWith(t5, e6, r3) {
    return this.findItems(t5, r3, (t6) => {
      if (t6?.type !== y.String || e6.value?.type !== y.String)
        return false;
      let r4 = t6.value, n4 = e6.value.value;
      return 0 === this.collation.type && (r4 = r4.toLowerCase(), n4 = n4.toLowerCase()), r4.endsWith(n4);
    });
  }
  /**
  * Returns the index of the left most entry that is equal to the target.
  *
  * ```text
  *   Left most
  *       ↓
  * ┌───┬───┬───┬───┬───┬───┐
  * │ 1 │ 2 │ 2 │ 2 │ 2 │ 3 │
  * └───┴───┴───┴───┴───┴───┘
  * ```
  *
  * @param entries The entries array to search in.
  * @param position The position of the value in the entry.
  * @param target The target value to search for.
  * @returns The index of the left most entry that is equal to the target.
  */
  getLeftMost(e6, r3, n4) {
    let i3 = 0, s4 = e6.length;
    for (; i3 < s4; ) {
      let a3 = i3 + s4 >> 1, o4 = e6[a3], u4 = o4.values[r3];
      0 > t.compare(u4, n4, this.collation) ? i3 = a3 + 1 : s4 = a3;
    }
    return i3;
  }
  /**
  * Returns the index of the right most entry that is equal to the target.
  *
  * ```text
  *              Right most
  *                   ↓
  * ┌───┬───┬───┬───┬───┬───┐
  * │ 1 │ 2 │ 2 │ 2 │ 2 │ 3 │
  * └───┴───┴───┴───┴───┴───┘
  * ```
  *
  * @param entries The entries array to search in.
  * @param position The position of the value in the entry.
  * @param target The target value to search for.
  * @returns The index of the right most entry that is equal to the target.
  */
  getRightMost(e6, r3, n4) {
    let i3 = 0, s4 = e6.length;
    for (; i3 < s4; ) {
      let a3 = i3 + s4 >> 1, o4 = e6[a3], u4 = o4.values[r3];
      t.compare(u4, n4, this.collation) > 0 ? s4 = a3 : i3 = a3 + 1;
    }
    return s4 - 1;
  }
  /**
  * Finds all items that are matching the predicate and groups adjacent items together.
  *
  * @param entries The entries array to search in.
  * @param position The position of the value in the entry.
  * @param predicate The predicate to match the values against.
  * @returns An array of chunks that match the predicate.
  */
  findItems(t5, e6, r3) {
    let n4 = [], i3 = 0;
    for (let s4 = 0; s4 < t5.length; s4++) {
      let a3 = t5[s4], o4 = a3.values[e6], u4 = r3(o4);
      if (!u4) {
        if (i3 < s4) {
          let e7 = t5.slice(i3, s4);
          n4.push(e7);
        }
        i3 = s4 + 1;
      }
    }
    if (i3 < t5.length) {
      let e7 = t5.slice(i3);
      n4.push(e7);
    }
    return n4;
  }
  constructor(t5) {
    this.options = t5, c(this, "schema"), c(this, "fields"), c(this, "supportedLookupTypes", [
      "All",
      "Equals",
      "NotEquals",
      "LessThan",
      "GreaterThan",
      "Contains",
      "StartsWith",
      "EndsWith"
      /* EndsWith */
    ]), c(this, "modelPromise"), c(this, "model"), c(this, "collation");
    let e6 = {}, r3 = [];
    for (let t6 of this.options.fieldNames) {
      let n4 = this.options.collectionSchema[t6];
      I(n4, "Missing definition for field", t6), e6[t6] = n4, r3.push({ type: "Identifier", name: t6 });
    }
    this.schema = e6, this.fields = r3, this.collation = this.options.collation;
  }
};
var tA = class e3 {
  static read(r3) {
    let n4 = new e3(), i3 = r3.readUint16();
    for (let e6 = 0; e6 < i3; e6++) {
      let e7 = r3.readString(), i4 = t.read(r3);
      n4.setField(e7, i4);
    }
    return n4;
  }
  write(e6) {
    for (let [r3, n4] of (e6.writeUint16(this.fields.size), this.fields))
      e6.writeString(r3), t.write(e6, n4);
  }
  getData() {
    let t5 = {};
    for (let [e6, r3] of this.fields)
      t5[e6] = r3;
    return t5;
  }
  setField(t5, e6) {
    this.fields.set(t5, e6);
  }
  getField(t5) {
    return this.fields.get(t5);
  }
  constructor() {
    c(this, "fields", /* @__PURE__ */ new Map());
  }
};
var tO = class {
  scanItems() {
    return this.itemsPromise ?? (this.itemsPromise = tB(this.url).then(async (t5) => {
      if (!t5.ok)
        throw Error(`Request failed: ${t5.status} ${t5.statusText}`);
      let e6 = await t5.arrayBuffer(), r3 = new Uint8Array(e6), n4 = new p(r3), i3 = [], s4 = n4.readUint32();
      for (let t6 = 0; t6 < s4; t6++) {
        let t7 = n4.getOffset(), e7 = tA.read(n4), r4 = n4.getOffset() - t7, s5 = new O(this.id, t7, r4), a3 = s5.toString(), o4 = { pointer: a3, data: e7.getData() };
        this.itemLoader.prime(a3, o4), i3.push(o4);
      }
      return i3;
    })), this.itemsPromise;
  }
  resolveItem(t5) {
    return this.itemLoader.load(t5);
  }
  constructor(t5, e6) {
    this.id = t5, this.url = e6, c(this, "itemsPromise"), c(this, "itemLoader", new d.default(async (t6) => {
      let e7 = t6.map((t7) => {
        let e8 = O.fromString(t7);
        return { from: e8.offset, to: e8.offset + e8.length };
      }), r3 = await tM(this.url, e7);
      return r3.map((e8, r4) => {
        let n4 = new p(e8), i3 = tA.read(n4), s4 = t6[r4];
        return I(s4, "Missing pointer"), { pointer: s4, data: i3.getData() };
      });
    }, { maxBatchSize: 250 }));
  }
};
var tP = class {
  async scanItems() {
    let t5 = await Promise.all(this.chunks.map(async (t6) => t6.scanItems()));
    return t5.flat();
  }
  resolveItems(t5) {
    return Promise.all(t5.map((t6) => {
      let e6 = O.fromString(t6), r3 = this.chunks[e6.chunkId];
      return I(r3, "Missing chunk"), r3.resolveItem(t6);
    }));
  }
  compareItems(t5, e6) {
    let r3 = O.fromString(t5.pointer), n4 = O.fromString(e6.pointer);
    return r3.compare(n4);
  }
  compareValues(e6, r3, n4) {
    return t.compare(e6, r3, n4);
  }
  constructor(t5) {
    this.options = t5, c(this, "id"), c(this, "schema"), c(this, "indexes"), c(this, "resolveRichText"), c(this, "resolveVectorSetItem"), c(this, "chunks"), this.chunks = this.options.chunks.map((t6, e6) => new tO(e6, t6)), this.schema = t5.schema, this.indexes = t5.indexes, this.resolveRichText = t5.resolveRichText, this.resolveVectorSetItem = t5.resolveVectorSetItem, this.id = t5.id;
  }
};

// http-url:https://framerusercontent.com/modules/hnOh5clyPdNGqYGrcS4m/2cc4I7ESvZ452Ke2zPW3/zQIiFaqOn-1.js
import { jsx as e4 } from "react/jsx-runtime";
import { AutoBreakpointVariant as t3, ComponentPresetsConsumer as r2, Link as n2, motion as o2 } from "./_framer-runtime.js";
import { isValidElement as i2 } from "react";
import { Fragment as p2, createElement as s2 } from "react";
var a2;
var l2 = "undefined" != typeof __dai_window;
var f2 = l2 && "function" == typeof __dai_window.requestIdleCallback;
var u2 = "preload";
function c2(e6) {
  return "object" == typeof e6 && null !== e6 && !/* @__PURE__ */ i2(e6) && u2 in e6;
}
function m2(e6, ...t5) {
  if (!e6)
    throw Error("Assertion Error" + (t5.length > 0 ? ": " + t5.join(" ") : ""));
}
var d2 = ((a2 = d2 || {})[a2.Fragment = 1] = "Fragment", a2[a2.Link = 2] = "Link", a2[a2.Module = 3] = "Module", a2[a2.Tag = 4] = "Tag", a2[a2.Text = 5] = "Text", a2);
function g2(i3) {
  let a3 = /* @__PURE__ */ new Map();
  return (l4) => {
    let f4 = a3.get(l4);
    if (f4)
      return f4;
    let u4 = JSON.parse(l4), d4 = function a4(l5) {
      switch (l5[0]) {
        case 1: {
          let [, ...e6] = l5, t5 = e6.map(a4);
          return /* @__PURE__ */ s2(p2, void 0, ...t5);
        }
        case 2: {
          let [, e6, ...t5] = l5, r3 = t5.map(a4);
          return /* @__PURE__ */ s2(n2, e6, ...r3);
        }
        case 3: {
          let [, n4, o4, f5, u5] = l5;
          for (let e6 of f5) {
            let t5 = o4[e6];
            t5 && (o4[e6] = a4(t5));
          }
          for (let e6 of u5) {
            let t5 = o4[e6];
            if ("string" != typeof t5)
              continue;
            let r3 = i3[t5];
            r3 && (c2(r3) && r3.preload(), o4[e6] = r3);
          }
          let p4 = i3[n4];
          return m2(p4, "Module not found"), c2(p4) && p4.preload(), /* @__PURE__ */ e4(r2, { componentIdentifier: n4, children: (r3) => /* @__PURE__ */ e4(t3, { component: p4, props: { ...r3, ...o4 } }) });
        }
        case 4: {
          let [, e6, t5, ...r3] = l5, n4 = r3.map(a4);
          if ("a" === e6)
            return /* @__PURE__ */ s2(o2.a, t5, ...n4);
          return /* @__PURE__ */ s2(e6, t5, ...n4);
        }
        case 5: {
          let [, e6] = l5;
          return e6;
        }
      }
    }(u4);
    return a3.set(l4, d4), d4;
  };
}

// http-url:https://framerusercontent.com/modules/hnOh5clyPdNGqYGrcS4m/2cc4I7ESvZ452Ke2zPW3/zQIiFaqOn.js
var n3 = { AezMVdaVe: { isNullable: true, type: l3.String }, aljpl4R4E: { isNullable: true, type: l3.String }, BTKUhDlMW: { isNullable: true, type: l3.ResponsiveImage }, CJrmh_jwA: { isNullable: true, type: l3.String }, createdAt: { isNullable: true, type: l3.Date }, dnetPgd3E: { isNullable: true, type: l3.String }, eqtZUPY6h: { isNullable: true, type: l3.String }, g32MgKuvR: { isNullable: true, type: l3.RichText }, GCCgA829U: { isNullable: true, type: l3.String }, id: { isNullable: false, type: l3.String }, lCTN4kC09: { isNullable: true, type: l3.String }, nextItemId: { isNullable: true, type: l3.String }, PA4pScHD1: { isNullable: true, type: l3.String }, pOhBDRw3E: { isNullable: true, type: l3.String }, previousItemId: { isNullable: true, type: l3.String }, r7jdQUonW: { isNullable: true, type: l3.String }, rJMtpEeOI: { isNullable: true, type: l3.String }, sesT3uSfS: { definition: { definitions: { HOhz5szxW: { isNullable: true, type: l3.ResponsiveImage }, id: { isNullable: false, type: l3.String } }, isNullable: true, type: l3.Object }, isNullable: true, type: l3.Array }, SF8boBwuP: { isNullable: true, type: l3.Number }, sO3hLea7B: { isNullable: true, type: l3.ResponsiveImage }, updatedAt: { isNullable: true, type: l3.Date }, vwaliHG_T: { isNullable: true, type: l3.ResponsiveImage }, WgL61Ebt2: { isNullable: true, type: l3.Date }, xIb7t9BJf: { isNullable: true, type: l3.String }, YOaSWTH4J: { isNullable: true, type: l3.ResponsiveImage }, zNu7U_n5t: { isNullable: true, type: l3.String } };
var m3 = ["id"];
var o3 = { type: 1 };
var c3 = ["previousItemId"];
var s3 = ["nextItemId"];
var u3 = ["id", "eqtZUPY6h"];
var d3 = ["eqtZUPY6h", "id"];
var f3 = ["lCTN4kC09"];
var p3 = { type: 0 };
var g3 = ["eqtZUPY6h"];
var y2 = ["sO3hLea7B"];
var h2 = ["YOaSWTH4J"];
var S2 = ["vwaliHG_T"];
var I2 = ["BTKUhDlMW"];
var w2 = ["sesT3uSfS"];
var N2 = ["g32MgKuvR"];
var O2 = ["SF8boBwuP"];
var R2 = ["zNu7U_n5t"];
var b2 = ["aljpl4R4E"];
var U2 = ["pOhBDRw3E"];
var z2 = ["xIb7t9BJf"];
var q2 = ["rJMtpEeOI"];
var x2 = ["r7jdQUonW"];
var L2 = ["GCCgA829U"];
var F2 = ["WgL61Ebt2"];
var Q2 = ["CJrmh_jwA"];
var V2 = ["PA4pScHD1"];
var v2 = ["dnetPgd3E"];
var P2 = ["AezMVdaVe"];
var C2 = [];
var T2 = (e6) => {
  let l4 = C2[e6];
  if (l4)
    return l4().then((e7) => e7.default);
};
var B2 = {};
var D2 = g2(B2);
var A2 = new t4();
var E2 = { collectionByLocaleId: { default: new tP({ chunks: [""], id: "e0065e12-0600-4f34-b7b5-2be5b19496fddefault", indexes: [new tN({ collation: o3, collectionSchema: n3, fieldNames: m3, range: { from: 0, to: 217 }, url: "" }), new tN({ collation: o3, collectionSchema: n3, fieldNames: c3, range: { from: 217, to: 433 }, url: "" }), new tN({ collation: o3, collectionSchema: n3, fieldNames: s3, range: { from: 433, to: 645 }, url: "" }), new tN({ collation: o3, collectionSchema: n3, fieldNames: u3, range: { from: 645, to: 1073 }, url: "" }), new tN({ collation: o3, collectionSchema: n3, fieldNames: d3, range: { from: 1073, to: 1501 }, url: "" }), new tN({ collation: p3, collectionSchema: n3, fieldNames: f3, range: { from: 1501, to: 1804 }, url: "" }), new tN({ collation: p3, collectionSchema: n3, fieldNames: g3, range: { from: 1804, to: 2114 }, url: "" }), new tN({ collation: p3, collectionSchema: n3, fieldNames: y2, range: { from: 2114, to: 5207 }, url: "" }), new tN({ collation: p3, collectionSchema: n3, fieldNames: h2, range: { from: 5207, to: 8297 }, url: "" }), new tN({ collation: p3, collectionSchema: n3, fieldNames: S2, range: { from: 8297, to: 11390 }, url: "" }), new tN({ collation: p3, collectionSchema: n3, fieldNames: I2, range: { from: 11390, to: 14489 }, url: "" }), new tN({ collation: p3, collectionSchema: n3, fieldNames: w2, range: { from: 14489, to: 27864 }, url: "" }), new tN({ collation: p3, collectionSchema: n3, fieldNames: N2, range: { from: 27864, to: 29295 }, url: "" }), new tN({ collation: p3, collectionSchema: n3, fieldNames: O2, range: { from: 29295, to: 29479 }, url: "" }), new tN({ collation: p3, collectionSchema: n3, fieldNames: R2, range: { from: 29479, to: 29679 }, url: "" }), new tN({ collation: p3, collectionSchema: n3, fieldNames: b2, range: { from: 29679, to: 29925 }, url: "" }), new tN({ collation: p3, collectionSchema: n3, fieldNames: U2, range: { from: 29925, to: 30159 }, url: "" }), new tN({ collation: p3, collectionSchema: n3, fieldNames: z2, range: { from: 30159, to: 30695 }, url: "" }), new tN({ collation: p3, collectionSchema: n3, fieldNames: q2, range: { from: 30695, to: 30928 }, url: "" }), new tN({ collation: p3, collectionSchema: n3, fieldNames: x2, range: { from: 30928, to: 31231 }, url: "" }), new tN({ collation: p3, collectionSchema: n3, fieldNames: L2, range: { from: 31231, to: 32390 }, url: "" }), new tN({ collation: p3, collectionSchema: n3, fieldNames: F2, range: { from: 32390, to: 32574 }, url: "" }), new tN({ collation: p3, collectionSchema: n3, fieldNames: Q2, range: { from: 32574, to: 33366 }, url: "" }), new tN({ collation: p3, collectionSchema: n3, fieldNames: V2, range: { from: 33366, to: 36590 }, url: "" }), new tN({ collation: p3, collectionSchema: n3, fieldNames: v2, range: { from: 36590, to: 50802 }, url: "" }), new tN({ collation: p3, collectionSchema: n3, fieldNames: P2, range: { from: 50802, to: 50954 }, url: "" })], resolveRichText: D2, resolveVectorSetItem: T2, schema: n3 }) }, displayName: "Products", id: "e0065e12-0600-4f34-b7b5-2be5b19496fd" };
var zQIiFaqOn_default = E2;
e5(E2, { lCTN4kC09: { defaultValue: "", title: "Title", type: l3.String }, eqtZUPY6h: { preventLocalization: false, title: "Slug", type: l3.String }, sO3hLea7B: { title: "Image 1", type: l3.ResponsiveImage }, YOaSWTH4J: { title: "Image 2", type: l3.ResponsiveImage }, vwaliHG_T: { title: "Image 3", type: l3.ResponsiveImage }, BTKUhDlMW: { title: "Image 4", type: l3.ResponsiveImage }, sesT3uSfS: { __vekterDefault: [], control: { controls: { HOhz5szxW: { title: "Image", type: "responsiveimage" } }, type: "object" }, title: "Gallery", type: l3.Array }, g32MgKuvR: { defaultValue: "", title: "Description", type: l3.RichText }, SF8boBwuP: { defaultValue: 0, title: "Price", type: l3.Number }, zNu7U_n5t: { defaultValue: "", title: "Vendor", type: l3.String }, aljpl4R4E: { defaultValue: "", title: "Product Type", type: l3.String }, pOhBDRw3E: { defaultValue: "", title: "Collections", type: l3.String }, xIb7t9BJf: { defaultValue: "", title: "Tags", type: l3.String }, rJMtpEeOI: { defaultValue: "", title: "Category", type: l3.String }, r7jdQUonW: { defaultValue: "", title: "SEO Page Title", type: l3.String }, GCCgA829U: { defaultValue: "", title: "SEO Page Description", type: l3.String }, WgL61Ebt2: { displayTime: true, title: "Created At", type: l3.Date }, CJrmh_jwA: { defaultValue: "", title: "Variant Options", type: l3.String }, PA4pScHD1: { defaultValue: "", title: "Variant Image Mapping", type: l3.String }, dnetPgd3E: { defaultValue: "", title: "Shopify Data", type: l3.String }, AezMVdaVe: { defaultValue: "", title: "Bundle Products Data", type: l3.String }, createdAt: { title: "Created", type: l3.Date }, updatedAt: { title: "Updated", type: l3.Date }, previousItemId: { dataIdentifier: "local-module:collection/zQIiFaqOn:default", title: "Previous", type: l3.CollectionReference }, nextItemId: { dataIdentifier: "local-module:collection/zQIiFaqOn:default", title: "Next", type: l3.CollectionReference } });

// http-url:https://framerusercontent.com/modules/a8KPmefq2wyQJMcfaNyh/GHbXmUCu4kY8IAPjViV8/FHLEkVodg.js
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { addFonts, addPropertyControls, ControlType, cx, getFontsFromSharedStyle, getLoadingLazyAtYPosition, Image as Image1, Link, RichText, useComponentViewport, useLocaleInfo, useVariantState, withCSS, withFX } from "./_framer-runtime.js";
import { LayoutGroup, motion, MotionConfigContext } from "framer-motion";
import * as React from "react";
import { useRef } from "react";

// http-url:https://framerusercontent.com/modules/sEKywFvI5dL1G1HMTX4T/75l93Uv7LW1If2s5oJlt/oHcapGxU6.js
import { fontStore } from "./_framer-runtime.js";
fontStore.loadFonts(["FS;Poppins-medium", "FS;Poppins-bold", "FS;Poppins-bold italic", "FS;Poppins-medium italic"]);
var fonts = [{ explicitInter: true, fonts: [{ cssFamilyName: "Poppins", source: "fontshare", style: "normal", uiFamilyName: "Poppins", url: "https://framerusercontent.com/third-party-assets/fontshare/wf/K4RHKGAGLQZBXEZQT2O2AGSLKJF2E4YC/JRUTXNFPWLFGIEVSSEYOW7EP7TYM3V6A/UCDYLFFGLZRGCFY5GYDYM5LDB52BAR5M.woff2", weight: "500" }, { cssFamilyName: "Poppins", source: "fontshare", style: "normal", uiFamilyName: "Poppins", url: "https://framerusercontent.com/third-party-assets/fontshare/wf/EOHGWBZYYKO6R4PWP4S2B3FFWHHBEZN6/UWQLMF4AFWLXCJQCFV3WRVYC77KZXPRB/FYG6OCH7XOLUUSZTIZE65ATBZWF623O4.woff2", weight: "700" }, { cssFamilyName: "Poppins", source: "fontshare", style: "italic", uiFamilyName: "Poppins", url: "https://framerusercontent.com/third-party-assets/fontshare/wf/JQL34MORONR7D7BXOVTX3KBGJGEJQ5BJ/CKUZVY5SFANCFAT7FS3MP6ZL4BMEWCJE/NOLRWF3JBJ434MILPG5RB6R2B4HGRSZB.woff2", weight: "700" }, { cssFamilyName: "Poppins", source: "fontshare", style: "italic", uiFamilyName: "Poppins", url: "https://framerusercontent.com/third-party-assets/fontshare/wf/4HH4RITHYMRL7VREMN2WV2L6LQZKPRWE/ZWMGJ4LKTJ4NT5NKCHS5WLI6CRRRO2SE/OFRM3ATAEVJKZWGG6S4JN4P6SBPN2BLD.woff2", weight: "500" }] }];
var css = [`.framer-GrbuG .framer-styles-preset-os5gy0:not(.rich-text-wrapper), .framer-GrbuG .framer-styles-preset-os5gy0.rich-text-wrapper p { --framer-font-family: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-family-bold: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-family-bold-italic: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-family-italic: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 16px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 500; --framer-letter-spacing: -0.02em; --framer-line-height: 1.6em; --framer-paragraph-spacing: 16px; --framer-text-alignment: left; --framer-text-color: #666666; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; }`, `@media (max-width: 1199px) and (min-width: 768px) { .framer-GrbuG .framer-styles-preset-os5gy0:not(.rich-text-wrapper), .framer-GrbuG .framer-styles-preset-os5gy0.rich-text-wrapper p { --framer-font-family: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-family-bold: "Geist", "Geist Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 16px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-letter-spacing: -0.02em; --framer-line-height: 1.6em; --framer-paragraph-spacing: 16px; --framer-text-alignment: left; --framer-text-color: #666666; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`, `@media (max-width: 767px) and (min-width: 0px) { .framer-GrbuG .framer-styles-preset-os5gy0:not(.rich-text-wrapper), .framer-GrbuG .framer-styles-preset-os5gy0.rich-text-wrapper p { --framer-font-family: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-family-bold: "Geist", "Geist Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 16px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-letter-spacing: -0.02em; --framer-line-height: 1.6em; --framer-paragraph-spacing: 16px; --framer-text-alignment: left; --framer-text-color: #666666; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`, `@media (max-width: -1px) and (min-width: 0px) { .framer-GrbuG .framer-styles-preset-os5gy0:not(.rich-text-wrapper), .framer-GrbuG .framer-styles-preset-os5gy0.rich-text-wrapper p { --framer-font-family: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-family-bold: "Geist", "Geist Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 14px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-letter-spacing: -0.02em; --framer-line-height: 1.6em; --framer-paragraph-spacing: 16px; --framer-text-alignment: left; --framer-text-color: #666666; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`];
var className = "framer-GrbuG";

// http-url:https://framerusercontent.com/modules/PfHMF9cAGb4yF5awCilH/JMQgOG4wZfU5gIIXQwrb/oqWrvQVZS.js
import { fontStore as fontStore2 } from "./_framer-runtime.js";
fontStore2.loadFonts(["FS;Poppins-medium", "FS;Poppins-bold", "FS;Poppins-bold italic", "FS;Poppins-medium italic"]);
var fonts2 = [{ explicitInter: true, fonts: [{ cssFamilyName: "Poppins", source: "fontshare", style: "normal", uiFamilyName: "Poppins", url: "https://framerusercontent.com/third-party-assets/fontshare/wf/K4RHKGAGLQZBXEZQT2O2AGSLKJF2E4YC/JRUTXNFPWLFGIEVSSEYOW7EP7TYM3V6A/UCDYLFFGLZRGCFY5GYDYM5LDB52BAR5M.woff2", weight: "500" }, { cssFamilyName: "Poppins", source: "fontshare", style: "normal", uiFamilyName: "Poppins", url: "https://framerusercontent.com/third-party-assets/fontshare/wf/EOHGWBZYYKO6R4PWP4S2B3FFWHHBEZN6/UWQLMF4AFWLXCJQCFV3WRVYC77KZXPRB/FYG6OCH7XOLUUSZTIZE65ATBZWF623O4.woff2", weight: "700" }, { cssFamilyName: "Poppins", source: "fontshare", style: "italic", uiFamilyName: "Poppins", url: "https://framerusercontent.com/third-party-assets/fontshare/wf/JQL34MORONR7D7BXOVTX3KBGJGEJQ5BJ/CKUZVY5SFANCFAT7FS3MP6ZL4BMEWCJE/NOLRWF3JBJ434MILPG5RB6R2B4HGRSZB.woff2", weight: "700" }, { cssFamilyName: "Poppins", source: "fontshare", style: "italic", uiFamilyName: "Poppins", url: "https://framerusercontent.com/third-party-assets/fontshare/wf/4HH4RITHYMRL7VREMN2WV2L6LQZKPRWE/ZWMGJ4LKTJ4NT5NKCHS5WLI6CRRRO2SE/OFRM3ATAEVJKZWGG6S4JN4P6SBPN2BLD.woff2", weight: "500" }] }];
var css2 = [`.framer-ELwQ6 .framer-styles-preset-8po0z1:not(.rich-text-wrapper), .framer-ELwQ6 .framer-styles-preset-8po0z1.rich-text-wrapper p { --framer-font-family: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-family-bold: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-family-bold-italic: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-family-italic: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 18px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 500; --framer-letter-spacing: -0.02em; --framer-line-height: 1.6em; --framer-paragraph-spacing: 16px; --framer-text-alignment: left; --framer-text-color: #333333; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; }`, `@media (max-width: 1199px) and (min-width: 768px) { .framer-ELwQ6 .framer-styles-preset-8po0z1:not(.rich-text-wrapper), .framer-ELwQ6 .framer-styles-preset-8po0z1.rich-text-wrapper p { --framer-font-family: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-family-bold: "Geist", "Geist Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 18px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-letter-spacing: -0.02em; --framer-line-height: 1.3em; --framer-paragraph-spacing: 16px; --framer-text-alignment: left; --framer-text-color: #333333; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`, `@media (max-width: 767px) and (min-width: 0px) { .framer-ELwQ6 .framer-styles-preset-8po0z1:not(.rich-text-wrapper), .framer-ELwQ6 .framer-styles-preset-8po0z1.rich-text-wrapper p { --framer-font-family: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-family-bold: "Geist", "Geist Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 16px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-letter-spacing: -0.02em; --framer-line-height: 1.3em; --framer-paragraph-spacing: 16px; --framer-text-alignment: left; --framer-text-color: #333333; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`, `@media (max-width: -1px) and (min-width: 0px) { .framer-ELwQ6 .framer-styles-preset-8po0z1:not(.rich-text-wrapper), .framer-ELwQ6 .framer-styles-preset-8po0z1.rich-text-wrapper p { --framer-font-family: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-family-bold: "Geist", "Geist Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 16px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-letter-spacing: -0.02em; --framer-line-height: 1.3em; --framer-paragraph-spacing: 16px; --framer-text-alignment: left; --framer-text-color: #333333; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`];
var className2 = "framer-ELwQ6";

// http-url:https://framerusercontent.com/modules/AWjXZylSHBhsOODe89AB/8gBhSZTYLUwNGAhJ7zNR/PhJ9KHT11.js
import { fontStore as fontStore3 } from "./_framer-runtime.js";
fontStore3.loadFonts(["FS;Poppins-regular", "FS;Poppins-bold", "FS;Poppins-bold italic", "FS;Poppins-italic"]);
var fonts3 = [{ explicitInter: true, fonts: [{ cssFamilyName: "Poppins", source: "fontshare", style: "normal", uiFamilyName: "Poppins", url: "https://framerusercontent.com/third-party-assets/fontshare/wf/NC2MP33RO4WQTSTEEAWBJLAEXNCNEQVF/7F4U3COKLHQH4WUH3AXPC7N4UELEWJQN/JMWNCAGBH3TLANIVQPVABVAVNV5QERTH.woff2", weight: "400" }, { cssFamilyName: "Poppins", source: "fontshare", style: "normal", uiFamilyName: "Poppins", url: "https://framerusercontent.com/third-party-assets/fontshare/wf/EOHGWBZYYKO6R4PWP4S2B3FFWHHBEZN6/UWQLMF4AFWLXCJQCFV3WRVYC77KZXPRB/FYG6OCH7XOLUUSZTIZE65ATBZWF623O4.woff2", weight: "700" }, { cssFamilyName: "Poppins", source: "fontshare", style: "italic", uiFamilyName: "Poppins", url: "https://framerusercontent.com/third-party-assets/fontshare/wf/JQL34MORONR7D7BXOVTX3KBGJGEJQ5BJ/CKUZVY5SFANCFAT7FS3MP6ZL4BMEWCJE/NOLRWF3JBJ434MILPG5RB6R2B4HGRSZB.woff2", weight: "700" }, { cssFamilyName: "Poppins", source: "fontshare", style: "italic", uiFamilyName: "Poppins", url: "https://framerusercontent.com/third-party-assets/fontshare/wf/7LLTLAW3NRWOADG4II2JGKZC6OSEMBQC/EYFXWX77PEMPU645EAWOTG22E375GULW/SSNNTU67MMJH4CSWT443B4KJ7OB4WFHF.woff2", weight: "400" }] }];
var css3 = [`.framer-irkJX .framer-styles-preset-1rbpspy:not(.rich-text-wrapper), .framer-irkJX .framer-styles-preset-1rbpspy.rich-text-wrapper p { --framer-font-family: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-family-bold: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-family-bold-italic: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-family-italic: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 14px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 400; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 400; --framer-letter-spacing: -0.02em; --framer-line-height: 1.6em; --framer-paragraph-spacing: 16px; --framer-text-alignment: left; --framer-text-color: #666666; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; }`, `@media (max-width: 1199px) and (min-width: 768px) { .framer-irkJX .framer-styles-preset-1rbpspy:not(.rich-text-wrapper), .framer-irkJX .framer-styles-preset-1rbpspy.rich-text-wrapper p { --framer-font-family: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-family-bold: "Geist", "Geist Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 14px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-variation-axes: normal; --framer-font-weight: 400; --framer-font-weight-bold: 700; --framer-letter-spacing: -0.02em; --framer-line-height: 1.3em; --framer-paragraph-spacing: 16px; --framer-text-alignment: left; --framer-text-color: #666666; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`, `@media (max-width: 767px) and (min-width: 0px) { .framer-irkJX .framer-styles-preset-1rbpspy:not(.rich-text-wrapper), .framer-irkJX .framer-styles-preset-1rbpspy.rich-text-wrapper p { --framer-font-family: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-family-bold: "Geist", "Geist Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 14px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-variation-axes: normal; --framer-font-weight: 400; --framer-font-weight-bold: 700; --framer-letter-spacing: -0.02em; --framer-line-height: 1.3em; --framer-paragraph-spacing: 16px; --framer-text-alignment: left; --framer-text-color: #666666; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`, `@media (max-width: -1px) and (min-width: 0px) { .framer-irkJX .framer-styles-preset-1rbpspy:not(.rich-text-wrapper), .framer-irkJX .framer-styles-preset-1rbpspy.rich-text-wrapper p { --framer-font-family: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-family-bold: "Geist", "Geist Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 13px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-variation-axes: normal; --framer-font-weight: 400; --framer-font-weight-bold: 700; --framer-letter-spacing: -0.02em; --framer-line-height: 1.3em; --framer-paragraph-spacing: 16px; --framer-text-alignment: left; --framer-text-color: #666666; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`];
var className3 = "framer-irkJX";

// http-url:https://framerusercontent.com/modules/a8KPmefq2wyQJMcfaNyh/GHbXmUCu4kY8IAPjViV8/FHLEkVodg.js
var MotionAWithFX = withFX(motion.a);
var enabledGestures = { GhaY8zbF3: { hover: true } };
var serializationHash = "framer-x3ReJ";
var variantClassNames = { GhaY8zbF3: "framer-v-vhbf1a" };
function addPropertyOverrides(overrides, ...variants) {
  const nextOverrides = {};
  variants?.forEach((variant) => variant && Object.assign(nextOverrides, overrides[variant]));
  return nextOverrides;
}
var animation = { opacity: 0, rotate: 0, rotateX: 0, rotateY: 0, scale: 1, skewX: 0, skewY: 0, x: 0, y: 150 };
var transition1 = { damping: 60, delay: 0, mass: 1, stiffness: 300, type: "spring" };
var transition2 = { bounce: 0.2, delay: 0, duration: 0.4, type: "spring" };
var animation1 = { opacity: 0, rotate: 0, rotateX: 0, rotateY: 0, scale: 1, skewX: 0, skewY: 0, transition: transition2, x: 0, y: 0 };
var toResponsiveImage = (value) => {
  if (typeof value === "object" && value !== null && typeof value.src === "string") {
    return value;
  }
  return typeof value === "string" ? { src: value } : void 0;
};
var Transition = ({ value, children }) => {
  const config = React.useContext(MotionConfigContext);
  const transition = value ?? config.transition;
  const contextValue = React.useMemo(() => ({ ...config, transition }), [JSON.stringify(transition)]);
  return /* @__PURE__ */ _jsx(MotionConfigContext.Provider, { value: contextValue, children });
};
var Variants = motion.create(React.Fragment);
var getProps = ({ height, id, image, link, price, productName, type, width, ...props }) => {
  return { ...props, D7QswzQ4Y: productName ?? props.D7QswzQ4Y ?? "Radiance Renewal Serum", kxhLibWoG: type ?? props.kxhLibWoG ?? "Skin Care", LO4JeS8Ie: link ?? props.LO4JeS8Ie, SGX9_X7gz: price ?? props.SGX9_X7gz ?? "50", Xa5zBu2XR: image ?? props.Xa5zBu2XR };
};
var createLayoutDependency = (props, variants) => {
  if (props.layoutDependency)
    return variants.join("-") + props.layoutDependency;
  return variants.join("-");
};
var Component = /* @__PURE__ */ React.forwardRef(function(props, ref) {
  const fallbackRef = useRef(null);
  const refBinding = ref ?? fallbackRef;
  const defaultLayoutId = React.useId();
  const { activeLocale, setLocale } = useLocaleInfo();
  const componentViewport = useComponentViewport();
  const { style, className: className6, layoutId, variant, Xa5zBu2XR, D7QswzQ4Y, SGX9_X7gz, LO4JeS8Ie, kxhLibWoG, ...restProps } = getProps(props);
  const { baseVariant, classNames, clearLoadingGesture, gestureHandlers, gestureVariant, isLoading, setGestureState, setVariant, variants } = useVariantState({ defaultVariant: "GhaY8zbF3", enabledGestures, ref: refBinding, variant, variantClassNames });
  const layoutDependency = createLayoutDependency(props, variants);
  const sharedStyleClassNames = [className3, className2, className];
  const scopingClassNames = cx(serializationHash, ...sharedStyleClassNames);
  return /* @__PURE__ */ _jsx(LayoutGroup, { id: layoutId ?? defaultLayoutId, children: /* @__PURE__ */ _jsx(Variants, { animate: variants, initial: false, children: /* @__PURE__ */ _jsx(Transition, { value: transition2, children: /* @__PURE__ */ _jsx(Link, { href: LO4JeS8Ie, motionChild: true, nodeId: "GhaY8zbF3", openInNewTab: false, scopeId: "FHLEkVodg", children: /* @__PURE__ */ _jsx(MotionAWithFX, { ...restProps, ...gestureHandlers, __framer__animate: { transition: transition1 }, __framer__animateOnce: true, __framer__enter: animation, __framer__exit: animation1, __framer__styleAppearEffectEnabled: true, __framer__threshold: 0, __perspectiveFX: false, __smartComponentFX: true, __targetOpacity: 1, className: `${cx(scopingClassNames, "framer-vhbf1a", className6, classNames)} framer-1posi7w`, "data-framer-name": "Feature Product", layoutDependency, layoutId: "RecentProductspure__GhaY8zbF3", ref: refBinding, style: { ...style }, ...addPropertyOverrides({ "GhaY8zbF3-hover": { "data-framer-name": void 0 } }, baseVariant, gestureVariant), children: /* @__PURE__ */ _jsxs(motion.div, { className: "framer-16bojn2", "data-framer-name": "Main Container", layoutDependency, layoutId: "RecentProductspure__C0KEAcvGW", style: { borderBottomLeftRadius: 15, borderBottomRightRadius: 15, borderTopLeftRadius: 15, borderTopRightRadius: 15 }, children: [/* @__PURE__ */ _jsx(motion.div, { className: "framer-1o5by8g", "data-framer-name": "Price Pill", layoutDependency, layoutId: "RecentProductspure__pt7eqvtI6", style: { backgroundColor: "var(--token-33520c8a-8f94-4344-be35-2051f71f3c37, rgb(255, 255, 255))", borderBottomLeftRadius: 6, borderBottomRightRadius: 6, borderTopLeftRadius: 6, borderTopRightRadius: 6 }, children: /* @__PURE__ */ _jsx(RichText, { __fromCanvasComponent: true, children: /* @__PURE__ */ _jsx(React.Fragment, { children: /* @__PURE__ */ _jsx(motion.p, { className: "framer-styles-preset-1rbpspy", "data-styles-preset": "PhJ9KHT11", dir: "auto", children: "Skin Care" }) }), className: "framer-1q304mt", fonts: ["Inter"], layoutDependency, layoutId: "RecentProductspure__xZ_dz0Npk", style: { "--framer-link-text-color": "rgb(0, 153, 255)", "--framer-link-text-decoration": "underline" }, text: kxhLibWoG, verticalAlignment: "top", withExternalLayout: true }) }), /* @__PURE__ */ _jsxs(motion.div, { className: "framer-65auzs", "data-framer-name": "Text Wrapper", layoutDependency, layoutId: "RecentProductspure__ZrrUuWXOj", children: [/* @__PURE__ */ _jsx(RichText, { __fromCanvasComponent: true, children: /* @__PURE__ */ _jsx(React.Fragment, { children: /* @__PURE__ */ _jsx(motion.p, { className: "framer-styles-preset-8po0z1", "data-styles-preset": "oqWrvQVZS", dir: "auto", style: { "--framer-text-alignment": "left", "--framer-text-color": "var(--extracted-r6o4lv, var(--token-33520c8a-8f94-4344-be35-2051f71f3c37, rgb(255, 255, 255)))" }, children: "Radiance Renewal Serum" }) }), className: "framer-13fsl3l", "data-framer-name": "Product Name", fonts: ["Inter"], layoutDependency, layoutId: "RecentProductspure__ACxgULcPn", style: { "--extracted-r6o4lv": "var(--token-33520c8a-8f94-4344-be35-2051f71f3c37, rgb(255, 255, 255))" }, text: D7QswzQ4Y, verticalAlignment: "top", withExternalLayout: true }), /* @__PURE__ */ _jsxs(motion.div, { className: "framer-1hde091", "data-framer-name": "Price Wrapper", layoutDependency, layoutId: "RecentProductspure__oKdBQOIvu", children: [/* @__PURE__ */ _jsx(RichText, { __fromCanvasComponent: true, children: /* @__PURE__ */ _jsx(React.Fragment, { children: /* @__PURE__ */ _jsx(motion.p, { className: "framer-styles-preset-os5gy0", "data-styles-preset": "oHcapGxU6", dir: "auto", style: { "--framer-text-color": "var(--extracted-r6o4lv, var(--token-33520c8a-8f94-4344-be35-2051f71f3c37, rgb(255, 255, 255)))" }, children: "$" }) }), className: "framer-51vqyj", "data-framer-name": "$", fonts: ["Inter"], layoutDependency, layoutId: "RecentProductspure__oenSZMUJ4", style: { "--extracted-r6o4lv": "var(--token-33520c8a-8f94-4344-be35-2051f71f3c37, rgb(255, 255, 255))" }, verticalAlignment: "top", withExternalLayout: true }), /* @__PURE__ */ _jsx(RichText, { __fromCanvasComponent: true, children: /* @__PURE__ */ _jsx(React.Fragment, { children: /* @__PURE__ */ _jsx(motion.p, { className: "framer-styles-preset-os5gy0", "data-styles-preset": "oHcapGxU6", dir: "auto", style: { "--framer-text-color": "var(--extracted-r6o4lv, var(--token-33520c8a-8f94-4344-be35-2051f71f3c37, rgb(255, 255, 255)))" }, children: "50" }) }), className: "framer-f0uil9", "data-framer-name": "50", fonts: ["Inter"], layoutDependency, layoutId: "RecentProductspure__qqbqEtXXP", style: { "--extracted-r6o4lv": "var(--token-33520c8a-8f94-4344-be35-2051f71f3c37, rgb(255, 255, 255))" }, text: SGX9_X7gz, verticalAlignment: "top", withExternalLayout: true })] })] }), /* @__PURE__ */ _jsxs(motion.div, { className: "framer-6mkfra", "data-framer-name": "Product Image", layoutDependency, layoutId: "RecentProductspure__L7OL_kMVy", style: { borderBottomLeftRadius: 15, borderBottomRightRadius: 15, borderTopLeftRadius: 15, borderTopRightRadius: 15 }, children: [/* @__PURE__ */ _jsx(Image1, { background: { alt: "", fit: "fill", loading: getLoadingLazyAtYPosition((componentViewport?.y || 0) + 0 + 0 + 0 + 0), sizes: `calc((${componentViewport?.width || "100vw"} - 24px) * 0.9958)`, ...toResponsiveImage(Xa5zBu2XR) }, className: "framer-111bdon", "data-framer-name": "Product Image", layoutDependency, layoutId: "RecentProductspure__IelKVJwPf", style: { scale: 1 }, variants: { "GhaY8zbF3-hover": { scale: 1.1 } } }), /* @__PURE__ */ _jsx(motion.div, { className: "framer-7xoq39", "data-framer-name": "BG Blur", layoutDependency, layoutId: "RecentProductspure__VD5hMm0Go", style: { backdropFilter: "blur(30px)", backgroundColor: "rgba(0, 0, 0, 0.25)", mask: "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 66.21621621621621%) add", WebkitBackdropFilter: "blur(30px)", WebkitMask: "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 66.21621621621621%) add" } })] })] }) }) }) }) }) });
});
var css4 = ["@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }", ".framer-x3ReJ.framer-1posi7w, .framer-x3ReJ .framer-1posi7w { display: block; }", ".framer-x3ReJ.framer-vhbf1a { align-content: center; align-items: center; cursor: pointer; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 6px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; text-decoration: none; width: 239px; }", ".framer-x3ReJ .framer-16bojn2 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; height: 350px; justify-content: space-between; overflow: var(--overflow-clip-fallback, clip); padding: 12px; position: relative; width: 100%; will-change: var(--framer-will-change-override, transform); }", ".framer-x3ReJ .framer-1o5by8g { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: 24px; justify-content: center; overflow: visible; padding: 0px 6px 0px 6px; position: relative; width: min-content; z-index: 1; }", ".framer-x3ReJ .framer-1q304mt, .framer-x3ReJ .framer-51vqyj, .framer-x3ReJ .framer-f0uil9 { flex: none; height: auto; position: relative; white-space: pre; width: auto; }", ".framer-x3ReJ .framer-65auzs { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 2px; height: min-content; justify-content: center; overflow: visible; padding: 10px; position: relative; width: 100%; z-index: 1; }", ".framer-x3ReJ .framer-13fsl3l { flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }", ".framer-x3ReJ .framer-1hde091 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 4px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 100%; }", ".framer-x3ReJ .framer-6mkfra { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: 100%; justify-content: center; left: 0px; overflow: visible; padding: 0px; position: absolute; top: calc(50.00000000000002% - 100% / 2); width: 100%; }", ".framer-x3ReJ .framer-111bdon { flex: none; height: 100%; position: relative; width: 100%; z-index: 0; }", ".framer-x3ReJ .framer-7xoq39 { bottom: 0px; flex: none; gap: 10px; height: 162px; left: 0px; overflow: var(--overflow-clip-fallback, clip); position: absolute; right: 0px; z-index: 0; }", ...css3, ...css2, ...css];
var FramerFHLEkVodg = withCSS(Component, css4, "framer-x3ReJ");
var FHLEkVodg_default = FramerFHLEkVodg;
FramerFHLEkVodg.displayName = "Featured Product Card";
FramerFHLEkVodg.defaultProps = { height: 350, width: 239 };
addPropertyControls(FramerFHLEkVodg, { Xa5zBu2XR: { title: "Image", type: ControlType.ResponsiveImage }, D7QswzQ4Y: { defaultValue: "Radiance Renewal Serum", title: "Product Name", type: ControlType.String }, onD7QswzQ4YChange: { changes: "D7QswzQ4Y", type: ControlType.ChangeHandler }, SGX9_X7gz: { defaultValue: "50", title: "Price", type: ControlType.String }, onSGX9_X7gzChange: { changes: "SGX9_X7gz", type: ControlType.ChangeHandler }, LO4JeS8Ie: { title: "Link", type: ControlType.Link }, kxhLibWoG: { defaultValue: "Skin Care", displayTextArea: false, title: "Type", type: ControlType.String }, onkxhLibWoGChange: { changes: "kxhLibWoG", type: ControlType.ChangeHandler } });
addFonts(FramerFHLEkVodg, [{ explicitInter: true, fonts: [{ cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/EOr0mi4hNtlgWNn9if640EZzXCo.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/b6Y37FthZeALduNqHicBT6FutY.woff2", weight: "400" }] }, ...getFontsFromSharedStyle(fonts3), ...getFontsFromSharedStyle(fonts2), ...getFontsFromSharedStyle(fonts)], { supportsExplicitInterCodegen: true });

// http-url:https://framerusercontent.com/modules/6uYXNxIjU6a2r2H60T1o/Ib2ITGBSXgxzVvu2JfXG/UtfoMhaNM.js
import { jsx as _jsx2, jsxs as _jsxs2 } from "react/jsx-runtime";
import { addFonts as addFonts2, addPropertyControls as addPropertyControls2, ControlType as ControlType2, cx as cx2, getFontsFromSharedStyle as getFontsFromSharedStyle2, RichText as RichText2, useComponentViewport as useComponentViewport2, useLocaleInfo as useLocaleInfo2, useVariantState as useVariantState2, withCSS as withCSS2, withFX as withFX2 } from "./_framer-runtime.js";
import { LayoutGroup as LayoutGroup2, motion as motion2, MotionConfigContext as MotionConfigContext2 } from "framer-motion";
import * as React2 from "react";
import { useRef as useRef2 } from "react";

// http-url:https://framerusercontent.com/modules/Rsiqd09xIuUMVCEJqrzP/zy2QEXuHPwGdMubcAJZe/a45QyXXVv.js
import { fontStore as fontStore4 } from "./_framer-runtime.js";
fontStore4.loadFonts(["FS;Poppins-regular", "FS;Poppins-bold", "FS;Poppins-bold italic", "FS;Poppins-italic"]);
var fonts4 = [{ explicitInter: true, fonts: [{ cssFamilyName: "Poppins", source: "fontshare", style: "normal", uiFamilyName: "Poppins", url: "https://framerusercontent.com/third-party-assets/fontshare/wf/NC2MP33RO4WQTSTEEAWBJLAEXNCNEQVF/7F4U3COKLHQH4WUH3AXPC7N4UELEWJQN/JMWNCAGBH3TLANIVQPVABVAVNV5QERTH.woff2", weight: "400" }, { cssFamilyName: "Poppins", source: "fontshare", style: "normal", uiFamilyName: "Poppins", url: "https://framerusercontent.com/third-party-assets/fontshare/wf/EOHGWBZYYKO6R4PWP4S2B3FFWHHBEZN6/UWQLMF4AFWLXCJQCFV3WRVYC77KZXPRB/FYG6OCH7XOLUUSZTIZE65ATBZWF623O4.woff2", weight: "700" }, { cssFamilyName: "Poppins", source: "fontshare", style: "italic", uiFamilyName: "Poppins", url: "https://framerusercontent.com/third-party-assets/fontshare/wf/JQL34MORONR7D7BXOVTX3KBGJGEJQ5BJ/CKUZVY5SFANCFAT7FS3MP6ZL4BMEWCJE/NOLRWF3JBJ434MILPG5RB6R2B4HGRSZB.woff2", weight: "700" }, { cssFamilyName: "Poppins", source: "fontshare", style: "italic", uiFamilyName: "Poppins", url: "https://framerusercontent.com/third-party-assets/fontshare/wf/7LLTLAW3NRWOADG4II2JGKZC6OSEMBQC/EYFXWX77PEMPU645EAWOTG22E375GULW/SSNNTU67MMJH4CSWT443B4KJ7OB4WFHF.woff2", weight: "400" }] }];
var css5 = [`.framer-o0eW0 .framer-styles-preset-1jaskim:not(.rich-text-wrapper), .framer-o0eW0 .framer-styles-preset-1jaskim.rich-text-wrapper p { --framer-font-family: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-family-bold: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-family-bold-italic: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-family-italic: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 16px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 400; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 400; --framer-letter-spacing: -0.02em; --framer-line-height: 1.6em; --framer-paragraph-spacing: 16px; --framer-text-alignment: left; --framer-text-color: #666666; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; }`, `@media (max-width: 1199px) and (min-width: 768px) { .framer-o0eW0 .framer-styles-preset-1jaskim:not(.rich-text-wrapper), .framer-o0eW0 .framer-styles-preset-1jaskim.rich-text-wrapper p { --framer-font-family: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-family-bold: "Geist", "Geist Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 16px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-variation-axes: normal; --framer-font-weight: 400; --framer-font-weight-bold: 700; --framer-letter-spacing: -0.02em; --framer-line-height: 1.3em; --framer-paragraph-spacing: 16px; --framer-text-alignment: left; --framer-text-color: #666666; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`, `@media (max-width: 767px) and (min-width: 0px) { .framer-o0eW0 .framer-styles-preset-1jaskim:not(.rich-text-wrapper), .framer-o0eW0 .framer-styles-preset-1jaskim.rich-text-wrapper p { --framer-font-family: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-family-bold: "Geist", "Geist Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 16px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-variation-axes: normal; --framer-font-weight: 400; --framer-font-weight-bold: 700; --framer-letter-spacing: -0.02em; --framer-line-height: 1.3em; --framer-paragraph-spacing: 16px; --framer-text-alignment: left; --framer-text-color: #666666; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`, `@media (max-width: -1px) and (min-width: 0px) { .framer-o0eW0 .framer-styles-preset-1jaskim:not(.rich-text-wrapper), .framer-o0eW0 .framer-styles-preset-1jaskim.rich-text-wrapper p { --framer-font-family: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-family-bold: "Geist", "Geist Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 14px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-variation-axes: normal; --framer-font-weight: 400; --framer-font-weight-bold: 700; --framer-letter-spacing: -0.02em; --framer-line-height: 1.3em; --framer-paragraph-spacing: 16px; --framer-text-alignment: left; --framer-text-color: #666666; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`];
var className4 = "framer-o0eW0";

// http-url:https://framerusercontent.com/modules/8HtBrwjLQBCEYittIekc/kFfzuBpJxVlr58H7Usg0/wUXi25Fn7.js
import { fontStore as fontStore5 } from "./_framer-runtime.js";
fontStore5.loadFonts(["FS;Poppins-semibold", "FS;Poppins-black", "FS;Poppins-black italic", "FS;Poppins-semibold italic"]);
var fonts5 = [{ explicitInter: true, fonts: [{ cssFamilyName: "Poppins", source: "fontshare", style: "normal", uiFamilyName: "Poppins", url: "https://framerusercontent.com/third-party-assets/fontshare/wf/E6J4GS76KHNRRUWODFCFOX2JRKNRSFVY/3GYVT5S4AH7VMPASDDKOTIPV6P3WJXGI/24R4YOH3G2SFDSTCNHOVGYEX3DMRC3CE.woff2", weight: "600" }, { cssFamilyName: "Poppins", source: "fontshare", style: "normal", uiFamilyName: "Poppins", url: "https://framerusercontent.com/third-party-assets/fontshare/wf/22GWRXQXMICIWABQXFWKIWZIILKO5JDJ/2BBKMSVLV5CSDOZ7HEEECOTKPOVVJOC3/RNFY4UJD36462ZMGEIC5I7KNE73BPOAU.woff2", weight: "900" }, { cssFamilyName: "Poppins", source: "fontshare", style: "italic", uiFamilyName: "Poppins", url: "https://framerusercontent.com/third-party-assets/fontshare/wf/2PWH5ACYHQEXIHGDLY5OWYMAC3F65AK5/OD6JOLYDRZZOKZGAPOMF7QEWPC5DTZS6/F5IVXJVPQ2DIFNG5HQZ7NI5VG7P7VDLV.woff2", weight: "900" }, { cssFamilyName: "Poppins", source: "fontshare", style: "italic", uiFamilyName: "Poppins", url: "https://framerusercontent.com/third-party-assets/fontshare/wf/UIZNW6TUIPHAJY7PGO5Z3D35Q2C3IESY/VMTPLIFREYY73Z7SYHLS2AWXATFX2ZHJ/3Y2FFVDRGJIJT6SO3BLMSB5PFJTFIJG2.woff2", weight: "600" }] }];
var css6 = [`.framer-ZoJSm .framer-styles-preset-xebelr:not(.rich-text-wrapper), .framer-ZoJSm .framer-styles-preset-xebelr.rich-text-wrapper h2 { --framer-font-family: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-family-bold: "Poppins", sans-serif; --framer-font-family-bold-italic: "Poppins", sans-serif; --framer-font-family-italic: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 40px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 600; --framer-font-weight-bold: 900; --framer-font-weight-bold-italic: 900; --framer-font-weight-italic: 600; --framer-letter-spacing: 0px; --framer-line-height: 1.4em; --framer-paragraph-spacing: 40px; --framer-text-alignment: left; --framer-text-color: #000000; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; }`, `@media (max-width: 1199px) and (min-width: 810px) { .framer-ZoJSm .framer-styles-preset-xebelr:not(.rich-text-wrapper), .framer-ZoJSm .framer-styles-preset-xebelr.rich-text-wrapper h2 { --framer-font-family: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-family-bold: "Geist", "Geist Placeholder", sans-serif; --framer-font-family-bold-italic: "Poppins", sans-serif; --framer-font-family-italic: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 36px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 600; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 900; --framer-font-weight-italic: 600; --framer-letter-spacing: 0px; --framer-line-height: 1.2em; --framer-paragraph-spacing: 40px; --framer-text-alignment: left; --framer-text-color: #000000; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`, `@media (max-width: 809px) and (min-width: 0px) { .framer-ZoJSm .framer-styles-preset-xebelr:not(.rich-text-wrapper), .framer-ZoJSm .framer-styles-preset-xebelr.rich-text-wrapper h2 { --framer-font-family: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-family-bold: "Geist", "Geist Placeholder", sans-serif; --framer-font-family-bold-italic: "Poppins", sans-serif; --framer-font-family-italic: "Poppins", "Poppins Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 32px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 600; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 900; --framer-font-weight-italic: 600; --framer-letter-spacing: 0px; --framer-line-height: 1.3em; --framer-paragraph-spacing: 40px; --framer-text-alignment: left; --framer-text-color: #000000; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`];
var className5 = "framer-ZoJSm";

// http-url:https://framerusercontent.com/modules/6uYXNxIjU6a2r2H60T1o/Ib2ITGBSXgxzVvu2JfXG/UtfoMhaNM.js
var MotionDivWithFX = withFX2(motion2.div);
var cycleOrder = ["jKyGvzrVE", "Dy5SRIZr4"];
var serializationHash2 = "framer-LhgcM";
var variantClassNames2 = { Dy5SRIZr4: "framer-v-n0olqc", jKyGvzrVE: "framer-v-ctovk7" };
function addPropertyOverrides2(overrides, ...variants) {
  const nextOverrides = {};
  variants?.forEach((variant) => variant && Object.assign(nextOverrides, overrides[variant]));
  return nextOverrides;
}
var animation2 = { opacity: 0, rotate: 0, rotateX: 0, rotateY: 0, scale: 1, skewX: 0, skewY: 0, x: 0, y: 100 };
var transition12 = { bounce: 0.2, delay: 0, duration: 1.4, type: "spring" };
var transition22 = { bounce: 0.2, delay: 0, duration: 0.4, type: "spring" };
var Transition2 = ({ value, children }) => {
  const config = React2.useContext(MotionConfigContext2);
  const transition = value ?? config.transition;
  const contextValue = React2.useMemo(() => ({ ...config, transition }), [JSON.stringify(transition)]);
  return /* @__PURE__ */ _jsx2(MotionConfigContext2.Provider, { value: contextValue, children });
};
var humanReadableVariantMap = { "Center Content": "Dy5SRIZr4", "Left Content": "jKyGvzrVE" };
var Variants2 = motion2.create(React2.Fragment);
var getProps2 = ({ description, height, id, title, width, ...props }) => {
  return { ...props, B6JmuJVYc: description ?? props.B6JmuJVYc ?? "Carefully curated essentials for every part of your daily routine.", OHYGp3z41: title ?? props.OHYGp3z41 ?? "Product Category", variant: humanReadableVariantMap[props.variant] ?? props.variant ?? "jKyGvzrVE" };
};
var createLayoutDependency2 = (props, variants) => {
  if (props.layoutDependency)
    return variants.join("-") + props.layoutDependency;
  return variants.join("-");
};
var Component2 = /* @__PURE__ */ React2.forwardRef(function(props, ref) {
  const fallbackRef = useRef2(null);
  const refBinding = ref ?? fallbackRef;
  const defaultLayoutId = React2.useId();
  const { activeLocale, setLocale } = useLocaleInfo2();
  const componentViewport = useComponentViewport2();
  const { style, className: className6, layoutId, variant, OHYGp3z41, B6JmuJVYc, ...restProps } = getProps2(props);
  const { baseVariant, classNames, clearLoadingGesture, gestureHandlers, gestureVariant, isLoading, setGestureState, setVariant, variants } = useVariantState2({ cycleOrder, defaultVariant: "jKyGvzrVE", ref: refBinding, variant, variantClassNames: variantClassNames2 });
  const layoutDependency = createLayoutDependency2(props, variants);
  const sharedStyleClassNames = [className5, className4];
  const scopingClassNames = cx2(serializationHash2, ...sharedStyleClassNames);
  return /* @__PURE__ */ _jsx2(LayoutGroup2, { id: layoutId ?? defaultLayoutId, children: /* @__PURE__ */ _jsx2(Variants2, { animate: variants, initial: false, children: /* @__PURE__ */ _jsx2(Transition2, { value: transition22, children: /* @__PURE__ */ _jsxs2(MotionDivWithFX, { ...restProps, ...gestureHandlers, __framer__animate: { transition: transition12 }, __framer__animateOnce: true, __framer__enter: animation2, __framer__styleAppearEffectEnabled: true, __framer__threshold: 0, __perspectiveFX: false, __smartComponentFX: true, __targetOpacity: 1, className: cx2(scopingClassNames, "framer-ctovk7", className6, classNames), "data-framer-name": "Left Content", layoutDependency, layoutId: "RecentProductspure__jKyGvzrVE", ref: refBinding, style: { ...style }, ...addPropertyOverrides2({ Dy5SRIZr4: { "data-framer-name": "Center Content" } }, baseVariant, gestureVariant), children: [/* @__PURE__ */ _jsx2(RichText2, { __fromCanvasComponent: true, children: /* @__PURE__ */ _jsx2(React2.Fragment, { children: /* @__PURE__ */ _jsx2(motion2.h2, { className: "framer-styles-preset-xebelr", "data-styles-preset": "wUXi25Fn7", dir: "auto", style: { "--framer-text-color": "var(--extracted-1of0zx5, var(--token-dc658d7b-72fa-4aad-a27d-bece44c5358e, rgb(0, 0, 0)))" }, children: "Product Category" }) }), className: "framer-wc9f6n", "data-framer-name": "Product Category", fonts: ["Inter"], layoutDependency, layoutId: "RecentProductspure__JmyIyNVyP", style: { "--extracted-1of0zx5": "var(--token-dc658d7b-72fa-4aad-a27d-bece44c5358e, rgb(0, 0, 0))", "--framer-paragraph-spacing": "0px" }, text: OHYGp3z41, verticalAlignment: "top", withExternalLayout: true, ...addPropertyOverrides2({ Dy5SRIZr4: { children: /* @__PURE__ */ _jsx2(React2.Fragment, { children: /* @__PURE__ */ _jsx2(motion2.h2, { className: "framer-styles-preset-xebelr", "data-styles-preset": "wUXi25Fn7", dir: "auto", style: { "--framer-text-alignment": "center", "--framer-text-color": "var(--extracted-1of0zx5, var(--token-dc658d7b-72fa-4aad-a27d-bece44c5358e, rgb(0, 0, 0)))" }, children: "Product Category" }) }) } }, baseVariant, gestureVariant) }), /* @__PURE__ */ _jsx2(RichText2, { __fromCanvasComponent: true, children: /* @__PURE__ */ _jsx2(React2.Fragment, { children: /* @__PURE__ */ _jsx2(motion2.p, { className: "framer-styles-preset-1jaskim", "data-styles-preset": "a45QyXXVv", dir: "auto", style: { "--framer-text-color": "var(--extracted-r6o4lv, var(--token-5875f752-ef62-4fd9-b6b6-15e2178edfb0, rgb(102, 102, 102)))" }, children: "Carefully curated essentials for every part of your daily routine." }) }), className: "framer-1geuz5j", "data-framer-name": "Carefully curated essentials for every part of your daily routine.", fonts: ["Inter"], layoutDependency, layoutId: "RecentProductspure__J2UwUOHFg", style: { "--extracted-r6o4lv": "var(--token-5875f752-ef62-4fd9-b6b6-15e2178edfb0, rgb(102, 102, 102))", "--framer-paragraph-spacing": "0px" }, text: B6JmuJVYc, verticalAlignment: "top", withExternalLayout: true, ...addPropertyOverrides2({ Dy5SRIZr4: { children: /* @__PURE__ */ _jsx2(React2.Fragment, { children: /* @__PURE__ */ _jsx2(motion2.p, { className: "framer-styles-preset-1jaskim", "data-styles-preset": "a45QyXXVv", dir: "auto", style: { "--framer-text-alignment": "center", "--framer-text-color": "var(--extracted-r6o4lv, var(--token-5875f752-ef62-4fd9-b6b6-15e2178edfb0, rgb(102, 102, 102)))" }, children: "Carefully curated essentials for every part of your daily routine." }) }) } }, baseVariant, gestureVariant) })] }) }) }) });
});
var css7 = ["@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }", ".framer-LhgcM.framer-1rvjw4z, .framer-LhgcM .framer-1rvjw4z { display: block; }", ".framer-LhgcM.framer-ctovk7 { align-content: flex-start; align-items: flex-start; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: center; max-width: 600px; overflow: visible; padding: 0px; position: relative; width: 100%; }", ".framer-LhgcM .framer-wc9f6n, .framer-LhgcM .framer-1geuz5j { flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }", ".framer-LhgcM.framer-v-n0olqc.framer-ctovk7 { align-content: center; align-items: center; }", ...css6, ...css5];
var FramerUtfoMhaNM = withCSS2(Component2, css7, "framer-LhgcM");
var UtfoMhaNM_default = FramerUtfoMhaNM;
FramerUtfoMhaNM.displayName = "Heading wrapper";
FramerUtfoMhaNM.defaultProps = { height: 94, width: 547 };
addPropertyControls2(FramerUtfoMhaNM, { variant: { options: ["jKyGvzrVE", "Dy5SRIZr4"], optionTitles: ["Left Content", "Center Content"], title: "Variant", type: ControlType2.Enum }, OHYGp3z41: { defaultValue: "Product Category", displayTextArea: false, title: "Title", type: ControlType2.String }, onOHYGp3z41Change: { changes: "OHYGp3z41", type: ControlType2.ChangeHandler }, B6JmuJVYc: { defaultValue: "Carefully curated essentials for every part of your daily routine.", displayTextArea: false, title: "Description", type: ControlType2.String }, onB6JmuJVYcChange: { changes: "B6JmuJVYc", type: ControlType2.ChangeHandler } });
addFonts2(FramerUtfoMhaNM, [{ explicitInter: true, fonts: [{ cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/EOr0mi4hNtlgWNn9if640EZzXCo.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/b6Y37FthZeALduNqHicBT6FutY.woff2", weight: "400" }] }, ...getFontsFromSharedStyle2(fonts5), ...getFontsFromSharedStyle2(fonts4)], { supportsExplicitInterCodegen: true });

// http-url:https://framerusercontent.com/modules/lTopQIgNXJBsCStN1Zxx/BW6BqfmZoylHaKcwa6Pd/vuCaSDxK2.js
import { jsx as _jsx3, jsxs as _jsxs3 } from "react/jsx-runtime";
import { addFonts as addFonts3, addPropertyControls as addPropertyControls3, ControlType as ControlType3, cx as cx3, getFontsFromSharedStyle as getFontsFromSharedStyle3, Link as Link2, RichText as RichText3, SVG, useComponentViewport as useComponentViewport3, useLocaleInfo as useLocaleInfo3, useVariantState as useVariantState3, withCSS as withCSS3 } from "./_framer-runtime.js";
import { LayoutGroup as LayoutGroup3, motion as motion3, MotionConfigContext as MotionConfigContext3 } from "framer-motion";
import * as React3 from "react";
import { useRef as useRef3 } from "react";
var enabledGestures2 = { GMyuQymDw: { hover: true }, tJN739IqD: { hover: true }, ucyAG8yy_: { hover: true } };
var cycleOrder2 = ["GMyuQymDw", "ucyAG8yy_", "tJN739IqD"];
var serializationHash3 = "framer-tBH0F";
var variantClassNames3 = { GMyuQymDw: "framer-v-1d79tfu", tJN739IqD: "framer-v-mbyysn", ucyAG8yy_: "framer-v-wlea2z" };
function addPropertyOverrides3(overrides, ...variants) {
  const nextOverrides = {};
  variants?.forEach((variant) => variant && Object.assign(nextOverrides, overrides[variant]));
  return nextOverrides;
}
var transition13 = { bounce: 0.2, delay: 0, duration: 0.4, type: "spring" };
var Transition3 = ({ value, children }) => {
  const config = React3.useContext(MotionConfigContext3);
  const transition = value ?? config.transition;
  const contextValue = React3.useMemo(() => ({ ...config, transition }), [JSON.stringify(transition)]);
  return /* @__PURE__ */ _jsx3(MotionConfigContext3.Provider, { value: contextValue, children });
};
var humanReadableVariantMap2 = { "Dark Button": "ucyAG8yy_", Primary: "GMyuQymDw", Secondary: "tJN739IqD" };
var Variants3 = motion3.create(React3.Fragment);
var getProps3 = ({ height, id, label, link, width, ...props }) => {
  return { ...props, iUt7ux3b4: link ?? props.iUt7ux3b4, S7vw_NqjJ: label ?? props.S7vw_NqjJ ?? "Explore Products ", variant: humanReadableVariantMap2[props.variant] ?? props.variant ?? "GMyuQymDw" };
};
var createLayoutDependency3 = (props, variants) => {
  if (props.layoutDependency)
    return variants.join("-") + props.layoutDependency;
  return variants.join("-");
};
var Component3 = /* @__PURE__ */ React3.forwardRef(function(props, ref) {
  const fallbackRef = useRef3(null);
  const refBinding = ref ?? fallbackRef;
  const defaultLayoutId = React3.useId();
  const { activeLocale, setLocale } = useLocaleInfo3();
  const componentViewport = useComponentViewport3();
  const { style, className: className6, layoutId, variant, S7vw_NqjJ, iUt7ux3b4, ...restProps } = getProps3(props);
  const { baseVariant, classNames, clearLoadingGesture, gestureHandlers, gestureVariant, isLoading, setGestureState, setVariant, variants } = useVariantState3({ cycleOrder: cycleOrder2, defaultVariant: "GMyuQymDw", enabledGestures: enabledGestures2, ref: refBinding, variant, variantClassNames: variantClassNames3 });
  const layoutDependency = createLayoutDependency3(props, variants);
  const sharedStyleClassNames = [className];
  const scopingClassNames = cx3(serializationHash3, ...sharedStyleClassNames);
  return /* @__PURE__ */ _jsx3(LayoutGroup3, { id: layoutId ?? defaultLayoutId, children: /* @__PURE__ */ _jsx3(Variants3, { animate: variants, initial: false, children: /* @__PURE__ */ _jsx3(Transition3, { value: transition13, children: /* @__PURE__ */ _jsx3(Link2, { href: iUt7ux3b4, motionChild: true, nodeId: "GMyuQymDw", openInNewTab: false, scopeId: "vuCaSDxK2", smoothScroll: true, children: /* @__PURE__ */ _jsx3(motion3.a, { ...restProps, ...gestureHandlers, className: `${cx3(scopingClassNames, "framer-1d79tfu", className6, classNames)} framer-13x4ch8`, "data-framer-name": "Primary", "data-reset": "button", layoutDependency, layoutId: "RecentProductspure__GMyuQymDw", ref: refBinding, style: { "--border-bottom-width": "0px", "--border-color": "rgba(0, 0, 0, 0)", "--border-left-width": "0px", "--border-right-width": "0px", "--border-style": "solid", "--border-top-width": "0px", backgroundColor: "var(--token-33520c8a-8f94-4344-be35-2051f71f3c37, rgb(255, 255, 255))", borderBottomLeftRadius: 10, borderBottomRightRadius: 10, borderTopLeftRadius: 10, borderTopRightRadius: 10, ...style }, variants: { "GMyuQymDw-hover": { "--border-bottom-width": "0px", "--border-left-width": "0px", "--border-right-width": "0px", "--border-top-width": "0px", backgroundColor: "var(--token-b6ccc3d7-892e-4e57-a91b-5a2a8f68eb79, rgb(250, 244, 237))" }, "ucyAG8yy_-hover": { "--border-bottom-width": "0px", "--border-left-width": "0px", "--border-right-width": "0px", "--border-top-width": "0px", backgroundColor: "var(--token-b6ccc3d7-892e-4e57-a91b-5a2a8f68eb79, rgb(250, 244, 237))" }, tJN739IqD: { "--border-bottom-width": "1px", "--border-color": "var(--token-5875f752-ef62-4fd9-b6b6-15e2178edfb0, rgb(102, 102, 102))", "--border-left-width": "1px", "--border-right-width": "1px", "--border-style": "solid", "--border-top-width": "1px", backgroundColor: "var(--token-470c3898-1aa0-48b7-b2bb-95138f428efa, rgba(255, 255, 255, 0.15))" }, ucyAG8yy_: { backgroundColor: "var(--token-9edc5328-3990-4fd5-83dc-e38a4e5e1c7a, rgb(51, 51, 51))" } }, ...addPropertyOverrides3({ "GMyuQymDw-hover": { "data-framer-name": void 0 }, "tJN739IqD-hover": { "data-framer-name": void 0 }, "ucyAG8yy_-hover": { "data-framer-name": void 0 }, tJN739IqD: { "data-border": true, "data-framer-name": "Secondary" }, ucyAG8yy_: { "data-framer-name": "Dark Button" } }, baseVariant, gestureVariant), children: /* @__PURE__ */ _jsxs3(motion3.div, { className: "framer-teih68", "data-framer-name": "Button Container", layoutDependency, layoutId: "RecentProductspure__sodDB0awl", children: [/* @__PURE__ */ _jsx3(RichText3, { __fromCanvasComponent: true, children: /* @__PURE__ */ _jsx3(React3.Fragment, { children: /* @__PURE__ */ _jsx3(motion3.p, { className: "framer-styles-preset-os5gy0", "data-styles-preset": "oHcapGxU6", dir: "auto", style: { "--framer-text-color": "var(--extracted-r6o4lv, var(--token-dc658d7b-72fa-4aad-a27d-bece44c5358e, rgb(0, 0, 0)))" }, children: "Explore Products " }) }), className: "framer-8v7ptx", "data-framer-name": "Join Now Text", fonts: ["Inter"], layoutDependency, layoutId: "RecentProductspure__diEUplk4Y", style: { "--extracted-r6o4lv": "var(--token-dc658d7b-72fa-4aad-a27d-bece44c5358e, rgb(0, 0, 0))", "--framer-paragraph-spacing": "0px" }, text: S7vw_NqjJ, variants: { "tJN739IqD-hover": { "--extracted-r6o4lv": "var(--token-a120254a-6043-4aef-ad08-89c7d795cdba, rgb(255, 210, 167))" }, "ucyAG8yy_-hover": { "--extracted-r6o4lv": "var(--token-dc658d7b-72fa-4aad-a27d-bece44c5358e, rgb(0, 0, 0))" }, tJN739IqD: { "--extracted-r6o4lv": "var(--token-33520c8a-8f94-4344-be35-2051f71f3c37, rgb(255, 255, 255))" }, ucyAG8yy_: { "--extracted-r6o4lv": "var(--token-33520c8a-8f94-4344-be35-2051f71f3c37, rgb(255, 255, 255))" } }, verticalAlignment: "top", withExternalLayout: true, ...addPropertyOverrides3({ "tJN739IqD-hover": { children: /* @__PURE__ */ _jsx3(React3.Fragment, { children: /* @__PURE__ */ _jsx3(motion3.p, { className: "framer-styles-preset-os5gy0", "data-styles-preset": "oHcapGxU6", dir: "auto", style: { "--framer-text-color": "var(--extracted-r6o4lv, var(--token-a120254a-6043-4aef-ad08-89c7d795cdba, rgb(255, 210, 167)))" }, children: "Explore Products " }) }) }, "ucyAG8yy_-hover": { children: /* @__PURE__ */ _jsx3(React3.Fragment, { children: /* @__PURE__ */ _jsx3(motion3.p, { className: "framer-styles-preset-os5gy0", "data-styles-preset": "oHcapGxU6", dir: "auto", style: { "--framer-text-color": "var(--extracted-r6o4lv, var(--token-dc658d7b-72fa-4aad-a27d-bece44c5358e, rgb(0, 0, 0)))" }, children: "Explore Products " }) }) }, tJN739IqD: { children: /* @__PURE__ */ _jsx3(React3.Fragment, { children: /* @__PURE__ */ _jsx3(motion3.p, { className: "framer-styles-preset-os5gy0", "data-styles-preset": "oHcapGxU6", dir: "auto", style: { "--framer-text-color": "var(--extracted-r6o4lv, var(--token-33520c8a-8f94-4344-be35-2051f71f3c37, rgb(255, 255, 255)))" }, children: "Explore Products " }) }) }, ucyAG8yy_: { children: /* @__PURE__ */ _jsx3(React3.Fragment, { children: /* @__PURE__ */ _jsx3(motion3.p, { className: "framer-styles-preset-os5gy0", "data-styles-preset": "oHcapGxU6", dir: "auto", style: { "--framer-text-color": "var(--extracted-r6o4lv, var(--token-33520c8a-8f94-4344-be35-2051f71f3c37, rgb(255, 255, 255)))" }, children: "Explore Products " }) }) } }, baseVariant, gestureVariant) }), /* @__PURE__ */ _jsx3(motion3.div, { className: "framer-1hh44kk", "data-framer-name": "Button Arrow", layoutDependency, layoutId: "RecentProductspure__aieZXzqZ5", style: { backgroundColor: "var(--token-a120254a-6043-4aef-ad08-89c7d795cdba, rgb(255, 210, 167))", borderBottomLeftRadius: 10, borderBottomRightRadius: 10, borderTopLeftRadius: 10, borderTopRightRadius: 10 }, children: /* @__PURE__ */ _jsx3(motion3.div, { className: "framer-1cz7kc9", "data-framer-name": "Arrow", layoutDependency, layoutId: "RecentProductspure__CuFzx3w0g", style: { rotate: 0 }, variants: { "GMyuQymDw-hover": { rotate: 45 }, "tJN739IqD-hover": { rotate: 45 }, "ucyAG8yy_-hover": { rotate: 45 } }, children: /* @__PURE__ */ _jsx3(SVG, { className: "framer-o7zier", "data-framer-name": "Arrow Icon", layout: "position", layoutDependency, layoutId: "RecentProductspure__FQrG993AB", opacity: 1, svg: '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 20 20"><path d="M 6.426 4.99 L 15.01 4.99 L 15.01 13.574" fill="transparent" stroke-width="2" stroke="var(--token-dc658d7b-72fa-4aad-a27d-bece44c5358e, rgb(0, 0, 0))" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray=""></path><path d="M 2.99 17.01 L 14.89 5.11" fill="transparent" stroke-width="2" stroke="var(--token-dc658d7b-72fa-4aad-a27d-bece44c5358e, rgb(0, 0, 0))" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray=""></path></svg>', svgContentId: 11548741186, withExternalLayout: true }) }) })] }) }) }) }) }) });
});
var css8 = ["@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }", ".framer-tBH0F.framer-13x4ch8, .framer-tBH0F .framer-13x4ch8 { display: block; }", ".framer-tBH0F.framer-1d79tfu { align-content: center; align-items: center; cursor: pointer; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: visible; padding: 5px 5px 5px 10px; position: relative; text-decoration: none; width: min-content; }", ".framer-tBH0F .framer-teih68 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: min-content; }", ".framer-tBH0F .framer-8v7ptx { flex: none; height: auto; position: relative; white-space: pre; width: auto; }", ".framer-tBH0F .framer-1hh44kk { align-content: center; align-items: center; aspect-ratio: 1 / 1; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 12px; height: var(--framer-aspect-ratio-supported, 40px); justify-content: center; overflow: visible; padding: 0px 20px 0px 20px; position: relative; width: 39px; }", ".framer-tBH0F .framer-1cz7kc9 { flex: none; height: 20px; overflow: visible; position: relative; width: 20px; }", ".framer-tBH0F .framer-o7zier { flex: none; height: 20px; left: calc(50.00000000000002% - 20px / 2); position: absolute; top: calc(50.00000000000002% - 20px / 2); width: 20px; }", ...css, '.framer-tBH0F[data-border="true"]::after, .framer-tBH0F [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }'];
var FramervuCaSDxK2 = withCSS3(Component3, css8, "framer-tBH0F");
var vuCaSDxK2_default = FramervuCaSDxK2;
FramervuCaSDxK2.displayName = "Primary Button";
FramervuCaSDxK2.defaultProps = { height: 50, width: 197 };
addPropertyControls3(FramervuCaSDxK2, { variant: { options: ["GMyuQymDw", "ucyAG8yy_", "tJN739IqD"], optionTitles: ["Primary", "Dark Button", "Secondary"], title: "Variant", type: ControlType3.Enum }, S7vw_NqjJ: { defaultValue: "Explore Products ", displayTextArea: false, title: "Label", type: ControlType3.String }, onS7vw_NqjJChange: { changes: "S7vw_NqjJ", type: ControlType3.ChangeHandler }, iUt7ux3b4: { title: "Link", type: ControlType3.Link } });
addFonts3(FramervuCaSDxK2, [{ explicitInter: true, fonts: [{ cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/EOr0mi4hNtlgWNn9if640EZzXCo.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/b6Y37FthZeALduNqHicBT6FutY.woff2", weight: "400" }] }, ...getFontsFromSharedStyle3(fonts)], { supportsExplicitInterCodegen: true });

// http-url:https://framerusercontent.com/modules/RvxmJYdmXQtPW4FSvg4l/CKd0zKTRX7E3zcaamtKV/FbYjk512M.js
var HeadingWrapperFonts = getFonts(UtfoMhaNM_default);
var PrimaryButtonFonts = getFonts(vuCaSDxK2_default);
var MotionDivWithFX2 = withFX3(motion4.div);
var FeaturedProductCardFonts = getFonts(FHLEkVodg_default);
var cycleOrder3 = ["CVyuuJGdl", "ia7KrFGpY", "OmtxD8cSL"];
var serializationHash4 = "framer-uxhQ9";
var variantClassNames4 = { CVyuuJGdl: "framer-v-ie9p72", ia7KrFGpY: "framer-v-fd1c7h", OmtxD8cSL: "framer-v-niljyl" };
function addPropertyOverrides4(overrides, ...variants) {
  const nextOverrides = {};
  variants?.forEach((variant) => variant && Object.assign(nextOverrides, overrides[variant]));
  return nextOverrides;
}
var transition14 = { bounce: 0.2, delay: 0, duration: 0.4, type: "spring" };
var animation3 = { opacity: 0, rotate: 0, rotateX: 0, rotateY: 0, scale: 0.9, skewX: 0, skewY: 0, x: 0, y: 80 };
var transition23 = { delay: 0.1, duration: 1.5, ease: [0.16, 1, 0.3, 1], type: "tween" };
var animation12 = { opacity: 0, rotate: 0, rotateX: 0, rotateY: 0, scale: 0.9, skewX: 0, skewY: 0, transition: transition23, x: 0, y: 80 };
var animation22 = { opacity: 0, rotate: 0, rotateX: 0, rotateY: 0, scale: 1, skewX: 0, skewY: 0, x: 0, y: 150 };
var transition3 = { damping: 60, delay: 0, mass: 1, stiffness: 300, type: "spring" };
var animation32 = { opacity: 0, rotate: 0, rotateX: 0, rotateY: 0, scale: 1, skewX: 0, skewY: 0, transition: transition14, x: 0, y: 0 };
var matchVariant = (...args) => {
  for (const arg of args) {
    if (arg && typeof arg === "string")
      return arg;
  }
  return void 0;
};
var toResponsiveImage2 = (value) => {
  if (typeof value === "object" && value !== null && typeof value.src === "string") {
    return value;
  }
  return typeof value === "string" ? { src: value } : void 0;
};
var toString = (value) => {
  return typeof value === "string" ? value : String(value);
};
var query1 = () => ({ from: { alias: "n1D6Vmdgx", data: zQIiFaqOn_default, type: "Collection" }, limit: { type: "LiteralValue", value: 6 }, orderBy: [{ collection: "n1D6Vmdgx", name: "pOhBDRw3E", type: "Identifier" }], select: [{ collection: "n1D6Vmdgx", name: "sO3hLea7B", type: "Identifier" }, { collection: "n1D6Vmdgx", name: "lCTN4kC09", type: "Identifier" }, { collection: "n1D6Vmdgx", name: "SF8boBwuP", type: "Identifier" }, { collection: "n1D6Vmdgx", name: "eqtZUPY6h", type: "Identifier" }, { collection: "n1D6Vmdgx", name: "rJMtpEeOI", type: "Identifier" }, { collection: "n1D6Vmdgx", name: "id", type: "Identifier" }] });
var QueryData = ({ query, pageSize, children }) => {
  const data = __framer_useQueryData(query);
  return children(data);
};
var Transition4 = ({ value, children }) => {
  const config = React4.useContext(MotionConfigContext4);
  const transition = value ?? config.transition;
  const contextValue = React4.useMemo(() => ({ ...config, transition }), [JSON.stringify(transition)]);
  return /* @__PURE__ */ _jsx4(MotionConfigContext4.Provider, { value: contextValue, children });
};
var humanReadableVariantMap3 = { Desktop: "CVyuuJGdl", Phone: "OmtxD8cSL", Tablet: "ia7KrFGpY" };
var Variants4 = motion4.create(React4.Fragment);
var getProps4 = ({ height, id, width, ...props }) => {
  return { ...props, variant: humanReadableVariantMap3[props.variant] ?? props.variant ?? "CVyuuJGdl" };
};
var createLayoutDependency4 = (props, variants) => {
  if (props.layoutDependency)
    return variants.join("-") + props.layoutDependency;
  return variants.join("-");
};
var Component4 = /* @__PURE__ */ React4.forwardRef(function(props, ref) {
  const fallbackRef = useRef4(null);
  const refBinding = ref ?? fallbackRef;
  const defaultLayoutId = React4.useId();
  const { activeLocale, setLocale } = useLocaleInfo4();
  const componentViewport = useComponentViewport4();
  const { style, className: className6, layoutId, variant, ...restProps } = getProps4(props);
  const { baseVariant, classNames, clearLoadingGesture, gestureHandlers, gestureVariant, isLoading, setGestureState, setVariant, variants } = useVariantState4({ cycleOrder: cycleOrder3, defaultVariant: "CVyuuJGdl", ref: refBinding, variant, variantClassNames: variantClassNames4 });
  const layoutDependency = createLayoutDependency4(props, variants);
  const sharedStyleClassNames = [];
  const scopingClassNames = cx4(serializationHash4, ...sharedStyleClassNames);
  const router = useRouter();
  return /* @__PURE__ */ _jsx4(LayoutGroup4, { id: layoutId ?? defaultLayoutId, children: /* @__PURE__ */ _jsx4(Variants4, { animate: variants, initial: false, children: /* @__PURE__ */ _jsx4(Transition4, { value: transition14, children: /* @__PURE__ */ _jsx4(motion4.div, { ...restProps, ...gestureHandlers, className: cx4(scopingClassNames, "framer-ie9p72", className6, classNames), "data-framer-name": "Desktop", layoutDependency, layoutId: "RecentProductspure__CVyuuJGdl", ref: refBinding, style: { backgroundColor: "var(--token-33520c8a-8f94-4344-be35-2051f71f3c37, rgb(255, 255, 255))", ...style }, ...addPropertyOverrides4({ ia7KrFGpY: { "data-framer-name": "Tablet" }, OmtxD8cSL: { "data-framer-name": "Phone" } }, baseVariant, gestureVariant), children: /* @__PURE__ */ _jsxs4(motion4.div, { className: "framer-9ykrpx", "data-framer-name": "Container", layoutDependency, layoutId: "RecentProductspure__yjvY2KoOQ", children: [/* @__PURE__ */ _jsxs4(MotionDivWithFX2, { __framer__animate: { transition: transition23 }, __framer__animateOnce: true, __framer__enter: animation3, __framer__exit: animation12, __framer__styleAppearEffectEnabled: true, __framer__threshold: 0.5, __perspectiveFX: false, __smartComponentFX: true, __targetOpacity: 1, className: "framer-hiya6m", "data-framer-name": "Heading Content Wrapper", layoutDependency, layoutId: "RecentProductspure__rDn1y9UEJ", ...addPropertyOverrides4({ OmtxD8cSL: { __framer__animate: { transition: transition3 }, __framer__enter: animation22, __framer__exit: animation32, __framer__threshold: 0 } }, baseVariant, gestureVariant), children: [/* @__PURE__ */ _jsx4(ComponentViewportProvider, { height: 94, y: (componentViewport?.y || 0) + 80 + (((componentViewport?.height || 1062) - 160 - 878) / 2 + 0 + 0) + 0 + 0 + 0, ...addPropertyOverrides4({ ia7KrFGpY: { y: (componentViewport?.y || 0) + 60 + (((componentViewport?.height || 1392) - 120 - 1248) / 2 + 0 + 0) + 0 + 0 + 0 }, OmtxD8cSL: { width: `min(min(${componentViewport?.width || "100vw"}, 1240px) - 40px, 600px)`, y: (componentViewport?.y || 0) + 40 + (((componentViewport?.height || 2673) - 80 - 2432) / 2 + 0 + 0) + 0 + 0 + 0 + 0 } }, baseVariant, gestureVariant), children: /* @__PURE__ */ _jsx4(SmartComponentScopedContainer, { className: "framer-1kjkfhe-container", layoutDependency, layoutId: "RecentProductspure__xbxaCORgP-container", nodeId: "xbxaCORgP", rendersWithMotion: true, scopeId: "FbYjk512M", children: /* @__PURE__ */ _jsx4(UtfoMhaNM_default, { B6JmuJVYc: "Explore our premium skincare collection designed to nourish, protect, and enhance your natural glow.", height: "100%", id: "xbxaCORgP", layoutId: "RecentProductspure__xbxaCORgP", OHYGp3z41: "Skincare Products You\u2019ll Love", style: { maxWidth: "100%", width: "100%" }, variant: matchVariant("jKyGvzrVE"), width: "100%" }) }) }), /* @__PURE__ */ _jsx4(ResolveLinks, { links: [{ href: { webPageId: "hTMJ7lysq" }, implicitPathVariables: void 0 }, { href: { webPageId: "hTMJ7lysq" }, implicitPathVariables: void 0 }, { href: { webPageId: "hTMJ7lysq" }, implicitPathVariables: void 0 }], children: (resolvedLinks) => /* @__PURE__ */ _jsx4(ComponentViewportProvider, { height: 50, y: (componentViewport?.y || 0) + 80 + (((componentViewport?.height || 1062) - 160 - 878) / 2 + 0 + 0) + 0 + 0 + 22, ...addPropertyOverrides4({ ia7KrFGpY: { y: (componentViewport?.y || 0) + 60 + (((componentViewport?.height || 1392) - 120 - 1248) / 2 + 0 + 0) + 0 + 0 + 22 }, OmtxD8cSL: { y: (componentViewport?.y || 0) + 40 + (((componentViewport?.height || 2673) - 80 - 2432) / 2 + 0 + 0) + 0 + 0 + 0 + 118 } }, baseVariant, gestureVariant), children: /* @__PURE__ */ _jsx4(SmartComponentScopedContainer, { className: "framer-g4o55f-container", layoutDependency, layoutId: "RecentProductspure__uUanJ2AY5-container", nodeId: "uUanJ2AY5", rendersWithMotion: true, scopeId: "FbYjk512M", children: /* @__PURE__ */ _jsx4(vuCaSDxK2_default, { height: "100%", id: "uUanJ2AY5", iUt7ux3b4: resolvedLinks[0], layoutId: "RecentProductspure__uUanJ2AY5", S7vw_NqjJ: "View More", variant: matchVariant("ucyAG8yy_"), width: "100%", ...addPropertyOverrides4({ ia7KrFGpY: { iUt7ux3b4: resolvedLinks[1] }, OmtxD8cSL: { iUt7ux3b4: resolvedLinks[2] } }, baseVariant, gestureVariant) }) }) }) })] }), /* @__PURE__ */ _jsx4(motion4.div, { className: "framer-1n75p48", layoutDependency, layoutId: "RecentProductspure__n1D6Vmdgx", children: /* @__PURE__ */ _jsx4(ChildrenCanSuspend, { children: /* @__PURE__ */ _jsx4(QueryData, { query: query1(), children: (collection, paginationInfo, loadMore) => {
    return /* @__PURE__ */ _jsx4(_Fragment, { children: collection?.map(({ eqtZUPY6h: eqtZUPY6hn1D6Vmdgx, id: idn1D6Vmdgx, lCTN4kC09: lCTN4kC09n1D6Vmdgx, rJMtpEeOI: rJMtpEeOIn1D6Vmdgx, SF8boBwuP: SF8boBwuPn1D6Vmdgx, sO3hLea7B: sO3hLea7Bn1D6Vmdgx }, index) => {
      lCTN4kC09n1D6Vmdgx ?? (lCTN4kC09n1D6Vmdgx = "");
      SF8boBwuPn1D6Vmdgx ?? (SF8boBwuPn1D6Vmdgx = 0);
      eqtZUPY6hn1D6Vmdgx ?? (eqtZUPY6hn1D6Vmdgx = "");
      rJMtpEeOIn1D6Vmdgx ?? (rJMtpEeOIn1D6Vmdgx = "");
      return /* @__PURE__ */ _jsx4(LayoutGroup4, { id: `n1D6Vmdgx-${idn1D6Vmdgx}`, children: /* @__PURE__ */ _jsx4(PathVariablesContext.Provider, { value: { eqtZUPY6h: eqtZUPY6hn1D6Vmdgx }, children: /* @__PURE__ */ _jsx4(ResolveLinks, { links: [{ href: { pathVariables: { eqtZUPY6h: eqtZUPY6hn1D6Vmdgx }, webPageId: "Djebd6wD8" }, implicitPathVariables: void 0 }, { href: { pathVariables: { eqtZUPY6h: eqtZUPY6hn1D6Vmdgx }, webPageId: "Djebd6wD8" }, implicitPathVariables: void 0 }, { href: { pathVariables: { eqtZUPY6h: eqtZUPY6hn1D6Vmdgx }, webPageId: "Djebd6wD8" }, implicitPathVariables: void 0 }], children: (resolvedLinks1) => /* @__PURE__ */ _jsx4(ComponentViewportProvider, { height: 350, width: `max((min(${componentViewport?.width || "100vw"}, 1240px) - 104px) / 3, 50px)`, y: (componentViewport?.y || 0) + 80 + (((componentViewport?.height || 1062) - 160 - 878) / 2 + 0 + 0) + 0 + 158 + 0 + 0, ...addPropertyOverrides4({ ia7KrFGpY: { width: `max((min(${componentViewport?.width || "100vw"}, 1240px) - 68px) / 2, 50px)`, y: (componentViewport?.y || 0) + 60 + (((componentViewport?.height || 1392) - 120 - 1248) / 2 + 0 + 0) + 0 + 158 + 0 + 0 }, OmtxD8cSL: { width: `max(min(${componentViewport?.width || "100vw"}, 1240px) - 40px, 50px)`, y: (componentViewport?.y || 0) + 40 + (((componentViewport?.height || 2673) - 80 - 2432) / 2 + 0 + 0) + 0 + 232 + 0 + 0 } }, baseVariant, gestureVariant), children: /* @__PURE__ */ _jsx4(SmartComponentScopedContainer, { className: "framer-38hhwf-container", "data-framer-name": "Product Items", layoutDependency, layoutId: "RecentProductspure__RlEhbgsWS-container", name: "Product Items", nodeId: "RlEhbgsWS", rendersWithMotion: true, scopeId: "FbYjk512M", children: /* @__PURE__ */ _jsx4(FHLEkVodg_default, { D7QswzQ4Y: lCTN4kC09n1D6Vmdgx, height: "100%", id: "RlEhbgsWS", kxhLibWoG: rJMtpEeOIn1D6Vmdgx, layoutId: "RecentProductspure__RlEhbgsWS", LO4JeS8Ie: resolvedLinks1[0], name: "Product Items", SGX9_X7gz: toString(SF8boBwuPn1D6Vmdgx), style: { width: "100%" }, width: "100%", Xa5zBu2XR: toResponsiveImage2(sO3hLea7Bn1D6Vmdgx), ...addPropertyOverrides4({ ia7KrFGpY: { LO4JeS8Ie: resolvedLinks1[1] }, OmtxD8cSL: { LO4JeS8Ie: resolvedLinks1[2] } }, baseVariant, gestureVariant) }) }) }) }) }) }, idn1D6Vmdgx);
    }) });
  } }) }) })] }) }) }) }) });
});
var css9 = ["@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }", ".framer-uxhQ9.framer-1mv2k7, .framer-uxhQ9 .framer-1mv2k7 { display: block; }", ".framer-uxhQ9.framer-ie9p72 { align-content: center; align-items: center; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 40px; height: min-content; justify-content: center; overflow: visible; padding: 80px 0px 80px 0px; position: relative; width: 100%; }", ".framer-uxhQ9 .framer-9ykrpx { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 64px; height: min-content; justify-content: center; max-width: 1240px; overflow: visible; padding: 0px 32px 0px 32px; position: relative; width: 100%; }", ".framer-uxhQ9 .framer-hiya6m { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; height: min-content; justify-content: space-between; overflow: visible; padding: 0px; position: relative; width: 100%; }", ".framer-uxhQ9 .framer-1kjkfhe-container { flex: 1 0 0px; height: auto; max-width: 600px; position: relative; width: 1px; }", ".framer-uxhQ9 .framer-g4o55f-container { flex: none; height: auto; position: relative; width: auto; }", ".framer-uxhQ9 .framer-1n75p48 { display: grid; flex: none; gap: 20px; grid-auto-rows: min-content; grid-template-columns: repeat(3, minmax(50px, 1fr)); height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 100%; }", ".framer-uxhQ9 .framer-38hhwf-container { align-self: start; flex: none; height: auto; justify-self: start; position: relative; width: 100%; }", ".framer-uxhQ9.framer-v-fd1c7h.framer-ie9p72 { padding: 60px 0px 60px 0px; width: 100%; }", ".framer-uxhQ9.framer-v-fd1c7h .framer-9ykrpx { padding: 0px 24px 0px 24px; }", ".framer-uxhQ9.framer-v-fd1c7h .framer-1n75p48 { grid-template-columns: repeat(2, minmax(50px, 1fr)); }", ".framer-uxhQ9.framer-v-niljyl.framer-ie9p72 { padding: 40px 0px 40px 0px; width: 100%; }", ".framer-uxhQ9.framer-v-niljyl .framer-9ykrpx { padding: 0px 20px 0px 20px; }", ".framer-uxhQ9.framer-v-niljyl .framer-hiya6m { align-content: flex-start; align-items: flex-start; flex-direction: column; gap: 24px; justify-content: flex-start; }", ".framer-uxhQ9.framer-v-niljyl .framer-1kjkfhe-container { flex: none; width: 100%; }", ".framer-uxhQ9.framer-v-niljyl .framer-1n75p48 { grid-template-columns: repeat(1, minmax(50px, 1fr)); }"];
var FramerFbYjk512M = withCSS4(Component4, css9, "framer-uxhQ9");
var FbYjk512M_default = FramerFbYjk512M;
FramerFbYjk512M.displayName = "Recent Products pure";
FramerFbYjk512M.defaultProps = { height: 1062, width: 1200 };
addPropertyControls4(FramerFbYjk512M, { variant: { options: ["CVyuuJGdl", "ia7KrFGpY", "OmtxD8cSL"], optionTitles: ["Desktop", "Tablet", "Phone"], title: "Variant", type: ControlType4.Enum } });
addFonts4(FramerFbYjk512M, [{ explicitInter: true, fonts: [] }, ...HeadingWrapperFonts, ...PrimaryButtonFonts, ...FeaturedProductCardFonts], { supportsExplicitInterCodegen: true });
FramerFbYjk512M.loader = { load: (props, context) => {
  const locale = context.locale;
  const queryCacheEntry = queryCache.get(query1(), locale);
  return Promise.allSettled([queryCacheEntry.preload(), forwardLoader(UtfoMhaNM_default, {}, context), forwardLoader(vuCaSDxK2_default, {}, context), (async () => {
    const parentData = await queryCacheEntry.readMaybeAsync() ?? [];
    return Promise.allSettled(parentData.flatMap((item) => forwardLoader(FHLEkVodg_default, {}, context)));
  })()]);
} };
var __FramerMetadata__ = { "exports": { "default": { "type": "reactComponent", "name": "FramerFbYjk512M", "slots": [], "annotations": { "framerDisplayContentsDiv": "false", "framerImmutableVariables": "true", "framerComponentViewportWidth": "true", "framerCanvasComponentVariantDetails": '{"propertyName":"variant","data":{"default":{"layout":["fixed","auto"]},"ia7KrFGpY":{"layout":["fixed","auto"]},"OmtxD8cSL":{"layout":["fixed","auto"]}}}', "framerIntrinsicHeight": "1062", "framerContractVersion": "1", "framerAutoSizeImages": "true", "framerIntrinsicWidth": "1200", "framerColorSyntax": "true" } }, "Props": { "type": "tsType", "annotations": { "framerContractVersion": "1" } }, "__FramerMetadata__": { "type": "variable" } } };
export {
  __FramerMetadata__,
  FbYjk512M_default as default
};
