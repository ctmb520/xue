var e, t;
"function" == typeof (e = globalThis.define) && ((t = e), (e = null)),
  (function (t, r, n, o, i) {
    var l =
        "undefined" != typeof globalThis
          ? globalThis
          : "undefined" != typeof self
          ? self
          : "undefined" != typeof window
          ? window
          : "undefined" != typeof global
          ? global
          : {},
      a = "function" == typeof l[o] && l[o],
      s = a.cache || {},
      u =
        "undefined" != typeof module &&
        "function" == typeof module.require &&
        module.require.bind(module);
    function c(e, r) {
      if (!s[e]) {
        if (!t[e]) {
          var n = "function" == typeof l[o] && l[o];
          if (!r && n) return n(e, !0);
          if (a) return a(e, !0);
          if (u && "string" == typeof e) return u(e);
          var i = Error("Cannot find module '" + e + "'");
          throw ((i.code = "MODULE_NOT_FOUND"), i);
        }
        (f.resolve = function (r) {
          var n = t[e][1][r];
          return null != n ? n : r;
        }),
          (f.cache = {});
        var d = (s[e] = new c.Module(e));
        t[e][0].call(d.exports, f, d, d.exports, this);
      }
      return s[e].exports;
      function f(e) {
        var t = f.resolve(e);
        return !1 === t ? {} : c(t);
      }
    }
    (c.isParcelRequire = !0),
      (c.Module = function (e) {
        (this.id = e), (this.bundle = c), (this.exports = {});
      }),
      (c.modules = t),
      (c.cache = s),
      (c.parent = a),
      (c.register = function (e, r) {
        t[e] = [
          function (e, t) {
            t.exports = r;
          },
          {},
        ];
      }),
      Object.defineProperty(c, "root", {
        get: function () {
          return l[o];
        },
      }),
      (l[o] = c);
    for (var d = 0; d < r.length; d++) c(r[d]);
    if (n) {
      var f = c(n);
      "object" == typeof exports && "undefined" != typeof module
        ? (module.exports = f)
        : "function" == typeof e && e.amd
        ? e(function () {
            return f;
          })
        : i && (this[i] = f);
    }
  })(
    {
      aeOuJ: [
        function (e, t, r) {
          var n = e("@parcel/transformer-js/src/esmodule-helpers.js");
          n.defineInteropFlag(r), n.export(r, "default", () => l);
          var o = e("../chunk/ZDWCUMSJ.js"),
            i = e("../chunk/EIDV623S.js"),
            l = (e) => {
              let [t, r] = (0, o.createLocalStorage)({
                  prefix: "TanstackQueryDevtools",
                }),
                n = (0, i.getPreferredColorScheme)(),
                l = (0, i.createMemo)(() => {
                  let e = t.theme_preference || o.THEME_PREFERENCE;
                  return "system" !== e ? e : n();
                });
              return (0, i.createComponent)(o.QueryDevtoolsContext.Provider, {
                value: e,
                get children() {
                  return (0, i.createComponent)(o.PiPProvider, {
                    disabled: !0,
                    localStore: t,
                    setLocalStore: r,
                    get children() {
                      return (0, i.createComponent)(o.ThemeContext.Provider, {
                        value: l,
                        get children() {
                          return (0, i.createComponent)(o.ParentPanel, {
                            get children() {
                              return (0, i.createComponent)(o.ContentView, {
                                localStore: t,
                                setLocalStore: r,
                                get onClose() {
                                  return e.onClose;
                                },
                                showPanelViewOnly: !0,
                              });
                            },
                          });
                        },
                      });
                    },
                  });
                },
              });
            };
        },
        {
          "../chunk/ZDWCUMSJ.js": "3snAK",
          "../chunk/EIDV623S.js": "jfebu",
          "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl",
        },
      ],
      "3snAK": [
        function (e, t, r) {
          var n,
            o,
            i,
            l = e("@parcel/transformer-js/src/esmodule-helpers.js");
          l.defineInteropFlag(r),
            /*! Bundled license information:

@tanstack/match-sorter-utils/build/lib/index.mjs:
  (**
     * match-sorter-utils
     *
     * Copyright (c) TanStack
     *
     * This source code is licensed under the MIT license found in the
     * LICENSE.md file in the root directory of this source tree.
     *
     * @license MIT
     *)
  (**
   * @name match-sorter
   * @license MIT license.
   * @copyright (c) 2099 Kent C. Dodds
   * @author Kent C. Dodds <me@kentcdodds.com> (https://kentcdodds.com)
   *)

@kobalte/utils/dist/index.js:
  (*!
   * Portions of this file are based on code from ariakit.
   * MIT Licensed, Copyright (c) Diego Haz.
   *
   * Credits to the Ariakit team:
   * https://github.com/ariakit/ariakit/blob/da142672eddefa99365773ced72171facc06fdcb/packages/ariakit-utils/src/array.ts
   *)
  (*!
   * Original code by Chakra UI
   * MIT Licensed, Copyright (c) 2019 Segun Adebayo.
   *
   * Credits to the Chakra UI team:
   * https://github.com/chakra-ui/chakra-ui/blob/main/packages/utils/src/assertion.ts
   *)
  (*!
   * Portions of this file are based on code from react-spectrum.
   * Apache License Version 2.0, Copyright 2020 Adobe.
   *
   * Credits to the React Spectrum team:
   * https://github.com/solidjs-community/solid-aria/blob/2c5f54feb5cfea514b1ee0a52d0416878f882351/packages/utils/src/createGlobalListeners.ts
   *)
  (*!
   * Portions of this file are based on code from ariakit.
   * MIT Licensed, Copyright (c) Diego Haz.
   *
   * Credits to the Ariakit team:
   * https://github.com/ariakit/ariakit/blob/232bc79018ec20967fec1e097a9474aba3bb5be7/packages/ariakit-utils/src/dom.ts
   *)
  (*!
   * Portions of this file are based on code from react-spectrum.
   * Apache License Version 2.0, Copyright 2020 Adobe.
   *
   * Credits to the React Spectrum team:
   * https://github.com/adobe/react-spectrum/blob/cf9ab24f3255be1530d0f584061a01aa1e8180e6/packages/@react-aria/utils/src/platform.ts
   *)
  (*!
   * Portions of this file are based on code from react-spectrum.
   * Apache License Version 2.0, Copyright 2020 Adobe.
   *
   * Credits to the React Spectrum team:
   * https://github.com/adobe/react-spectrum/blob/a9dea8a3672179e6c38aafd1429daf44c7ea2ff6/packages/@react-aria/utils/src/focusWithoutScrolling.ts
   *)
  (*!
   * Portions of this file are based on code from ariakit.
   * MIT Licensed, Copyright (c) Diego Haz.
   *
   * Credits to the Ariakit team:
   * https://github.com/ariakit/ariakit/blob/main/packages/ariakit-utils/src/focus.ts
   *
   * Portions of this file are based on code from react-spectrum.
   * Apache License Version 2.0, Copyright 2020 Adobe.
   *
   * Credits to the React Spectrum team:
   * https://github.com/adobe/react-spectrum/blob/main/packages/%40react-aria/focus/src/isElementVisible.ts
   * https://github.com/adobe/react-spectrum/blob/8f2f2acb3d5850382ebe631f055f88c704aa7d17/packages/@react-aria/focus/src/FocusScope.tsx
   *)
  (*!
   * Portions of this file are based on code from react-spectrum.
   * Apache License Version 2.0, Copyright 2020 Adobe.
   *
   * Credits to the React Spectrum team:
   * https://github.com/adobe/react-spectrum/blob/f6e686fe9d3b983d48650980c1ecfdde320bc62f/packages/@react-aria/focus/src/FocusScope.tsx
   *)
  (*!
   * Portions of this file are based on code from react-spectrum.
   * Apache License Version 2.0, Copyright 2020 Adobe.
   *
   * Credits to the React Spectrum team:
   * https://github.com/adobe/react-spectrum/blob/a9dea8a3672179e6c38aafd1429daf44c7ea2ff6/packages/@react-aria/utils/src/getScrollParent.ts
   *)
  (*!
   * Portions of this file are based on code from react-spectrum.
   * Apache License Version 2.0, Copyright 2020 Adobe.
   *
   * Credits to the React Spectrum team:
   * https://github.com/adobe/react-spectrum/blob/a9dea8a3672179e6c38aafd1429daf44c7ea2ff6/packages/@react-aria/utils/src/isVirtualEvent.ts
   *)
  (*!
   * Portions of this file are based on code from react-spectrum.
   * Apache License Version 2.0, Copyright 2020 Adobe.
   *
   * Credits to the React Spectrum team:
   * https://github.com/adobe/react-spectrum/blob/ff3e690fffc6c54367b8057e28a0e5b9211f37b5/packages/@react-stately/utils/src/number.ts
   *)
  (*!
   * Portions of this file are based on code from ariakit.
   * MIT Licensed, Copyright (c) Diego Haz.
   *
   * Credits to the Ariakit team:
   * https://github.com/ariakit/ariakit/blob/84e97943ad637a582c01c9b56d880cd95f595737/packages/ariakit/src/hovercard/__utils/polygon.ts
   * https://github.com/ariakit/ariakit/blob/f2a96973de523d67e41eec983263936c489ef3e2/packages/ariakit/src/hovercard/__utils/debug-polygon.ts
   *)
  (*!
   * Portions of this file are based on code from react-spectrum.
   * Apache License Version 2.0, Copyright 2020 Adobe.
   *
   * Credits to the React Spectrum team:
   * https://github.com/adobe/react-spectrum/blob/a9dea8a3672179e6c38aafd1429daf44c7ea2ff6/packages/@react-aria/utils/src/runAfterTransition.ts
   *)
  (*!
   * Portions of this file are based on code from react-spectrum.
   * Apache License Version 2.0, Copyright 2020 Adobe.
   *
   * Credits to the React Spectrum team:
   * https://github.com/adobe/react-spectrum/blob/8f2f2acb3d5850382ebe631f055f88c704aa7d17/packages/@react-aria/utils/src/scrollIntoView.ts
   *)
*/ l.export(r, "ContentView", () => iq),
            l.export(r, "Devtools", () => i$),
            l.export(r, "ParentPanel", () => iM),
            l.export(r, "PiPProvider", () => $),
            l.export(r, "QueryDevtoolsContext", () => C),
            l.export(r, "THEME_PREFERENCE", () => v),
            l.export(r, "ThemeContext", () => M),
            l.export(r, "createLocalStorage", () => h);
          var a = e("./EIDV623S.js"),
            s = !a.isServer && !!a.DEV,
            u = () => void 0,
            c = (e) => null != e,
            d = (e) => e.filter(c),
            f = (e) => ("function" != typeof e || e.length ? e : e()),
            p = (e) => (Array.isArray(e) ? e : e ? [e] : []),
            g = s
              ? (e) => ((0, a.getOwner)() ? (0, a.onCleanup)(e) : e)
              : a.onCleanup,
            h = function (e) {
              let [t, r] = (0, a.createSignal)(),
                n = e?.throw
                  ? (e, t) => {
                      throw (r(e instanceof Error ? e : Error(t)), e);
                    }
                  : (e, t) => {
                      r(e instanceof Error ? e : Error(t));
                    },
                o = e?.api
                  ? Array.isArray(e.api)
                    ? e.api
                    : [e.api]
                  : [globalThis.localStorage].filter(Boolean),
                i = e?.prefix ? `${e.prefix}.` : "",
                l = new Map(),
                s = new Proxy(
                  {},
                  {
                    get(t, r) {
                      let s = l.get(r);
                      s ||
                        ((s = (0, a.createSignal)(void 0, { equals: !1 })),
                        l.set(r, s)),
                        s[0]();
                      let u = o.reduce((e, t) => {
                        if (null !== e || !t) return e;
                        try {
                          return t.getItem(`${i}${r}`);
                        } catch (e) {
                          return (
                            n(e, `Error reading ${i}${r} from ${t.name}`), null
                          );
                        }
                      }, null);
                      return null !== u && e?.deserializer
                        ? e.deserializer(u, r, e.options)
                        : u;
                    },
                  }
                );
              return (
                e?.sync !== !1 &&
                  (0, a.onMount)(() => {
                    let e = (e) => {
                      let t = !1;
                      o.forEach((r) => {
                        try {
                          r !== e.storageArea &&
                            e.key &&
                            e.newValue !== r.getItem(e.key) &&
                            (e.newValue
                              ? r.setItem(e.key, e.newValue)
                              : r.removeItem(e.key),
                            (t = !0));
                        } catch (t) {
                          n(
                            t,
                            `Error synching api ${r.name} from storage event (${e.key}=${e.newValue})`
                          );
                        }
                      }),
                        t && e.key && l.get(e.key)?.[1]();
                    };
                    "addEventListener" in globalThis
                      ? (globalThis.addEventListener("storage", e),
                        (0, a.onCleanup)(() =>
                          globalThis.removeEventListener("storage", e)
                        ))
                      : (o.forEach((t) => t.addEventListener?.("storage", e)),
                        (0, a.onCleanup)(() =>
                          o.forEach((t) =>
                            t.removeEventListener?.("storage", e)
                          )
                        ));
                  }),
                [
                  s,
                  (t, r, a) => {
                    let s = e?.serializer
                        ? e.serializer(r, t, a ?? e.options)
                        : r,
                      u = `${i}${t}`;
                    o.forEach((e) => {
                      try {
                        e.getItem(u) !== s && e.setItem(u, s);
                      } catch (r) {
                        n(r, `Error setting ${i}${t} to ${s} in ${e.name}`);
                      }
                    });
                    let c = l.get(t);
                    c && c[1]();
                  },
                  {
                    clear: () =>
                      o.forEach((e) => {
                        try {
                          e.clear();
                        } catch (t) {
                          n(t, `Error clearing ${e.name}`);
                        }
                      }),
                    error: t,
                    remove: (e) =>
                      o.forEach((t) => {
                        try {
                          t.removeItem(`${i}${e}`);
                        } catch (r) {
                          n(r, `Error removing ${i}${e} from ${t.name}`);
                        }
                      }),
                    toJSON: () => {
                      let t = {},
                        r = (r, n) => {
                          if (!t.hasOwnProperty(r)) {
                            let o =
                              n && e?.deserializer
                                ? e.deserializer(n, r, e.options)
                                : n;
                            o && (t[r] = o);
                          }
                        };
                      return (
                        o.forEach((e) => {
                          if ("function" == typeof e.getAll) {
                            let t;
                            try {
                              t = e.getAll();
                            } catch (t) {
                              n(
                                t,
                                `Error getting all values from in ${e.name}`
                              );
                            }
                            for (let e of t) r(e, t[e]);
                          } else {
                            let o = 0,
                              i;
                            try {
                              for (; (i = e.key(o++)); )
                                t.hasOwnProperty(i) || r(i, e.getItem(i));
                            } catch (t) {
                              n(t, `Error getting all values from ${e.name}`);
                            }
                          }
                        }),
                        t
                      );
                    },
                  },
                ]
              );
            },
            m = (e) => {
              if (!e) return "";
              let t = "";
              for (let r in e) {
                if (!e.hasOwnProperty(r)) continue;
                let n = e[r];
                t +=
                  n instanceof Date
                    ? `; ${r}=${n.toUTCString()}`
                    : "boolean" == typeof n
                    ? `; ${r}`
                    : `; ${r}=${n}`;
              }
              return t;
            },
            y =
              ("function" ==
                typeof (n = {
                  _cookies: [globalThis.document, "cookie"],
                  getItem: (e) =>
                    y._cookies[0][y._cookies[1]]
                      .match("(^|;)\\s*" + e + "\\s*=\\s*([^;]+)")
                      ?.pop() ?? null,
                  setItem: (e, t, r) => {
                    let n = y.getItem(e);
                    y._cookies[0][y._cookies[1]] = `${e}=${t}${m(r)}`;
                    let o = Object.assign(new Event("storage"), {
                      key: e,
                      oldValue: n,
                      newValue: t,
                      url: globalThis.document.URL,
                      storageArea: y,
                    });
                    window.dispatchEvent(o);
                  },
                  removeItem: (e) => {
                    y._cookies[0][y._cookies[1]] = `${e}=deleted${m({
                      expires: new Date(0),
                    })}`;
                  },
                  key: (e) => {
                    let t = null,
                      r = 0;
                    return (
                      y._cookies[0][y._cookies[1]].replace(
                        /(?:^|;)\s*(.+?)\s*=\s*[^;]+/g,
                        (n, o) => (!t && o && r++ === e && (t = o), "")
                      ),
                      t
                    );
                  },
                  get length() {
                    let e = 0;
                    return (
                      y._cookies[0][y._cookies[1]].replace(
                        /(?:^|;)\s*.+?\s*=\s*[^;]+/g,
                        (t) => ((e += t ? 1 : 0), "")
                      ),
                      e
                    );
                  },
                }).clear ||
                (n.clear = () => {
                  let e;
                  for (; (e = n.key(0)); ) n.removeItem(e);
                }),
              n),
            b = "bottom",
            v = "system",
            w = Object.keys(a.sortFns)[0],
            x = Object.keys(a.mutationSortFns)[0],
            C = (0, a.createContext)({
              client: void 0,
              onlineManager: void 0,
              queryFlavor: "",
              version: "",
              shadowDOMTarget: void 0,
            });
          function S() {
            return (0, a.useContext)(C);
          }
          var k = (0, a.createContext)(void 0),
            $ = (e) => {
              let [t, r] = (0, a.createSignal)(null),
                n = () => {
                  let e = t();
                  null != e && (e.close(), r(null));
                },
                o = (n, o) => {
                  if (null != t()) return;
                  let i = window.open(
                    "",
                    "TSQD-Devtools-Panel",
                    `width=${n},height=${o},popup`
                  );
                  if (!i)
                    throw Error(
                      "Failed to open popup. Please allow popups for this site to view the devtools in picture-in-picture mode."
                    );
                  (i.document.head.innerHTML = ""),
                    (i.document.body.innerHTML = ""),
                    (0, a.clearDelegatedEvents)(i.document),
                    (i.document.title = "TanStack Query Devtools"),
                    (i.document.body.style.margin = "0"),
                    i.addEventListener("pagehide", () => {
                      e.setLocalStore("pip_open", "false"), r(null);
                    }),
                    [...(S().shadowDOMTarget || document).styleSheets].forEach(
                      (e) => {
                        try {
                          let t = [...e.cssRules]
                              .map((e) => e.cssText)
                              .join(""),
                            r = document.createElement("style"),
                            n = e.ownerNode,
                            o = "";
                          n && "id" in n && (o = n.id),
                            o && r.setAttribute("id", o),
                            (r.textContent = t),
                            i.document.head.appendChild(r);
                        } catch (r) {
                          let t = document.createElement("link");
                          if (null == e.href) return;
                          (t.rel = "stylesheet"),
                            (t.type = e.type),
                            (t.media = e.media.toString()),
                            (t.href = e.href),
                            i.document.head.appendChild(t);
                        }
                      }
                    ),
                    (0, a.delegateEvents)(
                      [
                        "focusin",
                        "focusout",
                        "pointermove",
                        "keydown",
                        "pointerdown",
                        "pointerup",
                        "click",
                        "mousedown",
                        "input",
                      ],
                      i.document
                    ),
                    e.setLocalStore("pip_open", "true"),
                    r(i);
                };
              (0, a.createEffect)(() => {
                let t = e.localStore.pip_open ?? "false";
                "true" !== t ||
                  e.disabled ||
                  o(
                    Number(window.innerWidth),
                    Number(e.localStore.height || 500)
                  );
              }),
                (0, a.createEffect)(() => {
                  let e = (S().shadowDOMTarget || document).querySelector(
                      "#_goober"
                    ),
                    r = t();
                  if (e && r) {
                    let t = new MutationObserver(() => {
                      let t = (S().shadowDOMTarget || r.document).querySelector(
                        "#_goober"
                      );
                      t && (t.textContent = e.textContent);
                    });
                    t.observe(e, {
                      childList: !0,
                      subtree: !0,
                      characterDataOldValue: !0,
                    }),
                      (0, a.onCleanup)(() => {
                        t.disconnect();
                      });
                  }
                });
              let i = (0, a.createMemo)(() => ({
                pipWindow: t(),
                requestPipWindow: o,
                closePipWindow: n,
                disabled: e.disabled ?? !1,
              }));
              return (0, a.createComponent)(k.Provider, {
                value: i,
                get children() {
                  return e.children;
                },
              });
            },
            E = () => {
              let e = (0, a.createMemo)(() => {
                let e = (0, a.useContext)(k);
                if (!e)
                  throw Error("usePiPWindow must be used within a PiPProvider");
                return e();
              });
              return e;
            },
            M = (0, a.createContext)(() => "dark");
          function A() {
            return (0, a.useContext)(M);
          }
          var q = {
              À: "A",
              Á: "A",
              Â: "A",
              Ã: "A",
              Ä: "A",
              Å: "A",
              Ấ: "A",
              Ắ: "A",
              Ẳ: "A",
              Ẵ: "A",
              Ặ: "A",
              Æ: "AE",
              Ầ: "A",
              Ằ: "A",
              Ȃ: "A",
              Ç: "C",
              Ḉ: "C",
              È: "E",
              É: "E",
              Ê: "E",
              Ë: "E",
              Ế: "E",
              Ḗ: "E",
              Ề: "E",
              Ḕ: "E",
              Ḝ: "E",
              Ȇ: "E",
              Ì: "I",
              Í: "I",
              Î: "I",
              Ï: "I",
              Ḯ: "I",
              Ȋ: "I",
              Ð: "D",
              Ñ: "N",
              Ò: "O",
              Ó: "O",
              Ô: "O",
              Õ: "O",
              Ö: "O",
              Ø: "O",
              Ố: "O",
              Ṍ: "O",
              Ṓ: "O",
              Ȏ: "O",
              Ù: "U",
              Ú: "U",
              Û: "U",
              Ü: "U",
              Ý: "Y",
              à: "a",
              á: "a",
              â: "a",
              ã: "a",
              ä: "a",
              å: "a",
              ấ: "a",
              ắ: "a",
              ẳ: "a",
              ẵ: "a",
              ặ: "a",
              æ: "ae",
              ầ: "a",
              ằ: "a",
              ȃ: "a",
              ç: "c",
              ḉ: "c",
              è: "e",
              é: "e",
              ê: "e",
              ë: "e",
              ế: "e",
              ḗ: "e",
              ề: "e",
              ḕ: "e",
              ḝ: "e",
              ȇ: "e",
              ì: "i",
              í: "i",
              î: "i",
              ï: "i",
              ḯ: "i",
              ȋ: "i",
              ð: "d",
              ñ: "n",
              ò: "o",
              ó: "o",
              ô: "o",
              õ: "o",
              ö: "o",
              ø: "o",
              ố: "o",
              ṍ: "o",
              ṓ: "o",
              ȏ: "o",
              ù: "u",
              ú: "u",
              û: "u",
              ü: "u",
              ý: "y",
              ÿ: "y",
              Ā: "A",
              ā: "a",
              Ă: "A",
              ă: "a",
              Ą: "A",
              ą: "a",
              Ć: "C",
              ć: "c",
              Ĉ: "C",
              ĉ: "c",
              Ċ: "C",
              ċ: "c",
              Č: "C",
              č: "c",
              C̆: "C",
              c̆: "c",
              Ď: "D",
              ď: "d",
              Đ: "D",
              đ: "d",
              Ē: "E",
              ē: "e",
              Ĕ: "E",
              ĕ: "e",
              Ė: "E",
              ė: "e",
              Ę: "E",
              ę: "e",
              Ě: "E",
              ě: "e",
              Ĝ: "G",
              Ǵ: "G",
              ĝ: "g",
              ǵ: "g",
              Ğ: "G",
              ğ: "g",
              Ġ: "G",
              ġ: "g",
              Ģ: "G",
              ģ: "g",
              Ĥ: "H",
              ĥ: "h",
              Ħ: "H",
              ħ: "h",
              Ḫ: "H",
              ḫ: "h",
              Ĩ: "I",
              ĩ: "i",
              Ī: "I",
              ī: "i",
              Ĭ: "I",
              ĭ: "i",
              Į: "I",
              į: "i",
              İ: "I",
              ı: "i",
              Ĳ: "IJ",
              ĳ: "ij",
              Ĵ: "J",
              ĵ: "j",
              Ķ: "K",
              ķ: "k",
              Ḱ: "K",
              ḱ: "k",
              K̆: "K",
              k̆: "k",
              Ĺ: "L",
              ĺ: "l",
              Ļ: "L",
              ļ: "l",
              Ľ: "L",
              ľ: "l",
              Ŀ: "L",
              ŀ: "l",
              Ł: "l",
              ł: "l",
              Ḿ: "M",
              ḿ: "m",
              M̆: "M",
              m̆: "m",
              Ń: "N",
              ń: "n",
              Ņ: "N",
              ņ: "n",
              Ň: "N",
              ň: "n",
              ŉ: "n",
              N̆: "N",
              n̆: "n",
              Ō: "O",
              ō: "o",
              Ŏ: "O",
              ŏ: "o",
              Ő: "O",
              ő: "o",
              Œ: "OE",
              œ: "oe",
              P̆: "P",
              p̆: "p",
              Ŕ: "R",
              ŕ: "r",
              Ŗ: "R",
              ŗ: "r",
              Ř: "R",
              ř: "r",
              R̆: "R",
              r̆: "r",
              Ȓ: "R",
              ȓ: "r",
              Ś: "S",
              ś: "s",
              Ŝ: "S",
              ŝ: "s",
              Ş: "S",
              Ș: "S",
              ș: "s",
              ş: "s",
              Š: "S",
              š: "s",
              Ţ: "T",
              ţ: "t",
              ț: "t",
              Ț: "T",
              Ť: "T",
              ť: "t",
              Ŧ: "T",
              ŧ: "t",
              T̆: "T",
              t̆: "t",
              Ũ: "U",
              ũ: "u",
              Ū: "U",
              ū: "u",
              Ŭ: "U",
              ŭ: "u",
              Ů: "U",
              ů: "u",
              Ű: "U",
              ű: "u",
              Ų: "U",
              ų: "u",
              Ȗ: "U",
              ȗ: "u",
              V̆: "V",
              v̆: "v",
              Ŵ: "W",
              ŵ: "w",
              Ẃ: "W",
              ẃ: "w",
              X̆: "X",
              x̆: "x",
              Ŷ: "Y",
              ŷ: "y",
              Ÿ: "Y",
              Y̆: "Y",
              y̆: "y",
              Ź: "Z",
              ź: "z",
              Ż: "Z",
              ż: "z",
              Ž: "Z",
              ž: "z",
              ſ: "s",
              ƒ: "f",
              Ơ: "O",
              ơ: "o",
              Ư: "U",
              ư: "u",
              Ǎ: "A",
              ǎ: "a",
              Ǐ: "I",
              ǐ: "i",
              Ǒ: "O",
              ǒ: "o",
              Ǔ: "U",
              ǔ: "u",
              Ǖ: "U",
              ǖ: "u",
              Ǘ: "U",
              ǘ: "u",
              Ǚ: "U",
              ǚ: "u",
              Ǜ: "U",
              ǜ: "u",
              Ứ: "U",
              ứ: "u",
              Ṹ: "U",
              ṹ: "u",
              Ǻ: "A",
              ǻ: "a",
              Ǽ: "AE",
              ǽ: "ae",
              Ǿ: "O",
              ǿ: "o",
              Þ: "TH",
              þ: "th",
              Ṕ: "P",
              ṕ: "p",
              Ṥ: "S",
              ṥ: "s",
              X́: "X",
              x́: "x",
              Ѓ: "\u0413",
              ѓ: "\u0433",
              Ќ: "\u041a",
              ќ: "\u043a",
              A̋: "A",
              a̋: "a",
              E̋: "E",
              e̋: "e",
              I̋: "I",
              i̋: "i",
              Ǹ: "N",
              ǹ: "n",
              Ồ: "O",
              ồ: "o",
              Ṑ: "O",
              ṑ: "o",
              Ừ: "U",
              ừ: "u",
              Ẁ: "W",
              ẁ: "w",
              Ỳ: "Y",
              ỳ: "y",
              Ȁ: "A",
              ȁ: "a",
              Ȅ: "E",
              ȅ: "e",
              Ȉ: "I",
              ȉ: "i",
              Ȍ: "O",
              ȍ: "o",
              Ȑ: "R",
              ȑ: "r",
              Ȕ: "U",
              ȕ: "u",
              B̌: "B",
              b̌: "b",
              Č̣: "C",
              č̣: "c",
              Ê̌: "E",
              ê̌: "e",
              F̌: "F",
              f̌: "f",
              Ǧ: "G",
              ǧ: "g",
              Ȟ: "H",
              ȟ: "h",
              J̌: "J",
              ǰ: "j",
              Ǩ: "K",
              ǩ: "k",
              M̌: "M",
              m̌: "m",
              P̌: "P",
              p̌: "p",
              Q̌: "Q",
              q̌: "q",
              Ř̩: "R",
              ř̩: "r",
              Ṧ: "S",
              ṧ: "s",
              V̌: "V",
              v̌: "v",
              W̌: "W",
              w̌: "w",
              X̌: "X",
              x̌: "x",
              Y̌: "Y",
              y̌: "y",
              A̧: "A",
              a̧: "a",
              B̧: "B",
              b̧: "b",
              Ḑ: "D",
              ḑ: "d",
              Ȩ: "E",
              ȩ: "e",
              Ɛ̧: "E",
              ɛ̧: "e",
              Ḩ: "H",
              ḩ: "h",
              I̧: "I",
              i̧: "i",
              Ɨ̧: "I",
              ɨ̧: "i",
              M̧: "M",
              m̧: "m",
              O̧: "O",
              o̧: "o",
              Q̧: "Q",
              q̧: "q",
              U̧: "U",
              u̧: "u",
              X̧: "X",
              x̧: "x",
              Z̧: "Z",
              z̧: "z",
            },
            P = RegExp(Object.keys(q).join("|"), "g"),
            T = {
              CASE_SENSITIVE_EQUAL: 7,
              EQUAL: 6,
              STARTS_WITH: 5,
              WORD_STARTS_WITH: 4,
              CONTAINS: 3,
              ACRONYM: 2,
              MATCHES: 1,
              NO_MATCH: 0,
            };
          function O(e, t, r) {
            var n;
            if (
              (((r = r || {}).threshold =
                null != (n = r.threshold) ? n : T.MATCHES),
              !r.accessors)
            ) {
              let n = L(e, t, r);
              return {
                rankedValue: e,
                rank: n,
                accessorIndex: -1,
                accessorThreshold: r.threshold,
                passed: n >= r.threshold,
              };
            }
            let o = (function (e, t) {
                let r = [];
                for (let n = 0, o = t.length; n < o; n++) {
                  let o = t[n],
                    i = "function" == typeof o ? I : { ...I, ...o },
                    l = (function (e, t) {
                      let r = t;
                      "object" == typeof t && (r = t.accessor);
                      let n = r(e);
                      return null == n
                        ? []
                        : Array.isArray(n)
                        ? n
                        : [String(n)];
                    })(e, o);
                  for (let e = 0, t = l.length; e < t; e++)
                    r.push({ itemValue: l[e], attributes: i });
                }
                return r;
              })(e, r.accessors),
              i = {
                rankedValue: e,
                rank: T.NO_MATCH,
                accessorIndex: -1,
                accessorThreshold: r.threshold,
                passed: !1,
              };
            for (let e = 0; e < o.length; e++) {
              let n = o[e],
                l = L(n.itemValue, t, r),
                {
                  minRanking: a,
                  maxRanking: s,
                  threshold: u = r.threshold,
                } = n.attributes;
              l < a && l >= T.MATCHES ? (l = a) : l > s && (l = s),
                (l = Math.min(l, s)) >= u &&
                  l > i.rank &&
                  ((i.rank = l),
                  (i.passed = !0),
                  (i.accessorIndex = e),
                  (i.accessorThreshold = u),
                  (i.rankedValue = n.itemValue));
            }
            return i;
          }
          function L(e, t, r) {
            return ((e = F(e, r)), (t = F(t, r)).length > e.length)
              ? T.NO_MATCH
              : e === t
              ? T.CASE_SENSITIVE_EQUAL
              : (e = e.toLowerCase()) === (t = t.toLowerCase())
              ? T.EQUAL
              : e.startsWith(t)
              ? T.STARTS_WITH
              : e.includes(` ${t}`)
              ? T.WORD_STARTS_WITH
              : e.includes(t)
              ? T.CONTAINS
              : 1 === t.length
              ? T.NO_MATCH
              : (function (e) {
                  let t = "",
                    r = e.split(" ");
                  return (
                    r.forEach((e) => {
                      let r = e.split("-");
                      r.forEach((e) => {
                        t += e.substr(0, 1);
                      });
                    }),
                    t
                  );
                })(e).includes(t)
              ? T.ACRONYM
              : (function (e, t) {
                  let r = 0,
                    n = 0;
                  function o(e, t, n) {
                    for (let o = n, i = t.length; o < i; o++) {
                      let n = t[o];
                      if (n === e) return (r += 1), o + 1;
                    }
                    return -1;
                  }
                  let i = o(t[0], e, 0);
                  if (i < 0) return T.NO_MATCH;
                  n = i;
                  for (let r = 1, i = t.length; r < i; r++) {
                    let i = t[r];
                    n = o(i, e, n);
                    let l = n > -1;
                    if (!l) return T.NO_MATCH;
                  }
                  let l = n - i;
                  return (function (e) {
                    let n = r / t.length,
                      o = T.MATCHES + n * (1 / e);
                    return o;
                  })(l);
                })(e, t);
          }
          function F(e, t) {
            let { keepDiacritics: r } = t;
            return (e = `${e}`), r || (e = e.replace(P, (e) => q[e])), e;
          }
          var I = { maxRanking: 1 / 0, minRanking: -1 / 0 },
            D = { data: "" },
            z = (e) =>
              "object" == typeof window
                ? (
                    (e ? e.querySelector("#_goober") : window._goober) ||
                    Object.assign(
                      (e || document.head).appendChild(
                        document.createElement("style")
                      ),
                      { innerHTML: " ", id: "_goober" }
                    )
                  ).firstChild
                : e || D,
            R =
              /(?:([\u0080-\uFFFF\w-%@]+) *:? *([^{;]+?);|([^;}{]*?) *{)|(}\s*)/g,
            N = /\/\*[^]*?\*\/|  +/g,
            K = /\n+/g,
            B = (e, t) => {
              let r = "",
                n = "",
                o = "";
              for (let i in e) {
                let l = e[i];
                "@" == i[0]
                  ? "i" == i[1]
                    ? (r = i + " " + l + ";")
                    : (n +=
                        "f" == i[1]
                          ? B(l, i)
                          : i + "{" + B(l, "k" == i[1] ? "" : t) + "}")
                  : "object" == typeof l
                  ? (n += B(
                      l,
                      t
                        ? t.replace(/([^,])+/g, (e) =>
                            i.replace(/([^,]*:\S+\([^)]*\))|([^,])+/g, (t) =>
                              /&/.test(t)
                                ? t.replace(/&/g, e)
                                : e
                                ? e + " " + t
                                : t
                            )
                          )
                        : i
                    ))
                  : null != l &&
                    ((i = /^--/.test(i)
                      ? i
                      : i.replace(/[A-Z]/g, "-$&").toLowerCase()),
                    (o += B.p ? B.p(i, l) : i + ":" + l + ";"));
              }
              return r + (t && o ? t + "{" + o + "}" : o) + n;
            },
            j = {},
            U = (e) => {
              if ("object" == typeof e) {
                let t = "";
                for (let r in e) t += r + U(e[r]);
                return t;
              }
              return e;
            },
            V = (e, t, r, n, o) => {
              var i;
              let l = U(e),
                a =
                  j[l] ||
                  (j[l] = ((e) => {
                    let t = 0,
                      r = 11;
                    for (; t < e.length; )
                      r = (101 * r + e.charCodeAt(t++)) >>> 0;
                    return "go" + r;
                  })(l));
              if (!j[a]) {
                let t =
                  l !== e
                    ? e
                    : ((e) => {
                        let t,
                          r,
                          n = [{}];
                        for (; (t = R.exec(e.replace(N, ""))); )
                          t[4]
                            ? n.shift()
                            : t[3]
                            ? ((r = t[3].replace(K, " ").trim()),
                              n.unshift((n[0][r] = n[0][r] || {})))
                            : (n[0][t[1]] = t[2].replace(K, " ").trim());
                        return n[0];
                      })(e);
                j[a] = B(o ? { ["@keyframes " + a]: t } : t, r ? "" : "." + a);
              }
              let s = r && j.g ? j.g : null;
              return (
                r && (j.g = j[a]),
                (i = j[a]),
                s
                  ? (t.data = t.data.replace(s, i))
                  : -1 === t.data.indexOf(i) &&
                    (t.data = n ? i + t.data : t.data + i),
                a
              );
            },
            H = (e, t, r) =>
              e.reduce((e, n, o) => {
                let i = t[o];
                if (i && i.call) {
                  let e = i(r),
                    t =
                      (e && e.props && e.props.className) ||
                      (/^go/.test(e) && e);
                  i = t
                    ? "." + t
                    : e && "object" == typeof e
                    ? e.props
                      ? ""
                      : B(e, "")
                    : !1 === e
                    ? ""
                    : e;
                }
                return e + n + (null == i ? "" : i);
              }, "");
          function G(e) {
            let t = this || {},
              r = e.call ? e(t.p) : e;
            return V(
              r.unshift
                ? r.raw
                  ? H(r, [].slice.call(arguments, 1), t.p)
                  : r.reduce(
                      (e, r) => Object.assign(e, r && r.call ? r(t.p) : r),
                      {}
                    )
                : r,
              z(t.target),
              t.g,
              t.o,
              t.k
            );
          }
          function _() {
            for (var e, t, r = 0, n = "", o = arguments.length; r < o; r++)
              (e = arguments[r]) &&
                (t = (function e(t) {
                  var r,
                    n,
                    o = "";
                  if ("string" == typeof t || "number" == typeof t) o += t;
                  else if ("object" == typeof t) {
                    if (Array.isArray(t)) {
                      var i = t.length;
                      for (r = 0; r < i; r++)
                        t[r] && (n = e(t[r])) && (o && (o += " "), (o += n));
                    } else for (n in t) t[n] && (o && (o += " "), (o += n));
                  }
                  return o;
                })(e)) &&
                (n && (n += " "), (n += t));
            return n;
          }
          function Q(...e) {
            return (...t) => {
              for (let r of e) r && r(...t);
            };
          }
          G.bind({ g: 1 }), G.bind({ k: 1 });
          var W = a.isServer
            ? (e) => null != e && "object" == typeof e && "t" in e
            : (e) => e instanceof Element;
          function X(e) {
            requestAnimationFrame(() => requestAnimationFrame(e));
          }
          var Z = (e) => {
              let t = (0, a.createMemo)(() => {
                let t = e.name || "s";
                return {
                  enterActive: (
                    e.enterActiveClass || t + "-enter-active"
                  ).split(" "),
                  enter: (e.enterClass || t + "-enter").split(" "),
                  enterTo: (e.enterToClass || t + "-enter-to").split(" "),
                  exitActive: (e.exitActiveClass || t + "-exit-active").split(
                    " "
                  ),
                  exit: (e.exitClass || t + "-exit").split(" "),
                  exitTo: (e.exitToClass || t + "-exit-to").split(" "),
                  move: (e.moveClass || t + "-move").split(" "),
                };
              });
              return (function (e, t) {
                let r = (0, a.untrack)(e);
                if (a.isServer) {
                  let e = r.slice();
                  return () => e;
                }
                let { onChange: n } = t,
                  o = new Set(t.appear ? void 0 : r),
                  i = new WeakSet(),
                  [l, s] = (0, a.createSignal)([], { equals: !1 }),
                  [u] = (0, a.useTransition)(),
                  c = (e) => {
                    for (let t of (s((t) => (t.push.apply(t, e), t)), e))
                      i.delete(t);
                  },
                  d = (e, t, r) => e.splice(r, 0, t);
                return (0, a.createMemo)(
                  (t) => {
                    let r = l(),
                      s = e();
                    if ((s[a.$TRACK], (0, a.untrack)(u))) return u(), t;
                    if (r.length) {
                      let e = t.filter((e) => !r.includes(e));
                      return (
                        (r.length = 0),
                        n({
                          list: e,
                          added: [],
                          removed: [],
                          unchanged: e,
                          finishRemoved: c,
                        }),
                        e
                      );
                    }
                    return (0, a.untrack)(() => {
                      let e = new Set(s),
                        r = s.slice(),
                        l = [],
                        a = [],
                        u = [];
                      for (let e of s) (o.has(e) ? u : l).push(e);
                      let f = !l.length;
                      for (let n = 0; n < t.length; n++) {
                        let o = t[n];
                        e.has(o) ||
                          (i.has(o) || (a.push(o), i.add(o)), d(r, o, n)),
                          f && o !== r[n] && (f = !1);
                      }
                      return !a.length && f
                        ? t
                        : (n({
                            list: r,
                            added: l,
                            removed: a,
                            unchanged: u,
                            finishRemoved: c,
                          }),
                          (o = e),
                          r);
                    });
                  },
                  t.appear ? [] : r.slice()
                );
              })(
                (function (e, t = W, r = W) {
                  let n = (0, a.createMemo)(e),
                    o = (0, a.createMemo)(() =>
                      (function e(t, r) {
                        if (r(t)) return t;
                        if ("function" == typeof t && !t.length)
                          return e(t(), r);
                        if (Array.isArray(t)) {
                          let n = [];
                          for (let o of t) {
                            let t = e(o, r);
                            t &&
                              (Array.isArray(t)
                                ? n.push.apply(n, t)
                                : n.push(t));
                          }
                          return n.length ? n : null;
                        }
                        return null;
                      })(n(), a.isServer ? r : t)
                    );
                  return (
                    (o.toArray = () => {
                      let e = o();
                      return Array.isArray(e) ? e : e ? [e] : [];
                    }),
                    o
                  );
                })(() => e.children).toArray,
                {
                  appear: e.appear,
                  onChange({
                    added: r,
                    removed: n,
                    finishRemoved: o,
                    list: i,
                  }) {
                    let l = t();
                    for (let t of r)
                      !(function (e, t, r, n) {
                        let {
                          onBeforeEnter: o,
                          onEnter: i,
                          onAfterEnter: l,
                        } = t;
                        function a(t) {
                          (t && t.target !== r) ||
                            (r.removeEventListener("transitionend", a),
                            r.removeEventListener("animationend", a),
                            r.classList.remove(...e.enterActive),
                            r.classList.remove(...e.enterTo),
                            l?.(r));
                        }
                        o?.(r),
                          r.classList.add(...e.enter),
                          r.classList.add(...e.enterActive),
                          queueMicrotask(() => {
                            r.parentNode && i?.(r, () => a());
                          }),
                          X(() => {
                            r.classList.remove(...e.enter),
                              r.classList.add(...e.enterTo),
                              (!i || i.length < 2) &&
                                (r.addEventListener("transitionend", a),
                                r.addEventListener("animationend", a));
                          });
                      })(l, e, t);
                    let a = [];
                    for (let e of i)
                      e.isConnected &&
                        (e instanceof HTMLElement || e instanceof SVGElement) &&
                        a.push({ el: e, rect: e.getBoundingClientRect() });
                    for (let t of (queueMicrotask(() => {
                      let e = [];
                      for (let { el: t, rect: r } of a)
                        if (t.isConnected) {
                          let n = t.getBoundingClientRect(),
                            o = r.left - n.left,
                            i = r.top - n.top;
                          (o || i) &&
                            ((t.style.transform = `translate(${o}px, ${i}px)`),
                            (t.style.transitionDuration = "0s"),
                            e.push(t));
                        }
                      for (let t of (document.body.offsetHeight, e)) {
                        let e = function (r) {
                          (r.target === t ||
                            /transform$/.test(r.propertyName)) &&
                            (t.removeEventListener("transitionend", e),
                            t.classList.remove(...l.move));
                        };
                        t.classList.add(...l.move),
                          (t.style.transform = t.style.transitionDuration = ""),
                          t.addEventListener("transitionend", e);
                      }
                    }),
                    n))
                      !(function (e, t, r, n) {
                        let { onBeforeExit: o, onExit: i, onAfterExit: l } = t;
                        if (!r.parentNode) return n?.();
                        function a(t) {
                          (t && t.target !== r) ||
                            (n?.(),
                            r.removeEventListener("transitionend", a),
                            r.removeEventListener("animationend", a),
                            r.classList.remove(...e.exitActive),
                            r.classList.remove(...e.exitTo),
                            l?.(r));
                        }
                        o?.(r),
                          r.classList.add(...e.exit),
                          r.classList.add(...e.exitActive),
                          i?.(r, () => a()),
                          X(() => {
                            r.classList.remove(...e.exit),
                              r.classList.add(...e.exitTo),
                              (!i || i.length < 2) &&
                                (r.addEventListener("transitionend", a),
                                r.addEventListener("animationend", a));
                          });
                      })(l, e, t, () => o([t]));
                  },
                }
              );
            },
            Y = Symbol("fallback");
          function J(e) {
            for (let t of e) t.dispose();
          }
          function ee(e) {
            let { by: t } = e;
            return (0, a.createMemo)(
              (function (e, t, r, n = {}) {
                if (a.isServer) {
                  let t = e(),
                    o = [];
                  if (t && t.length)
                    for (let e = 0, n = t.length; e < n; e++)
                      o.push(
                        r(
                          () => t[e],
                          () => e
                        )
                      );
                  else n.fallback && (o = [n.fallback()]);
                  return () => o;
                }
                let o = new Map();
                return (
                  (0, a.onCleanup)(() => J(o.values())),
                  () => {
                    let r = e() || [];
                    return (
                      r[a.$TRACK],
                      (0, a.untrack)(() => {
                        if (!r.length) {
                          if ((J(o.values()), o.clear(), !n.fallback))
                            return [];
                          let e = (0, a.createRoot)(
                            (e) => (o.set(Y, { dispose: e }), n.fallback())
                          );
                          return [e];
                        }
                        let e = Array(r.length),
                          l = o.get(Y);
                        if (!o.size || l) {
                          l?.dispose(), o.delete(Y);
                          for (let n = 0; n < r.length; n++) {
                            let o = r[n],
                              l = t(o, n);
                            i(e, o, n, l);
                          }
                          return e;
                        }
                        let s = new Set(o.keys());
                        for (let n = 0; n < r.length; n++) {
                          let l = r[n],
                            a = t(l, n);
                          s.delete(a);
                          let u = o.get(a);
                          u
                            ? ((e[n] = u.mapped),
                              u.setIndex?.(n),
                              u.setItem(() => l))
                            : i(e, l, n, a);
                        }
                        for (let e of s) o.get(e)?.dispose(), o.delete(e);
                        return e;
                      })
                    );
                  }
                );
                function i(e, t, n, i) {
                  (0, a.createRoot)((l) => {
                    let [s, u] = (0, a.createSignal)(t),
                      c = { setItem: u, dispose: l };
                    if (r.length > 1) {
                      let [e, t] = (0, a.createSignal)(n);
                      (c.setIndex = t), (c.mapped = r(s, e));
                    } else c.mapped = r(s);
                    o.set(i, c), (e[n] = c.mapped);
                  });
                }
              })(
                () => e.each,
                "function" == typeof t ? t : (e) => e[t],
                e.children,
                "fallback" in e ? { fallback: () => e.fallback } : void 0
              )
            );
          }
          function et(e, t, r) {
            if (a.isServer) return;
            let n = new WeakMap(),
              { observe: o, unobserve: i } = (function (e, t) {
                if (a.isServer) return { observe: u, unobserve: u };
                let r = new ResizeObserver(e);
                return (
                  (0, a.onCleanup)(r.disconnect.bind(r)),
                  {
                    observe: (e) => r.observe(e, t),
                    unobserve: r.unobserve.bind(r),
                  }
                );
              })((e) => {
                for (let r of e) {
                  let { contentRect: e, target: o } = r,
                    i = Math.round(e.width),
                    l = Math.round(e.height),
                    a = n.get(o);
                  (a && a.width === i && a.height === l) ||
                    (t(e, o, r), n.set(o, { width: i, height: l }));
                }
              }, r);
            (0, a.createEffect)((t) => {
              let r = d(p(f(e)));
              return (
                (function (e, t, r, n) {
                  let o, i;
                  let l = e.length,
                    a = t.length,
                    s = 0;
                  if (!a) {
                    for (; s < l; s++) r(e[s]);
                    return;
                  }
                  if (!l) {
                    for (; s < a; s++) n(t[s]);
                    return;
                  }
                  for (; s < a && t[s] === e[s]; s++);
                  for (o of ((t = t.slice(s)), (e = e.slice(s)), t))
                    e.includes(o) || n(o);
                  for (i of e) t.includes(i) || r(i);
                })(r, t, o, i),
                r
              );
            }, []);
          }
          var er = /((?:--)?(?:\w+-?)+)\s*:\s*([^;]*)/g;
          function en(e) {
            let t;
            let r = {};
            for (; (t = er.exec(e)); ) r[t[1]] = t[2];
            return r;
          }
          function eo(e, t) {
            if ("string" == typeof e) {
              if ("string" == typeof t) return `${e};${t}`;
              e = en(e);
            } else "string" == typeof t && (t = en(t));
            return { ...e, ...t };
          }
          function ei(e, t) {
            let r = [...e],
              n = r.indexOf(t);
            return -1 !== n && r.splice(n, 1), r;
          }
          function el(e) {
            return "[object String]" === Object.prototype.toString.call(e);
          }
          function ea(e) {
            return (t) => `${e()}-${t}`;
          }
          function es(e, t) {
            return !!e && (e === t || e.contains(t));
          }
          function eu(e, t = !1) {
            let { activeElement: r } = ec(e);
            if (!r?.nodeName) return null;
            if (ed(r) && r.contentDocument)
              return eu(r.contentDocument.body, t);
            if (t) {
              let e = r.getAttribute("aria-activedescendant");
              if (e) {
                let t = ec(r).getElementById(e);
                if (t) return t;
              }
            }
            return r;
          }
          function ec(e) {
            return e ? e.ownerDocument || e : document;
          }
          function ed(e) {
            return "IFRAME" === e.tagName;
          }
          var ef =
            (((o = ef || {}).Escape = "Escape"),
            (o.Enter = "Enter"),
            (o.Tab = "Tab"),
            (o.Space = " "),
            (o.ArrowDown = "ArrowDown"),
            (o.ArrowLeft = "ArrowLeft"),
            (o.ArrowRight = "ArrowRight"),
            (o.ArrowUp = "ArrowUp"),
            (o.End = "End"),
            (o.Home = "Home"),
            (o.PageDown = "PageDown"),
            (o.PageUp = "PageUp"),
            o);
          function ep(e) {
            return (
              "undefined" != typeof window &&
              null != window.navigator &&
              e.test(
                window.navigator.userAgentData?.platform ||
                  window.navigator.platform
              )
            );
          }
          function eg() {
            return ep(/^Mac/i);
          }
          function eh(e, t) {
            return (
              t && ("function" == typeof t ? t(e) : t[0](t[1], e)),
              e?.defaultPrevented
            );
          }
          function em(e) {
            return (t) => {
              for (let r of e) eh(t, r);
            };
          }
          function ey(e) {
            if (e) {
              if (
                (function () {
                  if (null == eb) {
                    eb = !1;
                    try {
                      let e = document.createElement("div");
                      e.focus({
                        get preventScroll() {
                          return (eb = !0), !0;
                        },
                      });
                    } catch (e) {}
                  }
                  return eb;
                })()
              )
                e.focus({ preventScroll: !0 });
              else {
                let t = (function (e) {
                  let t = e.parentNode,
                    r = [],
                    n = document.scrollingElement || document.documentElement;
                  for (; t instanceof HTMLElement && t !== n; )
                    (t.offsetHeight < t.scrollHeight ||
                      t.offsetWidth < t.scrollWidth) &&
                      r.push({
                        element: t,
                        scrollTop: t.scrollTop,
                        scrollLeft: t.scrollLeft,
                      }),
                      (t = t.parentNode);
                  return (
                    n instanceof HTMLElement &&
                      r.push({
                        element: n,
                        scrollTop: n.scrollTop,
                        scrollLeft: n.scrollLeft,
                      }),
                    r
                  );
                })(e);
                e.focus(),
                  (function (e) {
                    for (let { element: t, scrollTop: r, scrollLeft: n } of e)
                      (t.scrollTop = r), (t.scrollLeft = n);
                  })(t);
              }
            }
          }
          var eb = null,
            ev = [
              "input:not([type='hidden']):not([disabled])",
              "select:not([disabled])",
              "textarea:not([disabled])",
              "button:not([disabled])",
              "a[href]",
              "area[href]",
              "[tabindex]",
              "iframe",
              "object",
              "embed",
              "audio[controls]",
              "video[controls]",
              "[contenteditable]:not([contenteditable='false'])",
            ],
            ew = [...ev, '[tabindex]:not([tabindex="-1"]):not([disabled])'],
            ex =
              ev.join(":not([hidden]),") +
              ",[tabindex]:not([disabled]):not([hidden])",
            eC = ew.join(':not([hidden]):not([tabindex="-1"]),');
          function eS(e) {
            return (
              ek(e) &&
              !(function (e) {
                let t = parseInt(e.getAttribute("tabindex") || "0", 10);
                return t < 0;
              })(e)
            );
          }
          function ek(e) {
            return e.matches(ex) && e$(e);
          }
          function e$(e, t) {
            return (
              "#comment" !== e.nodeName &&
              (function (e) {
                if (!(e instanceof HTMLElement) && !(e instanceof SVGElement))
                  return !1;
                let { display: t, visibility: r } = e.style,
                  n = "none" !== t && "hidden" !== r && "collapse" !== r;
                if (n) {
                  if (!e.ownerDocument.defaultView) return n;
                  let { getComputedStyle: t } = e.ownerDocument.defaultView,
                    { display: r, visibility: o } = t(e);
                  n = "none" !== r && "hidden" !== o && "collapse" !== o;
                }
                return n;
              })(e) &&
              !e.hasAttribute("hidden") &&
              ("DETAILS" !== e.nodeName ||
                !t ||
                "SUMMARY" === t.nodeName ||
                e.hasAttribute("open")) &&
              (!e.parentElement || e$(e.parentElement, e))
            );
          }
          function eE(e) {
            for (
              ;
              e &&
              !(function (e) {
                let t = window.getComputedStyle(e);
                return /(auto|scroll)/.test(
                  t.overflow + t.overflowX + t.overflowY
                );
              })(e);

            )
              e = e.parentElement;
            return e || document.scrollingElement || document.documentElement;
          }
          function eM() {}
          function eA(e, t) {
            return (0, a.mergeProps)(e, t);
          }
          var eq = new Map(),
            eP = new Set();
          function eT() {
            if ("undefined" == typeof window) return;
            let e = (t) => {
              if (!t.target) return;
              let r = eq.get(t.target);
              if (
                r &&
                (r.delete(t.propertyName),
                0 === r.size &&
                  (t.target.removeEventListener("transitioncancel", e),
                  eq.delete(t.target)),
                0 === eq.size)
              ) {
                for (let e of eP) e();
                eP.clear();
              }
            };
            document.body.addEventListener("transitionrun", (t) => {
              if (!t.target) return;
              let r = eq.get(t.target);
              r ||
                ((r = new Set()),
                eq.set(t.target, r),
                t.target.addEventListener("transitioncancel", e)),
                r.add(t.propertyName);
            }),
              document.body.addEventListener("transitionend", e);
          }
          function eO(e, t) {
            let r = eL(e, t, "left"),
              n = eL(e, t, "top"),
              o = t.offsetWidth,
              i = t.offsetHeight,
              l = e.scrollLeft,
              a = e.scrollTop,
              s = l + e.offsetWidth,
              u = a + e.offsetHeight;
            r <= l ? (l = r) : r + o > s && (l += r + o - s),
              n <= a ? (a = n) : n + i > u && (a += n + i - u),
              (e.scrollLeft = l),
              (e.scrollTop = a);
          }
          function eL(e, t, r) {
            let n = "left" === r ? "offsetLeft" : "offsetTop",
              o = 0;
            for (; t.offsetParent && ((o += t[n]), t.offsetParent !== e); ) {
              if (t.offsetParent.contains(e)) {
                o -= e[n];
                break;
              }
              t = t.offsetParent;
            }
            return o;
          }
          "undefined" != typeof document &&
            ("loading" !== document.readyState
              ? eT()
              : document.addEventListener("DOMContentLoaded", eT));
          var eF = {
            border: "0",
            clip: "rect(0 0 0 0)",
            "clip-path": "inset(50%)",
            height: "1px",
            margin: "0 -1px -1px 0",
            overflow: "hidden",
            padding: "0",
            position: "absolute",
            width: "1px",
            "white-space": "nowrap",
          };
          function eI(e) {
            return (t) => (e(t), () => e(void 0));
          }
          function eD(e, t) {
            let [r, n] = (0, a.createSignal)(ez(t?.()));
            return (
              (0, a.createEffect)(() => {
                n(e()?.tagName.toLowerCase() || ez(t?.()));
              }),
              r
            );
          }
          function ez(e) {
            return el(e) ? e : void 0;
          }
          function eR(e) {
            let [t, r] = (0, a.splitProps)(e, ["as"]);
            if (!t.as)
              throw Error(
                "[kobalte]: Polymorphic is missing the required `as` prop."
              );
            return (0, a.createComponent)(
              a.Dynamic,
              (0, a.mergeProps)(r, {
                get component() {
                  return t.as;
                },
              })
            );
          }
          var eN = [
              "id",
              "name",
              "validationState",
              "required",
              "disabled",
              "readOnly",
            ],
            eK = (0, a.createContext)();
          function eB() {
            let e = (0, a.useContext)(eK);
            if (void 0 === e)
              throw Error(
                "[kobalte]: `useFormControlContext` must be used within a `FormControlContext.Provider` component"
              );
            return e;
          }
          function ej(e) {
            let t = eB(),
              r = eA({ id: t.generateId("description") }, e);
            return (
              (0, a.createEffect)(() =>
                (0, a.onCleanup)(t.registerDescription(r.id))
              ),
              (0, a.createComponent)(
                eR,
                (0, a.mergeProps)({ as: "div" }, () => t.dataset(), r)
              )
            );
          }
          function eU(e) {
            let t = eB(),
              r = eA({ id: t.generateId("error-message") }, e),
              [n, o] = (0, a.splitProps)(r, ["forceMount"]),
              i = () => "invalid" === t.validationState();
            return (
              (0, a.createEffect)(() => {
                i() && (0, a.onCleanup)(t.registerErrorMessage(o.id));
              }),
              (0, a.createComponent)(a.Show, {
                get when() {
                  return n.forceMount || i();
                },
                get children() {
                  return (0, a.createComponent)(
                    eR,
                    (0, a.mergeProps)({ as: "div" }, () => t.dataset(), o)
                  );
                },
              })
            );
          }
          function eV(e) {
            let t;
            let r = eB(),
              n = eA({ id: r.generateId("label") }, e),
              [o, i] = (0, a.splitProps)(n, ["ref"]),
              l = eD(
                () => t,
                () => "label"
              );
            return (
              (0, a.createEffect)(() =>
                (0, a.onCleanup)(r.registerLabel(i.id))
              ),
              (0, a.createComponent)(
                eR,
                (0, a.mergeProps)(
                  {
                    as: "label",
                    ref(e) {
                      let r = Q((e) => (t = e), o.ref);
                      "function" == typeof r && r(e);
                    },
                    get for() {
                      return (0, a.memo)(() => "label" === l())()
                        ? r.fieldId()
                        : void 0;
                    },
                  },
                  () => r.dataset(),
                  i
                )
              )
            );
          }
          function eH(e) {
            let [t, r] = (0, a.createSignal)(e.defaultValue?.()),
              n = (0, a.createMemo)(() => e.value?.() !== void 0),
              o = (0, a.createMemo)(() => (n() ? e.value?.() : t()));
            return [
              o,
              (t) => {
                (0, a.untrack)(() => {
                  let i = (function (e, ...t) {
                    return "function" == typeof e ? e(...t) : e;
                  })(t, o());
                  return Object.is(i, o()) || (n() || r(i), e.onChange?.(i)), i;
                });
              },
            ];
          }
          function eG(e) {
            let [t, r] = eH(e);
            return [() => t() ?? !1, r];
          }
          var e_ = Object.defineProperty,
            eQ = (e, t) => {
              for (var r in t) e_(e, r, { get: t[r], enumerable: !0 });
            },
            eW = (0, a.createContext)();
          function eX() {
            return (0, a.useContext)(eW);
          }
          function eZ(e, t) {
            return !!(
              t.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_PRECEDING
            );
          }
          function eY(e, t) {
            let r = (function (e) {
              let t = e.map((e, t) => [t, e]),
                r = !1;
              return (t.sort(([e, t], [n, o]) => {
                let i = t.ref(),
                  l = o.ref();
                return i !== l && i && l
                  ? eZ(i, l)
                    ? (e > n && (r = !0), -1)
                    : (e < n && (r = !0), 1)
                  : 0;
              }),
              r)
                ? t.map(([e, t]) => t)
                : e;
            })(e);
            e !== r && t(r);
          }
          var eJ = new Set([
              "Avst",
              "Arab",
              "Armi",
              "Syrc",
              "Samr",
              "Mand",
              "Thaa",
              "Mend",
              "Nkoo",
              "Adlm",
              "Rohg",
              "Hebr",
            ]),
            e0 = new Set([
              "ae",
              "ar",
              "arc",
              "bcc",
              "bqi",
              "ckb",
              "dv",
              "fa",
              "glk",
              "he",
              "ku",
              "mzn",
              "nqo",
              "pnb",
              "ps",
              "sd",
              "ug",
              "ur",
              "yi",
            ]);
          function e1() {
            let e =
              ("undefined" != typeof navigator &&
                (navigator.language || navigator.userLanguage)) ||
              "en-US";
            return {
              locale: e,
              direction: !(function (e) {
                if (Intl.Locale) {
                  let t = new Intl.Locale(e).maximize().script ?? "";
                  return eJ.has(t);
                }
                let t = e.split("-")[0];
                return e0.has(t);
              })(e)
                ? "ltr"
                : "rtl",
            };
          }
          var e2 = e1(),
            e3 = new Set();
          function e5() {
            for (let e of ((e2 = e1()), e3)) e(e2);
          }
          var e4 = (0, a.createContext)();
          function e6() {
            let e = (function () {
                let e = { locale: "en-US", direction: "ltr" },
                  [t, r] = (0, a.createSignal)(e2),
                  n = (0, a.createMemo)(() => (a.isServer ? e : t()));
                return (
                  (0, a.onMount)(() => {
                    0 === e3.size &&
                      window.addEventListener("languagechange", e5),
                      e3.add(r),
                      (0, a.onCleanup)(() => {
                        e3.delete(r),
                          0 === e3.size &&
                            window.removeEventListener("languagechange", e5);
                      });
                  }),
                  { locale: () => n().locale, direction: () => n().direction }
                );
              })(),
              t = (0, a.useContext)(e4);
            return t || e;
          }
          var e9 = new Map(),
            Selection = class e extends Set {
              anchorKey;
              currentKey;
              constructor(t, r, n) {
                super(t),
                  t instanceof e
                    ? ((this.anchorKey = r || t.anchorKey),
                      (this.currentKey = n || t.currentKey))
                    : ((this.anchorKey = r), (this.currentKey = n));
              }
            };
          function e8(e) {
            return eg() ||
              ep(/^iPhone/i) ||
              ep(/^iPad/i) ||
              (eg() && navigator.maxTouchPoints > 1)
              ? e.altKey
              : e.ctrlKey;
          }
          function e7(e) {
            return eg() ? e.metaKey : e.ctrlKey;
          }
          function te(e, t) {
            let r = () => f(e.selectionManager),
              n = () => f(e.key),
              o = () => f(e.shouldUseVirtualFocus),
              i = (e) => {
                "none" !== r().selectionMode() &&
                  ("single" === r().selectionMode()
                    ? r().isSelected(n()) && !r().disallowEmptySelection()
                      ? r().toggleSelection(n())
                      : r().replaceSelection(n())
                    : e?.shiftKey
                    ? r().extendSelection(n())
                    : "toggle" === r().selectionBehavior() ||
                      e7(e) ||
                      ("pointerType" in e && "touch" === e.pointerType)
                    ? r().toggleSelection(n())
                    : r().replaceSelection(n()));
              },
              l = () => f(e.disabled) || r().isDisabled(n()),
              s = () => !l() && r().canSelectItem(n()),
              u = null,
              c = (0, a.createMemo)(() => {
                if (!(o() || l())) return n() === r().focusedKey() ? 0 : -1;
              }),
              d = (0, a.createMemo)(() => (f(e.virtualized) ? void 0 : n()));
            return (
              (0, a.createEffect)(
                (0, a.on)(
                  [t, n, o, () => r().focusedKey(), () => r().isFocused()],
                  ([t, r, n, o, i]) => {
                    t &&
                      r === o &&
                      i &&
                      !n &&
                      document.activeElement !== t &&
                      (e.focus ? e.focus() : ey(t));
                  }
                )
              ),
              {
                isSelected: () => r().isSelected(n()),
                isDisabled: l,
                allowsSelection: s,
                tabIndex: c,
                dataKey: d,
                onPointerDown: (t) => {
                  s() &&
                    ((u = t.pointerType),
                    "mouse" !== t.pointerType ||
                      0 !== t.button ||
                      f(e.shouldSelectOnPressUp) ||
                      i(t));
                },
                onPointerUp: (t) => {
                  s() &&
                    "mouse" === t.pointerType &&
                    0 === t.button &&
                    f(e.shouldSelectOnPressUp) &&
                    f(e.allowsDifferentPressOrigin) &&
                    i(t);
                },
                onClick: (t) => {
                  s() &&
                    ((f(e.shouldSelectOnPressUp) &&
                      !f(e.allowsDifferentPressOrigin)) ||
                      "mouse" !== u) &&
                    i(t);
                },
                onKeyDown: (e) => {
                  s() &&
                    ["Enter", " "].includes(e.key) &&
                    (e8(e) ? r().toggleSelection(n()) : i(e));
                },
                onMouseDown: (e) => {
                  l() && e.preventDefault();
                },
                onFocus: (e) => {
                  let i = t();
                  !(o() || l()) &&
                    i &&
                    e.target === i &&
                    r().setFocusedKey(n());
                },
              }
            );
          }
          var tt = class {
              collection;
              state;
              constructor(e, t) {
                (this.collection = e), (this.state = t);
              }
              selectionMode() {
                return this.state.selectionMode();
              }
              disallowEmptySelection() {
                return this.state.disallowEmptySelection();
              }
              selectionBehavior() {
                return this.state.selectionBehavior();
              }
              setSelectionBehavior(e) {
                this.state.setSelectionBehavior(e);
              }
              isFocused() {
                return this.state.isFocused();
              }
              setFocused(e) {
                this.state.setFocused(e);
              }
              focusedKey() {
                return this.state.focusedKey();
              }
              setFocusedKey(e) {
                (null == e || this.collection().getItem(e)) &&
                  this.state.setFocusedKey(e);
              }
              selectedKeys() {
                return this.state.selectedKeys();
              }
              isSelected(e) {
                if ("none" === this.state.selectionMode()) return !1;
                let t = this.getKey(e);
                return null != t && this.state.selectedKeys().has(t);
              }
              isEmpty() {
                return 0 === this.state.selectedKeys().size;
              }
              isSelectAll() {
                if (this.isEmpty()) return !1;
                let e = this.state.selectedKeys();
                return this.getAllSelectableKeys().every((t) => e.has(t));
              }
              firstSelectedKey() {
                let e;
                for (let t of this.state.selectedKeys()) {
                  let r = this.collection().getItem(t),
                    n =
                      r?.index != null && e?.index != null && r.index < e.index;
                  (!e || n) && (e = r);
                }
                return e?.key;
              }
              lastSelectedKey() {
                let e;
                for (let t of this.state.selectedKeys()) {
                  let r = this.collection().getItem(t),
                    n =
                      r?.index != null && e?.index != null && r.index > e.index;
                  (!e || n) && (e = r);
                }
                return e?.key;
              }
              extendSelection(e) {
                if ("none" === this.selectionMode()) return;
                if ("single" === this.selectionMode()) {
                  this.replaceSelection(e);
                  return;
                }
                let t = this.getKey(e);
                if (null == t) return;
                let r = this.state.selectedKeys(),
                  n = r.anchorKey || t,
                  o = new Selection(r, n, t);
                for (let e of this.getKeyRange(n, r.currentKey || t))
                  o.delete(e);
                for (let e of this.getKeyRange(t, n))
                  this.canSelectItem(e) && o.add(e);
                this.state.setSelectedKeys(o);
              }
              getKeyRange(e, t) {
                let r = this.collection().getItem(e),
                  n = this.collection().getItem(t);
                return r && n
                  ? null != r.index && null != n.index && r.index <= n.index
                    ? this.getKeyRangeInternal(e, t)
                    : this.getKeyRangeInternal(t, e)
                  : [];
              }
              getKeyRangeInternal(e, t) {
                let r = [],
                  n = e;
                for (; null != n; ) {
                  let e = this.collection().getItem(n);
                  if ((e && "item" === e.type && r.push(n), n === t)) return r;
                  n = this.collection().getKeyAfter(n);
                }
                return [];
              }
              getKey(e) {
                let t = this.collection().getItem(e);
                return t ? (t && "item" === t.type ? t.key : null) : e;
              }
              toggleSelection(e) {
                if ("none" === this.selectionMode()) return;
                if ("single" === this.selectionMode() && !this.isSelected(e)) {
                  this.replaceSelection(e);
                  return;
                }
                let t = this.getKey(e);
                if (null == t) return;
                let r = new Selection(this.state.selectedKeys());
                r.has(t)
                  ? r.delete(t)
                  : this.canSelectItem(t) &&
                    (r.add(t), (r.anchorKey = t), (r.currentKey = t)),
                  (this.disallowEmptySelection() && 0 === r.size) ||
                    this.state.setSelectedKeys(r);
              }
              replaceSelection(e) {
                if ("none" === this.selectionMode()) return;
                let t = this.getKey(e);
                if (null == t) return;
                let r = this.canSelectItem(t)
                  ? new Selection([t], t, t)
                  : new Selection();
                this.state.setSelectedKeys(r);
              }
              setSelectedKeys(e) {
                if ("none" === this.selectionMode()) return;
                let t = new Selection();
                for (let r of e) {
                  let e = this.getKey(r);
                  if (
                    null != e &&
                    (t.add(e), "single" === this.selectionMode())
                  )
                    break;
                }
                this.state.setSelectedKeys(t);
              }
              selectAll() {
                "multiple" === this.selectionMode() &&
                  this.state.setSelectedKeys(
                    new Set(this.getAllSelectableKeys())
                  );
              }
              clearSelection() {
                let e = this.state.selectedKeys();
                !this.disallowEmptySelection() &&
                  e.size > 0 &&
                  this.state.setSelectedKeys(new Selection());
              }
              toggleSelectAll() {
                this.isSelectAll() ? this.clearSelection() : this.selectAll();
              }
              select(e, t) {
                "none" !== this.selectionMode() &&
                  ("single" === this.selectionMode()
                    ? this.isSelected(e) && !this.disallowEmptySelection()
                      ? this.toggleSelection(e)
                      : this.replaceSelection(e)
                    : "toggle" === this.selectionBehavior() ||
                      (t && "touch" === t.pointerType)
                    ? this.toggleSelection(e)
                    : this.replaceSelection(e));
              }
              isSelectionEqual(e) {
                if (e === this.state.selectedKeys()) return !0;
                let t = this.selectedKeys();
                if (e.size !== t.size) return !1;
                for (let r of e) if (!t.has(r)) return !1;
                for (let r of t) if (!e.has(r)) return !1;
                return !0;
              }
              canSelectItem(e) {
                if ("none" === this.state.selectionMode()) return !1;
                let t = this.collection().getItem(e);
                return null != t && !t.disabled;
              }
              isDisabled(e) {
                let t = this.collection().getItem(e);
                return !t || t.disabled;
              }
              getAllSelectableKeys() {
                let e = [];
                return (
                  ((t) => {
                    for (; null != t; ) {
                      if (this.canSelectItem(t)) {
                        let r = this.collection().getItem(t);
                        if (!r) continue;
                        "item" === r.type && e.push(t);
                      }
                      t = this.collection().getKeyAfter(t);
                    }
                  })(this.collection().getFirstKey()),
                  e
                );
              }
            },
            tr = class {
              keyMap = new Map();
              iterable;
              firstKey;
              lastKey;
              constructor(e) {
                let t;
                for (let t of ((this.iterable = e), e))
                  this.keyMap.set(t.key, t);
                if (0 === this.keyMap.size) return;
                let r = 0;
                for (let [e, n] of this.keyMap)
                  t
                    ? ((t.nextKey = e), (n.prevKey = t.key))
                    : ((this.firstKey = e), (n.prevKey = void 0)),
                    "item" === n.type && (n.index = r++),
                    ((t = n).nextKey = void 0);
                this.lastKey = t.key;
              }
              *[Symbol.iterator]() {
                yield* this.iterable;
              }
              getSize() {
                return this.keyMap.size;
              }
              getKeys() {
                return this.keyMap.keys();
              }
              getKeyBefore(e) {
                return this.keyMap.get(e)?.prevKey;
              }
              getKeyAfter(e) {
                return this.keyMap.get(e)?.nextKey;
              }
              getFirstKey() {
                return this.firstKey;
              }
              getLastKey() {
                return this.lastKey;
              }
              getItem(e) {
                return this.keyMap.get(e);
              }
              at(e) {
                let t = [...this.getKeys()];
                return this.getItem(t[e]);
              }
            },
            tn = (e) => ("function" == typeof e ? e() : e),
            to = (e) => {
              let t = (0, a.createMemo)(() => {
                  let t = tn(e.element);
                  if (t) return getComputedStyle(t);
                }),
                r = () => t()?.animationName ?? "none",
                [n, o] = (0, a.createSignal)(tn(e.show) ? "present" : "hidden"),
                i = "none";
              return (
                (0, a.createEffect)((n) => {
                  let l = tn(e.show);
                  return (
                    (0, a.untrack)(() => {
                      if (n === l) return l;
                      let e = i,
                        a = r();
                      l
                        ? o("present")
                        : "none" === a || t()?.display === "none"
                        ? o("hidden")
                        : !0 === n && e !== a
                        ? o("hiding")
                        : o("hidden");
                    }),
                    l
                  );
                }),
                (0, a.createEffect)(() => {
                  let t = tn(e.element);
                  if (!t) return;
                  let l = (e) => {
                      e.target === t && (i = r());
                    },
                    s = (e) => {
                      let i = r(),
                        l = i.includes(e.animationName);
                      e.target === t && l && "hiding" === n() && o("hidden");
                    };
                  t.addEventListener("animationstart", l),
                    t.addEventListener("animationcancel", s),
                    t.addEventListener("animationend", s),
                    (0, a.onCleanup)(() => {
                      t.removeEventListener("animationstart", l),
                        t.removeEventListener("animationcancel", s),
                        t.removeEventListener("animationend", s);
                    });
                }),
                {
                  present: () => "present" === n() || "hiding" === n(),
                  state: n,
                }
              );
            },
            ti = "data-kb-top-layer",
            tl = !1,
            ta = [];
          function ts(e) {
            return ta.findIndex((t) => t.node === e);
          }
          function tu() {
            return ta.filter((e) => e.isPointerBlocking);
          }
          function tc() {
            return tu().length > 0;
          }
          function td(e) {
            let t = ts([...tu()].slice(-1)[0]?.node);
            return ts(e) < t;
          }
          var tf = {
            layers: ta,
            isTopMostLayer: function (e) {
              return ta[ta.length - 1].node === e;
            },
            hasPointerBlockingLayer: tc,
            isBelowPointerBlockingLayer: td,
            addLayer: function (e) {
              ta.push(e);
            },
            removeLayer: function (e) {
              let t = ts(e);
              t < 0 || ta.splice(t, 1);
            },
            indexOf: ts,
            find: function (e) {
              return ta[ts(e)];
            },
            assignPointerEventToLayers: function () {
              for (let { node: e } of ta)
                e.style.pointerEvents = td(e) ? "none" : "auto";
            },
            disableBodyPointerEvents: function (e) {
              if (tc() && !tl) {
                let t = ec(e);
                (i = document.body.style.pointerEvents),
                  (t.body.style.pointerEvents = "none"),
                  (tl = !0);
              }
            },
            restoreBodyPointerEvents: function (e) {
              if (tc()) return;
              let t = ec(e);
              (t.body.style.pointerEvents = i),
                0 === t.body.style.length && t.body.removeAttribute("style"),
                (tl = !1);
            },
          };
          eQ({}, { Button: () => th, Root: () => tg });
          var tp = ["button", "color", "file", "image", "reset", "submit"];
          function tg(e) {
            let t;
            let r = eA({ type: "button" }, e),
              [n, o] = (0, a.splitProps)(r, ["ref", "type", "disabled"]),
              i = eD(
                () => t,
                () => "button"
              ),
              l = (0, a.createMemo)(() => {
                let e = i();
                return (
                  null != e &&
                  (function (e) {
                    let t = e.tagName.toLowerCase();
                    return (
                      "button" === t ||
                      ("input" === t && !!e.type && -1 !== tp.indexOf(e.type))
                    );
                  })({ tagName: e, type: n.type })
                );
              }),
              s = (0, a.createMemo)(() => "input" === i()),
              u = (0, a.createMemo)(
                () => "a" === i() && t?.getAttribute("href") != null
              );
            return (0, a.createComponent)(
              eR,
              (0, a.mergeProps)(
                {
                  as: "button",
                  ref(e) {
                    let r = Q((e) => (t = e), n.ref);
                    "function" == typeof r && r(e);
                  },
                  get type() {
                    return l() || s() ? n.type : void 0;
                  },
                  get role() {
                    return l() || u() ? void 0 : "button";
                  },
                  get tabIndex() {
                    return l() || u() || n.disabled ? void 0 : 0;
                  },
                  get disabled() {
                    return l() || s() ? n.disabled : void 0;
                  },
                  get "aria-disabled"() {
                    return (!(l() || s()) && !!n.disabled) || void 0;
                  },
                  get "data-disabled"() {
                    return n.disabled ? "" : void 0;
                  },
                },
                o
              )
            );
          }
          var th = tg,
            tm = ["top", "right", "bottom", "left"],
            ty = Math.min,
            tb = Math.max,
            tv = Math.round,
            tw = Math.floor,
            tx = (e) => ({ x: e, y: e }),
            tC = { left: "right", right: "left", bottom: "top", top: "bottom" },
            tS = { start: "end", end: "start" };
          function tk(e, t) {
            return "function" == typeof e ? e(t) : e;
          }
          function t$(e) {
            return e.split("-")[0];
          }
          function tE(e) {
            return e.split("-")[1];
          }
          function tM(e) {
            return "x" === e ? "y" : "x";
          }
          function tA(e) {
            return "y" === e ? "height" : "width";
          }
          function tq(e) {
            return ["top", "bottom"].includes(t$(e)) ? "y" : "x";
          }
          function tP(e) {
            return e.replace(/start|end/g, (e) => tS[e]);
          }
          function tT(e) {
            return e.replace(/left|right|bottom|top/g, (e) => tC[e]);
          }
          function tO(e) {
            return "number" != typeof e
              ? { top: 0, right: 0, bottom: 0, left: 0, ...e }
              : { top: e, right: e, bottom: e, left: e };
          }
          function tL(e) {
            let { x: t, y: r, width: n, height: o } = e;
            return {
              width: n,
              height: o,
              top: r,
              left: t,
              right: t + n,
              bottom: r + o,
              x: t,
              y: r,
            };
          }
          function tF(e, t, r) {
            let n,
              { reference: o, floating: i } = e,
              l = tq(t),
              a = tM(tq(t)),
              s = tA(a),
              u = t$(t),
              c = "y" === l,
              d = o.x + o.width / 2 - i.width / 2,
              f = o.y + o.height / 2 - i.height / 2,
              p = o[s] / 2 - i[s] / 2;
            switch (u) {
              case "top":
                n = { x: d, y: o.y - i.height };
                break;
              case "bottom":
                n = { x: d, y: o.y + o.height };
                break;
              case "right":
                n = { x: o.x + o.width, y: f };
                break;
              case "left":
                n = { x: o.x - i.width, y: f };
                break;
              default:
                n = { x: o.x, y: o.y };
            }
            switch (tE(t)) {
              case "start":
                n[a] -= p * (r && c ? -1 : 1);
                break;
              case "end":
                n[a] += p * (r && c ? -1 : 1);
            }
            return n;
          }
          var tI = async (e, t, r) => {
            let {
                placement: n = "bottom",
                strategy: o = "absolute",
                middleware: i = [],
                platform: l,
              } = r,
              a = i.filter(Boolean),
              s = await (null == l.isRTL ? void 0 : l.isRTL(t)),
              u = await l.getElementRects({
                reference: e,
                floating: t,
                strategy: o,
              }),
              { x: c, y: d } = tF(u, n, s),
              f = n,
              p = {},
              g = 0;
            for (let r = 0; r < a.length; r++) {
              let { name: i, fn: h } = a[r],
                {
                  x: m,
                  y: y,
                  data: b,
                  reset: v,
                } = await h({
                  x: c,
                  y: d,
                  initialPlacement: n,
                  placement: f,
                  strategy: o,
                  middlewareData: p,
                  rects: u,
                  platform: l,
                  elements: { reference: e, floating: t },
                });
              (c = null != m ? m : c),
                (d = null != y ? y : d),
                (p = { ...p, [i]: { ...p[i], ...b } }),
                v &&
                  g <= 50 &&
                  (g++,
                  "object" == typeof v &&
                    (v.placement && (f = v.placement),
                    v.rects &&
                      (u =
                        !0 === v.rects
                          ? await l.getElementRects({
                              reference: e,
                              floating: t,
                              strategy: o,
                            })
                          : v.rects),
                    ({ x: c, y: d } = tF(u, f, s))),
                  (r = -1));
            }
            return { x: c, y: d, placement: f, strategy: o, middlewareData: p };
          };
          async function tD(e, t) {
            var r;
            void 0 === t && (t = {});
            let {
                x: n,
                y: o,
                platform: i,
                rects: l,
                elements: a,
                strategy: s,
              } = e,
              {
                boundary: u = "clippingAncestors",
                rootBoundary: c = "viewport",
                elementContext: d = "floating",
                altBoundary: f = !1,
                padding: p = 0,
              } = tk(t, e),
              g = tO(p),
              h = a[f ? ("floating" === d ? "reference" : "floating") : d],
              m = tL(
                await i.getClippingRect({
                  element:
                    null ==
                      (r = await (null == i.isElement
                        ? void 0
                        : i.isElement(h))) || r
                      ? h
                      : h.contextElement ||
                        (await (null == i.getDocumentElement
                          ? void 0
                          : i.getDocumentElement(a.floating))),
                  boundary: u,
                  rootBoundary: c,
                  strategy: s,
                })
              ),
              y =
                "floating" === d
                  ? {
                      x: n,
                      y: o,
                      width: l.floating.width,
                      height: l.floating.height,
                    }
                  : l.reference,
              b = await (null == i.getOffsetParent
                ? void 0
                : i.getOffsetParent(a.floating)),
              v = ((await (null == i.isElement ? void 0 : i.isElement(b))) &&
                (await (null == i.getScale ? void 0 : i.getScale(b)))) || {
                x: 1,
                y: 1,
              },
              w = tL(
                i.convertOffsetParentRelativeRectToViewportRelativeRect
                  ? await i.convertOffsetParentRelativeRectToViewportRelativeRect(
                      { elements: a, rect: y, offsetParent: b, strategy: s }
                    )
                  : y
              );
            return {
              top: (m.top - w.top + g.top) / v.y,
              bottom: (w.bottom - m.bottom + g.bottom) / v.y,
              left: (m.left - w.left + g.left) / v.x,
              right: (w.right - m.right + g.right) / v.x,
            };
          }
          function tz(e, t) {
            return {
              top: e.top - t.height,
              right: e.right - t.width,
              bottom: e.bottom - t.height,
              left: e.left - t.width,
            };
          }
          function tR(e) {
            return tm.some((t) => e[t] >= 0);
          }
          async function tN(e, t) {
            let { placement: r, platform: n, elements: o } = e,
              i = await (null == n.isRTL ? void 0 : n.isRTL(o.floating)),
              l = t$(r),
              a = tE(r),
              s = "y" === tq(r),
              u = ["left", "top"].includes(l) ? -1 : 1,
              c = i && s ? -1 : 1,
              d = tk(t, e),
              {
                mainAxis: f,
                crossAxis: p,
                alignmentAxis: g,
              } = "number" == typeof d
                ? { mainAxis: d, crossAxis: 0, alignmentAxis: null }
                : { mainAxis: 0, crossAxis: 0, alignmentAxis: null, ...d };
            return (
              a && "number" == typeof g && (p = "end" === a ? -1 * g : g),
              s ? { x: p * c, y: f * u } : { x: f * u, y: p * c }
            );
          }
          function tK(e) {
            return tU(e) ? (e.nodeName || "").toLowerCase() : "#document";
          }
          function tB(e) {
            var t;
            return (
              (null == e || null == (t = e.ownerDocument)
                ? void 0
                : t.defaultView) || window
            );
          }
          function tj(e) {
            var t;
            return null ==
              (t = (tU(e) ? e.ownerDocument : e.document) || window.document)
              ? void 0
              : t.documentElement;
          }
          function tU(e) {
            return e instanceof Node || e instanceof tB(e).Node;
          }
          function tV(e) {
            return e instanceof Element || e instanceof tB(e).Element;
          }
          function tH(e) {
            return e instanceof HTMLElement || e instanceof tB(e).HTMLElement;
          }
          function tG(e) {
            return (
              "undefined" != typeof ShadowRoot &&
              (e instanceof ShadowRoot || e instanceof tB(e).ShadowRoot)
            );
          }
          function t_(e) {
            let { overflow: t, overflowX: r, overflowY: n, display: o } = tY(e);
            return (
              /auto|scroll|overlay|hidden|clip/.test(t + n + r) &&
              !["inline", "contents"].includes(o)
            );
          }
          function tQ(e) {
            return [":popover-open", ":modal"].some((t) => {
              try {
                return e.matches(t);
              } catch (e) {
                return !1;
              }
            });
          }
          function tW(e) {
            let t = tX(),
              r = tV(e) ? tY(e) : e;
            return (
              "none" !== r.transform ||
              "none" !== r.perspective ||
              (!!r.containerType && "normal" !== r.containerType) ||
              (!t && !!r.backdropFilter && "none" !== r.backdropFilter) ||
              (!t && !!r.filter && "none" !== r.filter) ||
              ["transform", "perspective", "filter"].some((e) =>
                (r.willChange || "").includes(e)
              ) ||
              ["paint", "layout", "strict", "content"].some((e) =>
                (r.contain || "").includes(e)
              )
            );
          }
          function tX() {
            return (
              "undefined" != typeof CSS &&
              !!CSS.supports &&
              CSS.supports("-webkit-backdrop-filter", "none")
            );
          }
          function tZ(e) {
            return ["html", "body", "#document"].includes(tK(e));
          }
          function tY(e) {
            return tB(e).getComputedStyle(e);
          }
          function tJ(e) {
            return tV(e)
              ? { scrollLeft: e.scrollLeft, scrollTop: e.scrollTop }
              : { scrollLeft: e.scrollX, scrollTop: e.scrollY };
          }
          function t0(e) {
            if ("html" === tK(e)) return e;
            let t =
              e.assignedSlot || e.parentNode || (tG(e) && e.host) || tj(e);
            return tG(t) ? t.host : t;
          }
          function t1(e, t, r) {
            var n;
            void 0 === t && (t = []), void 0 === r && (r = !0);
            let o = (function e(t) {
                let r = t0(t);
                return tZ(r)
                  ? t.ownerDocument
                    ? t.ownerDocument.body
                    : t.body
                  : tH(r) && t_(r)
                  ? r
                  : e(r);
              })(e),
              i = o === (null == (n = e.ownerDocument) ? void 0 : n.body),
              l = tB(o);
            return i
              ? t.concat(
                  l,
                  l.visualViewport || [],
                  t_(o) ? o : [],
                  l.frameElement && r ? t1(l.frameElement) : []
                )
              : t.concat(o, t1(o, [], r));
          }
          function t2(e) {
            let t = tY(e),
              r = parseFloat(t.width) || 0,
              n = parseFloat(t.height) || 0,
              o = tH(e),
              i = o ? e.offsetWidth : r,
              l = o ? e.offsetHeight : n,
              a = tv(r) !== i || tv(n) !== l;
            return a && ((r = i), (n = l)), { width: r, height: n, $: a };
          }
          function t3(e) {
            return tV(e) ? e : e.contextElement;
          }
          function t5(e) {
            let t = t3(e);
            if (!tH(t)) return tx(1);
            let r = t.getBoundingClientRect(),
              { width: n, height: o, $: i } = t2(t),
              l = (i ? tv(r.width) : r.width) / n,
              a = (i ? tv(r.height) : r.height) / o;
            return (
              (l && Number.isFinite(l)) || (l = 1),
              (a && Number.isFinite(a)) || (a = 1),
              { x: l, y: a }
            );
          }
          var t4 = tx(0);
          function t6(e) {
            let t = tB(e);
            return tX() && t.visualViewport
              ? {
                  x: t.visualViewport.offsetLeft,
                  y: t.visualViewport.offsetTop,
                }
              : t4;
          }
          function t9(e, t, r, n) {
            var o;
            void 0 === t && (t = !1), void 0 === r && (r = !1);
            let i = e.getBoundingClientRect(),
              l = t3(e),
              a = tx(1);
            t && (n ? tV(n) && (a = t5(n)) : (a = t5(e)));
            let s = (void 0 === (o = r) && (o = !1),
              n && (!o || n === tB(l)) && o)
                ? t6(l)
                : tx(0),
              u = (i.left + s.x) / a.x,
              c = (i.top + s.y) / a.y,
              d = i.width / a.x,
              f = i.height / a.y;
            if (l) {
              let e = tB(l),
                t = n && tV(n) ? tB(n) : n,
                r = e,
                o = r.frameElement;
              for (; o && n && t !== r; ) {
                let e = t5(o),
                  t = o.getBoundingClientRect(),
                  n = tY(o),
                  i = t.left + (o.clientLeft + parseFloat(n.paddingLeft)) * e.x,
                  l = t.top + (o.clientTop + parseFloat(n.paddingTop)) * e.y;
                (u *= e.x),
                  (c *= e.y),
                  (d *= e.x),
                  (f *= e.y),
                  (u += i),
                  (c += l),
                  (o = (r = tB(o)).frameElement);
              }
            }
            return tL({ width: d, height: f, x: u, y: c });
          }
          function t8(e) {
            return t9(tj(e)).left + tJ(e).scrollLeft;
          }
          function t7(e, t, r) {
            let n;
            if ("viewport" === t)
              n = (function (e, t) {
                let r = tB(e),
                  n = tj(e),
                  o = r.visualViewport,
                  i = n.clientWidth,
                  l = n.clientHeight,
                  a = 0,
                  s = 0;
                if (o) {
                  (i = o.width), (l = o.height);
                  let e = tX();
                  (!e || (e && "fixed" === t)) &&
                    ((a = o.offsetLeft), (s = o.offsetTop));
                }
                return { width: i, height: l, x: a, y: s };
              })(e, r);
            else if ("document" === t)
              n = (function (e) {
                let t = tj(e),
                  r = tJ(e),
                  n = e.ownerDocument.body,
                  o = tb(
                    t.scrollWidth,
                    t.clientWidth,
                    n.scrollWidth,
                    n.clientWidth
                  ),
                  i = tb(
                    t.scrollHeight,
                    t.clientHeight,
                    n.scrollHeight,
                    n.clientHeight
                  ),
                  l = -r.scrollLeft + t8(e),
                  a = -r.scrollTop;
                return (
                  "rtl" === tY(n).direction &&
                    (l += tb(t.clientWidth, n.clientWidth) - o),
                  { width: o, height: i, x: l, y: a }
                );
              })(tj(e));
            else if (tV(t))
              n = (function (e, t) {
                let r = t9(e, !0, "fixed" === t),
                  n = r.top + e.clientTop,
                  o = r.left + e.clientLeft,
                  i = tH(e) ? t5(e) : tx(1),
                  l = e.clientWidth * i.x,
                  a = e.clientHeight * i.y,
                  s = o * i.x,
                  u = n * i.y;
                return { width: l, height: a, x: s, y: u };
              })(t, r);
            else {
              let r = t6(e);
              n = { ...t, x: t.x - r.x, y: t.y - r.y };
            }
            return tL(n);
          }
          function re(e) {
            return "static" === tY(e).position;
          }
          function rt(e, t) {
            return tH(e) && "fixed" !== tY(e).position
              ? t
                ? t(e)
                : e.offsetParent
              : null;
          }
          function rr(e, t) {
            let r = tB(e);
            if (tQ(e)) return r;
            if (!tH(e)) {
              let t = t0(e);
              for (; t && !tZ(t); ) {
                if (tV(t) && !re(t)) return t;
                t = t0(t);
              }
              return r;
            }
            let n = rt(e, t);
            for (; n && ["table", "td", "th"].includes(tK(n)) && re(n); )
              n = rt(n, t);
            return n && tZ(n) && re(n) && !tW(n)
              ? r
              : n ||
                  (function (e) {
                    let t = t0(e);
                    for (; tH(t) && !tZ(t); ) {
                      if (tW(t)) return t;
                      if (tQ(t)) break;
                      t = t0(t);
                    }
                    return null;
                  })(e) ||
                  r;
          }
          var rn = async function (e) {
              let t = this.getOffsetParent || rr,
                r = this.getDimensions,
                n = await r(e.floating);
              return {
                reference: (function (e, t, r) {
                  let n = tH(t),
                    o = tj(t),
                    i = "fixed" === r,
                    l = t9(e, !0, i, t),
                    a = { scrollLeft: 0, scrollTop: 0 },
                    s = tx(0);
                  if (n || (!n && !i)) {
                    if ((("body" !== tK(t) || t_(o)) && (a = tJ(t)), n)) {
                      let e = t9(t, !0, i, t);
                      (s.x = e.x + t.clientLeft), (s.y = e.y + t.clientTop);
                    } else o && (s.x = t8(o));
                  }
                  let u = l.left + a.scrollLeft - s.x,
                    c = l.top + a.scrollTop - s.y;
                  return { x: u, y: c, width: l.width, height: l.height };
                })(e.reference, await t(e.floating), e.strategy),
                floating: { x: 0, y: 0, width: n.width, height: n.height },
              };
            },
            ro = {
              convertOffsetParentRelativeRectToViewportRelativeRect: function (
                e
              ) {
                let { elements: t, rect: r, offsetParent: n, strategy: o } = e,
                  i = "fixed" === o,
                  l = tj(n),
                  a = !!t && tQ(t.floating);
                if (n === l || (a && i)) return r;
                let s = { scrollLeft: 0, scrollTop: 0 },
                  u = tx(1),
                  c = tx(0),
                  d = tH(n);
                if (
                  (d || (!d && !i)) &&
                  (("body" !== tK(n) || t_(l)) && (s = tJ(n)), tH(n))
                ) {
                  let e = t9(n);
                  (u = t5(n)),
                    (c.x = e.x + n.clientLeft),
                    (c.y = e.y + n.clientTop);
                }
                return {
                  width: r.width * u.x,
                  height: r.height * u.y,
                  x: r.x * u.x - s.scrollLeft * u.x + c.x,
                  y: r.y * u.y - s.scrollTop * u.y + c.y,
                };
              },
              getDocumentElement: tj,
              getClippingRect: function (e) {
                let {
                    element: t,
                    boundary: r,
                    rootBoundary: n,
                    strategy: o,
                  } = e,
                  i =
                    "clippingAncestors" === r
                      ? tQ(t)
                        ? []
                        : (function (e, t) {
                            let r = t.get(e);
                            if (r) return r;
                            let n = t1(e, [], !1).filter(
                                (e) => tV(e) && "body" !== tK(e)
                              ),
                              o = null,
                              i = "fixed" === tY(e).position,
                              l = i ? t0(e) : e;
                            for (; tV(l) && !tZ(l); ) {
                              let t = tY(l),
                                r = tW(l);
                              r || "fixed" !== t.position || (o = null);
                              let a = i
                                ? !r && !o
                                : (!r &&
                                    "static" === t.position &&
                                    !!o &&
                                    ["absolute", "fixed"].includes(
                                      o.position
                                    )) ||
                                  (t_(l) &&
                                    !r &&
                                    (function e(t, r) {
                                      let n = t0(t);
                                      return (
                                        !(n === r || !tV(n) || tZ(n)) &&
                                        ("fixed" === tY(n).position || e(n, r))
                                      );
                                    })(e, l));
                              a ? (n = n.filter((e) => e !== l)) : (o = t),
                                (l = t0(l));
                            }
                            return t.set(e, n), n;
                          })(t, this._c)
                      : [].concat(r),
                  l = [...i, n],
                  a = l[0],
                  s = l.reduce((e, r) => {
                    let n = t7(t, r, o);
                    return (
                      (e.top = tb(n.top, e.top)),
                      (e.right = ty(n.right, e.right)),
                      (e.bottom = ty(n.bottom, e.bottom)),
                      (e.left = tb(n.left, e.left)),
                      e
                    );
                  }, t7(t, a, o));
                return {
                  width: s.right - s.left,
                  height: s.bottom - s.top,
                  x: s.left,
                  y: s.top,
                };
              },
              getOffsetParent: rr,
              getElementRects: rn,
              getClientRects: function (e) {
                return Array.from(e.getClientRects());
              },
              getDimensions: function (e) {
                let { width: t, height: r } = t2(e);
                return { width: t, height: r };
              },
              getScale: t5,
              isElement: tV,
              isRTL: function (e) {
                return "rtl" === tY(e).direction;
              },
            },
            ri = (e) => ({
              name: "arrow",
              options: e,
              async fn(t) {
                let {
                    x: r,
                    y: n,
                    placement: o,
                    rects: i,
                    platform: l,
                    elements: a,
                    middlewareData: s,
                  } = t,
                  { element: u, padding: c = 0 } = tk(e, t) || {};
                if (null == u) return {};
                let d = tO(c),
                  f = { x: r, y: n },
                  p = tM(tq(o)),
                  g = tA(p),
                  h = await l.getDimensions(u),
                  m = "y" === p,
                  y = m ? "clientHeight" : "clientWidth",
                  b = i.reference[g] + i.reference[p] - f[p] - i.floating[g],
                  v = f[p] - i.reference[p],
                  w = await (null == l.getOffsetParent
                    ? void 0
                    : l.getOffsetParent(u)),
                  x = w ? w[y] : 0;
                (x &&
                  (await (null == l.isElement ? void 0 : l.isElement(w)))) ||
                  (x = a.floating[y] || i.floating[g]);
                let C = x / 2 - h[g] / 2 - 1,
                  S = ty(d[m ? "top" : "left"], C),
                  k = ty(d[m ? "bottom" : "right"], C),
                  $ = x - h[g] - k,
                  E = x / 2 - h[g] / 2 + (b / 2 - v / 2),
                  M = tb(S, ty(E, $)),
                  A =
                    !s.arrow &&
                    null != tE(o) &&
                    E !== M &&
                    i.reference[g] / 2 - (E < S ? S : k) - h[g] / 2 < 0,
                  q = A ? (E < S ? E - S : E - $) : 0;
                return {
                  [p]: f[p] + q,
                  data: {
                    [p]: M,
                    centerOffset: E - M - q,
                    ...(A && { alignmentOffset: q }),
                  },
                  reset: A,
                };
              },
            }),
            rl = (e, t, r) => {
              let n = new Map(),
                o = { platform: ro, ...r },
                i = { ...o.platform, _c: n };
              return tI(e, t, { ...o, platform: i });
            },
            ra = (0, a.createContext)();
          function rs() {
            let e = (0, a.useContext)(ra);
            if (void 0 === e)
              throw Error(
                "[kobalte]: `usePopperContext` must be used within a `Popper` component"
              );
            return e;
          }
          var ru = (0, a.template)(
              '<svg display="block" viewBox="0 0 30 30" style="transform:scale(1.02)"><g><path fill="none" d="M23,27.8c1.1,1.2,3.4,2.2,5,2.2h2H0h2c1.7,0,3.9-1,5-2.2l6.6-7.2c0.7-0.8,2-0.8,2.7,0L23,27.8L23,27.8z"></path><path stroke="none" d="M23,27.8c1.1,1.2,3.4,2.2,5,2.2h2H0h2c1.7,0,3.9-1,5-2.2l6.6-7.2c0.7-0.8,2-0.8,2.7,0L23,27.8L23,27.8z">'
            ),
            rc = { top: 180, right: -90, bottom: 0, left: 90 };
          function rd(e) {
            let t = rs(),
              r = eA({ size: 30 }, e),
              [n, o] = (0, a.splitProps)(r, ["ref", "style", "size"]),
              i = () => t.currentPlacement().split("-")[0],
              l = (function (e) {
                let [t, r] = (0, a.createSignal)();
                return (
                  (0, a.createEffect)(() => {
                    let t = e();
                    t && r((ec(t).defaultView || window).getComputedStyle(t));
                  }),
                  t
                );
              })(t.contentRef),
              s = () => l()?.getPropertyValue("background-color") || "none",
              u = () => l()?.getPropertyValue(`border-${i()}-color`) || "none",
              c = () => l()?.getPropertyValue(`border-${i()}-width`) || "0px",
              d = () => 2 * Number.parseInt(c()) * (30 / n.size),
              f = () => `rotate(${rc[i()]} 15 15) translate(0 2)`;
            return (0, a.createComponent)(
              eR,
              (0, a.mergeProps)(
                {
                  as: "div",
                  ref(e) {
                    let r = Q(t.setArrowRef, n.ref);
                    "function" == typeof r && r(e);
                  },
                  "aria-hidden": "true",
                  get style() {
                    return eo(
                      {
                        position: "absolute",
                        "font-size": `${n.size}px`,
                        width: "1em",
                        height: "1em",
                        "pointer-events": "none",
                        fill: s(),
                        stroke: u(),
                        "stroke-width": d(),
                      },
                      n.style
                    );
                  },
                },
                o,
                {
                  get children() {
                    let e = ru(),
                      t = e.firstChild;
                    return (
                      (0, a.createRenderEffect)(() =>
                        (0, a.setAttribute)(t, "transform", f())
                      ),
                      e
                    );
                  },
                }
              )
            );
          }
          function rf(e) {
            let { x: t = 0, y: r = 0, width: n = 0, height: o = 0 } = e ?? {};
            if ("function" == typeof DOMRect) return new DOMRect(t, r, n, o);
            let i = {
              x: t,
              y: r,
              width: n,
              height: o,
              top: r,
              right: t + n,
              bottom: r + o,
              left: t,
            };
            return { ...i, toJSON: () => i };
          }
          function rp(e) {
            return /^(?:top|bottom|left|right)(?:-(?:start|end))?$/.test(e);
          }
          var rg = {
              top: "bottom",
              right: "left",
              bottom: "top",
              left: "right",
            },
            rh = Object.assign(
              function (e) {
                let t = eA(
                    {
                      getAnchorRect: (e) => e?.getBoundingClientRect(),
                      placement: "bottom",
                      gutter: 0,
                      shift: 0,
                      flip: !0,
                      slide: !0,
                      overlap: !1,
                      sameWidth: !1,
                      fitViewport: !1,
                      hideWhenDetached: !1,
                      detachedPadding: 0,
                      arrowPadding: 4,
                      overflowPadding: 8,
                    },
                    e
                  ),
                  [r, n] = (0, a.createSignal)(),
                  [o, i] = (0, a.createSignal)(),
                  [l, s] = (0, a.createSignal)(t.placement),
                  u = () => {
                    var e, r;
                    return (
                      (e = t.anchorRef?.()),
                      (r = t.getAnchorRect),
                      {
                        contextElement: e,
                        getBoundingClientRect: () => {
                          let t = r(e);
                          return t
                            ? rf(t)
                            : e
                            ? e.getBoundingClientRect()
                            : rf();
                        },
                      }
                    );
                  },
                  { direction: c } = e6();
                async function d() {
                  var e, n, i, l, a;
                  let d;
                  let f = u(),
                    p = r(),
                    g = o();
                  if (!f || !p) return;
                  let h = (g?.clientHeight || 0) / 2,
                    m =
                      "number" == typeof t.gutter
                        ? t.gutter + h
                        : t.gutter ?? h;
                  p.style.setProperty(
                    "--kb-popper-content-overflow-padding",
                    `${t.overflowPadding}px`
                  ),
                    f.getBoundingClientRect();
                  let y = [
                    (void 0 ===
                      (e = ({ placement: e }) => {
                        let r = !!e.split("-")[1];
                        return {
                          mainAxis: m,
                          crossAxis: r ? void 0 : t.shift,
                          alignmentAxis: t.shift,
                        };
                      }) && (e = 0),
                    {
                      name: "offset",
                      options: e,
                      async fn(t) {
                        var r, n;
                        let { x: o, y: i, placement: l, middlewareData: a } = t,
                          s = await tN(t, e);
                        return l ===
                          (null == (r = a.offset) ? void 0 : r.placement) &&
                          null != (n = a.arrow) &&
                          n.alignmentOffset
                          ? {}
                          : {
                              x: o + s.x,
                              y: i + s.y,
                              data: { ...s, placement: l },
                            };
                      },
                    }),
                  ];
                  if (!1 !== t.flip) {
                    let e =
                      "string" == typeof t.flip ? t.flip.split(" ") : void 0;
                    if (void 0 !== e && !e.every(rp))
                      throw Error(
                        "`flip` expects a spaced-delimited list of placements"
                      );
                    y.push({
                      name: "flip",
                      options: (n = {
                        padding: t.overflowPadding,
                        fallbackPlacements: e,
                      }),
                      async fn(e) {
                        var t, r, o, i, l;
                        let {
                            placement: a,
                            middlewareData: s,
                            rects: u,
                            initialPlacement: c,
                            platform: d,
                            elements: f,
                          } = e,
                          {
                            mainAxis: p = !0,
                            crossAxis: g = !0,
                            fallbackPlacements: h,
                            fallbackStrategy: m = "bestFit",
                            fallbackAxisSideDirection: y = "none",
                            flipAlignment: b = !0,
                            ...v
                          } = tk(n, e);
                        if (null != (t = s.arrow) && t.alignmentOffset)
                          return {};
                        let w = t$(a),
                          x = tq(c),
                          C = t$(c) === c,
                          S = await (null == d.isRTL
                            ? void 0
                            : d.isRTL(f.floating)),
                          k =
                            h ||
                            (C || !b
                              ? [tT(c)]
                              : (function (e) {
                                  let t = tT(e);
                                  return [tP(e), t, tP(t)];
                                })(c)),
                          $ = "none" !== y;
                        !h &&
                          $ &&
                          k.push(
                            ...(function (e, t, r, n) {
                              let o = tE(e),
                                i = (function (e, t, r) {
                                  let n = ["left", "right"],
                                    o = ["right", "left"];
                                  switch (e) {
                                    case "top":
                                    case "bottom":
                                      if (r) return t ? o : n;
                                      return t ? n : o;
                                    case "left":
                                    case "right":
                                      return t
                                        ? ["top", "bottom"]
                                        : ["bottom", "top"];
                                    default:
                                      return [];
                                  }
                                })(t$(e), "start" === r, n);
                              return (
                                o &&
                                  ((i = i.map((e) => e + "-" + o)),
                                  t && (i = i.concat(i.map(tP)))),
                                i
                              );
                            })(c, b, y, S)
                          );
                        let E = [c, ...k],
                          M = await tD(e, v),
                          A = [],
                          q =
                            (null == (r = s.flip) ? void 0 : r.overflows) || [];
                        if ((p && A.push(M[w]), g)) {
                          let e = (function (e, t, r) {
                            void 0 === r && (r = !1);
                            let n = tE(e),
                              o = tM(tq(e)),
                              i = tA(o),
                              l =
                                "x" === o
                                  ? n === (r ? "end" : "start")
                                    ? "right"
                                    : "left"
                                  : "start" === n
                                  ? "bottom"
                                  : "top";
                            return (
                              t.reference[i] > t.floating[i] && (l = tT(l)),
                              [l, tT(l)]
                            );
                          })(a, u, S);
                          A.push(M[e[0]], M[e[1]]);
                        }
                        if (
                          ((q = [...q, { placement: a, overflows: A }]),
                          !A.every((e) => e <= 0))
                        ) {
                          let e =
                              ((null == (o = s.flip) ? void 0 : o.index) || 0) +
                              1,
                            t = E[e];
                          if (t)
                            return {
                              data: { index: e, overflows: q },
                              reset: { placement: t },
                            };
                          let r =
                            null ==
                            (i = q
                              .filter((e) => e.overflows[0] <= 0)
                              .sort(
                                (e, t) => e.overflows[1] - t.overflows[1]
                              )[0])
                              ? void 0
                              : i.placement;
                          if (!r)
                            switch (m) {
                              case "bestFit": {
                                let e =
                                  null ==
                                  (l = q
                                    .filter((e) => {
                                      if ($) {
                                        let t = tq(e.placement);
                                        return t === x || "y" === t;
                                      }
                                      return !0;
                                    })
                                    .map((e) => [
                                      e.placement,
                                      e.overflows
                                        .filter((e) => e > 0)
                                        .reduce((e, t) => e + t, 0),
                                    ])
                                    .sort((e, t) => e[1] - t[1])[0])
                                    ? void 0
                                    : l[0];
                                e && (r = e);
                                break;
                              }
                              case "initialPlacement":
                                r = c;
                            }
                          if (a !== r) return { reset: { placement: r } };
                        }
                        return {};
                      },
                    });
                  }
                  (t.slide || t.overlap) &&
                    y.push({
                      name: "shift",
                      options: (i = {
                        mainAxis: t.slide,
                        crossAxis: t.overlap,
                        padding: t.overflowPadding,
                      }),
                      async fn(e) {
                        let { x: t, y: r, placement: n } = e,
                          {
                            mainAxis: o = !0,
                            crossAxis: l = !1,
                            limiter: a = {
                              fn: (e) => {
                                let { x: t, y: r } = e;
                                return { x: t, y: r };
                              },
                            },
                            ...s
                          } = tk(i, e),
                          u = { x: t, y: r },
                          c = await tD(e, s),
                          d = tq(t$(n)),
                          f = tM(d),
                          p = u[f],
                          g = u[d];
                        if (o) {
                          let e = "y" === f ? "top" : "left",
                            t = "y" === f ? "bottom" : "right",
                            r = p + c[e],
                            n = p - c[t];
                          p = tb(r, ty(p, n));
                        }
                        if (l) {
                          let e = "y" === d ? "top" : "left",
                            t = "y" === d ? "bottom" : "right",
                            r = g + c[e],
                            n = g - c[t];
                          g = tb(r, ty(g, n));
                        }
                        let h = a.fn({ ...e, [f]: p, [d]: g });
                        return { ...h, data: { x: h.x - t, y: h.y - r } };
                      },
                    }),
                    y.push({
                      name: "size",
                      options: (l = {
                        padding: t.overflowPadding,
                        apply({
                          availableWidth: e,
                          availableHeight: r,
                          rects: n,
                        }) {
                          let o = Math.round(n.reference.width);
                          (e = Math.floor(e)),
                            (r = Math.floor(r)),
                            p.style.setProperty(
                              "--kb-popper-anchor-width",
                              `${o}px`
                            ),
                            p.style.setProperty(
                              "--kb-popper-content-available-width",
                              `${e}px`
                            ),
                            p.style.setProperty(
                              "--kb-popper-content-available-height",
                              `${r}px`
                            ),
                            t.sameWidth && (p.style.width = `${o}px`),
                            t.fitViewport &&
                              ((p.style.maxWidth = `${e}px`),
                              (p.style.maxHeight = `${r}px`));
                        },
                      }),
                      async fn(e) {
                        let t, r;
                        let {
                            placement: n,
                            rects: o,
                            platform: i,
                            elements: a,
                          } = e,
                          { apply: s = () => {}, ...u } = tk(l, e),
                          c = await tD(e, u),
                          d = t$(n),
                          f = tE(n),
                          p = "y" === tq(n),
                          { width: g, height: h } = o.floating;
                        "top" === d || "bottom" === d
                          ? ((t = d),
                            (r =
                              f ===
                              ((await (null == i.isRTL
                                ? void 0
                                : i.isRTL(a.floating)))
                                ? "start"
                                : "end")
                                ? "left"
                                : "right"))
                          : ((r = d), (t = "end" === f ? "top" : "bottom"));
                        let m = h - c.top - c.bottom,
                          y = g - c.left - c.right,
                          b = ty(h - c[t], m),
                          v = ty(g - c[r], y),
                          w = !e.middlewareData.shift,
                          x = b,
                          C = v;
                        if (
                          (p
                            ? (C = f || w ? ty(v, y) : y)
                            : (x = f || w ? ty(b, m) : m),
                          w && !f)
                        ) {
                          let e = tb(c.left, 0),
                            t = tb(c.right, 0),
                            r = tb(c.top, 0),
                            n = tb(c.bottom, 0);
                          p
                            ? (C =
                                g -
                                2 *
                                  (0 !== e || 0 !== t
                                    ? e + t
                                    : tb(c.left, c.right)))
                            : (x =
                                h -
                                2 *
                                  (0 !== r || 0 !== n
                                    ? r + n
                                    : tb(c.top, c.bottom)));
                        }
                        await s({
                          ...e,
                          availableWidth: C,
                          availableHeight: x,
                        });
                        let S = await i.getDimensions(a.floating);
                        return g !== S.width || h !== S.height
                          ? { reset: { rects: !0 } }
                          : {};
                      },
                    }),
                    t.hideWhenDetached &&
                      y.push({
                        name: "hide",
                        options: (a = { padding: t.detachedPadding }),
                        async fn(e) {
                          let { rects: t } = e,
                            { strategy: r = "referenceHidden", ...n } = tk(
                              a,
                              e
                            );
                          switch (r) {
                            case "referenceHidden": {
                              let r = await tD(e, {
                                  ...n,
                                  elementContext: "reference",
                                }),
                                o = tz(r, t.reference);
                              return {
                                data: {
                                  referenceHiddenOffsets: o,
                                  referenceHidden: tR(o),
                                },
                              };
                            }
                            case "escaped": {
                              let r = await tD(e, { ...n, altBoundary: !0 }),
                                o = tz(r, t.floating);
                              return {
                                data: { escapedOffsets: o, escaped: tR(o) },
                              };
                            }
                            default:
                              return {};
                          }
                        },
                      }),
                    g && y.push(ri({ element: g, padding: t.arrowPadding }));
                  let b = await rl(f, p, {
                    placement: t.placement,
                    strategy: "absolute",
                    middleware: y,
                    platform: { ...ro, isRTL: () => "rtl" === c() },
                  });
                  if (
                    (s(b.placement),
                    t.onCurrentPlacementChange?.(b.placement),
                    !p)
                  )
                    return;
                  p.style.setProperty(
                    "--kb-popper-content-transform-origin",
                    (function (e, t) {
                      let [r, n] = e.split("-"),
                        o = rg[r];
                      return n
                        ? "left" === r || "right" === r
                          ? `${o} ${"start" === n ? "top" : "bottom"}`
                          : "start" === n
                          ? `${o} ${"rtl" === t ? "right" : "left"}`
                          : `${o} ${"rtl" === t ? "left" : "right"}`
                        : `${o} center`;
                    })(b.placement, c())
                  );
                  let v = Math.round(b.x),
                    w = Math.round(b.y);
                  if (
                    (t.hideWhenDetached &&
                      (d = b.middlewareData.hide?.referenceHidden
                        ? "hidden"
                        : "visible"),
                    Object.assign(p.style, {
                      top: "0",
                      left: "0",
                      transform: `translate3d(${v}px, ${w}px, 0)`,
                      visibility: d,
                    }),
                    g && b.middlewareData.arrow)
                  ) {
                    let { x: e, y: t } = b.middlewareData.arrow,
                      r = b.placement.split("-")[0];
                    Object.assign(g.style, {
                      left: null != e ? `${e}px` : "",
                      top: null != t ? `${t}px` : "",
                      [r]: "100%",
                    });
                  }
                }
                return (
                  (0, a.createEffect)(() => {
                    let e = u(),
                      t = r();
                    if (!e || !t) return;
                    let n = (function (e, t, r, n) {
                      let o;
                      void 0 === n && (n = {});
                      let {
                          ancestorScroll: i = !0,
                          ancestorResize: l = !0,
                          elementResize: a = "function" ==
                            typeof ResizeObserver,
                          layoutShift: s = "function" ==
                            typeof IntersectionObserver,
                          animationFrame: u = !1,
                        } = n,
                        c = t3(e),
                        d = i || l ? [...(c ? t1(c) : []), ...t1(t)] : [];
                      d.forEach((e) => {
                        i && e.addEventListener("scroll", r, { passive: !0 }),
                          l && e.addEventListener("resize", r);
                      });
                      let f =
                          c && s
                            ? (function (e, t) {
                                let r,
                                  n = null,
                                  o = tj(e);
                                function i() {
                                  var e;
                                  clearTimeout(r),
                                    null == (e = n) || e.disconnect(),
                                    (n = null);
                                }
                                return (
                                  (function l(a, s) {
                                    void 0 === a && (a = !1),
                                      void 0 === s && (s = 1),
                                      i();
                                    let {
                                      left: u,
                                      top: c,
                                      width: d,
                                      height: f,
                                    } = e.getBoundingClientRect();
                                    if ((a || t(), !d || !f)) return;
                                    let p = tw(c),
                                      g = tw(o.clientWidth - (u + d)),
                                      h = tw(o.clientHeight - (c + f)),
                                      m = tw(u),
                                      y = {
                                        rootMargin:
                                          -p +
                                          "px " +
                                          -g +
                                          "px " +
                                          -h +
                                          "px " +
                                          -m +
                                          "px",
                                        threshold: tb(0, ty(1, s)) || 1,
                                      },
                                      b = !0;
                                    function v(e) {
                                      let t = e[0].intersectionRatio;
                                      if (t !== s) {
                                        if (!b) return l();
                                        t
                                          ? l(!1, t)
                                          : (r = setTimeout(() => {
                                              l(!1, 1e-7);
                                            }, 1e3));
                                      }
                                      b = !1;
                                    }
                                    try {
                                      n = new IntersectionObserver(v, {
                                        ...y,
                                        root: o.ownerDocument,
                                      });
                                    } catch (e) {
                                      n = new IntersectionObserver(v, y);
                                    }
                                    n.observe(e);
                                  })(!0),
                                  i
                                );
                              })(c, r)
                            : null,
                        p = -1,
                        g = null;
                      a &&
                        ((g = new ResizeObserver((e) => {
                          let [n] = e;
                          n &&
                            n.target === c &&
                            g &&
                            (g.unobserve(t),
                            cancelAnimationFrame(p),
                            (p = requestAnimationFrame(() => {
                              var e;
                              null == (e = g) || e.observe(t);
                            }))),
                            r();
                        })),
                        c && !u && g.observe(c),
                        g.observe(t));
                      let h = u ? t9(e) : null;
                      return (
                        u &&
                          (function t() {
                            let n = t9(e);
                            h &&
                              (n.x !== h.x ||
                                n.y !== h.y ||
                                n.width !== h.width ||
                                n.height !== h.height) &&
                              r(),
                              (h = n),
                              (o = requestAnimationFrame(t));
                          })(),
                        r(),
                        () => {
                          var e;
                          d.forEach((e) => {
                            i && e.removeEventListener("scroll", r),
                              l && e.removeEventListener("resize", r);
                          }),
                            null == f || f(),
                            null == (e = g) || e.disconnect(),
                            (g = null),
                            u && cancelAnimationFrame(o);
                        }
                      );
                    })(e, t, d, {
                      elementResize: "function" == typeof ResizeObserver,
                    });
                    (0, a.onCleanup)(n);
                  }),
                  (0, a.createEffect)(() => {
                    let e = r(),
                      n = t.contentRef?.();
                    e &&
                      n &&
                      queueMicrotask(() => {
                        e.style.zIndex = getComputedStyle(n).zIndex;
                      });
                  }),
                  (0, a.createComponent)(ra.Provider, {
                    value: {
                      currentPlacement: l,
                      contentRef: () => t.contentRef?.(),
                      setPositionerRef: n,
                      setArrowRef: i,
                    },
                    get children() {
                      return t.children;
                    },
                  })
                );
              },
              {
                Arrow: rd,
                Context: ra,
                usePopperContext: rs,
                Positioner: function (e) {
                  let t = rs(),
                    [r, n] = (0, a.splitProps)(e, ["ref", "style"]);
                  return (0, a.createComponent)(
                    eR,
                    (0, a.mergeProps)(
                      {
                        as: "div",
                        ref(e) {
                          let n = Q(t.setPositionerRef, r.ref);
                          "function" == typeof n && n(e);
                        },
                        "data-popper-positioner": "",
                        get style() {
                          return eo(
                            {
                              position: "absolute",
                              top: 0,
                              left: 0,
                              "min-width": "max-content",
                            },
                            r.style
                          );
                        },
                      },
                      n
                    )
                  );
                },
              }
            ),
            rm = "interactOutside.pointerDownOutside",
            ry = "interactOutside.focusOutside",
            rb = (0, a.createContext)();
          function rv(e) {
            let t;
            let r = (0, a.useContext)(rb),
              [n, o] = (0, a.splitProps)(e, [
                "ref",
                "disableOutsidePointerEvents",
                "excludedElements",
                "onEscapeKeyDown",
                "onPointerDownOutside",
                "onFocusOutside",
                "onInteractOutside",
                "onDismiss",
                "bypassTopMostLayerCheck",
              ]),
              i = new Set([]);
            return (
              (function (e, t) {
                let r;
                let n = eM,
                  o = () => ec(t()),
                  i = (t) => e.onPointerDownOutside?.(t),
                  l = (t) => e.onFocusOutside?.(t),
                  s = (t) => e.onInteractOutside?.(t),
                  u = (r) => {
                    let n = r.target;
                    return (
                      !(
                        !(n instanceof HTMLElement) ||
                        n.closest(`[${ti}]`) ||
                        !es(o(), n) ||
                        es(t(), n)
                      ) && !e.shouldExcludeElement?.(n)
                    );
                  },
                  c = (e) => {
                    function r() {
                      let r = t(),
                        n = e.target;
                      if (!r || !n || !u(e)) return;
                      let o = em([i, s]);
                      n.addEventListener(rm, o, { once: !0 });
                      let l = new CustomEvent(rm, {
                        bubbles: !1,
                        cancelable: !0,
                        detail: {
                          originalEvent: e,
                          isContextMenu:
                            2 === e.button ||
                            ((eg()
                              ? e.metaKey && !e.ctrlKey
                              : e.ctrlKey && !e.metaKey) &&
                              0 === e.button),
                        },
                      });
                      n.dispatchEvent(l);
                    }
                    "touch" === e.pointerType
                      ? (o().removeEventListener("click", r),
                        (n = r),
                        o().addEventListener("click", r, { once: !0 }))
                      : r();
                  },
                  d = (e) => {
                    let r = t(),
                      n = e.target;
                    if (!r || !n || !u(e)) return;
                    let o = em([l, s]);
                    n.addEventListener(ry, o, { once: !0 });
                    let i = new CustomEvent(ry, {
                      bubbles: !1,
                      cancelable: !0,
                      detail: { originalEvent: e, isContextMenu: !1 },
                    });
                    n.dispatchEvent(i);
                  };
                (0, a.createEffect)(() => {
                  !a.isServer &&
                    (f(e.isDisabled) ||
                      ((r = window.setTimeout(() => {
                        o().addEventListener("pointerdown", c, !0);
                      }, 0)),
                      o().addEventListener("focusin", d, !0),
                      (0, a.onCleanup)(() => {
                        window.clearTimeout(r),
                          o().removeEventListener("click", n),
                          o().removeEventListener("pointerdown", c, !0),
                          o().removeEventListener("focusin", d, !0);
                      })));
                });
              })(
                {
                  shouldExcludeElement: (e) =>
                    !!t &&
                    (n.excludedElements?.some((t) => es(t(), e)) ||
                      [...i].some((t) => es(t, e))),
                  onPointerDownOutside: (e) => {
                    !(!t || tf.isBelowPointerBlockingLayer(t)) &&
                      (n.bypassTopMostLayerCheck || tf.isTopMostLayer(t)) &&
                      (n.onPointerDownOutside?.(e),
                      n.onInteractOutside?.(e),
                      e.defaultPrevented || n.onDismiss?.());
                  },
                  onFocusOutside: (e) => {
                    n.onFocusOutside?.(e),
                      n.onInteractOutside?.(e),
                      e.defaultPrevented || n.onDismiss?.();
                  },
                },
                () => t
              ),
              (function (e) {
                let t = (t) => {
                  t.key === ef.Escape && e.onEscapeKeyDown?.(t);
                };
                (0, a.createEffect)(() => {
                  if (a.isServer || f(e.isDisabled)) return;
                  let r = e.ownerDocument?.() ?? ec();
                  r.addEventListener("keydown", t),
                    (0, a.onCleanup)(() => {
                      r.removeEventListener("keydown", t);
                    });
                });
              })({
                ownerDocument: () => ec(t),
                onEscapeKeyDown: (e) => {
                  t &&
                    tf.isTopMostLayer(t) &&
                    (n.onEscapeKeyDown?.(e),
                    !e.defaultPrevented &&
                      n.onDismiss &&
                      (e.preventDefault(), n.onDismiss()));
                },
              }),
              (0, a.onMount)(() => {
                if (!t) return;
                tf.addLayer({
                  node: t,
                  isPointerBlocking: n.disableOutsidePointerEvents,
                  dismiss: n.onDismiss,
                });
                let e = r?.registerNestedLayer(t);
                tf.assignPointerEventToLayers(),
                  tf.disableBodyPointerEvents(t),
                  (0, a.onCleanup)(() => {
                    t &&
                      (tf.removeLayer(t),
                      e?.(),
                      tf.assignPointerEventToLayers(),
                      tf.restoreBodyPointerEvents(t));
                  });
              }),
              (0, a.createEffect)(
                (0, a.on)(
                  [() => t, () => n.disableOutsidePointerEvents],
                  ([e, t]) => {
                    if (!e) return;
                    let r = tf.find(e);
                    r &&
                      r.isPointerBlocking !== t &&
                      ((r.isPointerBlocking = t),
                      tf.assignPointerEventToLayers()),
                      t && tf.disableBodyPointerEvents(e),
                      (0, a.onCleanup)(() => {
                        tf.restoreBodyPointerEvents(e);
                      });
                  },
                  { defer: !0 }
                )
              ),
              (0, a.createComponent)(rb.Provider, {
                value: {
                  registerNestedLayer: (e) => {
                    i.add(e);
                    let t = r?.registerNestedLayer(e);
                    return () => {
                      i.delete(e), t?.();
                    };
                  },
                },
                get children() {
                  return (0, a.createComponent)(
                    eR,
                    (0, a.mergeProps)(
                      {
                        as: "div",
                        ref(e) {
                          let r = Q((e) => (t = e), n.ref);
                          "function" == typeof r && r(e);
                        },
                      },
                      o
                    )
                  );
                },
              })
            );
          }
          function rw(e = {}) {
            let [t, r] = eG({
                value: () => f(e.open),
                defaultValue: () => !!f(e.defaultOpen),
                onChange: (t) => e.onOpenChange?.(t),
              }),
              n = () => {
                r(!0);
              },
              o = () => {
                r(!1);
              };
            return {
              isOpen: t,
              setIsOpen: r,
              open: n,
              close: o,
              toggle: () => {
                t() ? o() : n();
              },
            };
          }
          var rx = {};
          eQ(rx, {
            Description: () => ej,
            ErrorMessage: () => eU,
            Item: () => rE,
            ItemControl: () => rM,
            ItemDescription: () => rA,
            ItemIndicator: () => rq,
            ItemInput: () => rP,
            ItemLabel: () => rT,
            Label: () => rO,
            RadioGroup: () => rF,
            Root: () => rL,
          });
          var rC = (0, a.createContext)();
          function rS() {
            let e = (0, a.useContext)(rC);
            if (void 0 === e)
              throw Error(
                "[kobalte]: `useRadioGroupContext` must be used within a `RadioGroup` component"
              );
            return e;
          }
          var rk = (0, a.createContext)();
          function r$() {
            let e = (0, a.useContext)(rk);
            if (void 0 === e)
              throw Error(
                "[kobalte]: `useRadioGroupItemContext` must be used within a `RadioGroup.Item` component"
              );
            return e;
          }
          function rE(e) {
            let t = eB(),
              r = rS(),
              n = `${t.generateId("item")}-${(0, a.createUniqueId)()}`,
              o = eA({ id: n }, e),
              [i, l] = (0, a.splitProps)(o, [
                "value",
                "disabled",
                "onPointerDown",
              ]),
              [s, u] = (0, a.createSignal)(),
              [c, d] = (0, a.createSignal)(),
              [f, p] = (0, a.createSignal)(),
              [g, h] = (0, a.createSignal)(),
              [m, y] = (0, a.createSignal)(!1),
              b = (0, a.createMemo)(() => r.isSelectedValue(i.value)),
              v = (0, a.createMemo)(() => i.disabled || t.isDisabled() || !1),
              w = (e) => {
                eh(e, i.onPointerDown), m() && e.preventDefault();
              },
              x = (0, a.createMemo)(() => ({
                ...t.dataset(),
                "data-disabled": v() ? "" : void 0,
                "data-checked": b() ? "" : void 0,
              })),
              C = {
                value: () => i.value,
                dataset: x,
                isSelected: b,
                isDisabled: v,
                inputId: s,
                labelId: c,
                descriptionId: f,
                inputRef: g,
                select: () => r.setSelectedValue(i.value),
                generateId: ea(() => l.id),
                registerInput: eI(u),
                registerLabel: eI(d),
                registerDescription: eI(p),
                setIsFocused: y,
                setInputRef: h,
              };
            return (0, a.createComponent)(rk.Provider, {
              value: C,
              get children() {
                return (0, a.createComponent)(
                  eR,
                  (0, a.mergeProps)(
                    { as: "div", role: "group", onPointerDown: w },
                    x,
                    l
                  )
                );
              },
            });
          }
          function rM(e) {
            let t = r$(),
              r = eA({ id: t.generateId("control") }, e),
              [n, o] = (0, a.splitProps)(r, ["onClick", "onKeyDown"]);
            return (0, a.createComponent)(
              eR,
              (0, a.mergeProps)(
                {
                  as: "div",
                  onClick: (e) => {
                    eh(e, n.onClick), t.select(), t.inputRef()?.focus();
                  },
                  onKeyDown: (e) => {
                    eh(e, n.onKeyDown),
                      e.key === ef.Space && (t.select(), t.inputRef()?.focus());
                  },
                },
                () => t.dataset(),
                o
              )
            );
          }
          function rA(e) {
            let t = r$(),
              r = eA({ id: t.generateId("description") }, e);
            return (
              (0, a.createEffect)(() =>
                (0, a.onCleanup)(t.registerDescription(r.id))
              ),
              (0, a.createComponent)(
                eR,
                (0, a.mergeProps)({ as: "div" }, () => t.dataset(), r)
              )
            );
          }
          function rq(e) {
            let t = r$(),
              r = eA({ id: t.generateId("indicator") }, e),
              [n, o] = (0, a.splitProps)(r, ["ref", "forceMount"]),
              [i, l] = (0, a.createSignal)(),
              { present: s } = to({
                show: () => n.forceMount || t.isSelected(),
                element: () => i() ?? null,
              });
            return (0, a.createComponent)(a.Show, {
              get when() {
                return s();
              },
              get children() {
                return (0, a.createComponent)(
                  eR,
                  (0, a.mergeProps)(
                    {
                      as: "div",
                      ref(e) {
                        let t = Q(l, n.ref);
                        "function" == typeof t && t(e);
                      },
                    },
                    () => t.dataset(),
                    o
                  )
                );
              },
            });
          }
          function rP(e) {
            let t = eB(),
              r = rS(),
              n = r$(),
              o = eA({ id: n.generateId("input") }, e),
              [i, l] = (0, a.splitProps)(o, [
                "ref",
                "style",
                "aria-labelledby",
                "aria-describedby",
                "onChange",
                "onFocus",
                "onBlur",
              ]),
              s = () =>
                [
                  i["aria-labelledby"],
                  n.labelId(),
                  null != i["aria-labelledby"] && null != l["aria-label"]
                    ? l.id
                    : void 0,
                ]
                  .filter(Boolean)
                  .join(" ") || void 0,
              u = () =>
                [i["aria-describedby"], n.descriptionId(), r.ariaDescribedBy()]
                  .filter(Boolean)
                  .join(" ") || void 0,
              [c, d] = (0, a.createSignal)(!1);
            return (
              (0, a.createEffect)(
                (0, a.on)(
                  [() => n.isSelected(), () => n.value()],
                  (e) => {
                    if (!e[0] && e[1] === n.value()) return;
                    d(!0);
                    let t = n.inputRef();
                    t?.dispatchEvent(
                      new Event("input", { bubbles: !0, cancelable: !0 })
                    ),
                      t?.dispatchEvent(
                        new Event("change", { bubbles: !0, cancelable: !0 })
                      );
                  },
                  { defer: !0 }
                )
              ),
              (0, a.createEffect)(() =>
                (0, a.onCleanup)(n.registerInput(l.id))
              ),
              (0, a.createComponent)(
                eR,
                (0, a.mergeProps)(
                  {
                    as: "input",
                    ref(e) {
                      let t = Q(n.setInputRef, i.ref);
                      "function" == typeof t && t(e);
                    },
                    type: "radio",
                    get name() {
                      return t.name();
                    },
                    get value() {
                      return n.value();
                    },
                    get checked() {
                      return n.isSelected();
                    },
                    get required() {
                      return t.isRequired();
                    },
                    get disabled() {
                      return n.isDisabled();
                    },
                    get readonly() {
                      return t.isReadOnly();
                    },
                    get style() {
                      return eo({ ...eF }, i.style);
                    },
                    get "aria-labelledby"() {
                      return s();
                    },
                    get "aria-describedby"() {
                      return u();
                    },
                    onChange: (e) => {
                      if ((eh(e, i.onChange), e.stopPropagation(), !c())) {
                        r.setSelectedValue(n.value());
                        let t = e.target;
                        t.checked = n.isSelected();
                      }
                      d(!1);
                    },
                    onFocus: (e) => {
                      eh(e, i.onFocus), n.setIsFocused(!0);
                    },
                    onBlur: (e) => {
                      eh(e, i.onBlur), n.setIsFocused(!1);
                    },
                  },
                  () => n.dataset(),
                  l
                )
              )
            );
          }
          function rT(e) {
            let t = r$(),
              r = eA({ id: t.generateId("label") }, e);
            return (
              (0, a.createEffect)(() =>
                (0, a.onCleanup)(t.registerLabel(r.id))
              ),
              (0, a.createComponent)(
                eR,
                (0, a.mergeProps)(
                  {
                    as: "label",
                    get for() {
                      return t.inputId();
                    },
                  },
                  () => t.dataset(),
                  r
                )
              )
            );
          }
          function rO(e) {
            return (0, a.createComponent)(
              eV,
              (0, a.mergeProps)({ as: "span" }, e)
            );
          }
          function rL(e) {
            var t;
            let r;
            let n = `radiogroup-${(0, a.createUniqueId)()}`,
              o = eA({ id: n, orientation: "vertical" }, e),
              [i, l, s] = (0, a.splitProps)(
                o,
                [
                  "ref",
                  "value",
                  "defaultValue",
                  "onChange",
                  "orientation",
                  "aria-labelledby",
                  "aria-describedby",
                ],
                eN
              ),
              [u, c] = eH({
                value: () => i.value,
                defaultValue: () => i.defaultValue,
                onChange: (e) => i.onChange?.(e),
              }),
              { formControlContext: d } = (function (e) {
                let t = `form-control-${(0, a.createUniqueId)()}`,
                  r = eA({ id: t }, e),
                  [n, o] = (0, a.createSignal)(),
                  [i, l] = (0, a.createSignal)(),
                  [s, u] = (0, a.createSignal)(),
                  [c, d] = (0, a.createSignal)(),
                  p = (0, a.createMemo)(() => ({
                    "data-valid":
                      "valid" === f(r.validationState) ? "" : void 0,
                    "data-invalid":
                      "invalid" === f(r.validationState) ? "" : void 0,
                    "data-required": f(r.required) ? "" : void 0,
                    "data-disabled": f(r.disabled) ? "" : void 0,
                    "data-readonly": f(r.readOnly) ? "" : void 0,
                  })),
                  g = {
                    name: () => f(r.name) ?? f(r.id),
                    dataset: p,
                    validationState: () => f(r.validationState),
                    isRequired: () => f(r.required),
                    isDisabled: () => f(r.disabled),
                    isReadOnly: () => f(r.readOnly),
                    labelId: n,
                    fieldId: i,
                    descriptionId: s,
                    errorMessageId: c,
                    getAriaLabelledBy: (e, t, r) => {
                      let o = null != r || null != n();
                      return (
                        [r, n(), o && null != t ? e : void 0]
                          .filter(Boolean)
                          .join(" ") || void 0
                      );
                    },
                    getAriaDescribedBy: (e) =>
                      [s(), c(), e].filter(Boolean).join(" ") || void 0,
                    generateId: ea(() => f(r.id)),
                    registerLabel: eI(o),
                    registerField: eI(l),
                    registerDescription: eI(u),
                    registerErrorMessage: eI(d),
                  };
                return { formControlContext: g };
              })(l);
            (t = () => c(i.defaultValue ?? "")),
              (0, a.createEffect)(
                (0, a.on)(
                  () => r,
                  (e) => {
                    if (null == e) return;
                    let r = e.matches("textarea, input, select, button")
                      ? e.form
                      : e.closest("form");
                    null != r &&
                      (r.addEventListener("reset", t, { passive: !0 }),
                      (0, a.onCleanup)(() => {
                        r.removeEventListener("reset", t);
                      }));
                  }
                )
              );
            let p = () =>
                d.getAriaLabelledBy(
                  f(l.id),
                  s["aria-label"],
                  i["aria-labelledby"]
                ),
              g = () => d.getAriaDescribedBy(i["aria-describedby"]),
              h = (e) => e === u(),
              m = {
                ariaDescribedBy: g,
                isSelectedValue: h,
                setSelectedValue: (e) => {
                  if (!(d.isReadOnly() || d.isDisabled()) && (c(e), r))
                    for (let e of r.querySelectorAll("[type='radio']"))
                      e.checked = h(e.value);
                },
              };
            return (0, a.createComponent)(eK.Provider, {
              value: d,
              get children() {
                return (0, a.createComponent)(rC.Provider, {
                  value: m,
                  get children() {
                    return (0, a.createComponent)(
                      eR,
                      (0, a.mergeProps)(
                        {
                          as: "div",
                          ref(e) {
                            let t = Q((e) => (r = e), i.ref);
                            "function" == typeof t && t(e);
                          },
                          role: "radiogroup",
                          get id() {
                            return f(l.id);
                          },
                          get "aria-invalid"() {
                            return "invalid" === d.validationState() || void 0;
                          },
                          get "aria-required"() {
                            return d.isRequired() || void 0;
                          },
                          get "aria-disabled"() {
                            return d.isDisabled() || void 0;
                          },
                          get "aria-readonly"() {
                            return d.isReadOnly() || void 0;
                          },
                          get "aria-orientation"() {
                            return i.orientation;
                          },
                          get "aria-labelledby"() {
                            return p();
                          },
                          get "aria-describedby"() {
                            return g();
                          },
                        },
                        () => d.dataset(),
                        s
                      )
                    );
                  },
                });
              },
            });
          }
          var rF = Object.assign(rL, {
              Description: ej,
              ErrorMessage: eU,
              Item: rE,
              ItemControl: rM,
              ItemDescription: rA,
              ItemIndicator: rq,
              ItemInput: rP,
              ItemLabel: rT,
              Label: rO,
            }),
            rI = class {
              collection;
              ref;
              collator;
              constructor(e, t, r) {
                (this.collection = e), (this.ref = t), (this.collator = r);
              }
              getKeyBelow(e) {
                let t = this.collection().getKeyAfter(e);
                for (; null != t; ) {
                  let e = this.collection().getItem(t);
                  if (e && "item" === e.type && !e.disabled) return t;
                  t = this.collection().getKeyAfter(t);
                }
              }
              getKeyAbove(e) {
                let t = this.collection().getKeyBefore(e);
                for (; null != t; ) {
                  let e = this.collection().getItem(t);
                  if (e && "item" === e.type && !e.disabled) return t;
                  t = this.collection().getKeyBefore(t);
                }
              }
              getFirstKey() {
                let e = this.collection().getFirstKey();
                for (; null != e; ) {
                  let t = this.collection().getItem(e);
                  if (t && "item" === t.type && !t.disabled) return e;
                  e = this.collection().getKeyAfter(e);
                }
              }
              getLastKey() {
                let e = this.collection().getLastKey();
                for (; null != e; ) {
                  let t = this.collection().getItem(e);
                  if (t && "item" === t.type && !t.disabled) return e;
                  e = this.collection().getKeyBefore(e);
                }
              }
              getItem(e) {
                return this.ref?.()?.querySelector(`[data-key="${e}"]`) ?? null;
              }
              getKeyPageAbove(e) {
                let t = this.ref?.(),
                  r = this.getItem(e);
                if (!t || !r) return;
                let n = Math.max(
                    0,
                    r.offsetTop + r.offsetHeight - t.offsetHeight
                  ),
                  o = e;
                for (; o && r && r.offsetTop > n; )
                  r =
                    null != (o = this.getKeyAbove(o)) ? this.getItem(o) : null;
                return o;
              }
              getKeyPageBelow(e) {
                let t = this.ref?.(),
                  r = this.getItem(e);
                if (!t || !r) return;
                let n = Math.min(
                    t.scrollHeight,
                    r.offsetTop - r.offsetHeight + t.offsetHeight
                  ),
                  o = e;
                for (; o && r && r.offsetTop < n; )
                  r =
                    null != (o = this.getKeyBelow(o)) ? this.getItem(o) : null;
                return o;
              }
              getKeyForSearch(e, t) {
                let r = this.collator?.();
                if (!r) return;
                let n = null != t ? this.getKeyBelow(t) : this.getFirstKey();
                for (; null != n; ) {
                  let t = this.collection().getItem(n);
                  if (t) {
                    let o = t.textValue.slice(0, e.length);
                    if (t.textValue && 0 === r.compare(o, e)) return n;
                  }
                  n = this.getKeyBelow(n);
                }
              }
            },
            rD = "focusScope.autoFocusOnMount",
            rz = "focusScope.autoFocusOnUnmount",
            rR = { bubbles: !1, cancelable: !0 },
            rN = {
              stack: [],
              active() {
                return this.stack[0];
              },
              add(e) {
                e !== this.active() && this.active()?.pause(),
                  (this.stack = ei(this.stack, e)),
                  this.stack.unshift(e);
              },
              remove(e) {
                (this.stack = ei(this.stack, e)), this.active()?.resume();
              },
            },
            rK = new WeakMap(),
            rB = [],
            rj = new Map(),
            rU = (e) => {
              (0, a.createEffect)(() => {
                let t = tn(e.style) ?? {},
                  r = tn(e.properties) ?? [],
                  n = {};
                for (let r in t) n[r] = e.element.style[r];
                let o = rj.get(e.key);
                for (let t of (o
                  ? o.activeCount++
                  : rj.set(e.key, {
                      activeCount: 1,
                      originalStyles: n,
                      properties: r.map((e) => e.key),
                    }),
                Object.assign(e.element.style, e.style),
                r))
                  e.element.style.setProperty(t.key, t.value);
                (0, a.onCleanup)(() => {
                  let t = rj.get(e.key);
                  if (t) {
                    if (1 !== t.activeCount) {
                      t.activeCount--;
                      return;
                    }
                    for (let [r, n] of (rj.delete(e.key),
                    Object.entries(t.originalStyles)))
                      e.element.style[r] = n;
                    for (let r of t.properties)
                      e.element.style.removeProperty(r);
                    0 === e.element.style.length &&
                      e.element.removeAttribute("style"),
                      e.cleanup?.();
                  }
                });
              });
            },
            rV = (e, t) => {
              switch (t) {
                case "x":
                  return [e.clientWidth, e.scrollLeft, e.scrollWidth];
                case "y":
                  return [e.clientHeight, e.scrollTop, e.scrollHeight];
              }
            },
            rH = (e, t) => {
              let r = getComputedStyle(e),
                n = "x" === t ? r.overflowX : r.overflowY;
              return (
                "auto" === n ||
                "scroll" === n ||
                ("HTML" === e.tagName && "visible" === n)
              );
            },
            rG = (e, t, r) => {
              let n =
                  "x" === t && "rtl" === window.getComputedStyle(e).direction
                    ? -1
                    : 1,
                o = e,
                i = 0,
                l = 0,
                a = !1;
              do {
                let [e, s, u] = rV(o, t),
                  c = u - e - n * s;
                (0 !== s || 0 !== c) && rH(o, t) && ((i += c), (l += s)),
                  o === (r ?? document.documentElement)
                    ? (a = !0)
                    : (o = o._$host ?? o.parentElement);
              } while (o && !a);
              return [i, l];
            },
            [r_, rQ] = (0, a.createSignal)([]),
            rW = (e) => r_().indexOf(e) === r_().length - 1,
            rX = (e) => [e.deltaX, e.deltaY],
            rZ = (e) =>
              e.changedTouches[0]
                ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY]
                : [0, 0],
            rY = (e, t, r, n) => {
              let o = null !== n && rJ(n, e),
                [i, l] = rG(e, t, o ? n : void 0);
              return !(
                (r > 0 && 1 >= Math.abs(i)) ||
                (r < 0 && 1 > Math.abs(l))
              );
            },
            rJ = (e, t) => {
              if (e.contains(t)) return !0;
              let r = t;
              for (; r; ) {
                if (r === e) return !0;
                r = r._$host ?? r.parentElement;
              }
              return !1;
            },
            r0 = (e) => {
              let t = (0, a.mergeProps)(
                  {
                    element: null,
                    enabled: !0,
                    hideScrollbar: !0,
                    preventScrollbarShift: !0,
                    preventScrollbarShiftMode: "padding",
                    restoreScrollPosition: !0,
                    allowPinchZoom: !1,
                  },
                  e
                ),
                r = (0, a.createUniqueId)(),
                n = [0, 0],
                o = null,
                i = null;
              (0, a.createEffect)(() => {
                tn(t.enabled) &&
                  (rQ((e) => [...e, r]),
                  (0, a.onCleanup)(() => {
                    rQ((e) => e.filter((e) => e !== r));
                  }));
              }),
                (0, a.createEffect)(() => {
                  if (!tn(t.enabled) || !tn(t.hideScrollbar)) return;
                  let { body: e } = document,
                    r = window.innerWidth - e.offsetWidth;
                  if (tn(t.preventScrollbarShift)) {
                    let n = { overflow: "hidden" },
                      o = [];
                    r > 0 &&
                      ("padding" === tn(t.preventScrollbarShiftMode)
                        ? (n.paddingRight = `calc(${
                            window.getComputedStyle(e).paddingRight
                          } + ${r}px)`)
                        : (n.marginRight = `calc(${
                            window.getComputedStyle(e).marginRight
                          } + ${r}px)`),
                      o.push({ key: "--scrollbar-width", value: `${r}px` }));
                    let i = window.scrollY,
                      l = window.scrollX;
                    rU({
                      key: "prevent-scroll",
                      element: e,
                      style: n,
                      properties: o,
                      cleanup: () => {
                        tn(t.restoreScrollPosition) &&
                          r > 0 &&
                          window.scrollTo(l, i);
                      },
                    });
                  } else
                    rU({
                      key: "prevent-scroll",
                      element: e,
                      style: { overflow: "hidden" },
                    });
                }),
                (0, a.createEffect)(() => {
                  rW(r) &&
                    tn(t.enabled) &&
                    (document.addEventListener("wheel", s, { passive: !1 }),
                    document.addEventListener("touchstart", l, { passive: !1 }),
                    document.addEventListener("touchmove", u, { passive: !1 }),
                    (0, a.onCleanup)(() => {
                      document.removeEventListener("wheel", s),
                        document.removeEventListener("touchstart", l),
                        document.removeEventListener("touchmove", u);
                    }));
                });
              let l = (e) => {
                  (n = rZ(e)), (o = null), (i = null);
                },
                s = (e) => {
                  let r = e.target,
                    n = tn(t.element),
                    o = rX(e),
                    i = Math.abs(o[0]) > Math.abs(o[1]) ? "x" : "y",
                    l = "x" === i ? o[0] : o[1],
                    a = rY(r, i, l, n);
                  (n && rJ(n, r) && a) || !e.cancelable || e.preventDefault();
                },
                u = (e) => {
                  let r;
                  let l = tn(t.element),
                    a = e.target;
                  if (2 === e.touches.length) r = !tn(t.allowPinchZoom);
                  else {
                    if (null == o || null === i) {
                      let t = rZ(e).map((e, t) => n[t] - e),
                        r = Math.abs(t[0]) > Math.abs(t[1]) ? "x" : "y";
                      (o = r), (i = "x" === r ? t[0] : t[1]);
                    }
                    if ("range" === a.type) r = !1;
                    else {
                      let e = rY(a, o, i, l);
                      r = !(l && rJ(l, a)) || !e;
                    }
                  }
                  r && e.cancelable && e.preventDefault();
                };
            },
            r1 = (0, a.createContext)();
          function r2() {
            return (0, a.useContext)(r1);
          }
          function r3() {
            let e = r2();
            if (void 0 === e)
              throw Error(
                "[kobalte]: `useMenuContext` must be used within a `Menu` component"
              );
            return e;
          }
          var r5 = (0, a.createContext)();
          function r4() {
            let e = (0, a.useContext)(r5);
            if (void 0 === e)
              throw Error(
                "[kobalte]: `useMenuItemContext` must be used within a `Menu.Item` component"
              );
            return e;
          }
          var r6 = (0, a.createContext)();
          function r9() {
            let e = (0, a.useContext)(r6);
            if (void 0 === e)
              throw Error(
                "[kobalte]: `useMenuRootContext` must be used within a `MenuRoot` component"
              );
            return e;
          }
          function r8(e) {
            let t;
            let r = r9(),
              n = r3(),
              o = eA(
                { id: r.generateId(`item-${(0, a.createUniqueId)()}`) },
                e
              ),
              [i, l] = (0, a.splitProps)(o, [
                "ref",
                "textValue",
                "disabled",
                "closeOnSelect",
                "checked",
                "indeterminate",
                "onSelect",
                "onPointerMove",
                "onPointerLeave",
                "onPointerDown",
                "onPointerUp",
                "onClick",
                "onKeyDown",
                "onMouseDown",
                "onFocus",
              ]),
              [s, u] = (0, a.createSignal)(),
              [c, d] = (0, a.createSignal)(),
              [f, p] = (0, a.createSignal)(),
              g = () => n.listState().selectionManager(),
              h = () => l.id,
              m = () => g().focusedKey() === h(),
              y = () => {
                i.onSelect?.(),
                  i.closeOnSelect &&
                    setTimeout(() => {
                      n.close(!0);
                    });
              };
            !(function (e) {
              let t = (function () {
                  let e = eX();
                  if (void 0 === e)
                    throw Error(
                      "[kobalte]: `useDomCollectionContext` must be used within a `DomCollectionProvider` component"
                    );
                  return e;
                })(),
                r = eA({ shouldRegisterItem: !0 }, e);
              (0, a.createEffect)(() => {
                if (!r.shouldRegisterItem) return;
                let e = t.registerItem(r.getItem());
                (0, a.onCleanup)(e);
              });
            })({
              getItem: () => ({
                ref: () => t,
                type: "item",
                key: h(),
                textValue:
                  i.textValue ?? f()?.textContent ?? t?.textContent ?? "",
                disabled: i.disabled ?? !1,
              }),
            });
            let b = te(
                {
                  key: h,
                  selectionManager: g,
                  shouldSelectOnPressUp: !0,
                  allowsDifferentPressOrigin: !0,
                  disabled: () => i.disabled,
                },
                () => t
              ),
              v = (e) => {
                eh(e, i.onPointerMove),
                  "mouse" !== e.pointerType ||
                    (i.disabled
                      ? n.onItemLeave(e)
                      : (n.onItemEnter(e),
                        e.defaultPrevented ||
                          (ey(e.currentTarget),
                          n.listState().selectionManager().setFocused(!0),
                          n
                            .listState()
                            .selectionManager()
                            .setFocusedKey(h()))));
              },
              w = (e) => {
                eh(e, i.onPointerLeave),
                  "mouse" === e.pointerType && n.onItemLeave(e);
              },
              x = (e) => {
                eh(e, i.onPointerUp), i.disabled || 0 !== e.button || y();
              },
              C = (e) => {
                if ((eh(e, i.onKeyDown), !e.repeat && !i.disabled))
                  switch (e.key) {
                    case "Enter":
                    case " ":
                      y();
                  }
              },
              S = (0, a.createMemo)(() =>
                i.indeterminate
                  ? "mixed"
                  : null != i.checked
                  ? i.checked
                  : void 0
              ),
              k = (0, a.createMemo)(() => ({
                "data-indeterminate": i.indeterminate ? "" : void 0,
                "data-checked": i.checked && !i.indeterminate ? "" : void 0,
                "data-disabled": i.disabled ? "" : void 0,
                "data-highlighted": m() ? "" : void 0,
              })),
              $ = {
                isChecked: () => i.checked,
                dataset: k,
                setLabelRef: p,
                generateId: ea(() => l.id),
                registerLabel: eI(u),
                registerDescription: eI(d),
              };
            return (0, a.createComponent)(r5.Provider, {
              value: $,
              get children() {
                return (0, a.createComponent)(
                  eR,
                  (0, a.mergeProps)(
                    {
                      as: "div",
                      ref(e) {
                        let r = Q((e) => (t = e), i.ref);
                        "function" == typeof r && r(e);
                      },
                      get tabIndex() {
                        return b.tabIndex();
                      },
                      get "aria-checked"() {
                        return S();
                      },
                      get "aria-disabled"() {
                        return i.disabled;
                      },
                      get "aria-labelledby"() {
                        return s();
                      },
                      get "aria-describedby"() {
                        return c();
                      },
                      get "data-key"() {
                        return b.dataKey();
                      },
                      get onPointerDown() {
                        return em([i.onPointerDown, b.onPointerDown]);
                      },
                      get onPointerUp() {
                        return em([x, b.onPointerUp]);
                      },
                      get onClick() {
                        return em([i.onClick, b.onClick]);
                      },
                      get onKeyDown() {
                        return em([C, b.onKeyDown]);
                      },
                      get onMouseDown() {
                        return em([i.onMouseDown, b.onMouseDown]);
                      },
                      get onFocus() {
                        return em([i.onFocus, b.onFocus]);
                      },
                      onPointerMove: v,
                      onPointerLeave: w,
                    },
                    k,
                    l
                  )
                );
              },
            });
          }
          function r7(e) {
            let t = eA({ closeOnSelect: !1 }, e),
              [r, n] = (0, a.splitProps)(t, [
                "checked",
                "defaultChecked",
                "onChange",
                "onSelect",
              ]),
              o = (function (e = {}) {
                let [t, r] = eG({
                  value: () => f(e.isSelected),
                  defaultValue: () => !!f(e.defaultIsSelected),
                  onChange: (t) => e.onSelectedChange?.(t),
                });
                return {
                  isSelected: t,
                  setIsSelected: (t) => {
                    f(e.isReadOnly) || f(e.isDisabled) || r(t);
                  },
                  toggle: () => {
                    f(e.isReadOnly) || f(e.isDisabled) || r(!t());
                  },
                };
              })({
                isSelected: () => r.checked,
                defaultIsSelected: () => r.defaultChecked,
                onSelectedChange: (e) => r.onChange?.(e),
                isDisabled: () => n.disabled,
              });
            return (0, a.createComponent)(
              r8,
              (0, a.mergeProps)(
                {
                  role: "menuitemcheckbox",
                  get checked() {
                    return o.isSelected();
                  },
                  onSelect: () => {
                    r.onSelect?.(), o.toggle();
                  },
                },
                n
              )
            );
          }
          var ne = (0, a.createContext)();
          function nt() {
            return (0, a.useContext)(ne);
          }
          var nr = {
              next: (e, t) =>
                "ltr" === e
                  ? "horizontal" === t
                    ? "ArrowRight"
                    : "ArrowDown"
                  : "horizontal" === t
                  ? "ArrowLeft"
                  : "ArrowUp",
              previous: (e, t) => nr.next("ltr" === e ? "rtl" : "ltr", t),
            },
            nn = {
              first: (e) => ("horizontal" === e ? "ArrowDown" : "ArrowRight"),
              last: (e) => ("horizontal" === e ? "ArrowUp" : "ArrowLeft"),
            };
          function no(e) {
            let t = r9(),
              r = r3(),
              n = nt(),
              { direction: o } = e6(),
              i = eA({ id: t.generateId("trigger") }, e),
              [l, s] = (0, a.splitProps)(i, [
                "ref",
                "id",
                "disabled",
                "onPointerDown",
                "onClick",
                "onKeyDown",
                "onMouseOver",
                "onFocus",
              ]),
              u = () => t.value();
            void 0 !== n &&
              ((u = () => t.value() ?? l.id),
              void 0 === n.lastValue() && n.setLastValue(u));
            let c = eD(
                () => r.triggerRef(),
                () => "button"
              ),
              d = (0, a.createMemo)(
                () =>
                  "a" === c() && r.triggerRef()?.getAttribute("href") != null
              );
            (0, a.createEffect)(
              (0, a.on)(
                () => n?.value(),
                (e) => {
                  d() && e === u() && r.triggerRef()?.focus();
                }
              )
            );
            let f = () => {
              void 0 !== n
                ? r.isOpen()
                  ? n.value() === u() && n.closeMenu()
                  : (n.autoFocusMenu() || n.setAutoFocusMenu(!0), r.open(!1))
                : r.toggle(!0);
            };
            return (
              (0, a.createEffect)(() =>
                (0, a.onCleanup)(r.registerTriggerId(l.id))
              ),
              (0, a.createComponent)(
                tg,
                (0, a.mergeProps)(
                  {
                    ref(e) {
                      let t = Q(r.setTriggerRef, l.ref);
                      "function" == typeof t && t(e);
                    },
                    get "data-kb-menu-value-trigger"() {
                      return t.value();
                    },
                    get id() {
                      return l.id;
                    },
                    get disabled() {
                      return l.disabled;
                    },
                    "aria-haspopup": "true",
                    get "aria-expanded"() {
                      return r.isOpen();
                    },
                    get "aria-controls"() {
                      return (0, a.memo)(() => !!r.isOpen())()
                        ? r.contentId()
                        : void 0;
                    },
                    get "data-highlighted"() {
                      return (void 0 !== u() && n?.value() === u()) || void 0;
                    },
                    get tabIndex() {
                      return void 0 !== n
                        ? n.value() === u() || n.lastValue() === u()
                          ? 0
                          : -1
                        : void 0;
                    },
                    onPointerDown: (e) => {
                      eh(e, l.onPointerDown),
                        (e.currentTarget.dataset.pointerType = e.pointerType),
                        l.disabled ||
                          "touch" === e.pointerType ||
                          0 !== e.button ||
                          f();
                    },
                    onMouseOver: (e) => {
                      eh(e, l.onMouseOver),
                        r.triggerRef()?.dataset.pointerType === "touch" ||
                          l.disabled ||
                          void 0 === n ||
                          void 0 === n.value() ||
                          n.setValue(u);
                    },
                    onClick: (e) => {
                      eh(e, l.onClick),
                        l.disabled ||
                          "touch" !== e.currentTarget.dataset.pointerType ||
                          f();
                    },
                    onKeyDown: (e) => {
                      if ((eh(e, l.onKeyDown), !l.disabled)) {
                        if (d())
                          switch (e.key) {
                            case "Enter":
                            case " ":
                              return;
                          }
                        switch (e.key) {
                          case "Enter":
                          case " ":
                          case nn.first(t.orientation()):
                            e.stopPropagation(),
                              e.preventDefault(),
                              (function (e, t) {
                                if (document.contains(e)) {
                                  let t =
                                      document.scrollingElement ||
                                      document.documentElement,
                                    r =
                                      "hidden" ===
                                      window.getComputedStyle(t).overflow;
                                  if (r) {
                                    let r = eE(e);
                                    for (; e && r && e !== t && r !== t; )
                                      eO(r, e), (r = eE((e = r)));
                                  } else {
                                    let { left: t, top: r } =
                                      e.getBoundingClientRect();
                                    e?.scrollIntoView?.({ block: "nearest" });
                                    let { left: n, top: o } =
                                      e.getBoundingClientRect();
                                    (Math.abs(t - n) > 1 ||
                                      Math.abs(r - o) > 1) &&
                                      e.scrollIntoView?.({ block: "nearest" });
                                  }
                                }
                              })(e.currentTarget),
                              r.open("first"),
                              n?.setAutoFocusMenu(!0),
                              n?.setValue(u);
                            break;
                          case nn.last(t.orientation()):
                            e.stopPropagation(),
                              e.preventDefault(),
                              r.open("last");
                            break;
                          case nr.next(o(), t.orientation()):
                            if (void 0 === n) break;
                            e.stopPropagation(),
                              e.preventDefault(),
                              n.nextMenu();
                            break;
                          case nr.previous(o(), t.orientation()):
                            if (void 0 === n) break;
                            e.stopPropagation(),
                              e.preventDefault(),
                              n.previousMenu();
                        }
                      }
                    },
                    onFocus: (e) => {
                      eh(e, l.onFocus),
                        void 0 !== n &&
                          "touch" !== e.currentTarget.dataset.pointerType &&
                          n.setValue(u);
                    },
                    role: void 0 !== n ? "menuitem" : void 0,
                  },
                  () => r.dataset(),
                  s
                )
              )
            );
          }
          var ni = (0, a.createContext)();
          function nl() {
            return (0, a.useContext)(ni);
          }
          function na(e) {
            let t;
            let r = r9(),
              n = r3(),
              o = nt(),
              i = nl(),
              { direction: l } = e6(),
              s = eA(
                { id: r.generateId(`content-${(0, a.createUniqueId)()}`) },
                e
              ),
              [u, c] = (0, a.splitProps)(s, [
                "ref",
                "id",
                "style",
                "onOpenAutoFocus",
                "onCloseAutoFocus",
                "onEscapeKeyDown",
                "onFocusOutside",
                "onPointerEnter",
                "onPointerMove",
                "onKeyDown",
                "onMouseDown",
                "onFocusIn",
                "onFocusOut",
              ]),
              d = 0,
              h = () =>
                null == n.parentMenuContext() && void 0 === o && r.isModal(),
              m = (function (e, t, r) {
                let n = (function (e) {
                    let { locale: t } = e6(),
                      r = (0, a.createMemo)(
                        () =>
                          t() +
                          (e
                            ? Object.entries(e)
                                .sort((e, t) => (e[0] < t[0] ? -1 : 1))
                                .join()
                            : "")
                      );
                    return (0, a.createMemo)(() => {
                      let n;
                      let o = r();
                      return (
                        e9.has(o) && (n = e9.get(o)),
                        n || ((n = new Intl.Collator(t(), e)), e9.set(o, n)),
                        n
                      );
                    });
                  })({ usage: "search", sensitivity: "base" }),
                  o = (0, a.createMemo)(() => {
                    let r = f(e.keyboardDelegate);
                    return r || new rI(e.collection, t, n);
                  });
                return (function (e, t, r) {
                  let n = (0, a.mergeProps)(
                      {
                        selectOnFocus: () =>
                          "replace" ===
                          f(e.selectionManager).selectionBehavior(),
                      },
                      e
                    ),
                    o = () => t(),
                    { direction: i } = e6(),
                    l = { top: 0, left: 0 };
                  !(function (e, t, r, n) {
                    if (a.isServer) return;
                    let o = () => {
                      p(f(e)).forEach((e) => {
                        e &&
                          p(f(t)).forEach((t) => {
                            var n;
                            return (
                              (n = void 0),
                              e.addEventListener(t, r, n),
                              g(e.removeEventListener.bind(e, t, r, n))
                            );
                          });
                      });
                    };
                    "function" == typeof e
                      ? (0, a.createEffect)(o)
                      : (0, a.createRenderEffect)(o);
                  })(
                    () => (f(n.isVirtualized) ? void 0 : o()),
                    "scroll",
                    () => {
                      let e = o();
                      e && (l = { top: e.scrollTop, left: e.scrollLeft });
                    }
                  );
                  let { typeSelectHandlers: s } = (function (e) {
                      let [t, r] = (0, a.createSignal)(""),
                        [n, o] = (0, a.createSignal)(-1);
                      return {
                        typeSelectHandlers: {
                          onKeyDown: (i) => {
                            var l, a;
                            if (f(e.isDisabled)) return;
                            let s = f(e.keyboardDelegate),
                              u = f(e.selectionManager);
                            if (!s.getKeyForSearch) return;
                            let c =
                              1 !== (l = i.key).length && /^[A-Z]/i.test(l)
                                ? ""
                                : l;
                            if (!c || i.ctrlKey || i.metaKey) return;
                            " " === c &&
                              t().trim().length > 0 &&
                              (i.preventDefault(), i.stopPropagation());
                            let d = r((e) => e + c),
                              p =
                                s.getKeyForSearch(d, u.focusedKey()) ??
                                s.getKeyForSearch(d);
                            null == p &&
                              (a = d).split("").every((e) => e === a[0]) &&
                              ((d = d[0]),
                              (p =
                                s.getKeyForSearch(d, u.focusedKey()) ??
                                s.getKeyForSearch(d))),
                              null != p &&
                                (u.setFocusedKey(p), e.onTypeSelect?.(p)),
                              clearTimeout(n()),
                              o(window.setTimeout(() => r(""), 500));
                          },
                        },
                      };
                    })({
                      isDisabled: () => f(n.disallowTypeAhead),
                      keyboardDelegate: () => f(n.keyboardDelegate),
                      selectionManager: () => f(n.selectionManager),
                    }),
                    u = () => f(n.orientation) ?? "vertical",
                    c = () => {
                      let e;
                      let r = f(n.autoFocus);
                      if (!r) return;
                      let o = f(n.selectionManager),
                        i = f(n.keyboardDelegate);
                      "first" === r && (e = i.getFirstKey?.()),
                        "last" === r && (e = i.getLastKey?.());
                      let l = o.selectedKeys();
                      l.size && (e = l.values().next().value),
                        o.setFocused(!0),
                        o.setFocusedKey(e);
                      let a = t();
                      a && null == e && !f(n.shouldUseVirtualFocus) && ey(a);
                    };
                  (0, a.onMount)(() => {
                    n.deferAutoFocus ? setTimeout(c, 0) : c();
                  }),
                    (0, a.createEffect)(
                      (0, a.on)(
                        [
                          o,
                          () => f(n.isVirtualized),
                          () => f(n.selectionManager).focusedKey(),
                        ],
                        (e) => {
                          let [t, r, o] = e;
                          if (r) o && n.scrollToKey?.(o);
                          else if (o && t) {
                            let e = t.querySelector(`[data-key="${o}"]`);
                            e && eO(t, e);
                          }
                        }
                      )
                    );
                  let d = (0, a.createMemo)(() => {
                    if (!f(n.shouldUseVirtualFocus))
                      return null == f(n.selectionManager).focusedKey()
                        ? 0
                        : -1;
                  });
                  return {
                    tabIndex: d,
                    onKeyDown: (e) => {
                      eh(e, s.onKeyDown),
                        e.altKey && "Tab" === e.key && e.preventDefault();
                      let r = t();
                      if (!r?.contains(e.target)) return;
                      let o = f(n.selectionManager),
                        l = f(n.selectOnFocus),
                        a = (t) => {
                          null != t &&
                            (o.setFocusedKey(t),
                            e.shiftKey && "multiple" === o.selectionMode()
                              ? o.extendSelection(t)
                              : l && !e8(e) && o.replaceSelection(t));
                        },
                        c = f(n.keyboardDelegate),
                        d = f(n.shouldFocusWrap),
                        p = o.focusedKey();
                      switch (e.key) {
                        case "vertical" === u() ? "ArrowDown" : "ArrowRight":
                          if (c.getKeyBelow) {
                            let t;
                            e.preventDefault(),
                              null ==
                                (t =
                                  null != p
                                    ? c.getKeyBelow(p)
                                    : c.getFirstKey?.()) &&
                                d &&
                                (t = c.getFirstKey?.(p)),
                              a(t);
                          }
                          break;
                        case "vertical" === u() ? "ArrowUp" : "ArrowLeft":
                          if (c.getKeyAbove) {
                            let t;
                            e.preventDefault(),
                              null ==
                                (t =
                                  null != p
                                    ? c.getKeyAbove(p)
                                    : c.getLastKey?.()) &&
                                d &&
                                (t = c.getLastKey?.(p)),
                              a(t);
                          }
                          break;
                        case "vertical" === u() ? "ArrowLeft" : "ArrowUp":
                          if (c.getKeyLeftOf) {
                            e.preventDefault();
                            let t = "rtl" === i();
                            a(
                              null != p
                                ? c.getKeyLeftOf(p)
                                : t
                                ? c.getFirstKey?.()
                                : c.getLastKey?.()
                            );
                          }
                          break;
                        case "vertical" === u() ? "ArrowRight" : "ArrowDown":
                          if (c.getKeyRightOf) {
                            e.preventDefault();
                            let t = "rtl" === i();
                            a(
                              null != p
                                ? c.getKeyRightOf(p)
                                : t
                                ? c.getLastKey?.()
                                : c.getFirstKey?.()
                            );
                          }
                          break;
                        case "Home":
                          if (c.getFirstKey) {
                            e.preventDefault();
                            let t = c.getFirstKey(p, e7(e));
                            null != t &&
                              (o.setFocusedKey(t),
                              e7(e) &&
                              e.shiftKey &&
                              "multiple" === o.selectionMode()
                                ? o.extendSelection(t)
                                : l && o.replaceSelection(t));
                          }
                          break;
                        case "End":
                          if (c.getLastKey) {
                            e.preventDefault();
                            let t = c.getLastKey(p, e7(e));
                            null != t &&
                              (o.setFocusedKey(t),
                              e7(e) &&
                              e.shiftKey &&
                              "multiple" === o.selectionMode()
                                ? o.extendSelection(t)
                                : l && o.replaceSelection(t));
                          }
                          break;
                        case "PageDown":
                          if (c.getKeyPageBelow && null != p) {
                            e.preventDefault();
                            let t = c.getKeyPageBelow(p);
                            a(t);
                          }
                          break;
                        case "PageUp":
                          if (c.getKeyPageAbove && null != p) {
                            e.preventDefault();
                            let t = c.getKeyPageAbove(p);
                            a(t);
                          }
                          break;
                        case "a":
                          e7(e) &&
                            "multiple" === o.selectionMode() &&
                            !0 !== f(n.disallowSelectAll) &&
                            (e.preventDefault(), o.selectAll());
                          break;
                        case "Escape":
                          e.defaultPrevented ||
                            (e.preventDefault(),
                            f(n.disallowEmptySelection) || o.clearSelection());
                          break;
                        case "Tab":
                          if (!f(n.allowsTabNavigation)) {
                            if (e.shiftKey) r.focus();
                            else {
                              let e, t;
                              let n = (function (e, t, r) {
                                let n = t?.tabbable ? eC : ex,
                                  o = document.createTreeWalker(
                                    e,
                                    NodeFilter.SHOW_ELEMENT,
                                    {
                                      acceptNode: (e) =>
                                        t?.from?.contains(e)
                                          ? NodeFilter.FILTER_REJECT
                                          : e.matches(n) &&
                                            e$(e) &&
                                            (!t?.accept || t.accept(e))
                                          ? NodeFilter.FILTER_ACCEPT
                                          : NodeFilter.FILTER_SKIP,
                                    }
                                  );
                                return t?.from && (o.currentNode = t.from), o;
                              })(r, { tabbable: !0 });
                              do (t = n.lastChild()) && (e = t);
                              while (t);
                              e && !e.contains(document.activeElement) && ey(e);
                            }
                          }
                      }
                    },
                    onMouseDown: (e) => {
                      o() === e.target && e.preventDefault();
                    },
                    onFocusIn: (e) => {
                      let t = f(n.selectionManager),
                        r = f(n.keyboardDelegate),
                        i = f(n.selectOnFocus);
                      if (t.isFocused()) {
                        e.currentTarget.contains(e.target) || t.setFocused(!1);
                        return;
                      }
                      if (e.currentTarget.contains(e.target)) {
                        if ((t.setFocused(!0), null == t.focusedKey())) {
                          var a;
                          let n = e.relatedTarget;
                          null !=
                            (a =
                              n &&
                              e.currentTarget.compareDocumentPosition(n) &
                                Node.DOCUMENT_POSITION_FOLLOWING
                                ? t.lastSelectedKey() ?? r.getLastKey?.()
                                : t.firstSelectedKey() ?? r.getFirstKey?.()) &&
                            (t.setFocusedKey(a), i && t.replaceSelection(a));
                        } else if (!f(n.isVirtualized)) {
                          let e = o();
                          if (e) {
                            (e.scrollTop = l.top), (e.scrollLeft = l.left);
                            let r = e.querySelector(
                              `[data-key="${t.focusedKey()}"]`
                            );
                            r && (ey(r), eO(e, r));
                          }
                        }
                      }
                    },
                    onFocusOut: (e) => {
                      let t = f(n.selectionManager);
                      e.currentTarget.contains(e.relatedTarget) ||
                        t.setFocused(!1);
                    },
                  };
                })(
                  {
                    selectionManager: () => f(e.selectionManager),
                    keyboardDelegate: o,
                    autoFocus: () => f(e.autoFocus),
                    deferAutoFocus: () => f(e.deferAutoFocus),
                    shouldFocusWrap: () => f(e.shouldFocusWrap),
                    disallowEmptySelection: () => f(e.disallowEmptySelection),
                    selectOnFocus: () => f(e.selectOnFocus),
                    disallowTypeAhead: () => f(e.disallowTypeAhead),
                    shouldUseVirtualFocus: () => f(e.shouldUseVirtualFocus),
                    allowsTabNavigation: () => f(e.allowsTabNavigation),
                    isVirtualized: () => f(e.isVirtualized),
                    scrollToKey: (t) => f(e.scrollToKey)?.(t),
                    orientation: () => f(e.orientation),
                  },
                  t
                );
              })(
                {
                  selectionManager: n.listState().selectionManager,
                  collection: n.listState().collection,
                  autoFocus: n.autoFocus,
                  deferAutoFocus: !0,
                  shouldFocusWrap: !0,
                  disallowTypeAhead: () =>
                    !n.listState().selectionManager().isFocused(),
                  orientation: () =>
                    "horizontal" === r.orientation()
                      ? "vertical"
                      : "horizontal",
                },
                () => t
              );
            !(function (e, t) {
              let [r, n] = (0, a.createSignal)(!1),
                o = {
                  pause() {
                    n(!0);
                  },
                  resume() {
                    n(!1);
                  },
                },
                i = null,
                l = (t) => e.onMountAutoFocus?.(t),
                s = (t) => e.onUnmountAutoFocus?.(t),
                u = () => ec(t()),
                c = () => {
                  let e = u().createElement("span");
                  return (
                    e.setAttribute("data-focus-trap", ""),
                    (e.tabIndex = 0),
                    Object.assign(e.style, eF),
                    e
                  );
                },
                d = () => {
                  let e = t();
                  return e
                    ? (function e(t, r) {
                        let n = Array.from(t.querySelectorAll(ex)),
                          o = n.filter(eS);
                        return (
                          r && eS(t) && o.unshift(t),
                          o.forEach((t, r) => {
                            if (ed(t) && t.contentDocument) {
                              let n = t.contentDocument.body,
                                i = e(n, !1);
                              o.splice(r, 1, ...i);
                            }
                          }),
                          o
                        );
                      })(e, !0).filter(
                        (e) => !e.hasAttribute("data-focus-trap")
                      )
                    : [];
                },
                p = () => {
                  let e = d();
                  return e.length > 0 ? e[0] : null;
                },
                g = () => {
                  let e = d();
                  return e.length > 0 ? e[e.length - 1] : null;
                },
                h = () => {
                  let e = t();
                  if (!e) return !1;
                  let r = eu(e);
                  return !(!r || es(e, r)) && ek(r);
                };
              (0, a.createEffect)(() => {
                if (a.isServer) return;
                let e = t();
                if (!e) return;
                rN.add(o);
                let r = eu(e),
                  n = es(e, r);
                if (!n) {
                  let t = new CustomEvent(rD, rR);
                  e.addEventListener(rD, l),
                    e.dispatchEvent(t),
                    t.defaultPrevented ||
                      setTimeout(() => {
                        ey(p()), eu(e) === r && ey(e);
                      }, 0);
                }
                (0, a.onCleanup)(() => {
                  e.removeEventListener(rD, l),
                    setTimeout(() => {
                      let t = new CustomEvent(rz, rR);
                      h() && t.preventDefault(),
                        e.addEventListener(rz, s),
                        e.dispatchEvent(t),
                        t.defaultPrevented || ey(r ?? u().body),
                        e.removeEventListener(rz, s),
                        rN.remove(o);
                    }, 0);
                });
              }),
                (0, a.createEffect)(() => {
                  if (a.isServer) return;
                  let n = t();
                  if (!n || !f(e.trapFocus) || r()) return;
                  let o = (e) => {
                      let t = e.target;
                      t?.closest(`[${ti}]`) || (es(n, t) ? (i = t) : ey(i));
                    },
                    l = (e) => {
                      let t = e.relatedTarget,
                        r = t ?? eu(n);
                      r?.closest(`[${ti}]`) || es(n, r) || ey(i);
                    };
                  u().addEventListener("focusin", o),
                    u().addEventListener("focusout", l),
                    (0, a.onCleanup)(() => {
                      u().removeEventListener("focusin", o),
                        u().removeEventListener("focusout", l);
                    });
                }),
                (0, a.createEffect)(() => {
                  if (a.isServer) return;
                  let n = t();
                  if (!n || !f(e.trapFocus) || r()) return;
                  let o = c();
                  n.insertAdjacentElement("afterbegin", o);
                  let i = c();
                  function l(e) {
                    let t = p(),
                      r = g();
                    e.relatedTarget === t ? ey(r) : ey(t);
                  }
                  n.insertAdjacentElement("beforeend", i),
                    o.addEventListener("focusin", l),
                    i.addEventListener("focusin", l);
                  let s = new MutationObserver((e) => {
                    for (let t of e)
                      t.previousSibling === i &&
                        (i.remove(), n.insertAdjacentElement("beforeend", i)),
                        t.nextSibling === o &&
                          (o.remove(),
                          n.insertAdjacentElement("afterbegin", o));
                  });
                  s.observe(n, { childList: !0, subtree: !1 }),
                    (0, a.onCleanup)(() => {
                      o.removeEventListener("focusin", l),
                        i.removeEventListener("focusin", l),
                        o.remove(),
                        i.remove(),
                        s.disconnect();
                    });
                });
            })(
              {
                trapFocus: () => h() && n.isOpen(),
                onMountAutoFocus: (e) => {
                  void 0 === o && u.onOpenAutoFocus?.(e);
                },
                onUnmountAutoFocus: u.onCloseAutoFocus,
              },
              () => t
            );
            let y = (e) => {
                u.onEscapeKeyDown?.(e), o?.setAutoFocusMenu(!1), n.close(!0);
              },
              b = (e) => {
                u.onFocusOutside?.(e), r.isModal() && e.preventDefault();
              };
            (0, a.createEffect)(() =>
              (0, a.onCleanup)(n.registerContentId(u.id))
            );
            let v = {
              ref: Q((e) => {
                n.setContentRef(e), (t = e);
              }, u.ref),
              role: "menu",
              get id() {
                return u.id;
              },
              get tabIndex() {
                return m.tabIndex();
              },
              get "aria-labelledby"() {
                return n.triggerId();
              },
              onKeyDown: em([
                u.onKeyDown,
                m.onKeyDown,
                (e) => {
                  if (
                    es(e.currentTarget, e.target) &&
                    ("Tab" === e.key && n.isOpen() && e.preventDefault(),
                    void 0 !== o &&
                      "true" !== e.currentTarget.getAttribute("aria-haspopup"))
                  )
                    switch (e.key) {
                      case nr.next(l(), r.orientation()):
                        e.stopPropagation(),
                          e.preventDefault(),
                          n.close(!0),
                          o.setAutoFocusMenu(!0),
                          o.nextMenu();
                        break;
                      case nr.previous(l(), r.orientation()):
                        if (e.currentTarget.hasAttribute("data-closed")) break;
                        e.stopPropagation(),
                          e.preventDefault(),
                          n.close(!0),
                          o.setAutoFocusMenu(!0),
                          o.previousMenu();
                    }
                },
              ]),
              onMouseDown: em([u.onMouseDown, m.onMouseDown]),
              onFocusIn: em([u.onFocusIn, m.onFocusIn]),
              onFocusOut: em([u.onFocusOut, m.onFocusOut]),
              onPointerEnter: (e) => {
                eh(e, u.onPointerEnter),
                  n.isOpen() &&
                    (n
                      .parentMenuContext()
                      ?.listState()
                      .selectionManager()
                      .setFocused(!1),
                    n
                      .parentMenuContext()
                      ?.listState()
                      .selectionManager()
                      .setFocusedKey(void 0));
              },
              onPointerMove: (e) => {
                if ((eh(e, u.onPointerMove), "mouse" !== e.pointerType)) return;
                let t = e.target,
                  r = d !== e.clientX;
                es(e.currentTarget, t) &&
                  r &&
                  (n.setPointerDir(e.clientX > d ? "right" : "left"),
                  (d = e.clientX));
              },
              get "data-orientation"() {
                return r.orientation();
              },
            };
            return (0, a.createComponent)(a.Show, {
              get when() {
                return n.contentPresent();
              },
              get children() {
                return (0, a.createComponent)(a.Show, {
                  get when() {
                    return void 0 === i || null != n.parentMenuContext();
                  },
                  get fallback() {
                    return (0, a.createComponent)(
                      eR,
                      (0, a.mergeProps)({ as: "div" }, () => n.dataset(), v, c)
                    );
                  },
                  get children() {
                    return (0, a.createComponent)(rh.Positioner, {
                      get children() {
                        return (0, a.createComponent)(
                          rv,
                          (0, a.mergeProps)(
                            {
                              get disableOutsidePointerEvents() {
                                return (0, a.memo)(() => !!h())() && n.isOpen();
                              },
                              get excludedElements() {
                                return [n.triggerRef];
                              },
                              bypassTopMostLayerCheck: !0,
                              get style() {
                                return eo(
                                  {
                                    "--kb-menu-content-transform-origin":
                                      "var(--kb-popper-content-transform-origin)",
                                    position: "relative",
                                  },
                                  u.style
                                );
                              },
                              onEscapeKeyDown: y,
                              onFocusOutside: b,
                              get onDismiss() {
                                return n.close;
                              },
                            },
                            () => n.dataset(),
                            v,
                            c
                          )
                        );
                      },
                    });
                  },
                });
              },
            });
          }
          function ns(e) {
            let t;
            let r = r9(),
              n = r3(),
              [o, i] = (0, a.splitProps)(e, ["ref"]);
            return (
              r0({
                element: () => t ?? null,
                enabled: () => n.contentPresent() && r.preventScroll(),
              }),
              (0, a.createComponent)(
                na,
                (0, a.mergeProps)(
                  {
                    ref(e) {
                      let r = Q((e) => {
                        t = e;
                      }, o.ref);
                      "function" == typeof r && r(e);
                    },
                  },
                  i
                )
              )
            );
          }
          var nu = (0, a.createContext)();
          function nc(e) {
            let t = r9(),
              r = eA(
                { id: t.generateId(`group-${(0, a.createUniqueId)()}`) },
                e
              ),
              [n, o] = (0, a.createSignal)(),
              i = { generateId: ea(() => r.id), registerLabelId: eI(o) };
            return (0, a.createComponent)(nu.Provider, {
              value: i,
              get children() {
                return (0, a.createComponent)(
                  eR,
                  (0, a.mergeProps)(
                    {
                      as: "div",
                      role: "group",
                      get "aria-labelledby"() {
                        return n();
                      },
                    },
                    r
                  )
                );
              },
            });
          }
          function nd(e) {
            let t = (function () {
                let e = (0, a.useContext)(nu);
                if (void 0 === e)
                  throw Error(
                    "[kobalte]: `useMenuGroupContext` must be used within a `Menu.Group` component"
                  );
                return e;
              })(),
              r = eA({ id: t.generateId("label") }, e),
              [n, o] = (0, a.splitProps)(r, ["id"]);
            return (
              (0, a.createEffect)(() =>
                (0, a.onCleanup)(t.registerLabelId(n.id))
              ),
              (0, a.createComponent)(
                eR,
                (0, a.mergeProps)(
                  {
                    as: "span",
                    get id() {
                      return n.id;
                    },
                    "aria-hidden": "true",
                  },
                  o
                )
              )
            );
          }
          function nf(e) {
            let t = r3(),
              r = eA({ children: "\u25bc" }, e);
            return (0, a.createComponent)(
              eR,
              (0, a.mergeProps)(
                { as: "span", "aria-hidden": "true" },
                () => t.dataset(),
                r
              )
            );
          }
          function np(e) {
            return (0, a.createComponent)(
              r8,
              (0, a.mergeProps)({ role: "menuitem", closeOnSelect: !0 }, e)
            );
          }
          function ng(e) {
            let t = r4(),
              r = eA({ id: t.generateId("description") }, e),
              [n, o] = (0, a.splitProps)(r, ["id"]);
            return (
              (0, a.createEffect)(() =>
                (0, a.onCleanup)(t.registerDescription(n.id))
              ),
              (0, a.createComponent)(
                eR,
                (0, a.mergeProps)(
                  {
                    as: "div",
                    get id() {
                      return n.id;
                    },
                  },
                  () => t.dataset(),
                  o
                )
              )
            );
          }
          function nh(e) {
            let t = r4(),
              r = eA({ id: t.generateId("indicator") }, e),
              [n, o] = (0, a.splitProps)(r, ["forceMount"]);
            return (0, a.createComponent)(a.Show, {
              get when() {
                return n.forceMount || t.isChecked();
              },
              get children() {
                return (0, a.createComponent)(
                  eR,
                  (0, a.mergeProps)({ as: "div" }, () => t.dataset(), o)
                );
              },
            });
          }
          function nm(e) {
            let t = r4(),
              r = eA({ id: t.generateId("label") }, e),
              [n, o] = (0, a.splitProps)(r, ["ref", "id"]);
            return (
              (0, a.createEffect)(() =>
                (0, a.onCleanup)(t.registerLabel(n.id))
              ),
              (0, a.createComponent)(
                eR,
                (0, a.mergeProps)(
                  {
                    as: "div",
                    ref(e) {
                      let r = Q(t.setLabelRef, n.ref);
                      "function" == typeof r && r(e);
                    },
                    get id() {
                      return n.id;
                    },
                  },
                  () => t.dataset(),
                  o
                )
              )
            );
          }
          function ny(e) {
            let t = r3();
            return (0, a.createComponent)(a.Show, {
              get when() {
                return t.contentPresent();
              },
              get children() {
                return (0, a.createComponent)(a.Portal, e);
              },
            });
          }
          var nb = (0, a.createContext)();
          function nv(e) {
            let t = r9(),
              r = t.generateId(`radiogroup-${(0, a.createUniqueId)()}`),
              n = eA({ id: r }, e),
              [o, i] = (0, a.splitProps)(n, [
                "value",
                "defaultValue",
                "onChange",
                "disabled",
              ]),
              [l, s] = eH({
                value: () => o.value,
                defaultValue: () => o.defaultValue,
                onChange: (e) => o.onChange?.(e),
              });
            return (0, a.createComponent)(nb.Provider, {
              value: {
                isDisabled: () => o.disabled,
                isSelectedValue: (e) => e === l(),
                setSelectedValue: s,
              },
              get children() {
                return (0, a.createComponent)(nc, i);
              },
            });
          }
          function nw(e) {
            let t = (function () {
                let e = (0, a.useContext)(nb);
                if (void 0 === e)
                  throw Error(
                    "[kobalte]: `useMenuRadioGroupContext` must be used within a `Menu.RadioGroup` component"
                  );
                return e;
              })(),
              r = eA({ closeOnSelect: !1 }, e),
              [n, o] = (0, a.splitProps)(r, ["value", "onSelect"]);
            return (0, a.createComponent)(
              r8,
              (0, a.mergeProps)(
                {
                  role: "menuitemradio",
                  get checked() {
                    return t.isSelectedValue(n.value);
                  },
                  onSelect: () => {
                    n.onSelect?.(), t.setSelectedValue(n.value);
                  },
                },
                o
              )
            );
          }
          function nx(e) {
            var t;
            let r = r9(),
              n = eX(),
              o = r2(),
              i = nt(),
              l = nl(),
              s = eA(
                {
                  placement:
                    "horizontal" === r.orientation()
                      ? "bottom-start"
                      : "right-start",
                },
                e
              ),
              [u, c] = (0, a.splitProps)(s, [
                "open",
                "defaultOpen",
                "onOpenChange",
              ]),
              d = 0,
              p = null,
              g = "right",
              [h, m] = (0, a.createSignal)(),
              [y, b] = (0, a.createSignal)(),
              [v, w] = (0, a.createSignal)(),
              [x, C] = (0, a.createSignal)(),
              [S, k] = (0, a.createSignal)(!0),
              [$, E] = (0, a.createSignal)(c.placement),
              [M, A] = (0, a.createSignal)([]),
              [q, P] = (0, a.createSignal)([]),
              { DomCollectionProvider: T } = (function (e = {}) {
                let [t, r] = (function (e) {
                  let [t, r] = eH(e);
                  return [() => t() ?? [], r];
                })({
                  value: () => f(e.items),
                  onChange: (t) => e.onItemsChange?.(t),
                });
                !(function (e, t) {
                  if ("function" != typeof IntersectionObserver) {
                    (0, a.createEffect)(() => {
                      let r = setTimeout(() => {
                        eY(e(), t);
                      });
                      (0, a.onCleanup)(() => clearTimeout(r));
                    });
                    return;
                  }
                  let r = [];
                  (0, a.createEffect)(() => {
                    let n = (function (e) {
                        let t = e[0],
                          r = e[e.length - 1]?.ref(),
                          n = t?.ref()?.parentElement;
                        for (; n; ) {
                          if (r && n.contains(r)) return n;
                          n = n.parentElement;
                        }
                        return ec(n).body;
                      })(e()),
                      o = new IntersectionObserver(
                        () => {
                          let n = !!r.length;
                          (r = e()), n && eY(e(), t);
                        },
                        { root: n }
                      );
                    for (let t of e()) {
                      let e = t.ref();
                      e && o.observe(e);
                    }
                    (0, a.onCleanup)(() => o.disconnect());
                  });
                })(t, r);
                let n = (e) => (
                  r((t) => {
                    let r = (function (e, t) {
                      let r = t.ref();
                      if (!r) return -1;
                      let n = e.length;
                      if (!n) return -1;
                      for (; n--; ) {
                        let t = e[n]?.ref();
                        if (t && eZ(t, r)) return n + 1;
                      }
                      return 0;
                    })(t, e);
                    return (function (e, t, r = -1) {
                      return r in e
                        ? [...e.slice(0, r), t, ...e.slice(r)]
                        : [...e, t];
                    })(t, e, r);
                  }),
                  () => {
                    r((t) => {
                      let r = t.filter((t) => t.ref() !== e.ref());
                      return t.length === r.length ? t : r;
                    });
                  }
                );
                return {
                  DomCollectionProvider: (e) =>
                    (0, a.createComponent)(eW.Provider, {
                      value: { registerItem: n },
                      get children() {
                        return e.children;
                      },
                    }),
                };
              })({ items: q, onItemsChange: P }),
              O = rw({
                open: () => u.open,
                defaultOpen: () => u.defaultOpen,
                onOpenChange: (e) => u.onOpenChange?.(e),
              }),
              { present: L } = to({
                show: () => r.forceMount() || O.isOpen(),
                element: () => x() ?? null,
              }),
              F = (function (e) {
                let t = (function (e) {
                    let t = eA(
                        { selectionMode: "none", selectionBehavior: "toggle" },
                        e
                      ),
                      [r, n] = (0, a.createSignal)(!1),
                      [o, i] = (0, a.createSignal)(),
                      l = (0, a.createMemo)(() => {
                        let e = f(t.selectedKeys);
                        return null != e ? new Selection(e) : e;
                      }),
                      s = (0, a.createMemo)(() => {
                        let e = f(t.defaultSelectedKeys);
                        return null != e ? new Selection(e) : new Selection();
                      }),
                      [u, c] = (function (e) {
                        let [t, r] = eH(e);
                        return [() => t() ?? new Selection(), r];
                      })({
                        value: l,
                        defaultValue: s,
                        onChange: (e) => t.onSelectionChange?.(e),
                      }),
                      [d, p] = (0, a.createSignal)(f(t.selectionBehavior));
                    return (
                      (0, a.createEffect)(() => {
                        let e = u();
                        "replace" === f(t.selectionBehavior) &&
                          "toggle" === d() &&
                          "object" == typeof e &&
                          0 === e.size &&
                          p("replace");
                      }),
                      (0, a.createEffect)(() => {
                        p(f(t.selectionBehavior) ?? "toggle");
                      }),
                      {
                        selectionMode: () => f(t.selectionMode),
                        disallowEmptySelection: () =>
                          f(t.disallowEmptySelection) ?? !1,
                        selectionBehavior: d,
                        setSelectionBehavior: p,
                        isFocused: r,
                        setFocused: n,
                        focusedKey: o,
                        setFocusedKey: i,
                        selectedKeys: u,
                        setSelectedKeys: (e) => {
                          (f(t.allowDuplicateSelectionEvents) ||
                            !(function (e, t) {
                              if (e.size !== t.size) return !1;
                              for (let r of e) if (!t.has(r)) return !1;
                              return !0;
                            })(e, u())) &&
                            c(e);
                        },
                      }
                    );
                  })(e),
                  r = (function (e, t = []) {
                    return (0, a.createMemo)(() => {
                      let r = (function e(t) {
                        let r = t.startIndex ?? 0,
                          n = t.startLevel ?? 0,
                          o = [],
                          i = (e) => {
                            if (null == e) return "";
                            let r = t.getKey ?? "key",
                              n = el(r) ? e[r] : r(e);
                            return null != n ? String(n) : "";
                          },
                          l = (e) => {
                            if (null == e) return "";
                            let r = t.getTextValue ?? "textValue",
                              n = el(r) ? e[r] : r(e);
                            return null != n ? String(n) : "";
                          },
                          a = (e) => {
                            if (null == e) return !1;
                            let r = t.getDisabled ?? "disabled";
                            return (el(r) ? e[r] : r(e)) ?? !1;
                          },
                          s = (e) => {
                            if (null != e)
                              return el(t.getSectionChildren)
                                ? e[t.getSectionChildren]
                                : t.getSectionChildren?.(e);
                          };
                        for (let u of t.dataSource) {
                          if (el(u) || "number" == typeof u) {
                            o.push({
                              type: "item",
                              rawValue: u,
                              key: String(u),
                              textValue: String(u),
                              disabled: a(u),
                              level: n,
                              index: r,
                            }),
                              r++;
                            continue;
                          }
                          if (null != s(u)) {
                            o.push({
                              type: "section",
                              rawValue: u,
                              key: "",
                              textValue: "",
                              disabled: !1,
                              level: n,
                              index: r,
                            }),
                              r++;
                            let i = s(u) ?? [];
                            if (i.length > 0) {
                              let l = e({
                                dataSource: i,
                                getKey: t.getKey,
                                getTextValue: t.getTextValue,
                                getDisabled: t.getDisabled,
                                getSectionChildren: t.getSectionChildren,
                                startIndex: r,
                                startLevel: n + 1,
                              });
                              o.push(...l), (r += l.length);
                            }
                          } else
                            o.push({
                              type: "item",
                              rawValue: u,
                              key: i(u),
                              textValue: l(u),
                              disabled: a(u),
                              level: n,
                              index: r,
                            }),
                              r++;
                        }
                        return o;
                      })({
                        dataSource: f(e.dataSource),
                        getKey: f(e.getKey),
                        getTextValue: f(e.getTextValue),
                        getDisabled: f(e.getDisabled),
                        getSectionChildren: f(e.getSectionChildren),
                      });
                      for (let e = 0; e < t.length; e++) t[e]();
                      return e.factory(r);
                    });
                  })(
                    {
                      dataSource: () => f(e.dataSource),
                      getKey: () => f(e.getKey),
                      getTextValue: () => f(e.getTextValue),
                      getDisabled: () => f(e.getDisabled),
                      getSectionChildren: () => f(e.getSectionChildren),
                      factory: (t) => new tr(e.filter ? e.filter(t) : t),
                    },
                    [() => e.filter]
                  ),
                  n = new tt(r, t);
                return (
                  (0, a.createComputed)(() => {
                    let e = t.focusedKey();
                    null == e || r().getItem(e) || t.setFocusedKey(void 0);
                  }),
                  { collection: r, selectionManager: () => n }
                );
              })({ selectionMode: "none", dataSource: q }),
              I = (e) => {
                k(e), O.open();
              },
              D = (e = !1) => {
                O.close(), e && o && o.close(!0);
              },
              z = () => {
                let e = x();
                e &&
                  (ey(e),
                  F.selectionManager().setFocused(!0),
                  F.selectionManager().setFocusedKey(void 0));
              },
              R = () => {
                null != l ? setTimeout(() => z()) : z();
              },
              N = (e) => {
                var t;
                let r = g === p?.side;
                return (
                  r &&
                  !!(t = p?.area) &&
                  (function (e, t) {
                    let [r, n] = e,
                      o = !1,
                      i = t.length;
                    for (let e = 0, l = i - 1; e < i; l = e++) {
                      let [a, s] = t[e],
                        [u, c] = t[l],
                        [, d] = t[0 === l ? i - 1 : l - 1] || [0, 0],
                        f = (s - c) * (r - a) - (a - u) * (n - s);
                      if (c < s) {
                        if (n >= c && n < s) {
                          if (0 === f) return !0;
                          f > 0 && (n === c ? n > d && (o = !o) : (o = !o));
                        }
                      } else if (s < c) {
                        if (n > s && n <= c) {
                          if (0 === f) return !0;
                          f < 0 && (n === c ? n < d && (o = !o) : (o = !o));
                        }
                      } else if (
                        n == s &&
                        ((r >= u && r <= a) || (r >= a && r <= u))
                      )
                        return !0;
                    }
                    return o;
                  })([e.clientX, e.clientY], t)
                );
              };
            (t = {
              isDisabled: () => !(null == o && O.isOpen() && r.isModal()),
              targets: () => [x(), ...M()].filter(Boolean),
            }),
              (0, a.createEffect)(() => {
                f(t.isDisabled) ||
                  (0, a.onCleanup)(
                    (function (e, t = document.body) {
                      let r = new Set(e),
                        n = new Set(),
                        o = (e) => {
                          for (let t of e.querySelectorAll(
                            `[data-live-announcer], [${ti}]`
                          ))
                            r.add(t);
                          let t = (e) => {
                              if (
                                r.has(e) ||
                                (e.parentElement &&
                                  n.has(e.parentElement) &&
                                  "row" !==
                                    e.parentElement.getAttribute("role"))
                              )
                                return NodeFilter.FILTER_REJECT;
                              for (let t of r)
                                if (e.contains(t))
                                  return NodeFilter.FILTER_SKIP;
                              return NodeFilter.FILTER_ACCEPT;
                            },
                            o = document.createTreeWalker(
                              e,
                              NodeFilter.SHOW_ELEMENT,
                              { acceptNode: t }
                            ),
                            l = t(e);
                          if (
                            (l === NodeFilter.FILTER_ACCEPT && i(e),
                            l !== NodeFilter.FILTER_REJECT)
                          ) {
                            let e = o.nextNode();
                            for (; null != e; ) i(e), (e = o.nextNode());
                          }
                        },
                        i = (e) => {
                          let t = rK.get(e) ?? 0;
                          ("true" !== e.getAttribute("aria-hidden") ||
                            0 !== t) &&
                            (0 === t && e.setAttribute("aria-hidden", "true"),
                            n.add(e),
                            rK.set(e, t + 1));
                        };
                      rB.length && rB[rB.length - 1].disconnect(), o(t);
                      let l = new MutationObserver((e) => {
                        for (let t of e)
                          if (
                            "childList" === t.type &&
                            0 !== t.addedNodes.length &&
                            ![...r, ...n].some((e) => e.contains(t.target))
                          ) {
                            for (let e of t.removedNodes)
                              e instanceof Element &&
                                (r.delete(e), n.delete(e));
                            for (let e of t.addedNodes)
                              (e instanceof HTMLElement ||
                                e instanceof SVGElement) &&
                              ("true" === e.dataset.liveAnnouncer ||
                                "true" === e.dataset.reactAriaTopLayer)
                                ? r.add(e)
                                : e instanceof Element && o(e);
                          }
                      });
                      l.observe(t, { childList: !0, subtree: !0 });
                      let a = {
                        observe() {
                          l.observe(t, { childList: !0, subtree: !0 });
                        },
                        disconnect() {
                          l.disconnect();
                        },
                      };
                      return (
                        rB.push(a),
                        () => {
                          for (let e of (l.disconnect(), n)) {
                            let t = rK.get(e);
                            if (null == t) return;
                            1 === t
                              ? (e.removeAttribute("aria-hidden"), rK.delete(e))
                              : rK.set(e, t - 1);
                          }
                          a === rB[rB.length - 1]
                            ? (rB.pop(),
                              rB.length && rB[rB.length - 1].observe())
                            : rB.splice(rB.indexOf(a), 1);
                        }
                      );
                    })(f(t.targets), f(t.root))
                  );
              }),
              (0, a.createEffect)(() => {
                let e = x();
                if (!e || !o) return;
                let t = o.registerNestedMenu(e);
                (0, a.onCleanup)(() => {
                  t();
                });
              }),
              (0, a.createEffect)(() => {
                void 0 === o && i?.registerMenu(r.value(), [x(), ...M()]);
              }),
              (0, a.createEffect)(() => {
                void 0 === o &&
                  void 0 !== i &&
                  (i.value() === r.value()
                    ? (v()?.focus(), i.autoFocusMenu() && I(!0))
                    : D());
              }),
              (0, a.createEffect)(() => {
                void 0 === o &&
                  void 0 !== i &&
                  O.isOpen() &&
                  i.setValue(r.value());
              }),
              (0, a.onCleanup)(() => {
                void 0 === o && i?.unregisterMenu(r.value());
              });
            let K = (0, a.createMemo)(() => ({
                "data-expanded": O.isOpen() ? "" : void 0,
                "data-closed": O.isOpen() ? void 0 : "",
              })),
              B = {
                dataset: K,
                isOpen: O.isOpen,
                contentPresent: L,
                nestedMenus: M,
                currentPlacement: $,
                pointerGraceTimeoutId: () => d,
                autoFocus: S,
                listState: () => F,
                parentMenuContext: () => o,
                triggerRef: v,
                contentRef: x,
                triggerId: h,
                contentId: y,
                setTriggerRef: w,
                setContentRef: C,
                open: I,
                close: D,
                toggle: (e) => {
                  k(e), O.toggle();
                },
                focusContent: R,
                onItemEnter: (e) => {
                  N(e) && e.preventDefault();
                },
                onItemLeave: (e) => {
                  N(e) || R();
                },
                onTriggerLeave: (e) => {
                  N(e) && e.preventDefault();
                },
                setPointerDir: (e) => (g = e),
                setPointerGraceTimeoutId: (e) => (d = e),
                setPointerGraceIntent: (e) => (p = e),
                registerNestedMenu: (e) => {
                  A((t) => [...t, e]);
                  let t = o?.registerNestedMenu(e);
                  return () => {
                    A((t) => ei(t, e)), t?.();
                  };
                },
                registerItemToParentDomCollection: n?.registerItem,
                registerTriggerId: eI(m),
                registerContentId: eI(b),
              };
            return (0, a.createComponent)(T, {
              get children() {
                return (0, a.createComponent)(r1.Provider, {
                  value: B,
                  get children() {
                    return (0, a.createComponent)(a.Show, {
                      when: void 0 === l,
                      get fallback() {
                        return c.children;
                      },
                      get children() {
                        return (0, a.createComponent)(
                          rh,
                          (0, a.mergeProps)(
                            {
                              anchorRef: v,
                              contentRef: x,
                              onCurrentPlacementChange: E,
                            },
                            c
                          )
                        );
                      },
                    });
                  },
                });
              },
            });
          }
          function nC(e) {
            let { direction: t } = e6();
            return (0, a.createComponent)(
              nx,
              (0, a.mergeProps)(
                {
                  get placement() {
                    return "rtl" === t() ? "left-start" : "right-start";
                  },
                  flip: !0,
                },
                e
              )
            );
          }
          function nS(e) {
            let t = r3(),
              r = r9(),
              [n, o] = (0, a.splitProps)(e, ["onFocusOutside", "onKeyDown"]),
              { direction: i } = e6();
            return (0, a.createComponent)(
              na,
              (0, a.mergeProps)(
                {
                  onOpenAutoFocus: (e) => {
                    e.preventDefault();
                  },
                  onCloseAutoFocus: (e) => {
                    e.preventDefault();
                  },
                  onFocusOutside: (e) => {
                    n.onFocusOutside?.(e);
                    let r = e.target;
                    es(t.triggerRef(), r) || t.close();
                  },
                  onKeyDown: (e) => {
                    var o, l;
                    eh(e, n.onKeyDown);
                    let a = es(e.currentTarget, e.target),
                      s = ((o = i()),
                      (l = r.orientation()),
                      "ltr" === o
                        ? ["horizontal" === l ? "ArrowLeft" : "ArrowUp"]
                        : [
                            "horizontal" === l ? "ArrowRight" : "ArrowDown",
                          ]).includes(e.key),
                      u = null != t.parentMenuContext();
                    a && s && u && (t.close(), ey(t.triggerRef()));
                  },
                },
                o
              )
            );
          }
          var nk = ["Enter", " "],
            n$ = {
              open: (e, t) =>
                "ltr" === e
                  ? [...nk, "horizontal" === t ? "ArrowRight" : "ArrowDown"]
                  : [...nk, "horizontal" === t ? "ArrowLeft" : "ArrowUp"],
            };
          function nE(e) {
            let t;
            let r = r9(),
              n = r3(),
              o = eA(
                { id: r.generateId(`sub-trigger-${(0, a.createUniqueId)()}`) },
                e
              ),
              [i, l] = (0, a.splitProps)(o, [
                "ref",
                "id",
                "textValue",
                "disabled",
                "onPointerMove",
                "onPointerLeave",
                "onPointerDown",
                "onPointerUp",
                "onClick",
                "onKeyDown",
                "onMouseDown",
                "onFocus",
              ]),
              s = null,
              u = () => {
                a.isServer || (s && window.clearTimeout(s), (s = null));
              },
              { direction: c } = e6(),
              d = () => i.id,
              f = () => {
                let e = n.parentMenuContext();
                if (null == e)
                  throw Error(
                    "[kobalte]: `Menu.SubTrigger` must be used within a `Menu.Sub` component"
                  );
                return e.listState().selectionManager();
              },
              p = () => n.listState().collection(),
              g = () => f().focusedKey() === d(),
              h = te(
                {
                  key: d,
                  selectionManager: f,
                  shouldSelectOnPressUp: !0,
                  allowsDifferentPressOrigin: !0,
                  disabled: () => i.disabled,
                },
                () => t
              ),
              m = (e) => {
                eh(e, i.onClick), n.isOpen() || i.disabled || n.open(!0);
              },
              y = (e) => {
                eh(e, i.onKeyDown),
                  !e.repeat &&
                    !i.disabled &&
                    n$.open(c(), r.orientation()).includes(e.key) &&
                    (e.stopPropagation(),
                    e.preventDefault(),
                    f().setFocused(!1),
                    f().setFocusedKey(void 0),
                    n.isOpen() || n.open("first"),
                    n.focusContent(),
                    n.listState().selectionManager().setFocused(!0),
                    n
                      .listState()
                      .selectionManager()
                      .setFocusedKey(p().getFirstKey()));
              };
            return (
              (0, a.createEffect)(() => {
                if (null == n.registerItemToParentDomCollection)
                  throw Error(
                    "[kobalte]: `Menu.SubTrigger` must be used within a `Menu.Sub` component"
                  );
                let e = n.registerItemToParentDomCollection({
                  ref: () => t,
                  type: "item",
                  key: d(),
                  textValue: i.textValue ?? t?.textContent ?? "",
                  disabled: i.disabled ?? !1,
                });
                (0, a.onCleanup)(e);
              }),
              (0, a.createEffect)(
                (0, a.on)(
                  () => n.parentMenuContext()?.pointerGraceTimeoutId(),
                  (e) => {
                    (0, a.onCleanup)(() => {
                      window.clearTimeout(e),
                        n.parentMenuContext()?.setPointerGraceIntent(null);
                    });
                  }
                )
              ),
              (0, a.createEffect)(() =>
                (0, a.onCleanup)(n.registerTriggerId(i.id))
              ),
              (0, a.onCleanup)(() => {
                u();
              }),
              (0, a.createComponent)(
                eR,
                (0, a.mergeProps)(
                  {
                    as: "div",
                    ref(e) {
                      let r = Q((e) => {
                        n.setTriggerRef(e), (t = e);
                      }, i.ref);
                      "function" == typeof r && r(e);
                    },
                    get id() {
                      return i.id;
                    },
                    role: "menuitem",
                    get tabIndex() {
                      return h.tabIndex();
                    },
                    "aria-haspopup": "true",
                    get "aria-expanded"() {
                      return n.isOpen();
                    },
                    get "aria-controls"() {
                      return (0, a.memo)(() => !!n.isOpen())()
                        ? n.contentId()
                        : void 0;
                    },
                    get "aria-disabled"() {
                      return i.disabled;
                    },
                    get "data-key"() {
                      return h.dataKey();
                    },
                    get "data-highlighted"() {
                      return g() ? "" : void 0;
                    },
                    get "data-disabled"() {
                      return i.disabled ? "" : void 0;
                    },
                    get onPointerDown() {
                      return em([i.onPointerDown, h.onPointerDown]);
                    },
                    get onPointerUp() {
                      return em([i.onPointerUp, h.onPointerUp]);
                    },
                    get onClick() {
                      return em([m, h.onClick]);
                    },
                    get onKeyDown() {
                      return em([y, h.onKeyDown]);
                    },
                    get onMouseDown() {
                      return em([i.onMouseDown, h.onMouseDown]);
                    },
                    get onFocus() {
                      return em([i.onFocus, h.onFocus]);
                    },
                    onPointerMove: (e) => {
                      if ((eh(e, i.onPointerMove), "mouse" !== e.pointerType))
                        return;
                      let t = n.parentMenuContext();
                      if ((t?.onItemEnter(e), !e.defaultPrevented)) {
                        if (i.disabled) {
                          t?.onItemLeave(e);
                          return;
                        }
                        n.isOpen() ||
                          s ||
                          (n.parentMenuContext()?.setPointerGraceIntent(null),
                          (s = window.setTimeout(() => {
                            n.open(!1), u();
                          }, 100))),
                          t?.onItemEnter(e),
                          e.defaultPrevented ||
                            (n.listState().selectionManager().isFocused() &&
                              (n.listState().selectionManager().setFocused(!1),
                              n
                                .listState()
                                .selectionManager()
                                .setFocusedKey(void 0)),
                            ey(e.currentTarget),
                            t?.listState().selectionManager().setFocused(!0),
                            t
                              ?.listState()
                              .selectionManager()
                              .setFocusedKey(d()));
                      }
                    },
                    onPointerLeave: (e) => {
                      if ((eh(e, i.onPointerLeave), "mouse" !== e.pointerType))
                        return;
                      u();
                      let t = n.parentMenuContext(),
                        r = n.contentRef();
                      if (r) {
                        t?.setPointerGraceIntent({
                          area: (function (e, t, r) {
                            let n = e.split("-")[0],
                              o = r.getBoundingClientRect(),
                              i = [],
                              l = t.clientX,
                              a = t.clientY;
                            switch (n) {
                              case "top":
                                i.push([l, a + 5]),
                                  i.push([o.left, o.bottom]),
                                  i.push([o.left, o.top]),
                                  i.push([o.right, o.top]),
                                  i.push([o.right, o.bottom]);
                                break;
                              case "right":
                                i.push([l - 5, a]),
                                  i.push([o.left, o.top]),
                                  i.push([o.right, o.top]),
                                  i.push([o.right, o.bottom]),
                                  i.push([o.left, o.bottom]);
                                break;
                              case "bottom":
                                i.push([l, a - 5]),
                                  i.push([o.right, o.top]),
                                  i.push([o.right, o.bottom]),
                                  i.push([o.left, o.bottom]),
                                  i.push([o.left, o.top]);
                                break;
                              case "left":
                                i.push([l + 5, a]),
                                  i.push([o.right, o.bottom]),
                                  i.push([o.left, o.bottom]),
                                  i.push([o.left, o.top]),
                                  i.push([o.right, o.top]);
                            }
                            return i;
                          })(n.currentPlacement(), e, r),
                          side: n.currentPlacement().split("-")[0],
                        }),
                          window.clearTimeout(t?.pointerGraceTimeoutId());
                        let o = window.setTimeout(() => {
                          t?.setPointerGraceIntent(null);
                        }, 300);
                        t?.setPointerGraceTimeoutId(o);
                      } else {
                        if ((t?.onTriggerLeave(e), e.defaultPrevented)) return;
                        t?.setPointerGraceIntent(null);
                      }
                      t?.onItemLeave(e);
                    },
                  },
                  () => n.dataset(),
                  l
                )
              )
            );
          }
          function nM(e) {
            let t = nt(),
              r = `menu-${(0, a.createUniqueId)()}`,
              n = eA({ id: r, modal: !0 }, e),
              [o, i] = (0, a.splitProps)(n, [
                "id",
                "modal",
                "preventScroll",
                "forceMount",
                "open",
                "defaultOpen",
                "onOpenChange",
                "value",
                "orientation",
              ]),
              l = rw({
                open: () => o.open,
                defaultOpen: () => o.defaultOpen,
                onOpenChange: (e) => o.onOpenChange?.(e),
              }),
              s = {
                isModal: () => o.modal ?? !0,
                preventScroll: () => o.preventScroll ?? s.isModal(),
                forceMount: () => o.forceMount ?? !1,
                generateId: ea(() => o.id),
                value: () => o.value,
                orientation: () =>
                  o.orientation ?? t?.orientation() ?? "horizontal",
              };
            return (0, a.createComponent)(r6.Provider, {
              value: s,
              get children() {
                return (0, a.createComponent)(
                  nx,
                  (0, a.mergeProps)(
                    {
                      get open() {
                        return l.isOpen();
                      },
                      get onOpenChange() {
                        return l.setIsOpen;
                      },
                    },
                    i
                  )
                );
              },
            });
          }
          function nA(e) {
            let t;
            let r = eA({ orientation: "horizontal" }, e),
              [n, o] = (0, a.splitProps)(r, ["ref", "orientation"]),
              i = eD(
                () => t,
                () => "hr"
              );
            return (0, a.createComponent)(
              eR,
              (0, a.mergeProps)(
                {
                  as: "hr",
                  ref(e) {
                    let r = Q((e) => (t = e), n.ref);
                    "function" == typeof r && r(e);
                  },
                  get role() {
                    return "hr" !== i() ? "separator" : void 0;
                  },
                  get "aria-orientation"() {
                    return "vertical" === n.orientation ? "vertical" : void 0;
                  },
                  get "data-orientation"() {
                    return n.orientation;
                  },
                },
                o
              )
            );
          }
          eQ({}, { Root: () => nA, Separator: () => nq });
          var nq = nA,
            nP = {};
          function nT(e) {
            let t = r9(),
              r = r3(),
              [n, o] = (0, a.splitProps)(e, [
                "onCloseAutoFocus",
                "onInteractOutside",
              ]),
              i = !1;
            return (0, a.createComponent)(
              ns,
              (0, a.mergeProps)(
                {
                  onCloseAutoFocus: (e) => {
                    n.onCloseAutoFocus?.(e),
                      i || ey(r.triggerRef()),
                      (i = !1),
                      e.preventDefault();
                  },
                  onInteractOutside: (e) => {
                    n.onInteractOutside?.(e),
                      (!t.isModal() || e.detail.isContextMenu) && (i = !0);
                  },
                },
                o
              )
            );
          }
          function nO(e) {
            let t = `dropdownmenu-${(0, a.createUniqueId)()}`,
              r = eA({ id: t }, e);
            return (0, a.createComponent)(nM, r);
          }
          eQ(nP, {
            Arrow: () => rd,
            CheckboxItem: () => r7,
            Content: () => nT,
            DropdownMenu: () => nL,
            Group: () => nc,
            GroupLabel: () => nd,
            Icon: () => nf,
            Item: () => np,
            ItemDescription: () => ng,
            ItemIndicator: () => nh,
            ItemLabel: () => nm,
            Portal: () => ny,
            RadioGroup: () => nv,
            RadioItem: () => nw,
            Root: () => nO,
            Separator: () => nA,
            Sub: () => nC,
            SubContent: () => nS,
            SubTrigger: () => nE,
            Trigger: () => no,
          });
          var nL = Object.assign(nO, {
              Arrow: rd,
              CheckboxItem: r7,
              Content: nT,
              Group: nc,
              GroupLabel: nd,
              Icon: nf,
              Item: np,
              ItemDescription: ng,
              ItemIndicator: nh,
              ItemLabel: nm,
              Portal: ny,
              RadioGroup: nv,
              RadioItem: nw,
              Separator: nA,
              Sub: nC,
              SubContent: nS,
              SubTrigger: nE,
              Trigger: no,
            }),
            nF = {
              colors: {
                inherit: "inherit",
                current: "currentColor",
                transparent: "transparent",
                black: "#000000",
                white: "#ffffff",
                neutral: {
                  50: "#f9fafb",
                  100: "#f2f4f7",
                  200: "#eaecf0",
                  300: "#d0d5dd",
                  400: "#98a2b3",
                  500: "#667085",
                  600: "#475467",
                  700: "#344054",
                  800: "#1d2939",
                  900: "#101828",
                },
                darkGray: {
                  50: "#525c7a",
                  100: "#49536e",
                  200: "#414962",
                  300: "#394056",
                  400: "#313749",
                  500: "#292e3d",
                  600: "#212530",
                  700: "#191c24",
                  800: "#111318",
                  900: "#0b0d10",
                },
                gray: {
                  50: "#f9fafb",
                  100: "#f2f4f7",
                  200: "#eaecf0",
                  300: "#d0d5dd",
                  400: "#98a2b3",
                  500: "#667085",
                  600: "#475467",
                  700: "#344054",
                  800: "#1d2939",
                  900: "#101828",
                },
                blue: {
                  25: "#F5FAFF",
                  50: "#EFF8FF",
                  100: "#D1E9FF",
                  200: "#B2DDFF",
                  300: "#84CAFF",
                  400: "#53B1FD",
                  500: "#2E90FA",
                  600: "#1570EF",
                  700: "#175CD3",
                  800: "#1849A9",
                  900: "#194185",
                },
                green: {
                  25: "#F6FEF9",
                  50: "#ECFDF3",
                  100: "#D1FADF",
                  200: "#A6F4C5",
                  300: "#6CE9A6",
                  400: "#32D583",
                  500: "#12B76A",
                  600: "#039855",
                  700: "#027A48",
                  800: "#05603A",
                  900: "#054F31",
                },
                red: {
                  50: "#fef2f2",
                  100: "#fee2e2",
                  200: "#fecaca",
                  300: "#fca5a5",
                  400: "#f87171",
                  500: "#ef4444",
                  600: "#dc2626",
                  700: "#b91c1c",
                  800: "#991b1b",
                  900: "#7f1d1d",
                  950: "#450a0a",
                },
                yellow: {
                  25: "#FFFCF5",
                  50: "#FFFAEB",
                  100: "#FEF0C7",
                  200: "#FEDF89",
                  300: "#FEC84B",
                  400: "#FDB022",
                  500: "#F79009",
                  600: "#DC6803",
                  700: "#B54708",
                  800: "#93370D",
                  900: "#7A2E0E",
                },
                purple: {
                  25: "#FAFAFF",
                  50: "#F4F3FF",
                  100: "#EBE9FE",
                  200: "#D9D6FE",
                  300: "#BDB4FE",
                  400: "#9B8AFB",
                  500: "#7A5AF8",
                  600: "#6938EF",
                  700: "#5925DC",
                  800: "#4A1FB8",
                  900: "#3E1C96",
                },
                teal: {
                  25: "#F6FEFC",
                  50: "#F0FDF9",
                  100: "#CCFBEF",
                  200: "#99F6E0",
                  300: "#5FE9D0",
                  400: "#2ED3B7",
                  500: "#15B79E",
                  600: "#0E9384",
                  700: "#107569",
                  800: "#125D56",
                  900: "#134E48",
                },
                pink: {
                  25: "#fdf2f8",
                  50: "#fce7f3",
                  100: "#fbcfe8",
                  200: "#f9a8d4",
                  300: "#f472b6",
                  400: "#ec4899",
                  500: "#db2777",
                  600: "#be185d",
                  700: "#9d174d",
                  800: "#831843",
                  900: "#500724",
                },
                cyan: {
                  25: "#ecfeff",
                  50: "#cffafe",
                  100: "#a5f3fc",
                  200: "#67e8f9",
                  300: "#22d3ee",
                  400: "#06b6d4",
                  500: "#0891b2",
                  600: "#0e7490",
                  700: "#155e75",
                  800: "#164e63",
                  900: "#083344",
                },
              },
              alpha: {
                100: "ff",
                90: "e5",
                80: "cc",
                70: "b3",
                60: "99",
                50: "80",
                40: "66",
                30: "4d",
                20: "33",
                10: "1a",
                0: "00",
              },
              font: {
                size: {
                  "2xs": "calc(var(--tsqd-font-size) * 0.625)",
                  xs: "calc(var(--tsqd-font-size) * 0.75)",
                  sm: "calc(var(--tsqd-font-size) * 0.875)",
                  md: "var(--tsqd-font-size)",
                  lg: "calc(var(--tsqd-font-size) * 1.125)",
                  xl: "calc(var(--tsqd-font-size) * 1.25)",
                  "2xl": "calc(var(--tsqd-font-size) * 1.5)",
                  "3xl": "calc(var(--tsqd-font-size) * 1.875)",
                  "4xl": "calc(var(--tsqd-font-size) * 2.25)",
                  "5xl": "calc(var(--tsqd-font-size) * 3)",
                  "6xl": "calc(var(--tsqd-font-size) * 3.75)",
                  "7xl": "calc(var(--tsqd-font-size) * 4.5)",
                  "8xl": "calc(var(--tsqd-font-size) * 6)",
                  "9xl": "calc(var(--tsqd-font-size) * 8)",
                },
                lineHeight: {
                  xs: "calc(var(--tsqd-font-size) * 1)",
                  sm: "calc(var(--tsqd-font-size) * 1.25)",
                  md: "calc(var(--tsqd-font-size) * 1.5)",
                  lg: "calc(var(--tsqd-font-size) * 1.75)",
                  xl: "calc(var(--tsqd-font-size) * 2)",
                  "2xl": "calc(var(--tsqd-font-size) * 2.25)",
                  "3xl": "calc(var(--tsqd-font-size) * 2.5)",
                  "4xl": "calc(var(--tsqd-font-size) * 2.75)",
                  "5xl": "calc(var(--tsqd-font-size) * 3)",
                  "6xl": "calc(var(--tsqd-font-size) * 3.25)",
                  "7xl": "calc(var(--tsqd-font-size) * 3.5)",
                  "8xl": "calc(var(--tsqd-font-size) * 3.75)",
                  "9xl": "calc(var(--tsqd-font-size) * 4)",
                },
                weight: {
                  thin: "100",
                  extralight: "200",
                  light: "300",
                  normal: "400",
                  medium: "500",
                  semibold: "600",
                  bold: "700",
                  extrabold: "800",
                  black: "900",
                },
              },
              breakpoints: {
                xs: "320px",
                sm: "640px",
                md: "768px",
                lg: "1024px",
                xl: "1280px",
                "2xl": "1536px",
              },
              border: {
                radius: {
                  none: "0px",
                  xs: "calc(var(--tsqd-font-size) * 0.125)",
                  sm: "calc(var(--tsqd-font-size) * 0.25)",
                  md: "calc(var(--tsqd-font-size) * 0.375)",
                  lg: "calc(var(--tsqd-font-size) * 0.5)",
                  xl: "calc(var(--tsqd-font-size) * 0.75)",
                  "2xl": "calc(var(--tsqd-font-size) * 1)",
                  "3xl": "calc(var(--tsqd-font-size) * 1.5)",
                  full: "9999px",
                },
              },
              size: {
                0: "0px",
                0.25: "calc(var(--tsqd-font-size) * 0.0625)",
                0.5: "calc(var(--tsqd-font-size) * 0.125)",
                1: "calc(var(--tsqd-font-size) * 0.25)",
                1.5: "calc(var(--tsqd-font-size) * 0.375)",
                2: "calc(var(--tsqd-font-size) * 0.5)",
                2.5: "calc(var(--tsqd-font-size) * 0.625)",
                3: "calc(var(--tsqd-font-size) * 0.75)",
                3.5: "calc(var(--tsqd-font-size) * 0.875)",
                4: "calc(var(--tsqd-font-size) * 1)",
                4.5: "calc(var(--tsqd-font-size) * 1.125)",
                5: "calc(var(--tsqd-font-size) * 1.25)",
                5.5: "calc(var(--tsqd-font-size) * 1.375)",
                6: "calc(var(--tsqd-font-size) * 1.5)",
                6.5: "calc(var(--tsqd-font-size) * 1.625)",
                7: "calc(var(--tsqd-font-size) * 1.75)",
                8: "calc(var(--tsqd-font-size) * 2)",
                9: "calc(var(--tsqd-font-size) * 2.25)",
                10: "calc(var(--tsqd-font-size) * 2.5)",
                11: "calc(var(--tsqd-font-size) * 2.75)",
                12: "calc(var(--tsqd-font-size) * 3)",
                14: "calc(var(--tsqd-font-size) * 3.5)",
                16: "calc(var(--tsqd-font-size) * 4)",
                20: "calc(var(--tsqd-font-size) * 5)",
                24: "calc(var(--tsqd-font-size) * 6)",
                28: "calc(var(--tsqd-font-size) * 7)",
                32: "calc(var(--tsqd-font-size) * 8)",
                36: "calc(var(--tsqd-font-size) * 9)",
                40: "calc(var(--tsqd-font-size) * 10)",
                44: "calc(var(--tsqd-font-size) * 11)",
                48: "calc(var(--tsqd-font-size) * 12)",
                52: "calc(var(--tsqd-font-size) * 13)",
                56: "calc(var(--tsqd-font-size) * 14)",
                60: "calc(var(--tsqd-font-size) * 15)",
                64: "calc(var(--tsqd-font-size) * 16)",
                72: "calc(var(--tsqd-font-size) * 18)",
                80: "calc(var(--tsqd-font-size) * 20)",
                96: "calc(var(--tsqd-font-size) * 24)",
              },
              shadow: {
                xs: (e = "rgb(0 0 0 / 0.1)") => "0 1px 2px 0 rgb(0 0 0 / 0.05)",
                sm: (e = "rgb(0 0 0 / 0.1)") =>
                  `0 1px 3px 0 ${e}, 0 1px 2px -1px ${e}`,
                md: (e = "rgb(0 0 0 / 0.1)") =>
                  `0 4px 6px -1px ${e}, 0 2px 4px -2px ${e}`,
                lg: (e = "rgb(0 0 0 / 0.1)") =>
                  `0 10px 15px -3px ${e}, 0 4px 6px -4px ${e}`,
                xl: (e = "rgb(0 0 0 / 0.1)") =>
                  `0 20px 25px -5px ${e}, 0 8px 10px -6px ${e}`,
                "2xl": (e = "rgb(0 0 0 / 0.25)") => `0 25px 50px -12px ${e}`,
                inner: (e = "rgb(0 0 0 / 0.05)") => `inset 0 2px 4px 0 ${e}`,
                none: () => "none",
              },
              zIndices: {
                hide: -1,
                auto: "auto",
                base: 0,
                docked: 10,
                dropdown: 1e3,
                sticky: 1100,
                banner: 1200,
                overlay: 1300,
                modal: 1400,
                popover: 1500,
                skipLink: 1600,
                toast: 1700,
                tooltip: 1800,
              },
            },
            nI = (0, a.template)(
              '<svg width=14 height=14 viewBox="0 0 14 14"fill=none xmlns=http://www.w3.org/2000/svg><path d="M13 13L9.00007 9M10.3333 5.66667C10.3333 8.244 8.244 10.3333 5.66667 10.3333C3.08934 10.3333 1 8.244 1 5.66667C1 3.08934 3.08934 1 5.66667 1C8.244 1 10.3333 3.08934 10.3333 5.66667Z"stroke=currentColor stroke-width=1.66667 stroke-linecap=round stroke-linejoin=round>'
            ),
            nD = (0, a.template)(
              '<svg width=24 height=24 viewBox="0 0 24 24"fill=none xmlns=http://www.w3.org/2000/svg><path d="M9 3H15M3 6H21M19 6L18.2987 16.5193C18.1935 18.0975 18.1409 18.8867 17.8 19.485C17.4999 20.0118 17.0472 20.4353 16.5017 20.6997C15.882 21 15.0911 21 13.5093 21H10.4907C8.90891 21 8.11803 21 7.49834 20.6997C6.95276 20.4353 6.50009 20.0118 6.19998 19.485C5.85911 18.8867 5.8065 18.0975 5.70129 16.5193L5 6M10 10.5V15.5M14 10.5V15.5"stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round>'
            ),
            nz = (0, a.template)(
              '<svg width=10 height=6 viewBox="0 0 10 6"fill=none xmlns=http://www.w3.org/2000/svg><path d="M1 1L5 5L9 1"stroke=currentColor stroke-width=1.66667 stroke-linecap=round stroke-linejoin=round>'
            ),
            nR = (0, a.template)(
              '<svg width=12 height=12 viewBox="0 0 16 16"fill=none xmlns=http://www.w3.org/2000/svg><path d="M8 13.3333V2.66667M8 2.66667L4 6.66667M8 2.66667L12 6.66667"stroke=currentColor stroke-width=1.66667 stroke-linecap=round stroke-linejoin=round>'
            ),
            nN = (0, a.template)(
              '<svg width=12 height=12 viewBox="0 0 16 16"fill=none xmlns=http://www.w3.org/2000/svg><path d="M8 2.66667V13.3333M8 13.3333L4 9.33333M8 13.3333L12 9.33333"stroke=currentColor stroke-width=1.66667 stroke-linecap=round stroke-linejoin=round>'
            ),
            nK = (0, a.template)(
              '<svg viewBox="0 0 24 24"height=12 width=12 fill=none xmlns=http://www.w3.org/2000/svg><path d="M12 2v2m0 16v2M4 12H2m4.314-5.686L4.9 4.9m12.786 1.414L19.1 4.9M6.314 17.69 4.9 19.104m12.786-1.414 1.414 1.414M22 12h-2m-3 0a5 5 0 1 1-10 0 5 5 0 0 1 10 0Z"stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round>'
            ),
            nB = (0, a.template)(
              '<svg viewBox="0 0 24 24"height=12 width=12 fill=none xmlns=http://www.w3.org/2000/svg><path d="M22 15.844a10.424 10.424 0 0 1-4.306.925c-5.779 0-10.463-4.684-10.463-10.462 0-1.536.33-2.994.925-4.307A10.464 10.464 0 0 0 2 11.538C2 17.316 6.684 22 12.462 22c4.243 0 7.896-2.526 9.538-6.156Z"stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round>'
            ),
            nj = (0, a.template)(
              '<svg viewBox="0 0 24 24"height=12 width=12 fill=none xmlns=http://www.w3.org/2000/svg><path d="M8 21h8m-4-4v4m-5.2-4h10.4c1.68 0 2.52 0 3.162-.327a3 3 0 0 0 1.311-1.311C22 14.72 22 13.88 22 12.2V7.8c0-1.68 0-2.52-.327-3.162a3 3 0 0 0-1.311-1.311C19.72 3 18.88 3 17.2 3H6.8c-1.68 0-2.52 0-3.162.327a3 3 0 0 0-1.311 1.311C2 5.28 2 6.12 2 7.8v4.4c0 1.68 0 2.52.327 3.162a3 3 0 0 0 1.311 1.311C4.28 17 5.12 17 6.8 17Z"stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round>'
            ),
            nU = (0, a.template)(
              '<svg stroke=currentColor fill=currentColor stroke-width=0 viewBox="0 0 24 24"height=1em width=1em xmlns=http://www.w3.org/2000/svg><path fill=none d="M0 0h24v24H0z"></path><path d="M1 9l2 2c4.97-4.97 13.03-4.97 18 0l2-2C16.93 2.93 7.08 2.93 1 9zm8 8l3 3 3-3a4.237 4.237 0 00-6 0zm-4-4l2 2a7.074 7.074 0 0110 0l2-2C15.14 9.14 8.87 9.14 5 13z">'
            ),
            nV = (0, a.template)(
              '<svg stroke-width=0 viewBox="0 0 24 24"height=1em width=1em xmlns=http://www.w3.org/2000/svg><path fill=none d="M24 .01c0-.01 0-.01 0 0L0 0v24h24V.01zM0 0h24v24H0V0zm0 0h24v24H0V0z"></path><path d="M22.99 9C19.15 5.16 13.8 3.76 8.84 4.78l2.52 2.52c3.47-.17 6.99 1.05 9.63 3.7l2-2zm-4 4a9.793 9.793 0 00-4.49-2.56l3.53 3.53.96-.97zM2 3.05L5.07 6.1C3.6 6.82 2.22 7.78 1 9l1.99 2c1.24-1.24 2.67-2.16 4.2-2.77l2.24 2.24A9.684 9.684 0 005 13v.01L6.99 15a7.042 7.042 0 014.92-2.06L18.98 20l1.27-1.26L3.29 1.79 2 3.05zM9 17l3 3 3-3a4.237 4.237 0 00-6 0z">'
            ),
            nH = (0, a.template)(
              '<svg width=24 height=24 viewBox="0 0 24 24"fill=none xmlns=http://www.w3.org/2000/svg><path d="M9.3951 19.3711L9.97955 20.6856C10.1533 21.0768 10.4368 21.4093 10.7958 21.6426C11.1547 21.8759 11.5737 22.0001 12.0018 22C12.4299 22.0001 12.8488 21.8759 13.2078 21.6426C13.5667 21.4093 13.8503 21.0768 14.024 20.6856L14.6084 19.3711C14.8165 18.9047 15.1664 18.5159 15.6084 18.26C16.0532 18.0034 16.5678 17.8941 17.0784 17.9478L18.5084 18.1C18.9341 18.145 19.3637 18.0656 19.7451 17.8713C20.1265 17.6771 20.4434 17.3763 20.6573 17.0056C20.8715 16.635 20.9735 16.2103 20.9511 15.7829C20.9286 15.3555 20.7825 14.9438 20.5307 14.5978L19.684 13.4344C19.3825 13.0171 19.2214 12.5148 19.224 12C19.2239 11.4866 19.3865 10.9864 19.6884 10.5711L20.5351 9.40778C20.787 9.06175 20.933 8.65007 20.9555 8.22267C20.978 7.79528 20.8759 7.37054 20.6618 7C20.4479 6.62923 20.131 6.32849 19.7496 6.13423C19.3681 5.93997 18.9386 5.86053 18.5129 5.90556L17.0829 6.05778C16.5722 6.11141 16.0577 6.00212 15.6129 5.74556C15.17 5.48825 14.82 5.09736 14.6129 4.62889L14.024 3.31444C13.8503 2.92317 13.5667 2.59072 13.2078 2.3574C12.8488 2.12408 12.4299 1.99993 12.0018 2C11.5737 1.99993 11.1547 2.12408 10.7958 2.3574C10.4368 2.59072 10.1533 2.92317 9.97955 3.31444L9.3951 4.62889C9.18803 5.09736 8.83798 5.48825 8.3951 5.74556C7.95032 6.00212 7.43577 6.11141 6.9251 6.05778L5.49066 5.90556C5.06499 5.86053 4.6354 5.93997 4.25397 6.13423C3.87255 6.32849 3.55567 6.62923 3.34177 7C3.12759 7.37054 3.02555 7.79528 3.04804 8.22267C3.07052 8.65007 3.21656 9.06175 3.46844 9.40778L4.3151 10.5711C4.61704 10.9864 4.77964 11.4866 4.77955 12C4.77964 12.5134 4.61704 13.0137 4.3151 13.4289L3.46844 14.5922C3.21656 14.9382 3.07052 15.3499 3.04804 15.7773C3.02555 16.2047 3.12759 16.6295 3.34177 17C3.55589 17.3706 3.8728 17.6712 4.25417 17.8654C4.63554 18.0596 5.06502 18.1392 5.49066 18.0944L6.92066 17.9422C7.43133 17.8886 7.94587 17.9979 8.39066 18.2544C8.83519 18.511 9.18687 18.902 9.3951 19.3711Z"stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round></path><path d="M12 15C13.6568 15 15 13.6569 15 12C15 10.3431 13.6568 9 12 9C10.3431 9 8.99998 10.3431 8.99998 12C8.99998 13.6569 10.3431 15 12 15Z"stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round>'
            ),
            nG = (0, a.template)(
              '<svg width=24 height=24 viewBox="0 0 24 24"fill=none xmlns=http://www.w3.org/2000/svg><path d="M16 21H16.2C17.8802 21 18.7202 21 19.362 20.673C19.9265 20.3854 20.3854 19.9265 20.673 19.362C21 18.7202 21 17.8802 21 16.2V7.8C21 6.11984 21 5.27976 20.673 4.63803C20.3854 4.07354 19.9265 3.6146 19.362 3.32698C18.7202 3 17.8802 3 16.2 3H7.8C6.11984 3 5.27976 3 4.63803 3.32698C4.07354 3.6146 3.6146 4.07354 3.32698 4.63803C3 5.27976 3 6.11984 3 7.8V8M11.5 12.5L17 7M17 7H12M17 7V12M6.2 21H8.8C9.9201 21 10.4802 21 10.908 20.782C11.2843 20.5903 11.5903 20.2843 11.782 19.908C12 19.4802 12 18.9201 12 17.8V15.2C12 14.0799 12 13.5198 11.782 13.092C11.5903 12.7157 11.2843 12.4097 10.908 12.218C10.4802 12 9.92011 12 8.8 12H6.2C5.0799 12 4.51984 12 4.09202 12.218C3.71569 12.4097 3.40973 12.7157 3.21799 13.092C3 13.5198 3 14.0799 3 15.2V17.8C3 18.9201 3 19.4802 3.21799 19.908C3.40973 20.2843 3.71569 20.5903 4.09202 20.782C4.51984 21 5.07989 21 6.2 21Z"stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round>'
            ),
            n_ = (0, a.template)(
              '<svg width=24 height=24 viewBox="0 0 24 24"fill=none xmlns=http://www.w3.org/2000/svg><path class=copier d="M8 8V5.2C8 4.0799 8 3.51984 8.21799 3.09202C8.40973 2.71569 8.71569 2.40973 9.09202 2.21799C9.51984 2 10.0799 2 11.2 2H18.8C19.9201 2 20.4802 2 20.908 2.21799C21.2843 2.40973 21.5903 2.71569 21.782 3.09202C22 3.51984 22 4.0799 22 5.2V12.8C22 13.9201 22 14.4802 21.782 14.908C21.5903 15.2843 21.2843 15.5903 20.908 15.782C20.4802 16 19.9201 16 18.8 16H16M5.2 22H12.8C13.9201 22 14.4802 22 14.908 21.782C15.2843 21.5903 15.5903 21.2843 15.782 20.908C16 20.4802 16 19.9201 16 18.8V11.2C16 10.0799 16 9.51984 15.782 9.09202C15.5903 8.71569 15.2843 8.40973 14.908 8.21799C14.4802 8 13.9201 8 12.8 8H5.2C4.0799 8 3.51984 8 3.09202 8.21799C2.71569 8.40973 2.40973 8.71569 2.21799 9.09202C2 9.51984 2 10.0799 2 11.2V18.8C2 19.9201 2 20.4802 2.21799 20.908C2.40973 21.2843 2.71569 21.5903 3.09202 21.782C3.51984 22 4.07989 22 5.2 22Z"stroke-width=2 stroke-linecap=round stroke-linejoin=round stroke=currentColor>'
            ),
            nQ = (0, a.template)(
              '<svg width=24 height=24 viewBox="0 0 24 24"fill=none xmlns=http://www.w3.org/2000/svg><path d="M2.5 21.4998L8.04927 19.3655C8.40421 19.229 8.58168 19.1607 8.74772 19.0716C8.8952 18.9924 9.0358 18.901 9.16804 18.7984C9.31692 18.6829 9.45137 18.5484 9.72028 18.2795L21 6.99982C22.1046 5.89525 22.1046 4.10438 21 2.99981C19.8955 1.89525 18.1046 1.89524 17 2.99981L5.72028 14.2795C5.45138 14.5484 5.31692 14.6829 5.20139 14.8318C5.09877 14.964 5.0074 15.1046 4.92823 15.2521C4.83911 15.4181 4.77085 15.5956 4.63433 15.9506L2.5 21.4998ZM2.5 21.4998L4.55812 16.1488C4.7054 15.7659 4.77903 15.5744 4.90534 15.4867C5.01572 15.4101 5.1523 15.3811 5.2843 15.4063C5.43533 15.4351 5.58038 15.5802 5.87048 15.8703L8.12957 18.1294C8.41967 18.4195 8.56472 18.5645 8.59356 18.7155C8.61877 18.8475 8.58979 18.9841 8.51314 19.0945C8.42545 19.2208 8.23399 19.2944 7.85107 19.4417L2.5 21.4998Z"stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round>'
            ),
            nW = (0, a.template)(
              '<svg width=24 height=24 viewBox="0 0 24 24"fill=none xmlns=http://www.w3.org/2000/svg><path d="M7.5 12L10.5 15L16.5 9M7.8 21H16.2C17.8802 21 18.7202 21 19.362 20.673C19.9265 20.3854 20.3854 19.9265 20.673 19.362C21 18.7202 21 17.8802 21 16.2V7.8C21 6.11984 21 5.27976 20.673 4.63803C20.3854 4.07354 19.9265 3.6146 19.362 3.32698C18.7202 3 17.8802 3 16.2 3H7.8C6.11984 3 5.27976 3 4.63803 3.32698C4.07354 3.6146 3.6146 4.07354 3.32698 4.63803C3 5.27976 3 6.11984 3 7.8V16.2C3 17.8802 3 18.7202 3.32698 19.362C3.6146 19.9265 4.07354 20.3854 4.63803 20.673C5.27976 21 6.11984 21 7.8 21Z"stroke-width=2 stroke-linecap=round stroke-linejoin=round>'
            ),
            nX = (0, a.template)(
              '<svg width=24 height=24 viewBox="0 0 24 24"fill=none xmlns=http://www.w3.org/2000/svg><path d="M9 9L15 15M15 9L9 15M7.8 21H16.2C17.8802 21 18.7202 21 19.362 20.673C19.9265 20.3854 20.3854 19.9265 20.673 19.362C21 18.7202 21 17.8802 21 16.2V7.8C21 6.11984 21 5.27976 20.673 4.63803C20.3854 4.07354 19.9265 3.6146 19.362 3.32698C18.7202 3 17.8802 3 16.2 3H7.8C6.11984 3 5.27976 3 4.63803 3.32698C4.07354 3.6146 3.6146 4.07354 3.32698 4.63803C3 5.27976 3 6.11984 3 7.8V16.2C3 17.8802 3 18.7202 3.32698 19.362C3.6146 19.9265 4.07354 20.3854 4.63803 20.673C5.27976 21 6.11984 21 7.8 21Z"stroke=#F04438 stroke-width=2 stroke-linecap=round stroke-linejoin=round>'
            ),
            nZ = (0, a.template)(
              '<svg width=24 height=24 viewBox="0 0 24 24"fill=none stroke=currentColor stroke-width=2 xmlns=http://www.w3.org/2000/svg><rect class=list width=20 height=20 y=2 x=2 rx=2></rect><line class=list-item y1=7 y2=7 x1=6 x2=18></line><line class=list-item y2=12 y1=12 x1=6 x2=18></line><line class=list-item y1=17 y2=17 x1=6 x2=18>'
            ),
            nY = (0, a.template)(
              '<svg viewBox="0 0 24 24"height=20 width=20 fill=none xmlns=http://www.w3.org/2000/svg><path d="M3 7.8c0-1.68 0-2.52.327-3.162a3 3 0 0 1 1.311-1.311C5.28 3 6.12 3 7.8 3h8.4c1.68 0 2.52 0 3.162.327a3 3 0 0 1 1.311 1.311C21 5.28 21 6.12 21 7.8v8.4c0 1.68 0 2.52-.327 3.162a3 3 0 0 1-1.311 1.311C18.72 21 17.88 21 16.2 21H7.8c-1.68 0-2.52 0-3.162-.327a3 3 0 0 1-1.311-1.311C3 18.72 3 17.88 3 16.2V7.8Z"stroke-width=2 stroke-linecap=round stroke-linejoin=round>'
            ),
            nJ = (0, a.template)(
              '<svg width=14 height=14 viewBox="0 0 24 24"fill=none xmlns=http://www.w3.org/2000/svg><path d="M7.5 12L10.5 15L16.5 9M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z"stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round>'
            ),
            n0 = (0, a.template)(
              '<svg width=14 height=14 viewBox="0 0 24 24"fill=none xmlns=http://www.w3.org/2000/svg><path d="M12 2V6M12 18V22M6 12H2M22 12H18M19.0784 19.0784L16.25 16.25M19.0784 4.99994L16.25 7.82837M4.92157 19.0784L7.75 16.25M4.92157 4.99994L7.75 7.82837"stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round></path><animateTransform attributeName=transform attributeType=XML type=rotate from=0 to=360 dur=2s repeatCount=indefinite>'
            ),
            n1 = (0, a.template)(
              '<svg width=14 height=14 viewBox="0 0 24 24"fill=none xmlns=http://www.w3.org/2000/svg><path d="M15 9L9 15M9 9L15 15M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z"stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round>'
            ),
            n2 = (0, a.template)(
              '<svg width=14 height=14 viewBox="0 0 24 24"fill=none xmlns=http://www.w3.org/2000/svg><path d="M9.5 15V9M14.5 15V9M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z"stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round>'
            ),
            n3 = (0, a.template)(
              '<svg version=1.0 viewBox="0 0 633 633"><linearGradient x1=-666.45 x2=-666.45 y1=163.28 y2=163.99 gradientTransform="matrix(633 0 0 633 422177 -103358)"gradientUnits=userSpaceOnUse><stop stop-color=#6BDAFF offset=0></stop><stop stop-color=#F9FFB5 offset=.32></stop><stop stop-color=#FFA770 offset=.71></stop><stop stop-color=#FF7373 offset=1></stop></linearGradient><circle cx=316.5 cy=316.5 r=316.5></circle><defs><filter x=-137.5 y=412 width=454 height=396.9 filterUnits=userSpaceOnUse><feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0"></feColorMatrix></filter></defs><mask x=-137.5 y=412 width=454 height=396.9 maskUnits=userSpaceOnUse><g><circle cx=316.5 cy=316.5 r=316.5 fill=#fff></circle></g></mask><g><ellipse cx=89.5 cy=610.5 rx=214.5 ry=186 fill=#015064 stroke=#00CFE2 stroke-width=25></ellipse></g><defs><filter x=316.5 y=412 width=454 height=396.9 filterUnits=userSpaceOnUse><feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0"></feColorMatrix></filter></defs><mask x=316.5 y=412 width=454 height=396.9 maskUnits=userSpaceOnUse><g><circle cx=316.5 cy=316.5 r=316.5 fill=#fff></circle></g></mask><g><ellipse cx=543.5 cy=610.5 rx=214.5 ry=186 fill=#015064 stroke=#00CFE2 stroke-width=25></ellipse></g><defs><filter x=-137.5 y=450 width=454 height=396.9 filterUnits=userSpaceOnUse><feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0"></feColorMatrix></filter></defs><mask x=-137.5 y=450 width=454 height=396.9 maskUnits=userSpaceOnUse><g><circle cx=316.5 cy=316.5 r=316.5 fill=#fff></circle></g></mask><g><ellipse cx=89.5 cy=648.5 rx=214.5 ry=186 fill=#015064 stroke=#00A8B8 stroke-width=25></ellipse></g><defs><filter x=316.5 y=450 width=454 height=396.9 filterUnits=userSpaceOnUse><feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0"></feColorMatrix></filter></defs><mask x=316.5 y=450 width=454 height=396.9 maskUnits=userSpaceOnUse><g><circle cx=316.5 cy=316.5 r=316.5 fill=#fff></circle></g></mask><g><ellipse cx=543.5 cy=648.5 rx=214.5 ry=186 fill=#015064 stroke=#00A8B8 stroke-width=25></ellipse></g><defs><filter x=-137.5 y=486 width=454 height=396.9 filterUnits=userSpaceOnUse><feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0"></feColorMatrix></filter></defs><mask x=-137.5 y=486 width=454 height=396.9 maskUnits=userSpaceOnUse><g><circle cx=316.5 cy=316.5 r=316.5 fill=#fff></circle></g></mask><g><ellipse cx=89.5 cy=684.5 rx=214.5 ry=186 fill=#015064 stroke=#007782 stroke-width=25></ellipse></g><defs><filter x=316.5 y=486 width=454 height=396.9 filterUnits=userSpaceOnUse><feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0"></feColorMatrix></filter></defs><mask x=316.5 y=486 width=454 height=396.9 maskUnits=userSpaceOnUse><g><circle cx=316.5 cy=316.5 r=316.5 fill=#fff></circle></g></mask><g><ellipse cx=543.5 cy=684.5 rx=214.5 ry=186 fill=#015064 stroke=#007782 stroke-width=25></ellipse></g><defs><filter x=272.2 y=308 width=176.9 height=129.3 filterUnits=userSpaceOnUse><feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0"></feColorMatrix></filter></defs><mask x=272.2 y=308 width=176.9 height=129.3 maskUnits=userSpaceOnUse><g><circle cx=316.5 cy=316.5 r=316.5 fill=#fff></circle></g></mask><g><line x1=436 x2=431 y1=403.2 y2=431.8 fill=none stroke=#000 stroke-linecap=round stroke-linejoin=bevel stroke-width=11></line><line x1=291 x2=280 y1=341.5 y2=403.5 fill=none stroke=#000 stroke-linecap=round stroke-linejoin=bevel stroke-width=11></line><line x1=332.9 x2=328.6 y1=384.1 y2=411.2 fill=none stroke=#000 stroke-linecap=round stroke-linejoin=bevel stroke-width=11></line><linearGradient x1=-670.75 x2=-671.59 y1=164.4 y2=164.49 gradientTransform="matrix(-184.16 -32.472 -11.461 64.997 -121359 -32126)"gradientUnits=userSpaceOnUse><stop stop-color=#EE2700 offset=0></stop><stop stop-color=#FF008E offset=1></stop></linearGradient><path d="m344.1 363 97.7 17.2c5.8 2.1 8.2 6.1 7.1 12.1s-4.7 9.2-11 9.9l-106-18.7-57.5-59.2c-3.2-4.8-2.9-9.1 0.8-12.8s8.3-4.4 13.7-2.1l55.2 53.6z"clip-rule=evenodd fill-rule=evenodd></path><line x1=428.2 x2=429.1 y1=384.5 y2=378 fill=none stroke=#fff stroke-linecap=round stroke-linejoin=bevel stroke-width=7></line><line x1=395.2 x2=396.1 y1=379.5 y2=373 fill=none stroke=#fff stroke-linecap=round stroke-linejoin=bevel stroke-width=7></line><line x1=362.2 x2=363.1 y1=373.5 y2=367.4 fill=none stroke=#fff stroke-linecap=round stroke-linejoin=bevel stroke-width=7></line><line x1=324.2 x2=328.4 y1=351.3 y2=347.4 fill=none stroke=#fff stroke-linecap=round stroke-linejoin=bevel stroke-width=7></line><line x1=303.2 x2=307.4 y1=331.3 y2=327.4 fill=none stroke=#fff stroke-linecap=round stroke-linejoin=bevel stroke-width=7></line></g><defs><filter x=73.2 y=113.8 width=280.6 height=317.4 filterUnits=userSpaceOnUse><feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0"></feColorMatrix></filter></defs><mask x=73.2 y=113.8 width=280.6 height=317.4 maskUnits=userSpaceOnUse><g><circle cx=316.5 cy=316.5 r=316.5 fill=#fff></circle></g></mask><g><linearGradient x1=-672.16 x2=-672.16 y1=165.03 y2=166.03 gradientTransform="matrix(-100.18 48.861 97.976 200.88 -83342 -93.059)"gradientUnits=userSpaceOnUse><stop stop-color=#A17500 offset=0></stop><stop stop-color=#5D2100 offset=1></stop></linearGradient><path d="m192.3 203c8.1 37.3 14 73.6 17.8 109.1 3.8 35.4 2.8 75.1-3 119.2l61.2-16.7c-15.6-59-25.2-97.9-28.6-116.6s-10.8-51.9-22.1-99.6l-25.3 4.6"clip-rule=evenodd fill-rule=evenodd></path><g stroke=#2F8A00><linearGradient x1=-660.23 x2=-660.23 y1=166.72 y2=167.72 gradientTransform="matrix(92.683 4.8573 -2.0259 38.657 61680 -3088.6)"gradientUnits=userSpaceOnUse><stop stop-color=#2F8A00 offset=0></stop><stop stop-color=#90FF57 offset=1></stop></linearGradient><path d="m195 183.9s-12.6-22.1-36.5-29.9c-15.9-5.2-34.4-1.5-55.5 11.1 15.9 14.3 29.5 22.6 40.7 24.9 16.8 3.6 51.3-6.1 51.3-6.1z"clip-rule=evenodd fill-rule=evenodd stroke-width=13></path><linearGradient x1=-661.36 x2=-661.36 y1=164.18 y2=165.18 gradientTransform="matrix(110 5.7648 -6.3599 121.35 73933 -15933)"gradientUnits=userSpaceOnUse><stop stop-color=#2F8A00 offset=0></stop><stop stop-color=#90FF57 offset=1></stop></linearGradient><path d="m194.9 184.5s-47.5-8.5-83.2 15.7c-23.8 16.2-34.3 49.3-31.6 99.4 30.3-27.8 52.1-48.5 65.2-61.9 19.8-20.2 49.6-53.2 49.6-53.2z"clip-rule=evenodd fill-rule=evenodd stroke-width=13></path><linearGradient x1=-656.79 x2=-656.79 y1=165.15 y2=166.15 gradientTransform="matrix(62.954 3.2993 -3.5023 66.828 42156 -8754.1)"gradientUnits=userSpaceOnUse><stop stop-color=#2F8A00 offset=0></stop><stop stop-color=#90FF57 offset=1></stop></linearGradient><path d="m195 183.9c-0.8-21.9 6-38 20.6-48.2s29.8-15.4 45.5-15.3c-6.1 21.4-14.5 35.8-25.2 43.4s-24.4 14.2-40.9 20.1z"clip-rule=evenodd fill-rule=evenodd stroke-width=13></path><linearGradient x1=-663.07 x2=-663.07 y1=165.44 y2=166.44 gradientTransform="matrix(152.47 7.9907 -3.0936 59.029 101884 -4318.7)"gradientUnits=userSpaceOnUse><stop stop-color=#2F8A00 offset=0></stop><stop stop-color=#90FF57 offset=1></stop></linearGradient><path d="m194.9 184.5c31.9-30 64.1-39.7 96.7-29s50.8 30.4 54.6 59.1c-35.2-5.5-60.4-9.6-75.8-12.1-15.3-2.6-40.5-8.6-75.5-18z"clip-rule=evenodd fill-rule=evenodd stroke-width=13></path><linearGradient x1=-662.57 x2=-662.57 y1=164.44 y2=165.44 gradientTransform="matrix(136.46 7.1517 -5.2163 99.533 91536 -11442)"gradientUnits=userSpaceOnUse><stop stop-color=#2F8A00 offset=0></stop><stop stop-color=#90FF57 offset=1></stop></linearGradient><path d="m194.9 184.5c35.8-7.6 65.6-0.2 89.2 22s37.7 49 42.3 80.3c-39.8-9.7-68.3-23.8-85.5-42.4s-32.5-38.5-46-59.9z"clip-rule=evenodd fill-rule=evenodd stroke-width=13></path><linearGradient x1=-656.43 x2=-656.43 y1=163.86 y2=164.86 gradientTransform="matrix(60.866 3.1899 -8.7773 167.48 41560 -25168)"gradientUnits=userSpaceOnUse><stop stop-color=#2F8A00 offset=0></stop><stop stop-color=#90FF57 offset=1></stop></linearGradient><path d="m194.9 184.5c-33.6 13.8-53.6 35.7-60.1 65.6s-3.6 63.1 8.7 99.6c27.4-40.3 43.2-69.6 47.4-88s5.6-44.1 4-77.2z"clip-rule=evenodd fill-rule=evenodd stroke-width=13></path><path d="m196.5 182.3c-14.8 21.6-25.1 41.4-30.8 59.4s-9.5 33-11.1 45.1"fill=none stroke-linecap=round stroke-width=8></path><path d="m194.9 185.7c-24.4 1.7-43.8 9-58.1 21.8s-24.7 25.4-31.3 37.8"fill=none stroke-linecap=round stroke-width=8></path><path d="m204.5 176.4c29.7-6.7 52-8.4 67-5.1s26.9 8.6 35.8 15.9"fill=none stroke-linecap=round stroke-width=8></path><path d="m196.5 181.4c20.3 9.9 38.2 20.5 53.9 31.9s27.4 22.1 35.1 32"fill=none stroke-linecap=round stroke-width=8></path></g></g><defs><filter x=50.5 y=399 width=532 height=633 filterUnits=userSpaceOnUse><feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0"></feColorMatrix></filter></defs><mask x=50.5 y=399 width=532 height=633 maskUnits=userSpaceOnUse><g><circle cx=316.5 cy=316.5 r=316.5 fill=#fff></circle></g></mask><g><linearGradient x1=-666.06 x2=-666.23 y1=163.36 y2=163.75 gradientTransform="matrix(532 0 0 633 354760 -102959)"gradientUnits=userSpaceOnUse><stop stop-color=#FFF400 offset=0></stop><stop stop-color=#3C8700 offset=1></stop></linearGradient><ellipse cx=316.5 cy=715.5 rx=266 ry=316.5></ellipse></g><defs><filter x=391 y=-24 width=288 height=283 filterUnits=userSpaceOnUse><feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0"></feColorMatrix></filter></defs><mask x=391 y=-24 width=288 height=283 maskUnits=userSpaceOnUse><g><circle cx=316.5 cy=316.5 r=316.5 fill=#fff></circle></g></mask><g><linearGradient x1=-664.56 x2=-664.56 y1=163.79 y2=164.79 gradientTransform="matrix(227 0 0 227 151421 -37204)"gradientUnits=userSpaceOnUse><stop stop-color=#FFDF00 offset=0></stop><stop stop-color=#FF9D00 offset=1></stop></linearGradient><circle cx=565.5 cy=89.5 r=113.5></circle><linearGradient x1=-644.5 x2=-645.77 y1=342 y2=342 gradientTransform="matrix(30 0 0 1 19770 -253)"gradientUnits=userSpaceOnUse><stop stop-color=#FFA400 offset=0></stop><stop stop-color=#FF5E00 offset=1></stop></linearGradient><line x1=427 x2=397 y1=89 y2=89 fill=none stroke-linecap=round stroke-linejoin=bevel stroke-width=12></line><linearGradient x1=-641.56 x2=-642.83 y1=196.02 y2=196.07 gradientTransform="matrix(26.5 0 0 5.5 17439 -1025.5)"gradientUnits=userSpaceOnUse><stop stop-color=#FFA400 offset=0></stop><stop stop-color=#FF5E00 offset=1></stop></linearGradient><line x1=430.5 x2=404 y1=55.5 y2=50 fill=none stroke-linecap=round stroke-linejoin=bevel stroke-width=12></line><linearGradient x1=-643.73 x2=-645 y1=185.83 y2=185.9 gradientTransform="matrix(29 0 0 8 19107 -1361)"gradientUnits=userSpaceOnUse><stop stop-color=#FFA400 offset=0></stop><stop stop-color=#FF5E00 offset=1></stop></linearGradient><line x1=431 x2=402 y1=122 y2=130 fill=none stroke-linecap=round stroke-linejoin=bevel stroke-width=12></line><linearGradient x1=-638.94 x2=-640.22 y1=177.09 y2=177.39 gradientTransform="matrix(24 0 0 13 15783 -2145)"gradientUnits=userSpaceOnUse><stop stop-color=#FFA400 offset=0></stop><stop stop-color=#FF5E00 offset=1></stop></linearGradient><line x1=442 x2=418 y1=153 y2=166 fill=none stroke-linecap=round stroke-linejoin=bevel stroke-width=12></line><linearGradient x1=-633.42 x2=-634.7 y1=172.41 y2=173.31 gradientTransform="matrix(20 0 0 19 13137 -3096)"gradientUnits=userSpaceOnUse><stop stop-color=#FFA400 offset=0></stop><stop stop-color=#FF5E00 offset=1></stop></linearGradient><line x1=464 x2=444 y1=180 y2=199 fill=none stroke-linecap=round stroke-linejoin=bevel stroke-width=12></line><linearGradient x1=-619.05 x2=-619.52 y1=170.82 y2=171.82 gradientTransform="matrix(13.83 0 0 22.85 9050 -3703.4)"gradientUnits=userSpaceOnUse><stop stop-color=#FFA400 offset=0></stop><stop stop-color=#FF5E00 offset=1></stop></linearGradient><line x1=491.4 x2=477.5 y1=203 y2=225.9 fill=none stroke-linecap=round stroke-linejoin=bevel stroke-width=12></line><linearGradient x1=-578.5 x2=-578.63 y1=170.31 y2=171.31 gradientTransform="matrix(7.5 0 0 24.5 4860 -3953)"gradientUnits=userSpaceOnUse><stop stop-color=#FFA400 offset=0></stop><stop stop-color=#FF5E00 offset=1></stop></linearGradient><line x1=524.5 x2=517 y1=219.5 y2=244 fill=none stroke-linecap=round stroke-linejoin=bevel stroke-width=12></line><linearGradient x1=666.5 x2=666.5 y1=170.31 y2=171.31 gradientTransform="matrix(.5 0 0 24.5 231.5 -3944)"gradientUnits=userSpaceOnUse><stop stop-color=#FFA400 offset=0></stop><stop stop-color=#FF5E00 offset=1></stop></linearGradient><line x1=564.5 x2=565 y1=228.5 y2=253 fill=none stroke-linecap=round stroke-linejoin=bevel stroke-width=12>'
            );
          function n5() {
            return nI();
          }
          function n4() {
            return nD();
          }
          function n6() {
            return nz();
          }
          function n9() {
            return nR();
          }
          function n8() {
            return nN();
          }
          function n7() {
            var e;
            return (
              (e = nN()).style.setProperty("transform", "rotate(90deg)"), e
            );
          }
          function oe() {
            var e;
            return (
              (e = nN()).style.setProperty("transform", "rotate(-90deg)"), e
            );
          }
          function ot() {
            return nK();
          }
          function or() {
            return nB();
          }
          function on() {
            return nj();
          }
          function oo() {
            return nU();
          }
          function oi() {
            return nV();
          }
          function ol() {
            return nH();
          }
          function oa() {
            return nG();
          }
          function os() {
            return n_();
          }
          function ou() {
            return nQ();
          }
          function oc(e) {
            var t, r;
            return (
              (r = (t = nW()).firstChild),
              (0, a.createRenderEffect)(() =>
                (0, a.setAttribute)(
                  r,
                  "stroke",
                  "dark" === e.theme ? "#12B76A" : "#027A48"
                )
              ),
              t
            );
          }
          function od() {
            return nX();
          }
          function of() {
            return nZ();
          }
          function op(e) {
            return [
              (0, a.createComponent)(a.Show, {
                get when() {
                  return e.checked;
                },
                get children() {
                  var t = nW(),
                    r = t.firstChild;
                  return (
                    (0, a.createRenderEffect)(() =>
                      (0, a.setAttribute)(
                        r,
                        "stroke",
                        "dark" === e.theme ? "#9B8AFB" : "#6938EF"
                      )
                    ),
                    t
                  );
                },
              }),
              (0, a.createComponent)(a.Show, {
                get when() {
                  return !e.checked;
                },
                get children() {
                  var n = nY(),
                    o = n.firstChild;
                  return (
                    (0, a.createRenderEffect)(() =>
                      (0, a.setAttribute)(
                        o,
                        "stroke",
                        "dark" === e.theme ? "#9B8AFB" : "#6938EF"
                      )
                    ),
                    n
                  );
                },
              }),
            ];
          }
          function og() {
            return nJ();
          }
          function oh() {
            return n0();
          }
          function om() {
            return n1();
          }
          function oy() {
            return n2();
          }
          function ob() {
            var e,
              t,
              r,
              n,
              o,
              i,
              l,
              s,
              u,
              c,
              d,
              f,
              p,
              g,
              h,
              m,
              y,
              b,
              v,
              w,
              x,
              C,
              S,
              k,
              $,
              E,
              M,
              A,
              q,
              P,
              T,
              O,
              L,
              F,
              I,
              D,
              z,
              R,
              N,
              K,
              B,
              j,
              U,
              V,
              H,
              G,
              _,
              Q,
              W,
              X,
              Z,
              Y,
              J,
              ee,
              et,
              er,
              en,
              eo,
              ei,
              el,
              ea,
              es,
              eu,
              ec,
              ed,
              ef,
              ep,
              eg,
              eh,
              em,
              ey,
              eb,
              ev,
              ew,
              ex,
              eC,
              eS,
              ek,
              e$,
              eE,
              eM,
              eA,
              eq,
              eP,
              eT,
              eO,
              eL,
              eF,
              eI;
            let eD = (0, a.createUniqueId)();
            return (
              (o = (n = (r = (t = (e = n3()).firstChild).nextSibling)
                .nextSibling).firstChild),
              (l = (i = n.nextSibling).firstChild),
              (c = (u = (s = i.nextSibling).nextSibling).firstChild),
              (f = (d = u.nextSibling).firstChild),
              (h = (g = (p = d.nextSibling).nextSibling).firstChild),
              (y = (m = g.nextSibling).firstChild),
              (w = (v = (b = m.nextSibling).nextSibling).firstChild),
              (C = (x = v.nextSibling).firstChild),
              ($ = (k = (S = x.nextSibling).nextSibling).firstChild),
              (M = (E = k.nextSibling).firstChild),
              (P = (q = (A = E.nextSibling).nextSibling).firstChild),
              (O = (T = q.nextSibling).firstChild),
              (I = (F = (L = T.nextSibling).nextSibling).firstChild),
              (z = (D = F.nextSibling).firstChild),
              (K = (N = (R = D.nextSibling).firstChild.nextSibling.nextSibling
                .nextSibling).nextSibling),
              (j = (B = R.nextSibling).firstChild),
              (V = (U = B.nextSibling).firstChild),
              (ei = (eo = (en = (er = (et = (ee = (J = (Y = (Z = (X = (W = (Q =
                (_ = (G = (H = U.nextSibling).firstChild).nextSibling)
                  .nextSibling.firstChild).nextSibling).nextSibling)
                .nextSibling).nextSibling).nextSibling).nextSibling)
                .nextSibling).nextSibling).nextSibling).nextSibling)
                .nextSibling),
              (ea = (el = H.nextSibling).firstChild),
              (eu = (es = el.nextSibling).firstChild),
              (ef = (ed = (ec = es.nextSibling).firstChild).nextSibling),
              (eg = (ep = ec.nextSibling).firstChild),
              (em = (eh = ep.nextSibling).firstChild),
              (eI = (eF = (eL = (eO = (eT = (eP = (eq = (eA = (eM = (eE = (e$ =
                (ek = (eS = (eC = (ex = (ew = (ev = (eb = (ey = eh.nextSibling)
                  .firstChild).nextSibling).nextSibling).nextSibling)
                  .nextSibling).nextSibling).nextSibling).nextSibling)
                .nextSibling).nextSibling).nextSibling).nextSibling)
                .nextSibling).nextSibling).nextSibling).nextSibling)
                .nextSibling).nextSibling),
              (0, a.setAttribute)(t, "id", `a-${eD}`),
              (0, a.setAttribute)(r, "fill", `url(#a-${eD})`),
              (0, a.setAttribute)(o, "id", `am-${eD}`),
              (0, a.setAttribute)(i, "id", `b-${eD}`),
              (0, a.setAttribute)(l, "filter", `url(#am-${eD})`),
              (0, a.setAttribute)(s, "mask", `url(#b-${eD})`),
              (0, a.setAttribute)(c, "id", `ah-${eD}`),
              (0, a.setAttribute)(d, "id", `k-${eD}`),
              (0, a.setAttribute)(f, "filter", `url(#ah-${eD})`),
              (0, a.setAttribute)(p, "mask", `url(#k-${eD})`),
              (0, a.setAttribute)(h, "id", `ae-${eD}`),
              (0, a.setAttribute)(m, "id", `j-${eD}`),
              (0, a.setAttribute)(y, "filter", `url(#ae-${eD})`),
              (0, a.setAttribute)(b, "mask", `url(#j-${eD})`),
              (0, a.setAttribute)(w, "id", `ai-${eD}`),
              (0, a.setAttribute)(x, "id", `i-${eD}`),
              (0, a.setAttribute)(C, "filter", `url(#ai-${eD})`),
              (0, a.setAttribute)(S, "mask", `url(#i-${eD})`),
              (0, a.setAttribute)($, "id", `aj-${eD}`),
              (0, a.setAttribute)(E, "id", `h-${eD}`),
              (0, a.setAttribute)(M, "filter", `url(#aj-${eD})`),
              (0, a.setAttribute)(A, "mask", `url(#h-${eD})`),
              (0, a.setAttribute)(P, "id", `ag-${eD}`),
              (0, a.setAttribute)(T, "id", `g-${eD}`),
              (0, a.setAttribute)(O, "filter", `url(#ag-${eD})`),
              (0, a.setAttribute)(L, "mask", `url(#g-${eD})`),
              (0, a.setAttribute)(I, "id", `af-${eD}`),
              (0, a.setAttribute)(D, "id", `f-${eD}`),
              (0, a.setAttribute)(z, "filter", `url(#af-${eD})`),
              (0, a.setAttribute)(R, "mask", `url(#f-${eD})`),
              (0, a.setAttribute)(N, "id", `m-${eD}`),
              (0, a.setAttribute)(K, "fill", `url(#m-${eD})`),
              (0, a.setAttribute)(j, "id", `ak-${eD}`),
              (0, a.setAttribute)(U, "id", `e-${eD}`),
              (0, a.setAttribute)(V, "filter", `url(#ak-${eD})`),
              (0, a.setAttribute)(H, "mask", `url(#e-${eD})`),
              (0, a.setAttribute)(G, "id", `n-${eD}`),
              (0, a.setAttribute)(_, "fill", `url(#n-${eD})`),
              (0, a.setAttribute)(Q, "id", `r-${eD}`),
              (0, a.setAttribute)(W, "fill", `url(#r-${eD})`),
              (0, a.setAttribute)(X, "id", `s-${eD}`),
              (0, a.setAttribute)(Z, "fill", `url(#s-${eD})`),
              (0, a.setAttribute)(Y, "id", `q-${eD}`),
              (0, a.setAttribute)(J, "fill", `url(#q-${eD})`),
              (0, a.setAttribute)(ee, "id", `p-${eD}`),
              (0, a.setAttribute)(et, "fill", `url(#p-${eD})`),
              (0, a.setAttribute)(er, "id", `o-${eD}`),
              (0, a.setAttribute)(en, "fill", `url(#o-${eD})`),
              (0, a.setAttribute)(eo, "id", `l-${eD}`),
              (0, a.setAttribute)(ei, "fill", `url(#l-${eD})`),
              (0, a.setAttribute)(ea, "id", `al-${eD}`),
              (0, a.setAttribute)(es, "id", `d-${eD}`),
              (0, a.setAttribute)(eu, "filter", `url(#al-${eD})`),
              (0, a.setAttribute)(ec, "mask", `url(#d-${eD})`),
              (0, a.setAttribute)(ed, "id", `u-${eD}`),
              (0, a.setAttribute)(ef, "fill", `url(#u-${eD})`),
              (0, a.setAttribute)(eg, "id", `ad-${eD}`),
              (0, a.setAttribute)(eh, "id", `c-${eD}`),
              (0, a.setAttribute)(em, "filter", `url(#ad-${eD})`),
              (0, a.setAttribute)(ey, "mask", `url(#c-${eD})`),
              (0, a.setAttribute)(eb, "id", `t-${eD}`),
              (0, a.setAttribute)(ev, "fill", `url(#t-${eD})`),
              (0, a.setAttribute)(ew, "id", `v-${eD}`),
              (0, a.setAttribute)(ex, "stroke", `url(#v-${eD})`),
              (0, a.setAttribute)(eC, "id", `aa-${eD}`),
              (0, a.setAttribute)(eS, "stroke", `url(#aa-${eD})`),
              (0, a.setAttribute)(ek, "id", `w-${eD}`),
              (0, a.setAttribute)(e$, "stroke", `url(#w-${eD})`),
              (0, a.setAttribute)(eE, "id", `ac-${eD}`),
              (0, a.setAttribute)(eM, "stroke", `url(#ac-${eD})`),
              (0, a.setAttribute)(eA, "id", `ab-${eD}`),
              (0, a.setAttribute)(eq, "stroke", `url(#ab-${eD})`),
              (0, a.setAttribute)(eP, "id", `y-${eD}`),
              (0, a.setAttribute)(eT, "stroke", `url(#y-${eD})`),
              (0, a.setAttribute)(eO, "id", `x-${eD}`),
              (0, a.setAttribute)(eL, "stroke", `url(#x-${eD})`),
              (0, a.setAttribute)(eF, "id", `z-${eD}`),
              (0, a.setAttribute)(eI, "stroke", `url(#z-${eD})`),
              e
            );
          }
          var ov = (0, a.template)(
              '<span><svg width=16 height=16 viewBox="0 0 16 16"fill=none xmlns=http://www.w3.org/2000/svg><path d="M6 12L10 8L6 4"stroke-width=2 stroke-linecap=round stroke-linejoin=round>'
            ),
            ow = (0, a.template)('<button title="Copy object to clipboard">'),
            ox = (0, a.template)(
              '<button title="Remove all items"aria-label="Remove all items">'
            ),
            oC = (0, a.template)(
              '<button title="Delete item"aria-label="Delete item">'
            ),
            oS = (0, a.template)(
              '<button title="Toggle value"aria-label="Toggle value">'
            ),
            ok = (0, a.template)(
              '<button title="Bulk Edit Data"aria-label="Bulk Edit Data">'
            ),
            o$ = (0, a.template)("<div>"),
            oE = (0, a.template)("<div><button> <span></span> <span> "),
            oM = (0, a.template)("<input>"),
            oA = (0, a.template)("<span>"),
            oq = (0, a.template)("<div><span>:"),
            oP = (0, a.template)("<div><div><button> [<!>...<!>]"),
            oT = (e) => {
              var t;
              let r = A(),
                n = S().shadowDOMTarget
                  ? G.bind({ target: S().shadowDOMTarget })
                  : G,
                o = (0, a.createMemo)(() => ("dark" === r() ? oK(n) : oN(n)));
              return (
                (t = ov()),
                (0, a.createRenderEffect)(() =>
                  (0, a.className)(
                    t,
                    _(
                      o().expander,
                      n`
          transform: rotate(${e.expanded ? 90 : 0}deg);
        `,
                      e.expanded &&
                        n`
            & svg {
              top: -1px;
            }
          `
                    )
                  )
                ),
                t
              );
            },
            oO = (e) => {
              var t;
              let r = A(),
                n = S().shadowDOMTarget
                  ? G.bind({ target: S().shadowDOMTarget })
                  : G,
                o = (0, a.createMemo)(() => ("dark" === r() ? oK(n) : oN(n))),
                [i, l] = (0, a.createSignal)("NoCopy");
              return (
                (t = ow()),
                (0, a.addEventListener)(
                  t,
                  "click",
                  "NoCopy" === i()
                    ? () => {
                        navigator.clipboard
                          .writeText((0, a.stringify)(e.value))
                          .then(
                            () => {
                              l("SuccessCopy"),
                                setTimeout(() => {
                                  l("NoCopy");
                                }, 1500);
                            },
                            (e) => {
                              l("ErrorCopy"),
                                setTimeout(() => {
                                  l("NoCopy");
                                }, 1500);
                            }
                          );
                      }
                    : void 0,
                  !0
                ),
                (0, a.insert)(
                  t,
                  (0, a.createComponent)(a.Switch, {
                    get children() {
                      return [
                        (0, a.createComponent)(a.Match, {
                          get when() {
                            return "NoCopy" === i();
                          },
                          get children() {
                            return (0, a.createComponent)(os, {});
                          },
                        }),
                        (0, a.createComponent)(a.Match, {
                          get when() {
                            return "SuccessCopy" === i();
                          },
                          get children() {
                            return (0, a.createComponent)(oc, {
                              get theme() {
                                return r();
                              },
                            });
                          },
                        }),
                        (0, a.createComponent)(a.Match, {
                          get when() {
                            return "ErrorCopy" === i();
                          },
                          get children() {
                            return (0, a.createComponent)(od, {});
                          },
                        }),
                      ];
                    },
                  })
                ),
                (0, a.createRenderEffect)(
                  (e) => {
                    var r = o().actionButton,
                      n = `${
                        "NoCopy" === i()
                          ? "Copy object to clipboard"
                          : "SuccessCopy" === i()
                          ? "Object copied to clipboard"
                          : "Error copying object to clipboard"
                      }`;
                    return (
                      r !== e.e && (0, a.className)(t, (e.e = r)),
                      n !== e.t &&
                        (0, a.setAttribute)(t, "aria-label", (e.t = n)),
                      e
                    );
                  },
                  { e: void 0, t: void 0 }
                ),
                t
              );
            },
            oL = (e) => {
              var t;
              let r = A(),
                n = S().shadowDOMTarget
                  ? G.bind({ target: S().shadowDOMTarget })
                  : G,
                o = (0, a.createMemo)(() => ("dark" === r() ? oK(n) : oN(n))),
                i = S().client;
              return (
                ((t = ox()).$$click = () => {
                  let t = e.activeQuery.state.data,
                    r = (0, a.updateNestedDataByPath)(t, e.dataPath, []);
                  i.setQueryData(e.activeQuery.queryKey, r);
                }),
                (0, a.insert)(t, (0, a.createComponent)(of, {})),
                (0, a.createRenderEffect)(() =>
                  (0, a.className)(t, o().actionButton)
                ),
                t
              );
            },
            oF = (e) => {
              var t;
              let r = A(),
                n = S().shadowDOMTarget
                  ? G.bind({ target: S().shadowDOMTarget })
                  : G,
                o = (0, a.createMemo)(() => ("dark" === r() ? oK(n) : oN(n))),
                i = S().client;
              return (
                ((t = oC()).$$click = () => {
                  let t = e.activeQuery.state.data,
                    r = (0, a.deleteNestedDataByPath)(t, e.dataPath);
                  i.setQueryData(e.activeQuery.queryKey, r);
                }),
                (0, a.insert)(t, (0, a.createComponent)(n4, {})),
                (0, a.createRenderEffect)(() =>
                  (0, a.className)(t, _(o().actionButton))
                ),
                t
              );
            },
            oI = (e) => {
              var t;
              let r = A(),
                n = S().shadowDOMTarget
                  ? G.bind({ target: S().shadowDOMTarget })
                  : G,
                o = (0, a.createMemo)(() => ("dark" === r() ? oK(n) : oN(n))),
                i = S().client;
              return (
                ((t = oS()).$$click = () => {
                  let t = e.activeQuery.state.data,
                    r = (0, a.updateNestedDataByPath)(t, e.dataPath, !e.value);
                  i.setQueryData(e.activeQuery.queryKey, r);
                }),
                (0, a.insert)(
                  t,
                  (0, a.createComponent)(op, {
                    get theme() {
                      return r();
                    },
                    get checked() {
                      return e.value;
                    },
                  })
                ),
                (0, a.createRenderEffect)(() =>
                  (0, a.className)(
                    t,
                    _(
                      o().actionButton,
                      n`
          width: ${nF.size[3.5]};
          height: ${nF.size[3.5]};
        `
                    )
                  )
                ),
                t
              );
            };
          function oD(e) {
            return Symbol.iterator in e;
          }
          function oz(e) {
            var t;
            let r = A(),
              n = S().shadowDOMTarget
                ? G.bind({ target: S().shadowDOMTarget })
                : G,
              o = (0, a.createMemo)(() => ("dark" === r() ? oK(n) : oN(n))),
              i = S().client,
              [l, s] = (0, a.createSignal)(
                (e.defaultExpanded || []).includes(e.label)
              ),
              u = () => s((e) => !e),
              [c, d] = (0, a.createSignal)([]),
              f = (0, a.createMemo)(() =>
                Array.isArray(e.value)
                  ? e.value.map((e, t) => ({ label: t.toString(), value: e }))
                  : null !== e.value &&
                    "object" == typeof e.value &&
                    oD(e.value) &&
                    "function" == typeof e.value[Symbol.iterator]
                  ? e.value instanceof Map
                    ? Array.from(e.value, ([e, t]) => ({ label: e, value: t }))
                    : Array.from(e.value, (e, t) => ({
                        label: t.toString(),
                        value: e,
                      }))
                  : "object" == typeof e.value && null !== e.value
                  ? Object.entries(e.value).map(([e, t]) => ({
                      label: e,
                      value: t,
                    }))
                  : []
              ),
              p = (0, a.createMemo)(() =>
                Array.isArray(e.value)
                  ? "array"
                  : null !== e.value &&
                    "object" == typeof e.value &&
                    oD(e.value) &&
                    "function" == typeof e.value[Symbol.iterator]
                  ? "Iterable"
                  : "object" == typeof e.value && null !== e.value
                  ? "object"
                  : typeof e.value
              ),
              g = (0, a.createMemo)(() =>
                (function (e, t) {
                  let r = 0,
                    n = [];
                  for (; r < e.length; ) n.push(e.slice(r, r + t)), (r += t);
                  return n;
                })(f(), 100)
              ),
              h = e.dataPath ?? [];
            return (
              (t = o$()),
              (0, a.insert)(
                t,
                (0, a.createComponent)(a.Show, {
                  get when() {
                    return g().length;
                  },
                  get children() {
                    var m, y, b, v, w, x;
                    return [
                      ((x = (w = (v = (b = (y = (m = oE()).firstChild)
                        .firstChild).nextSibling).nextSibling.nextSibling)
                        .firstChild),
                      (y.$$click = () => u()),
                      (0, a.insert)(
                        y,
                        (0, a.createComponent)(oT, {
                          get expanded() {
                            return l();
                          },
                        }),
                        b
                      ),
                      (0, a.insert)(v, () => e.label),
                      (0, a.insert)(
                        w,
                        () =>
                          "iterable" === String(p()).toLowerCase()
                            ? "(Iterable) "
                            : "",
                        x
                      ),
                      (0, a.insert)(w, () => f().length, x),
                      (0, a.insert)(
                        w,
                        () => (f().length > 1 ? "items" : "item"),
                        null
                      ),
                      (0, a.insert)(
                        m,
                        (0, a.createComponent)(a.Show, {
                          get when() {
                            return e.editable;
                          },
                          get children() {
                            var C = o$();
                            return (
                              (0, a.insert)(
                                C,
                                (0, a.createComponent)(oO, {
                                  get value() {
                                    return e.value;
                                  },
                                }),
                                null
                              ),
                              (0, a.insert)(
                                C,
                                (0, a.createComponent)(a.Show, {
                                  get when() {
                                    return (
                                      e.itemsDeletable &&
                                      void 0 !== e.activeQuery
                                    );
                                  },
                                  get children() {
                                    return (0, a.createComponent)(oF, {
                                      get activeQuery() {
                                        return e.activeQuery;
                                      },
                                      dataPath: h,
                                    });
                                  },
                                }),
                                null
                              ),
                              (0, a.insert)(
                                C,
                                (0, a.createComponent)(a.Show, {
                                  get when() {
                                    return (
                                      "array" === p() &&
                                      void 0 !== e.activeQuery
                                    );
                                  },
                                  get children() {
                                    return (0, a.createComponent)(oL, {
                                      get activeQuery() {
                                        return e.activeQuery;
                                      },
                                      dataPath: h,
                                    });
                                  },
                                }),
                                null
                              ),
                              (0, a.insert)(
                                C,
                                (0, a.createComponent)(a.Show, {
                                  get when() {
                                    return (
                                      (0, a.memo)(() => !!e.onEdit)() &&
                                      !(0, a.serialize)(e.value).meta
                                    );
                                  },
                                  get children() {
                                    var k = ok();
                                    return (
                                      (k.$$click = () => {
                                        e.onEdit?.();
                                      }),
                                      (0, a.insert)(
                                        k,
                                        (0, a.createComponent)(ou, {})
                                      ),
                                      (0, a.createRenderEffect)(() =>
                                        (0, a.className)(k, o().actionButton)
                                      ),
                                      k
                                    );
                                  },
                                }),
                                null
                              ),
                              (0, a.createRenderEffect)(() =>
                                (0, a.className)(C, o().actions)
                              ),
                              C
                            );
                          },
                        }),
                        null
                      ),
                      (0, a.createRenderEffect)(
                        (e) => {
                          var t = o().expanderButtonContainer,
                            r = o().expanderButton,
                            n = o().info;
                          return (
                            t !== e.e && (0, a.className)(m, (e.e = t)),
                            r !== e.t && (0, a.className)(y, (e.t = r)),
                            n !== e.a && (0, a.className)(w, (e.a = n)),
                            e
                          );
                        },
                        { e: void 0, t: void 0, a: void 0 }
                      ),
                      m),
                      (0, a.createComponent)(a.Show, {
                        get when() {
                          return l();
                        },
                        get children() {
                          return [
                            (0, a.createComponent)(a.Show, {
                              get when() {
                                return 1 === g().length;
                              },
                              get children() {
                                var $ = o$();
                                return (
                                  (0, a.insert)(
                                    $,
                                    (0, a.createComponent)(ee, {
                                      get each() {
                                        return f();
                                      },
                                      by: (e) => e.label,
                                      children: (t) =>
                                        (0, a.createComponent)(oz, {
                                          get defaultExpanded() {
                                            return e.defaultExpanded;
                                          },
                                          get label() {
                                            return t().label;
                                          },
                                          get value() {
                                            return t().value;
                                          },
                                          get editable() {
                                            return e.editable;
                                          },
                                          get dataPath() {
                                            return [...h, t().label];
                                          },
                                          get activeQuery() {
                                            return e.activeQuery;
                                          },
                                          get itemsDeletable() {
                                            return (
                                              "array" === p() ||
                                              "Iterable" === p() ||
                                              "object" === p()
                                            );
                                          },
                                        }),
                                    })
                                  ),
                                  (0, a.createRenderEffect)(() =>
                                    (0, a.className)($, o().subEntry)
                                  ),
                                  $
                                );
                              },
                            }),
                            (0, a.createComponent)(a.Show, {
                              get when() {
                                return g().length > 1;
                              },
                              get children() {
                                var E = o$();
                                return (
                                  (0, a.insert)(
                                    E,
                                    (0, a.createComponent)(a.Index, {
                                      get each() {
                                        return g();
                                      },
                                      children: (t, r) => {
                                        var n, i, l, s, u, f;
                                        return (
                                          (f = (u = (s = (l = (i = (n = oP())
                                            .firstChild).firstChild).firstChild)
                                            .nextSibling).nextSibling
                                            .nextSibling).nextSibling,
                                          (l.$$click = () =>
                                            d((e) =>
                                              e.includes(r)
                                                ? e.filter((e) => e !== r)
                                                : [...e, r]
                                            )),
                                          (0, a.insert)(
                                            l,
                                            (0, a.createComponent)(oT, {
                                              get expanded() {
                                                return c().includes(r);
                                              },
                                            }),
                                            s
                                          ),
                                          (0, a.insert)(l, 100 * r, u),
                                          (0, a.insert)(
                                            l,
                                            100 * r + 100 - 1,
                                            f
                                          ),
                                          (0, a.insert)(
                                            i,
                                            (0, a.createComponent)(a.Show, {
                                              get when() {
                                                return c().includes(r);
                                              },
                                              get children() {
                                                var p = o$();
                                                return (
                                                  (0, a.insert)(
                                                    p,
                                                    (0, a.createComponent)(ee, {
                                                      get each() {
                                                        return t();
                                                      },
                                                      by: (e) => e.label,
                                                      children: (t) =>
                                                        (0, a.createComponent)(
                                                          oz,
                                                          {
                                                            get defaultExpanded() {
                                                              return e.defaultExpanded;
                                                            },
                                                            get label() {
                                                              return t().label;
                                                            },
                                                            get value() {
                                                              return t().value;
                                                            },
                                                            get editable() {
                                                              return e.editable;
                                                            },
                                                            get dataPath() {
                                                              return [
                                                                ...h,
                                                                t().label,
                                                              ];
                                                            },
                                                            get activeQuery() {
                                                              return e.activeQuery;
                                                            },
                                                          }
                                                        ),
                                                    })
                                                  ),
                                                  (0, a.createRenderEffect)(
                                                    () =>
                                                      (0, a.className)(
                                                        p,
                                                        o().subEntry
                                                      )
                                                  ),
                                                  p
                                                );
                                              },
                                            }),
                                            null
                                          ),
                                          (0, a.createRenderEffect)(
                                            (e) => {
                                              var t = o().entry,
                                                r = o().expanderButton;
                                              return (
                                                t !== e.e &&
                                                  (0, a.className)(
                                                    i,
                                                    (e.e = t)
                                                  ),
                                                r !== e.t &&
                                                  (0, a.className)(
                                                    l,
                                                    (e.t = r)
                                                  ),
                                                e
                                              );
                                            },
                                            { e: void 0, t: void 0 }
                                          ),
                                          n
                                        );
                                      },
                                    })
                                  ),
                                  (0, a.createRenderEffect)(() =>
                                    (0, a.className)(E, o().subEntry)
                                  ),
                                  E
                                );
                              },
                            }),
                          ];
                        },
                      }),
                    ];
                  },
                }),
                null
              ),
              (0, a.insert)(
                t,
                (0, a.createComponent)(a.Show, {
                  get when() {
                    return 0 === g().length;
                  },
                  get children() {
                    var M = oq(),
                      q = M.firstChild,
                      P = q.firstChild;
                    return (
                      (0, a.insert)(q, () => e.label, P),
                      (0, a.insert)(
                        M,
                        (0, a.createComponent)(a.Show, {
                          get when() {
                            return (
                              (0, a.memo)(
                                () => !!(e.editable && void 0 !== e.activeQuery)
                              )() &&
                              ("string" === p() ||
                                "number" === p() ||
                                "boolean" === p())
                            );
                          },
                          get fallback() {
                            var T;
                            return (
                              (T = oA()),
                              (0, a.insert)(T, () =>
                                (0, a.displayValue)(e.value)
                              ),
                              (0, a.createRenderEffect)(() =>
                                (0, a.className)(T, o().value)
                              ),
                              T
                            );
                          },
                          get children() {
                            return [
                              (0, a.createComponent)(a.Show, {
                                get when() {
                                  return (
                                    (0, a.memo)(
                                      () =>
                                        !!(
                                          e.editable && void 0 !== e.activeQuery
                                        )
                                    )() &&
                                    ("string" === p() || "number" === p())
                                  );
                                },
                                get children() {
                                  var O = oM();
                                  return (
                                    O.addEventListener("change", (t) => {
                                      let r = e.activeQuery.state.data,
                                        n = (0, a.updateNestedDataByPath)(
                                          r,
                                          h,
                                          "number" === p()
                                            ? t.target.valueAsNumber
                                            : t.target.value
                                        );
                                      i.setQueryData(e.activeQuery.queryKey, n);
                                    }),
                                    (0, a.createRenderEffect)(
                                      (e) => {
                                        var t =
                                            "number" === p()
                                              ? "number"
                                              : "text",
                                          r = _(o().value, o().editableInput);
                                        return (
                                          t !== e.e &&
                                            (0, a.setAttribute)(
                                              O,
                                              "type",
                                              (e.e = t)
                                            ),
                                          r !== e.t &&
                                            (0, a.className)(O, (e.t = r)),
                                          e
                                        );
                                      },
                                      { e: void 0, t: void 0 }
                                    ),
                                    (0, a.createRenderEffect)(
                                      () => (O.value = e.value)
                                    ),
                                    O
                                  );
                                },
                              }),
                              (0, a.createComponent)(a.Show, {
                                get when() {
                                  return "boolean" === p();
                                },
                                get children() {
                                  var L = oA();
                                  return (
                                    (0, a.insert)(
                                      L,
                                      (0, a.createComponent)(oI, {
                                        get activeQuery() {
                                          return e.activeQuery;
                                        },
                                        dataPath: h,
                                        get value() {
                                          return e.value;
                                        },
                                      }),
                                      null
                                    ),
                                    (0, a.insert)(
                                      L,
                                      () => (0, a.displayValue)(e.value),
                                      null
                                    ),
                                    (0, a.createRenderEffect)(() =>
                                      (0, a.className)(
                                        L,
                                        _(
                                          o().value,
                                          o().actions,
                                          o().editableInput
                                        )
                                      )
                                    ),
                                    L
                                  );
                                },
                              }),
                            ];
                          },
                        }),
                        null
                      ),
                      (0, a.insert)(
                        M,
                        (0, a.createComponent)(a.Show, {
                          get when() {
                            return (
                              e.editable &&
                              e.itemsDeletable &&
                              void 0 !== e.activeQuery
                            );
                          },
                          get children() {
                            return (0, a.createComponent)(oF, {
                              get activeQuery() {
                                return e.activeQuery;
                              },
                              dataPath: h,
                            });
                          },
                        }),
                        null
                      ),
                      (0, a.createRenderEffect)(
                        (e) => {
                          var t = o().row,
                            r = o().label;
                          return (
                            t !== e.e && (0, a.className)(M, (e.e = t)),
                            r !== e.t && (0, a.className)(q, (e.t = r)),
                            e
                          );
                        },
                        { e: void 0, t: void 0 }
                      ),
                      M
                    );
                  },
                }),
                null
              ),
              (0, a.createRenderEffect)(() => (0, a.className)(t, o().entry)),
              t
            );
          }
          var oR = (e, t) => {
              let { colors: r, font: n, size: o, border: i } = nF,
                l = (t, r) => ("light" === e ? t : r);
              return {
                entry: t`
      & * {
        font-size: ${n.size.xs};
        font-family:
          ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas,
          'Liberation Mono', 'Courier New', monospace;
      }
      position: relative;
      outline: none;
      word-break: break-word;
    `,
                subEntry: t`
      margin: 0 0 0 0.5em;
      padding-left: 0.75em;
      border-left: 2px solid ${l(r.gray[300], r.darkGray[400])};
      /* outline: 1px solid ${r.teal[400]}; */
    `,
                expander: t`
      & path {
        stroke: ${r.gray[400]};
      }
      & svg {
        width: ${o[3]};
        height: ${o[3]};
      }
      display: inline-flex;
      align-items: center;
      transition: all 0.1s ease;
      /* outline: 1px solid ${r.blue[400]}; */
    `,
                expanderButtonContainer: t`
      display: flex;
      align-items: center;
      line-height: ${o[4]};
      min-height: ${o[4]};
      gap: ${o[2]};
    `,
                expanderButton: t`
      cursor: pointer;
      color: inherit;
      font: inherit;
      outline: inherit;
      height: ${o[5]};
      background: transparent;
      border: none;
      padding: 0;
      display: inline-flex;
      align-items: center;
      gap: ${o[1]};
      position: relative;
      /* outline: 1px solid ${r.green[400]}; */

      &:focus-visible {
        border-radius: ${i.radius.xs};
        outline: 2px solid ${r.blue[800]};
      }

      & svg {
        position: relative;
        left: 1px;
      }
    `,
                info: t`
      color: ${l(r.gray[500], r.gray[500])};
      font-size: ${n.size.xs};
      margin-left: ${o[1]};
      /* outline: 1px solid ${r.yellow[400]}; */
    `,
                label: t`
      color: ${l(r.gray[700], r.gray[300])};
      white-space: nowrap;
    `,
                value: t`
      color: ${l(r.purple[600], r.purple[400])};
      flex-grow: 1;
    `,
                actions: t`
      display: inline-flex;
      gap: ${o[2]};
      align-items: center;
    `,
                row: t`
      display: inline-flex;
      gap: ${o[2]};
      width: 100%;
      margin: ${o[0.25]} 0px;
      line-height: ${o[4.5]};
      align-items: center;
    `,
                editableInput: t`
      border: none;
      padding: ${o[0.5]} ${o[1]} ${o[0.5]} ${o[1.5]};
      flex-grow: 1;
      border-radius: ${i.radius.xs};
      background-color: ${l(r.gray[200], r.darkGray[500])};

      &:hover {
        background-color: ${l(r.gray[300], r.darkGray[600])};
      }
    `,
                actionButton: t`
      background-color: transparent;
      color: ${l(r.gray[500], r.gray[500])};
      border: none;
      display: inline-flex;
      padding: 0px;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      width: ${o[3]};
      height: ${o[3]};
      position: relative;
      z-index: 1;

      &:hover svg {
        color: ${l(r.gray[600], r.gray[400])};
      }

      &:focus-visible {
        border-radius: ${i.radius.xs};
        outline: 2px solid ${r.blue[800]};
        outline-offset: 2px;
      }
    `,
              };
            },
            oN = (e) => oR("light", e),
            oK = (e) => oR("dark", e);
          (0, a.delegateEvents)(["click"]);
          var oB = (0, a.template)(
              '<div><div aria-hidden=true></div><button type=button aria-label="Open Tanstack query devtools"class=tsqd-open-btn>'
            ),
            oj = (0, a.template)("<div>"),
            oU = (0, a.template)(
              '<aside aria-label="Tanstack query devtools"><div></div><button aria-label="Close tanstack query devtools">'
            ),
            oV = (0, a.template)("<select name=tsqd-queries-filter-sort>"),
            oH = (0, a.template)("<select name=tsqd-mutations-filter-sort>"),
            oG = (0, a.template)("<span>Asc"),
            o_ = (0, a.template)("<span>Desc"),
            oQ = (0, a.template)(
              '<button aria-label="Open in picture-in-picture mode"title="Open in picture-in-picture mode">'
            ),
            oW = (0, a.template)("<div>Settings"),
            oX = (0, a.template)("<span>Position"),
            oZ = (0, a.template)("<span>Top"),
            oY = (0, a.template)("<span>Bottom"),
            oJ = (0, a.template)("<span>Left"),
            o0 = (0, a.template)("<span>Right"),
            o1 = (0, a.template)("<span>Theme"),
            o2 = (0, a.template)("<span>Light"),
            o3 = (0, a.template)("<span>Dark"),
            o5 = (0, a.template)("<span>System"),
            o4 = (0, a.template)("<span>Disabled Queries"),
            o6 = (0, a.template)("<span>Show"),
            o9 = (0, a.template)("<span>Hide"),
            o8 = (0, a.template)("<div><div class=tsqd-queries-container>"),
            o7 = (0, a.template)("<div><div class=tsqd-mutations-container>"),
            ie = (0, a.template)(
              '<div><div><div><button aria-label="Close Tanstack query devtools"><span>TANSTACK</span><span> v</span></button></div></div><div><div><div><input aria-label="Filter queries by query key"type=text placeholder=Filter name=tsqd-query-filter-input></div><div></div><button class=tsqd-query-filter-sort-order-btn></button></div><div><button aria-label="Clear query cache"></button><button>'
            ),
            it = (0, a.template)("<option>Sort by "),
            ir = (0, a.template)(
              "<div class=tsqd-query-disabled-indicator>disabled"
            ),
            io = (0, a.template)(
              "<div class=tsqd-query-static-indicator>static"
            ),
            ii = (0, a.template)(
              "<button><div></div><code class=tsqd-query-hash>"
            ),
            il = (0, a.template)("<div role=tooltip id=tsqd-status-tooltip>"),
            ia = (0, a.template)("<span>"),
            is = (0, a.template)("<button><span></span><span>"),
            iu = (0, a.template)("<button><span></span> Error"),
            ic = (0, a.template)(
              '<div><span></span>Trigger Error<select><option value=""disabled selected>'
            ),
            id = (0, a.template)(
              '<div class="tsqd-query-details-explorer-container tsqd-query-details-data-explorer">'
            ),
            ip = (0, a.template)(
              "<form><textarea name=data></textarea><div><span></span><div><button type=button>Cancel</button><button>Save"
            ),
            ig = (0, a.template)(
              '<div><div>Query Details</div><div><div class=tsqd-query-details-summary><pre><code></code></pre><span></span></div><div class=tsqd-query-details-observers-count><span>Observers:</span><span></span></div><div class=tsqd-query-details-last-updated><span>Last Updated:</span><span></span></div></div><div>Actions</div><div><button><span></span>Refetch</button><button><span></span>Invalidate</button><button><span></span>Reset</button><button><span></span>Remove</button><button><span></span> Loading</button></div><div>Data </div><div>Query Explorer</div><div class="tsqd-query-details-explorer-container tsqd-query-details-query-explorer">'
            ),
            ih = (0, a.template)("<option>"),
            im = (0, a.template)(
              '<div><div>Mutation Details</div><div><div class=tsqd-query-details-summary><pre><code></code></pre><span></span></div><div class=tsqd-query-details-last-updated><span>Submitted At:</span><span></span></div></div><div>Variables Details</div><div class="tsqd-query-details-explorer-container tsqd-query-details-query-explorer"></div><div>Context Details</div><div class="tsqd-query-details-explorer-container tsqd-query-details-query-explorer"></div><div>Data Explorer</div><div class="tsqd-query-details-explorer-container tsqd-query-details-query-explorer"></div><div>Mutations Explorer</div><div class="tsqd-query-details-explorer-container tsqd-query-details-query-explorer">'
            ),
            [iy, ib] = (0, a.createSignal)(null),
            [iv, iw] = (0, a.createSignal)(null),
            [ix, iC] = (0, a.createSignal)(0),
            [iS, ik] = (0, a.createSignal)(!1),
            i$ = (e) => {
              var t, r;
              let n;
              let o = A(),
                i = S().shadowDOMTarget
                  ? G.bind({ target: S().shadowDOMTarget })
                  : G,
                l = (0, a.createMemo)(() => ("dark" === o() ? iG(i) : iH(i))),
                s = (0, a.createMemo)(() => S().onlineManager);
              (0, a.onMount)(() => {
                let e = s().subscribe((e) => {
                  ik(!e);
                });
                (0, a.onCleanup)(() => {
                  e();
                });
              });
              let u = E(),
                c = (0, a.createMemo)(
                  () => S().buttonPosition || "bottom-right"
                ),
                d = (0, a.createMemo)(
                  () =>
                    "true" === e.localStore.open ||
                    ("false" !== e.localStore.open && (S().initialIsOpen || !1))
                ),
                f = (0, a.createMemo)(
                  () => e.localStore.position || S().position || b
                );
              (0, a.createEffect)(() => {
                let t = n.parentElement,
                  r = e.localStore.height || 500,
                  o = e.localStore.width || 500,
                  i = f();
                t.style.setProperty(
                  "--tsqd-panel-height",
                  `${"top" === i ? "-" : ""}${r}px`
                ),
                  t.style.setProperty(
                    "--tsqd-panel-width",
                    `${"left" === i ? "-" : ""}${o}px`
                  );
              }),
                (0, a.onMount)(() => {
                  let e = () => {
                    let e = n.parentElement,
                      t = getComputedStyle(e).fontSize;
                    e.style.setProperty("--tsqd-font-size", t);
                  };
                  e(),
                    window.addEventListener("focus", e),
                    (0, a.onCleanup)(() => {
                      window.removeEventListener("focus", e);
                    });
                });
              let p = (0, a.createMemo)(() => e.localStore.pip_open ?? "false");
              return [
                (0, a.createComponent)(a.Show, {
                  get when() {
                    return (
                      (0, a.memo)(() => !!u().pipWindow)() && "true" == p()
                    );
                  },
                  get children() {
                    return (0, a.createComponent)(a.Portal, {
                      get mount() {
                        return u().pipWindow?.document.body;
                      },
                      get children() {
                        return (0, a.createComponent)(iE, {
                          get children() {
                            return (0, a.createComponent)(iq, e);
                          },
                        });
                      },
                    });
                  },
                }),
                ((t = oj()),
                "function" == typeof (r = n) ? (0, a.use)(r, t) : (n = t),
                (0, a.insert)(
                  t,
                  (0, a.createComponent)(Z, {
                    name: "tsqd-panel-transition",
                    get children() {
                      return (0, a.createComponent)(a.Show, {
                        get when() {
                          return (
                            (0, a.memo)(() => !!(d() && !u().pipWindow))() &&
                            "false" == p()
                          );
                        },
                        get children() {
                          return (0, a.createComponent)(iA, {
                            get localStore() {
                              return e.localStore;
                            },
                            get setLocalStore() {
                              return e.setLocalStore;
                            },
                          });
                        },
                      });
                    },
                  }),
                  null
                ),
                (0, a.insert)(
                  t,
                  (0, a.createComponent)(Z, {
                    name: "tsqd-button-transition",
                    get children() {
                      return (0, a.createComponent)(a.Show, {
                        get when() {
                          return !d();
                        },
                        get children() {
                          var g = oB(),
                            h = g.firstChild,
                            m = h.nextSibling;
                          return (
                            (0, a.insert)(h, (0, a.createComponent)(ob, {})),
                            (m.$$click = () => e.setLocalStore("open", "true")),
                            (0, a.insert)(m, (0, a.createComponent)(ob, {})),
                            (0, a.createRenderEffect)(() =>
                              (0, a.className)(
                                g,
                                _(
                                  l().devtoolsBtn,
                                  l()[`devtoolsBtn-position-${c()}`],
                                  "tsqd-open-btn-container"
                                )
                              )
                            ),
                            g
                          );
                        },
                      });
                    },
                  }),
                  null
                ),
                (0, a.createRenderEffect)(() =>
                  (0, a.className)(
                    t,
                    _(
                      i`
            & .tsqd-panel-transition-exit-active,
            & .tsqd-panel-transition-enter-active {
              transition:
                opacity 0.3s,
                transform 0.3s;
            }

            & .tsqd-panel-transition-exit-to,
            & .tsqd-panel-transition-enter {
              ${
                "top" === f() || "bottom" === f()
                  ? "transform: translateY(var(--tsqd-panel-height));"
                  : "transform: translateX(var(--tsqd-panel-width));"
              }
            }

            & .tsqd-button-transition-exit-active,
            & .tsqd-button-transition-enter-active {
              transition:
                opacity 0.3s,
                transform 0.3s;
              opacity: 1;
            }

            & .tsqd-button-transition-exit-to,
            & .tsqd-button-transition-enter {
              transform: ${
                "relative" === c()
                  ? "none;"
                  : "top-left" === c()
                  ? "translateX(-72px);"
                  : "top-right" === c()
                  ? "translateX(72px);"
                  : "translateY(72px);"
              };
              opacity: 0;
            }
          `,
                      "tsqd-transitions-container"
                    )
                  )
                ),
                t),
              ];
            },
            iE = (e) => {
              var t;
              let r = E(),
                n = A(),
                o = S().shadowDOMTarget
                  ? G.bind({ target: S().shadowDOMTarget })
                  : G,
                i = (0, a.createMemo)(() => ("dark" === n() ? iG(o) : iH(o))),
                l = () => {
                  let { colors: e } = nF,
                    t = (e, t) => ("dark" === n() ? t : e);
                  return 796 > ix()
                    ? o`
        flex-direction: column;
        background-color: ${t(e.gray[300], e.gray[600])};
      `
                    : o`
      flex-direction: row;
      background-color: ${t(e.gray[200], e.darkGray[900])};
    `;
                };
              return (
                (0, a.createEffect)(() => {
                  let e = r().pipWindow,
                    t = () => {
                      e && iC(e.innerWidth);
                    };
                  e && (e.addEventListener("resize", t), t()),
                    (0, a.onCleanup)(() => {
                      e && e.removeEventListener("resize", t);
                    });
                }),
                (t = oj()).style.setProperty("--tsqd-font-size", "16px"),
                t.style.setProperty("max-height", "100vh"),
                t.style.setProperty("height", "100vh"),
                t.style.setProperty("width", "100vw"),
                (0, a.insert)(t, () => e.children),
                (0, a.createRenderEffect)(() =>
                  (0, a.className)(
                    t,
                    _(
                      i().panel,
                      l(),
                      {
                        [o`
            min-width: min-content;
          `]: 700 > ix(),
                      },
                      "tsqd-main-panel"
                    )
                  )
                ),
                t
              );
            },
            iM = (e) => {
              var t, r;
              let n;
              let o = A(),
                i = S().shadowDOMTarget
                  ? G.bind({ target: S().shadowDOMTarget })
                  : G,
                l = (0, a.createMemo)(() => ("dark" === o() ? iG(i) : iH(i)));
              (0, a.onMount)(() => {
                et(n, ({ width: e }, t) => {
                  t === n && iC(e);
                });
              });
              let s = () => {
                let { colors: e } = nF,
                  t = (e, t) => ("dark" === o() ? t : e);
                return 796 > ix()
                  ? i`
        flex-direction: column;
        background-color: ${t(e.gray[300], e.gray[600])};
      `
                  : i`
      flex-direction: row;
      background-color: ${t(e.gray[200], e.darkGray[900])};
    `;
              };
              return (
                (t = oj()),
                "function" == typeof (r = n) ? (0, a.use)(r, t) : (n = t),
                t.style.setProperty("--tsqd-font-size", "16px"),
                (0, a.insert)(t, () => e.children),
                (0, a.createRenderEffect)(() =>
                  (0, a.className)(
                    t,
                    _(
                      l().parentPanel,
                      s(),
                      {
                        [i`
            min-width: min-content;
          `]: 700 > ix(),
                      },
                      "tsqd-main-panel"
                    )
                  )
                ),
                t
              );
            },
            iA = (e) => {
              var t, r, n, o;
              let i;
              let l = A(),
                s = S().shadowDOMTarget
                  ? G.bind({ target: S().shadowDOMTarget })
                  : G,
                u = (0, a.createMemo)(() => ("dark" === l() ? iG(s) : iH(s))),
                [c, d] = (0, a.createSignal)(!1),
                f = (0, a.createMemo)(
                  () => e.localStore.position || S().position || b
                );
              (0, a.onMount)(() => {
                et(i, ({ width: e }, t) => {
                  t === i && iC(e);
                });
              }),
                (0, a.createEffect)(() => {
                  let t = i.parentElement?.parentElement?.parentElement;
                  if (!t) return;
                  let r = e.localStore.position || b,
                    n = (0, a.getSidedProp)("padding", r),
                    o =
                      "left" === e.localStore.position ||
                      "right" === e.localStore.position,
                    l = (({
                      padding: e,
                      paddingTop: t,
                      paddingBottom: r,
                      paddingLeft: n,
                      paddingRight: o,
                    }) => ({
                      padding: e,
                      paddingTop: t,
                      paddingBottom: r,
                      paddingLeft: n,
                      paddingRight: o,
                    }))(t.style);
                  (t.style[n] = `${
                    o ? e.localStore.width : e.localStore.height
                  }px`),
                    (0, a.onCleanup)(() => {
                      Object.entries(l).forEach(([e, r]) => {
                        t.style[e] = r;
                      });
                    });
                });
              let p = () => {
                let { colors: e } = nF,
                  t = (e, t) => ("dark" === l() ? t : e);
                return 796 > ix()
                  ? s`
        flex-direction: column;
        background-color: ${t(e.gray[300], e.gray[600])};
      `
                  : s`
      flex-direction: row;
      background-color: ${t(e.gray[200], e.darkGray[900])};
    `;
              };
              return (
                (n = (r = (t = oU()).firstChild).nextSibling),
                "function" == typeof (o = i) ? (0, a.use)(o, t) : (i = t),
                (r.$$mousedown = (t) => {
                  let r = t.currentTarget.parentElement;
                  if (!r) return;
                  d(!0);
                  let { height: n, width: o } = r.getBoundingClientRect(),
                    i = t.clientX,
                    l = t.clientY,
                    s = 0,
                    u = (0, a.convertRemToPixels)(3.5),
                    p = (0, a.convertRemToPixels)(12),
                    g = (t) => {
                      if (
                        (t.preventDefault(), "left" === f() || "right" === f())
                      ) {
                        let n = "right" === f() ? i - t.clientX : t.clientX - i;
                        (s = Math.round(o + n)) < p && (s = p),
                          e.setLocalStore("width", String(Math.round(s)));
                        let l = r.getBoundingClientRect().width;
                        Number(e.localStore.width) < l &&
                          e.setLocalStore("width", String(l));
                      } else {
                        let r =
                          "bottom" === f() ? l - t.clientY : t.clientY - l;
                        (s = Math.round(n + r)) < u && ((s = u), ib(null)),
                          e.setLocalStore("height", String(Math.round(s)));
                      }
                    },
                    h = () => {
                      c() && d(!1),
                        document.removeEventListener("mousemove", g, !1),
                        document.removeEventListener("mouseUp", h, !1);
                    };
                  document.addEventListener("mousemove", g, !1),
                    document.addEventListener("mouseup", h, !1);
                }),
                (n.$$click = () => e.setLocalStore("open", "false")),
                (0, a.insert)(n, (0, a.createComponent)(n6, {})),
                (0, a.insert)(t, (0, a.createComponent)(iq, e), null),
                (0, a.createRenderEffect)(
                  (o) => {
                    var i = _(
                        u().panel,
                        u()[`panel-position-${f()}`],
                        p(),
                        {
                          [s`
            min-width: min-content;
          `]: 700 > ix() && ("right" === f() || "left" === f()),
                        },
                        "tsqd-main-panel"
                      ),
                      l =
                        "bottom" === f() || "top" === f()
                          ? `${e.localStore.height || 500}px`
                          : "auto",
                      c =
                        "right" === f() || "left" === f()
                          ? `${e.localStore.width || 500}px`
                          : "auto",
                      d = _(
                        u().dragHandle,
                        u()[`dragHandle-position-${f()}`],
                        "tsqd-drag-handle"
                      ),
                      g = _(
                        u().closeBtn,
                        u()[`closeBtn-position-${f()}`],
                        "tsqd-minimize-btn"
                      );
                    return (
                      i !== o.e && (0, a.className)(t, (o.e = i)),
                      l !== o.t &&
                        (null != (o.t = l)
                          ? t.style.setProperty("height", l)
                          : t.style.removeProperty("height")),
                      c !== o.a &&
                        (null != (o.a = c)
                          ? t.style.setProperty("width", c)
                          : t.style.removeProperty("width")),
                      d !== o.o && (0, a.className)(r, (o.o = d)),
                      g !== o.i && (0, a.className)(n, (o.i = g)),
                      o
                    );
                  },
                  { e: void 0, t: void 0, a: void 0, o: void 0, i: void 0 }
                ),
                t
              );
            },
            iq = (e) => {
              var t, r, n, o, i, l, s, u, c, d, f, p, g, h, m, y, b, v;
              let C;
              iR(), iB();
              let k = A(),
                $ = S().shadowDOMTarget
                  ? G.bind({ target: S().shadowDOMTarget })
                  : G,
                M = (0, a.createMemo)(() => ("dark" === k() ? iG($) : iH($))),
                q = E(),
                [P, T] = (0, a.createSignal)("queries"),
                L = (0, a.createMemo)(() => e.localStore.sort || w),
                F = (0, a.createMemo)(
                  () => Number(e.localStore.sortOrder) || 1
                ),
                I = (0, a.createMemo)(() => e.localStore.mutationSort || x),
                D = (0, a.createMemo)(
                  () => Number(e.localStore.mutationSortOrder) || 1
                ),
                z = (0, a.createMemo)(() => a.sortFns[L()]),
                R = (0, a.createMemo)(() => a.mutationSortFns[I()]),
                N = (0, a.createMemo)(() => S().onlineManager),
                K = (0, a.createMemo)(() => S().client.getQueryCache()),
                B = (0, a.createMemo)(() => S().client.getMutationCache()),
                j = iN((e) => e().getAll().length, !1),
                U = (0, a.createMemo)(
                  (0, a.on)(
                    () => [
                      j(),
                      e.localStore.filter,
                      L(),
                      F(),
                      e.localStore.hideDisabledQueries,
                    ],
                    () => {
                      let t = K().getAll(),
                        r = e.localStore.filter
                          ? t.filter(
                              (t) =>
                                O(t.queryHash, e.localStore.filter || "").passed
                            )
                          : [...t];
                      "true" === e.localStore.hideDisabledQueries &&
                        (r = r.filter((e) => !e.isDisabled()));
                      let n = z() ? r.sort((e, t) => z()(e, t) * F()) : r;
                      return n;
                    }
                  )
                ),
                V = ij((e) => e().getAll().length, !1),
                H = (0, a.createMemo)(
                  (0, a.on)(
                    () => [V(), e.localStore.mutationFilter, I(), D()],
                    () => {
                      let t = B().getAll(),
                        r = e.localStore.mutationFilter
                          ? t.filter((t) => {
                              let r = `${
                                t.options.mutationKey
                                  ? JSON.stringify(t.options.mutationKey) +
                                    " - "
                                  : ""
                              }${new Date(
                                t.state.submittedAt
                              ).toLocaleString()}`;
                              return O(r, e.localStore.mutationFilter || "")
                                .passed;
                            })
                          : [...t],
                        n = R() ? r.sort((e, t) => R()(e, t) * D()) : r;
                      return n;
                    }
                  )
                ),
                Q = (t) => {
                  e.setLocalStore("position", t);
                },
                W = (e) => {
                  let t = getComputedStyle(C),
                    r = t.getPropertyValue("--tsqd-font-size");
                  e.style.setProperty("--tsqd-font-size", r);
                };
              return [
                ((s = (l = (i = (o = (n = (r = (t = ie()).firstChild)
                  .firstChild).firstChild).firstChild).nextSibling).firstChild),
                (f = (d = (c = (u = r.nextSibling).firstChild).firstChild)
                  .firstChild),
                (g = (p = d.nextSibling).nextSibling),
                (y = (m = (h = c.nextSibling).firstChild).nextSibling),
                "function" == typeof (b = C) ? (0, a.use)(b, t) : (C = t),
                (o.$$click = () => {
                  if (!q().pipWindow && !e.showPanelViewOnly) {
                    e.setLocalStore("open", "false");
                    return;
                  }
                  e.onClose && e.onClose();
                }),
                (0, a.insert)(l, () => S().queryFlavor, s),
                (0, a.insert)(l, () => S().version, null),
                (0, a.insert)(
                  n,
                  (0, a.createComponent)(rx.Root, {
                    get class() {
                      return _(M().viewToggle);
                    },
                    get value() {
                      return P();
                    },
                    onChange: (e) => {
                      T(e), ib(null), iw(null);
                    },
                    get children() {
                      return [
                        (0, a.createComponent)(rx.Item, {
                          value: "queries",
                          class: "tsqd-radio-toggle",
                          get children() {
                            return [
                              (0, a.createComponent)(rx.ItemInput, {}),
                              (0, a.createComponent)(rx.ItemControl, {
                                get children() {
                                  return (0, a.createComponent)(
                                    rx.ItemIndicator,
                                    {}
                                  );
                                },
                              }),
                              (0, a.createComponent)(rx.ItemLabel, {
                                title: "Toggle Queries View",
                                children: "Queries",
                              }),
                            ];
                          },
                        }),
                        (0, a.createComponent)(rx.Item, {
                          value: "mutations",
                          class: "tsqd-radio-toggle",
                          get children() {
                            return [
                              (0, a.createComponent)(rx.ItemInput, {}),
                              (0, a.createComponent)(rx.ItemControl, {
                                get children() {
                                  return (0, a.createComponent)(
                                    rx.ItemIndicator,
                                    {}
                                  );
                                },
                              }),
                              (0, a.createComponent)(rx.ItemLabel, {
                                title: "Toggle Mutations View",
                                children: "Mutations",
                              }),
                            ];
                          },
                        }),
                      ];
                    },
                  }),
                  null
                ),
                (0, a.insert)(
                  r,
                  (0, a.createComponent)(a.Show, {
                    get when() {
                      return "queries" === P();
                    },
                    get children() {
                      return (0, a.createComponent)(iO, {});
                    },
                  }),
                  null
                ),
                (0, a.insert)(
                  r,
                  (0, a.createComponent)(a.Show, {
                    get when() {
                      return "mutations" === P();
                    },
                    get children() {
                      return (0, a.createComponent)(iL, {});
                    },
                  }),
                  null
                ),
                (0, a.insert)(d, (0, a.createComponent)(n5, {}), f),
                (f.$$input = (t) => {
                  "queries" === P()
                    ? e.setLocalStore("filter", t.currentTarget.value)
                    : e.setLocalStore("mutationFilter", t.currentTarget.value);
                }),
                (0, a.insert)(
                  p,
                  (0, a.createComponent)(a.Show, {
                    get when() {
                      return "queries" === P();
                    },
                    get children() {
                      var X = oV();
                      return (
                        X.addEventListener("change", (t) => {
                          e.setLocalStore("sort", t.currentTarget.value);
                        }),
                        (0, a.insert)(X, () =>
                          Object.keys(a.sortFns).map((e) => {
                            var t;
                            return (
                              (t = it()).firstChild,
                              (t.value = e),
                              (0, a.insert)(t, e, null),
                              t
                            );
                          })
                        ),
                        (0, a.createRenderEffect)(() => (X.value = L())),
                        X
                      );
                    },
                  }),
                  null
                ),
                (0, a.insert)(
                  p,
                  (0, a.createComponent)(a.Show, {
                    get when() {
                      return "mutations" === P();
                    },
                    get children() {
                      var Z = oH();
                      return (
                        Z.addEventListener("change", (t) => {
                          e.setLocalStore(
                            "mutationSort",
                            t.currentTarget.value
                          );
                        }),
                        (0, a.insert)(Z, () =>
                          Object.keys(a.mutationSortFns).map((e) => {
                            var t;
                            return (
                              (t = it()).firstChild,
                              (t.value = e),
                              (0, a.insert)(t, e, null),
                              t
                            );
                          })
                        ),
                        (0, a.createRenderEffect)(() => (Z.value = I())),
                        Z
                      );
                    },
                  }),
                  null
                ),
                (0, a.insert)(p, (0, a.createComponent)(n6, {}), null),
                (g.$$click = () => {
                  "queries" === P()
                    ? e.setLocalStore("sortOrder", String(-1 * F()))
                    : e.setLocalStore("mutationSortOrder", String(-1 * D()));
                }),
                (0, a.insert)(
                  g,
                  (0, a.createComponent)(a.Show, {
                    get when() {
                      return ("queries" === P() ? F() : D()) === 1;
                    },
                    get children() {
                      return [oG(), (0, a.createComponent)(n9, {})];
                    },
                  }),
                  null
                ),
                (0, a.insert)(
                  g,
                  (0, a.createComponent)(a.Show, {
                    get when() {
                      return ("queries" === P() ? F() : D()) === -1;
                    },
                    get children() {
                      return [o_(), (0, a.createComponent)(n8, {})];
                    },
                  }),
                  null
                ),
                (m.$$click = () => {
                  "queries" === P()
                    ? (iU({ type: "CLEAR_QUERY_CACHE" }), K().clear())
                    : (iU({ type: "CLEAR_MUTATION_CACHE" }), B().clear());
                }),
                (0, a.insert)(m, (0, a.createComponent)(n4, {})),
                (y.$$click = () => {
                  N().setOnline(!N().isOnline());
                }),
                (0, a.insert)(
                  y,
                  ((v = (0, a.memo)(() => !!iS())),
                  () =>
                    v()
                      ? (0, a.createComponent)(oi, {})
                      : (0, a.createComponent)(oo, {}))
                ),
                (0, a.insert)(
                  h,
                  (0, a.createComponent)(a.Show, {
                    get when() {
                      return (
                        (0, a.memo)(() => !q().pipWindow)() && !q().disabled
                      );
                    },
                    get children() {
                      var Y = oQ();
                      return (
                        (Y.$$click = () => {
                          q().requestPipWindow(
                            Number(window.innerWidth),
                            Number(e.localStore.height ?? 500)
                          );
                        }),
                        (0, a.insert)(Y, (0, a.createComponent)(oa, {})),
                        (0, a.createRenderEffect)(() =>
                          (0, a.className)(
                            Y,
                            _(
                              M().actionsBtn,
                              "tsqd-actions-btn",
                              "tsqd-action-open-pip"
                            )
                          )
                        ),
                        Y
                      );
                    },
                  }),
                  null
                ),
                (0, a.insert)(
                  h,
                  (0, a.createComponent)(nP.Root, {
                    gutter: 4,
                    get children() {
                      return [
                        (0, a.createComponent)(nP.Trigger, {
                          get class() {
                            return _(
                              M().actionsBtn,
                              "tsqd-actions-btn",
                              "tsqd-action-settings"
                            );
                          },
                          get children() {
                            return (0, a.createComponent)(ol, {});
                          },
                        }),
                        (0, a.createComponent)(nP.Portal, {
                          ref: (e) => W(e),
                          get mount() {
                            return (0, a.memo)(() => !!q().pipWindow)()
                              ? q().pipWindow.document.body
                              : document.body;
                          },
                          get children() {
                            return (0, a.createComponent)(nP.Content, {
                              get class() {
                                return _(
                                  M().settingsMenu,
                                  "tsqd-settings-menu"
                                );
                              },
                              get children() {
                                var J;
                                return [
                                  ((J = oW()),
                                  (0, a.createRenderEffect)(() =>
                                    (0, a.className)(
                                      J,
                                      _(
                                        M().settingsMenuHeader,
                                        "tsqd-settings-menu-header"
                                      )
                                    )
                                  ),
                                  J),
                                  (0, a.createComponent)(a.Show, {
                                    get when() {
                                      return !e.showPanelViewOnly;
                                    },
                                    get children() {
                                      return (0, a.createComponent)(nP.Sub, {
                                        overlap: !0,
                                        gutter: 8,
                                        shift: -4,
                                        get children() {
                                          return [
                                            (0, a.createComponent)(
                                              nP.SubTrigger,
                                              {
                                                get class() {
                                                  return _(
                                                    M().settingsSubTrigger,
                                                    "tsqd-settings-menu-sub-trigger",
                                                    "tsqd-settings-menu-sub-trigger-position"
                                                  );
                                                },
                                                get children() {
                                                  return [
                                                    oX(),
                                                    (0, a.createComponent)(
                                                      n6,
                                                      {}
                                                    ),
                                                  ];
                                                },
                                              }
                                            ),
                                            (0, a.createComponent)(nP.Portal, {
                                              ref: (e) => W(e),
                                              get mount() {
                                                return (0, a.memo)(
                                                  () => !!q().pipWindow
                                                )()
                                                  ? q().pipWindow.document.body
                                                  : document.body;
                                              },
                                              get children() {
                                                return (0, a.createComponent)(
                                                  nP.SubContent,
                                                  {
                                                    get class() {
                                                      return _(
                                                        M().settingsMenu,
                                                        "tsqd-settings-submenu"
                                                      );
                                                    },
                                                    get children() {
                                                      return [
                                                        (0, a.createComponent)(
                                                          nP.Item,
                                                          {
                                                            onSelect: () => {
                                                              Q("top");
                                                            },
                                                            as: "button",
                                                            get class() {
                                                              return _(
                                                                M()
                                                                  .settingsSubButton,
                                                                "tsqd-settings-menu-position-btn",
                                                                "tsqd-settings-menu-position-btn-top"
                                                              );
                                                            },
                                                            get children() {
                                                              return [
                                                                oZ(),
                                                                (0,
                                                                a.createComponent)(
                                                                  n9,
                                                                  {}
                                                                ),
                                                              ];
                                                            },
                                                          }
                                                        ),
                                                        (0, a.createComponent)(
                                                          nP.Item,
                                                          {
                                                            onSelect: () => {
                                                              Q("bottom");
                                                            },
                                                            as: "button",
                                                            get class() {
                                                              return _(
                                                                M()
                                                                  .settingsSubButton,
                                                                "tsqd-settings-menu-position-btn",
                                                                "tsqd-settings-menu-position-btn-bottom"
                                                              );
                                                            },
                                                            get children() {
                                                              return [
                                                                oY(),
                                                                (0,
                                                                a.createComponent)(
                                                                  n8,
                                                                  {}
                                                                ),
                                                              ];
                                                            },
                                                          }
                                                        ),
                                                        (0, a.createComponent)(
                                                          nP.Item,
                                                          {
                                                            onSelect: () => {
                                                              Q("left");
                                                            },
                                                            as: "button",
                                                            get class() {
                                                              return _(
                                                                M()
                                                                  .settingsSubButton,
                                                                "tsqd-settings-menu-position-btn",
                                                                "tsqd-settings-menu-position-btn-left"
                                                              );
                                                            },
                                                            get children() {
                                                              return [
                                                                oJ(),
                                                                (0,
                                                                a.createComponent)(
                                                                  n7,
                                                                  {}
                                                                ),
                                                              ];
                                                            },
                                                          }
                                                        ),
                                                        (0, a.createComponent)(
                                                          nP.Item,
                                                          {
                                                            onSelect: () => {
                                                              Q("right");
                                                            },
                                                            as: "button",
                                                            get class() {
                                                              return _(
                                                                M()
                                                                  .settingsSubButton,
                                                                "tsqd-settings-menu-position-btn",
                                                                "tsqd-settings-menu-position-btn-right"
                                                              );
                                                            },
                                                            get children() {
                                                              return [
                                                                o0(),
                                                                (0,
                                                                a.createComponent)(
                                                                  oe,
                                                                  {}
                                                                ),
                                                              ];
                                                            },
                                                          }
                                                        ),
                                                      ];
                                                    },
                                                  }
                                                );
                                              },
                                            }),
                                          ];
                                        },
                                      });
                                    },
                                  }),
                                  (0, a.createComponent)(nP.Sub, {
                                    overlap: !0,
                                    gutter: 8,
                                    shift: -4,
                                    get children() {
                                      return [
                                        (0, a.createComponent)(nP.SubTrigger, {
                                          get class() {
                                            return _(
                                              M().settingsSubTrigger,
                                              "tsqd-settings-menu-sub-trigger",
                                              "tsqd-settings-menu-sub-trigger-position"
                                            );
                                          },
                                          get children() {
                                            return [
                                              o1(),
                                              (0, a.createComponent)(n6, {}),
                                            ];
                                          },
                                        }),
                                        (0, a.createComponent)(nP.Portal, {
                                          ref: (e) => W(e),
                                          get mount() {
                                            return (0, a.memo)(
                                              () => !!q().pipWindow
                                            )()
                                              ? q().pipWindow.document.body
                                              : document.body;
                                          },
                                          get children() {
                                            return (0, a.createComponent)(
                                              nP.SubContent,
                                              {
                                                get class() {
                                                  return _(
                                                    M().settingsMenu,
                                                    "tsqd-settings-submenu"
                                                  );
                                                },
                                                get children() {
                                                  return [
                                                    (0, a.createComponent)(
                                                      nP.Item,
                                                      {
                                                        onSelect: () => {
                                                          e.setLocalStore(
                                                            "theme_preference",
                                                            "light"
                                                          );
                                                        },
                                                        as: "button",
                                                        get class() {
                                                          return _(
                                                            M()
                                                              .settingsSubButton,
                                                            "light" ===
                                                              e.localStore
                                                                .theme_preference &&
                                                              M()
                                                                .themeSelectedButton,
                                                            "tsqd-settings-menu-position-btn",
                                                            "tsqd-settings-menu-position-btn-top"
                                                          );
                                                        },
                                                        get children() {
                                                          return [
                                                            o2(),
                                                            (0,
                                                            a.createComponent)(
                                                              ot,
                                                              {}
                                                            ),
                                                          ];
                                                        },
                                                      }
                                                    ),
                                                    (0, a.createComponent)(
                                                      nP.Item,
                                                      {
                                                        onSelect: () => {
                                                          e.setLocalStore(
                                                            "theme_preference",
                                                            "dark"
                                                          );
                                                        },
                                                        as: "button",
                                                        get class() {
                                                          return _(
                                                            M()
                                                              .settingsSubButton,
                                                            "dark" ===
                                                              e.localStore
                                                                .theme_preference &&
                                                              M()
                                                                .themeSelectedButton,
                                                            "tsqd-settings-menu-position-btn",
                                                            "tsqd-settings-menu-position-btn-bottom"
                                                          );
                                                        },
                                                        get children() {
                                                          return [
                                                            o3(),
                                                            (0,
                                                            a.createComponent)(
                                                              or,
                                                              {}
                                                            ),
                                                          ];
                                                        },
                                                      }
                                                    ),
                                                    (0, a.createComponent)(
                                                      nP.Item,
                                                      {
                                                        onSelect: () => {
                                                          e.setLocalStore(
                                                            "theme_preference",
                                                            "system"
                                                          );
                                                        },
                                                        as: "button",
                                                        get class() {
                                                          return _(
                                                            M()
                                                              .settingsSubButton,
                                                            "system" ===
                                                              e.localStore
                                                                .theme_preference &&
                                                              M()
                                                                .themeSelectedButton,
                                                            "tsqd-settings-menu-position-btn",
                                                            "tsqd-settings-menu-position-btn-left"
                                                          );
                                                        },
                                                        get children() {
                                                          return [
                                                            o5(),
                                                            (0,
                                                            a.createComponent)(
                                                              on,
                                                              {}
                                                            ),
                                                          ];
                                                        },
                                                      }
                                                    ),
                                                  ];
                                                },
                                              }
                                            );
                                          },
                                        }),
                                      ];
                                    },
                                  }),
                                  (0, a.createComponent)(nP.Sub, {
                                    overlap: !0,
                                    gutter: 8,
                                    shift: -4,
                                    get children() {
                                      return [
                                        (0, a.createComponent)(nP.SubTrigger, {
                                          get class() {
                                            return _(
                                              M().settingsSubTrigger,
                                              "tsqd-settings-menu-sub-trigger",
                                              "tsqd-settings-menu-sub-trigger-disabled-queries"
                                            );
                                          },
                                          get children() {
                                            return [
                                              o4(),
                                              (0, a.createComponent)(n6, {}),
                                            ];
                                          },
                                        }),
                                        (0, a.createComponent)(nP.Portal, {
                                          ref: (e) => W(e),
                                          get mount() {
                                            return (0, a.memo)(
                                              () => !!q().pipWindow
                                            )()
                                              ? q().pipWindow.document.body
                                              : document.body;
                                          },
                                          get children() {
                                            return (0, a.createComponent)(
                                              nP.SubContent,
                                              {
                                                get class() {
                                                  return _(
                                                    M().settingsMenu,
                                                    "tsqd-settings-submenu"
                                                  );
                                                },
                                                get children() {
                                                  return [
                                                    (0, a.createComponent)(
                                                      nP.Item,
                                                      {
                                                        onSelect: () => {
                                                          e.setLocalStore(
                                                            "hideDisabledQueries",
                                                            "false"
                                                          );
                                                        },
                                                        as: "button",
                                                        get class() {
                                                          return _(
                                                            M()
                                                              .settingsSubButton,
                                                            "true" !==
                                                              e.localStore
                                                                .hideDisabledQueries &&
                                                              M()
                                                                .themeSelectedButton,
                                                            "tsqd-settings-menu-position-btn",
                                                            "tsqd-settings-menu-position-btn-show"
                                                          );
                                                        },
                                                        get children() {
                                                          return [
                                                            o6(),
                                                            (0,
                                                            a.createComponent)(
                                                              a.Show,
                                                              {
                                                                get when() {
                                                                  return (
                                                                    "true" !==
                                                                    e.localStore
                                                                      .hideDisabledQueries
                                                                  );
                                                                },
                                                                get children() {
                                                                  return (0,
                                                                  a.createComponent)(
                                                                    og,
                                                                    {}
                                                                  );
                                                                },
                                                              }
                                                            ),
                                                          ];
                                                        },
                                                      }
                                                    ),
                                                    (0, a.createComponent)(
                                                      nP.Item,
                                                      {
                                                        onSelect: () => {
                                                          e.setLocalStore(
                                                            "hideDisabledQueries",
                                                            "true"
                                                          );
                                                        },
                                                        as: "button",
                                                        get class() {
                                                          return _(
                                                            M()
                                                              .settingsSubButton,
                                                            "true" ===
                                                              e.localStore
                                                                .hideDisabledQueries &&
                                                              M()
                                                                .themeSelectedButton,
                                                            "tsqd-settings-menu-position-btn",
                                                            "tsqd-settings-menu-position-btn-hide"
                                                          );
                                                        },
                                                        get children() {
                                                          return [
                                                            o9(),
                                                            (0,
                                                            a.createComponent)(
                                                              a.Show,
                                                              {
                                                                get when() {
                                                                  return (
                                                                    "true" ===
                                                                    e.localStore
                                                                      .hideDisabledQueries
                                                                  );
                                                                },
                                                                get children() {
                                                                  return (0,
                                                                  a.createComponent)(
                                                                    og,
                                                                    {}
                                                                  );
                                                                },
                                                              }
                                                            ),
                                                          ];
                                                        },
                                                      }
                                                    ),
                                                  ];
                                                },
                                              }
                                            );
                                          },
                                        }),
                                      ];
                                    },
                                  }),
                                ];
                              },
                            });
                          },
                        }),
                      ];
                    },
                  }),
                  null
                ),
                (0, a.insert)(
                  t,
                  (0, a.createComponent)(a.Show, {
                    get when() {
                      return "queries" === P();
                    },
                    get children() {
                      var et = o8(),
                        er = et.firstChild;
                      return (
                        (0, a.insert)(
                          er,
                          (0, a.createComponent)(ee, {
                            by: (e) => e.queryHash,
                            get each() {
                              return U();
                            },
                            children: (e) =>
                              (0, a.createComponent)(iP, {
                                get query() {
                                  return e();
                                },
                              }),
                          })
                        ),
                        (0, a.createRenderEffect)(() =>
                          (0, a.className)(
                            et,
                            _(
                              M().overflowQueryContainer,
                              "tsqd-queries-overflow-container"
                            )
                          )
                        ),
                        et
                      );
                    },
                  }),
                  null
                ),
                (0, a.insert)(
                  t,
                  (0, a.createComponent)(a.Show, {
                    get when() {
                      return "mutations" === P();
                    },
                    get children() {
                      var en = o7(),
                        eo = en.firstChild;
                      return (
                        (0, a.insert)(
                          eo,
                          (0, a.createComponent)(ee, {
                            by: (e) => e.mutationId,
                            get each() {
                              return H();
                            },
                            children: (e) =>
                              (0, a.createComponent)(iT, {
                                get mutation() {
                                  return e();
                                },
                              }),
                          })
                        ),
                        (0, a.createRenderEffect)(() =>
                          (0, a.className)(
                            en,
                            _(
                              M().overflowQueryContainer,
                              "tsqd-mutations-overflow-container"
                            )
                          )
                        ),
                        en
                      );
                    },
                  }),
                  null
                ),
                (0, a.createRenderEffect)(
                  (e) => {
                    var s = _(
                        M().queriesContainer,
                        796 > ix() &&
                          (iy() || iv()) &&
                          $`
              height: 50%;
              max-height: 50%;
            `,
                        796 > ix() &&
                          !(iy() || iv()) &&
                          $`
              height: 100%;
              max-height: 100%;
            `,
                        "tsqd-queries-container"
                      ),
                      b = _(M().row, "tsqd-header"),
                      v = M().logoAndToggleContainer,
                      w = _(M().logo, "tsqd-text-logo-container"),
                      x = _(M().tanstackLogo, "tsqd-text-logo-tanstack"),
                      C = _(M().queryFlavorLogo, "tsqd-text-logo-query-flavor"),
                      S = _(M().row, "tsqd-filters-actions-container"),
                      k = _(M().filtersContainer, "tsqd-filters-container"),
                      E = _(
                        M().filterInput,
                        "tsqd-query-filter-textfield-container"
                      ),
                      A = _("tsqd-query-filter-textfield"),
                      q = _(
                        M().filterSelect,
                        "tsqd-query-filter-sort-container"
                      ),
                      T = `Sort order ${
                        ("queries" === P() ? F() : D()) === -1
                          ? "descending"
                          : "ascending"
                      }`,
                      O = ("queries" === P() ? F() : D()) === -1,
                      L = _(M().actionsContainer, "tsqd-actions-container"),
                      I = _(
                        M().actionsBtn,
                        "tsqd-actions-btn",
                        "tsqd-action-clear-cache"
                      ),
                      z = `Clear ${P()} cache`,
                      R = _(
                        M().actionsBtn,
                        iS() && M().actionsBtnOffline,
                        "tsqd-actions-btn",
                        "tsqd-action-mock-offline-behavior"
                      ),
                      N = `${
                        iS()
                          ? "Unset offline mocking behavior"
                          : "Mock offline behavior"
                      }`,
                      K = iS(),
                      B = `${
                        iS()
                          ? "Unset offline mocking behavior"
                          : "Mock offline behavior"
                      }`;
                    return (
                      s !== e.e && (0, a.className)(t, (e.e = s)),
                      b !== e.t && (0, a.className)(r, (e.t = b)),
                      v !== e.a && (0, a.className)(n, (e.a = v)),
                      w !== e.o && (0, a.className)(o, (e.o = w)),
                      x !== e.i && (0, a.className)(i, (e.i = x)),
                      C !== e.n && (0, a.className)(l, (e.n = C)),
                      S !== e.s && (0, a.className)(u, (e.s = S)),
                      k !== e.h && (0, a.className)(c, (e.h = k)),
                      E !== e.r && (0, a.className)(d, (e.r = E)),
                      A !== e.d && (0, a.className)(f, (e.d = A)),
                      q !== e.l && (0, a.className)(p, (e.l = q)),
                      T !== e.u &&
                        (0, a.setAttribute)(g, "aria-label", (e.u = T)),
                      O !== e.c &&
                        (0, a.setAttribute)(g, "aria-pressed", (e.c = O)),
                      L !== e.w && (0, a.className)(h, (e.w = L)),
                      I !== e.m && (0, a.className)(m, (e.m = I)),
                      z !== e.f && (0, a.setAttribute)(m, "title", (e.f = z)),
                      R !== e.y && (0, a.className)(y, (e.y = R)),
                      N !== e.g &&
                        (0, a.setAttribute)(y, "aria-label", (e.g = N)),
                      K !== e.p &&
                        (0, a.setAttribute)(y, "aria-pressed", (e.p = K)),
                      B !== e.b && (0, a.setAttribute)(y, "title", (e.b = B)),
                      e
                    );
                  },
                  {
                    e: void 0,
                    t: void 0,
                    a: void 0,
                    o: void 0,
                    i: void 0,
                    n: void 0,
                    s: void 0,
                    h: void 0,
                    r: void 0,
                    d: void 0,
                    l: void 0,
                    u: void 0,
                    c: void 0,
                    w: void 0,
                    m: void 0,
                    f: void 0,
                    y: void 0,
                    g: void 0,
                    p: void 0,
                    b: void 0,
                  }
                ),
                (0, a.createRenderEffect)(
                  () =>
                    (f.value =
                      "queries" === P()
                        ? e.localStore.filter || ""
                        : e.localStore.mutationFilter || "")
                ),
                t),
                (0, a.createComponent)(a.Show, {
                  get when() {
                    return (0, a.memo)(() => "queries" === P())() && iy();
                  },
                  get children() {
                    return (0, a.createComponent)(iI, {});
                  },
                }),
                (0, a.createComponent)(a.Show, {
                  get when() {
                    return (0, a.memo)(() => "mutations" === P())() && iv();
                  },
                  get children() {
                    return (0, a.createComponent)(iD, {});
                  },
                }),
              ];
            },
            iP = (e) => {
              let t = A(),
                r = S().shadowDOMTarget
                  ? G.bind({ target: S().shadowDOMTarget })
                  : G,
                n = (0, a.createMemo)(() => ("dark" === t() ? iG(r) : iH(r))),
                { colors: o, alpha: i } = nF,
                l = (e, r) => ("dark" === t() ? r : e),
                s = iN(
                  (t) => t().find({ queryKey: e.query.queryKey })?.state,
                  !0,
                  (t) => t.query.queryHash === e.query.queryHash
                ),
                u = iN(
                  (t) =>
                    t().find({ queryKey: e.query.queryKey })?.isDisabled() ??
                    !1,
                  !0,
                  (t) => t.query.queryHash === e.query.queryHash
                ),
                c = iN(
                  (t) =>
                    t().find({ queryKey: e.query.queryKey })?.isStatic() ?? !1,
                  !0,
                  (t) => t.query.queryHash === e.query.queryHash
                ),
                d = iN(
                  (t) =>
                    t().find({ queryKey: e.query.queryKey })?.isStale() ?? !1,
                  !0,
                  (t) => t.query.queryHash === e.query.queryHash
                ),
                f = iN(
                  (t) =>
                    t()
                      .find({ queryKey: e.query.queryKey })
                      ?.getObserversCount() ?? 0,
                  !0,
                  (t) => t.query.queryHash === e.query.queryHash
                ),
                p = (0, a.createMemo)(() =>
                  (0, a.getQueryStatusColor)({
                    queryState: s(),
                    observerCount: f(),
                    isStale: d(),
                  })
                ),
                g = () =>
                  "gray" === p()
                    ? r`
        background-color: ${l(o[p()][200], o[p()][700])};
        color: ${l(o[p()][700], o[p()][300])};
      `
                    : r`
      background-color: ${l(o[p()][200] + i[80], o[p()][900])};
      color: ${l(o[p()][800], o[p()][300])};
    `;
              return (0, a.createComponent)(a.Show, {
                get when() {
                  return s();
                },
                get children() {
                  var h = ii(),
                    m = h.firstChild,
                    y = m.nextSibling;
                  return (
                    (h.$$click = () =>
                      ib(
                        e.query.queryHash === iy() ? null : e.query.queryHash
                      )),
                    (0, a.insert)(m, f),
                    (0, a.insert)(y, () => e.query.queryHash),
                    (0, a.insert)(
                      h,
                      (0, a.createComponent)(a.Show, {
                        get when() {
                          return u();
                        },
                        get children() {
                          return ir();
                        },
                      }),
                      null
                    ),
                    (0, a.insert)(
                      h,
                      (0, a.createComponent)(a.Show, {
                        get when() {
                          return c();
                        },
                        get children() {
                          return io();
                        },
                      }),
                      null
                    ),
                    (0, a.createRenderEffect)(
                      (t) => {
                        var r = _(
                            n().queryRow,
                            iy() === e.query.queryHash && n().selectedQueryRow,
                            "tsqd-query-row"
                          ),
                          o = `Query key ${e.query.queryHash}`,
                          i = _(g(), "tsqd-query-observer-count");
                        return (
                          r !== t.e && (0, a.className)(h, (t.e = r)),
                          o !== t.t &&
                            (0, a.setAttribute)(h, "aria-label", (t.t = o)),
                          i !== t.a && (0, a.className)(m, (t.a = i)),
                          t
                        );
                      },
                      { e: void 0, t: void 0, a: void 0 }
                    ),
                    h
                  );
                },
              });
            },
            iT = (e) => {
              let t = A(),
                r = S().shadowDOMTarget
                  ? G.bind({ target: S().shadowDOMTarget })
                  : G,
                n = (0, a.createMemo)(() => ("dark" === t() ? iG(r) : iH(r))),
                { colors: o, alpha: i } = nF,
                l = (e, r) => ("dark" === t() ? r : e),
                s = ij((t) => {
                  let r = t().getAll(),
                    n = r.find((t) => t.mutationId === e.mutation.mutationId);
                  return n?.state;
                }),
                u = ij((t) => {
                  let r = t().getAll(),
                    n = r.find((t) => t.mutationId === e.mutation.mutationId);
                  return !!n && n.state.isPaused;
                }),
                c = ij((t) => {
                  let r = t().getAll(),
                    n = r.find((t) => t.mutationId === e.mutation.mutationId);
                  return n ? n.state.status : "idle";
                }),
                d = (0, a.createMemo)(() =>
                  (0, a.getMutationStatusColor)({ isPaused: u(), status: c() })
                ),
                f = () =>
                  "gray" === d()
                    ? r`
        background-color: ${l(o[d()][200], o[d()][700])};
        color: ${l(o[d()][700], o[d()][300])};
      `
                    : r`
      background-color: ${l(o[d()][200] + i[80], o[d()][900])};
      color: ${l(o[d()][800], o[d()][300])};
    `;
              return (0, a.createComponent)(a.Show, {
                get when() {
                  return s();
                },
                get children() {
                  var p = ii(),
                    g = p.firstChild,
                    h = g.nextSibling;
                  return (
                    (p.$$click = () => {
                      iw(
                        e.mutation.mutationId === iv()
                          ? null
                          : e.mutation.mutationId
                      );
                    }),
                    (0, a.insert)(
                      g,
                      (0, a.createComponent)(a.Show, {
                        get when() {
                          return "purple" === d();
                        },
                        get children() {
                          return (0, a.createComponent)(oy, {});
                        },
                      }),
                      null
                    ),
                    (0, a.insert)(
                      g,
                      (0, a.createComponent)(a.Show, {
                        get when() {
                          return "green" === d();
                        },
                        get children() {
                          return (0, a.createComponent)(og, {});
                        },
                      }),
                      null
                    ),
                    (0, a.insert)(
                      g,
                      (0, a.createComponent)(a.Show, {
                        get when() {
                          return "red" === d();
                        },
                        get children() {
                          return (0, a.createComponent)(om, {});
                        },
                      }),
                      null
                    ),
                    (0, a.insert)(
                      g,
                      (0, a.createComponent)(a.Show, {
                        get when() {
                          return "yellow" === d();
                        },
                        get children() {
                          return (0, a.createComponent)(oh, {});
                        },
                      }),
                      null
                    ),
                    (0, a.insert)(
                      h,
                      (0, a.createComponent)(a.Show, {
                        get when() {
                          return e.mutation.options.mutationKey;
                        },
                        get children() {
                          return [
                            (0, a.memo)(() =>
                              JSON.stringify(e.mutation.options.mutationKey)
                            ),
                            " -",
                            " ",
                          ];
                        },
                      }),
                      null
                    ),
                    (0, a.insert)(
                      h,
                      () =>
                        new Date(e.mutation.state.submittedAt).toLocaleString(),
                      null
                    ),
                    (0, a.createRenderEffect)(
                      (t) => {
                        var r = _(
                            n().queryRow,
                            iv() === e.mutation.mutationId &&
                              n().selectedQueryRow,
                            "tsqd-query-row"
                          ),
                          o = `Mutation submitted at ${new Date(
                            e.mutation.state.submittedAt
                          ).toLocaleString()}`,
                          i = _(f(), "tsqd-query-observer-count");
                        return (
                          r !== t.e && (0, a.className)(p, (t.e = r)),
                          o !== t.t &&
                            (0, a.setAttribute)(p, "aria-label", (t.t = o)),
                          i !== t.a && (0, a.className)(g, (t.a = i)),
                          t
                        );
                      },
                      { e: void 0, t: void 0, a: void 0 }
                    ),
                    p
                  );
                },
              });
            },
            iO = () => {
              var e;
              let t = iN(
                  (e) =>
                    e()
                      .getAll()
                      .filter((e) => "stale" === (0, a.getQueryStatusLabel)(e))
                      .length
                ),
                r = iN(
                  (e) =>
                    e()
                      .getAll()
                      .filter((e) => "fresh" === (0, a.getQueryStatusLabel)(e))
                      .length
                ),
                n = iN(
                  (e) =>
                    e()
                      .getAll()
                      .filter(
                        (e) => "fetching" === (0, a.getQueryStatusLabel)(e)
                      ).length
                ),
                o = iN(
                  (e) =>
                    e()
                      .getAll()
                      .filter((e) => "paused" === (0, a.getQueryStatusLabel)(e))
                      .length
                ),
                i = iN(
                  (e) =>
                    e()
                      .getAll()
                      .filter(
                        (e) => "inactive" === (0, a.getQueryStatusLabel)(e)
                      ).length
                ),
                l = A(),
                s = S().shadowDOMTarget
                  ? G.bind({ target: S().shadowDOMTarget })
                  : G,
                u = (0, a.createMemo)(() => ("dark" === l() ? iG(s) : iH(s)));
              return (
                (e = oj()),
                (0, a.insert)(
                  e,
                  (0, a.createComponent)(iF, {
                    label: "Fresh",
                    color: "green",
                    get count() {
                      return r();
                    },
                  }),
                  null
                ),
                (0, a.insert)(
                  e,
                  (0, a.createComponent)(iF, {
                    label: "Fetching",
                    color: "blue",
                    get count() {
                      return n();
                    },
                  }),
                  null
                ),
                (0, a.insert)(
                  e,
                  (0, a.createComponent)(iF, {
                    label: "Paused",
                    color: "purple",
                    get count() {
                      return o();
                    },
                  }),
                  null
                ),
                (0, a.insert)(
                  e,
                  (0, a.createComponent)(iF, {
                    label: "Stale",
                    color: "yellow",
                    get count() {
                      return t();
                    },
                  }),
                  null
                ),
                (0, a.insert)(
                  e,
                  (0, a.createComponent)(iF, {
                    label: "Inactive",
                    color: "gray",
                    get count() {
                      return i();
                    },
                  }),
                  null
                ),
                (0, a.createRenderEffect)(() =>
                  (0, a.className)(
                    e,
                    _(u().queryStatusContainer, "tsqd-query-status-container")
                  )
                ),
                e
              );
            },
            iL = () => {
              var e;
              let t = ij(
                  (e) =>
                    e()
                      .getAll()
                      .filter(
                        (e) =>
                          "green" ===
                          (0, a.getMutationStatusColor)({
                            isPaused: e.state.isPaused,
                            status: e.state.status,
                          })
                      ).length
                ),
                r = ij(
                  (e) =>
                    e()
                      .getAll()
                      .filter(
                        (e) =>
                          "yellow" ===
                          (0, a.getMutationStatusColor)({
                            isPaused: e.state.isPaused,
                            status: e.state.status,
                          })
                      ).length
                ),
                n = ij(
                  (e) =>
                    e()
                      .getAll()
                      .filter(
                        (e) =>
                          "purple" ===
                          (0, a.getMutationStatusColor)({
                            isPaused: e.state.isPaused,
                            status: e.state.status,
                          })
                      ).length
                ),
                o = ij(
                  (e) =>
                    e()
                      .getAll()
                      .filter(
                        (e) =>
                          "red" ===
                          (0, a.getMutationStatusColor)({
                            isPaused: e.state.isPaused,
                            status: e.state.status,
                          })
                      ).length
                ),
                i = A(),
                l = S().shadowDOMTarget
                  ? G.bind({ target: S().shadowDOMTarget })
                  : G,
                s = (0, a.createMemo)(() => ("dark" === i() ? iG(l) : iH(l)));
              return (
                (e = oj()),
                (0, a.insert)(
                  e,
                  (0, a.createComponent)(iF, {
                    label: "Paused",
                    color: "purple",
                    get count() {
                      return n();
                    },
                  }),
                  null
                ),
                (0, a.insert)(
                  e,
                  (0, a.createComponent)(iF, {
                    label: "Pending",
                    color: "yellow",
                    get count() {
                      return r();
                    },
                  }),
                  null
                ),
                (0, a.insert)(
                  e,
                  (0, a.createComponent)(iF, {
                    label: "Success",
                    color: "green",
                    get count() {
                      return t();
                    },
                  }),
                  null
                ),
                (0, a.insert)(
                  e,
                  (0, a.createComponent)(iF, {
                    label: "Error",
                    color: "red",
                    get count() {
                      return o();
                    },
                  }),
                  null
                ),
                (0, a.createRenderEffect)(() =>
                  (0, a.className)(
                    e,
                    _(s().queryStatusContainer, "tsqd-query-status-container")
                  )
                ),
                e
              );
            },
            iF = (e) => {
              var t, r, n, o;
              let i;
              let l = A(),
                s = S().shadowDOMTarget
                  ? G.bind({ target: S().shadowDOMTarget })
                  : G,
                u = (0, a.createMemo)(() => ("dark" === l() ? iG(s) : iH(s))),
                { colors: c, alpha: d } = nF,
                f = (e, t) => ("dark" === l() ? t : e),
                [p, g] = (0, a.createSignal)(!1),
                [h, m] = (0, a.createSignal)(!1),
                y = (0, a.createMemo)(
                  () => !((iy() && 1024 > ix() && ix() > 796) || 796 > ix())
                );
              return (
                (n = (r = (t = is()).firstChild).nextSibling),
                "function" == typeof (o = i) ? (0, a.use)(o, t) : (i = t),
                t.addEventListener("mouseleave", () => {
                  g(!1), m(!1);
                }),
                t.addEventListener("mouseenter", () => g(!0)),
                t.addEventListener("blur", () => m(!1)),
                t.addEventListener("focus", () => m(!0)),
                (0, a.spread)(
                  t,
                  (0, a.mergeProps)(
                    {
                      get disabled() {
                        return y();
                      },
                      get class() {
                        return _(
                          u().queryStatusTag,
                          !y() &&
                            s`
            cursor: pointer;
            &:hover {
              background: ${f(c.gray[200], c.darkGray[400])}${d[80]};
            }
          `,
                          "tsqd-query-status-tag",
                          `tsqd-query-status-tag-${e.label.toLowerCase()}`
                        );
                      },
                    },
                    () =>
                      p() || h()
                        ? { "aria-describedby": "tsqd-status-tooltip" }
                        : {}
                  ),
                  !1,
                  !0
                ),
                (0, a.insert)(
                  t,
                  (0, a.createComponent)(a.Show, {
                    get when() {
                      return (0, a.memo)(() => !y())() && (p() || h());
                    },
                    get children() {
                      var b = il();
                      return (
                        (0, a.insert)(b, () => e.label),
                        (0, a.createRenderEffect)(() =>
                          (0, a.className)(
                            b,
                            _(u().statusTooltip, "tsqd-query-status-tooltip")
                          )
                        ),
                        b
                      );
                    },
                  }),
                  r
                ),
                (0, a.insert)(
                  t,
                  (0, a.createComponent)(a.Show, {
                    get when() {
                      return y();
                    },
                    get children() {
                      var v = ia();
                      return (
                        (0, a.insert)(v, () => e.label),
                        (0, a.createRenderEffect)(() =>
                          (0, a.className)(
                            v,
                            _(
                              u().queryStatusTagLabel,
                              "tsqd-query-status-tag-label"
                            )
                          )
                        ),
                        v
                      );
                    },
                  }),
                  n
                ),
                (0, a.insert)(n, () => e.count),
                (0, a.createRenderEffect)(
                  (t) => {
                    var o = _(
                        s`
            width: ${nF.size[1.5]};
            height: ${nF.size[1.5]};
            border-radius: ${nF.border.radius.full};
            background-color: ${nF.colors[e.color][500]};
          `,
                        "tsqd-query-status-tag-dot"
                      ),
                      i = _(
                        u().queryStatusCount,
                        e.count > 0 &&
                          "gray" !== e.color &&
                          s`
              background-color: ${f(c[e.color][100], c[e.color][900])};
              color: ${f(c[e.color][700], c[e.color][300])};
            `,
                        "tsqd-query-status-tag-count"
                      );
                    return (
                      o !== t.e && (0, a.className)(r, (t.e = o)),
                      i !== t.t && (0, a.className)(n, (t.t = i)),
                      t
                    );
                  },
                  { e: void 0, t: void 0 }
                ),
                t
              );
            },
            iI = () => {
              let e = A(),
                t = S().shadowDOMTarget
                  ? G.bind({ target: S().shadowDOMTarget })
                  : G,
                r = (0, a.createMemo)(() => ("dark" === e() ? iG(t) : iH(t))),
                { colors: n } = nF,
                o = (t, r) => ("dark" === e() ? r : t),
                i = S().client,
                [l, s] = (0, a.createSignal)(!1),
                [u, c] = (0, a.createSignal)("view"),
                [d, f] = (0, a.createSignal)(!1),
                p = (0, a.createMemo)(() => S().errorTypes || []),
                g = iN(
                  (e) =>
                    e()
                      .getAll()
                      .find((e) => e.queryHash === iy()),
                  !1
                ),
                h = iN(
                  (e) =>
                    e()
                      .getAll()
                      .find((e) => e.queryHash === iy()),
                  !1
                ),
                m = iN(
                  (e) =>
                    e()
                      .getAll()
                      .find((e) => e.queryHash === iy())?.state,
                  !1
                ),
                y = iN(
                  (e) =>
                    e()
                      .getAll()
                      .find((e) => e.queryHash === iy())?.state.data,
                  !1
                ),
                b = iN((e) => {
                  let t = e()
                    .getAll()
                    .find((e) => e.queryHash === iy());
                  return t ? (0, a.getQueryStatusLabel)(t) : "inactive";
                }),
                v = iN((e) => {
                  let t = e()
                    .getAll()
                    .find((e) => e.queryHash === iy());
                  return t ? t.state.status : "pending";
                }),
                w = iN(
                  (e) =>
                    e()
                      .getAll()
                      .find((e) => e.queryHash === iy())
                      ?.getObserversCount() ?? 0
                ),
                x = (0, a.createMemo)(() =>
                  (0, a.getQueryStatusColorByLabel)(b())
                ),
                C = () => {
                  iU({ type: "REFETCH", queryHash: g()?.queryHash });
                  let e = g()?.fetch();
                  e?.catch(() => {});
                },
                k = (e) => {
                  let t = g();
                  if (!t) return;
                  iU({
                    type: "TRIGGER_ERROR",
                    queryHash: t.queryHash,
                    metadata: { error: e?.name },
                  });
                  let r =
                      e?.initializer(t) ?? Error("Unknown error from devtools"),
                    n = t.options;
                  t.setState({
                    status: "error",
                    error: r,
                    fetchMeta: {
                      ...t.state.fetchMeta,
                      __previousQueryOptions: n,
                    },
                  });
                },
                $ = () => {
                  let e = g();
                  if (!e) return;
                  iU({ type: "RESTORE_LOADING", queryHash: e.queryHash });
                  let t = e.state,
                    r = e.state.fetchMeta
                      ? e.state.fetchMeta.__previousQueryOptions
                      : null;
                  e.cancel({ silent: !0 }),
                    e.setState({ ...t, fetchStatus: "idle", fetchMeta: null }),
                    r && e.fetch(r);
                };
              (0, a.createEffect)(() => {
                "fetching" !== b() && s(!1);
              });
              let E = () =>
                "gray" === x()
                  ? t`
        background-color: ${o(n[x()][200], n[x()][700])};
        color: ${o(n[x()][700], n[x()][300])};
        border-color: ${o(n[x()][400], n[x()][600])};
      `
                  : t`
      background-color: ${o(n[x()][100], n[x()][900])};
      color: ${o(n[x()][700], n[x()][300])};
      border-color: ${o(n[x()][400], n[x()][600])};
    `;
              return (0, a.createComponent)(a.Show, {
                get when() {
                  return (0, a.memo)(() => !!g())() && m();
                },
                get children() {
                  var M = ig(),
                    q = M.firstChild,
                    P = q.nextSibling,
                    T = P.firstChild,
                    O = T.firstChild,
                    L = O.firstChild,
                    F = O.nextSibling,
                    I = T.nextSibling,
                    D = I.firstChild.nextSibling,
                    z = I.nextSibling.firstChild.nextSibling,
                    R = P.nextSibling,
                    N = R.nextSibling,
                    K = N.firstChild,
                    B = K.firstChild,
                    j = K.nextSibling,
                    U = j.firstChild,
                    V = j.nextSibling,
                    H = V.firstChild,
                    Q = V.nextSibling,
                    W = Q.firstChild,
                    X = Q.nextSibling,
                    Z = X.firstChild,
                    Y = Z.nextSibling,
                    J = N.nextSibling;
                  J.firstChild;
                  var ee = J.nextSibling,
                    et = ee.nextSibling;
                  return (
                    (0, a.insert)(L, () =>
                      (0, a.displayValue)(g().queryKey, !0)
                    ),
                    (0, a.insert)(F, b),
                    (0, a.insert)(D, w),
                    (0, a.insert)(z, () =>
                      new Date(m().dataUpdatedAt).toLocaleTimeString()
                    ),
                    (K.$$click = C),
                    (j.$$click = () => {
                      iU({ type: "INVALIDATE", queryHash: g()?.queryHash }),
                        i.invalidateQueries(g());
                    }),
                    (V.$$click = () => {
                      iU({ type: "RESET", queryHash: g()?.queryHash }),
                        i.resetQueries(g());
                    }),
                    (Q.$$click = () => {
                      iU({ type: "REMOVE", queryHash: g()?.queryHash }),
                        i.removeQueries(g()),
                        ib(null);
                    }),
                    (X.$$click = () => {
                      if (g()?.state.data === void 0) s(!0), $();
                      else {
                        let e = g();
                        if (!e) return;
                        iU({ type: "TRIGGER_LOADING", queryHash: e.queryHash });
                        let t = e.options;
                        e.fetch({
                          ...t,
                          queryFn: () => new Promise(() => {}),
                          gcTime: -1,
                        }),
                          e.setState({
                            data: void 0,
                            status: "pending",
                            fetchMeta: {
                              ...e.state.fetchMeta,
                              __previousQueryOptions: t,
                            },
                          });
                      }
                    }),
                    (0, a.insert)(
                      X,
                      () => ("pending" === v() ? "Restore" : "Trigger"),
                      Y
                    ),
                    (0, a.insert)(
                      N,
                      (0, a.createComponent)(a.Show, {
                        get when() {
                          return 0 === p().length || "error" === v();
                        },
                        get children() {
                          var er = iu(),
                            en = er.firstChild,
                            eo = en.nextSibling;
                          return (
                            (er.$$click = () => {
                              g().state.error
                                ? (iU({
                                    type: "RESTORE_ERROR",
                                    queryHash: g()?.queryHash,
                                  }),
                                  i.resetQueries(g()))
                                : k();
                            }),
                            (0, a.insert)(
                              er,
                              () => ("error" === v() ? "Restore" : "Trigger"),
                              eo
                            ),
                            (0, a.createRenderEffect)(
                              (e) => {
                                var r = _(
                                    t`
                  color: ${o(n.red[500], n.red[400])};
                `,
                                    "tsqd-query-details-actions-btn",
                                    "tsqd-query-details-action-error"
                                  ),
                                  i = "pending" === v(),
                                  l = t`
                  background-color: ${o(n.red[500], n.red[400])};
                `;
                                return (
                                  r !== e.e && (0, a.className)(er, (e.e = r)),
                                  i !== e.t && (er.disabled = e.t = i),
                                  l !== e.a && (0, a.className)(en, (e.a = l)),
                                  e
                                );
                              },
                              { e: void 0, t: void 0, a: void 0 }
                            ),
                            er
                          );
                        },
                      }),
                      null
                    ),
                    (0, a.insert)(
                      N,
                      (0, a.createComponent)(a.Show, {
                        get when() {
                          return !(0 === p().length || "error" === v());
                        },
                        get children() {
                          var ei = ic(),
                            el = ei.firstChild,
                            ea = el.nextSibling.nextSibling;
                          return (
                            ea.firstChild,
                            ea.addEventListener("change", (e) => {
                              let t = p().find(
                                (t) => t.name === e.currentTarget.value
                              );
                              k(t);
                            }),
                            (0, a.insert)(
                              ea,
                              (0, a.createComponent)(a.For, {
                                get each() {
                                  return p();
                                },
                                children: (e) => {
                                  var t;
                                  return (
                                    (t = ih()),
                                    (0, a.insert)(t, () => e.name),
                                    (0, a.createRenderEffect)(
                                      () => (t.value = e.name)
                                    ),
                                    t
                                  );
                                },
                              }),
                              null
                            ),
                            (0, a.insert)(
                              ei,
                              (0, a.createComponent)(n6, {}),
                              null
                            ),
                            (0, a.createRenderEffect)(
                              (e) => {
                                var n = _(
                                    r().actionsSelect,
                                    "tsqd-query-details-actions-btn",
                                    "tsqd-query-details-action-error-multiple"
                                  ),
                                  o = t`
                  background-color: ${nF.colors.red[400]};
                `,
                                  i = "pending" === v();
                                return (
                                  n !== e.e && (0, a.className)(ei, (e.e = n)),
                                  o !== e.t && (0, a.className)(el, (e.t = o)),
                                  i !== e.a && (ea.disabled = e.a = i),
                                  e
                                );
                              },
                              { e: void 0, t: void 0, a: void 0 }
                            ),
                            ei
                          );
                        },
                      }),
                      null
                    ),
                    (0, a.insert)(
                      J,
                      () => ("view" === u() ? "Explorer" : "Editor"),
                      null
                    ),
                    (0, a.insert)(
                      M,
                      (0, a.createComponent)(a.Show, {
                        get when() {
                          return "view" === u();
                        },
                        get children() {
                          var es = id();
                          return (
                            (0, a.insert)(
                              es,
                              (0, a.createComponent)(oz, {
                                label: "Data",
                                defaultExpanded: ["Data"],
                                get value() {
                                  return y();
                                },
                                editable: !0,
                                onEdit: () => c("edit"),
                                get activeQuery() {
                                  return g();
                                },
                              })
                            ),
                            (0, a.createRenderEffect)((e) =>
                              null != (e = nF.size[2])
                                ? es.style.setProperty("padding", e)
                                : es.style.removeProperty("padding")
                            ),
                            es
                          );
                        },
                      }),
                      ee
                    ),
                    (0, a.insert)(
                      M,
                      (0, a.createComponent)(a.Show, {
                        get when() {
                          return "edit" === u();
                        },
                        get children() {
                          var eu = ip(),
                            ec = eu.firstChild,
                            ed = ec.nextSibling,
                            ef = ed.firstChild,
                            ep = ef.nextSibling,
                            eg = ep.firstChild,
                            eh = eg.nextSibling;
                          return (
                            eu.addEventListener("submit", (e) => {
                              e.preventDefault();
                              let t = new FormData(e.currentTarget),
                                r = t.get("data");
                              try {
                                let e = JSON.parse(r);
                                g().setState({ ...g().state, data: e }),
                                  c("view");
                              } catch (e) {
                                f(!0);
                              }
                            }),
                            ec.addEventListener("focus", () => f(!1)),
                            (0, a.insert)(ef, () =>
                              d() ? "Invalid Value" : ""
                            ),
                            (eg.$$click = () => c("view")),
                            (0, a.createRenderEffect)(
                              (e) => {
                                var i = _(
                                    r().devtoolsEditForm,
                                    "tsqd-query-details-data-editor"
                                  ),
                                  l = r().devtoolsEditTextarea,
                                  s = d(),
                                  u = r().devtoolsEditFormActions,
                                  c = r().devtoolsEditFormError,
                                  f = r().devtoolsEditFormActionContainer,
                                  p = _(
                                    r().devtoolsEditFormAction,
                                    t`
                      color: ${o(n.gray[600], n.gray[300])};
                    `
                                  ),
                                  g = _(
                                    r().devtoolsEditFormAction,
                                    t`
                      color: ${o(n.blue[600], n.blue[400])};
                    `
                                  );
                                return (
                                  i !== e.e && (0, a.className)(eu, (e.e = i)),
                                  l !== e.t && (0, a.className)(ec, (e.t = l)),
                                  s !== e.a &&
                                    (0, a.setAttribute)(
                                      ec,
                                      "data-error",
                                      (e.a = s)
                                    ),
                                  u !== e.o && (0, a.className)(ed, (e.o = u)),
                                  c !== e.i && (0, a.className)(ef, (e.i = c)),
                                  f !== e.n && (0, a.className)(ep, (e.n = f)),
                                  p !== e.s && (0, a.className)(eg, (e.s = p)),
                                  g !== e.h && (0, a.className)(eh, (e.h = g)),
                                  e
                                );
                              },
                              {
                                e: void 0,
                                t: void 0,
                                a: void 0,
                                o: void 0,
                                i: void 0,
                                n: void 0,
                                s: void 0,
                                h: void 0,
                              }
                            ),
                            (0, a.createRenderEffect)(
                              () => (ec.value = JSON.stringify(y(), null, 2))
                            ),
                            eu
                          );
                        },
                      }),
                      ee
                    ),
                    (0, a.insert)(
                      et,
                      (0, a.createComponent)(oz, {
                        label: "Query",
                        defaultExpanded: ["Query", "queryKey"],
                        get value() {
                          return h();
                        },
                      })
                    ),
                    (0, a.createRenderEffect)(
                      (e) => {
                        var i = _(
                            r().detailsContainer,
                            "tsqd-query-details-container"
                          ),
                          s = _(r().detailsHeader, "tsqd-query-details-header"),
                          u = _(
                            r().detailsBody,
                            "tsqd-query-details-summary-container"
                          ),
                          c = _(r().queryDetailsStatus, E()),
                          d = _(r().detailsHeader, "tsqd-query-details-header"),
                          f = _(
                            r().actionsBody,
                            "tsqd-query-details-actions-container"
                          ),
                          p = _(
                            t`
                color: ${o(n.blue[600], n.blue[400])};
              `,
                            "tsqd-query-details-actions-btn",
                            "tsqd-query-details-action-refetch"
                          ),
                          g = "fetching" === b(),
                          h = t`
                background-color: ${o(n.blue[600], n.blue[400])};
              `,
                          m = _(
                            t`
                color: ${o(n.yellow[600], n.yellow[400])};
              `,
                            "tsqd-query-details-actions-btn",
                            "tsqd-query-details-action-invalidate"
                          ),
                          y = "pending" === v(),
                          w = t`
                background-color: ${o(n.yellow[600], n.yellow[400])};
              `,
                          x = _(
                            t`
                color: ${o(n.gray[600], n.gray[300])};
              `,
                            "tsqd-query-details-actions-btn",
                            "tsqd-query-details-action-reset"
                          ),
                          C = "pending" === v(),
                          S = t`
                background-color: ${o(n.gray[600], n.gray[400])};
              `,
                          k = _(
                            t`
                color: ${o(n.pink[500], n.pink[400])};
              `,
                            "tsqd-query-details-actions-btn",
                            "tsqd-query-details-action-remove"
                          ),
                          $ = "fetching" === b(),
                          A = t`
                background-color: ${o(n.pink[500], n.pink[400])};
              `,
                          T = _(
                            t`
                color: ${o(n.cyan[500], n.cyan[400])};
              `,
                            "tsqd-query-details-actions-btn",
                            "tsqd-query-details-action-loading"
                          ),
                          O = l(),
                          L = t`
                background-color: ${o(n.cyan[500], n.cyan[400])};
              `,
                          I = _(r().detailsHeader, "tsqd-query-details-header"),
                          D = _(r().detailsHeader, "tsqd-query-details-header"),
                          z = nF.size[2];
                        return (
                          i !== e.e && (0, a.className)(M, (e.e = i)),
                          s !== e.t && (0, a.className)(q, (e.t = s)),
                          u !== e.a && (0, a.className)(P, (e.a = u)),
                          c !== e.o && (0, a.className)(F, (e.o = c)),
                          d !== e.i && (0, a.className)(R, (e.i = d)),
                          f !== e.n && (0, a.className)(N, (e.n = f)),
                          p !== e.s && (0, a.className)(K, (e.s = p)),
                          g !== e.h && (K.disabled = e.h = g),
                          h !== e.r && (0, a.className)(B, (e.r = h)),
                          m !== e.d && (0, a.className)(j, (e.d = m)),
                          y !== e.l && (j.disabled = e.l = y),
                          w !== e.u && (0, a.className)(U, (e.u = w)),
                          x !== e.c && (0, a.className)(V, (e.c = x)),
                          C !== e.w && (V.disabled = e.w = C),
                          S !== e.m && (0, a.className)(H, (e.m = S)),
                          k !== e.f && (0, a.className)(Q, (e.f = k)),
                          $ !== e.y && (Q.disabled = e.y = $),
                          A !== e.g && (0, a.className)(W, (e.g = A)),
                          T !== e.p && (0, a.className)(X, (e.p = T)),
                          O !== e.b && (X.disabled = e.b = O),
                          L !== e.T && (0, a.className)(Z, (e.T = L)),
                          I !== e.A && (0, a.className)(J, (e.A = I)),
                          D !== e.O && (0, a.className)(ee, (e.O = D)),
                          z !== e.I &&
                            (null != (e.I = z)
                              ? et.style.setProperty("padding", z)
                              : et.style.removeProperty("padding")),
                          e
                        );
                      },
                      {
                        e: void 0,
                        t: void 0,
                        a: void 0,
                        o: void 0,
                        i: void 0,
                        n: void 0,
                        s: void 0,
                        h: void 0,
                        r: void 0,
                        d: void 0,
                        l: void 0,
                        u: void 0,
                        c: void 0,
                        w: void 0,
                        m: void 0,
                        f: void 0,
                        y: void 0,
                        g: void 0,
                        p: void 0,
                        b: void 0,
                        T: void 0,
                        A: void 0,
                        O: void 0,
                        I: void 0,
                      }
                    ),
                    M
                  );
                },
              });
            },
            iD = () => {
              let e = A(),
                t = S().shadowDOMTarget
                  ? G.bind({ target: S().shadowDOMTarget })
                  : G,
                r = (0, a.createMemo)(() => ("dark" === e() ? iG(t) : iH(t))),
                { colors: n } = nF,
                o = (t, r) => ("dark" === e() ? r : t),
                i = ij((e) => {
                  let t = e().getAll(),
                    r = t.find((e) => e.mutationId === iv());
                  return !!r && r.state.isPaused;
                }),
                l = ij((e) => {
                  let t = e().getAll(),
                    r = t.find((e) => e.mutationId === iv());
                  return r ? r.state.status : "idle";
                }),
                s = (0, a.createMemo)(() =>
                  (0, a.getMutationStatusColor)({ isPaused: i(), status: l() })
                ),
                u = ij(
                  (e) =>
                    e()
                      .getAll()
                      .find((e) => e.mutationId === iv()),
                  !1
                ),
                c = () =>
                  "gray" === s()
                    ? t`
        background-color: ${o(n[s()][200], n[s()][700])};
        color: ${o(n[s()][700], n[s()][300])};
        border-color: ${o(n[s()][400], n[s()][600])};
      `
                    : t`
      background-color: ${o(n[s()][100], n[s()][900])};
      color: ${o(n[s()][700], n[s()][300])};
      border-color: ${o(n[s()][400], n[s()][600])};
    `;
              return (0, a.createComponent)(a.Show, {
                get when() {
                  return u();
                },
                get children() {
                  var d = im(),
                    f = d.firstChild,
                    p = f.nextSibling,
                    g = p.firstChild,
                    h = g.firstChild,
                    m = h.firstChild,
                    y = h.nextSibling,
                    b = g.nextSibling.firstChild.nextSibling,
                    v = p.nextSibling,
                    w = v.nextSibling,
                    x = w.nextSibling,
                    C = x.nextSibling,
                    k = C.nextSibling,
                    $ = k.nextSibling,
                    E = $.nextSibling,
                    M = E.nextSibling;
                  return (
                    (0, a.insert)(
                      m,
                      (0, a.createComponent)(a.Show, {
                        get when() {
                          return u().options.mutationKey;
                        },
                        fallback: "No mutationKey found",
                        get children() {
                          return (0, a.displayValue)(
                            u().options.mutationKey,
                            !0
                          );
                        },
                      })
                    ),
                    (0, a.insert)(
                      y,
                      (0, a.createComponent)(a.Show, {
                        get when() {
                          return "purple" === s();
                        },
                        children: "pending",
                      }),
                      null
                    ),
                    (0, a.insert)(
                      y,
                      (0, a.createComponent)(a.Show, {
                        get when() {
                          return "purple" !== s();
                        },
                        get children() {
                          return l();
                        },
                      }),
                      null
                    ),
                    (0, a.insert)(b, () =>
                      new Date(u().state.submittedAt).toLocaleTimeString()
                    ),
                    (0, a.insert)(
                      w,
                      (0, a.createComponent)(oz, {
                        label: "Variables",
                        defaultExpanded: ["Variables"],
                        get value() {
                          return u().state.variables;
                        },
                      })
                    ),
                    (0, a.insert)(
                      C,
                      (0, a.createComponent)(oz, {
                        label: "Context",
                        defaultExpanded: ["Context"],
                        get value() {
                          return u().state.context;
                        },
                      })
                    ),
                    (0, a.insert)(
                      $,
                      (0, a.createComponent)(oz, {
                        label: "Data",
                        defaultExpanded: ["Data"],
                        get value() {
                          return u().state.data;
                        },
                      })
                    ),
                    (0, a.insert)(
                      M,
                      (0, a.createComponent)(oz, {
                        label: "Mutation",
                        defaultExpanded: ["Mutation"],
                        get value() {
                          return u();
                        },
                      })
                    ),
                    (0, a.createRenderEffect)(
                      (e) => {
                        var t = _(
                            r().detailsContainer,
                            "tsqd-query-details-container"
                          ),
                          n = _(r().detailsHeader, "tsqd-query-details-header"),
                          o = _(
                            r().detailsBody,
                            "tsqd-query-details-summary-container"
                          ),
                          i = _(r().queryDetailsStatus, c()),
                          l = _(r().detailsHeader, "tsqd-query-details-header"),
                          s = nF.size[2],
                          u = _(r().detailsHeader, "tsqd-query-details-header"),
                          g = nF.size[2],
                          h = _(r().detailsHeader, "tsqd-query-details-header"),
                          m = nF.size[2],
                          b = _(r().detailsHeader, "tsqd-query-details-header"),
                          S = nF.size[2];
                        return (
                          t !== e.e && (0, a.className)(d, (e.e = t)),
                          n !== e.t && (0, a.className)(f, (e.t = n)),
                          o !== e.a && (0, a.className)(p, (e.a = o)),
                          i !== e.o && (0, a.className)(y, (e.o = i)),
                          l !== e.i && (0, a.className)(v, (e.i = l)),
                          s !== e.n &&
                            (null != (e.n = s)
                              ? w.style.setProperty("padding", s)
                              : w.style.removeProperty("padding")),
                          u !== e.s && (0, a.className)(x, (e.s = u)),
                          g !== e.h &&
                            (null != (e.h = g)
                              ? C.style.setProperty("padding", g)
                              : C.style.removeProperty("padding")),
                          h !== e.r && (0, a.className)(k, (e.r = h)),
                          m !== e.d &&
                            (null != (e.d = m)
                              ? $.style.setProperty("padding", m)
                              : $.style.removeProperty("padding")),
                          b !== e.l && (0, a.className)(E, (e.l = b)),
                          S !== e.u &&
                            (null != (e.u = S)
                              ? M.style.setProperty("padding", S)
                              : M.style.removeProperty("padding")),
                          e
                        );
                      },
                      {
                        e: void 0,
                        t: void 0,
                        a: void 0,
                        o: void 0,
                        i: void 0,
                        n: void 0,
                        s: void 0,
                        h: void 0,
                        r: void 0,
                        d: void 0,
                        l: void 0,
                        u: void 0,
                      }
                    ),
                    d
                  );
                },
              });
            },
            iz = new Map(),
            iR = () => {
              let e = (0, a.createMemo)(() => {
                  let e = S().client;
                  return e.getQueryCache();
                }),
                t = e().subscribe((t) => {
                  (0, a.batch)(() => {
                    for (let [r, n] of iz.entries())
                      n.shouldUpdate(t) && n.setter(r(e));
                  });
                });
              return (
                (0, a.onCleanup)(() => {
                  iz.clear(), t();
                }),
                t
              );
            },
            iN = (e, t = !0, r = () => !0) => {
              let n = (0, a.createMemo)(() => {
                  let e = S().client;
                  return e.getQueryCache();
                }),
                [o, i] = (0, a.createSignal)(e(n), t ? void 0 : { equals: !1 });
              return (
                (0, a.createEffect)(() => {
                  i(e(n));
                }),
                iz.set(e, { setter: i, shouldUpdate: r }),
                (0, a.onCleanup)(() => {
                  iz.delete(e);
                }),
                o
              );
            },
            iK = new Map(),
            iB = () => {
              let e = (0, a.createMemo)(() => {
                  let e = S().client;
                  return e.getMutationCache();
                }),
                t = e().subscribe(() => {
                  for (let [t, r] of iK.entries())
                    queueMicrotask(() => {
                      r(t(e));
                    });
                });
              return (
                (0, a.onCleanup)(() => {
                  iK.clear(), t();
                }),
                t
              );
            },
            ij = (e, t = !0) => {
              let r = (0, a.createMemo)(() => {
                  let e = S().client;
                  return e.getMutationCache();
                }),
                [n, o] = (0, a.createSignal)(e(r), t ? void 0 : { equals: !1 });
              return (
                (0, a.createEffect)(() => {
                  o(e(r));
                }),
                iK.set(e, o),
                (0, a.onCleanup)(() => {
                  iK.delete(e);
                }),
                n
              );
            },
            iU = ({ type: e, queryHash: t, metadata: r }) => {
              let n = new CustomEvent("@tanstack/query-devtools-event", {
                detail: { type: e, queryHash: t, metadata: r },
                bubbles: !0,
                cancelable: !0,
              });
              window.dispatchEvent(n);
            },
            iV = (e, t) => {
              let {
                  colors: r,
                  font: n,
                  size: o,
                  alpha: i,
                  shadow: l,
                  border: a,
                } = nF,
                s = (t, r) => ("light" === e ? t : r);
              return {
                devtoolsBtn: t`
      z-index: 100000;
      position: fixed;
      padding: 4px;
      text-align: left;

      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 9999px;
      box-shadow: ${l.md()};
      overflow: hidden;

      & div {
        position: absolute;
        top: -8px;
        left: -8px;
        right: -8px;
        bottom: -8px;
        border-radius: 9999px;

        & svg {
          position: absolute;
          width: 100%;
          height: 100%;
        }
        filter: blur(6px) saturate(1.2) contrast(1.1);
      }

      &:focus-within {
        outline-offset: 2px;
        outline: 3px solid ${r.green[600]};
      }

      & button {
        position: relative;
        z-index: 1;
        padding: 0;
        border-radius: 9999px;
        background-color: transparent;
        border: none;
        height: 40px;
        display: flex;
        width: 40px;
        overflow: hidden;
        cursor: pointer;
        outline: none;
        & svg {
          position: absolute;
          width: 100%;
          height: 100%;
        }
      }
    `,
                panel: t`
      position: fixed;
      z-index: 9999;
      display: flex;
      gap: ${nF.size[0.5]};
      & * {
        box-sizing: border-box;
        text-transform: none;
      }

      & *::-webkit-scrollbar {
        width: 7px;
      }

      & *::-webkit-scrollbar-track {
        background: transparent;
      }

      & *::-webkit-scrollbar-thumb {
        background: ${s(r.gray[300], r.darkGray[200])};
      }

      & *::-webkit-scrollbar-thumb:hover {
        background: ${s(r.gray[400], r.darkGray[300])};
      }
    `,
                parentPanel: t`
      z-index: 9999;
      display: flex;
      height: 100%;
      gap: ${nF.size[0.5]};
      & * {
        box-sizing: border-box;
        text-transform: none;
      }

      & *::-webkit-scrollbar {
        width: 7px;
      }

      & *::-webkit-scrollbar-track {
        background: transparent;
      }

      & *::-webkit-scrollbar-thumb {
        background: ${s(r.gray[300], r.darkGray[200])};
      }

      & *::-webkit-scrollbar-thumb:hover {
        background: ${s(r.gray[400], r.darkGray[300])};
      }
    `,
                "devtoolsBtn-position-bottom-right": t`
      bottom: 12px;
      right: 12px;
    `,
                "devtoolsBtn-position-bottom-left": t`
      bottom: 12px;
      left: 12px;
    `,
                "devtoolsBtn-position-top-left": t`
      top: 12px;
      left: 12px;
    `,
                "devtoolsBtn-position-top-right": t`
      top: 12px;
      right: 12px;
    `,
                "devtoolsBtn-position-relative": t`
      position: relative;
    `,
                "panel-position-top": t`
      top: 0;
      right: 0;
      left: 0;
      max-height: 90%;
      min-height: ${o[14]};
      border-bottom: ${s(r.gray[400], r.darkGray[300])} 1px solid;
    `,
                "panel-position-bottom": t`
      bottom: 0;
      right: 0;
      left: 0;
      max-height: 90%;
      min-height: ${o[14]};
      border-top: ${s(r.gray[400], r.darkGray[300])} 1px solid;
    `,
                "panel-position-right": t`
      bottom: 0;
      right: 0;
      top: 0;
      border-left: ${s(r.gray[400], r.darkGray[300])} 1px solid;
      max-width: 90%;
    `,
                "panel-position-left": t`
      bottom: 0;
      left: 0;
      top: 0;
      border-right: ${s(r.gray[400], r.darkGray[300])} 1px solid;
      max-width: 90%;
    `,
                closeBtn: t`
      position: absolute;
      cursor: pointer;
      z-index: 5;
      display: flex;
      align-items: center;
      justify-content: center;
      outline: none;
      background-color: ${s(r.gray[50], r.darkGray[700])};
      &:hover {
        background-color: ${s(r.gray[200], r.darkGray[500])};
      }
      &:focus-visible {
        outline: 2px solid ${r.blue[600]};
      }
      & svg {
        color: ${s(r.gray[600], r.gray[400])};
        width: ${o[2]};
        height: ${o[2]};
      }
    `,
                "closeBtn-position-top": t`
      bottom: 0;
      right: ${o[2]};
      transform: translate(0, 100%);
      border-right: ${s(r.gray[400], r.darkGray[300])} 1px solid;
      border-left: ${s(r.gray[400], r.darkGray[300])} 1px solid;
      border-top: none;
      border-bottom: ${s(r.gray[400], r.darkGray[300])} 1px solid;
      border-radius: 0px 0px ${a.radius.sm} ${a.radius.sm};
      padding: ${o[0.5]} ${o[1.5]} ${o[1]} ${o[1.5]};

      &::after {
        content: ' ';
        position: absolute;
        bottom: 100%;
        left: -${o[2.5]};
        height: ${o[1.5]};
        width: calc(100% + ${o[5]});
      }

      & svg {
        transform: rotate(180deg);
      }
    `,
                "closeBtn-position-bottom": t`
      top: 0;
      right: ${o[2]};
      transform: translate(0, -100%);
      border-right: ${s(r.gray[400], r.darkGray[300])} 1px solid;
      border-left: ${s(r.gray[400], r.darkGray[300])} 1px solid;
      border-top: ${s(r.gray[400], r.darkGray[300])} 1px solid;
      border-bottom: none;
      border-radius: ${a.radius.sm} ${a.radius.sm} 0px 0px;
      padding: ${o[1]} ${o[1.5]} ${o[0.5]} ${o[1.5]};

      &::after {
        content: ' ';
        position: absolute;
        top: 100%;
        left: -${o[2.5]};
        height: ${o[1.5]};
        width: calc(100% + ${o[5]});
      }
    `,
                "closeBtn-position-right": t`
      bottom: ${o[2]};
      left: 0;
      transform: translate(-100%, 0);
      border-right: none;
      border-left: ${s(r.gray[400], r.darkGray[300])} 1px solid;
      border-top: ${s(r.gray[400], r.darkGray[300])} 1px solid;
      border-bottom: ${s(r.gray[400], r.darkGray[300])} 1px solid;
      border-radius: ${a.radius.sm} 0px 0px ${a.radius.sm};
      padding: ${o[1.5]} ${o[0.5]} ${o[1.5]} ${o[1]};

      &::after {
        content: ' ';
        position: absolute;
        left: 100%;
        height: calc(100% + ${o[5]});
        width: ${o[1.5]};
      }

      & svg {
        transform: rotate(-90deg);
      }
    `,
                "closeBtn-position-left": t`
      bottom: ${o[2]};
      right: 0;
      transform: translate(100%, 0);
      border-left: none;
      border-right: ${s(r.gray[400], r.darkGray[300])} 1px solid;
      border-top: ${s(r.gray[400], r.darkGray[300])} 1px solid;
      border-bottom: ${s(r.gray[400], r.darkGray[300])} 1px solid;
      border-radius: 0px ${a.radius.sm} ${a.radius.sm} 0px;
      padding: ${o[1.5]} ${o[1]} ${o[1.5]} ${o[0.5]};

      &::after {
        content: ' ';
        position: absolute;
        right: 100%;
        height: calc(100% + ${o[5]});
        width: ${o[1.5]};
      }

      & svg {
        transform: rotate(90deg);
      }
    `,
                queriesContainer: t`
      flex: 1 1 700px;
      background-color: ${s(r.gray[50], r.darkGray[700])};
      display: flex;
      flex-direction: column;
      & * {
        font-family: ui-sans-serif, Inter, system-ui, sans-serif, sans-serif;
      }
    `,
                dragHandle: t`
      position: absolute;
      transition: background-color 0.125s ease;
      &:hover {
        background-color: ${r.purple[400]}${s("", i[90])};
      }
      z-index: 4;
    `,
                "dragHandle-position-top": t`
      bottom: 0;
      width: 100%;
      height: 3px;
      cursor: ns-resize;
    `,
                "dragHandle-position-bottom": t`
      top: 0;
      width: 100%;
      height: 3px;
      cursor: ns-resize;
    `,
                "dragHandle-position-right": t`
      left: 0;
      width: 3px;
      height: 100%;
      cursor: ew-resize;
    `,
                "dragHandle-position-left": t`
      right: 0;
      width: 3px;
      height: 100%;
      cursor: ew-resize;
    `,
                row: t`
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: ${nF.size[2]} ${nF.size[2.5]};
      gap: ${nF.size[2.5]};
      border-bottom: ${s(r.gray[300], r.darkGray[500])} 1px solid;
      align-items: center;
      & > button {
        padding: 0;
        background: transparent;
        border: none;
        display: flex;
        gap: ${o[0.5]};
        flex-direction: column;
      }
    `,
                logoAndToggleContainer: t`
      display: flex;
      gap: ${nF.size[3]};
      align-items: center;
    `,
                logo: t`
      cursor: pointer;
      display: flex;
      flex-direction: column;
      background-color: transparent;
      border: none;
      gap: ${nF.size[0.5]};
      padding: 0px;
      &:hover {
        opacity: 0.7;
      }
      &:focus-visible {
        outline-offset: 4px;
        border-radius: ${a.radius.xs};
        outline: 2px solid ${r.blue[800]};
      }
    `,
                tanstackLogo: t`
      font-size: ${n.size.md};
      font-weight: ${n.weight.bold};
      line-height: ${n.lineHeight.xs};
      white-space: nowrap;
      color: ${s(r.gray[600], r.gray[300])};
    `,
                queryFlavorLogo: t`
      font-weight: ${n.weight.semibold};
      font-size: ${n.size.xs};
      background: linear-gradient(
        to right,
        ${s("#ea4037, #ff9b11", "#dd524b, #e9a03b")}
      );
      background-clip: text;
      -webkit-background-clip: text;
      line-height: 1;
      -webkit-text-fill-color: transparent;
      white-space: nowrap;
    `,
                queryStatusContainer: t`
      display: flex;
      gap: ${nF.size[2]};
      height: min-content;
    `,
                queryStatusTag: t`
      display: flex;
      gap: ${nF.size[1.5]};
      box-sizing: border-box;
      height: ${nF.size[6.5]};
      background: ${s(r.gray[50], r.darkGray[500])};
      color: ${s(r.gray[700], r.gray[300])};
      border-radius: ${nF.border.radius.sm};
      font-size: ${n.size.sm};
      padding: ${nF.size[1]};
      padding-left: ${nF.size[1.5]};
      align-items: center;
      font-weight: ${n.weight.medium};
      border: ${s("1px solid " + r.gray[300], "1px solid transparent")};
      user-select: none;
      position: relative;
      &:focus-visible {
        outline-offset: 2px;
        outline: 2px solid ${r.blue[800]};
      }
    `,
                queryStatusTagLabel: t`
      font-size: ${n.size.xs};
    `,
                queryStatusCount: t`
      font-size: ${n.size.xs};
      padding: 0 5px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: ${s(r.gray[500], r.gray[400])};
      background-color: ${s(r.gray[200], r.darkGray[300])};
      border-radius: 2px;
      font-variant-numeric: tabular-nums;
      height: ${nF.size[4.5]};
    `,
                statusTooltip: t`
      position: absolute;
      z-index: 1;
      background-color: ${s(r.gray[50], r.darkGray[500])};
      top: 100%;
      left: 50%;
      transform: translate(-50%, calc(${nF.size[2]}));
      padding: ${nF.size[0.5]} ${nF.size[2]};
      border-radius: ${nF.border.radius.sm};
      font-size: ${n.size.xs};
      border: 1px solid ${s(r.gray[400], r.gray[600])};
      color: ${s(r.gray[600], r.gray[300])};

      &::before {
        top: 0px;
        content: ' ';
        display: block;
        left: 50%;
        transform: translate(-50%, -100%);
        position: absolute;
        border-color: transparent transparent
          ${s(r.gray[400], r.gray[600])} transparent;
        border-style: solid;
        border-width: 7px;
        /* transform: rotate(180deg); */
      }

      &::after {
        top: 0px;
        content: ' ';
        display: block;
        left: 50%;
        transform: translate(-50%, calc(-100% + 2px));
        position: absolute;
        border-color: transparent transparent
          ${s(r.gray[100], r.darkGray[500])} transparent;
        border-style: solid;
        border-width: 7px;
      }
    `,
                filtersContainer: t`
      display: flex;
      gap: ${nF.size[2]};
      & > button {
        cursor: pointer;
        padding: ${nF.size[0.5]} ${nF.size[1.5]} ${nF.size[0.5]}
          ${nF.size[2]};
        border-radius: ${nF.border.radius.sm};
        background-color: ${s(r.gray[100], r.darkGray[400])};
        border: 1px solid ${s(r.gray[300], r.darkGray[200])};
        color: ${s(r.gray[700], r.gray[300])};
        font-size: ${n.size.xs};
        display: flex;
        align-items: center;
        line-height: ${n.lineHeight.sm};
        gap: ${nF.size[1.5]};
        max-width: 160px;
        &:focus-visible {
          outline-offset: 2px;
          border-radius: ${a.radius.xs};
          outline: 2px solid ${r.blue[800]};
        }
        & svg {
          width: ${nF.size[3]};
          height: ${nF.size[3]};
          color: ${s(r.gray[500], r.gray[400])};
        }
      }
    `,
                filterInput: t`
      padding: ${o[0.5]} ${o[2]};
      border-radius: ${nF.border.radius.sm};
      background-color: ${s(r.gray[100], r.darkGray[400])};
      display: flex;
      box-sizing: content-box;
      align-items: center;
      gap: ${nF.size[1.5]};
      max-width: 160px;
      min-width: 100px;
      border: 1px solid ${s(r.gray[300], r.darkGray[200])};
      height: min-content;
      color: ${s(r.gray[600], r.gray[400])};
      & > svg {
        width: ${o[3]};
        height: ${o[3]};
      }
      & input {
        font-size: ${n.size.xs};
        width: 100%;
        background-color: ${s(r.gray[100], r.darkGray[400])};
        border: none;
        padding: 0;
        line-height: ${n.lineHeight.sm};
        color: ${s(r.gray[700], r.gray[300])};
        &::placeholder {
          color: ${s(r.gray[700], r.gray[300])};
        }
        &:focus {
          outline: none;
        }
      }

      &:focus-within {
        outline-offset: 2px;
        border-radius: ${a.radius.xs};
        outline: 2px solid ${r.blue[800]};
      }
    `,
                filterSelect: t`
      padding: ${nF.size[0.5]} ${nF.size[2]};
      border-radius: ${nF.border.radius.sm};
      background-color: ${s(r.gray[100], r.darkGray[400])};
      display: flex;
      align-items: center;
      gap: ${nF.size[1.5]};
      box-sizing: content-box;
      max-width: 160px;
      border: 1px solid ${s(r.gray[300], r.darkGray[200])};
      height: min-content;
      & > svg {
        color: ${s(r.gray[600], r.gray[400])};
        width: ${nF.size[2]};
        height: ${nF.size[2]};
      }
      & > select {
        appearance: none;
        color: ${s(r.gray[700], r.gray[300])};
        min-width: 100px;
        line-height: ${n.lineHeight.sm};
        font-size: ${n.size.xs};
        background-color: ${s(r.gray[100], r.darkGray[400])};
        border: none;
        &:focus {
          outline: none;
        }
      }
      &:focus-within {
        outline-offset: 2px;
        border-radius: ${a.radius.xs};
        outline: 2px solid ${r.blue[800]};
      }
    `,
                actionsContainer: t`
      display: flex;
      gap: ${nF.size[2]};
    `,
                actionsBtn: t`
      border-radius: ${nF.border.radius.sm};
      background-color: ${s(r.gray[100], r.darkGray[400])};
      border: 1px solid ${s(r.gray[300], r.darkGray[200])};
      width: ${nF.size[6.5]};
      height: ${nF.size[6.5]};
      justify-content: center;
      display: flex;
      align-items: center;
      gap: ${nF.size[1.5]};
      max-width: 160px;
      cursor: pointer;
      padding: 0;
      &:hover {
        background-color: ${s(r.gray[200], r.darkGray[500])};
      }
      & svg {
        color: ${s(r.gray[700], r.gray[300])};
        width: ${nF.size[3]};
        height: ${nF.size[3]};
      }
      &:focus-visible {
        outline-offset: 2px;
        border-radius: ${a.radius.xs};
        outline: 2px solid ${r.blue[800]};
      }
    `,
                actionsBtnOffline: t`
      & svg {
        stroke: ${s(r.yellow[700], r.yellow[500])};
        fill: ${s(r.yellow[700], r.yellow[500])};
      }
    `,
                overflowQueryContainer: t`
      flex: 1;
      overflow-y: auto;
      & > div {
        display: flex;
        flex-direction: column;
      }
    `,
                queryRow: t`
      display: flex;
      align-items: center;
      padding: 0;
      border: none;
      cursor: pointer;
      color: ${s(r.gray[700], r.gray[300])};
      background-color: ${s(r.gray[50], r.darkGray[700])};
      line-height: 1;
      &:focus {
        outline: none;
      }
      &:focus-visible {
        outline-offset: -2px;
        border-radius: ${a.radius.xs};
        outline: 2px solid ${r.blue[800]};
      }
      &:hover .tsqd-query-hash {
        background-color: ${s(r.gray[200], r.darkGray[600])};
      }

      & .tsqd-query-observer-count {
        padding: 0 ${nF.size[1]};
        user-select: none;
        min-width: ${nF.size[6.5]};
        align-self: stretch;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: ${n.size.xs};
        font-weight: ${n.weight.medium};
        border-bottom-width: 1px;
        border-bottom-style: solid;
        border-bottom: 1px solid ${s(r.gray[300], r.darkGray[700])};
      }
      & .tsqd-query-hash {
        user-select: text;
        font-size: ${n.size.xs};
        display: flex;
        align-items: center;
        min-height: ${nF.size[6]};
        flex: 1;
        padding: ${nF.size[1]} ${nF.size[2]};
        font-family:
          ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas,
          'Liberation Mono', 'Courier New', monospace;
        border-bottom: 1px solid ${s(r.gray[300], r.darkGray[400])};
        text-align: left;
        text-overflow: clip;
        word-break: break-word;
      }

      & .tsqd-query-disabled-indicator {
        align-self: stretch;
        display: flex;
        align-items: center;
        padding: 0 ${nF.size[2]};
        color: ${s(r.gray[800], r.gray[300])};
        background-color: ${s(r.gray[300], r.darkGray[600])};
        border-bottom: 1px solid ${s(r.gray[300], r.darkGray[400])};
        font-size: ${n.size.xs};
      }

      & .tsqd-query-static-indicator {
        align-self: stretch;
        display: flex;
        align-items: center;
        padding: 0 ${nF.size[2]};
        color: ${s(r.teal[800], r.teal[300])};
        background-color: ${s(r.teal[100], r.teal[900])};
        border-bottom: 1px solid ${s(r.teal[300], r.teal[700])};
        font-size: ${n.size.xs};
      }
    `,
                selectedQueryRow: t`
      background-color: ${s(r.gray[200], r.darkGray[500])};
    `,
                detailsContainer: t`
      flex: 1 1 700px;
      background-color: ${s(r.gray[50], r.darkGray[700])};
      color: ${s(r.gray[700], r.gray[300])};
      font-family: ui-sans-serif, Inter, system-ui, sans-serif, sans-serif;
      display: flex;
      flex-direction: column;
      overflow-y: auto;
      display: flex;
      text-align: left;
    `,
                detailsHeader: t`
      font-family: ui-sans-serif, Inter, system-ui, sans-serif, sans-serif;
      position: sticky;
      top: 0;
      z-index: 2;
      background-color: ${s(r.gray[200], r.darkGray[600])};
      padding: ${nF.size[1.5]} ${nF.size[2]};
      font-weight: ${n.weight.medium};
      font-size: ${n.size.xs};
      line-height: ${n.lineHeight.xs};
      text-align: left;
    `,
                detailsBody: t`
      margin: ${nF.size[1.5]} 0px ${nF.size[2]} 0px;
      & > div {
        display: flex;
        align-items: stretch;
        padding: 0 ${nF.size[2]};
        line-height: ${n.lineHeight.sm};
        justify-content: space-between;
        & > span {
          font-size: ${n.size.xs};
        }
        & > span:nth-child(2) {
          font-variant-numeric: tabular-nums;
        }
      }

      & > div:first-child {
        margin-bottom: ${nF.size[1.5]};
      }

      & code {
        font-family:
          ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas,
          'Liberation Mono', 'Courier New', monospace;
        margin: 0;
        font-size: ${n.size.xs};
        line-height: ${n.lineHeight.xs};
        max-width: 100%;
        white-space: pre-wrap;
        overflow-wrap: anywhere;
        word-break: break-word;
      }

      & pre {
        margin: 0;
        display: flex;
        align-items: center;
      }
    `,
                queryDetailsStatus: t`
      border: 1px solid ${r.darkGray[200]};
      border-radius: ${nF.border.radius.sm};
      font-weight: ${n.weight.medium};
      padding: ${nF.size[1]} ${nF.size[2.5]};
    `,
                actionsBody: t`
      flex-wrap: wrap;
      margin: ${nF.size[2]} 0px ${nF.size[2]} 0px;
      display: flex;
      gap: ${nF.size[2]};
      padding: 0px ${nF.size[2]};
      & > button {
        font-family: ui-sans-serif, Inter, system-ui, sans-serif, sans-serif;
        font-size: ${n.size.xs};
        padding: ${nF.size[1]} ${nF.size[2]};
        display: flex;
        border-radius: ${nF.border.radius.sm};
        background-color: ${s(r.gray[100], r.darkGray[600])};
        border: 1px solid ${s(r.gray[300], r.darkGray[400])};
        align-items: center;
        gap: ${nF.size[2]};
        font-weight: ${n.weight.medium};
        line-height: ${n.lineHeight.xs};
        cursor: pointer;
        &:focus-visible {
          outline-offset: 2px;
          border-radius: ${a.radius.xs};
          outline: 2px solid ${r.blue[800]};
        }
        &:hover {
          background-color: ${s(r.gray[200], r.darkGray[500])};
        }

        &:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        & > span {
          width: ${o[1.5]};
          height: ${o[1.5]};
          border-radius: ${nF.border.radius.full};
        }
      }
    `,
                actionsSelect: t`
      font-size: ${n.size.xs};
      padding: ${nF.size[0.5]} ${nF.size[2]};
      display: flex;
      border-radius: ${nF.border.radius.sm};
      overflow: hidden;
      background-color: ${s(r.gray[100], r.darkGray[600])};
      border: 1px solid ${s(r.gray[300], r.darkGray[400])};
      align-items: center;
      gap: ${nF.size[2]};
      font-weight: ${n.weight.medium};
      line-height: ${n.lineHeight.sm};
      color: ${s(r.red[500], r.red[400])};
      cursor: pointer;
      position: relative;
      &:hover {
        background-color: ${s(r.gray[200], r.darkGray[500])};
      }
      & > span {
        width: ${o[1.5]};
        height: ${o[1.5]};
        border-radius: ${nF.border.radius.full};
      }
      &:focus-within {
        outline-offset: 2px;
        border-radius: ${a.radius.xs};
        outline: 2px solid ${r.blue[800]};
      }
      & select {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        appearance: none;
        background-color: transparent;
        border: none;
        color: transparent;
        outline: none;
      }

      & svg path {
        stroke: ${nF.colors.red[400]};
      }
      & svg {
        width: ${nF.size[2]};
        height: ${nF.size[2]};
      }
    `,
                settingsMenu: t`
      display: flex;
      & * {
        font-family: ui-sans-serif, Inter, system-ui, sans-serif, sans-serif;
      }
      flex-direction: column;
      gap: ${o[0.5]};
      border-radius: ${nF.border.radius.sm};
      border: 1px solid ${s(r.gray[300], r.gray[700])};
      background-color: ${s(r.gray[50], r.darkGray[600])};
      font-size: ${n.size.xs};
      color: ${s(r.gray[700], r.gray[300])};
      z-index: 99999;
      min-width: 120px;
      padding: ${o[0.5]};
    `,
                settingsSubTrigger: t`
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-radius: ${nF.border.radius.xs};
      padding: ${nF.size[1]} ${nF.size[1]};
      cursor: pointer;
      background-color: transparent;
      border: none;
      color: ${s(r.gray[700], r.gray[300])};
      & svg {
        color: ${s(r.gray[600], r.gray[400])};
        transform: rotate(-90deg);
        width: ${nF.size[2]};
        height: ${nF.size[2]};
      }
      &:hover {
        background-color: ${s(r.gray[200], r.darkGray[500])};
      }
      &:focus-visible {
        outline-offset: 2px;
        outline: 2px solid ${r.blue[800]};
      }
      &.data-disabled {
        opacity: 0.6;
        cursor: not-allowed;
      }
    `,
                settingsMenuHeader: t`
      padding: ${nF.size[1]} ${nF.size[1]};
      font-weight: ${n.weight.medium};
      border-bottom: 1px solid ${s(r.gray[300], r.darkGray[400])};
      color: ${s(r.gray[500], r.gray[400])};
      font-size: ${n.size.xs};
    `,
                settingsSubButton: t`
      display: flex;
      align-items: center;
      justify-content: space-between;
      color: ${s(r.gray[700], r.gray[300])};
      font-size: ${n.size.xs};
      border-radius: ${nF.border.radius.xs};
      padding: ${nF.size[1]} ${nF.size[1]};
      cursor: pointer;
      background-color: transparent;
      border: none;
      & svg {
        color: ${s(r.gray[600], r.gray[400])};
      }
      &:hover {
        background-color: ${s(r.gray[200], r.darkGray[500])};
      }
      &:focus-visible {
        outline-offset: 2px;
        outline: 2px solid ${r.blue[800]};
      }
    `,
                themeSelectedButton: t`
      background-color: ${s(r.purple[100], r.purple[900])};
      color: ${s(r.purple[700], r.purple[300])};
      & svg {
        color: ${s(r.purple[700], r.purple[300])};
      }
      &:hover {
        background-color: ${s(r.purple[100], r.purple[900])};
      }
    `,
                viewToggle: t`
      border-radius: ${nF.border.radius.sm};
      background-color: ${s(r.gray[200], r.darkGray[600])};
      border: 1px solid ${s(r.gray[300], r.darkGray[200])};
      display: flex;
      padding: 0;
      font-size: ${n.size.xs};
      color: ${s(r.gray[700], r.gray[300])};
      overflow: hidden;

      &:has(:focus-visible) {
        outline: 2px solid ${r.blue[800]};
      }

      & .tsqd-radio-toggle {
        opacity: 0.5;
        display: flex;
        & label {
          display: flex;
          align-items: center;
          cursor: pointer;
          line-height: ${n.lineHeight.md};
        }

        & label:hover {
          background-color: ${s(r.gray[100], r.darkGray[500])};
        }
      }

      & > [data-checked] {
        opacity: 1;
        background-color: ${s(r.gray[100], r.darkGray[400])};
        & label:hover {
          background-color: ${s(r.gray[100], r.darkGray[400])};
        }
      }

      & .tsqd-radio-toggle:first-child {
        & label {
          padding: 0 ${nF.size[1.5]} 0 ${nF.size[2]};
        }
        border-right: 1px solid ${s(r.gray[300], r.darkGray[200])};
      }

      & .tsqd-radio-toggle:nth-child(2) {
        & label {
          padding: 0 ${nF.size[2]} 0 ${nF.size[1.5]};
        }
      }
    `,
                devtoolsEditForm: t`
      padding: ${o[2]};
      & > [data-error='true'] {
        outline: 2px solid ${s(r.red[200], r.red[800])};
        outline-offset: 2px;
        border-radius: ${a.radius.xs};
      }
    `,
                devtoolsEditTextarea: t`
      width: 100%;
      max-height: 500px;
      font-family: 'Fira Code', monospace;
      font-size: ${n.size.xs};
      border-radius: ${a.radius.sm};
      field-sizing: content;
      padding: ${o[2]};
      background-color: ${s(r.gray[100], r.darkGray[800])};
      color: ${s(r.gray[900], r.gray[100])};
      border: 1px solid ${s(r.gray[200], r.gray[700])};
      resize: none;
      &:focus {
        outline-offset: 2px;
        border-radius: ${a.radius.xs};
        outline: 2px solid ${s(r.blue[200], r.blue[800])};
      }
    `,
                devtoolsEditFormActions: t`
      display: flex;
      justify-content: space-between;
      gap: ${o[2]};
      align-items: center;
      padding-top: ${o[1]};
      font-size: ${n.size.xs};
    `,
                devtoolsEditFormError: t`
      color: ${s(r.red[700], r.red[500])};
    `,
                devtoolsEditFormActionContainer: t`
      display: flex;
      gap: ${o[2]};
    `,
                devtoolsEditFormAction: t`
      font-family: ui-sans-serif, Inter, system-ui, sans-serif, sans-serif;
      font-size: ${n.size.xs};
      padding: ${o[1]} ${nF.size[2]};
      display: flex;
      border-radius: ${a.radius.sm};
      background-color: ${s(r.gray[100], r.darkGray[600])};
      border: 1px solid ${s(r.gray[300], r.darkGray[400])};
      align-items: center;
      gap: ${o[2]};
      font-weight: ${n.weight.medium};
      line-height: ${n.lineHeight.xs};
      cursor: pointer;
      &:focus-visible {
        outline-offset: 2px;
        border-radius: ${a.radius.xs};
        outline: 2px solid ${r.blue[800]};
      }
      &:hover {
        background-color: ${s(r.gray[200], r.darkGray[500])};
      }

      &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
      }
    `,
              };
            },
            iH = (e) => iV("light", e),
            iG = (e) => iV("dark", e);
          (0, a.delegateEvents)(["click", "mousedown", "input"]);
        },
        {
          "./EIDV623S.js": "jfebu",
          "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl",
        },
      ],
      jfebu: [
        function (e, t, r) {
          var n,
            o = e("@parcel/transformer-js/src/esmodule-helpers.js");
          o.defineInteropFlag(r),
            o.export(r, "$TRACK", () => c),
            o.export(r, "DEV", () => eb),
            o.export(r, "Dynamic", () => eQ),
            o.export(r, "For", () => ep),
            o.export(r, "Index", () => eg),
            o.export(r, "Match", () => ey),
            o.export(r, "Portal", () => e_),
            o.export(r, "Show", () => eh),
            o.export(r, "Switch", () => em),
            o.export(r, "addEventListener", () => eF),
            o.export(r, "batch", () => M),
            o.export(r, "className", () => eL),
            o.export(r, "clearDelegatedEvents", () => eT),
            o.export(r, "convertRemToPixels", () => tG),
            o.export(r, "createComponent", () => er),
            o.export(r, "createComputed", () => S),
            o.export(r, "createContext", () => R),
            o.export(r, "createEffect", () => $),
            o.export(r, "createMemo", () => E),
            o.export(r, "createRenderEffect", () => k),
            o.export(r, "createRoot", () => x),
            o.export(r, "createSignal", () => C),
            o.export(r, "createUniqueId", () => ed),
            o.export(r, "delegateEvents", () => eP),
            o.export(r, "deleteNestedDataByPath", () => tW),
            o.export(r, "displayValue", () => tN),
            o.export(r, "getMutationStatusColor", () => tz),
            o.export(r, "getOwner", () => O),
            o.export(r, "getPreferredColorScheme", () => t_),
            o.export(r, "getQueryStatusColor", () => tD),
            o.export(r, "getQueryStatusColorByLabel", () => tR),
            o.export(r, "getQueryStatusLabel", () => tF),
            o.export(r, "getSidedProp", () => tI),
            o.export(r, "insert", () => ez),
            o.export(r, "isServer", () => eH),
            o.export(r, "lazy", () => eu),
            o.export(r, "memo", () => eE),
            o.export(r, "mergeProps", () => ea),
            o.export(r, "mutationSortFns", () => tH),
            o.export(r, "on", () => q),
            o.export(r, "onCleanup", () => T),
            o.export(r, "onMount", () => P),
            o.export(r, "render", () => eA),
            o.export(r, "serialize", () => tO),
            o.export(r, "setAttribute", () => eO),
            o.export(r, "setupStyleSheet", () => tX),
            o.export(r, "sortFns", () => tj),
            o.export(r, "splitProps", () => es),
            o.export(r, "spread", () => eI),
            o.export(r, "stringify", () => tL),
            o.export(r, "template", () => eq),
            o.export(r, "untrack", () => A),
            o.export(r, "updateNestedDataByPath", () => tQ),
            o.export(r, "use", () => eD),
            o.export(r, "useContext", () => N),
            o.export(r, "useTransition", () => z);
          var i = {
            context: void 0,
            registry: void 0,
            effects: void 0,
            done: !1,
            getContextId() {
              return l(this.context.count);
            },
            getNextContextId() {
              return l(this.context.count++);
            },
          };
          function l(e) {
            let t = String(e),
              r = t.length - 1;
            return i.context.id + (r ? String.fromCharCode(96 + r) : "") + t;
          }
          function a(e) {
            i.context = e;
          }
          var s = Symbol("solid-proxy"),
            u = "function" == typeof Proxy,
            c = Symbol("solid-track"),
            d = { equals: (e, t) => e === t },
            f = Q,
            p = { owned: null, cleanups: null, context: null, owner: null },
            g = {},
            h = null,
            m = null,
            y = null,
            b = null,
            v = null,
            w = 0;
          function x(e, t) {
            let r = y,
              n = h,
              o = 0 === e.length,
              i = void 0 === t ? n : t,
              l = o
                ? p
                : {
                    owned: null,
                    cleanups: null,
                    context: i ? i.context : null,
                    owner: i,
                  };
            (h = l), (y = null);
            try {
              return _(o ? e : () => e(() => A(() => Z(l))), !0);
            } finally {
              (y = r), (h = n);
            }
          }
          function C(e, t) {
            t = t ? Object.assign({}, d, t) : d;
            let r = {
              value: e,
              observers: null,
              observerSlots: null,
              comparator: t.equals || void 0,
            };
            return [
              B.bind(r),
              (e) => (
                "function" == typeof e &&
                  (e = e(
                    m && m.running && m.sources.has(r) ? r.tValue : r.value
                  )),
                j(r, e)
              ),
            ];
          }
          function S(e, t, r) {
            let n = H(e, t, !0, 1);
            U(n);
          }
          function k(e, t, r) {
            let n = H(e, t, !1, 1);
            U(n);
          }
          function $(e, t, r) {
            f = W;
            let o = H(e, t, !1, 1),
              i = n && N(n);
            i && (o.suspense = i),
              (r && r.render) || (o.user = !0),
              v ? v.push(o) : U(o);
          }
          function E(e, t, r) {
            r = r ? Object.assign({}, d, r) : d;
            let n = H(e, t, !0, 0);
            return (
              (n.observers = null),
              (n.observerSlots = null),
              (n.comparator = r.equals || void 0),
              U(n),
              B.bind(n)
            );
          }
          function M(e) {
            return _(e, !1);
          }
          function A(e) {
            if (null === y) return e();
            let t = y;
            y = null;
            try {
              return e();
            } finally {
              y = t;
            }
          }
          function q(e, t, r) {
            let n;
            let o = Array.isArray(e),
              i = r && r.defer;
            return (r) => {
              let l;
              if (o) {
                l = Array(e.length);
                for (let t = 0; t < e.length; t++) l[t] = e[t]();
              } else l = e();
              if (i) return (i = !1), r;
              let a = A(() => t(l, n, r));
              return (n = l), a;
            };
          }
          function P(e) {
            $(() => A(e));
          }
          function T(e) {
            return (
              null === h ||
                (null === h.cleanups ? (h.cleanups = [e]) : h.cleanups.push(e)),
              e
            );
          }
          function O() {
            return h;
          }
          function L(e, t) {
            let r = h,
              n = y;
            (h = e), (y = null);
            try {
              return _(t, !0);
            } catch (e) {
              J(e);
            } finally {
              (h = r), (y = n);
            }
          }
          function F(e) {
            if (m && m.running) return e(), m.done;
            let t = y,
              r = h;
            return Promise.resolve().then(() => {
              let o;
              return (
                (y = t),
                (h = r),
                n &&
                  ((o =
                    m ||
                    (m = {
                      sources: new Set(),
                      effects: [],
                      promises: new Set(),
                      disposed: new Set(),
                      queue: new Set(),
                      running: !0,
                    })).done || (o.done = new Promise((e) => (o.resolve = e))),
                  (o.running = !0)),
                _(e, !1),
                (y = h = null),
                o ? o.done : void 0
              );
            });
          }
          var [I, D] = C(!1);
          function z() {
            return [I, F];
          }
          function R(e, t) {
            let r = Symbol("context");
            return {
              id: r,
              Provider: function (e) {
                let t;
                return (
                  k(
                    () =>
                      (t = A(
                        () => (
                          (h.context = { ...h.context, [r]: e.value }),
                          K(() => e.children)
                        )
                      )),
                    void 0
                  ),
                  t
                );
              },
              defaultValue: e,
            };
          }
          function N(e) {
            let t;
            return h && h.context && void 0 !== (t = h.context[e.id])
              ? t
              : e.defaultValue;
          }
          function K(e) {
            let t = E(e),
              r = E(() =>
                (function e(t) {
                  if ("function" == typeof t && !t.length) return e(t());
                  if (Array.isArray(t)) {
                    let r = [];
                    for (let n = 0; n < t.length; n++) {
                      let o = e(t[n]);
                      Array.isArray(o) ? r.push.apply(r, o) : r.push(o);
                    }
                    return r;
                  }
                  return t;
                })(t())
              );
            return (
              (r.toArray = () => {
                let e = r();
                return Array.isArray(e) ? e : null != e ? [e] : [];
              }),
              r
            );
          }
          function B() {
            let e = m && m.running;
            if (this.sources && (e ? this.tState : this.state)) {
              if ((e ? this.tState : this.state) === 1) U(this);
              else {
                let e = b;
                (b = null), _(() => X(this), !1), (b = e);
              }
            }
            if (y) {
              let e = this.observers ? this.observers.length : 0;
              y.sources
                ? (y.sources.push(this), y.sourceSlots.push(e))
                : ((y.sources = [this]), (y.sourceSlots = [e])),
                this.observers
                  ? (this.observers.push(y),
                    this.observerSlots.push(y.sources.length - 1))
                  : ((this.observers = [y]),
                    (this.observerSlots = [y.sources.length - 1]));
            }
            return e && m.sources.has(this) ? this.tValue : this.value;
          }
          function j(e, t, r) {
            let n = m && m.running && m.sources.has(e) ? e.tValue : e.value;
            if (!e.comparator || !e.comparator(n, t)) {
              if (m) {
                let n = m.running;
                (n || (!r && m.sources.has(e))) &&
                  (m.sources.add(e), (e.tValue = t)),
                  n || (e.value = t);
              } else e.value = t;
              e.observers &&
                e.observers.length &&
                _(() => {
                  for (let t = 0; t < e.observers.length; t += 1) {
                    let r = e.observers[t],
                      n = m && m.running;
                    (n && m.disposed.has(r)) ||
                      ((n ? r.tState : r.state) ||
                        (r.pure ? b.push(r) : v.push(r),
                        r.observers &&
                          (function e(t) {
                            let r = m && m.running;
                            for (let n = 0; n < t.observers.length; n += 1) {
                              let o = t.observers[n];
                              (r ? o.tState : o.state) ||
                                (r ? (o.tState = 2) : (o.state = 2),
                                o.pure ? b.push(o) : v.push(o),
                                o.observers && e(o));
                            }
                          })(r)),
                      n ? (r.tState = 1) : (r.state = 1));
                  }
                  if (b.length > 1e6) throw ((b = []), Error());
                }, !1);
            }
            return t;
          }
          function U(e) {
            if (!e.fn) return;
            Z(e);
            let t = w;
            V(e, m && m.running && m.sources.has(e) ? e.tValue : e.value, t),
              m &&
                !m.running &&
                m.sources.has(e) &&
                queueMicrotask(() => {
                  _(() => {
                    m && (m.running = !0),
                      (y = h = e),
                      V(e, e.tValue, t),
                      (y = h = null);
                  }, !1);
                });
          }
          function V(e, t, r) {
            let n;
            let o = h,
              i = y;
            y = h = e;
            try {
              n = e.fn(t);
            } catch (t) {
              return (
                e.pure &&
                  (m && m.running
                    ? ((e.tState = 1),
                      e.tOwned && e.tOwned.forEach(Z),
                      (e.tOwned = void 0))
                    : ((e.state = 1),
                      e.owned && e.owned.forEach(Z),
                      (e.owned = null))),
                (e.updatedAt = r + 1),
                J(t)
              );
            } finally {
              (y = i), (h = o);
            }
            (!e.updatedAt || e.updatedAt <= r) &&
              (null != e.updatedAt && "observers" in e
                ? j(e, n, !0)
                : m && m.running && e.pure
                ? (m.sources.add(e), (e.tValue = n))
                : (e.value = n),
              (e.updatedAt = r));
          }
          function H(e, t, r, n = 1, o) {
            let i = {
              fn: e,
              state: n,
              updatedAt: null,
              owned: null,
              sources: null,
              sourceSlots: null,
              cleanups: null,
              value: t,
              owner: h,
              context: h ? h.context : null,
              pure: r,
            };
            return (
              m && m.running && ((i.state = 0), (i.tState = n)),
              null === h ||
                (h !== p &&
                  (m && m.running && h.pure
                    ? h.tOwned
                      ? h.tOwned.push(i)
                      : (h.tOwned = [i])
                    : h.owned
                    ? h.owned.push(i)
                    : (h.owned = [i]))),
              i
            );
          }
          function G(e) {
            let t = m && m.running;
            if ((t ? e.tState : e.state) === 0) return;
            if ((t ? e.tState : e.state) === 2) return X(e);
            if (e.suspense && A(e.suspense.inFallback))
              return e.suspense.effects.push(e);
            let r = [e];
            for (; (e = e.owner) && (!e.updatedAt || e.updatedAt < w); ) {
              if (t && m.disposed.has(e)) return;
              (t ? e.tState : e.state) && r.push(e);
            }
            for (let n = r.length - 1; n >= 0; n--) {
              if (((e = r[n]), t)) {
                let t = e,
                  o = r[n + 1];
                for (; (t = t.owner) && t !== o; )
                  if (m.disposed.has(t)) return;
              }
              if ((t ? e.tState : e.state) === 1) U(e);
              else if ((t ? e.tState : e.state) === 2) {
                let t = b;
                (b = null), _(() => X(e, r[0]), !1), (b = t);
              }
            }
          }
          function _(e, t) {
            if (b) return e();
            let r = !1;
            t || (b = []), v ? (r = !0) : (v = []), w++;
            try {
              let t = e();
              return (
                (function (e) {
                  let t;
                  if ((b && (Q(b), (b = null)), e)) return;
                  if (m) {
                    if (m.promises.size || m.queue.size) {
                      if (m.running) {
                        (m.running = !1),
                          m.effects.push.apply(m.effects, v),
                          (v = null),
                          D(!0);
                        return;
                      }
                    } else {
                      let e = m.sources,
                        r = m.disposed;
                      for (let e of (v.push.apply(v, m.effects),
                      (t = m.resolve),
                      v))
                        "tState" in e && (e.state = e.tState), delete e.tState;
                      (m = null),
                        _(() => {
                          for (let e of r) Z(e);
                          for (let t of e) {
                            if (((t.value = t.tValue), t.owned))
                              for (let e = 0, r = t.owned.length; e < r; e++)
                                Z(t.owned[e]);
                            t.tOwned && (t.owned = t.tOwned),
                              delete t.tValue,
                              delete t.tOwned,
                              (t.tState = 0);
                          }
                          D(!1);
                        }, !1);
                    }
                  }
                  let r = v;
                  (v = null), r.length && _(() => f(r), !1), t && t();
                })(r),
                t
              );
            } catch (e) {
              r || (v = null), (b = null), J(e);
            }
          }
          function Q(e) {
            for (let t = 0; t < e.length; t++) G(e[t]);
          }
          function W(e) {
            let t,
              r = 0;
            for (t = 0; t < e.length; t++) {
              let n = e[t];
              n.user ? (e[r++] = n) : G(n);
            }
            if (i.context) {
              if (i.count) {
                i.effects || (i.effects = []), i.effects.push(...e.slice(0, r));
                return;
              }
              a();
            }
            for (
              i.effects &&
                (i.done || !i.count) &&
                ((e = [...i.effects, ...e]),
                (r += i.effects.length),
                delete i.effects),
                t = 0;
              t < r;
              t++
            )
              G(e[t]);
          }
          function X(e, t) {
            let r = m && m.running;
            r ? (e.tState = 0) : (e.state = 0);
            for (let n = 0; n < e.sources.length; n += 1) {
              let o = e.sources[n];
              if (o.sources) {
                let e = r ? o.tState : o.state;
                1 === e
                  ? o !== t && (!o.updatedAt || o.updatedAt < w) && G(o)
                  : 2 === e && X(o, t);
              }
            }
          }
          function Z(e) {
            let t;
            if (e.sources)
              for (; e.sources.length; ) {
                let t = e.sources.pop(),
                  r = e.sourceSlots.pop(),
                  n = t.observers;
                if (n && n.length) {
                  let e = n.pop(),
                    o = t.observerSlots.pop();
                  r < n.length &&
                    ((e.sourceSlots[o] = r),
                    (n[r] = e),
                    (t.observerSlots[r] = o));
                }
              }
            if (e.tOwned) {
              for (t = e.tOwned.length - 1; t >= 0; t--) Z(e.tOwned[t]);
              delete e.tOwned;
            }
            if (m && m.running && e.pure)
              (function e(t, r) {
                if ((r || ((t.tState = 0), m.disposed.add(t)), t.owned))
                  for (let r = 0; r < t.owned.length; r++) e(t.owned[r]);
              })(e, !0);
            else if (e.owned) {
              for (t = e.owned.length - 1; t >= 0; t--) Z(e.owned[t]);
              e.owned = null;
            }
            if (e.cleanups) {
              for (t = e.cleanups.length - 1; t >= 0; t--) e.cleanups[t]();
              e.cleanups = null;
            }
            m && m.running ? (e.tState = 0) : (e.state = 0);
          }
          function Y(e) {
            return e instanceof Error
              ? e
              : Error("string" == typeof e ? e : "Unknown error", { cause: e });
          }
          function J(e, t = h) {
            let r = Y(e);
            throw r;
          }
          var ee = Symbol("fallback");
          function et(e) {
            for (let t = 0; t < e.length; t++) e[t]();
          }
          function er(e, t) {
            return A(() => e(t || {}));
          }
          function en() {
            return !0;
          }
          var eo = {
            get: (e, t, r) => (t === s ? r : e.get(t)),
            has: (e, t) => t === s || e.has(t),
            set: en,
            deleteProperty: en,
            getOwnPropertyDescriptor: (e, t) => ({
              configurable: !0,
              enumerable: !0,
              get: () => e.get(t),
              set: en,
              deleteProperty: en,
            }),
            ownKeys: (e) => e.keys(),
          };
          function ei(e) {
            return (e = "function" == typeof e ? e() : e) ? e : {};
          }
          function el() {
            for (let e = 0, t = this.length; e < t; ++e) {
              let t = this[e]();
              if (void 0 !== t) return t;
            }
          }
          function ea(...e) {
            let t = !1;
            for (let r = 0; r < e.length; r++) {
              let n = e[r];
              (t = t || (!!n && s in n)),
                (e[r] = "function" == typeof n ? ((t = !0), E(n)) : n);
            }
            if (u && t)
              return new Proxy(
                {
                  get(t) {
                    for (let r = e.length - 1; r >= 0; r--) {
                      let n = ei(e[r])[t];
                      if (void 0 !== n) return n;
                    }
                  },
                  has(t) {
                    for (let r = e.length - 1; r >= 0; r--)
                      if (t in ei(e[r])) return !0;
                    return !1;
                  },
                  keys() {
                    let t = [];
                    for (let r = 0; r < e.length; r++)
                      t.push(...Object.keys(ei(e[r])));
                    return [...new Set(t)];
                  },
                },
                eo
              );
            let r = {},
              n = Object.create(null);
            for (let t = e.length - 1; t >= 0; t--) {
              let o = e[t];
              if (!o) continue;
              let i = Object.getOwnPropertyNames(o);
              for (let e = i.length - 1; e >= 0; e--) {
                let t = i[e];
                if ("__proto__" === t || "constructor" === t) continue;
                let l = Object.getOwnPropertyDescriptor(o, t);
                if (n[t]) {
                  let e = r[t];
                  e &&
                    (l.get
                      ? e.push(l.get.bind(o))
                      : void 0 !== l.value && e.push(() => l.value));
                } else
                  n[t] = l.get
                    ? {
                        enumerable: !0,
                        configurable: !0,
                        get: el.bind((r[t] = [l.get.bind(o)])),
                      }
                    : void 0 !== l.value
                    ? l
                    : void 0;
              }
            }
            let o = {},
              i = Object.keys(n);
            for (let e = i.length - 1; e >= 0; e--) {
              let t = i[e],
                r = n[t];
              r && r.get
                ? Object.defineProperty(o, t, r)
                : (o[t] = r ? r.value : void 0);
            }
            return o;
          }
          function es(e, ...t) {
            if (u && s in e) {
              let r = new Set(t.length > 1 ? t.flat() : t[0]),
                n = t.map(
                  (t) =>
                    new Proxy(
                      {
                        get: (r) => (t.includes(r) ? e[r] : void 0),
                        has: (r) => t.includes(r) && r in e,
                        keys: () => t.filter((t) => t in e),
                      },
                      eo
                    )
                );
              return (
                n.push(
                  new Proxy(
                    {
                      get: (t) => (r.has(t) ? void 0 : e[t]),
                      has: (t) => !r.has(t) && t in e,
                      keys: () => Object.keys(e).filter((e) => !r.has(e)),
                    },
                    eo
                  )
                ),
                n
              );
            }
            let r = {},
              n = t.map(() => ({}));
            for (let o of Object.getOwnPropertyNames(e)) {
              let i = Object.getOwnPropertyDescriptor(e, o),
                l =
                  !i.get &&
                  !i.set &&
                  i.enumerable &&
                  i.writable &&
                  i.configurable,
                a = !1,
                s = 0;
              for (let e of t)
                e.includes(o) &&
                  ((a = !0),
                  l ? (n[s][o] = i.value) : Object.defineProperty(n[s], o, i)),
                  ++s;
              a || (l ? (r[o] = i.value) : Object.defineProperty(r, o, i));
            }
            return [...n, r];
          }
          function eu(e) {
            let t, r;
            let o = (o) => {
              let l;
              let s = i.context;
              if (s) {
                let [n, o] = C();
                i.count || (i.count = 0),
                  i.count++,
                  (r || (r = e())).then((e) => {
                    i.done || a(s), i.count--, o(() => e.default), a();
                  }),
                  (t = n);
              } else if (!t) {
                let [o] = (function (e, t, r) {
                  let o;
                  let l = null,
                    a = g,
                    s = null,
                    u = !1,
                    c = !1,
                    d = "initialValue" in (o = {}),
                    f = "function" == typeof !0 && E(!0),
                    p = new Set(),
                    [b, v] = (o.storage || C)(o.initialValue),
                    [w, x] = C(void 0),
                    [k, $] = C(void 0, { equals: !1 }),
                    [M, q] = C(d ? "ready" : "unresolved");
                  function P(e, t, r, n) {
                    return (
                      l === e &&
                        ((l = null),
                        void 0 !== n && (d = !0),
                        (e === a || t === a) &&
                          o.onHydrated &&
                          queueMicrotask(() => o.onHydrated(n, { value: t })),
                        (a = g),
                        m && e && u
                          ? (m.promises.delete(e),
                            (u = !1),
                            _(() => {
                              (m.running = !0), T(t, r);
                            }, !1))
                          : T(t, r)),
                      t
                    );
                  }
                  function T(e, t) {
                    _(() => {
                      for (let r of (void 0 === t && v(() => e),
                      q(void 0 !== t ? "errored" : d ? "ready" : "unresolved"),
                      x(t),
                      p.keys()))
                        r.decrement();
                      p.clear();
                    }, !1);
                  }
                  function O() {
                    let e = n && N(n),
                      t = b(),
                      r = w();
                    if (void 0 !== r && !l) throw r;
                    return (
                      y &&
                        !y.user &&
                        e &&
                        S(() => {
                          k(),
                            l &&
                              (e.resolved && m && u
                                ? m.promises.add(l)
                                : p.has(e) || (e.increment(), p.add(e)));
                        }),
                      t
                    );
                  }
                  function F(t = !0) {
                    let r;
                    if (!1 !== t && c) return;
                    c = !1;
                    let n = !f || f();
                    if (((u = m && m.running), null == n || !1 === n)) {
                      P(l, A(b));
                      return;
                    }
                    m && l && m.promises.delete(l);
                    let o =
                      a !== g
                        ? a
                        : A(() => {
                            try {
                              return e(n, { value: b(), refetching: t });
                            } catch (e) {
                              r = e;
                            }
                          });
                    if (void 0 !== r) {
                      P(l, void 0, Y(r), n);
                      return;
                    }
                    return o && "object" == typeof o && "then" in o
                      ? ((l = o), "v" in o)
                        ? (1 === o.s
                            ? P(l, o.v, void 0, n)
                            : P(l, void 0, Y(o.v), n),
                          o)
                        : ((c = !0),
                          queueMicrotask(() => (c = !1)),
                          _(() => {
                            q(d ? "refreshing" : "pending"), $();
                          }, !1),
                          o.then(
                            (e) => P(o, e, void 0, n),
                            (e) => P(o, void 0, Y(e), n)
                          ))
                      : (P(l, o, void 0, n), o);
                  }
                  i.context &&
                    ((s = i.getNextContextId()),
                    "initial" === o.ssrLoadFrom
                      ? (a = o.initialValue)
                      : i.load && i.has(s) && (a = i.load(s))),
                    Object.defineProperties(O, {
                      state: { get: () => M() },
                      error: { get: () => w() },
                      loading: {
                        get() {
                          let e = M();
                          return "pending" === e || "refreshing" === e;
                        },
                      },
                      latest: {
                        get() {
                          if (!d) return O();
                          let e = w();
                          if (e && !l) throw e;
                          return b();
                        },
                      },
                    });
                  let I = h;
                  return (
                    f ? S(() => ((I = h), F(!1))) : F(!1),
                    [O, { refetch: (e) => L(I, () => F(e)), mutate: v }]
                  );
                })(() => (r || (r = e())).then((e) => e.default));
                t = o;
              }
              return E(() =>
                (l = t())
                  ? A(() => {
                      if (!s || i.done) return l(o);
                      let e = i.context;
                      a(s);
                      let t = l(o);
                      return a(e), t;
                    })
                  : ""
              );
            };
            return (
              (o.preload = () =>
                r || ((r = e()).then((e) => (t = () => e.default)), r)),
              o
            );
          }
          var ec = 0;
          function ed() {
            let e = i.context;
            return e ? i.getNextContextId() : `cl-${ec++}`;
          }
          var ef = (e) => `Stale read from <${e}>.`;
          function ep(e) {
            return E(
              (function (e, t, r = {}) {
                let n = [],
                  o = [],
                  i = [],
                  l = 0,
                  a = t.length > 1 ? [] : null;
                return (
                  T(() => et(i)),
                  () => {
                    let s = e() || [],
                      u = s.length,
                      d,
                      f;
                    return (
                      s[c],
                      A(() => {
                        let e, t, c, g, h, m, y, b, v;
                        if (0 === u)
                          0 !== l &&
                            (et(i),
                            (i = []),
                            (n = []),
                            (o = []),
                            (l = 0),
                            a && (a = [])),
                            r.fallback &&
                              ((n = [ee]),
                              (o[0] = x((e) => ((i[0] = e), r.fallback()))),
                              (l = 1));
                        else if (0 === l) {
                          for (f = 0, o = Array(u); f < u; f++)
                            (n[f] = s[f]), (o[f] = x(p));
                          l = u;
                        } else {
                          for (
                            c = Array(u),
                              g = Array(u),
                              a && (h = Array(u)),
                              m = 0,
                              y = Math.min(l, u);
                            m < y && n[m] === s[m];
                            m++
                          );
                          for (
                            y = l - 1, b = u - 1;
                            y >= m && b >= m && n[y] === s[b];
                            y--, b--
                          )
                            (c[b] = o[y]), (g[b] = i[y]), a && (h[b] = a[y]);
                          for (
                            e = new Map(), t = Array(b + 1), f = b;
                            f >= m;
                            f--
                          )
                            (v = s[f]),
                              (d = e.get(v)),
                              (t[f] = void 0 === d ? -1 : d),
                              e.set(v, f);
                          for (d = m; d <= y; d++)
                            (v = n[d]),
                              void 0 !== (f = e.get(v)) && -1 !== f
                                ? ((c[f] = o[d]),
                                  (g[f] = i[d]),
                                  a && (h[f] = a[d]),
                                  (f = t[f]),
                                  e.set(v, f))
                                : i[d]();
                          for (f = m; f < u; f++)
                            f in c
                              ? ((o[f] = c[f]),
                                (i[f] = g[f]),
                                a && ((a[f] = h[f]), a[f](f)))
                              : (o[f] = x(p));
                          (o = o.slice(0, (l = u))), (n = s.slice(0));
                        }
                        return o;
                      })
                    );
                    function p(e) {
                      if (((i[f] = e), a)) {
                        let [e, r] = C(f);
                        return (a[f] = r), t(s[f], e);
                      }
                      return t(s[f]);
                    }
                  }
                );
              })(
                () => e.each,
                e.children,
                ("fallback" in e && { fallback: () => e.fallback }) || void 0
              )
            );
          }
          function eg(e) {
            return E(
              (function (e, t, r = {}) {
                let n = [],
                  o = [],
                  i = [],
                  l = [],
                  a = 0,
                  s;
                return (
                  T(() => et(i)),
                  () => {
                    let u = e() || [],
                      d = u.length;
                    return (
                      u[c],
                      A(() => {
                        if (0 === d)
                          return (
                            0 !== a &&
                              (et(i),
                              (i = []),
                              (n = []),
                              (o = []),
                              (a = 0),
                              (l = [])),
                            r.fallback &&
                              ((n = [ee]),
                              (o[0] = x((e) => ((i[0] = e), r.fallback()))),
                              (a = 1)),
                            o
                          );
                        for (
                          n[0] === ee &&
                            (i[0](), (i = []), (n = []), (o = []), (a = 0)),
                            s = 0;
                          s < d;
                          s++
                        )
                          s < n.length && n[s] !== u[s]
                            ? l[s](() => u[s])
                            : s >= n.length && (o[s] = x(f));
                        for (; s < n.length; s++) i[s]();
                        return (
                          (a = l.length = i.length = d),
                          (n = u.slice(0)),
                          (o = o.slice(0, a))
                        );
                      })
                    );
                    function f(e) {
                      i[s] = e;
                      let [r, n] = C(u[s]);
                      return (l[s] = n), t(r, s);
                    }
                  }
                );
              })(
                () => e.each,
                e.children,
                ("fallback" in e && { fallback: () => e.fallback }) || void 0
              )
            );
          }
          function eh(e) {
            let t = e.keyed,
              r = E(() => e.when, void 0, void 0),
              n = t ? r : E(r, void 0, { equals: (e, t) => !e == !t });
            return E(
              () => {
                let o = n();
                if (o) {
                  let i = e.children,
                    l = "function" == typeof i && i.length > 0;
                  return l
                    ? A(() =>
                        i(
                          t
                            ? o
                            : () => {
                                if (!A(n)) throw ef("Show");
                                return r();
                              }
                        )
                      )
                    : i;
                }
                return e.fallback;
              },
              void 0,
              void 0
            );
          }
          function em(e) {
            let t = K(() => e.children),
              r = E(() => {
                let e = t(),
                  r = Array.isArray(e) ? e : [e],
                  n = () => void 0;
                for (let e = 0; e < r.length; e++) {
                  let t = e,
                    o = r[e],
                    i = n,
                    l = E(() => (i() ? void 0 : o.when), void 0, void 0),
                    a = o.keyed
                      ? l
                      : E(l, void 0, { equals: (e, t) => !e == !t });
                  n = () => i() || (a() ? [t, l, o] : void 0);
                }
                return n;
              });
            return E(
              () => {
                let t = r()();
                if (!t) return e.fallback;
                let [n, o, i] = t,
                  l = i.children,
                  a = "function" == typeof l && l.length > 0;
                return a
                  ? A(() =>
                      l(
                        i.keyed
                          ? o()
                          : () => {
                              if (A(r)()?.[0] !== n) throw ef("Match");
                              return o();
                            }
                      )
                    )
                  : l;
              },
              void 0,
              void 0
            );
          }
          function ey(e) {
            return e;
          }
          var eb = void 0,
            ev = new Set([
              "className",
              "value",
              "readOnly",
              "noValidate",
              "formNoValidate",
              "isMap",
              "noModule",
              "playsInline",
              "allowfullscreen",
              "async",
              "autofocus",
              "autoplay",
              "checked",
              "controls",
              "default",
              "disabled",
              "formnovalidate",
              "hidden",
              "indeterminate",
              "inert",
              "ismap",
              "loop",
              "multiple",
              "muted",
              "nomodule",
              "novalidate",
              "open",
              "playsinline",
              "readonly",
              "required",
              "reversed",
              "seamless",
              "selected",
            ]),
            ew = new Set(["innerHTML", "textContent", "innerText", "children"]),
            ex = Object.assign(Object.create(null), {
              className: "class",
              htmlFor: "for",
            }),
            eC = Object.assign(Object.create(null), {
              class: "className",
              novalidate: { $: "noValidate", FORM: 1 },
              formnovalidate: { $: "formNoValidate", BUTTON: 1, INPUT: 1 },
              ismap: { $: "isMap", IMG: 1 },
              nomodule: { $: "noModule", SCRIPT: 1 },
              playsinline: { $: "playsInline", VIDEO: 1 },
              readonly: { $: "readOnly", INPUT: 1, TEXTAREA: 1 },
            }),
            eS = new Set([
              "beforeinput",
              "click",
              "dblclick",
              "contextmenu",
              "focusin",
              "focusout",
              "input",
              "keydown",
              "keyup",
              "mousedown",
              "mousemove",
              "mouseout",
              "mouseover",
              "mouseup",
              "pointerdown",
              "pointermove",
              "pointerout",
              "pointerover",
              "pointerup",
              "touchend",
              "touchmove",
              "touchstart",
            ]),
            ek = new Set([
              "altGlyph",
              "altGlyphDef",
              "altGlyphItem",
              "animate",
              "animateColor",
              "animateMotion",
              "animateTransform",
              "circle",
              "clipPath",
              "color-profile",
              "cursor",
              "defs",
              "desc",
              "ellipse",
              "feBlend",
              "feColorMatrix",
              "feComponentTransfer",
              "feComposite",
              "feConvolveMatrix",
              "feDiffuseLighting",
              "feDisplacementMap",
              "feDistantLight",
              "feDropShadow",
              "feFlood",
              "feFuncA",
              "feFuncB",
              "feFuncG",
              "feFuncR",
              "feGaussianBlur",
              "feImage",
              "feMerge",
              "feMergeNode",
              "feMorphology",
              "feOffset",
              "fePointLight",
              "feSpecularLighting",
              "feSpotLight",
              "feTile",
              "feTurbulence",
              "filter",
              "font",
              "font-face",
              "font-face-format",
              "font-face-name",
              "font-face-src",
              "font-face-uri",
              "foreignObject",
              "g",
              "glyph",
              "glyphRef",
              "hkern",
              "image",
              "line",
              "linearGradient",
              "marker",
              "mask",
              "metadata",
              "missing-glyph",
              "mpath",
              "path",
              "pattern",
              "polygon",
              "polyline",
              "radialGradient",
              "rect",
              "set",
              "stop",
              "svg",
              "switch",
              "symbol",
              "text",
              "textPath",
              "tref",
              "tspan",
              "use",
              "view",
              "vkern",
            ]),
            e$ = {
              xlink: "http://www.w3.org/1999/xlink",
              xml: "http://www.w3.org/XML/1998/namespace",
            },
            eE = (e) => E(() => e()),
            eM = "_$DX_DELEGATE";
          function eA(e, t, r, n = {}) {
            let o;
            return (
              x((n) => {
                (o = n),
                  t === document
                    ? e()
                    : ez(t, e(), t.firstChild ? null : void 0, r);
              }, n.owner),
              () => {
                o(), (t.textContent = "");
              }
            );
          }
          function eq(e, t, r, n) {
            let o;
            let i = () => {
                let t = n
                  ? document.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      "template"
                    )
                  : document.createElement("template");
                return (
                  (t.innerHTML = e),
                  r
                    ? t.content.firstChild.firstChild
                    : n
                    ? t.firstChild
                    : t.content.firstChild
                );
              },
              l = t
                ? () => A(() => document.importNode(o || (o = i()), !0))
                : () => (o || (o = i())).cloneNode(!0);
            return (l.cloneNode = l), l;
          }
          function eP(e, t = window.document) {
            let r = t[eM] || (t[eM] = new Set());
            for (let n = 0, o = e.length; n < o; n++) {
              let o = e[n];
              r.has(o) || (r.add(o), t.addEventListener(o, eB));
            }
          }
          function eT(e = window.document) {
            if (e[eM]) {
              for (let t of e[eM].keys()) e.removeEventListener(t, eB);
              delete e[eM];
            }
          }
          function eO(e, t, r) {
            eR(e) || (null == r ? e.removeAttribute(t) : e.setAttribute(t, r));
          }
          function eL(e, t) {
            eR(e) ||
              (null == t ? e.removeAttribute("class") : (e.className = t));
          }
          function eF(e, t, r, n) {
            if (n)
              Array.isArray(r)
                ? ((e[`$$${t}`] = r[0]), (e[`$$${t}Data`] = r[1]))
                : (e[`$$${t}`] = r);
            else if (Array.isArray(r)) {
              let n = r[0];
              e.addEventListener(t, (r[0] = (t) => n.call(e, r[1], t)));
            } else e.addEventListener(t, r, "function" != typeof r && r);
          }
          function eI(e, t = {}, r, n) {
            let o = {};
            return (
              n || k(() => (o.children = ej(e, t.children, o.children))),
              k(() => "function" == typeof t.ref && eD(t.ref, e)),
              k(() =>
                (function (e, t, r, n, o = {}, i = !1) {
                  for (let n in (t || (t = {}), o))
                    if (!(n in t)) {
                      if ("children" === n) continue;
                      o[n] = eK(e, n, null, o[n], r, i, t);
                    }
                  for (let n in t) {
                    if ("children" === n) continue;
                    let l = t[n];
                    o[n] = eK(e, n, l, o[n], r, i, t);
                  }
                })(e, t, r, 0, o, !0)
              ),
              o
            );
          }
          function eD(e, t, r) {
            return A(() => e(t, r));
          }
          function ez(e, t, r, n) {
            if ((void 0 === r || n || (n = []), "function" != typeof t))
              return ej(e, t, n, r);
            k((n) => ej(e, t(), n, r), n);
          }
          function eR(e) {
            return !!i.context && !i.done && (!e || e.isConnected);
          }
          function eN(e, t, r) {
            let n = t.trim().split(/\s+/);
            for (let t = 0, o = n.length; t < o; t++)
              e.classList.toggle(n[t], r);
          }
          function eK(e, t, r, n, o, i, l) {
            var a, s;
            let u, c, d, f, p;
            if ("style" === t)
              return (function (e, t, r) {
                let n, o;
                if (!t) return r ? eO(e, "style") : t;
                let i = e.style;
                if ("string" == typeof t) return (i.cssText = t);
                for (o in ("string" == typeof r && (i.cssText = r = void 0),
                r || (r = {}),
                t || (t = {}),
                r))
                  null == t[o] && i.removeProperty(o), delete r[o];
                for (o in t)
                  (n = t[o]) !== r[o] && (i.setProperty(o, n), (r[o] = n));
                return r;
              })(e, r, n);
            if ("classList" === t)
              return (function (e, t, r = {}) {
                let n, o;
                let i = Object.keys(t || {}),
                  l = Object.keys(r);
                for (n = 0, o = l.length; n < o; n++) {
                  let o = l[n];
                  o &&
                    "undefined" !== o &&
                    !t[o] &&
                    (eN(e, o, !1), delete r[o]);
                }
                for (n = 0, o = i.length; n < o; n++) {
                  let o = i[n],
                    l = !!t[o];
                  o &&
                    "undefined" !== o &&
                    r[o] !== l &&
                    l &&
                    (eN(e, o, !0), (r[o] = l));
                }
                return r;
              })(e, r, n);
            if (r === n) return n;
            if ("ref" === t) i || r(e);
            else if ("on:" === t.slice(0, 3)) {
              let o = t.slice(3);
              n && e.removeEventListener(o, n, "function" != typeof n && n),
                r && e.addEventListener(o, r, "function" != typeof r && r);
            } else if ("oncapture:" === t.slice(0, 10)) {
              let o = t.slice(10);
              n && e.removeEventListener(o, n, !0),
                r && e.addEventListener(o, r, !0);
            } else if ("on" === t.slice(0, 2)) {
              let o = t.slice(2).toLowerCase(),
                i = eS.has(o);
              if (!i && n) {
                let t = Array.isArray(n) ? n[0] : n;
                e.removeEventListener(o, t);
              }
              (i || r) && (eF(e, o, r, i), i && eP([o]));
            } else if ("attr:" === t.slice(0, 5)) eO(e, t.slice(5), r);
            else if ("bool:" === t.slice(0, 5))
              (a = t.slice(5)),
                eR(e) || (r ? e.setAttribute(a, "") : e.removeAttribute(a));
            else if (
              (p = "prop:" === t.slice(0, 5)) ||
              (d = ew.has(t)) ||
              (!o &&
                ((f = (function (e, t) {
                  let r = eC[e];
                  return "object" == typeof r ? (r[t] ? r.$ : void 0) : r;
                })(t, e.tagName)) ||
                  (c = ev.has(t)))) ||
              (u = e.nodeName.includes("-") || "is" in l)
            ) {
              if (p) (t = t.slice(5)), (c = !0);
              else if (eR(e)) return r;
              "class" === t || "className" === t
                ? eL(e, r)
                : !u || c || d
                ? (e[f || t] = r)
                : (e[
                    t
                      .toLowerCase()
                      .replace(/-([a-z])/g, (e, t) => t.toUpperCase())
                  ] = r);
            } else {
              let n = o && t.indexOf(":") > -1 && e$[t.split(":")[0]];
              n
                ? ((s = t),
                  eR(e) ||
                    (null == r
                      ? e.removeAttributeNS(n, s)
                      : e.setAttributeNS(n, s, r)))
                : eO(e, ex[t] || t, r);
            }
            return r;
          }
          function eB(e) {
            if (i.registry && i.events && i.events.find(([t, r]) => r === e))
              return;
            let t = e.target,
              r = `$$${e.type}`,
              n = e.target,
              o = e.currentTarget,
              l = (t) =>
                Object.defineProperty(e, "target", {
                  configurable: !0,
                  value: t,
                }),
              a = () => {
                let n = t[r];
                if (n && !t.disabled) {
                  let o = t[`${r}Data`];
                  if (
                    (void 0 !== o ? n.call(t, o, e) : n.call(t, e),
                    e.cancelBubble)
                  )
                    return;
                }
                return (
                  t.host &&
                    "string" != typeof t.host &&
                    !t.host._$host &&
                    t.contains(e.target) &&
                    l(t.host),
                  !0
                );
              },
              s = () => {
                for (; a() && (t = t._$host || t.parentNode || t.host); );
              };
            if (
              (Object.defineProperty(e, "currentTarget", {
                configurable: !0,
                get: () => t || document,
              }),
              i.registry && !i.done && (i.done = _$HY.done = !0),
              e.composedPath)
            ) {
              let r = e.composedPath();
              l(r[0]);
              for (let e = 0; e < r.length - 2 && ((t = r[e]), a()); e++) {
                if (t._$host) {
                  (t = t._$host), s();
                  break;
                }
                if (t.parentNode === o) break;
              }
            } else s();
            l(n);
          }
          function ej(e, t, r, n, o) {
            let i = eR(e);
            if (i) {
              r || (r = [...e.childNodes]);
              let t = [];
              for (let e = 0; e < r.length; e++) {
                let n = r[e];
                8 === n.nodeType && "!$" === n.data.slice(0, 2)
                  ? n.remove()
                  : t.push(n);
              }
              r = t;
            }
            for (; "function" == typeof r; ) r = r();
            if (t === r) return r;
            let l = typeof t,
              a = void 0 !== n;
            if (
              ((e = (a && r[0] && r[0].parentNode) || e),
              "string" === l || "number" === l)
            ) {
              if (i || ("number" === l && (t = t.toString()) === r)) return r;
              if (a) {
                let o = r[0];
                o && 3 === o.nodeType
                  ? o.data !== t && (o.data = t)
                  : (o = document.createTextNode(t)),
                  (r = eV(e, r, n, o));
              } else
                r =
                  "" !== r && "string" == typeof r
                    ? (e.firstChild.data = t)
                    : (e.textContent = t);
            } else if (null == t || "boolean" === l) {
              if (i) return r;
              r = eV(e, r, n);
            } else if ("function" === l)
              return (
                k(() => {
                  let o = t();
                  for (; "function" == typeof o; ) o = o();
                  r = ej(e, o, r, n);
                }),
                () => r
              );
            else if (Array.isArray(t)) {
              let l = [],
                s = r && Array.isArray(r);
              if (
                (function e(t, r, n, o) {
                  let i = !1;
                  for (let l = 0, a = r.length; l < a; l++) {
                    let a = r[l],
                      s = n && n[t.length],
                      u;
                    if (null == a || !0 === a || !1 === a);
                    else if ("object" == (u = typeof a) && a.nodeType)
                      t.push(a);
                    else if (Array.isArray(a)) i = e(t, a, s) || i;
                    else if ("function" === u) {
                      if (o) {
                        for (; "function" == typeof a; ) a = a();
                        i =
                          e(
                            t,
                            Array.isArray(a) ? a : [a],
                            Array.isArray(s) ? s : [s]
                          ) || i;
                      } else t.push(a), (i = !0);
                    } else {
                      let e = String(a);
                      s && 3 === s.nodeType && s.data === e
                        ? t.push(s)
                        : t.push(document.createTextNode(e));
                    }
                  }
                  return i;
                })(l, t, r, o)
              )
                return k(() => (r = ej(e, l, r, n, !0))), () => r;
              if (i) {
                if (!l.length) return r;
                if (void 0 === n) return (r = [...e.childNodes]);
                let t = l[0];
                if (t.parentNode !== e) return r;
                let o = [t];
                for (; (t = t.nextSibling) !== n; ) o.push(t);
                return (r = o);
              }
              if (0 === l.length) {
                if (((r = eV(e, r, n)), a)) return r;
              } else
                s
                  ? 0 === r.length
                    ? eU(e, l, n)
                    : (function (e, t, r) {
                        let n = r.length,
                          o = t.length,
                          i = n,
                          l = 0,
                          a = 0,
                          s = t[o - 1].nextSibling,
                          u = null;
                        for (; l < o || a < i; ) {
                          if (t[l] === r[a]) {
                            l++, a++;
                            continue;
                          }
                          for (; t[o - 1] === r[i - 1]; ) o--, i--;
                          if (o === l) {
                            let t =
                              i < n ? (a ? r[a - 1].nextSibling : r[i - a]) : s;
                            for (; a < i; ) e.insertBefore(r[a++], t);
                          } else if (i === a)
                            for (; l < o; )
                              (u && u.has(t[l])) || t[l].remove(), l++;
                          else if (t[l] === r[i - 1] && r[a] === t[o - 1]) {
                            let n = t[--o].nextSibling;
                            e.insertBefore(r[a++], t[l++].nextSibling),
                              e.insertBefore(r[--i], n),
                              (t[o] = r[i]);
                          } else {
                            if (!u) {
                              u = new Map();
                              let e = a;
                              for (; e < i; ) u.set(r[e], e++);
                            }
                            let n = u.get(t[l]);
                            if (null != n) {
                              if (a < n && n < i) {
                                let s = l,
                                  c = 1,
                                  d;
                                for (
                                  ;
                                  ++s < o &&
                                  s < i &&
                                  null != (d = u.get(t[s])) &&
                                  d === n + c;

                                )
                                  c++;
                                if (c > n - a) {
                                  let o = t[l];
                                  for (; a < n; ) e.insertBefore(r[a++], o);
                                } else e.replaceChild(r[a++], t[l++]);
                              } else l++;
                            } else t[l++].remove();
                          }
                        }
                      })(e, r, l)
                  : (r && eV(e), eU(e, l));
              r = l;
            } else if (t.nodeType) {
              if (i && t.parentNode) return (r = a ? [t] : t);
              if (Array.isArray(r)) {
                if (a) return (r = eV(e, r, n, t));
                eV(e, r, null, t);
              } else
                null != r && "" !== r && e.firstChild
                  ? e.replaceChild(t, e.firstChild)
                  : e.appendChild(t);
              r = t;
            }
            return r;
          }
          function eU(e, t, r = null) {
            for (let n = 0, o = t.length; n < o; n++) e.insertBefore(t[n], r);
          }
          function eV(e, t, r, n) {
            if (void 0 === r) return (e.textContent = "");
            let o = n || document.createTextNode("");
            if (t.length) {
              let n = !1;
              for (let i = t.length - 1; i >= 0; i--) {
                let l = t[i];
                if (o !== l) {
                  let t = l.parentNode === e;
                  n || i
                    ? t && l.remove()
                    : t
                    ? e.replaceChild(o, l)
                    : e.insertBefore(o, r);
                } else n = !0;
              }
            } else e.insertBefore(o, r);
            return [o];
          }
          var eH = !1;
          function eG(e, t = !1) {
            return t
              ? document.createElementNS("http://www.w3.org/2000/svg", e)
              : document.createElement(e);
          }
          function e_(e) {
            let t;
            let { useShadow: r } = e,
              n = document.createTextNode(""),
              o = () => e.mount || document.body,
              l = h,
              a = !!i.context;
            return (
              $(
                () => {
                  a && (h.user = a = !1),
                    t || (t = L(l, () => E(() => e.children)));
                  let i = o();
                  if (i instanceof HTMLHeadElement) {
                    let [e, r] = C(!1);
                    x((r) => ez(i, () => (e() ? r() : t()), null)),
                      T(() => r(!0));
                  } else {
                    let o = eG(e.isSVG ? "g" : "div", e.isSVG),
                      l =
                        r && o.attachShadow
                          ? o.attachShadow({ mode: "open" })
                          : o;
                    Object.defineProperty(o, "_$host", {
                      get: () => n.parentNode,
                      configurable: !0,
                    }),
                      ez(l, t),
                      i.appendChild(o),
                      e.ref && e.ref(o),
                      T(() => i.removeChild(o));
                  }
                },
                void 0,
                { render: !a }
              ),
              n
            );
          }
          function eQ(e) {
            let [, t] = es(e, ["component"]);
            return (function (e, t) {
              let r = E(e);
              return E(() => {
                let e = r();
                switch (typeof e) {
                  case "function":
                    return A(() => e(t));
                  case "string":
                    let n, o;
                    let l = ek.has(e),
                      a = i.context
                        ? eR() &&
                          (n = i.registry.get((o = i.getNextContextId())))
                          ? (i.completed && i.completed.add(n),
                            i.registry.delete(o),
                            n)
                          : (void 0)()
                        : eG(e, l);
                    return eI(a, t, l), a;
                }
              });
            })(() => e.component, t);
          }
          var eW = class {
              constructor() {
                (this.keyToValue = new Map()), (this.valueToKey = new Map());
              }
              set(e, t) {
                this.keyToValue.set(e, t), this.valueToKey.set(t, e);
              }
              getByKey(e) {
                return this.keyToValue.get(e);
              }
              getByValue(e) {
                return this.valueToKey.get(e);
              }
              clear() {
                this.keyToValue.clear(), this.valueToKey.clear();
              }
            },
            eX = class {
              constructor(e) {
                (this.generateIdentifier = e), (this.kv = new eW());
              }
              register(e, t) {
                this.kv.getByValue(e) ||
                  (t || (t = this.generateIdentifier(e)), this.kv.set(t, e));
              }
              clear() {
                this.kv.clear();
              }
              getIdentifier(e) {
                return this.kv.getByValue(e);
              }
              getValue(e) {
                return this.kv.getByKey(e);
              }
            },
            eZ = class extends eX {
              constructor() {
                super((e) => e.name), (this.classToAllowedProps = new Map());
              }
              register(e, t) {
                "object" == typeof t
                  ? (t.allowProps &&
                      this.classToAllowedProps.set(e, t.allowProps),
                    super.register(e, t.identifier))
                  : super.register(e, t);
              }
              getAllowedProps(e) {
                return this.classToAllowedProps.get(e);
              }
            };
          function eY(e, t) {
            Object.entries(e).forEach(([e, r]) => t(r, e));
          }
          function eJ(e, t) {
            return -1 !== e.indexOf(t);
          }
          function e0(e, t) {
            for (let r = 0; r < e.length; r++) {
              let n = e[r];
              if (t(n)) return n;
            }
          }
          var e1 = class {
              constructor() {
                this.transfomers = {};
              }
              register(e) {
                this.transfomers[e.name] = e;
              }
              findApplicable(e) {
                return (function (e, t) {
                  let r = (function (e) {
                    if ("values" in Object) return Object.values(e);
                    let t = [];
                    for (let r in e) e.hasOwnProperty(r) && t.push(e[r]);
                    return t;
                  })(e);
                  if ("find" in r) return r.find(t);
                  for (let e = 0; e < r.length; e++) {
                    let n = r[e];
                    if (t(n)) return n;
                  }
                })(this.transfomers, (t) => t.isApplicable(e));
              }
              findByName(e) {
                return this.transfomers[e];
              }
            },
            e2 = (e) => Object.prototype.toString.call(e).slice(8, -1),
            e3 = (e) => void 0 === e,
            e5 = (e) => null === e,
            e4 = (e) =>
              "object" == typeof e &&
              null !== e &&
              e !== Object.prototype &&
              (null === Object.getPrototypeOf(e) ||
                Object.getPrototypeOf(e) === Object.prototype),
            e6 = (e) => e4(e) && 0 === Object.keys(e).length,
            e9 = (e) => Array.isArray(e),
            e8 = (e) => "string" == typeof e,
            e7 = (e) => "number" == typeof e && !isNaN(e),
            te = (e) => "boolean" == typeof e,
            tt = (e) => e instanceof Map,
            tr = (e) => e instanceof Set,
            tn = (e) => "Symbol" === e2(e),
            to = (e) => "number" == typeof e && isNaN(e),
            ti = (e) => te(e) || e5(e) || e3(e) || e7(e) || e8(e) || tn(e),
            tl = (e) => e === 1 / 0 || e === -1 / 0,
            ta = (e) => e.replace(/\./g, "\\."),
            ts = (e) => e.map(String).map(ta).join("."),
            tu = (e) => {
              let t = [],
                r = "";
              for (let n = 0; n < e.length; n++) {
                let o = e.charAt(n),
                  i = "\\" === o && "." === e.charAt(n + 1);
                if (i) {
                  (r += "."), n++;
                  continue;
                }
                let l = "." === o;
                if (l) {
                  t.push(r), (r = "");
                  continue;
                }
                r += o;
              }
              let n = r;
              return t.push(n), t;
            };
          function tc(e, t, r, n) {
            return {
              isApplicable: e,
              annotation: t,
              transform: r,
              untransform: n,
            };
          }
          var td = [
            tc(
              e3,
              "undefined",
              () => null,
              () => void 0
            ),
            tc(
              (e) => "bigint" == typeof e,
              "bigint",
              (e) => e.toString(),
              (e) => ("undefined" != typeof BigInt ? BigInt(e) : e)
            ),
            tc(
              (e) => e instanceof Date && !isNaN(e.valueOf()),
              "Date",
              (e) => e.toISOString(),
              (e) => new Date(e)
            ),
            tc(
              (e) => e instanceof Error,
              "Error",
              (e, t) => {
                let r = { name: e.name, message: e.message };
                return (
                  t.allowedErrorProps.forEach((t) => {
                    r[t] = e[t];
                  }),
                  r
                );
              },
              (e, t) => {
                let r = Error(e.message);
                return (
                  (r.name = e.name),
                  (r.stack = e.stack),
                  t.allowedErrorProps.forEach((t) => {
                    r[t] = e[t];
                  }),
                  r
                );
              }
            ),
            tc(
              (e) => e instanceof RegExp,
              "regexp",
              (e) => "" + e,
              (e) => {
                let t = e.slice(1, e.lastIndexOf("/")),
                  r = e.slice(e.lastIndexOf("/") + 1);
                return new RegExp(t, r);
              }
            ),
            tc(
              tr,
              "set",
              (e) => [...e.values()],
              (e) => new Set(e)
            ),
            tc(
              tt,
              "map",
              (e) => [...e.entries()],
              (e) => new Map(e)
            ),
            tc(
              (e) => to(e) || tl(e),
              "number",
              (e) => (to(e) ? "NaN" : e > 0 ? "Infinity" : "-Infinity"),
              Number
            ),
            tc(
              (e) => 0 === e && 1 / e == -1 / 0,
              "number",
              () => "-0",
              Number
            ),
            tc(
              (e) => e instanceof URL,
              "URL",
              (e) => e.toString(),
              (e) => new URL(e)
            ),
          ];
          function tf(e, t, r, n) {
            return {
              isApplicable: e,
              annotation: t,
              transform: r,
              untransform: n,
            };
          }
          var tp = tf(
              (e, t) => {
                if (tn(e)) {
                  let r = !!t.symbolRegistry.getIdentifier(e);
                  return r;
                }
                return !1;
              },
              (e, t) => {
                let r = t.symbolRegistry.getIdentifier(e);
                return ["symbol", r];
              },
              (e) => e.description,
              (e, t, r) => {
                let n = r.symbolRegistry.getValue(t[1]);
                if (!n) throw Error("Trying to deserialize unknown symbol");
                return n;
              }
            ),
            tg = [
              Int8Array,
              Uint8Array,
              Int16Array,
              Uint16Array,
              Int32Array,
              Uint32Array,
              Float32Array,
              Float64Array,
              Uint8ClampedArray,
            ].reduce((e, t) => ((e[t.name] = t), e), {}),
            th = tf(
              (e) => ArrayBuffer.isView(e) && !(e instanceof DataView),
              (e) => ["typed-array", e.constructor.name],
              (e) => [...e],
              (e, t) => {
                let r = tg[t[1]];
                if (!r)
                  throw Error("Trying to deserialize unknown typed array");
                return new r(e);
              }
            );
          function tm(e, t) {
            if (e?.constructor) {
              let r = !!t.classRegistry.getIdentifier(e.constructor);
              return r;
            }
            return !1;
          }
          var ty = tf(
              tm,
              (e, t) => {
                let r = t.classRegistry.getIdentifier(e.constructor);
                return ["class", r];
              },
              (e, t) => {
                let r = t.classRegistry.getAllowedProps(e.constructor);
                if (!r) return { ...e };
                let n = {};
                return (
                  r.forEach((t) => {
                    n[t] = e[t];
                  }),
                  n
                );
              },
              (e, t, r) => {
                let n = r.classRegistry.getValue(t[1]);
                if (!n)
                  throw Error(
                    `Trying to deserialize unknown class '${t[1]}' - check https://github.com/blitz-js/superjson/issues/116#issuecomment-773996564`
                  );
                return Object.assign(Object.create(n.prototype), e);
              }
            ),
            tb = tf(
              (e, t) => !!t.customTransformerRegistry.findApplicable(e),
              (e, t) => {
                let r = t.customTransformerRegistry.findApplicable(e);
                return ["custom", r.name];
              },
              (e, t) => {
                let r = t.customTransformerRegistry.findApplicable(e);
                return r.serialize(e);
              },
              (e, t, r) => {
                let n = r.customTransformerRegistry.findByName(t[1]);
                if (!n)
                  throw Error("Trying to deserialize unknown custom value");
                return n.deserialize(e);
              }
            ),
            tv = [ty, tp, tb, th],
            tw = (e, t) => {
              let r = e0(tv, (r) => r.isApplicable(e, t));
              if (r)
                return { value: r.transform(e, t), type: r.annotation(e, t) };
              let n = e0(td, (r) => r.isApplicable(e, t));
              if (n) return { value: n.transform(e, t), type: n.annotation };
            },
            tx = {};
          td.forEach((e) => {
            tx[e.annotation] = e;
          });
          var tC = (e, t, r) => {
              if (e9(t))
                switch (t[0]) {
                  case "symbol":
                    return tp.untransform(e, t, r);
                  case "class":
                    return ty.untransform(e, t, r);
                  case "custom":
                    return tb.untransform(e, t, r);
                  case "typed-array":
                    return th.untransform(e, t, r);
                  default:
                    throw Error("Unknown transformation: " + t);
                }
              else {
                let n = tx[t];
                if (!n) throw Error("Unknown transformation: " + t);
                return n.untransform(e, r);
              }
            },
            tS = (e, t) => {
              if (t > e.size) throw Error("index out of bounds");
              let r = e.keys();
              for (; t > 0; ) r.next(), t--;
              return r.next().value;
            };
          function tk(e) {
            if (eJ(e, "__proto__"))
              throw Error("__proto__ is not allowed as a property");
            if (eJ(e, "prototype"))
              throw Error("prototype is not allowed as a property");
            if (eJ(e, "constructor"))
              throw Error("constructor is not allowed as a property");
          }
          var t$ = (e, t) => {
              tk(t);
              for (let r = 0; r < t.length; r++) {
                let n = t[r];
                if (tr(e)) e = tS(e, +n);
                else if (tt(e)) {
                  let o = +n,
                    i = 0 == +t[++r] ? "key" : "value",
                    l = tS(e, o);
                  switch (i) {
                    case "key":
                      e = l;
                      break;
                    case "value":
                      e = e.get(l);
                  }
                } else e = e[n];
              }
              return e;
            },
            tE = (e, t, r) => {
              if ((tk(t), 0 === t.length)) return r(e);
              let n = e;
              for (let e = 0; e < t.length - 1; e++) {
                let r = t[e];
                if (e9(n)) {
                  let e = +r;
                  n = n[e];
                } else if (e4(n)) n = n[r];
                else if (tr(n)) {
                  let e = +r;
                  n = tS(n, e);
                } else if (tt(n)) {
                  let o = e === t.length - 2;
                  if (o) break;
                  let i = +r,
                    l = 0 == +t[++e] ? "key" : "value",
                    a = tS(n, i);
                  switch (l) {
                    case "key":
                      n = a;
                      break;
                    case "value":
                      n = n.get(a);
                  }
                }
              }
              let o = t[t.length - 1];
              if (
                (e9(n) ? (n[+o] = r(n[+o])) : e4(n) && (n[o] = r(n[o])), tr(n))
              ) {
                let e = tS(n, +o),
                  t = r(e);
                e !== t && (n.delete(e), n.add(t));
              }
              if (tt(n)) {
                let e = +t[t.length - 2],
                  i = tS(n, e);
                switch (0 == +o ? "key" : "value") {
                  case "key": {
                    let e = r(i);
                    n.set(e, n.get(i)), e !== i && n.delete(i);
                    break;
                  }
                  case "value":
                    n.set(i, r(n.get(i)));
                }
              }
              return e;
            },
            tM = (e, t) => e4(e) || e9(e) || tt(e) || tr(e) || tm(e, t),
            tA = (e, t, r, n, o = [], i = [], l = new Map()) => {
              let a = ti(e);
              if (!a) {
                !(function (e, t, r) {
                  let n = r.get(e);
                  n ? n.push(t) : r.set(e, [t]);
                })(e, o, t);
                let r = l.get(e);
                if (r) return n ? { transformedValue: null } : r;
              }
              if (!tM(e, r)) {
                let t = tw(e, r),
                  n = t
                    ? { transformedValue: t.value, annotations: [t.type] }
                    : { transformedValue: e };
                return a || l.set(e, n), n;
              }
              if (eJ(i, e)) return { transformedValue: null };
              let s = tw(e, r),
                u = s?.value ?? e,
                c = e9(u) ? [] : {},
                d = {};
              eY(u, (a, s) => {
                if (
                  "__proto__" === s ||
                  "constructor" === s ||
                  "prototype" === s
                )
                  throw Error(
                    `Detected property ${s}. This is a prototype pollution risk, please remove it from your object.`
                  );
                let u = tA(a, t, r, n, [...o, s], [...i, e], l);
                (c[s] = u.transformedValue),
                  e9(u.annotations)
                    ? (d[s] = u.annotations)
                    : e4(u.annotations) &&
                      eY(u.annotations, (e, t) => {
                        d[ta(s) + "." + t] = e;
                      });
              });
              let f = e6(d)
                ? { transformedValue: c, annotations: s ? [s.type] : void 0 }
                : { transformedValue: c, annotations: s ? [s.type, d] : d };
              return a || l.set(e, f), f;
            };
          function tq(e) {
            return Object.prototype.toString.call(e).slice(8, -1);
          }
          function tP(e) {
            return "Array" === tq(e);
          }
          var tT = class {
            constructor({ dedupe: e = !1 } = {}) {
              (this.classRegistry = new eZ()),
                (this.symbolRegistry = new eX((e) => e.description ?? "")),
                (this.customTransformerRegistry = new e1()),
                (this.allowedErrorProps = []),
                (this.dedupe = e);
            }
            serialize(e) {
              let t = new Map(),
                r = tA(e, t, this, this.dedupe),
                n = { json: r.transformedValue };
              r.annotations && (n.meta = { ...n.meta, values: r.annotations });
              let o = (function (e, t) {
                let r;
                let n = {};
                return (e.forEach((e) => {
                  if (e.length <= 1) return;
                  t ||
                    (e = e
                      .map((e) => e.map(String))
                      .sort((e, t) => e.length - t.length));
                  let [o, ...i] = e;
                  0 === o.length ? (r = i.map(ts)) : (n[ts(o)] = i.map(ts));
                }),
                r)
                  ? e6(n)
                    ? [r]
                    : [r, n]
                  : e6(n)
                  ? void 0
                  : n;
              })(t, this.dedupe);
              return o && (n.meta = { ...n.meta, referentialEqualities: o }), n;
            }
            deserialize(e) {
              let { json: t, meta: r } = e,
                n = (function e(t, r = {}) {
                  if (tP(t)) return t.map((t) => e(t, r));
                  if (
                    !(function (e) {
                      if ("Object" !== tq(e)) return !1;
                      let t = Object.getPrototypeOf(e);
                      return (
                        !!t &&
                        t.constructor === Object &&
                        t === Object.prototype
                      );
                    })(t)
                  )
                    return t;
                  let n = Object.getOwnPropertyNames(t),
                    o = Object.getOwnPropertySymbols(t);
                  return [...n, ...o].reduce((n, o) => {
                    if (tP(r.props) && !r.props.includes(o)) return n;
                    let i = t[o],
                      l = e(i, r);
                    return (
                      (function (e, t, r, n, o) {
                        let i = {}.propertyIsEnumerable.call(n, t)
                          ? "enumerable"
                          : "nonenumerable";
                        "enumerable" === i && (e[t] = r),
                          o &&
                            "nonenumerable" === i &&
                            Object.defineProperty(e, t, {
                              value: r,
                              enumerable: !1,
                              writable: !0,
                              configurable: !0,
                            });
                      })(n, o, l, t, r.nonenumerable),
                      n
                    );
                  }, {});
                })(t);
              if (r?.values) {
                var o, i, l;
                (o = n),
                  (i = r.values),
                  (l = this),
                  (function e(t, r, n = []) {
                    if (!t) return;
                    if (!e9(t)) {
                      eY(t, (t, o) => e(t, r, [...n, ...tu(o)]));
                      return;
                    }
                    let [o, i] = t;
                    i &&
                      eY(i, (t, o) => {
                        e(t, r, [...n, ...tu(o)]);
                      }),
                      r(o, n);
                  })(i, (e, t) => {
                    o = tE(o, t, (t) => tC(t, e, l));
                  }),
                  (n = o);
              }
              return (
                r?.referentialEqualities &&
                  (n = (function (e, t) {
                    function r(t, r) {
                      let n = t$(e, tu(r));
                      t.map(tu).forEach((t) => {
                        e = tE(e, t, () => n);
                      });
                    }
                    if (e9(t)) {
                      let [n, o] = t;
                      n.forEach((t) => {
                        e = tE(e, tu(t), () => e);
                      }),
                        o && eY(o, r);
                    } else eY(t, r);
                    return e;
                  })(n, r.referentialEqualities)),
                n
              );
            }
            stringify(e) {
              return JSON.stringify(this.serialize(e));
            }
            parse(e) {
              return this.deserialize(JSON.parse(e));
            }
            registerClass(e, t) {
              this.classRegistry.register(e, t);
            }
            registerSymbol(e, t) {
              this.symbolRegistry.register(e, t);
            }
            registerCustom(e, t) {
              this.customTransformerRegistry.register({ name: t, ...e });
            }
            allowErrorProps(...e) {
              this.allowedErrorProps.push(...e);
            }
          };
          (tT.defaultInstance = new tT()),
            (tT.serialize = tT.defaultInstance.serialize.bind(
              tT.defaultInstance
            )),
            (tT.deserialize = tT.defaultInstance.deserialize.bind(
              tT.defaultInstance
            )),
            (tT.stringify = tT.defaultInstance.stringify.bind(
              tT.defaultInstance
            )),
            (tT.parse = tT.defaultInstance.parse.bind(tT.defaultInstance)),
            (tT.registerClass = tT.defaultInstance.registerClass.bind(
              tT.defaultInstance
            )),
            (tT.registerSymbol = tT.defaultInstance.registerSymbol.bind(
              tT.defaultInstance
            )),
            (tT.registerCustom = tT.defaultInstance.registerCustom.bind(
              tT.defaultInstance
            )),
            (tT.allowErrorProps = tT.defaultInstance.allowErrorProps.bind(
              tT.defaultInstance
            ));
          var tO = tT.serialize;
          tT.deserialize;
          var tL = tT.stringify;
          function tF(e) {
            return "fetching" === e.state.fetchStatus
              ? "fetching"
              : e.getObserversCount()
              ? "paused" === e.state.fetchStatus
                ? "paused"
                : e.isStale()
                ? "stale"
                : "fresh"
              : "inactive";
          }
          function tI(e, t) {
            return `${e}${t.charAt(0).toUpperCase() + t.slice(1)}`;
          }
          function tD({ queryState: e, observerCount: t, isStale: r }) {
            return "fetching" === e.fetchStatus
              ? "blue"
              : t
              ? "paused" === e.fetchStatus
                ? "purple"
                : r
                ? "yellow"
                : "green"
              : "gray";
          }
          function tz({ status: e, isPaused: t }) {
            return t
              ? "purple"
              : "error" === e
              ? "red"
              : "pending" === e
              ? "yellow"
              : "success" === e
              ? "green"
              : "gray";
          }
          function tR(e) {
            return "fresh" === e
              ? "green"
              : "stale" === e
              ? "yellow"
              : "paused" === e
              ? "purple"
              : "inactive" === e
              ? "gray"
              : "blue";
          }
          tT.parse,
            tT.registerClass,
            tT.registerCustom,
            tT.registerSymbol,
            tT.allowErrorProps;
          var tN = (e, t = !1) => {
              let { json: r } = tO(e);
              return JSON.stringify(r, null, t ? 2 : void 0);
            },
            tK = (e) =>
              "idle" !== e.state.fetchStatus
                ? 0
                : e.getObserversCount()
                ? e.isStale()
                  ? 2
                  : 1
                : 3,
            tB = (e, t) =>
              e.state.dataUpdatedAt < t.state.dataUpdatedAt ? 1 : -1,
            tj = {
              status: (e, t) =>
                tK(e) === tK(t) ? tB(e, t) : tK(e) > tK(t) ? 1 : -1,
              "query hash": (e, t) => e.queryHash.localeCompare(t.queryHash),
              "last updated": tB,
            },
            tU = (e) =>
              e.state.isPaused
                ? 0
                : "error" === e.state.status
                ? 2
                : "pending" === e.state.status
                ? 1
                : 3,
            tV = (e, t) => (e.state.submittedAt < t.state.submittedAt ? 1 : -1),
            tH = {
              status: (e, t) =>
                tU(e) === tU(t) ? tV(e, t) : tU(e) > tU(t) ? 1 : -1,
              "last updated": tV,
            },
            tG = (e) =>
              e *
              parseFloat(getComputedStyle(document.documentElement).fontSize),
            t_ = () => {
              let [e, t] = C("dark");
              return (
                P(() => {
                  let e = window.matchMedia("(prefers-color-scheme: dark)");
                  t(e.matches ? "dark" : "light");
                  let r = (e) => {
                    t(e.matches ? "dark" : "light");
                  };
                  e.addEventListener("change", r),
                    T(() => e.removeEventListener("change", r));
                }),
                e
              );
            },
            tQ = (e, t, r) => {
              if (0 === t.length) return r;
              if (e instanceof Map) {
                let n = new Map(e);
                if (1 === t.length) return n.set(t[0], r), n;
                let [o, ...i] = t;
                return n.set(o, tQ(n.get(o), i, r)), n;
              }
              if (e instanceof Set) {
                let n = tQ(Array.from(e), t, r);
                return new Set(n);
              }
              if (Array.isArray(e)) {
                let n = [...e];
                if (1 === t.length) return (n[t[0]] = r), n;
                let [o, ...i] = t;
                return (n[o] = tQ(n[o], i, r)), n;
              }
              if (e instanceof Object) {
                let n = { ...e };
                if (1 === t.length) return (n[t[0]] = r), n;
                let [o, ...i] = t;
                return (n[o] = tQ(n[o], i, r)), n;
              }
              return e;
            },
            tW = (e, t) => {
              if (e instanceof Map) {
                let r = new Map(e);
                if (1 === t.length) return r.delete(t[0]), r;
                let [n, ...o] = t;
                return r.set(n, tW(r.get(n), o)), r;
              }
              if (e instanceof Set) {
                let r = tW(Array.from(e), t);
                return new Set(r);
              }
              if (Array.isArray(e)) {
                let r = [...e];
                if (1 === t.length)
                  return r.filter((e, r) => r.toString() !== t[0]);
                let [n, ...o] = t;
                return (r[n] = tW(r[n], o)), r;
              }
              if (e instanceof Object) {
                let r = { ...e };
                if (1 === t.length) return delete r[t[0]], r;
                let [n, ...o] = t;
                return (r[n] = tW(r[n], o)), r;
              }
              return e;
            },
            tX = (e, t) => {
              if (!e) return;
              let r =
                document.querySelector("#_goober") ||
                t?.querySelector("#_goober");
              if (r) return;
              let n = document.createElement("style"),
                o = document.createTextNode("");
              n.appendChild(o),
                (n.id = "_goober"),
                n.setAttribute("nonce", e),
                t ? t.appendChild(n) : document.head.appendChild(n);
            };
        },
        { "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl" },
      ],
      cHUbl: [
        function (e, t, r) {
          (r.interopDefault = function (e) {
            return e && e.__esModule ? e : { default: e };
          }),
            (r.defineInteropFlag = function (e) {
              Object.defineProperty(e, "__esModule", { value: !0 });
            }),
            (r.exportAll = function (e, t) {
              return (
                Object.keys(e).forEach(function (r) {
                  "default" === r ||
                    "__esModule" === r ||
                    t.hasOwnProperty(r) ||
                    Object.defineProperty(t, r, {
                      enumerable: !0,
                      get: function () {
                        return e[r];
                      },
                    });
                }),
                t
              );
            }),
            (r.export = function (e, t, r) {
              Object.defineProperty(e, t, { enumerable: !0, get: r });
            });
        },
        {},
      ],
    },
    [],
    null,
    "parcelRequire5c36"
  ),
  (globalThis.define = t);
