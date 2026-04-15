var e, t;
"function" == typeof (e = globalThis.define) && ((t = e), (e = null)),
  (function (t, r, n, a, s) {
    var i =
        "undefined" != typeof globalThis
          ? globalThis
          : "undefined" != typeof self
          ? self
          : "undefined" != typeof window
          ? window
          : "undefined" != typeof global
          ? global
          : {},
      o = "function" == typeof i[a] && i[a],
      l = o.cache || {},
      u =
        "undefined" != typeof module &&
        "function" == typeof module.require &&
        module.require.bind(module);
    function c(e, r) {
      if (!l[e]) {
        if (!t[e]) {
          var n = "function" == typeof i[a] && i[a];
          if (!r && n) return n(e, !0);
          if (o) return o(e, !0);
          if (u && "string" == typeof e) return u(e);
          var s = Error("Cannot find module '" + e + "'");
          throw ((s.code = "MODULE_NOT_FOUND"), s);
        }
        (f.resolve = function (r) {
          var n = t[e][1][r];
          return null != n ? n : r;
        }),
          (f.cache = {});
        var d = (l[e] = new c.Module(e));
        t[e][0].call(d.exports, f, d, d.exports, this);
      }
      return l[e].exports;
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
      (c.cache = l),
      (c.parent = o),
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
          return i[a];
        },
      }),
      (i[a] = c);
    for (var d = 0; d < r.length; d++) c(r[d]);
    if (n) {
      var f = c(n);
      "object" == typeof exports && "undefined" != typeof module
        ? (module.exports = f)
        : "function" == typeof e && e.amd
        ? e(function () {
            return f;
          })
        : s && (this[s] = f);
    }
  })(
    {
      hY0eA: [
        function (e, t, r) {
          var n = e("@parcel/transformer-js/src/esmodule-helpers.js");
          n.defineInteropFlag(r);
          var a = e("react/jsx-runtime"),
            s = e("react");
          n.interopDefault(s);
          var i = e("~hooks/useXueqiuQuery"),
            o = e("~hooks/useColorTheme"),
            l = e("~lib/theme-utils");
          let u = (e, t) => {
            if (!e) return null;
            let r = e.data?.company ?? e.data ?? e;
            if (!r) return null;
            if ("hk" === t && r.comcnname) {
              let e = {
                org_name_cn: r.comcnname,
                org_short_name_cn: r.comenname,
                org_cn_introduction: r.comintr,
                main_operation_business: r.mbu,
                established_date: r.incdate,
                reg_address_cn: r.hofclctmbu,
                org_website: r.web_site,
                listed_date: r.lsdateipo,
                chairman: r.chairman,
                mainholder: r.mainholder,
              };
              return e;
            }
            return r;
          };
          r.default = ({
            symbol: e,
            region: t,
            isMiniMode: r = !1,
            title: n,
            hideTitle: c = !1,
          }) => {
            let [d, f] = (0, s.useState)(!1),
              { theme: h } = (0, o.useColorTheme)(),
              p = (0, l.getThemeClasses)(h);
            (0, s.useEffect)(() => {
              f(!1);
            }, [e]);
            let { data: m, isLoading: y } = (0, i.useXueqiuQuery)(
                ["companyProfileQuery", e, t],
                { symbol: e, region: t },
                { enabled: !!e }
              ),
              g = u(m, t);
            if (y)
              return (0, a.jsx)("div", {
                className: r ? "py-0.5" : "py-1",
                children: (0, a.jsxs)("div", {
                  className: "animate-pulse",
                  children: [
                    (0, a.jsx)("div", {
                      className: `h-5 rounded w-1/3 mb-3 ${p.skeleton}`,
                    }),
                    (0, a.jsxs)("div", {
                      className: "space-y-2",
                      children: [
                        (0, a.jsx)("div", {
                          className: `h-4 rounded w-full ${p.skeleton}`,
                        }),
                        (0, a.jsx)("div", {
                          className: `h-4 rounded w-full ${p.skeleton}`,
                        }),
                        (0, a.jsx)("div", {
                          className: `h-4 rounded w-5/6 ${p.skeleton}`,
                        }),
                      ],
                    }),
                    (0, a.jsx)("div", {
                      className: `h-28 rounded-lg mt-4 ${p.skeleton}`,
                    }),
                  ],
                }),
              });
            if (!g)
              return (0, a.jsxs)("div", {
                className: r ? "py-0.5" : "py-1",
                children: [
                  !c &&
                    n &&
                    (0, a.jsx)("h3", {
                      className: `font-semibold ${
                        r ? "text-sm" : "text-base"
                      } mb-2 ${p.textTitle}`,
                      children: n,
                    }),
                  (0, a.jsx)("p", {
                    className: `${r ? "text-xs" : "text-sm"} ${p.textTertiary}`,
                    children:
                      "\u6682\u65e0\u516c\u53f8\u7b80\u4ecb\u4fe1\u606f\u3002",
                  }),
                ],
              });
            let v = g.org_cn_introduction || "",
              b = v.length > 120;
            return (0, a.jsxs)("div", {
              className: r ? "py-0.5" : "py-1",
              children: [
                (0, a.jsxs)("div", {
                  className: `flex justify-between items-center ${
                    r ? "mb-2" : "mb-3"
                  }`,
                  children: [
                    !c && n
                      ? (0, a.jsx)("h3", {
                          className: `font-semibold ${
                            r ? "text-xs" : "text-base"
                          } ${p.textTitle}`,
                          children: n,
                        })
                      : (0, a.jsx)("div", {}),
                    " ",
                    g.org_website &&
                      (0, a.jsx)("a", {
                        href: `https://${g.org_website}`,
                        target: "_blank",
                        rel: "noopener noreferrer",
                        className: `hover:underline ${
                          r ? "text-[11px]" : "text-sm"
                        } ${p.textLink}`,
                        children: "\u8bbf\u95ee\u5b98\u7f51",
                      }),
                  ],
                }),
                (0, a.jsx)("div", {
                  className: `leading-relaxed ${r ? "text-xs" : "text-sm"} ${
                    p.textSecondary
                  }`,
                  children: (0, a.jsxs)("p", {
                    className: "whitespace-pre-line",
                    children: [
                      b && !d ? `${v.slice(0, 120)}...` : v,
                      b &&
                        (0, a.jsx)("button", {
                          onClick: () => f(!d),
                          className: `ml-2 font-medium ${p.textLink}`,
                          children: d ? "\u6536\u8d77" : "\u5c55\u5f00",
                        }),
                    ],
                  }),
                }),
                (0, a.jsx)("div", {
                  className: `${
                    r ? "mt-1 rounded p-1" : "mt-4 rounded-md p-3"
                  } ${p.bgCard} ${p.borderPrimary}`,
                  children: (0, a.jsxs)("div", {
                    className: `grid grid-cols-1 sm:grid-cols-2 ${
                      r
                        ? "gap-x-4 gap-y-1 text-[11px]"
                        : "gap-x-6 gap-y-2 text-sm"
                    }`,
                    children: [
                      (0, a.jsxs)("div", {
                        className: "flex",
                        children: [
                          (0, a.jsx)("div", {
                            className: "w-1/2 flex",
                            children:
                              g.legal_representative &&
                              (0, a.jsxs)(a.Fragment, {
                                children: [
                                  (0, a.jsx)("span", {
                                    className: `w-24 flex-shrink-0 ${p.textTertiary}`,
                                    children: "\u6cd5\u4eba\u4ee3\u8868:",
                                  }),
                                  (0, a.jsx)("span", {
                                    className: p.textPrimary,
                                    children: g.legal_representative || "-",
                                  }),
                                ],
                              }),
                          }),
                          (0, a.jsx)("div", {
                            className: "w-1/2 flex",
                            children:
                              g.chairman &&
                              (0, a.jsxs)(a.Fragment, {
                                children: [
                                  (0, a.jsx)("span", {
                                    className: `w-24 flex-shrink-0 ${p.textTertiary}`,
                                    children: "\u8463\u4e8b\u957f:",
                                  }),
                                  (0, a.jsx)("span", {
                                    className: p.textPrimary,
                                    children: g.chairman || "-",
                                  }),
                                ],
                              }),
                          }),
                        ],
                      }),
                      (0, a.jsxs)("div", {
                        className: "flex",
                        children: [
                          (0, a.jsx)("span", {
                            className: `w-24 flex-shrink-0 ${p.textTertiary}`,
                            children: "\u5458\u5de5\u4eba\u6570:",
                          }),
                          (0, a.jsx)("span", {
                            className: p.textPrimary,
                            children: g.staff_num || "-",
                          }),
                        ],
                      }),
                      (0, a.jsxs)("div", {
                        className: "flex",
                        children: [
                          (0, a.jsx)("span", {
                            className: `w-24 flex-shrink-0 ${p.textTertiary}`,
                            children: "\u6210\u7acb\u65e5\u671f:",
                          }),
                          (0, a.jsx)("span", {
                            className: p.textPrimary,
                            children: g.established_date
                              ? new Date(
                                  g.established_date
                                ).toLocaleDateString()
                              : "-",
                          }),
                        ],
                      }),
                      (0, a.jsxs)("div", {
                        className: "flex",
                        children: [
                          g.mainholder &&
                            (0, a.jsxs)(a.Fragment, {
                              children: [
                                (0, a.jsx)("span", {
                                  className: `w-24 flex-shrink-0 ${p.textTertiary}`,
                                  children: "\u63a7\u80a1\u80a1\u4e1c:",
                                }),
                                (0, a.jsx)("span", {
                                  className: p.textPrimary,
                                  children: g.mainholder || "-",
                                }),
                              ],
                            }),
                          g.actual_controller &&
                            (0, a.jsxs)(a.Fragment, {
                              children: [
                                (0, a.jsx)("span", {
                                  className: `w-24 flex-shrink-0 ${p.textTertiary}`,
                                  children: "\u5b9e\u9645\u63a7\u5236\u4eba:",
                                }),
                                (0, a.jsx)("span", {
                                  className: p.textPrimary,
                                  children: g.actual_controller || "-",
                                }),
                              ],
                            }),
                        ],
                      }),
                      g?.main_operation_business &&
                        (0, a.jsxs)("div", {
                          className: "flex col-span-1 sm:col-span-2",
                          children: [
                            (0, a.jsx)("span", {
                              className: `w-24 flex-shrink-0 ${p.textTertiary}`,
                              children: "\u4e3b\u8425\u4e1a\u52a1:",
                            }),
                            (0, a.jsx)("span", {
                              className: p.textPrimary,
                              children: g?.main_operation_business || "-",
                            }),
                          ],
                        }),
                      g?.listed_date &&
                        (0, a.jsxs)("div", {
                          className: "flex col-span-1 sm:col-span-2",
                          children: [
                            (0, a.jsx)("span", {
                              className: `w-24 flex-shrink-0 ${p.textTertiary}`,
                              children: "\u4e0a\u5e02\u65e5\u671f:",
                            }),
                            (0, a.jsx)("span", {
                              className: p.textPrimary,
                              children: g?.listed_date
                                ? new Date(g.listed_date).toLocaleDateString()
                                : "-",
                            }),
                          ],
                        }),
                      (0, a.jsxs)("div", {
                        className: "flex col-span-1 sm:col-span-2",
                        children: [
                          g?.reg_address_cn &&
                            (0, a.jsxs)(a.Fragment, {
                              children: [
                                (0, a.jsx)("span", {
                                  className: `w-24 flex-shrink-0 ${p.textTertiary}`,
                                  children: "\u6ce8\u518c\u5730\u5740:",
                                }),
                                (0, a.jsx)("span", {
                                  className: p.textPrimary,
                                  children: g?.reg_address_cn || "-",
                                }),
                              ],
                            }),
                          g?.office_address_en &&
                            (0, a.jsxs)(a.Fragment, {
                              children: [
                                (0, a.jsx)("span", {
                                  className: `w-24 flex-shrink-0 ${p.textTertiary}`,
                                  children: "\u529e\u516c\u5730\u5740:",
                                }),
                                (0, a.jsx)("span", {
                                  className: p.textPrimary,
                                  children: g?.office_address_en || "-",
                                }),
                              ],
                            }),
                        ],
                      }),
                    ],
                  }),
                }),
              ],
            });
          };
        },
        {
          "react/jsx-runtime": "8iOxN",
          react: "329PG",
          "~hooks/useXueqiuQuery": "d6ME5",
          "~hooks/useColorTheme": "cAvpQ",
          "~lib/theme-utils": "9VKmm",
          "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl",
        },
      ],
      "8iOxN": [
        function (e, t, r) {
          t.exports = e("ba80e5a03a461355");
        },
        { ba80e5a03a461355: "hIfNu" },
      ],
      hIfNu: [
        function (e, t, r) {
          var n = e("61e3cf0e9433c992"),
            a = Symbol.for("react.element"),
            s = Symbol.for("react.fragment"),
            i = Object.prototype.hasOwnProperty,
            o =
              n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED
                .ReactCurrentOwner,
            l = { key: !0, ref: !0, __self: !0, __source: !0 };
          function u(e, t, r) {
            var n,
              s = {},
              u = null,
              c = null;
            for (n in (void 0 !== r && (u = "" + r),
            void 0 !== t.key && (u = "" + t.key),
            void 0 !== t.ref && (c = t.ref),
            t))
              i.call(t, n) && !l.hasOwnProperty(n) && (s[n] = t[n]);
            if (e && e.defaultProps)
              for (n in (t = e.defaultProps)) void 0 === s[n] && (s[n] = t[n]);
            return {
              $$typeof: a,
              type: e,
              key: u,
              ref: c,
              props: s,
              _owner: o.current,
            };
          }
          (r.Fragment = s), (r.jsx = u), (r.jsxs = u);
        },
        { "61e3cf0e9433c992": "329PG" },
      ],
      "329PG": [
        function (e, t, r) {
          t.exports = e("ae0ab14aecd941d7");
        },
        { ae0ab14aecd941d7: "5ejwk" },
      ],
      "5ejwk": [
        function (e, t, r) {
          var n = Symbol.for("react.element"),
            a = Symbol.for("react.portal"),
            s = Symbol.for("react.fragment"),
            i = Symbol.for("react.strict_mode"),
            o = Symbol.for("react.profiler"),
            l = Symbol.for("react.provider"),
            u = Symbol.for("react.context"),
            c = Symbol.for("react.forward_ref"),
            d = Symbol.for("react.suspense"),
            f = Symbol.for("react.memo"),
            h = Symbol.for("react.lazy"),
            p = Symbol.iterator,
            m = {
              isMounted: function () {
                return !1;
              },
              enqueueForceUpdate: function () {},
              enqueueReplaceState: function () {},
              enqueueSetState: function () {},
            },
            y = Object.assign,
            g = {};
          function v(e, t, r) {
            (this.props = e),
              (this.context = t),
              (this.refs = g),
              (this.updater = r || m);
          }
          function b() {}
          function _(e, t, r) {
            (this.props = e),
              (this.context = t),
              (this.refs = g),
              (this.updater = r || m);
          }
          (v.prototype.isReactComponent = {}),
            (v.prototype.setState = function (e, t) {
              if ("object" != typeof e && "function" != typeof e && null != e)
                throw Error(
                  "setState(...): takes an object of state variables to update or a function which returns an object of state variables."
                );
              this.updater.enqueueSetState(this, e, t, "setState");
            }),
            (v.prototype.forceUpdate = function (e) {
              this.updater.enqueueForceUpdate(this, e, "forceUpdate");
            }),
            (b.prototype = v.prototype);
          var w = (_.prototype = new b());
          (w.constructor = _), y(w, v.prototype), (w.isPureReactComponent = !0);
          var x = Array.isArray,
            S = Object.prototype.hasOwnProperty,
            k = { current: null },
            E = { key: !0, ref: !0, __self: !0, __source: !0 };
          function j(e, t, r) {
            var a,
              s = {},
              i = null,
              o = null;
            if (null != t)
              for (a in (void 0 !== t.ref && (o = t.ref),
              void 0 !== t.key && (i = "" + t.key),
              t))
                S.call(t, a) && !E.hasOwnProperty(a) && (s[a] = t[a]);
            var l = arguments.length - 2;
            if (1 === l) s.children = r;
            else if (1 < l) {
              for (var u = Array(l), c = 0; c < l; c++) u[c] = arguments[c + 2];
              s.children = u;
            }
            if (e && e.defaultProps)
              for (a in (l = e.defaultProps)) void 0 === s[a] && (s[a] = l[a]);
            return {
              $$typeof: n,
              type: e,
              key: i,
              ref: o,
              props: s,
              _owner: k.current,
            };
          }
          function C(e) {
            return "object" == typeof e && null !== e && e.$$typeof === n;
          }
          var M = /\/+/g;
          function T(e, t) {
            var r, n;
            return "object" == typeof e && null !== e && null != e.key
              ? ((r = "" + e.key),
                (n = { "=": "=0", ":": "=2" }),
                "$" +
                  r.replace(/[=:]/g, function (e) {
                    return n[e];
                  }))
              : t.toString(36);
          }
          function I(e, t, r) {
            if (null == e) return e;
            var s = [],
              i = 0;
            return (
              (function e(t, r, s, i, o) {
                var l,
                  u,
                  c,
                  d = typeof t;
                ("undefined" === d || "boolean" === d) && (t = null);
                var f = !1;
                if (null === t) f = !0;
                else
                  switch (d) {
                    case "string":
                    case "number":
                      f = !0;
                      break;
                    case "object":
                      switch (t.$$typeof) {
                        case n:
                        case a:
                          f = !0;
                      }
                  }
                if (f)
                  return (
                    (o = o((f = t))),
                    (t = "" === i ? "." + T(f, 0) : i),
                    x(o)
                      ? ((s = ""),
                        null != t && (s = t.replace(M, "$&/") + "/"),
                        e(o, r, s, "", function (e) {
                          return e;
                        }))
                      : null != o &&
                        (C(o) &&
                          ((l = o),
                          (u =
                            s +
                            (!o.key || (f && f.key === o.key)
                              ? ""
                              : ("" + o.key).replace(M, "$&/") + "/") +
                            t),
                          (o = {
                            $$typeof: n,
                            type: l.type,
                            key: u,
                            ref: l.ref,
                            props: l.props,
                            _owner: l._owner,
                          })),
                        r.push(o)),
                    1
                  );
                if (((f = 0), (i = "" === i ? "." : i + ":"), x(t)))
                  for (var h = 0; h < t.length; h++) {
                    var m = i + T((d = t[h]), h);
                    f += e(d, r, s, m, o);
                  }
                else if (
                  "function" ==
                  typeof (m =
                    null === (c = t) || "object" != typeof c
                      ? null
                      : "function" ==
                        typeof (c = (p && c[p]) || c["@@iterator"])
                      ? c
                      : null)
                )
                  for (t = m.call(t), h = 0; !(d = t.next()).done; )
                    (m = i + T((d = d.value), h++)), (f += e(d, r, s, m, o));
                else if ("object" === d)
                  throw Error(
                    "Objects are not valid as a React child (found: " +
                      ("[object Object]" === (r = String(t))
                        ? "object with keys {" + Object.keys(t).join(", ") + "}"
                        : r) +
                      "). If you meant to render a collection of children, use an array instead."
                  );
                return f;
              })(e, s, "", "", function (e) {
                return t.call(r, e, i++);
              }),
              s
            );
          }
          function P(e) {
            if (-1 === e._status) {
              var t = e._result;
              (t = t()).then(
                function (t) {
                  (0 === e._status || -1 === e._status) &&
                    ((e._status = 1), (e._result = t));
                },
                function (t) {
                  (0 === e._status || -1 === e._status) &&
                    ((e._status = 2), (e._result = t));
                }
              ),
                -1 === e._status && ((e._status = 0), (e._result = t));
            }
            if (1 === e._status) return e._result.default;
            throw e._result;
          }
          var R = { current: null },
            N = { transition: null };
          (r.Children = {
            map: I,
            forEach: function (e, t, r) {
              I(
                e,
                function () {
                  t.apply(this, arguments);
                },
                r
              );
            },
            count: function (e) {
              var t = 0;
              return (
                I(e, function () {
                  t++;
                }),
                t
              );
            },
            toArray: function (e) {
              return (
                I(e, function (e) {
                  return e;
                }) || []
              );
            },
            only: function (e) {
              if (!C(e))
                throw Error(
                  "React.Children.only expected to receive a single React element child."
                );
              return e;
            },
          }),
            (r.Component = v),
            (r.Fragment = s),
            (r.Profiler = o),
            (r.PureComponent = _),
            (r.StrictMode = i),
            (r.Suspense = d),
            (r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = {
              ReactCurrentDispatcher: R,
              ReactCurrentBatchConfig: N,
              ReactCurrentOwner: k,
            }),
            (r.cloneElement = function (e, t, r) {
              if (null == e)
                throw Error(
                  "React.cloneElement(...): The argument must be a React element, but you passed " +
                    e +
                    "."
                );
              var a = y({}, e.props),
                s = e.key,
                i = e.ref,
                o = e._owner;
              if (null != t) {
                if (
                  (void 0 !== t.ref && ((i = t.ref), (o = k.current)),
                  void 0 !== t.key && (s = "" + t.key),
                  e.type && e.type.defaultProps)
                )
                  var l = e.type.defaultProps;
                for (u in t)
                  S.call(t, u) &&
                    !E.hasOwnProperty(u) &&
                    (a[u] = void 0 === t[u] && void 0 !== l ? l[u] : t[u]);
              }
              var u = arguments.length - 2;
              if (1 === u) a.children = r;
              else if (1 < u) {
                l = Array(u);
                for (var c = 0; c < u; c++) l[c] = arguments[c + 2];
                a.children = l;
              }
              return {
                $$typeof: n,
                type: e.type,
                key: s,
                ref: i,
                props: a,
                _owner: o,
              };
            }),
            (r.createContext = function (e) {
              return (
                ((e = {
                  $$typeof: u,
                  _currentValue: e,
                  _currentValue2: e,
                  _threadCount: 0,
                  Provider: null,
                  Consumer: null,
                  _defaultValue: null,
                  _globalName: null,
                }).Provider = { $$typeof: l, _context: e }),
                (e.Consumer = e)
              );
            }),
            (r.createElement = j),
            (r.createFactory = function (e) {
              var t = j.bind(null, e);
              return (t.type = e), t;
            }),
            (r.createRef = function () {
              return { current: null };
            }),
            (r.forwardRef = function (e) {
              return { $$typeof: c, render: e };
            }),
            (r.isValidElement = C),
            (r.lazy = function (e) {
              return {
                $$typeof: h,
                _payload: { _status: -1, _result: e },
                _init: P,
              };
            }),
            (r.memo = function (e, t) {
              return { $$typeof: f, type: e, compare: void 0 === t ? null : t };
            }),
            (r.startTransition = function (e) {
              var t = N.transition;
              N.transition = {};
              try {
                e();
              } finally {
                N.transition = t;
              }
            }),
            (r.unstable_act = function () {
              throw Error(
                "act(...) is not supported in production builds of React."
              );
            }),
            (r.useCallback = function (e, t) {
              return R.current.useCallback(e, t);
            }),
            (r.useContext = function (e) {
              return R.current.useContext(e);
            }),
            (r.useDebugValue = function () {}),
            (r.useDeferredValue = function (e) {
              return R.current.useDeferredValue(e);
            }),
            (r.useEffect = function (e, t) {
              return R.current.useEffect(e, t);
            }),
            (r.useId = function () {
              return R.current.useId();
            }),
            (r.useImperativeHandle = function (e, t, r) {
              return R.current.useImperativeHandle(e, t, r);
            }),
            (r.useInsertionEffect = function (e, t) {
              return R.current.useInsertionEffect(e, t);
            }),
            (r.useLayoutEffect = function (e, t) {
              return R.current.useLayoutEffect(e, t);
            }),
            (r.useMemo = function (e, t) {
              return R.current.useMemo(e, t);
            }),
            (r.useReducer = function (e, t, r) {
              return R.current.useReducer(e, t, r);
            }),
            (r.useRef = function (e) {
              return R.current.useRef(e);
            }),
            (r.useState = function (e) {
              return R.current.useState(e);
            }),
            (r.useSyncExternalStore = function (e, t, r) {
              return R.current.useSyncExternalStore(e, t, r);
            }),
            (r.useTransition = function () {
              return R.current.useTransition();
            }),
            (r.version = "18.2.0");
        },
        {},
      ],
      d6ME5: [
        function (e, t, r) {
          var n = e("@parcel/transformer-js/src/esmodule-helpers.js");
          n.defineInteropFlag(r),
            n.export(r, "xueqiuQueryFn", () => c),
            n.export(r, "useXueqiuQuery", () => d),
            n.export(r, "xueqiuFetch", () => f),
            n.export(r, "setXueqiuQueryData", () => h),
            n.export(r, "useXueqiuMutation", () => p);
          var a = e("@tanstack/react-query"),
            s = e("../background/handlers/query-handlers"),
            i = e("~storage/keys"),
            o = e("~services/query-client"),
            l = e("~utils");
          async function u(e) {
            if (
              e &&
              "object" == typeof e &&
              e.error_code &&
              0 !== e.error_code
            ) {
              ("400016" === e.error_code || 400016 === e.error_code) &&
                (await (0, l.sessionStorage).set(
                  i.StorageKeys.NEED_REFRESH_XUEQIU,
                  !0
                ));
              let t = Error(
                `API Error: ${e.error_description || "Unknown error"}`
              );
              throw ((t.response = e), t);
            }
          }
          let c = async (e, t) => {
            if ("string" != typeof e) throw Error("Invalid handler key type");
            let r = s.queryHandlers[e];
            if (!r) throw Error(`No handler found for query: ${e}`);
            try {
              let e = await r(t);
              return await u(e), e;
            } catch (e) {
              throw (e?.response?.error_code, e);
            }
          };
          function d(e, t, r) {
            let n =
              "function" == typeof r?.staleTime
                ? r.staleTime({})
                : r?.staleTime;
            (!n || n < 5e3) && (n = 5e3);
            let s = r?.gcTime <= n ? r?.gcTime : n,
              i = (0, a.useQuery)(
                {
                  queryKey: e,
                  queryFn: async () => {
                    let r = e[0];
                    return await c(r, t);
                  },
                  ...r,
                  staleTime: n,
                  gcTime: s,
                },
                o.queryClient
              );
            return i;
          }
          async function f(e, t, r) {
            return await (0, o.queryClient).fetchQuery({
              queryKey: e,
              queryFn: async () => {
                let r = e[0];
                return await c(r, t);
              },
              ...r,
            });
          }
          function h(e, t, r) {
            (0, o.queryClient).setQueryData(e, t, r),
              (0, o.persister).persistQueryByKey(e, o.queryClient);
          }
          function p(e, t) {
            let r = (0, a.useMutation)(
              { mutationFn: async (t) => await c(e, t), ...t },
              o.queryClient
            );
            return r;
          }
        },
        {
          "@tanstack/react-query": "7JJ8q",
          "../background/handlers/query-handlers": "6j5n1",
          "~storage/keys": "6jPs1",
          "~services/query-client": "941l3",
          "~utils": "5a0s7",
          "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl",
        },
      ],
      "7JJ8q": [
        function (e, t, r) {
          var n = e("@parcel/transformer-js/src/esmodule-helpers.js");
          n.defineInteropFlag(r),
            n.export(r, "HydrationBoundary", () => y.HydrationBoundary),
            n.export(r, "IsRestoringProvider", () => S.IsRestoringProvider),
            n.export(r, "QueryClientContext", () => m.QueryClientContext),
            n.export(r, "QueryClientProvider", () => m.QueryClientProvider),
            n.export(
              r,
              "QueryErrorResetBoundary",
              () => g.QueryErrorResetBoundary
            ),
            n.export(r, "infiniteQueryOptions", () => p.infiniteQueryOptions),
            n.export(r, "mutationOptions", () => w.mutationOptions),
            n.export(r, "queryOptions", () => h.queryOptions),
            n.export(r, "useInfiniteQuery", () => x.useInfiniteQuery),
            n.export(r, "useIsFetching", () => v.useIsFetching),
            n.export(r, "useIsMutating", () => b.useIsMutating),
            n.export(r, "useIsRestoring", () => S.useIsRestoring),
            n.export(r, "useMutation", () => _.useMutation),
            n.export(r, "useMutationState", () => b.useMutationState),
            n.export(
              r,
              "usePrefetchInfiniteQuery",
              () => f.usePrefetchInfiniteQuery
            ),
            n.export(r, "usePrefetchQuery", () => d.usePrefetchQuery),
            n.export(r, "useQueries", () => i.useQueries),
            n.export(r, "useQuery", () => o.useQuery),
            n.export(r, "useQueryClient", () => m.useQueryClient),
            n.export(
              r,
              "useQueryErrorResetBoundary",
              () => g.useQueryErrorResetBoundary
            ),
            n.export(
              r,
              "useSuspenseInfiniteQuery",
              () => u.useSuspenseInfiniteQuery
            ),
            n.export(r, "useSuspenseQueries", () => c.useSuspenseQueries),
            n.export(r, "useSuspenseQuery", () => l.useSuspenseQuery);
          var a = e("@tanstack/query-core");
          n.exportAll(a, r);
          var s = e("./types.js");
          n.exportAll(s, r);
          var i = e("./useQueries.js"),
            o = e("./useQuery.js"),
            l = e("./useSuspenseQuery.js"),
            u = e("./useSuspenseInfiniteQuery.js"),
            c = e("./useSuspenseQueries.js"),
            d = e("./usePrefetchQuery.js"),
            f = e("./usePrefetchInfiniteQuery.js"),
            h = e("./queryOptions.js"),
            p = e("./infiniteQueryOptions.js"),
            m = e("./QueryClientProvider.js"),
            y = e("./HydrationBoundary.js"),
            g = e("./QueryErrorResetBoundary.js"),
            v = e("./useIsFetching.js"),
            b = e("./useMutationState.js"),
            _ = e("./useMutation.js"),
            w = e("./mutationOptions.js"),
            x = e("./useInfiniteQuery.js"),
            S = e("./IsRestoringProvider.js");
        },
        {
          "@tanstack/query-core": !1,
          "./types.js": !1,
          "./useQueries.js": "kCMwc",
          "./useQuery.js": "gme6X",
          "./useSuspenseQuery.js": !1,
          "./useSuspenseInfiniteQuery.js": !1,
          "./useSuspenseQueries.js": !1,
          "./usePrefetchQuery.js": !1,
          "./usePrefetchInfiniteQuery.js": !1,
          "./queryOptions.js": !1,
          "./infiniteQueryOptions.js": !1,
          "./QueryClientProvider.js": "efkXA",
          "./HydrationBoundary.js": !1,
          "./QueryErrorResetBoundary.js": !1,
          "./useIsFetching.js": !1,
          "./useMutationState.js": !1,
          "./useMutation.js": "dvRni",
          "./mutationOptions.js": !1,
          "./useInfiniteQuery.js": "3HXw3",
          "./IsRestoringProvider.js": !1,
          "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl",
        },
      ],
      gPXYf: [
        function (e, t, r) {
          var n = e("@parcel/transformer-js/src/esmodule-helpers.js");
          n.defineInteropFlag(r),
            n.export(r, "CancelledError", () => m.CancelledError),
            n.export(r, "InfiniteQueryObserver", () => i.InfiniteQueryObserver),
            n.export(r, "Mutation", () => b.Mutation),
            n.export(r, "MutationCache", () => o.MutationCache),
            n.export(r, "MutationObserver", () => l.MutationObserver),
            n.export(r, "QueriesObserver", () => d.QueriesObserver),
            n.export(r, "Query", () => _.Query),
            n.export(r, "QueryCache", () => f.QueryCache),
            n.export(r, "QueryClient", () => h.QueryClient),
            n.export(r, "QueryObserver", () => p.QueryObserver),
            n.export(r, "defaultScheduler", () => u.defaultScheduler),
            n.export(
              r,
              "defaultShouldDehydrateMutation",
              () => s.defaultShouldDehydrateMutation
            ),
            n.export(
              r,
              "defaultShouldDehydrateQuery",
              () => s.defaultShouldDehydrateQuery
            ),
            n.export(r, "dehydrate", () => s.dehydrate),
            n.export(r, "experimental_streamedQuery", () => v.streamedQuery),
            n.export(r, "focusManager", () => a.focusManager),
            n.export(r, "hashKey", () => g.hashKey),
            n.export(r, "hydrate", () => s.hydrate),
            n.export(r, "isCancelledError", () => m.isCancelledError),
            n.export(r, "isServer", () => g.isServer),
            n.export(r, "keepPreviousData", () => g.keepPreviousData),
            n.export(r, "matchMutation", () => g.matchMutation),
            n.export(r, "matchQuery", () => g.matchQuery),
            n.export(r, "noop", () => g.noop),
            n.export(r, "notifyManager", () => u.notifyManager),
            n.export(r, "onlineManager", () => c.onlineManager),
            n.export(r, "partialMatchKey", () => g.partialMatchKey),
            n.export(r, "replaceEqualDeep", () => g.replaceEqualDeep),
            n.export(r, "shouldThrowError", () => g.shouldThrowError),
            n.export(r, "skipToken", () => g.skipToken),
            n.export(r, "timeoutManager", () => y.timeoutManager),
            e("./chunk-PXG64RU4.js");
          var a = e("./focusManager.js"),
            s = e("./hydration.js"),
            i = e("./infiniteQueryObserver.js"),
            o = e("./mutationCache.js"),
            l = e("./mutationObserver.js"),
            u = e("./notifyManager.js"),
            c = e("./onlineManager.js"),
            d = e("./queriesObserver.js"),
            f = e("./queryCache.js"),
            h = e("./queryClient.js"),
            p = e("./queryObserver.js"),
            m = e("./retryer.js"),
            y = e("./timeoutManager.js"),
            g = e("./utils.js"),
            v = e("./streamedQuery.js"),
            b = e("./mutation.js"),
            _ = e("./query.js"),
            w = e("./types.js");
          n.exportAll(w, r);
        },
        {
          "./chunk-PXG64RU4.js": "1XBce",
          "./focusManager.js": !1,
          "./hydration.js": !1,
          "./infiniteQueryObserver.js": "ajzsc",
          "./mutationCache.js": !1,
          "./mutationObserver.js": "lvcar",
          "./notifyManager.js": "7Szjc",
          "./onlineManager.js": !1,
          "./queriesObserver.js": "ibXdU",
          "./queryCache.js": !1,
          "./queryClient.js": "kktev",
          "./queryObserver.js": "a8CcY",
          "./retryer.js": !1,
          "./timeoutManager.js": !1,
          "./utils.js": "i1o97",
          "./streamedQuery.js": !1,
          "./mutation.js": !1,
          "./query.js": !1,
          "./types.js": !1,
          "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl",
        },
      ],
      "1XBce": [
        function (e, t, r) {
          var n = e("@parcel/transformer-js/src/esmodule-helpers.js");
          n.defineInteropFlag(r),
            n.export(r, "__privateGet", () => i),
            n.export(r, "__privateAdd", () => o),
            n.export(r, "__privateSet", () => l),
            n.export(r, "__privateMethod", () => u),
            n.export(r, "__privateWrapper", () => c);
          var a = (e) => {
              throw TypeError(e);
            },
            s = (e, t, r) => t.has(e) || a("Cannot " + r),
            i = (e, t, r) => (
              s(e, t, "read from private field"), r ? r.call(e) : t.get(e)
            ),
            o = (e, t, r) =>
              t.has(e)
                ? a("Cannot add the same private member more than once")
                : t instanceof WeakSet
                ? t.add(e)
                : t.set(e, r),
            l = (e, t, r, n) => (
              s(e, t, "write to private field"),
              n ? n.call(e, r) : t.set(e, r),
              r
            ),
            u = (e, t, r) => (s(e, t, "access private method"), r),
            c = (e, t, r, n) => ({
              set _(value) {
                l(e, t, value, r);
              },
              get _() {
                return i(e, t, n);
              },
            });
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
      KTeCs: [
        function (e, t, r) {
          var n,
            a,
            s,
            i = e("@parcel/transformer-js/src/esmodule-helpers.js");
          i.defineInteropFlag(r),
            i.export(r, "FocusManager", () => c),
            i.export(r, "focusManager", () => d);
          var o = e("./chunk-PXG64RU4.js"),
            l = e("./subscribable.js"),
            u = e("./utils.js"),
            c = class extends l.Subscribable {
              constructor() {
                super(),
                  (0, o.__privateAdd)(this, n),
                  (0, o.__privateAdd)(this, a),
                  (0, o.__privateAdd)(this, s),
                  (0, o.__privateSet)(this, s, (e) => {
                    if (!u.isServer && window.addEventListener) {
                      let t = () => e();
                      return (
                        window.addEventListener("visibilitychange", t, !1),
                        () => {
                          window.removeEventListener("visibilitychange", t);
                        }
                      );
                    }
                  });
              }
              onSubscribe() {
                (0, o.__privateGet)(this, a) ||
                  this.setEventListener((0, o.__privateGet)(this, s));
              }
              onUnsubscribe() {
                var e;
                this.hasListeners() ||
                  (null == (e = (0, o.__privateGet)(this, a)) || e.call(this),
                  (0, o.__privateSet)(this, a, void 0));
              }
              setEventListener(e) {
                var t;
                (0, o.__privateSet)(this, s, e),
                  null == (t = (0, o.__privateGet)(this, a)) || t.call(this),
                  (0, o.__privateSet)(
                    this,
                    a,
                    e((e) => {
                      "boolean" == typeof e
                        ? this.setFocused(e)
                        : this.onFocus();
                    })
                  );
              }
              setFocused(e) {
                let t = (0, o.__privateGet)(this, n) !== e;
                t && ((0, o.__privateSet)(this, n, e), this.onFocus());
              }
              onFocus() {
                let e = this.isFocused();
                this.listeners.forEach((t) => {
                  t(e);
                });
              }
              isFocused() {
                var e;
                return "boolean" == typeof (0, o.__privateGet)(this, n)
                  ? (0, o.__privateGet)(this, n)
                  : (null == (e = globalThis.document)
                      ? void 0
                      : e.visibilityState) !== "hidden";
              }
            };
          (n = new WeakMap()), (a = new WeakMap()), (s = new WeakMap());
          var d = new c();
        },
        {
          "./chunk-PXG64RU4.js": "1XBce",
          "./subscribable.js": "lKpgm",
          "./utils.js": "i1o97",
          "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl",
        },
      ],
      lKpgm: [
        function (e, t, r) {
          var n = e("@parcel/transformer-js/src/esmodule-helpers.js");
          n.defineInteropFlag(r),
            n.export(r, "Subscribable", () => a),
            e("./chunk-PXG64RU4.js");
          var a = class {
            constructor() {
              (this.listeners = new Set()),
                (this.subscribe = this.subscribe.bind(this));
            }
            subscribe(e) {
              return (
                this.listeners.add(e),
                this.onSubscribe(),
                () => {
                  this.listeners.delete(e), this.onUnsubscribe();
                }
              );
            }
            hasListeners() {
              return this.listeners.size > 0;
            }
            onSubscribe() {}
            onUnsubscribe() {}
          };
        },
        {
          "./chunk-PXG64RU4.js": "1XBce",
          "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl",
        },
      ],
      i1o97: [
        function (e, t, r) {
          var n = e("@parcel/transformer-js/src/esmodule-helpers.js");
          n.defineInteropFlag(r),
            n.export(r, "addToEnd", () => j),
            n.export(r, "addToStart", () => C),
            n.export(r, "ensureQueryFn", () => T),
            n.export(r, "functionalUpdate", () => o),
            n.export(r, "hashKey", () => m),
            n.export(r, "hashQueryKeyByOptions", () => p),
            n.export(r, "isPlainArray", () => _),
            n.export(r, "isPlainObject", () => w),
            n.export(r, "isServer", () => s),
            n.export(r, "isValidTimeout", () => l),
            n.export(r, "keepPreviousData", () => E),
            n.export(r, "matchMutation", () => h),
            n.export(r, "matchQuery", () => f),
            n.export(r, "noop", () => i),
            n.export(r, "partialMatchKey", () => y),
            n.export(r, "replaceData", () => k),
            n.export(r, "replaceEqualDeep", () => v),
            n.export(r, "resolveEnabled", () => d),
            n.export(r, "resolveStaleTime", () => c),
            n.export(r, "shallowEqualObjects", () => b),
            n.export(r, "shouldThrowError", () => I),
            n.export(r, "skipToken", () => M),
            n.export(r, "sleep", () => S),
            n.export(r, "timeUntilStale", () => u),
            e("./chunk-PXG64RU4.js");
          var a = e("./timeoutManager.js"),
            s = "undefined" == typeof window || "Deno" in globalThis;
          function i() {}
          function o(e, t) {
            return "function" == typeof e ? e(t) : e;
          }
          function l(e) {
            return "number" == typeof e && e >= 0 && e !== 1 / 0;
          }
          function u(e, t) {
            return Math.max(e + (t || 0) - Date.now(), 0);
          }
          function c(e, t) {
            return "function" == typeof e ? e(t) : e;
          }
          function d(e, t) {
            return "function" == typeof e ? e(t) : e;
          }
          function f(e, t) {
            let {
              type: r = "all",
              exact: n,
              fetchStatus: a,
              predicate: s,
              queryKey: i,
              stale: o,
            } = e;
            if (i) {
              if (n) {
                if (t.queryHash !== p(i, t.options)) return !1;
              } else if (!y(t.queryKey, i)) return !1;
            }
            if ("all" !== r) {
              let e = t.isActive();
              if (("active" === r && !e) || ("inactive" === r && e)) return !1;
            }
            return (
              ("boolean" != typeof o || t.isStale() === o) &&
              (!a || a === t.state.fetchStatus) &&
              (!s || !!s(t))
            );
          }
          function h(e, t) {
            let { exact: r, status: n, predicate: a, mutationKey: s } = e;
            if (s) {
              if (!t.options.mutationKey) return !1;
              if (r) {
                if (m(t.options.mutationKey) !== m(s)) return !1;
              } else if (!y(t.options.mutationKey, s)) return !1;
            }
            return (!n || t.state.status === n) && (!a || !!a(t));
          }
          function p(e, t) {
            let r = (null == t ? void 0 : t.queryKeyHashFn) || m;
            return r(e);
          }
          function m(e) {
            return JSON.stringify(e, (e, t) =>
              w(t)
                ? Object.keys(t)
                    .sort()
                    .reduce((e, r) => ((e[r] = t[r]), e), {})
                : t
            );
          }
          function y(e, t) {
            return (
              e === t ||
              (typeof e == typeof t &&
                !!e &&
                !!t &&
                "object" == typeof e &&
                "object" == typeof t &&
                Object.keys(t).every((r) => y(e[r], t[r])))
            );
          }
          var g = Object.prototype.hasOwnProperty;
          function v(e, t) {
            if (e === t) return e;
            let r = _(e) && _(t);
            if (!r && !(w(e) && w(t))) return t;
            let n = r ? e : Object.keys(e),
              a = n.length,
              s = r ? t : Object.keys(t),
              i = s.length,
              o = r ? Array(i) : {},
              l = 0;
            for (let n = 0; n < i; n++) {
              let i = r ? n : s[n],
                u = e[i],
                c = t[i];
              if (u === c) {
                (o[i] = u), (r ? n < a : g.call(e, i)) && l++;
                continue;
              }
              if (
                null === u ||
                null === c ||
                "object" != typeof u ||
                "object" != typeof c
              ) {
                o[i] = c;
                continue;
              }
              let d = v(u, c);
              (o[i] = d), d === u && l++;
            }
            return a === i && l === a ? e : o;
          }
          function b(e, t) {
            if (!t || Object.keys(e).length !== Object.keys(t).length)
              return !1;
            for (let r in e) if (e[r] !== t[r]) return !1;
            return !0;
          }
          function _(e) {
            return Array.isArray(e) && e.length === Object.keys(e).length;
          }
          function w(e) {
            if (!x(e)) return !1;
            let t = e.constructor;
            if (void 0 === t) return !0;
            let r = t.prototype;
            return (
              !!(x(r) && r.hasOwnProperty("isPrototypeOf")) &&
              Object.getPrototypeOf(e) === Object.prototype
            );
          }
          function x(e) {
            return "[object Object]" === Object.prototype.toString.call(e);
          }
          function S(e) {
            return new Promise((t) => {
              (0, a.timeoutManager).setTimeout(t, e);
            });
          }
          function k(e, t, r) {
            return "function" == typeof r.structuralSharing
              ? r.structuralSharing(e, t)
              : !1 !== r.structuralSharing
              ? v(e, t)
              : t;
          }
          function E(e) {
            return e;
          }
          function j(e, t, r = 0) {
            let n = [...e, t];
            return r && n.length > r ? n.slice(1) : n;
          }
          function C(e, t, r = 0) {
            let n = [t, ...e];
            return r && n.length > r ? n.slice(0, -1) : n;
          }
          var M = Symbol();
          function T(e, t) {
            return !e.queryFn && (null == t ? void 0 : t.initialPromise)
              ? () => t.initialPromise
              : e.queryFn && e.queryFn !== M
              ? e.queryFn
              : () =>
                  Promise.reject(Error(`Missing queryFn: '${e.queryHash}'`));
          }
          function I(e, t) {
            return "function" == typeof e ? e(...t) : !!e;
          }
        },
        {
          "./chunk-PXG64RU4.js": "1XBce",
          "./timeoutManager.js": "6G2jr",
          "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl",
        },
      ],
      "6G2jr": [
        function (e, t, r) {
          var n,
            a,
            s = e("@parcel/transformer-js/src/esmodule-helpers.js");
          s.defineInteropFlag(r),
            s.export(r, "TimeoutManager", () => l),
            s.export(r, "defaultTimeoutProvider", () => o),
            s.export(r, "systemSetTimeoutZero", () => c),
            s.export(r, "timeoutManager", () => u);
          var i = e("./chunk-PXG64RU4.js"),
            o = {
              setTimeout: (e, t) => setTimeout(e, t),
              clearTimeout: (e) => clearTimeout(e),
              setInterval: (e, t) => setInterval(e, t),
              clearInterval: (e) => clearInterval(e),
            },
            l = class {
              constructor() {
                (0, i.__privateAdd)(this, n, o),
                  (0, i.__privateAdd)(this, a, !1);
              }
              setTimeoutProvider(e) {
                (0, i.__privateSet)(this, n, e);
              }
              setTimeout(e, t) {
                return (0, i.__privateGet)(this, n).setTimeout(e, t);
              }
              clearTimeout(e) {
                (0, i.__privateGet)(this, n).clearTimeout(e);
              }
              setInterval(e, t) {
                return (0, i.__privateGet)(this, n).setInterval(e, t);
              }
              clearInterval(e) {
                (0, i.__privateGet)(this, n).clearInterval(e);
              }
            };
          (n = new WeakMap()), (a = new WeakMap());
          var u = new l();
          function c(e) {
            setTimeout(e, 0);
          }
        },
        {
          "./chunk-PXG64RU4.js": "1XBce",
          "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl",
        },
      ],
      ajzsc: [
        function (e, t, r) {
          var n = e("@parcel/transformer-js/src/esmodule-helpers.js");
          n.defineInteropFlag(r),
            n.export(r, "InfiniteQueryObserver", () => i),
            e("./chunk-PXG64RU4.js");
          var a = e("./queryObserver.js"),
            s = e("./infiniteQueryBehavior.js"),
            i = class extends a.QueryObserver {
              constructor(e, t) {
                super(e, t);
              }
              bindMethods() {
                super.bindMethods(),
                  (this.fetchNextPage = this.fetchNextPage.bind(this)),
                  (this.fetchPreviousPage = this.fetchPreviousPage.bind(this));
              }
              setOptions(e) {
                super.setOptions({
                  ...e,
                  behavior: (0, s.infiniteQueryBehavior)(),
                });
              }
              getOptimisticResult(e) {
                return (
                  (e.behavior = (0, s.infiniteQueryBehavior)()),
                  super.getOptimisticResult(e)
                );
              }
              fetchNextPage(e) {
                return this.fetch({
                  ...e,
                  meta: { fetchMore: { direction: "forward" } },
                });
              }
              fetchPreviousPage(e) {
                return this.fetch({
                  ...e,
                  meta: { fetchMore: { direction: "backward" } },
                });
              }
              createResult(e, t) {
                var r, n;
                let { state: a } = e,
                  i = super.createResult(e, t),
                  {
                    isFetching: o,
                    isRefetching: l,
                    isError: u,
                    isRefetchError: c,
                  } = i,
                  d =
                    null ==
                    (n = null == (r = a.fetchMeta) ? void 0 : r.fetchMore)
                      ? void 0
                      : n.direction,
                  f = u && "forward" === d,
                  h = o && "forward" === d,
                  p = u && "backward" === d,
                  m = o && "backward" === d,
                  y = {
                    ...i,
                    fetchNextPage: this.fetchNextPage,
                    fetchPreviousPage: this.fetchPreviousPage,
                    hasNextPage: (0, s.hasNextPage)(t, a.data),
                    hasPreviousPage: (0, s.hasPreviousPage)(t, a.data),
                    isFetchNextPageError: f,
                    isFetchingNextPage: h,
                    isFetchPreviousPageError: p,
                    isFetchingPreviousPage: m,
                    isRefetchError: c && !f && !p,
                    isRefetching: l && !h && !m,
                  };
                return y;
              }
            };
        },
        {
          "./chunk-PXG64RU4.js": "1XBce",
          "./queryObserver.js": "a8CcY",
          "./infiniteQueryBehavior.js": "b8Wgk",
          "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl",
        },
      ],
      a8CcY: [
        function (e, t, r) {
          var n,
            a,
            s,
            i,
            o,
            l,
            u,
            c,
            d,
            f,
            h,
            p,
            m,
            y,
            g,
            v,
            b,
            _,
            w,
            x,
            S,
            k,
            E,
            j,
            C,
            M = e("@parcel/transformer-js/src/esmodule-helpers.js");
          M.defineInteropFlag(r), M.export(r, "QueryObserver", () => F);
          var T = e("./chunk-PXG64RU4.js"),
            I = e("./focusManager.js"),
            P = e("./notifyManager.js"),
            R = e("./query.js"),
            N = e("./subscribable.js"),
            A = e("./thenable.js"),
            O = e("./utils.js"),
            G = e("./timeoutManager.js"),
            F = class extends N.Subscribable {
              constructor(e, t) {
                super(),
                  (this.options = t),
                  (0, T.__privateAdd)(this, v),
                  (0, T.__privateAdd)(this, n),
                  (0, T.__privateAdd)(this, a),
                  (0, T.__privateAdd)(this, s),
                  (0, T.__privateAdd)(this, i),
                  (0, T.__privateAdd)(this, o),
                  (0, T.__privateAdd)(this, l),
                  (0, T.__privateAdd)(this, u),
                  (0, T.__privateAdd)(this, c),
                  (0, T.__privateAdd)(this, d),
                  (0, T.__privateAdd)(this, f),
                  (0, T.__privateAdd)(this, h),
                  (0, T.__privateAdd)(this, p),
                  (0, T.__privateAdd)(this, m),
                  (0, T.__privateAdd)(this, y),
                  (0, T.__privateAdd)(this, g, new Set()),
                  (0, T.__privateSet)(this, n, e),
                  (0, T.__privateSet)(this, c, null),
                  (0, T.__privateSet)(this, u, (0, A.pendingThenable)()),
                  this.bindMethods(),
                  this.setOptions(t);
              }
              bindMethods() {
                this.refetch = this.refetch.bind(this);
              }
              onSubscribe() {
                1 === this.listeners.size &&
                  ((0, T.__privateGet)(this, a).addObserver(this),
                  L((0, T.__privateGet)(this, a), this.options)
                    ? (0, T.__privateMethod)(this, v, b).call(this)
                    : this.updateResult(),
                  (0, T.__privateMethod)(this, v, S).call(this));
              }
              onUnsubscribe() {
                this.hasListeners() || this.destroy();
              }
              shouldFetchOnReconnect() {
                return U(
                  (0, T.__privateGet)(this, a),
                  this.options,
                  this.options.refetchOnReconnect
                );
              }
              shouldFetchOnWindowFocus() {
                return U(
                  (0, T.__privateGet)(this, a),
                  this.options,
                  this.options.refetchOnWindowFocus
                );
              }
              destroy() {
                (this.listeners = new Set()),
                  (0, T.__privateMethod)(this, v, k).call(this),
                  (0, T.__privateMethod)(this, v, E).call(this),
                  (0, T.__privateGet)(this, a).removeObserver(this);
              }
              setOptions(e) {
                let t = this.options,
                  r = (0, T.__privateGet)(this, a);
                if (
                  ((this.options = (0, T.__privateGet)(
                    this,
                    n
                  ).defaultQueryOptions(e)),
                  void 0 !== this.options.enabled &&
                    "boolean" != typeof this.options.enabled &&
                    "function" != typeof this.options.enabled &&
                    "boolean" !=
                      typeof (0, O.resolveEnabled)(
                        this.options.enabled,
                        (0, T.__privateGet)(this, a)
                      ))
                )
                  throw Error(
                    "Expected enabled to be a boolean or a callback that returns a boolean"
                  );
                (0, T.__privateMethod)(this, v, j).call(this),
                  (0, T.__privateGet)(this, a).setOptions(this.options),
                  t._defaulted &&
                    !(0, O.shallowEqualObjects)(this.options, t) &&
                    (0, T.__privateGet)(this, n)
                      .getQueryCache()
                      .notify({
                        type: "observerOptionsUpdated",
                        query: (0, T.__privateGet)(this, a),
                        observer: this,
                      });
                let s = this.hasListeners();
                s &&
                  q((0, T.__privateGet)(this, a), r, this.options, t) &&
                  (0, T.__privateMethod)(this, v, b).call(this),
                  this.updateResult(),
                  s &&
                    ((0, T.__privateGet)(this, a) !== r ||
                      (0, O.resolveEnabled)(
                        this.options.enabled,
                        (0, T.__privateGet)(this, a)
                      ) !==
                        (0, O.resolveEnabled)(
                          t.enabled,
                          (0, T.__privateGet)(this, a)
                        ) ||
                      (0, O.resolveStaleTime)(
                        this.options.staleTime,
                        (0, T.__privateGet)(this, a)
                      ) !==
                        (0, O.resolveStaleTime)(
                          t.staleTime,
                          (0, T.__privateGet)(this, a)
                        )) &&
                    (0, T.__privateMethod)(this, v, _).call(this);
                let i = (0, T.__privateMethod)(this, v, w).call(this);
                s &&
                  ((0, T.__privateGet)(this, a) !== r ||
                    (0, O.resolveEnabled)(
                      this.options.enabled,
                      (0, T.__privateGet)(this, a)
                    ) !==
                      (0, O.resolveEnabled)(
                        t.enabled,
                        (0, T.__privateGet)(this, a)
                      ) ||
                    i !== (0, T.__privateGet)(this, y)) &&
                  (0, T.__privateMethod)(this, v, x).call(this, i);
              }
              getOptimisticResult(e) {
                let t = (0, T.__privateGet)(this, n)
                    .getQueryCache()
                    .build((0, T.__privateGet)(this, n), e),
                  r = this.createResult(t, e);
                return (
                  (0, O.shallowEqualObjects)(this.getCurrentResult(), r) ||
                    ((0, T.__privateSet)(this, i, r),
                    (0, T.__privateSet)(this, l, this.options),
                    (0, T.__privateSet)(
                      this,
                      o,
                      (0, T.__privateGet)(this, a).state
                    )),
                  r
                );
              }
              getCurrentResult() {
                return (0, T.__privateGet)(this, i);
              }
              trackResult(e, t) {
                return new Proxy(e, {
                  get: (e, r) => (
                    this.trackProp(r),
                    null == t || t(r),
                    "promise" !== r ||
                      this.options.experimental_prefetchInRender ||
                      "pending" !== (0, T.__privateGet)(this, u).status ||
                      (0, T.__privateGet)(this, u).reject(
                        Error(
                          "experimental_prefetchInRender feature flag is not enabled"
                        )
                      ),
                    Reflect.get(e, r)
                  ),
                });
              }
              trackProp(e) {
                (0, T.__privateGet)(this, g).add(e);
              }
              getCurrentQuery() {
                return (0, T.__privateGet)(this, a);
              }
              refetch({ ...e } = {}) {
                return this.fetch({ ...e });
              }
              fetchOptimistic(e) {
                let t = (0, T.__privateGet)(this, n).defaultQueryOptions(e),
                  r = (0, T.__privateGet)(this, n)
                    .getQueryCache()
                    .build((0, T.__privateGet)(this, n), t);
                return r.fetch().then(() => this.createResult(r, t));
              }
              fetch(e) {
                return (0, T.__privateMethod)(this, v, b)
                  .call(this, { ...e, cancelRefetch: e.cancelRefetch ?? !0 })
                  .then(
                    () => (this.updateResult(), (0, T.__privateGet)(this, i))
                  );
              }
              createResult(e, t) {
                var r;
                let n;
                let p = (0, T.__privateGet)(this, a),
                  m = this.options,
                  y = (0, T.__privateGet)(this, i),
                  g = (0, T.__privateGet)(this, o),
                  v = (0, T.__privateGet)(this, l),
                  b = e !== p,
                  _ = b ? e.state : (0, T.__privateGet)(this, s),
                  { state: w } = e,
                  x = { ...w },
                  S = !1;
                if (t._optimisticResults) {
                  let r = this.hasListeners(),
                    n = !r && L(e, t),
                    a = r && q(e, p, t, m);
                  (n || a) &&
                    (x = { ...x, ...(0, R.fetchState)(w.data, e.options) }),
                    "isRestoring" === t._optimisticResults &&
                      (x.fetchStatus = "idle");
                }
                let { error: k, errorUpdatedAt: E, status: j } = x;
                n = x.data;
                let C = !1;
                if (
                  void 0 !== t.placeholderData &&
                  void 0 === n &&
                  "pending" === j
                ) {
                  let e;
                  (null == y ? void 0 : y.isPlaceholderData) &&
                  t.placeholderData === (null == v ? void 0 : v.placeholderData)
                    ? ((e = y.data), (C = !0))
                    : (e =
                        "function" == typeof t.placeholderData
                          ? t.placeholderData(
                              null == (r = (0, T.__privateGet)(this, h))
                                ? void 0
                                : r.state.data,
                              (0, T.__privateGet)(this, h)
                            )
                          : t.placeholderData),
                    void 0 !== e &&
                      ((j = "success"),
                      (n = (0, O.replaceData)(
                        null == y ? void 0 : y.data,
                        e,
                        t
                      )),
                      (S = !0));
                }
                if (t.select && void 0 !== n && !C) {
                  if (
                    y &&
                    n === (null == g ? void 0 : g.data) &&
                    t.select === (0, T.__privateGet)(this, d)
                  )
                    n = (0, T.__privateGet)(this, f);
                  else
                    try {
                      (0, T.__privateSet)(this, d, t.select),
                        (n = t.select(n)),
                        (n = (0, O.replaceData)(
                          null == y ? void 0 : y.data,
                          n,
                          t
                        )),
                        (0, T.__privateSet)(this, f, n),
                        (0, T.__privateSet)(this, c, null);
                    } catch (e) {
                      (0, T.__privateSet)(this, c, e);
                    }
                }
                (0, T.__privateGet)(this, c) &&
                  ((k = (0, T.__privateGet)(this, c)),
                  (n = (0, T.__privateGet)(this, f)),
                  (E = Date.now()),
                  (j = "error"));
                let M = "fetching" === x.fetchStatus,
                  I = "pending" === j,
                  P = "error" === j,
                  N = I && M,
                  G = void 0 !== n,
                  F = {
                    status: j,
                    fetchStatus: x.fetchStatus,
                    isPending: I,
                    isSuccess: "success" === j,
                    isError: P,
                    isInitialLoading: N,
                    isLoading: N,
                    data: n,
                    dataUpdatedAt: x.dataUpdatedAt,
                    error: k,
                    errorUpdatedAt: E,
                    failureCount: x.fetchFailureCount,
                    failureReason: x.fetchFailureReason,
                    errorUpdateCount: x.errorUpdateCount,
                    isFetched: x.dataUpdateCount > 0 || x.errorUpdateCount > 0,
                    isFetchedAfterMount:
                      x.dataUpdateCount > _.dataUpdateCount ||
                      x.errorUpdateCount > _.errorUpdateCount,
                    isFetching: M,
                    isRefetching: M && !I,
                    isLoadingError: P && !G,
                    isPaused: "paused" === x.fetchStatus,
                    isPlaceholderData: S,
                    isRefetchError: P && G,
                    isStale: D(e, t),
                    refetch: this.refetch,
                    promise: (0, T.__privateGet)(this, u),
                    isEnabled: !1 !== (0, O.resolveEnabled)(t.enabled, e),
                  };
                if (this.options.experimental_prefetchInRender) {
                  let t = (e) => {
                      "error" === F.status
                        ? e.reject(F.error)
                        : void 0 !== F.data && e.resolve(F.data);
                    },
                    r = () => {
                      let e = (0, T.__privateSet)(
                        this,
                        u,
                        (F.promise = (0, A.pendingThenable)())
                      );
                      t(e);
                    },
                    n = (0, T.__privateGet)(this, u);
                  switch (n.status) {
                    case "pending":
                      e.queryHash === p.queryHash && t(n);
                      break;
                    case "fulfilled":
                      ("error" === F.status || F.data !== n.value) && r();
                      break;
                    case "rejected":
                      ("error" !== F.status || F.error !== n.reason) && r();
                  }
                }
                return F;
              }
              updateResult() {
                let e = (0, T.__privateGet)(this, i),
                  t = this.createResult(
                    (0, T.__privateGet)(this, a),
                    this.options
                  );
                (0, T.__privateSet)(
                  this,
                  o,
                  (0, T.__privateGet)(this, a).state
                ),
                  (0, T.__privateSet)(this, l, this.options),
                  void 0 !== (0, T.__privateGet)(this, o).data &&
                    (0, T.__privateSet)(this, h, (0, T.__privateGet)(this, a)),
                  (0, O.shallowEqualObjects)(t, e) ||
                    ((0, T.__privateSet)(this, i, t),
                    (0, T.__privateMethod)(this, v, C).call(this, {
                      listeners: (() => {
                        if (!e) return !0;
                        let { notifyOnChangeProps: t } = this.options,
                          r = "function" == typeof t ? t() : t;
                        if (
                          "all" === r ||
                          (!r && !(0, T.__privateGet)(this, g).size)
                        )
                          return !0;
                        let n = new Set(r ?? (0, T.__privateGet)(this, g));
                        return (
                          this.options.throwOnError && n.add("error"),
                          Object.keys((0, T.__privateGet)(this, i)).some(
                            (t) => {
                              let r = (0, T.__privateGet)(this, i)[t] !== e[t];
                              return r && n.has(t);
                            }
                          )
                        );
                      })(),
                    }));
              }
              onQueryUpdate() {
                this.updateResult(),
                  this.hasListeners() &&
                    (0, T.__privateMethod)(this, v, S).call(this);
              }
            };
          function L(e, t) {
            return (
              (!1 !== (0, O.resolveEnabled)(t.enabled, e) &&
                void 0 === e.state.data &&
                !("error" === e.state.status && !1 === t.retryOnMount)) ||
              (void 0 !== e.state.data && U(e, t, t.refetchOnMount))
            );
          }
          function U(e, t, r) {
            if (
              !1 !== (0, O.resolveEnabled)(t.enabled, e) &&
              "static" !== (0, O.resolveStaleTime)(t.staleTime, e)
            ) {
              let n = "function" == typeof r ? r(e) : r;
              return "always" === n || (!1 !== n && D(e, t));
            }
            return !1;
          }
          function q(e, t, r, n) {
            return (
              (e !== t || !1 === (0, O.resolveEnabled)(n.enabled, e)) &&
              (!r.suspense || "error" !== e.state.status) &&
              D(e, r)
            );
          }
          function D(e, t) {
            return (
              !1 !== (0, O.resolveEnabled)(t.enabled, e) &&
              e.isStaleByTime((0, O.resolveStaleTime)(t.staleTime, e))
            );
          }
          (n = new WeakMap()),
            (a = new WeakMap()),
            (s = new WeakMap()),
            (i = new WeakMap()),
            (o = new WeakMap()),
            (l = new WeakMap()),
            (u = new WeakMap()),
            (c = new WeakMap()),
            (d = new WeakMap()),
            (f = new WeakMap()),
            (h = new WeakMap()),
            (p = new WeakMap()),
            (m = new WeakMap()),
            (y = new WeakMap()),
            (g = new WeakMap()),
            (v = new WeakSet()),
            (b = function (e) {
              (0, T.__privateMethod)(this, v, j).call(this);
              let t = (0, T.__privateGet)(this, a).fetch(this.options, e);
              return (
                (null == e ? void 0 : e.throwOnError) || (t = t.catch(O.noop)),
                t
              );
            }),
            (_ = function () {
              (0, T.__privateMethod)(this, v, k).call(this);
              let e = (0, O.resolveStaleTime)(
                this.options.staleTime,
                (0, T.__privateGet)(this, a)
              );
              if (
                O.isServer ||
                (0, T.__privateGet)(this, i).isStale ||
                !(0, O.isValidTimeout)(e)
              )
                return;
              let t = (0, O.timeUntilStale)(
                (0, T.__privateGet)(this, i).dataUpdatedAt,
                e
              );
              (0, T.__privateSet)(
                this,
                p,
                (0, G.timeoutManager).setTimeout(() => {
                  (0, T.__privateGet)(this, i).isStale || this.updateResult();
                }, t + 1)
              );
            }),
            (w = function () {
              return (
                ("function" == typeof this.options.refetchInterval
                  ? this.options.refetchInterval((0, T.__privateGet)(this, a))
                  : this.options.refetchInterval) ?? !1
              );
            }),
            (x = function (e) {
              (0, T.__privateMethod)(this, v, E).call(this),
                (0, T.__privateSet)(this, y, e),
                !O.isServer &&
                  !1 !==
                    (0, O.resolveEnabled)(
                      this.options.enabled,
                      (0, T.__privateGet)(this, a)
                    ) &&
                  (0, O.isValidTimeout)((0, T.__privateGet)(this, y)) &&
                  0 !== (0, T.__privateGet)(this, y) &&
                  (0, T.__privateSet)(
                    this,
                    m,
                    (0, G.timeoutManager).setInterval(() => {
                      (this.options.refetchIntervalInBackground ||
                        (0, I.focusManager).isFocused()) &&
                        (0, T.__privateMethod)(this, v, b).call(this);
                    }, (0, T.__privateGet)(this, y))
                  );
            }),
            (S = function () {
              (0, T.__privateMethod)(this, v, _).call(this),
                (0, T.__privateMethod)(this, v, x).call(
                  this,
                  (0, T.__privateMethod)(this, v, w).call(this)
                );
            }),
            (k = function () {
              (0, T.__privateGet)(this, p) &&
                ((0, G.timeoutManager).clearTimeout(
                  (0, T.__privateGet)(this, p)
                ),
                (0, T.__privateSet)(this, p, void 0));
            }),
            (E = function () {
              (0, T.__privateGet)(this, m) &&
                ((0, G.timeoutManager).clearInterval(
                  (0, T.__privateGet)(this, m)
                ),
                (0, T.__privateSet)(this, m, void 0));
            }),
            (j = function () {
              let e = (0, T.__privateGet)(this, n)
                .getQueryCache()
                .build((0, T.__privateGet)(this, n), this.options);
              if (e === (0, T.__privateGet)(this, a)) return;
              let t = (0, T.__privateGet)(this, a);
              (0, T.__privateSet)(this, a, e),
                (0, T.__privateSet)(this, s, e.state),
                this.hasListeners() &&
                  (null == t || t.removeObserver(this), e.addObserver(this));
            }),
            (C = function (e) {
              (0, P.notifyManager).batch(() => {
                e.listeners &&
                  this.listeners.forEach((e) => {
                    e((0, T.__privateGet)(this, i));
                  }),
                  (0, T.__privateGet)(this, n)
                    .getQueryCache()
                    .notify({
                      query: (0, T.__privateGet)(this, a),
                      type: "observerResultsUpdated",
                    });
              });
            });
        },
        {
          "./chunk-PXG64RU4.js": "1XBce",
          "./focusManager.js": "KTeCs",
          "./notifyManager.js": "7Szjc",
          "./query.js": "lKAnR",
          "./subscribable.js": "lKpgm",
          "./thenable.js": "5bMH0",
          "./utils.js": "i1o97",
          "./timeoutManager.js": "6G2jr",
          "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl",
        },
      ],
      "7Szjc": [
        function (e, t, r) {
          var n = e("@parcel/transformer-js/src/esmodule-helpers.js");
          n.defineInteropFlag(r),
            n.export(r, "createNotifyManager", () => s),
            n.export(r, "defaultScheduler", () => a),
            n.export(r, "notifyManager", () => i),
            e("./chunk-PXG64RU4.js");
          var a = e("./timeoutManager.js").systemSetTimeoutZero;
          function s() {
            let e = [],
              t = 0,
              r = (e) => {
                e();
              },
              n = (e) => {
                e();
              },
              s = a,
              i = (n) => {
                t
                  ? e.push(n)
                  : s(() => {
                      r(n);
                    });
              },
              o = () => {
                let t = e;
                (e = []),
                  t.length &&
                    s(() => {
                      n(() => {
                        t.forEach((e) => {
                          r(e);
                        });
                      });
                    });
              };
            return {
              batch: (e) => {
                let r;
                t++;
                try {
                  r = e();
                } finally {
                  --t || o();
                }
                return r;
              },
              batchCalls:
                (e) =>
                (...t) => {
                  i(() => {
                    e(...t);
                  });
                },
              schedule: i,
              setNotifyFunction: (e) => {
                r = e;
              },
              setBatchNotifyFunction: (e) => {
                n = e;
              },
              setScheduler: (e) => {
                s = e;
              },
            };
          }
          var i = s();
        },
        {
          "./chunk-PXG64RU4.js": "1XBce",
          "./timeoutManager.js": "6G2jr",
          "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl",
        },
      ],
      lKAnR: [
        function (e, t, r) {
          var n,
            a,
            s,
            i,
            o,
            l,
            u,
            c,
            d,
            f = e("@parcel/transformer-js/src/esmodule-helpers.js");
          f.defineInteropFlag(r),
            f.export(r, "Query", () => v),
            f.export(r, "fetchState", () => b);
          var h = e("./chunk-PXG64RU4.js"),
            p = e("./utils.js"),
            m = e("./notifyManager.js"),
            y = e("./retryer.js"),
            g = e("./removable.js"),
            v = class extends g.Removable {
              constructor(e) {
                super(),
                  (0, h.__privateAdd)(this, c),
                  (0, h.__privateAdd)(this, n),
                  (0, h.__privateAdd)(this, a),
                  (0, h.__privateAdd)(this, s),
                  (0, h.__privateAdd)(this, i),
                  (0, h.__privateAdd)(this, o),
                  (0, h.__privateAdd)(this, l),
                  (0, h.__privateAdd)(this, u),
                  (0, h.__privateSet)(this, u, !1),
                  (0, h.__privateSet)(this, l, e.defaultOptions),
                  this.setOptions(e.options),
                  (this.observers = []),
                  (0, h.__privateSet)(this, i, e.client),
                  (0, h.__privateSet)(
                    this,
                    s,
                    (0, h.__privateGet)(this, i).getQueryCache()
                  ),
                  (this.queryKey = e.queryKey),
                  (this.queryHash = e.queryHash),
                  (0, h.__privateSet)(this, n, _(this.options)),
                  (this.state = e.state ?? (0, h.__privateGet)(this, n)),
                  this.scheduleGc();
              }
              get meta() {
                return this.options.meta;
              }
              get promise() {
                var e;
                return null == (e = (0, h.__privateGet)(this, o))
                  ? void 0
                  : e.promise;
              }
              setOptions(e) {
                if (
                  ((this.options = { ...(0, h.__privateGet)(this, l), ...e }),
                  this.updateGcTime(this.options.gcTime),
                  this.state && void 0 === this.state.data)
                ) {
                  let e = _(this.options);
                  void 0 !== e.data &&
                    (this.setData(e.data, {
                      updatedAt: e.dataUpdatedAt,
                      manual: !0,
                    }),
                    (0, h.__privateSet)(this, n, e));
                }
              }
              optionalRemove() {
                this.observers.length ||
                  "idle" !== this.state.fetchStatus ||
                  (0, h.__privateGet)(this, s).remove(this);
              }
              setData(e, t) {
                let r = (0, p.replaceData)(this.state.data, e, this.options);
                return (
                  (0, h.__privateMethod)(this, c, d).call(this, {
                    data: r,
                    type: "success",
                    dataUpdatedAt: null == t ? void 0 : t.updatedAt,
                    manual: null == t ? void 0 : t.manual,
                  }),
                  r
                );
              }
              setState(e, t) {
                (0, h.__privateMethod)(this, c, d).call(this, {
                  type: "setState",
                  state: e,
                  setStateOptions: t,
                });
              }
              cancel(e) {
                var t, r;
                let n =
                  null == (t = (0, h.__privateGet)(this, o))
                    ? void 0
                    : t.promise;
                return (
                  null == (r = (0, h.__privateGet)(this, o)) || r.cancel(e),
                  n ? n.then(p.noop).catch(p.noop) : Promise.resolve()
                );
              }
              destroy() {
                super.destroy(), this.cancel({ silent: !0 });
              }
              reset() {
                this.destroy(), this.setState((0, h.__privateGet)(this, n));
              }
              isActive() {
                return this.observers.some(
                  (e) => !1 !== (0, p.resolveEnabled)(e.options.enabled, this)
                );
              }
              isDisabled() {
                return this.getObserversCount() > 0
                  ? !this.isActive()
                  : this.options.queryFn === p.skipToken ||
                      this.state.dataUpdateCount +
                        this.state.errorUpdateCount ===
                        0;
              }
              isStatic() {
                return (
                  this.getObserversCount() > 0 &&
                  this.observers.some(
                    (e) =>
                      "static" ===
                      (0, p.resolveStaleTime)(e.options.staleTime, this)
                  )
                );
              }
              isStale() {
                return this.getObserversCount() > 0
                  ? this.observers.some((e) => e.getCurrentResult().isStale)
                  : void 0 === this.state.data || this.state.isInvalidated;
              }
              isStaleByTime(e = 0) {
                return (
                  void 0 === this.state.data ||
                  ("static" !== e &&
                    (!!this.state.isInvalidated ||
                      !(0, p.timeUntilStale)(this.state.dataUpdatedAt, e)))
                );
              }
              onFocus() {
                var e;
                let t = this.observers.find((e) =>
                  e.shouldFetchOnWindowFocus()
                );
                null == t || t.refetch({ cancelRefetch: !1 }),
                  null == (e = (0, h.__privateGet)(this, o)) || e.continue();
              }
              onOnline() {
                var e;
                let t = this.observers.find((e) => e.shouldFetchOnReconnect());
                null == t || t.refetch({ cancelRefetch: !1 }),
                  null == (e = (0, h.__privateGet)(this, o)) || e.continue();
              }
              addObserver(e) {
                this.observers.includes(e) ||
                  (this.observers.push(e),
                  this.clearGcTimeout(),
                  (0, h.__privateGet)(this, s).notify({
                    type: "observerAdded",
                    query: this,
                    observer: e,
                  }));
              }
              removeObserver(e) {
                this.observers.includes(e) &&
                  ((this.observers = this.observers.filter((t) => t !== e)),
                  this.observers.length ||
                    ((0, h.__privateGet)(this, o) &&
                      ((0, h.__privateGet)(this, u)
                        ? (0, h.__privateGet)(this, o).cancel({ revert: !0 })
                        : (0, h.__privateGet)(this, o).cancelRetry()),
                    this.scheduleGc()),
                  (0, h.__privateGet)(this, s).notify({
                    type: "observerRemoved",
                    query: this,
                    observer: e,
                  }));
              }
              getObserversCount() {
                return this.observers.length;
              }
              invalidate() {
                this.state.isInvalidated ||
                  (0, h.__privateMethod)(this, c, d).call(this, {
                    type: "invalidate",
                  });
              }
              async fetch(e, t) {
                var r, n, l, f, m, g, v, b, _, w, x, S;
                if (
                  "idle" !== this.state.fetchStatus &&
                  (null == (r = (0, h.__privateGet)(this, o))
                    ? void 0
                    : r.status()) !== "rejected"
                ) {
                  if (
                    void 0 !== this.state.data &&
                    (null == t ? void 0 : t.cancelRefetch)
                  )
                    this.cancel({ silent: !0 });
                  else if ((0, h.__privateGet)(this, o))
                    return (
                      (0, h.__privateGet)(this, o).continueRetry(),
                      (0, h.__privateGet)(this, o).promise
                    );
                }
                if ((e && this.setOptions(e), !this.options.queryFn)) {
                  let e = this.observers.find((e) => e.options.queryFn);
                  e && this.setOptions(e.options);
                }
                let k = new AbortController(),
                  E = (e) => {
                    Object.defineProperty(e, "signal", {
                      enumerable: !0,
                      get: () => ((0, h.__privateSet)(this, u, !0), k.signal),
                    });
                  },
                  j = () => {
                    let e = (0, p.ensureQueryFn)(this.options, t),
                      r = (() => {
                        let e = {
                          client: (0, h.__privateGet)(this, i),
                          queryKey: this.queryKey,
                          meta: this.meta,
                        };
                        return E(e), e;
                      })();
                    return ((0, h.__privateSet)(this, u, !1),
                    this.options.persister)
                      ? this.options.persister(e, r, this)
                      : e(r);
                  },
                  C = (() => {
                    let e = {
                      fetchOptions: t,
                      options: this.options,
                      queryKey: this.queryKey,
                      client: (0, h.__privateGet)(this, i),
                      state: this.state,
                      fetchFn: j,
                    };
                    return E(e), e;
                  })();
                null == (n = this.options.behavior) || n.onFetch(C, this),
                  (0, h.__privateSet)(this, a, this.state),
                  ("idle" === this.state.fetchStatus ||
                    this.state.fetchMeta !==
                      (null == (l = C.fetchOptions) ? void 0 : l.meta)) &&
                    (0, h.__privateMethod)(this, c, d).call(this, {
                      type: "fetch",
                      meta: null == (f = C.fetchOptions) ? void 0 : f.meta,
                    }),
                  (0, h.__privateSet)(
                    this,
                    o,
                    (0, y.createRetryer)({
                      initialPromise: null == t ? void 0 : t.initialPromise,
                      fn: C.fetchFn,
                      onCancel: (e) => {
                        e instanceof y.CancelledError &&
                          e.revert &&
                          this.setState({
                            ...(0, h.__privateGet)(this, a),
                            fetchStatus: "idle",
                          }),
                          k.abort();
                      },
                      onFail: (e, t) => {
                        (0, h.__privateMethod)(this, c, d).call(this, {
                          type: "failed",
                          failureCount: e,
                          error: t,
                        });
                      },
                      onPause: () => {
                        (0, h.__privateMethod)(this, c, d).call(this, {
                          type: "pause",
                        });
                      },
                      onContinue: () => {
                        (0, h.__privateMethod)(this, c, d).call(this, {
                          type: "continue",
                        });
                      },
                      retry: C.options.retry,
                      retryDelay: C.options.retryDelay,
                      networkMode: C.options.networkMode,
                      canRun: () => !0,
                    })
                  );
                try {
                  let e = await (0, h.__privateGet)(this, o).start();
                  if (void 0 === e)
                    throw Error(`${this.queryHash} data is undefined`);
                  return (
                    this.setData(e),
                    null ==
                      (g = (m = (0, h.__privateGet)(this, s).config)
                        .onSuccess) || g.call(m, e, this),
                    null ==
                      (b = (v = (0, h.__privateGet)(this, s).config)
                        .onSettled) || b.call(v, e, this.state.error, this),
                    e
                  );
                } catch (e) {
                  if (e instanceof y.CancelledError) {
                    if (e.silent) return (0, h.__privateGet)(this, o).promise;
                    if (e.revert) {
                      if (void 0 === this.state.data) throw e;
                      return this.state.data;
                    }
                  }
                  throw (
                    ((0, h.__privateMethod)(this, c, d).call(this, {
                      type: "error",
                      error: e,
                    }),
                    null ==
                      (w = (_ = (0, h.__privateGet)(this, s).config).onError) ||
                      w.call(_, e, this),
                    null ==
                      (S = (x = (0, h.__privateGet)(this, s).config)
                        .onSettled) || S.call(x, this.state.data, e, this),
                    e)
                  );
                } finally {
                  this.scheduleGc();
                }
              }
            };
          function b(e, t) {
            return {
              fetchFailureCount: 0,
              fetchFailureReason: null,
              fetchStatus: (0, y.canFetch)(t.networkMode)
                ? "fetching"
                : "paused",
              ...(void 0 === e && { error: null, status: "pending" }),
            };
          }
          function _(e) {
            let t =
                "function" == typeof e.initialData
                  ? e.initialData()
                  : e.initialData,
              r = void 0 !== t,
              n = r
                ? "function" == typeof e.initialDataUpdatedAt
                  ? e.initialDataUpdatedAt()
                  : e.initialDataUpdatedAt
                : 0;
            return {
              data: t,
              dataUpdateCount: 0,
              dataUpdatedAt: r ? n ?? Date.now() : 0,
              error: null,
              errorUpdateCount: 0,
              errorUpdatedAt: 0,
              fetchFailureCount: 0,
              fetchFailureReason: null,
              fetchMeta: null,
              isInvalidated: !1,
              status: r ? "success" : "pending",
              fetchStatus: "idle",
            };
          }
          (n = new WeakMap()),
            (a = new WeakMap()),
            (s = new WeakMap()),
            (i = new WeakMap()),
            (o = new WeakMap()),
            (l = new WeakMap()),
            (u = new WeakMap()),
            (c = new WeakSet()),
            (d = function (e) {
              (this.state = ((t) => {
                switch (e.type) {
                  case "failed":
                    return {
                      ...t,
                      fetchFailureCount: e.failureCount,
                      fetchFailureReason: e.error,
                    };
                  case "pause":
                    return { ...t, fetchStatus: "paused" };
                  case "continue":
                    return { ...t, fetchStatus: "fetching" };
                  case "fetch":
                    return {
                      ...t,
                      ...b(t.data, this.options),
                      fetchMeta: e.meta ?? null,
                    };
                  case "success":
                    let r = {
                      ...t,
                      data: e.data,
                      dataUpdateCount: t.dataUpdateCount + 1,
                      dataUpdatedAt: e.dataUpdatedAt ?? Date.now(),
                      error: null,
                      isInvalidated: !1,
                      status: "success",
                      ...(!e.manual && {
                        fetchStatus: "idle",
                        fetchFailureCount: 0,
                        fetchFailureReason: null,
                      }),
                    };
                    return (
                      (0, h.__privateSet)(this, a, e.manual ? r : void 0), r
                    );
                  case "error":
                    let n = e.error;
                    return {
                      ...t,
                      error: n,
                      errorUpdateCount: t.errorUpdateCount + 1,
                      errorUpdatedAt: Date.now(),
                      fetchFailureCount: t.fetchFailureCount + 1,
                      fetchFailureReason: n,
                      fetchStatus: "idle",
                      status: "error",
                    };
                  case "invalidate":
                    return { ...t, isInvalidated: !0 };
                  case "setState":
                    return { ...t, ...e.state };
                }
              })(this.state)),
                (0, m.notifyManager).batch(() => {
                  this.observers.forEach((e) => {
                    e.onQueryUpdate();
                  }),
                    (0, h.__privateGet)(this, s).notify({
                      query: this,
                      type: "updated",
                      action: e,
                    });
                });
            });
        },
        {
          "./chunk-PXG64RU4.js": "1XBce",
          "./utils.js": "i1o97",
          "./notifyManager.js": "7Szjc",
          "./retryer.js": "bjIGm",
          "./removable.js": "lQPvT",
          "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl",
        },
      ],
      bjIGm: [
        function (e, t, r) {
          var n = e("@parcel/transformer-js/src/esmodule-helpers.js");
          n.defineInteropFlag(r),
            n.export(r, "CancelledError", () => c),
            n.export(r, "canFetch", () => u),
            n.export(r, "createRetryer", () => f),
            n.export(r, "isCancelledError", () => d),
            e("./chunk-PXG64RU4.js");
          var a = e("./focusManager.js"),
            s = e("./onlineManager.js"),
            i = e("./thenable.js"),
            o = e("./utils.js");
          function l(e) {
            return Math.min(1e3 * 2 ** e, 3e4);
          }
          function u(e) {
            return (
              (e ?? "online") !== "online" || (0, s.onlineManager).isOnline()
            );
          }
          var c = class extends Error {
            constructor(e) {
              super("CancelledError"),
                (this.revert = null == e ? void 0 : e.revert),
                (this.silent = null == e ? void 0 : e.silent);
            }
          };
          function d(e) {
            return e instanceof c;
          }
          function f(e) {
            let t,
              r = !1,
              n = 0,
              d = (0, i.pendingThenable)(),
              f = () => "pending" !== d.status,
              h = () =>
                (0, a.focusManager).isFocused() &&
                ("always" === e.networkMode ||
                  (0, s.onlineManager).isOnline()) &&
                e.canRun(),
              p = () => u(e.networkMode) && e.canRun(),
              m = (e) => {
                f() || (null == t || t(), d.resolve(e));
              },
              y = (e) => {
                f() || (null == t || t(), d.reject(e));
              },
              g = () =>
                new Promise((r) => {
                  var n;
                  (t = (e) => {
                    (f() || h()) && r(e);
                  }),
                    null == (n = e.onPause) || n.call(e);
                }).then(() => {
                  var r;
                  (t = void 0), f() || null == (r = e.onContinue) || r.call(e);
                }),
              v = () => {
                let t;
                if (f()) return;
                let a = 0 === n ? e.initialPromise : void 0;
                try {
                  t = a ?? e.fn();
                } catch (e) {
                  t = Promise.reject(e);
                }
                Promise.resolve(t)
                  .then(m)
                  .catch((t) => {
                    var a;
                    if (f()) return;
                    let s = e.retry ?? (o.isServer ? 0 : 3),
                      i = e.retryDelay ?? l,
                      u = "function" == typeof i ? i(n, t) : i,
                      c =
                        !0 === s ||
                        ("number" == typeof s && n < s) ||
                        ("function" == typeof s && s(n, t));
                    if (r || !c) {
                      y(t);
                      return;
                    }
                    n++,
                      null == (a = e.onFail) || a.call(e, n, t),
                      (0, o.sleep)(u)
                        .then(() => (h() ? void 0 : g()))
                        .then(() => {
                          r ? y(t) : v();
                        });
                  });
              };
            return {
              promise: d,
              status: () => d.status,
              cancel: (t) => {
                var r;
                if (!f()) {
                  let n = new c(t);
                  y(n), null == (r = e.onCancel) || r.call(e, n);
                }
              },
              continue: () => (null == t || t(), d),
              cancelRetry: () => {
                r = !0;
              },
              continueRetry: () => {
                r = !1;
              },
              canStart: p,
              start: () => (p() ? v() : g().then(v), d),
            };
          }
        },
        {
          "./chunk-PXG64RU4.js": "1XBce",
          "./focusManager.js": "KTeCs",
          "./onlineManager.js": "gKrCe",
          "./thenable.js": "5bMH0",
          "./utils.js": "i1o97",
          "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl",
        },
      ],
      gKrCe: [
        function (e, t, r) {
          var n,
            a,
            s,
            i = e("@parcel/transformer-js/src/esmodule-helpers.js");
          i.defineInteropFlag(r),
            i.export(r, "OnlineManager", () => c),
            i.export(r, "onlineManager", () => d);
          var o = e("./chunk-PXG64RU4.js"),
            l = e("./subscribable.js"),
            u = e("./utils.js"),
            c = class extends l.Subscribable {
              constructor() {
                super(),
                  (0, o.__privateAdd)(this, n, !0),
                  (0, o.__privateAdd)(this, a),
                  (0, o.__privateAdd)(this, s),
                  (0, o.__privateSet)(this, s, (e) => {
                    if (!u.isServer && window.addEventListener) {
                      let t = () => e(!0),
                        r = () => e(!1);
                      return (
                        window.addEventListener("online", t, !1),
                        window.addEventListener("offline", r, !1),
                        () => {
                          window.removeEventListener("online", t),
                            window.removeEventListener("offline", r);
                        }
                      );
                    }
                  });
              }
              onSubscribe() {
                (0, o.__privateGet)(this, a) ||
                  this.setEventListener((0, o.__privateGet)(this, s));
              }
              onUnsubscribe() {
                var e;
                this.hasListeners() ||
                  (null == (e = (0, o.__privateGet)(this, a)) || e.call(this),
                  (0, o.__privateSet)(this, a, void 0));
              }
              setEventListener(e) {
                var t;
                (0, o.__privateSet)(this, s, e),
                  null == (t = (0, o.__privateGet)(this, a)) || t.call(this),
                  (0, o.__privateSet)(this, a, e(this.setOnline.bind(this)));
              }
              setOnline(e) {
                let t = (0, o.__privateGet)(this, n) !== e;
                t &&
                  ((0, o.__privateSet)(this, n, e),
                  this.listeners.forEach((t) => {
                    t(e);
                  }));
              }
              isOnline() {
                return (0, o.__privateGet)(this, n);
              }
            };
          (n = new WeakMap()), (a = new WeakMap()), (s = new WeakMap());
          var d = new c();
        },
        {
          "./chunk-PXG64RU4.js": "1XBce",
          "./subscribable.js": "lKpgm",
          "./utils.js": "i1o97",
          "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl",
        },
      ],
      "5bMH0": [
        function (e, t, r) {
          var n = e("@parcel/transformer-js/src/esmodule-helpers.js");
          n.defineInteropFlag(r),
            n.export(r, "pendingThenable", () => s),
            n.export(r, "tryResolveSync", () => i),
            e("./chunk-PXG64RU4.js");
          var a = e("./utils.js");
          function s() {
            let e, t;
            let r = new Promise((r, n) => {
              (e = r), (t = n);
            });
            function n(e) {
              Object.assign(r, e), delete r.resolve, delete r.reject;
            }
            return (
              (r.status = "pending"),
              r.catch(() => {}),
              (r.resolve = (t) => {
                n({ status: "fulfilled", value: t }), e(t);
              }),
              (r.reject = (e) => {
                n({ status: "rejected", reason: e }), t(e);
              }),
              r
            );
          }
          function i(e) {
            var t;
            let r;
            if (
              (null == (t = e.then((e) => ((r = e), e), a.noop)) ||
                t.catch(a.noop),
              void 0 !== r)
            )
              return { data: r };
          }
        },
        {
          "./chunk-PXG64RU4.js": "1XBce",
          "./utils.js": "i1o97",
          "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl",
        },
      ],
      lQPvT: [
        function (e, t, r) {
          var n,
            a = e("@parcel/transformer-js/src/esmodule-helpers.js");
          a.defineInteropFlag(r), a.export(r, "Removable", () => l);
          var s = e("./chunk-PXG64RU4.js"),
            i = e("./timeoutManager.js"),
            o = e("./utils.js"),
            l = class {
              constructor() {
                (0, s.__privateAdd)(this, n);
              }
              destroy() {
                this.clearGcTimeout();
              }
              scheduleGc() {
                this.clearGcTimeout(),
                  (0, o.isValidTimeout)(this.gcTime) &&
                    (0, s.__privateSet)(
                      this,
                      n,
                      (0, i.timeoutManager).setTimeout(() => {
                        this.optionalRemove();
                      }, this.gcTime)
                    );
              }
              updateGcTime(e) {
                this.gcTime = Math.max(
                  this.gcTime || 0,
                  e ?? (o.isServer ? 1 / 0 : 3e5)
                );
              }
              clearGcTimeout() {
                (0, s.__privateGet)(this, n) &&
                  ((0, i.timeoutManager).clearTimeout(
                    (0, s.__privateGet)(this, n)
                  ),
                  (0, s.__privateSet)(this, n, void 0));
              }
            };
          n = new WeakMap();
        },
        {
          "./chunk-PXG64RU4.js": "1XBce",
          "./timeoutManager.js": "6G2jr",
          "./utils.js": "i1o97",
          "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl",
        },
      ],
      b8Wgk: [
        function (e, t, r) {
          var n = e("@parcel/transformer-js/src/esmodule-helpers.js");
          n.defineInteropFlag(r),
            n.export(r, "hasNextPage", () => l),
            n.export(r, "hasPreviousPage", () => u),
            n.export(r, "infiniteQueryBehavior", () => s),
            e("./chunk-PXG64RU4.js");
          var a = e("./utils.js");
          function s(e) {
            return {
              onFetch: (t, r) => {
                var n, s, l, u, c;
                let d = t.options,
                  f =
                    null ==
                    (l =
                      null ==
                      (s = null == (n = t.fetchOptions) ? void 0 : n.meta)
                        ? void 0
                        : s.fetchMore)
                      ? void 0
                      : l.direction,
                  h = (null == (u = t.state.data) ? void 0 : u.pages) || [],
                  p =
                    (null == (c = t.state.data) ? void 0 : c.pageParams) || [],
                  m = { pages: [], pageParams: [] },
                  y = 0,
                  g = async () => {
                    let r = !1,
                      n = (e) => {
                        Object.defineProperty(e, "signal", {
                          enumerable: !0,
                          get: () => (
                            t.signal.aborted
                              ? (r = !0)
                              : t.signal.addEventListener("abort", () => {
                                  r = !0;
                                }),
                            t.signal
                          ),
                        });
                      },
                      s = (0, a.ensureQueryFn)(t.options, t.fetchOptions),
                      l = async (e, i, o) => {
                        if (r) return Promise.reject();
                        if (null == i && e.pages.length)
                          return Promise.resolve(e);
                        let l = (() => {
                            let e = {
                              client: t.client,
                              queryKey: t.queryKey,
                              pageParam: i,
                              direction: o ? "backward" : "forward",
                              meta: t.options.meta,
                            };
                            return n(e), e;
                          })(),
                          u = await s(l),
                          { maxPages: c } = t.options,
                          d = o ? a.addToStart : a.addToEnd;
                        return {
                          pages: d(e.pages, u, c),
                          pageParams: d(e.pageParams, i, c),
                        };
                      };
                    if (f && h.length) {
                      let e = "backward" === f,
                        t = e ? o : i,
                        r = { pages: h, pageParams: p },
                        n = t(d, r);
                      m = await l(r, n, e);
                    } else {
                      let t = e ?? h.length;
                      do {
                        let e = 0 === y ? p[0] ?? d.initialPageParam : i(d, m);
                        if (y > 0 && null == e) break;
                        (m = await l(m, e)), y++;
                      } while (y < t);
                    }
                    return m;
                  };
                t.options.persister
                  ? (t.fetchFn = () => {
                      var e, n;
                      return null == (n = (e = t.options).persister)
                        ? void 0
                        : n.call(
                            e,
                            g,
                            {
                              client: t.client,
                              queryKey: t.queryKey,
                              meta: t.options.meta,
                              signal: t.signal,
                            },
                            r
                          );
                    })
                  : (t.fetchFn = g);
              },
            };
          }
          function i(e, { pages: t, pageParams: r }) {
            let n = t.length - 1;
            return t.length > 0 ? e.getNextPageParam(t[n], t, r[n], r) : void 0;
          }
          function o(e, { pages: t, pageParams: r }) {
            var n;
            return t.length > 0
              ? null == (n = e.getPreviousPageParam)
                ? void 0
                : n.call(e, t[0], t, r[0], r)
              : void 0;
          }
          function l(e, t) {
            return !!t && null != i(e, t);
          }
          function u(e, t) {
            return !!t && !!e.getPreviousPageParam && null != o(e, t);
          }
        },
        {
          "./chunk-PXG64RU4.js": "1XBce",
          "./utils.js": "i1o97",
          "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl",
        },
      ],
      hR5A9: [
        function (e, t, r) {
          var n,
            a,
            s,
            i = e("@parcel/transformer-js/src/esmodule-helpers.js");
          i.defineInteropFlag(r), i.export(r, "MutationCache", () => f);
          var o = e("./chunk-PXG64RU4.js"),
            l = e("./notifyManager.js"),
            u = e("./mutation.js"),
            c = e("./utils.js"),
            d = e("./subscribable.js"),
            f = class extends d.Subscribable {
              constructor(e = {}) {
                super(),
                  (this.config = e),
                  (0, o.__privateAdd)(this, n),
                  (0, o.__privateAdd)(this, a),
                  (0, o.__privateAdd)(this, s),
                  (0, o.__privateSet)(this, n, new Set()),
                  (0, o.__privateSet)(this, a, new Map()),
                  (0, o.__privateSet)(this, s, 0);
              }
              build(e, t, r) {
                let n = new u.Mutation({
                  mutationCache: this,
                  mutationId: ++(0, o.__privateWrapper)(this, s)._,
                  options: e.defaultMutationOptions(t),
                  state: r,
                });
                return this.add(n), n;
              }
              add(e) {
                (0, o.__privateGet)(this, n).add(e);
                let t = h(e);
                if ("string" == typeof t) {
                  let r = (0, o.__privateGet)(this, a).get(t);
                  r ? r.push(e) : (0, o.__privateGet)(this, a).set(t, [e]);
                }
                this.notify({ type: "added", mutation: e });
              }
              remove(e) {
                if ((0, o.__privateGet)(this, n).delete(e)) {
                  let t = h(e);
                  if ("string" == typeof t) {
                    let r = (0, o.__privateGet)(this, a).get(t);
                    if (r) {
                      if (r.length > 1) {
                        let t = r.indexOf(e);
                        -1 !== t && r.splice(t, 1);
                      } else
                        r[0] === e && (0, o.__privateGet)(this, a).delete(t);
                    }
                  }
                }
                this.notify({ type: "removed", mutation: e });
              }
              canRun(e) {
                let t = h(e);
                if ("string" != typeof t) return !0;
                {
                  let r = (0, o.__privateGet)(this, a).get(t),
                    n =
                      null == r
                        ? void 0
                        : r.find((e) => "pending" === e.state.status);
                  return !n || n === e;
                }
              }
              runNext(e) {
                var t;
                let r = h(e);
                if ("string" != typeof r) return Promise.resolve();
                {
                  let n =
                    null == (t = (0, o.__privateGet)(this, a).get(r))
                      ? void 0
                      : t.find((t) => t !== e && t.state.isPaused);
                  return (
                    (null == n ? void 0 : n.continue()) ?? Promise.resolve()
                  );
                }
              }
              clear() {
                (0, l.notifyManager).batch(() => {
                  (0, o.__privateGet)(this, n).forEach((e) => {
                    this.notify({ type: "removed", mutation: e });
                  }),
                    (0, o.__privateGet)(this, n).clear(),
                    (0, o.__privateGet)(this, a).clear();
                });
              }
              getAll() {
                return Array.from((0, o.__privateGet)(this, n));
              }
              find(e) {
                let t = { exact: !0, ...e };
                return this.getAll().find((e) => (0, c.matchMutation)(t, e));
              }
              findAll(e = {}) {
                return this.getAll().filter((t) => (0, c.matchMutation)(e, t));
              }
              notify(e) {
                (0, l.notifyManager).batch(() => {
                  this.listeners.forEach((t) => {
                    t(e);
                  });
                });
              }
              resumePausedMutations() {
                let e = this.getAll().filter((e) => e.state.isPaused);
                return (0, l.notifyManager).batch(() =>
                  Promise.all(e.map((e) => e.continue().catch(c.noop)))
                );
              }
            };
          function h(e) {
            var t;
            return null == (t = e.options.scope) ? void 0 : t.id;
          }
          (n = new WeakMap()), (a = new WeakMap()), (s = new WeakMap());
        },
        {
          "./chunk-PXG64RU4.js": "1XBce",
          "./notifyManager.js": "7Szjc",
          "./mutation.js": "9MN8p",
          "./utils.js": "i1o97",
          "./subscribable.js": "lKpgm",
          "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl",
        },
      ],
      "9MN8p": [
        function (e, t, r) {
          var n,
            a,
            s,
            i,
            o,
            l = e("@parcel/transformer-js/src/esmodule-helpers.js");
          l.defineInteropFlag(r),
            l.export(r, "Mutation", () => h),
            l.export(r, "getDefaultState", () => p);
          var u = e("./chunk-PXG64RU4.js"),
            c = e("./notifyManager.js"),
            d = e("./removable.js"),
            f = e("./retryer.js"),
            h = class extends d.Removable {
              constructor(e) {
                super(),
                  (0, u.__privateAdd)(this, i),
                  (0, u.__privateAdd)(this, n),
                  (0, u.__privateAdd)(this, a),
                  (0, u.__privateAdd)(this, s),
                  (this.mutationId = e.mutationId),
                  (0, u.__privateSet)(this, a, e.mutationCache),
                  (0, u.__privateSet)(this, n, []),
                  (this.state = e.state || p()),
                  this.setOptions(e.options),
                  this.scheduleGc();
              }
              setOptions(e) {
                (this.options = e), this.updateGcTime(this.options.gcTime);
              }
              get meta() {
                return this.options.meta;
              }
              addObserver(e) {
                (0, u.__privateGet)(this, n).includes(e) ||
                  ((0, u.__privateGet)(this, n).push(e),
                  this.clearGcTimeout(),
                  (0, u.__privateGet)(this, a).notify({
                    type: "observerAdded",
                    mutation: this,
                    observer: e,
                  }));
              }
              removeObserver(e) {
                (0, u.__privateSet)(
                  this,
                  n,
                  (0, u.__privateGet)(this, n).filter((t) => t !== e)
                ),
                  this.scheduleGc(),
                  (0, u.__privateGet)(this, a).notify({
                    type: "observerRemoved",
                    mutation: this,
                    observer: e,
                  });
              }
              optionalRemove() {
                (0, u.__privateGet)(this, n).length ||
                  ("pending" === this.state.status
                    ? this.scheduleGc()
                    : (0, u.__privateGet)(this, a).remove(this));
              }
              continue() {
                var e;
                return (
                  (null == (e = (0, u.__privateGet)(this, s))
                    ? void 0
                    : e.continue()) ?? this.execute(this.state.variables)
                );
              }
              async execute(e) {
                var t, r, n, l, c, d, h, p, m, y, g, v, b, _, w, x, S, k, E, j;
                let C = () => {
                  (0, u.__privateMethod)(this, i, o).call(this, {
                    type: "continue",
                  });
                };
                (0, u.__privateSet)(
                  this,
                  s,
                  (0, f.createRetryer)({
                    fn: () =>
                      this.options.mutationFn
                        ? this.options.mutationFn(e)
                        : Promise.reject(Error("No mutationFn found")),
                    onFail: (e, t) => {
                      (0, u.__privateMethod)(this, i, o).call(this, {
                        type: "failed",
                        failureCount: e,
                        error: t,
                      });
                    },
                    onPause: () => {
                      (0, u.__privateMethod)(this, i, o).call(this, {
                        type: "pause",
                      });
                    },
                    onContinue: C,
                    retry: this.options.retry ?? 0,
                    retryDelay: this.options.retryDelay,
                    networkMode: this.options.networkMode,
                    canRun: () => (0, u.__privateGet)(this, a).canRun(this),
                  })
                );
                let M = "pending" === this.state.status,
                  T = !(0, u.__privateGet)(this, s).canStart();
                try {
                  if (M) C();
                  else {
                    (0, u.__privateMethod)(this, i, o).call(this, {
                      type: "pending",
                      variables: e,
                      isPaused: T,
                    }),
                      await (null ==
                      (r = (t = (0, u.__privateGet)(this, a).config).onMutate)
                        ? void 0
                        : r.call(t, e, this));
                    let s = await (null == (l = (n = this.options).onMutate)
                      ? void 0
                      : l.call(n, e));
                    s !== this.state.context &&
                      (0, u.__privateMethod)(this, i, o).call(this, {
                        type: "pending",
                        context: s,
                        variables: e,
                        isPaused: T,
                      });
                  }
                  let f = await (0, u.__privateGet)(this, s).start();
                  return (
                    await (null ==
                    (d = (c = (0, u.__privateGet)(this, a).config).onSuccess)
                      ? void 0
                      : d.call(c, f, e, this.state.context, this)),
                    await (null == (p = (h = this.options).onSuccess)
                      ? void 0
                      : p.call(h, f, e, this.state.context)),
                    await (null ==
                    (y = (m = (0, u.__privateGet)(this, a).config).onSettled)
                      ? void 0
                      : y.call(
                          m,
                          f,
                          null,
                          this.state.variables,
                          this.state.context,
                          this
                        )),
                    await (null == (v = (g = this.options).onSettled)
                      ? void 0
                      : v.call(g, f, null, e, this.state.context)),
                    (0, u.__privateMethod)(this, i, o).call(this, {
                      type: "success",
                      data: f,
                    }),
                    f
                  );
                } catch (t) {
                  try {
                    throw (
                      (await (null ==
                      (_ = (b = (0, u.__privateGet)(this, a).config).onError)
                        ? void 0
                        : _.call(b, t, e, this.state.context, this)),
                      await (null == (x = (w = this.options).onError)
                        ? void 0
                        : x.call(w, t, e, this.state.context)),
                      await (null ==
                      (k = (S = (0, u.__privateGet)(this, a).config).onSettled)
                        ? void 0
                        : k.call(
                            S,
                            void 0,
                            t,
                            this.state.variables,
                            this.state.context,
                            this
                          )),
                      await (null == (j = (E = this.options).onSettled)
                        ? void 0
                        : j.call(E, void 0, t, e, this.state.context)),
                      t)
                    );
                  } finally {
                    (0, u.__privateMethod)(this, i, o).call(this, {
                      type: "error",
                      error: t,
                    });
                  }
                } finally {
                  (0, u.__privateGet)(this, a).runNext(this);
                }
              }
            };
          function p() {
            return {
              context: void 0,
              data: void 0,
              error: null,
              failureCount: 0,
              failureReason: null,
              isPaused: !1,
              status: "idle",
              variables: void 0,
              submittedAt: 0,
            };
          }
          (n = new WeakMap()),
            (a = new WeakMap()),
            (s = new WeakMap()),
            (i = new WeakSet()),
            (o = function (e) {
              (this.state = ((t) => {
                switch (e.type) {
                  case "failed":
                    return {
                      ...t,
                      failureCount: e.failureCount,
                      failureReason: e.error,
                    };
                  case "pause":
                    return { ...t, isPaused: !0 };
                  case "continue":
                    return { ...t, isPaused: !1 };
                  case "pending":
                    return {
                      ...t,
                      context: e.context,
                      data: void 0,
                      failureCount: 0,
                      failureReason: null,
                      error: null,
                      isPaused: e.isPaused,
                      status: "pending",
                      variables: e.variables,
                      submittedAt: Date.now(),
                    };
                  case "success":
                    return {
                      ...t,
                      data: e.data,
                      failureCount: 0,
                      failureReason: null,
                      error: null,
                      status: "success",
                      isPaused: !1,
                    };
                  case "error":
                    return {
                      ...t,
                      data: void 0,
                      error: e.error,
                      failureCount: t.failureCount + 1,
                      failureReason: e.error,
                      isPaused: !1,
                      status: "error",
                    };
                }
              })(this.state)),
                (0, c.notifyManager).batch(() => {
                  (0, u.__privateGet)(this, n).forEach((t) => {
                    t.onMutationUpdate(e);
                  }),
                    (0, u.__privateGet)(this, a).notify({
                      mutation: this,
                      type: "updated",
                      action: e,
                    });
                });
            });
        },
        {
          "./chunk-PXG64RU4.js": "1XBce",
          "./notifyManager.js": "7Szjc",
          "./removable.js": "lQPvT",
          "./retryer.js": "bjIGm",
          "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl",
        },
      ],
      lvcar: [
        function (e, t, r) {
          var n,
            a,
            s,
            i,
            o,
            l,
            u,
            c = e("@parcel/transformer-js/src/esmodule-helpers.js");
          c.defineInteropFlag(r),
            c.export(r, "MutationObserver", () => MutationObserver);
          var d = e("./chunk-PXG64RU4.js"),
            f = e("./mutation.js"),
            h = e("./notifyManager.js"),
            p = e("./subscribable.js"),
            m = e("./utils.js"),
            MutationObserver = class extends p.Subscribable {
              constructor(e, t) {
                super(),
                  (0, d.__privateAdd)(this, o),
                  (0, d.__privateAdd)(this, n),
                  (0, d.__privateAdd)(this, a),
                  (0, d.__privateAdd)(this, s),
                  (0, d.__privateAdd)(this, i),
                  (0, d.__privateSet)(this, n, e),
                  this.setOptions(t),
                  this.bindMethods(),
                  (0, d.__privateMethod)(this, o, l).call(this);
              }
              bindMethods() {
                (this.mutate = this.mutate.bind(this)),
                  (this.reset = this.reset.bind(this));
              }
              setOptions(e) {
                var t;
                let r = this.options;
                (this.options = (0, d.__privateGet)(
                  this,
                  n
                ).defaultMutationOptions(e)),
                  (0, m.shallowEqualObjects)(this.options, r) ||
                    (0, d.__privateGet)(this, n)
                      .getMutationCache()
                      .notify({
                        type: "observerOptionsUpdated",
                        mutation: (0, d.__privateGet)(this, s),
                        observer: this,
                      }),
                  (null == r ? void 0 : r.mutationKey) &&
                  this.options.mutationKey &&
                  (0, m.hashKey)(r.mutationKey) !==
                    (0, m.hashKey)(this.options.mutationKey)
                    ? this.reset()
                    : (null == (t = (0, d.__privateGet)(this, s))
                        ? void 0
                        : t.state.status) === "pending" &&
                      (0, d.__privateGet)(this, s).setOptions(this.options);
              }
              onUnsubscribe() {
                var e;
                this.hasListeners() ||
                  null == (e = (0, d.__privateGet)(this, s)) ||
                  e.removeObserver(this);
              }
              onMutationUpdate(e) {
                (0, d.__privateMethod)(this, o, l).call(this),
                  (0, d.__privateMethod)(this, o, u).call(this, e);
              }
              getCurrentResult() {
                return (0, d.__privateGet)(this, a);
              }
              reset() {
                var e;
                null == (e = (0, d.__privateGet)(this, s)) ||
                  e.removeObserver(this),
                  (0, d.__privateSet)(this, s, void 0),
                  (0, d.__privateMethod)(this, o, l).call(this),
                  (0, d.__privateMethod)(this, o, u).call(this);
              }
              mutate(e, t) {
                var r;
                return (
                  (0, d.__privateSet)(this, i, t),
                  null == (r = (0, d.__privateGet)(this, s)) ||
                    r.removeObserver(this),
                  (0, d.__privateSet)(
                    this,
                    s,
                    (0, d.__privateGet)(this, n)
                      .getMutationCache()
                      .build((0, d.__privateGet)(this, n), this.options)
                  ),
                  (0, d.__privateGet)(this, s).addObserver(this),
                  (0, d.__privateGet)(this, s).execute(e)
                );
              }
            };
          (n = new WeakMap()),
            (a = new WeakMap()),
            (s = new WeakMap()),
            (i = new WeakMap()),
            (o = new WeakSet()),
            (l = function () {
              var e;
              let t =
                (null == (e = (0, d.__privateGet)(this, s))
                  ? void 0
                  : e.state) ?? (0, f.getDefaultState)();
              (0, d.__privateSet)(this, a, {
                ...t,
                isPending: "pending" === t.status,
                isSuccess: "success" === t.status,
                isError: "error" === t.status,
                isIdle: "idle" === t.status,
                mutate: this.mutate,
                reset: this.reset,
              });
            }),
            (u = function (e) {
              (0, h.notifyManager).batch(() => {
                var t, r, n, s, o, l, u, c;
                if ((0, d.__privateGet)(this, i) && this.hasListeners()) {
                  let f = (0, d.__privateGet)(this, a).variables,
                    h = (0, d.__privateGet)(this, a).context;
                  (null == e ? void 0 : e.type) === "success"
                    ? (null ==
                        (r = (t = (0, d.__privateGet)(this, i)).onSuccess) ||
                        r.call(t, e.data, f, h),
                      null ==
                        (s = (n = (0, d.__privateGet)(this, i)).onSettled) ||
                        s.call(n, e.data, null, f, h))
                    : (null == e ? void 0 : e.type) === "error" &&
                      (null ==
                        (l = (o = (0, d.__privateGet)(this, i)).onError) ||
                        l.call(o, e.error, f, h),
                      null ==
                        (c = (u = (0, d.__privateGet)(this, i)).onSettled) ||
                        c.call(u, void 0, e.error, f, h));
                }
                this.listeners.forEach((e) => {
                  e((0, d.__privateGet)(this, a));
                });
              });
            });
        },
        {
          "./chunk-PXG64RU4.js": "1XBce",
          "./mutation.js": "9MN8p",
          "./notifyManager.js": "7Szjc",
          "./subscribable.js": "lKpgm",
          "./utils.js": "i1o97",
          "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl",
        },
      ],
      ibXdU: [
        function (e, t, r) {
          var n,
            a,
            s,
            i,
            o,
            l,
            u,
            c,
            d,
            f,
            h,
            p,
            m,
            y,
            g,
            v = e("@parcel/transformer-js/src/esmodule-helpers.js");
          v.defineInteropFlag(r), v.export(r, "QueriesObserver", () => E);
          var b = e("./chunk-PXG64RU4.js"),
            _ = e("./notifyManager.js"),
            w = e("./queryObserver.js"),
            x = e("./subscribable.js"),
            S = e("./utils.js");
          function k(e, t) {
            let r = new Set(t);
            return e.filter((e) => !r.has(e));
          }
          var E = class extends x.Subscribable {
            constructor(e, t, r) {
              super(),
                (0, b.__privateAdd)(this, f),
                (0, b.__privateAdd)(this, n),
                (0, b.__privateAdd)(this, a),
                (0, b.__privateAdd)(this, s),
                (0, b.__privateAdd)(this, i),
                (0, b.__privateAdd)(this, o),
                (0, b.__privateAdd)(this, l),
                (0, b.__privateAdd)(this, u),
                (0, b.__privateAdd)(this, c),
                (0, b.__privateAdd)(this, d, []),
                (0, b.__privateSet)(this, n, e),
                (0, b.__privateSet)(this, i, r),
                (0, b.__privateSet)(this, s, []),
                (0, b.__privateSet)(this, o, []),
                (0, b.__privateSet)(this, a, []),
                this.setQueries(t);
            }
            onSubscribe() {
              1 === this.listeners.size &&
                (0, b.__privateGet)(this, o).forEach((e) => {
                  e.subscribe((t) => {
                    (0, b.__privateMethod)(this, f, y).call(this, e, t);
                  });
                });
            }
            onUnsubscribe() {
              this.listeners.size || this.destroy();
            }
            destroy() {
              (this.listeners = new Set()),
                (0, b.__privateGet)(this, o).forEach((e) => {
                  e.destroy();
                });
            }
            setQueries(e, t) {
              (0, b.__privateSet)(this, s, e),
                (0, b.__privateSet)(this, i, t),
                (0, _.notifyManager).batch(() => {
                  let e = (0, b.__privateGet)(this, o),
                    t = (0, b.__privateMethod)(this, f, m).call(
                      this,
                      (0, b.__privateGet)(this, s)
                    );
                  (0, b.__privateSet)(this, d, t),
                    t.forEach((e) =>
                      e.observer.setOptions(e.defaultedQueryOptions)
                    );
                  let r = t.map((e) => e.observer),
                    n = r.map((e) => e.getCurrentResult()),
                    i = e.length !== r.length,
                    l = r.some((t, r) => t !== e[r]),
                    u = i || l,
                    c =
                      !!u ||
                      n.some((e, t) => {
                        let r = (0, b.__privateGet)(this, a)[t];
                        return !r || !(0, S.shallowEqualObjects)(e, r);
                      });
                  (u || c) &&
                    (u && (0, b.__privateSet)(this, o, r),
                    (0, b.__privateSet)(this, a, n),
                    this.hasListeners() &&
                      (u &&
                        (k(e, r).forEach((e) => {
                          e.destroy();
                        }),
                        k(r, e).forEach((e) => {
                          e.subscribe((t) => {
                            (0, b.__privateMethod)(this, f, y).call(this, e, t);
                          });
                        })),
                      (0, b.__privateMethod)(this, f, g).call(this)));
                });
            }
            getCurrentResult() {
              return (0, b.__privateGet)(this, a);
            }
            getQueries() {
              return (0, b.__privateGet)(this, o).map((e) =>
                e.getCurrentQuery()
              );
            }
            getObservers() {
              return (0, b.__privateGet)(this, o);
            }
            getOptimisticResult(e, t) {
              let r = (0, b.__privateMethod)(this, f, m).call(this, e),
                n = r.map((e) =>
                  e.observer.getOptimisticResult(e.defaultedQueryOptions)
                );
              return [
                n,
                (e) => (0, b.__privateMethod)(this, f, p).call(this, e ?? n, t),
                () => (0, b.__privateMethod)(this, f, h).call(this, n, r),
              ];
            }
          };
          (n = new WeakMap()),
            (a = new WeakMap()),
            (s = new WeakMap()),
            (i = new WeakMap()),
            (o = new WeakMap()),
            (l = new WeakMap()),
            (u = new WeakMap()),
            (c = new WeakMap()),
            (d = new WeakMap()),
            (f = new WeakSet()),
            (h = function (e, t) {
              return t.map((r, n) => {
                let a = e[n];
                return r.defaultedQueryOptions.notifyOnChangeProps
                  ? a
                  : r.observer.trackResult(a, (e) => {
                      t.forEach((t) => {
                        t.observer.trackProp(e);
                      });
                    });
              });
            }),
            (p = function (e, t) {
              return t
                ? (((0, b.__privateGet)(this, l) &&
                    (0, b.__privateGet)(this, a) ===
                      (0, b.__privateGet)(this, c) &&
                    t === (0, b.__privateGet)(this, u)) ||
                    ((0, b.__privateSet)(this, u, t),
                    (0, b.__privateSet)(this, c, (0, b.__privateGet)(this, a)),
                    (0, b.__privateSet)(
                      this,
                      l,
                      (0, S.replaceEqualDeep)(
                        (0, b.__privateGet)(this, l),
                        t(e)
                      )
                    )),
                  (0, b.__privateGet)(this, l))
                : e;
            }),
            (m = function (e) {
              let t = new Map(
                  (0, b.__privateGet)(this, o).map((e) => [
                    e.options.queryHash,
                    e,
                  ])
                ),
                r = [];
              return (
                e.forEach((e) => {
                  let a = (0, b.__privateGet)(this, n).defaultQueryOptions(e),
                    s = t.get(a.queryHash);
                  s
                    ? r.push({ defaultedQueryOptions: a, observer: s })
                    : r.push({
                        defaultedQueryOptions: a,
                        observer: new w.QueryObserver(
                          (0, b.__privateGet)(this, n),
                          a
                        ),
                      });
                }),
                r
              );
            }),
            (y = function (e, t) {
              let r = (0, b.__privateGet)(this, o).indexOf(e);
              -1 !== r &&
                ((0, b.__privateSet)(
                  this,
                  a,
                  (function (e, t, r) {
                    let n = e.slice(0);
                    return (n[t] = r), n;
                  })((0, b.__privateGet)(this, a), r, t)
                ),
                (0, b.__privateMethod)(this, f, g).call(this));
            }),
            (g = function () {
              var e;
              if (this.hasListeners()) {
                let t = (0, b.__privateGet)(this, l),
                  r = (0, b.__privateMethod)(this, f, h).call(
                    this,
                    (0, b.__privateGet)(this, a),
                    (0, b.__privateGet)(this, d)
                  ),
                  n = (0, b.__privateMethod)(this, f, p).call(
                    this,
                    r,
                    null == (e = (0, b.__privateGet)(this, i))
                      ? void 0
                      : e.combine
                  );
                t !== n &&
                  (0, _.notifyManager).batch(() => {
                    this.listeners.forEach((e) => {
                      e((0, b.__privateGet)(this, a));
                    });
                  });
              }
            });
        },
        {
          "./chunk-PXG64RU4.js": "1XBce",
          "./notifyManager.js": "7Szjc",
          "./queryObserver.js": "a8CcY",
          "./subscribable.js": "lKpgm",
          "./utils.js": "i1o97",
          "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl",
        },
      ],
      "45yP0": [
        function (e, t, r) {
          var n,
            a = e("@parcel/transformer-js/src/esmodule-helpers.js");
          a.defineInteropFlag(r), a.export(r, "QueryCache", () => c);
          var s = e("./chunk-PXG64RU4.js"),
            i = e("./utils.js"),
            o = e("./query.js"),
            l = e("./notifyManager.js"),
            u = e("./subscribable.js"),
            c = class extends u.Subscribable {
              constructor(e = {}) {
                super(),
                  (this.config = e),
                  (0, s.__privateAdd)(this, n),
                  (0, s.__privateSet)(this, n, new Map());
              }
              build(e, t, r) {
                let n = t.queryKey,
                  a = t.queryHash ?? (0, i.hashQueryKeyByOptions)(n, t),
                  s = this.get(a);
                return (
                  s ||
                    ((s = new o.Query({
                      client: e,
                      queryKey: n,
                      queryHash: a,
                      options: e.defaultQueryOptions(t),
                      state: r,
                      defaultOptions: e.getQueryDefaults(n),
                    })),
                    this.add(s)),
                  s
                );
              }
              add(e) {
                (0, s.__privateGet)(this, n).has(e.queryHash) ||
                  ((0, s.__privateGet)(this, n).set(e.queryHash, e),
                  this.notify({ type: "added", query: e }));
              }
              remove(e) {
                let t = (0, s.__privateGet)(this, n).get(e.queryHash);
                t &&
                  (e.destroy(),
                  t === e && (0, s.__privateGet)(this, n).delete(e.queryHash),
                  this.notify({ type: "removed", query: e }));
              }
              clear() {
                (0, l.notifyManager).batch(() => {
                  this.getAll().forEach((e) => {
                    this.remove(e);
                  });
                });
              }
              get(e) {
                return (0, s.__privateGet)(this, n).get(e);
              }
              getAll() {
                return [...(0, s.__privateGet)(this, n).values()];
              }
              find(e) {
                let t = { exact: !0, ...e };
                return this.getAll().find((e) => (0, i.matchQuery)(t, e));
              }
              findAll(e = {}) {
                let t = this.getAll();
                return Object.keys(e).length > 0
                  ? t.filter((t) => (0, i.matchQuery)(e, t))
                  : t;
              }
              notify(e) {
                (0, l.notifyManager).batch(() => {
                  this.listeners.forEach((t) => {
                    t(e);
                  });
                });
              }
              onFocus() {
                (0, l.notifyManager).batch(() => {
                  this.getAll().forEach((e) => {
                    e.onFocus();
                  });
                });
              }
              onOnline() {
                (0, l.notifyManager).batch(() => {
                  this.getAll().forEach((e) => {
                    e.onOnline();
                  });
                });
              }
            };
          n = new WeakMap();
        },
        {
          "./chunk-PXG64RU4.js": "1XBce",
          "./utils.js": "i1o97",
          "./query.js": "lKAnR",
          "./notifyManager.js": "7Szjc",
          "./subscribable.js": "lKpgm",
          "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl",
        },
      ],
      kktev: [
        function (e, t, r) {
          var n,
            a,
            s,
            i,
            o,
            l,
            u,
            c,
            d = e("@parcel/transformer-js/src/esmodule-helpers.js");
          d.defineInteropFlag(r), d.export(r, "QueryClient", () => _);
          var f = e("./chunk-PXG64RU4.js"),
            h = e("./utils.js"),
            p = e("./queryCache.js"),
            m = e("./mutationCache.js"),
            y = e("./focusManager.js"),
            g = e("./onlineManager.js"),
            v = e("./notifyManager.js"),
            b = e("./infiniteQueryBehavior.js"),
            _ = class {
              constructor(e = {}) {
                (0, f.__privateAdd)(this, n),
                  (0, f.__privateAdd)(this, a),
                  (0, f.__privateAdd)(this, s),
                  (0, f.__privateAdd)(this, i),
                  (0, f.__privateAdd)(this, o),
                  (0, f.__privateAdd)(this, l),
                  (0, f.__privateAdd)(this, u),
                  (0, f.__privateAdd)(this, c),
                  (0, f.__privateSet)(
                    this,
                    n,
                    e.queryCache || new p.QueryCache()
                  ),
                  (0, f.__privateSet)(
                    this,
                    a,
                    e.mutationCache || new m.MutationCache()
                  ),
                  (0, f.__privateSet)(this, s, e.defaultOptions || {}),
                  (0, f.__privateSet)(this, i, new Map()),
                  (0, f.__privateSet)(this, o, new Map()),
                  (0, f.__privateSet)(this, l, 0);
              }
              mount() {
                (0, f.__privateWrapper)(this, l)._++,
                  1 === (0, f.__privateGet)(this, l) &&
                    ((0, f.__privateSet)(
                      this,
                      u,
                      (0, y.focusManager).subscribe(async (e) => {
                        e &&
                          (await this.resumePausedMutations(),
                          (0, f.__privateGet)(this, n).onFocus());
                      })
                    ),
                    (0, f.__privateSet)(
                      this,
                      c,
                      (0, g.onlineManager).subscribe(async (e) => {
                        e &&
                          (await this.resumePausedMutations(),
                          (0, f.__privateGet)(this, n).onOnline());
                      })
                    ));
              }
              unmount() {
                var e, t;
                (0, f.__privateWrapper)(this, l)._--,
                  0 === (0, f.__privateGet)(this, l) &&
                    (null == (e = (0, f.__privateGet)(this, u)) || e.call(this),
                    (0, f.__privateSet)(this, u, void 0),
                    null == (t = (0, f.__privateGet)(this, c)) || t.call(this),
                    (0, f.__privateSet)(this, c, void 0));
              }
              isFetching(e) {
                return (0, f.__privateGet)(this, n).findAll({
                  ...e,
                  fetchStatus: "fetching",
                }).length;
              }
              isMutating(e) {
                return (0, f.__privateGet)(this, a).findAll({
                  ...e,
                  status: "pending",
                }).length;
              }
              getQueryData(e) {
                var t;
                let r = this.defaultQueryOptions({ queryKey: e });
                return null ==
                  (t = (0, f.__privateGet)(this, n).get(r.queryHash))
                  ? void 0
                  : t.state.data;
              }
              ensureQueryData(e) {
                let t = this.defaultQueryOptions(e),
                  r = (0, f.__privateGet)(this, n).build(this, t),
                  a = r.state.data;
                return void 0 === a
                  ? this.fetchQuery(e)
                  : (e.revalidateIfStale &&
                      r.isStaleByTime(
                        (0, h.resolveStaleTime)(t.staleTime, r)
                      ) &&
                      this.prefetchQuery(t),
                    Promise.resolve(a));
              }
              getQueriesData(e) {
                return (0, f.__privateGet)(this, n)
                  .findAll(e)
                  .map(({ queryKey: e, state: t }) => {
                    let r = t.data;
                    return [e, r];
                  });
              }
              setQueryData(e, t, r) {
                let a = this.defaultQueryOptions({ queryKey: e }),
                  s = (0, f.__privateGet)(this, n).get(a.queryHash),
                  i = null == s ? void 0 : s.state.data,
                  o = (0, h.functionalUpdate)(t, i);
                if (void 0 !== o)
                  return (0, f.__privateGet)(this, n)
                    .build(this, a)
                    .setData(o, { ...r, manual: !0 });
              }
              setQueriesData(e, t, r) {
                return (0, v.notifyManager).batch(() =>
                  (0, f.__privateGet)(this, n)
                    .findAll(e)
                    .map(({ queryKey: e }) => [e, this.setQueryData(e, t, r)])
                );
              }
              getQueryState(e) {
                var t;
                let r = this.defaultQueryOptions({ queryKey: e });
                return null ==
                  (t = (0, f.__privateGet)(this, n).get(r.queryHash))
                  ? void 0
                  : t.state;
              }
              removeQueries(e) {
                let t = (0, f.__privateGet)(this, n);
                (0, v.notifyManager).batch(() => {
                  t.findAll(e).forEach((e) => {
                    t.remove(e);
                  });
                });
              }
              resetQueries(e, t) {
                let r = (0, f.__privateGet)(this, n);
                return (0, v.notifyManager).batch(
                  () => (
                    r.findAll(e).forEach((e) => {
                      e.reset();
                    }),
                    this.refetchQueries({ type: "active", ...e }, t)
                  )
                );
              }
              cancelQueries(e, t = {}) {
                let r = { revert: !0, ...t },
                  a = (0, v.notifyManager).batch(() =>
                    (0, f.__privateGet)(this, n)
                      .findAll(e)
                      .map((e) => e.cancel(r))
                  );
                return Promise.all(a).then(h.noop).catch(h.noop);
              }
              invalidateQueries(e, t = {}) {
                return (0, v.notifyManager).batch(() =>
                  ((0, f.__privateGet)(this, n)
                    .findAll(e)
                    .forEach((e) => {
                      e.invalidate();
                    }),
                  (null == e ? void 0 : e.refetchType) === "none")
                    ? Promise.resolve()
                    : this.refetchQueries(
                        {
                          ...e,
                          type:
                            (null == e ? void 0 : e.refetchType) ??
                            (null == e ? void 0 : e.type) ??
                            "active",
                        },
                        t
                      )
                );
              }
              refetchQueries(e, t = {}) {
                let r = { ...t, cancelRefetch: t.cancelRefetch ?? !0 },
                  a = (0, v.notifyManager).batch(() =>
                    (0, f.__privateGet)(this, n)
                      .findAll(e)
                      .filter((e) => !e.isDisabled() && !e.isStatic())
                      .map((e) => {
                        let t = e.fetch(void 0, r);
                        return (
                          r.throwOnError || (t = t.catch(h.noop)),
                          "paused" === e.state.fetchStatus
                            ? Promise.resolve()
                            : t
                        );
                      })
                  );
                return Promise.all(a).then(h.noop);
              }
              fetchQuery(e) {
                let t = this.defaultQueryOptions(e);
                void 0 === t.retry && (t.retry = !1);
                let r = (0, f.__privateGet)(this, n).build(this, t);
                return r.isStaleByTime((0, h.resolveStaleTime)(t.staleTime, r))
                  ? r.fetch(t)
                  : Promise.resolve(r.state.data);
              }
              prefetchQuery(e) {
                return this.fetchQuery(e).then(h.noop).catch(h.noop);
              }
              fetchInfiniteQuery(e) {
                return (
                  (e.behavior = (0, b.infiniteQueryBehavior)(e.pages)),
                  this.fetchQuery(e)
                );
              }
              prefetchInfiniteQuery(e) {
                return this.fetchInfiniteQuery(e).then(h.noop).catch(h.noop);
              }
              ensureInfiniteQueryData(e) {
                return (
                  (e.behavior = (0, b.infiniteQueryBehavior)(e.pages)),
                  this.ensureQueryData(e)
                );
              }
              resumePausedMutations() {
                return (0, g.onlineManager).isOnline()
                  ? (0, f.__privateGet)(this, a).resumePausedMutations()
                  : Promise.resolve();
              }
              getQueryCache() {
                return (0, f.__privateGet)(this, n);
              }
              getMutationCache() {
                return (0, f.__privateGet)(this, a);
              }
              getDefaultOptions() {
                return (0, f.__privateGet)(this, s);
              }
              setDefaultOptions(e) {
                (0, f.__privateSet)(this, s, e);
              }
              setQueryDefaults(e, t) {
                (0, f.__privateGet)(this, i).set((0, h.hashKey)(e), {
                  queryKey: e,
                  defaultOptions: t,
                });
              }
              getQueryDefaults(e) {
                let t = [...(0, f.__privateGet)(this, i).values()],
                  r = {};
                return (
                  t.forEach((t) => {
                    (0, h.partialMatchKey)(e, t.queryKey) &&
                      Object.assign(r, t.defaultOptions);
                  }),
                  r
                );
              }
              setMutationDefaults(e, t) {
                (0, f.__privateGet)(this, o).set((0, h.hashKey)(e), {
                  mutationKey: e,
                  defaultOptions: t,
                });
              }
              getMutationDefaults(e) {
                let t = [...(0, f.__privateGet)(this, o).values()],
                  r = {};
                return (
                  t.forEach((t) => {
                    (0, h.partialMatchKey)(e, t.mutationKey) &&
                      Object.assign(r, t.defaultOptions);
                  }),
                  r
                );
              }
              defaultQueryOptions(e) {
                if (e._defaulted) return e;
                let t = {
                  ...(0, f.__privateGet)(this, s).queries,
                  ...this.getQueryDefaults(e.queryKey),
                  ...e,
                  _defaulted: !0,
                };
                return (
                  t.queryHash ||
                    (t.queryHash = (0, h.hashQueryKeyByOptions)(t.queryKey, t)),
                  void 0 === t.refetchOnReconnect &&
                    (t.refetchOnReconnect = "always" !== t.networkMode),
                  void 0 === t.throwOnError && (t.throwOnError = !!t.suspense),
                  !t.networkMode &&
                    t.persister &&
                    (t.networkMode = "offlineFirst"),
                  t.queryFn === h.skipToken && (t.enabled = !1),
                  t
                );
              }
              defaultMutationOptions(e) {
                return (null == e ? void 0 : e._defaulted)
                  ? e
                  : {
                      ...(0, f.__privateGet)(this, s).mutations,
                      ...((null == e ? void 0 : e.mutationKey) &&
                        this.getMutationDefaults(e.mutationKey)),
                      ...e,
                      _defaulted: !0,
                    };
              }
              clear() {
                (0, f.__privateGet)(this, n).clear(),
                  (0, f.__privateGet)(this, a).clear();
              }
            };
          (n = new WeakMap()),
            (a = new WeakMap()),
            (s = new WeakMap()),
            (i = new WeakMap()),
            (o = new WeakMap()),
            (l = new WeakMap()),
            (u = new WeakMap()),
            (c = new WeakMap());
        },
        {
          "./chunk-PXG64RU4.js": "1XBce",
          "./utils.js": "i1o97",
          "./queryCache.js": "45yP0",
          "./mutationCache.js": "hR5A9",
          "./focusManager.js": "KTeCs",
          "./onlineManager.js": "gKrCe",
          "./notifyManager.js": "7Szjc",
          "./infiniteQueryBehavior.js": "b8Wgk",
          "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl",
        },
      ],
      kCMwc: [
        function (e, t, r) {
          var n = e("@parcel/transformer-js/src/esmodule-helpers.js");
          n.defineInteropFlag(r), n.export(r, "useQueries", () => d);
          var a = e("react"),
            s = e("@tanstack/query-core"),
            i = e("./QueryClientProvider.js"),
            o = e("./IsRestoringProvider.js"),
            l = e("./QueryErrorResetBoundary.js"),
            u = e("./errorBoundaryUtils.js"),
            c = e("./suspense.js");
          function d({ queries: e, ...t }, r) {
            let n = (0, i.useQueryClient)(r),
              d = (0, o.useIsRestoring)(),
              f = (0, l.useQueryErrorResetBoundary)(),
              h = a.useMemo(
                () =>
                  e.map((e) => {
                    let t = n.defaultQueryOptions(e);
                    return (
                      (t._optimisticResults = d ? "isRestoring" : "optimistic"),
                      t
                    );
                  }),
                [e, n, d]
              );
            h.forEach((e) => {
              (0, c.ensureSuspenseTimers)(e),
                (0, u.ensurePreventErrorBoundaryRetry)(e, f);
            }),
              (0, u.useClearResetErrorBoundary)(f);
            let [p] = a.useState(() => new s.QueriesObserver(n, h, t)),
              [m, y, g] = p.getOptimisticResult(h, t.combine),
              v = !d && !1 !== t.subscribed;
            a.useSyncExternalStore(
              a.useCallback(
                (e) =>
                  v ? p.subscribe((0, s.notifyManager).batchCalls(e)) : s.noop,
                [p, v]
              ),
              () => p.getCurrentResult(),
              () => p.getCurrentResult()
            ),
              a.useEffect(() => {
                p.setQueries(h, t);
              }, [h, t, p]);
            let b = m.some((e, t) => (0, c.shouldSuspend)(h[t], e)),
              _ = b
                ? m.flatMap((e, t) => {
                    let r = h[t];
                    if (r) {
                      let t = new s.QueryObserver(n, r);
                      if ((0, c.shouldSuspend)(r, e))
                        return (0, c.fetchOptimistic)(r, t, f);
                      (0, c.willFetch)(e, d) && (0, c.fetchOptimistic)(r, t, f);
                    }
                    return [];
                  })
                : [];
            if (_.length > 0) throw Promise.all(_);
            let w = m.find((e, t) => {
              let r = h[t];
              return (
                r &&
                (0, u.getHasError)({
                  result: e,
                  errorResetBoundary: f,
                  throwOnError: r.throwOnError,
                  query: n.getQueryCache().get(r.queryHash),
                  suspense: r.suspense,
                })
              );
            });
            if (null == w ? void 0 : w.error) throw w.error;
            return y(g());
          }
        },
        {
          react: "329PG",
          "@tanstack/query-core": "gPXYf",
          "./QueryClientProvider.js": "efkXA",
          "./IsRestoringProvider.js": "afxv8",
          "./QueryErrorResetBoundary.js": "7SCo4",
          "./errorBoundaryUtils.js": "1uRo3",
          "./suspense.js": "2FtPv",
          "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl",
        },
      ],
      efkXA: [
        function (e, t, r) {
          var n = e("@parcel/transformer-js/src/esmodule-helpers.js");
          n.defineInteropFlag(r),
            n.export(r, "QueryClientContext", () => i),
            n.export(r, "QueryClientProvider", () => l),
            n.export(r, "useQueryClient", () => o);
          var a = e("react"),
            s = e("react/jsx-runtime"),
            i = a.createContext(void 0),
            o = (e) => {
              let t = a.useContext(i);
              if (e) return e;
              if (!t)
                throw Error(
                  "No QueryClient set, use QueryClientProvider to set one"
                );
              return t;
            },
            l = ({ client: e, children: t }) => (
              a.useEffect(
                () => (
                  e.mount(),
                  () => {
                    e.unmount();
                  }
                ),
                [e]
              ),
              (0, s.jsx)(i.Provider, { value: e, children: t })
            );
        },
        {
          react: "329PG",
          "react/jsx-runtime": "8iOxN",
          "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl",
        },
      ],
      afxv8: [
        function (e, t, r) {
          var n = e("@parcel/transformer-js/src/esmodule-helpers.js");
          n.defineInteropFlag(r),
            n.export(r, "IsRestoringProvider", () => o),
            n.export(r, "useIsRestoring", () => i);
          var a = e("react"),
            s = a.createContext(!1),
            i = () => a.useContext(s),
            o = s.Provider;
        },
        {
          react: "329PG",
          "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl",
        },
      ],
      "7SCo4": [
        function (e, t, r) {
          var n = e("@parcel/transformer-js/src/esmodule-helpers.js");
          n.defineInteropFlag(r),
            n.export(r, "QueryErrorResetBoundary", () => u),
            n.export(r, "useQueryErrorResetBoundary", () => l);
          var a = e("react"),
            s = e("react/jsx-runtime");
          function i() {
            let e = !1;
            return {
              clearReset: () => {
                e = !1;
              },
              reset: () => {
                e = !0;
              },
              isReset: () => e,
            };
          }
          var o = a.createContext(i()),
            l = () => a.useContext(o),
            u = ({ children: e }) => {
              let [t] = a.useState(() => i());
              return (0, s.jsx)(o.Provider, {
                value: t,
                children: "function" == typeof e ? e(t) : e,
              });
            };
        },
        {
          react: "329PG",
          "react/jsx-runtime": "8iOxN",
          "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl",
        },
      ],
      "1uRo3": [
        function (e, t, r) {
          var n = e("@parcel/transformer-js/src/esmodule-helpers.js");
          n.defineInteropFlag(r),
            n.export(r, "ensurePreventErrorBoundaryRetry", () => i),
            n.export(r, "getHasError", () => l),
            n.export(r, "useClearResetErrorBoundary", () => o);
          var a = e("react"),
            s = e("@tanstack/query-core"),
            i = (e, t) => {
              (e.suspense ||
                e.throwOnError ||
                e.experimental_prefetchInRender) &&
                !t.isReset() &&
                (e.retryOnMount = !1);
            },
            o = (e) => {
              a.useEffect(() => {
                e.clearReset();
              }, [e]);
            },
            l = ({
              result: e,
              errorResetBoundary: t,
              throwOnError: r,
              query: n,
              suspense: a,
            }) =>
              e.isError &&
              !t.isReset() &&
              !e.isFetching &&
              n &&
              ((a && void 0 === e.data) ||
                (0, s.shouldThrowError)(r, [e.error, n]));
        },
        {
          react: "329PG",
          "@tanstack/query-core": "gPXYf",
          "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl",
        },
      ],
      "2FtPv": [
        function (e, t, r) {
          var n = e("@parcel/transformer-js/src/esmodule-helpers.js");
          n.defineInteropFlag(r),
            n.export(r, "defaultThrowOnError", () => a),
            n.export(r, "ensureSuspenseTimers", () => s),
            n.export(r, "fetchOptimistic", () => l),
            n.export(r, "shouldSuspend", () => o),
            n.export(r, "willFetch", () => i);
          var a = (e, t) => void 0 === t.state.data,
            s = (e) => {
              if (e.suspense) {
                let t = (e) => ("static" === e ? e : Math.max(e ?? 1e3, 1e3)),
                  r = e.staleTime;
                (e.staleTime =
                  "function" == typeof r ? (...e) => t(r(...e)) : t(r)),
                  "number" == typeof e.gcTime &&
                    (e.gcTime = Math.max(e.gcTime, 1e3));
              }
            },
            i = (e, t) => e.isLoading && e.isFetching && !t,
            o = (e, t) => (null == e ? void 0 : e.suspense) && t.isPending,
            l = (e, t, r) =>
              t.fetchOptimistic(e).catch(() => {
                r.clearReset();
              });
        },
        { "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl" },
      ],
      gme6X: [
        function (e, t, r) {
          var n = e("@parcel/transformer-js/src/esmodule-helpers.js");
          n.defineInteropFlag(r), n.export(r, "useQuery", () => i);
          var a = e("@tanstack/query-core"),
            s = e("./useBaseQuery.js");
          function i(e, t) {
            return (0, s.useBaseQuery)(e, a.QueryObserver, t);
          }
        },
        {
          "@tanstack/query-core": "gPXYf",
          "./useBaseQuery.js": "foef3",
          "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl",
        },
      ],
      foef3: [
        function (e, t, r) {
          var n = e("@parcel/transformer-js/src/esmodule-helpers.js");
          n.defineInteropFlag(r), n.export(r, "useBaseQuery", () => d);
          var a = e("react"),
            s = e("@tanstack/query-core"),
            i = e("./QueryClientProvider.js"),
            o = e("./QueryErrorResetBoundary.js"),
            l = e("./errorBoundaryUtils.js"),
            u = e("./IsRestoringProvider.js"),
            c = e("./suspense.js");
          function d(e, t, r) {
            var n, d, f, h, p;
            let m = (0, u.useIsRestoring)(),
              y = (0, o.useQueryErrorResetBoundary)(),
              g = (0, i.useQueryClient)(r),
              v = g.defaultQueryOptions(e);
            null ==
              (d =
                null == (n = g.getDefaultOptions().queries)
                  ? void 0
                  : n._experimental_beforeQuery) || d.call(n, v),
              (v._optimisticResults = m ? "isRestoring" : "optimistic"),
              (0, c.ensureSuspenseTimers)(v),
              (0, l.ensurePreventErrorBoundaryRetry)(v, y),
              (0, l.useClearResetErrorBoundary)(y);
            let b = !g.getQueryCache().get(v.queryHash),
              [_] = a.useState(() => new t(g, v)),
              w = _.getOptimisticResult(v),
              x = !m && !1 !== e.subscribed;
            if (
              (a.useSyncExternalStore(
                a.useCallback(
                  (e) => {
                    let t = x
                      ? _.subscribe((0, s.notifyManager).batchCalls(e))
                      : s.noop;
                    return _.updateResult(), t;
                  },
                  [_, x]
                ),
                () => _.getCurrentResult(),
                () => _.getCurrentResult()
              ),
              a.useEffect(() => {
                _.setOptions(v);
              }, [v, _]),
              (0, c.shouldSuspend)(v, w))
            )
              throw (0, c.fetchOptimistic)(v, _, y);
            if (
              (0, l.getHasError)({
                result: w,
                errorResetBoundary: y,
                throwOnError: v.throwOnError,
                query: g.getQueryCache().get(v.queryHash),
                suspense: v.suspense,
              })
            )
              throw w.error;
            if (
              (null ==
                (h =
                  null == (f = g.getDefaultOptions().queries)
                    ? void 0
                    : f._experimental_afterQuery) || h.call(f, v, w),
              v.experimental_prefetchInRender &&
                !s.isServer &&
                (0, c.willFetch)(w, m))
            ) {
              let e = b
                ? (0, c.fetchOptimistic)(v, _, y)
                : null == (p = g.getQueryCache().get(v.queryHash))
                ? void 0
                : p.promise;
              null == e ||
                e.catch(s.noop).finally(() => {
                  _.updateResult();
                });
            }
            return v.notifyOnChangeProps ? w : _.trackResult(w);
          }
        },
        {
          react: "329PG",
          "@tanstack/query-core": "gPXYf",
          "./QueryClientProvider.js": "efkXA",
          "./QueryErrorResetBoundary.js": "7SCo4",
          "./errorBoundaryUtils.js": "1uRo3",
          "./IsRestoringProvider.js": "afxv8",
          "./suspense.js": "2FtPv",
          "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl",
        },
      ],
      dvRni: [
        function (e, t, r) {
          var n = e("@parcel/transformer-js/src/esmodule-helpers.js");
          n.defineInteropFlag(r), n.export(r, "useMutation", () => o);
          var a = e("react"),
            s = e("@tanstack/query-core"),
            i = e("./QueryClientProvider.js");
          function o(e, t) {
            let r = (0, i.useQueryClient)(t),
              [n] = a.useState(() => new s.MutationObserver(r, e));
            a.useEffect(() => {
              n.setOptions(e);
            }, [n, e]);
            let o = a.useSyncExternalStore(
                a.useCallback(
                  (e) => n.subscribe((0, s.notifyManager).batchCalls(e)),
                  [n]
                ),
                () => n.getCurrentResult(),
                () => n.getCurrentResult()
              ),
              l = a.useCallback(
                (e, t) => {
                  n.mutate(e, t).catch(s.noop);
                },
                [n]
              );
            if (
              o.error &&
              (0, s.shouldThrowError)(n.options.throwOnError, [o.error])
            )
              throw o.error;
            return { ...o, mutate: l, mutateAsync: o.mutate };
          }
        },
        {
          react: "329PG",
          "@tanstack/query-core": "gPXYf",
          "./QueryClientProvider.js": "efkXA",
          "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl",
        },
      ],
      "3HXw3": [
        function (e, t, r) {
          var n = e("@parcel/transformer-js/src/esmodule-helpers.js");
          n.defineInteropFlag(r), n.export(r, "useInfiniteQuery", () => i);
          var a = e("@tanstack/query-core"),
            s = e("./useBaseQuery.js");
          function i(e, t) {
            return (0, s.useBaseQuery)(e, a.InfiniteQueryObserver, t);
          }
        },
        {
          "@tanstack/query-core": "gPXYf",
          "./useBaseQuery.js": "foef3",
          "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl",
        },
      ],
      "6j5n1": [
        function (e, t, r) {
          var n = e("@parcel/transformer-js/src/esmodule-helpers.js");
          n.defineInteropFlag(r), n.export(r, "queryHandlers", () => d);
          var a = e("./fund-handlers"),
            s = e("./stock-handlers"),
            i = e("./cube-handlers"),
            o = e("./im-handlers"),
            l = e("~api"),
            u = e("../services/notification-service"),
            c = e("../services/badge-service");
          let d = {
            ...a.fundHandlers,
            ...s.stockHandlers,
            ...i.cubeHandlers,
            ...o.imHandlers,
            ping: async () =>
              await (0, l.apiRequest)(
                "https://extension.xueqiuzuhe.com/api/v1/ping",
                { method: "GET" }
              ),
            stock_list: async (e) => {
              try {
                let { category: t, pid: r } = e,
                  n = `https://stock.xueqiu.com/v5/stock/portfolio/stock/list.json?size=1000&category=${t}&pid=${r}`,
                  a = await fetch(n),
                  s = await a.json();
                return s;
              } catch (e) {
                throw (console.error("Error fetching stock list:", e), e);
              }
            },
            portfolio_groups: async (e) => {
              try {
                let t = await fetch(
                    `https://stock.xueqiu.com/v5/stock/portfolio/all.json?uid=${e.uid}`
                  ),
                  r = await t.json();
                return r;
              } catch (e) {
                throw (console.error("Error fetching portfolio groups:", e), e);
              }
            },
            stock_bar_icon: async (e) => {
              try {
                let t = await fetch(
                    `https://stock.xueqiu.com/v5/stock/bar/icon.json?symbol=${e.symbol}`
                  ),
                  r = await t.json();
                return r;
              } catch (e) {
                throw (console.error("Error fetching stock bar icon:", e), e);
              }
            },
            add_follow: async (e) => {
              try {
                let t = await fetch(
                    "https://xueqiu.com/service/v5/stock/portfolio/stock/add",
                    {
                      method: "POST",
                      headers: {
                        "Content-Type": "application/x-www-form-urlencoded",
                      },
                      body: `symbols=${e.symbols}`,
                    }
                  ),
                  r = await t.json();
                return r;
              } catch (e) {
                throw (console.error("Error adding follow:", e), e);
              }
            },
            cancel_follow: async (e) => {
              try {
                let t = await fetch(
                    "https://xueqiu.com/service/v5/stock/portfolio/stock/cancel",
                    {
                      method: "POST",
                      headers: {
                        "Content-Type": "application/x-www-form-urlencoded",
                      },
                      body: `symbols=${e.symbols}`,
                    }
                  ),
                  r = await t.json();
                return r;
              } catch (e) {
                throw (console.error("Error canceling follow:", e), e);
              }
            },
            portfolio_list: async (e) => {
              try {
                let { symbol: t, system: r = !0 } = e,
                  n = `https://stock.xueqiu.com/v5/stock/portfolio/list.json?symbol=${t}&system=${
                    r || !0
                  }`,
                  a = await fetch(n),
                  s = await a.json();
                return s;
              } catch (e) {
                throw (console.error("Error fetching portfolio list:", e), e);
              }
            },
            modify_portfolio: async (e) => {
              try {
                let { symbols: t, pnames: r, category: n = 1 } = e,
                  a = await fetch(
                    "https://stock.xueqiu.com/v5/stock/portfolio/stock/modify_portfolio.json",
                    {
                      method: "POST",
                      headers: {
                        "Content-Type": "application/x-www-form-urlencoded",
                      },
                      body: `symbols=${t}&pnames=${r}&category=${n}`,
                    }
                  ),
                  s = await a.json();
                return s;
              } catch (e) {
                throw (console.error("Error modifying portfolio:", e), e);
              }
            },
            order_modify: async (e) => {
              try {
                let { pid: t, symbols: r } = e,
                  n = await fetch(
                    "https://stock.xueqiu.com/v5/stock/portfolio/stock/order_modify.json",
                    {
                      method: "POST",
                      headers: {
                        "Content-Type": "application/x-www-form-urlencoded",
                      },
                      body: `pid=${t}&symbols=${r}`,
                    }
                  ),
                  a = await n.json();
                return a;
              } catch (e) {
                throw (console.error("Error modifying order:", e), e);
              }
            },
            test_notification: async () => {
              try {
                return (
                  await (0, u.testNotificationService)(),
                  {
                    success: !0,
                    message: "\u6d4b\u8bd5\u901a\u77e5\u5df2\u53d1\u9001",
                  }
                );
              } catch (e) {
                throw (console.error("Error testing notification:", e), e);
              }
            },
            notification_service_status: async () => {
              try {
                return (0, u.getNotificationServiceStatus)();
              } catch (e) {
                throw (
                  (console.error(
                    "Error getting notification service status:",
                    e
                  ),
                  e)
                );
              }
            },
            rebalance_badge_test: async () => {
              try {
                return (
                  await (0, c.incrementRebalanceBadgeCount)(1),
                  {
                    success: !0,
                    message: "\u8c03\u4ed3Badge\u8ba1\u6570\u5df2\u589e\u52a0",
                  }
                );
              } catch (e) {
                throw (console.error("Error testing rebalance badge:", e), e);
              }
            },
            rebalance_badge_clear: async () => {
              try {
                return (
                  await (0, c.clearRebalanceBadgeCount)(),
                  {
                    success: !0,
                    message: "\u8c03\u4ed3Badge\u8ba1\u6570\u5df2\u6e05\u9664",
                  }
                );
              } catch (e) {
                throw (console.error("Error clearing rebalance badge:", e), e);
              }
            },
            rebalance_badge_count: async () => {
              try {
                let e = await (0, c.getRebalanceBadgeCount)();
                return { count: e };
              } catch (e) {
                throw (
                  (console.error("Error getting rebalance badge count:", e), e)
                );
              }
            },
            auth_refresh: async (e) => {
              try {
                let t = await fetch(
                    "https://extension.xueqiuzuhe.com/api/v1/auth/refresh",
                    {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify(e),
                    }
                  ),
                  r = await t.json();
                return r;
              } catch (e) {
                throw (console.error("Error refreshing auth:", e), e);
              }
            },
          };
        },
        {
          "./fund-handlers": "1tEmw",
          "./stock-handlers": "wrMhw",
          "./cube-handlers": "kJyQa",
          "./im-handlers": "1BZu0",
          "~api": "jSK9j",
          "../services/notification-service": "6ASlS",
          "../services/badge-service": "bzf26",
          "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl",
        },
      ],
      "1tEmw": [
        function (e, t, r) {
          var n = e("@parcel/transformer-js/src/esmodule-helpers.js");
          n.defineInteropFlag(r), n.export(r, "fundHandlers", () => a);
          let a = {
            async relatedFundsQuery(e) {
              try {
                let { count: t, page: r, q: n } = e,
                  a = encodeURIComponent(n),
                  s = await fetch(
                    `https://api.xueqiu.com/query/v1/search/related_fund.json?count=${t}&page=${r}&q=${a}`
                  );
                return await s.json();
              } catch (e) {
                throw (console.error("Error fetching related funds:", e), e);
              }
            },
            async fundGrowthChart(e) {
              try {
                let t = await fetch(
                  `https://danjuanfunds.com/djapi/fund/growth/${e.fundCode}` +
                    (e.period ? `?day=${e.period}` : "")
                );
                return await t.json();
              } catch (e) {
                throw (
                  (console.error("Error fetching fund growth chart:", e), e)
                );
              }
            },
            async fundBaseInfo(e) {
              try {
                let t = await fetch(
                  `https://danjuanfunds.com/djapi/fund/${e.fundCode}`
                );
                return await t.json();
              } catch (e) {
                throw (console.error("Error fetching fund base info:", e), e);
              }
            },
            async fundTabList(e) {
              try {
                let t = await fetch(
                  `https://danjuanfunds.com/djapi/fundx/activity/x/web/getFundTabList?fund_code=${e.fundCode}`
                );
                return await t.json();
              } catch (e) {
                throw (console.error("Error fetching fund tab list:", e), e);
              }
            },
            async fundManagerList(e) {
              try {
                let t = await fetch(
                  `https://danjuanfunds.com/djapi/fundx/base/fund/record/manager/list?fund_code=${e.fundCode}&post_status=1`
                );
                return await t.json();
              } catch (e) {
                throw (
                  (console.error("Error fetching fund manager list:", e), e)
                );
              }
            },
            async fundWinRate(e) {
              try {
                let t = await fetch(
                  `https://danjuanfunds.com/djapi/fundx/base/fund/win/rate/${e.fundCode}`
                );
                return await t.json();
              } catch (e) {
                throw (console.error("Error fetching fund win rate:", e), e);
              }
            },
            async fundIndexAnalysis(e) {
              try {
                let t = await fetch(
                  `https://danjuanfunds.com/djapi/fund/base/quote/data/index/analysis/${e.fundCode}`
                );
                return await t.json();
              } catch (e) {
                throw (
                  (console.error("Error fetching fund index analysis:", e), e)
                );
              }
            },
            async fundHoldings(e) {
              try {
                let t = await fetch(
                  `https://danjuanfunds.com/djapi/fundx/base/fund/record/asset/percent?fund_code=${e.fundCode}`
                );
                return await t.json();
              } catch (e) {
                throw (console.error("Error fetching fund holdings:", e), e);
              }
            },
            async fundAchievementAnalysis(e) {
              try {
                let t = await fetch(
                  `https://danjuanfunds.com/djapi/fundx/base/fund/achievement/analysis?fund_code=${e.fundCode}`
                );
                return await t.json();
              } catch (e) {
                throw (
                  (console.error(
                    "Error fetching fund achievement analysis:",
                    e
                  ),
                  e)
                );
              }
            },
            async fundBaseInfoByFdCodes(e) {
              try {
                let t = await fetch(
                  `https://danjuanfunds.com/djapi/fundx/autoinvest/quote/fund/info?fd_codes=${e.fd_codes}`
                );
                return await t.json();
              } catch (e) {
                throw (
                  (console.error(
                    "Error fetching fund base info by fd_codes:",
                    e
                  ),
                  e)
                );
              }
            },
            async fundDeriveds(e) {
              try {
                let t = await fetch(
                  `https://fund.xueqiu.com/dj/open/fund/deriveds?codes=${e.codes}`
                );
                return await t.json();
              } catch (e) {
                throw (console.error("Error fetching fund deriveds:", e), e);
              }
            },
          };
        },
        { "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl" },
      ],
      wrMhw: [
        function (e, t, r) {
          var n = e("@parcel/transformer-js/src/esmodule-helpers.js");
          n.defineInteropFlag(r), n.export(r, "stockHandlers", () => s);
          var a = e("../services/search-service");
          let s = {
            companyProfileQuery: async (e) => {
              try {
                let t = await fetch(
                    `https://stock.xueqiu.com//v5/stock/f10/${e.region}/company.json?symbol=${e.symbol}`,
                    { headers: { Accept: "application/json" } }
                  ),
                  r = await t.json();
                return r.data.company;
              } catch (e) {
                throw (console.error("Error fetching company profile:", e), e);
              }
            },
            mainIndicatorQuery: async (e) => {
              try {
                let t = await fetch(
                    `https://stock.xueqiu.com/v5/stock/f10/${e.region}/indicator.json?symbol=${e.symbol}`,
                    { headers: { Accept: "application/json" } }
                  ),
                  r = await t.json();
                return r?.data?.items?.[0] || null;
              } catch (e) {
                throw (console.error("Error fetching main indicator:", e), e);
              }
            },
            businessAnalysisQuery: async (e) => {
              try {
                let t = e.count ?? 5,
                  r = await fetch(
                    `https://stock.xueqiu.com/v5/stock/finance/${e.region}/business.json?count=${t}&symbol=${e.symbol}`,
                    { headers: { Accept: "application/json" } }
                  ),
                  n = await r.json();
                return n?.data ?? null;
              } catch (e) {
                throw (
                  (console.error("Error fetching business analysis:", e), e)
                );
              }
            },
            stockQuotes: async (e) => {
              try {
                let t = await fetch(
                  `https://stock.xueqiu.com/v5/stock/quote.json?symbol=${e.symbol}&extend=detail`
                );
                return await t.json();
              } catch (e) {
                throw (console.error("Error fetching stock quotes:", e), e);
              }
            },
            realTimeQuote: async (e) => {
              try {
                let t = await fetch(
                  `https://stock.xueqiu.com/v5/stock/realtime/quotec.json?symbol=${e.symbols.join(
                    ","
                  )}`
                );
                return await t.json();
              } catch (e) {
                throw Error(`Failed to fetch real-time quote: ${e.message}`);
              }
            },
            stockMinutes: async (e) => {
              try {
                let t = await fetch(
                  `https://stock.xueqiu.com/v5/stock/chart/minute.json?symbol=${e.symbol}&period=${e.period}`
                );
                return await t.json();
              } catch (e) {
                throw Error(`Failed to fetch stock minutes: ${e.message}`);
              }
            },
            kline: async (e) => {
              try {
                let t = await fetch(
                  `https://stock.xueqiu.com/v5/stock/chart/kline.json?symbol=${e.symbol}&begin=${e.begin}&period=${e.period}&type=${e.type}&count=-${e.count}`
                );
                return await t.json();
              } catch (e) {
                throw Error(`Failed to fetch kline: ${e.message}`);
              }
            },
            tradeHistory: async (e) => {
              try {
                let t = await fetch(
                  `https://stock.xueqiu.com/v5/stock/history/trade.json?symbol=${e.symbol}&count=10`
                );
                return await t.json();
              } catch (e) {
                throw (console.error("Error fetching trade history:", e), e);
              }
            },
            portfolios: async () => {
              try {
                let e = await fetch(
                  "https://stock.xueqiu.com/v5/stock/portfolio/stock/list.json?size=1000&category=3&pid=-120"
                );
                return await e.json();
              } catch (e) {
                throw e;
              }
            },
            search: async (e) =>
              e.query
                ? await (0, a.searchStocks)(e.query)
                : { stocks: [], cubes: [] },
            conceptCorrelationQuery: async (e) => {
              try {
                let t = await fetch(
                  `https://stock.xueqiu.com/v5/stock/f10/${e.region}/concept/subject/correlation.json?page=${e.page}&size=${e.size}&symbol=${e.symbol}`,
                  { headers: { Accept: "application/json" } }
                );
                return await t.json();
              } catch (e) {
                throw (
                  (console.error("Error fetching concept correlation:", e), e)
                );
              }
            },
            relevantStocksQuery: async (e) => {
              try {
                let t = await fetch(
                  `https://stock.xueqiu.com/v5/stock/quote/relevant.json?symbol=${e.symbol}`
                );
                return await t.json();
              } catch (e) {
                throw (console.error("Error fetching relevant stocks:", e), e);
              }
            },
            capitalFlowQuery: async (e) => {
              try {
                let t = await fetch(
                  `https://stock.xueqiu.com/v5/stock/capital/distribution.json?symbol=${e.symbol}`,
                  { headers: { Accept: "application/json" } }
                );
                return await t.json();
              } catch (e) {
                throw (console.error("Error fetching capital flow:", e), e);
              }
            },
            capitalFlowHistoryQuery: async (e) => {
              try {
                let t = await fetch(
                  `https://stock.xueqiu.com/v5/stock/capital/history.json?count=20&symbol=${e.symbol}`,
                  { headers: { Accept: "application/json" } }
                );
                return await t.json();
              } catch (e) {
                throw (
                  (console.error("Error fetching capital flow history:", e), e)
                );
              }
            },
            stock_quotes: async (e) => {
              try {
                let t = await fetch(
                    `https://stock.xueqiu.com/v5/stock/quotep.json?stockid=${e.stockids}`
                  ),
                  r = await t.json();
                return r;
              } catch (e) {
                throw (console.error("Failed to fetch stock quotes:", e), e);
              }
            },
            watchlist: async (e) => {
              try {
                let t = await fetch(
                    `https://stock.xueqiu.com/v5/stock/portfolio/stock/watchlist.json?page=1&pid=-1&size=2000&smart_order=0&uid=${e.uid}`
                  ),
                  r = await t.json();
                return r;
              } catch (e) {
                throw e;
              }
            },
            stock_batch_quote: async (e) => {
              try {
                let t = await fetch(
                    `https://stock.xueqiu.com/v5/stock/batch/quote.json?extend=detail&is_delay_ft=1&is_delay_hk=0&symbol=${e.symbols.join(
                      ","
                    )}`
                  ),
                  r = await t.json();
                return r;
              } catch (e) {
                throw (console.error("Failed to fetch stock quotes:", e), e);
              }
            },
            index_constituents: async (e) => {
              try {
                let {
                    index_symbol: t,
                    page: r = 1,
                    size: n = 50,
                    order: a = "desc",
                    order_by: s = "percent",
                    type: i = "sh_sz",
                  } = e,
                  o = `https://stock.xueqiu.com/v5/stock/screener/quote/list.json?gray=1&index_symbol=${t}&order=${a}&order_by=${s}&page=${r}&size=${n}&type=${i}`,
                  l = await fetch(o),
                  u = await l.json();
                return u;
              } catch (e) {
                throw (
                  (console.error("Failed to fetch index constituents:", e), e)
                );
              }
            },
            related_etf: async (e) => {
              try {
                let t = `https://stock.xueqiu.com/v5/stock/index/etf.json?symbol=${e.symbol}`,
                  r = await fetch(t),
                  n = await r.json();
                return n;
              } catch (e) {
                throw (console.error("Failed to fetch related etf:", e), e);
              }
            },
            fund_intro: async (e) => {
              try {
                let t = `https://stock.xueqiu.com/v5/stock/f10/fund/intro.json?symbol=${e.symbol}`,
                  r = await fetch(t),
                  n = await r.json();
                return n;
              } catch (e) {
                throw (console.error("Failed to fetch fund intro:", e), e);
              }
            },
            fund_top_stock: async (e) => {
              try {
                let t = `https://stock.xueqiu.com/v5/stock/f10/fund/top_stock.json?symbol=${e.symbol}`;
                e.ed && (t += `&ed=${e.ed}`);
                let r = await fetch(t),
                  n = await r.json();
                return n;
              } catch (e) {
                throw (console.error("Failed to fetch fund top stock:", e), e);
              }
            },
            fund_top_holders: async (e) => {
              try {
                let t = `https://stock.xueqiu.com/v5/stock/f10/fund/top_holders.json?symbol=${e.symbol}`;
                e.ed && (t += `&ed=${e.ed}`);
                let r = await fetch(t),
                  n = await r.json();
                return n;
              } catch (e) {
                throw (
                  (console.error("Failed to fetch fund top holders:", e), e)
                );
              }
            },
            fund_scales: async (e) => {
              try {
                let t = e.count ?? 20,
                  r = `https://stock.xueqiu.com/v5/stock/f10/fund/scales.json?symbol=${e.symbol}&count=${t}`,
                  n = await fetch(r),
                  a = await n.json();
                return a;
              } catch (e) {
                throw (console.error("Failed to fetch fund scales:", e), e);
              }
            },
            fund_asset_portfolio: async (e) => {
              try {
                let t = `https://stock.xueqiu.com/v5/stock/f10/fund/asset_portfolio.json?symbol=${e.symbol}`;
                e.ed && (t += `&ed=${e.ed}`);
                let r = await fetch(t),
                  n = await r.json();
                return n;
              } catch (e) {
                throw (
                  (console.error("Failed to fetch fund asset portfolio:", e), e)
                );
              }
            },
          };
        },
        {
          "../services/search-service": "gm2SE",
          "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl",
        },
      ],
      gm2SE: [
        function (e, t, r) {
          var n = e("@parcel/transformer-js/src/esmodule-helpers.js");
          async function a(e) {
            try {
              let [t, r] = await Promise.all([
                  fetch(
                    `https://xueqiu.com/query/v1/suggest_stock.json?q=${encodeURIComponent(
                      e
                    )}`
                  ),
                  fetch(
                    `https://xueqiu.com/query/v1/search/cube.json?q=${encodeURIComponent(
                      e
                    )}&count=10&page=1`
                  ),
                ]),
                n = await t.json(),
                a = await r.json(),
                s = [];
              return (
                Array.isArray(a?.data)
                  ? (s = a.data.flatMap((e) =>
                      Array.isArray(e?.list) ? e.list : []
                    ))
                  : Array.isArray(a?.list)
                  ? (s = a.list)
                  : Array.isArray(a?.data?.list) && (s = a.data.list),
                { stocks: n?.data || [], cubes: s }
              );
            } catch (e) {
              throw e;
            }
          }
          n.defineInteropFlag(r), n.export(r, "searchStocks", () => a);
        },
        { "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl" },
      ],
      kJyQa: [
        function (e, t, r) {
          var n = e("@parcel/transformer-js/src/esmodule-helpers.js");
          n.defineInteropFlag(r), n.export(r, "cubeHandlers", () => a);
          let a = {
            async cube_quotes(e) {
              let t = e.codes;
              if (!t.length) return {};
              let r = await fetch(
                `https://stock.xueqiu.com/cubes/quote.json?code=${t.join(",")}`
              );
              return await r.json();
            },
            async cube_max_draw(e) {
              try {
                let t = await fetch(
                    `https://xueqiu.com/cubes/analyst/histo/stat.json?type=max_draw&cube_symbol=${e.cube_symbol}`
                  ),
                  r = await t.json();
                return r;
              } catch (e) {
                throw e;
              }
            },
            async cube_rank_percent(e) {
              try {
                let t = await fetch(
                    `https://xueqiu.com/cubes/data/rank_percent.json?cube_symbol=${e.cube_symbol}&cube_id=${e.cube_id}&market=cn&dimension=annual`
                  ),
                  r = await t.json();
                return r;
              } catch (e) {
                throw (
                  (console.error("Error fetching cube rank percent:", e), e)
                );
              }
            },
            async cube_rank_summary(e) {
              try {
                let t = await fetch(
                    `https://xueqiu.com/cubes/rank/summary.json?symbol=${e.cube_symbol}`
                  ),
                  r = await t.json();
                return r;
              } catch (e) {
                throw (
                  (console.error("Error fetching cube rank summary:", e), e)
                );
              }
            },
            async cube_show(e) {
              try {
                let t = await fetch(
                    `https://api.xueqiu.com/cubes/show.json?mix_rebalancing=true&ret_last_buy_rb_gid=true&symbol=${e.cube_symbol}`
                  ),
                  r = await t.json();
                return r;
              } catch (e) {
                throw e;
              }
            },
            async user_show(e) {
              try {
                let t = await fetch(
                    `https://api.xueqiu.com/user/show.json?id=${e.user_id}`
                  ),
                  r = await t.json();
                return r;
              } catch (e) {
                throw e;
              }
            },
            async user_creator_summary(e) {
              try {
                let t = await fetch(
                    `https://api.xueqiu.com/analysis/original/user_creator_summary.json?user_id=${e.user_id}`
                  ),
                  r = await t.json();
                return r;
              } catch (e) {
                throw e;
              }
            },
            async user_timeline(e) {
              try {
                let t = await fetch(
                    `https://api.xueqiu.com/v4/statuses/user_timeline.json?count=10&filter_retweet_text=0&type=0&user_id=${e.user_id}`
                  ),
                  r = await t.json();
                return r;
              } catch (e) {
                throw e;
              }
            },
            async cube_nav_daily(e) {
              try {
                let t = `https://xueqiu.com/cubes/nav_daily/all.json?cube_symbol=${e.cube_symbol}`;
                e.since && (t += `&since=${e.since}`),
                  e.until && (t += `&until=${e.until}`);
                let r = await fetch(t),
                  n = await r.json();
                return n;
              } catch (e) {
                throw (console.error("Error fetching cube nav daily:", e), e);
              }
            },
            async cube_rebalancing_history(e) {
              try {
                let t = await fetch(
                    `https://api.xueqiu.com/cubes/rebalancing/history.json?cube_symbol=${e.cube_symbol}&count=${e.count}&page=${e.page}`
                  ),
                  r = await t.json();
                return r;
              } catch (e) {
                throw (
                  (console.error("Error fetching cube rebalancing history:", e),
                  e)
                );
              }
            },
            async rebalancing_show_origin(e) {
              try {
                let t = await fetch(
                    `https://xueqiu.com/cubes/rebalancing/show_origin.json?rb_id=${e.rb_id}&cube_symbol=${e.cube_symbol}`
                  ),
                  r = await t.json();
                return r;
              } catch (e) {
                throw (
                  (console.error("Error fetching rebalancing show origin:", e),
                  e)
                );
              }
            },
            async cube_max_drawdown(e) {
              try {
                let t = await fetch(
                    `https://xueqiu.com/cubes/analyst/histo/stat.json?type=max_draw&cube_symbol=${e.cube_symbol}`
                  ),
                  r = await t.json();
                return r;
              } catch (e) {
                throw (console.error("Error fetching max drawdown:", e), e);
              }
            },
            async cube_volatility(e) {
              try {
                let t = await fetch(
                    `https://xueqiu.com/cubes/analyst/histo/stat.json?type=volatility&cube_symbol=${e.cube_symbol}`
                  ),
                  r = await t.json();
                return r;
              } catch (e) {
                throw (console.error("Error fetching cube volatility:", e), e);
              }
            },
            async cube_liquidity(e) {
              try {
                let t = await fetch(
                    `https://xueqiu.com/cubes/analyst/histo/stat.json?cube_symbol=${e.cube_symbol}&type=liquidity`
                  ),
                  r = await t.json();
                return r;
              } catch (e) {
                throw (console.error("Error fetching cube liquidity:", e), e);
              }
            },
            async cube_turnover(e) {
              try {
                let t = await fetch(
                    `https://xueqiu.com/cubes/analyst/histo/stat.json?cube_symbol=${e.cube_symbol}&type=turnover`
                  ),
                  r = await t.json();
                return r;
              } catch (e) {
                throw (console.error("Error fetching cube turnover:", e), e);
              }
            },
            async cube_holdings(e) {
              try {
                let t = await fetch(
                    `https://api.xueqiu.com/cube/center/cube/holdSymbols.json?symbol=${e.symbol}`,
                    { headers: { Accept: "application/json" } }
                  ),
                  r = await t.json();
                return r;
              } catch (e) {
                throw (console.error("Failed to fetch cube holdings:", e), e);
              }
            },
            async cube_rank_list(e) {
              try {
                let t = await fetch(
                    `https://api.xueqiu.com/cube/center/rank/list.json?category=${e.category}&page=${e.page}&size=${e.size}`
                  ),
                  r = await t.json();
                return r;
              } catch (e) {
                throw (console.error("Error fetching cube rank list:", e), e);
              }
            },
            async cube_ring_list(e) {
              try {
                let t = await fetch(
                    `https://api.xueqiu.com/cube/center/cube_found/ring-list.json?page=${e.page}&size=${e.size}&type=${e.type}`
                  ),
                  r = await t.json();
                return r;
              } catch (e) {
                throw (console.error("Error fetching cube ring list:", e), e);
              }
            },
            async cube_arena_list(e) {
              try {
                let t = await fetch(
                    `https://api.xueqiu.com/cubes/rank/arena_cubes.json?count=${e.count}&cube_level=${e.level}&list_param=list_overall&market=cn&page=${e.page}`
                  ),
                  r = await t.json();
                return r;
              } catch (e) {
                throw (console.error("Error fetching cube arena list:", e), e);
              }
            },
            async rebalancing_hot_list(e) {
              try {
                let t = await fetch(
                    `https://api.xueqiu.com/cube/center/cube_found/rebalancing_symbol_list.json?page=${e.page}&size=${e.size}&type=${e.type}`
                  ),
                  r = await t.json();
                return r;
              } catch (e) {
                throw (
                  (console.error("Error fetching rebalancing hot list:", e), e)
                );
              }
            },
            async master_rebalancing_list(e) {
              try {
                let t = await fetch(
                    `https://api.xueqiu.com/cube/center/master/rb.json?page=${e.page}&size=${e.size}`
                  ),
                  r = await t.json();
                return r;
              } catch (e) {
                throw (
                  (console.error("Error fetching master rebalancing list:", e),
                  e)
                );
              }
            },
            async onshelf(e) {
              try {
                let t = await fetch(
                    `https://api.xueqiu.com/cubes/v2/onshelf/list.json?cube_type=1&user_id=${e.user_id}`
                  ),
                  r = await t.json();
                return r;
              } catch (e) {
                throw e;
              }
            },
          };
        },
        { "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl" },
      ],
      "1BZu0": [
        function (e, t, r) {
          var n = e("@parcel/transformer-js/src/esmodule-helpers.js");
          n.defineInteropFlag(r), n.export(r, "imHandlers", () => a);
          let a = {
            async im_sessions(e) {
              let { user_id: t, limit: r = 200, all: n = 0 } = e || {},
                a = `https://im.xueqiu.com/im-comet/v2/sessions.json?user_id=${t}&limit=${r}&all=${n}`,
                s = await fetch(a);
              return await s.json();
            },
            async im_session_messages(e) {
              let {
                  session_id: t,
                  user_id: r,
                  limit: n = 30,
                  until: a,
                } = e || {},
                s =
                  `https://im.xueqiu.com/im-comet/v2/sessions/${t}/messages.json?user_id=${r}&limit=${n}` +
                  (a ? `&until=${a}` : ""),
                i = await fetch(s);
              return await i.json();
            },
          };
        },
        { "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl" },
      ],
      jSK9j: [
        function (e, t, r) {
          var n = e("@parcel/transformer-js/src/esmodule-helpers.js");
          n.defineInteropFlag(r),
            n.export(r, "refreshToken", () => p),
            n.export(r, "shouldRefreshToken", () => m),
            n.export(r, "proactiveRefreshToken", () => y),
            n.export(r, "startTokenMonitor", () => g),
            n.export(r, "apiRequest", () => v),
            n.export(r, "usePing", () => b),
            n.export(r, "apiNotificationsGet", () => _),
            n.export(r, "apiMessagesGet", () => w),
            n.export(r, "apiMessagesPost", () => x),
            n.export(r, "apiMessagesPut", () => S),
            n.export(r, "useTick", () => k);
          var a = e("@tanstack/react-query"),
            s = e("~storage/keys"),
            i = e("react"),
            o = e("~redpoint-util"),
            l = e("~utils"),
            u = e("~hooks/useXqAuth"),
            c = e("~hooks/useStorageHooks"),
            d = e("~background/handlers/query-handlers"),
            f = e("~background/services/auth-service"),
            h = e("~hooks");
          let p = async () => {
              let e = await (0, l.localStorage).get(s.StorageKeys.CLIENT_ID);
              if (!e) throw Error("Client ID not found");
              let t = await (0, f.getXueqiuAuthInfo)(),
                r = await (0, h.xueqiuFetch)(
                  ["auth_refresh"],
                  {
                    clientId: e,
                    u: t.xueqiu_user_id,
                    xq_is_login: t.xq_is_login,
                  },
                  { staleTime: 3e3, gcTime: 3e3 }
                );
              if (!r.success || !r.data?.access_token)
                throw Error("Token refresh failed: Invalid response");
              return (
                await (0, l.localStorage).set(
                  s.StorageKeys.AUTH_TOKEN,
                  r.data.access_token
                ),
                r.data.access_token
              );
            },
            m = async () => {
              try {
                let e = await (0, l.localStorage).get(s.StorageKeys.AUTH_TOKEN);
                if (!e) return !0;
                let t = JSON.parse(atob(e.split(".")[1])),
                  r = Math.floor(Date.now() / 1e3),
                  n = t.exp;
                return n - r < 300;
              } catch (e) {
                return console.error("Error checking token expiration:", e), !0;
              }
            },
            y = async () => {
              if (await m())
                try {
                  return await p();
                } catch (e) {
                  console.error("Proactive token refresh failed:", e);
                }
              return await (0, l.localStorage).get(s.StorageKeys.AUTH_TOKEN);
            },
            g = () => {
              let e = setInterval(async () => {
                try {
                  await y();
                } catch (e) {
                  console.error("Token monitor error:", e);
                }
              }, 18e5);
              return () => {
                clearInterval(e);
              };
            },
            v = async (e, t) => {
              let r = await (0, l.localStorage).get(s.StorageKeys.CLIENT_ID);
              if (!r)
                throw Error(
                  "\u7528\u6237\u4fe1\u606f\u672a\u521d\u59cb\u5316\uff0c\u8bf7\u91cd\u65b0\u5b89\u88c5\u63d2\u4ef6"
                );
              let n = t?.method || "GET",
                a = t?.body,
                i = await y();
              if (!i) throw Error("Token refresh failed, please login again");
              let o = async (t) =>
                  await fetch(e, {
                    headers: {
                      "Content-Type": "application/json",
                      Authorization: `Bearer ${t}`,
                    },
                    body: a ? JSON.stringify(a) : void 0,
                    method: n,
                  }),
                u = await o(i);
              if (401 === u.status)
                try {
                  let e = await p();
                  u = await o(e);
                } catch (e) {
                  throw (
                    (console.error("Token refresh failed:", e),
                    Error("Token refresh failed, please login again"))
                  );
                }
              if (!u.ok) throw Error(`HTTP error! status: ${u.status}`);
              return u.json();
            },
            b = (e = !0) =>
              (0, a.useQuery)({
                queryKey: ["ping"],
                queryFn: d.queryHandlers.ping,
                enabled: e,
                staleTime: 6e4,
                refetchOnMount: !1,
                retry: 0,
              }),
            _ = async (e) => await v(e, { method: "GET" }),
            w = async (e) => await v(e, { method: "GET" }),
            x = async (e, t) => await v(e, { method: "POST", body: t }),
            S = async (e, t) => await v(e, { method: "PUT", body: t }),
            k = () => {
              let [e, t] = (0, c.useSessionStorage)(
                  s.StorageKeys.NEED_RELOGIN,
                  !1
                ),
                [r, n] = (0, i.useState)(null),
                [a, d] = (0, i.useState)(!1),
                [f, h] = (0, i.useState)(!1),
                [p, m, { isLoading: y }] = (0, c.useLocalStorage)(
                  s.StorageKeys.CLIENT_ID,
                  ""
                ),
                [g, v] = (0, u.useXqAuth)();
              (0, i.useEffect)(() => {
                y ||
                  (p
                    ? n(null)
                    : n({
                        message:
                          "\u7528\u6237\u4fe1\u606f\u672a\u521d\u59cb\u5316\uff0c\u8bf7\u91cd\u65b0\u5b89\u88c5\u63d2\u4ef6",
                        canClose: !1,
                      }));
              }, [y, v, p]),
                (0, i.useEffect)(() => {
                  v || t(!g.xq_is_login);
                }, [g, v]);
              let { data: _, error: w, isFetching: x, isStale: S } = b(!!p),
                k = (0, i.useMemo)(
                  () => chrome.runtime.getManifest().version,
                  []
                );
              return (
                (0, i.useEffect)(() => {
                  if (w) {
                    let e = w?.message ?? String(w);
                    n({ message: e, canClose: !1 });
                  } else n(null);
                }, [w]),
                (0, i.useEffect)(() => {
                  _?.versionError &&
                    (0, l.compareVersions)(_.versionError, k) > 0 &&
                    d(!0),
                    _?.versionWarning &&
                      (0, l.compareVersions)(_.versionWarning, k) > 0 &&
                      h(!0),
                    _?.notificationIds &&
                      (0, l.localStorage)
                        .get(s.StorageKeys.NOTIFICATIONS)
                        .then((e) => {
                          let t = e || {},
                            r = _.notificationIds.some((e) => !t[e]?.isRead);
                          r
                            ? (0, o.redPointManager).setNodeValue(
                                "notification",
                                _.notificationIds,
                                !0
                              )
                            : (0, o.redPointManager).setNodeValue(
                                "notification",
                                _.notificationIds,
                                !1
                              );
                        }),
                    _?.lastReplyTime &&
                      (0, o.redPointManager)
                        .getNodeData("feedback")
                        .then((e) => {
                          e?.lastReplyTime &&
                            new Date(e.lastReplyTime) <
                              new Date(_.lastReplyTime) &&
                            (0, o.redPointManager).setNodeValue(
                              "feedback",
                              { lastReplyTime: _.lastReplyTime },
                              !0
                            );
                        });
                }, [_]),
                {
                  needRelogin: e,
                  tickError: r,
                  versionError: a,
                  versionWarning: f,
                }
              );
            };
        },
        {
          "@tanstack/react-query": "7JJ8q",
          "~storage/keys": "6jPs1",
          react: "329PG",
          "~redpoint-util": "bVI4D",
          "~utils": "5a0s7",
          "~hooks/useXqAuth": "OZvdp",
          "~hooks/useStorageHooks": "gBoT8",
          "~background/handlers/query-handlers": "6j5n1",
          "~background/services/auth-service": "l8ipt",
          "~hooks": "e3xIW",
          "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl",
        },
      ],
      "6jPs1": [
        function (e, t, r) {
          var n = e("@parcel/transformer-js/src/esmodule-helpers.js");
          n.defineInteropFlag(r), n.export(r, "StorageKeys", () => a);
          let a = {
            INDICES: "indices",
            STOCK_QUOTE: "stock-quote",
            INDEX_SYMBOLS: "index-symbols",
            USE_PORTFOLIO_MENU_ITEMS: "use_portfolio_menu_items",
            LOCAL_PORTFOLIO_GROUPS: "local_portfolio_groups",
            RECENT_REBALANCING_GROUP_INDEX: "recent_rebalancing_group_index",
            ERROR: "error",
            NEED_RELOGIN: "need_relogin",
            NEED_REFRESH_XUEQIU: "need_refresh_xueqiu",
            XUEQIU_USER_ID: "xueqiu_user_id",
            CLIENT_ID: "client_id",
            CURRENT_VERSION: "current_version",
            NOTIFICATIONS: "notifications",
            LAST_REPLY_TIME: "last_reply_time",
            AUTH_TOKEN: "auth_token",
            NOTIFICATION_IDS: "notification_ids",
            INSTALL_TIME: "install_time",
            MEMBERSHIP: "membership",
            GENERAL_SETTINGS: "generalSettings",
            SHOW_CONTACT_INFO: "show_contact_info",
            RED_POINT_TREE: "red_point_tree",
            REBALANCE_BADGE_COUNT: "rebalance_badge_count",
            PROCESSED_MESSAGE_IDS: "processed_message_ids",
          };
        },
        { "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl" },
      ],
      bVI4D: [
        function (e, t, r) {
          var n = e("@parcel/transformer-js/src/esmodule-helpers.js");
          n.defineInteropFlag(r),
            n.export(r, "RedPointManager", () => o),
            n.export(r, "useRedPoint", () => l),
            n.export(r, "redPointManager", () => u);
          var a = e("react"),
            s = e("~storage/keys"),
            i = e("~utils");
          class o {
            constructor() {
              (this.tree = {}),
                (this.subscribers = new Set()),
                (this.initializationPromise = this._loadTreeFromStorage().then(
                  () => {
                    this._watchStorageChanges();
                  }
                ));
            }
            static getInstance() {
              return o.instance || (o.instance = new o()), o.instance;
            }
            async ready() {
              return this.initializationPromise;
            }
            async _loadTreeFromStorage() {
              try {
                let e = await (0, i.localStorage).get(
                  s.StorageKeys.RED_POINT_TREE
                );
                e && "object" == typeof e ? (this.tree = e) : (this.tree = {});
              } catch (e) {
                console.error(
                  "RedPointManager: Failed to load tree from storage",
                  e
                ),
                  (this.tree = {});
              }
            }
            async _saveTreeToStorage() {
              try {
                let e = JSON.parse(JSON.stringify(this.tree));
                await (0, i.localStorage).set(s.StorageKeys.RED_POINT_TREE, e);
              } catch (e) {
                console.error(
                  "RedPointManager: Failed to save tree to storage",
                  e
                );
              }
            }
            _watchStorageChanges() {
              (0, i.localStorage).watch({
                [s.StorageKeys.RED_POINT_TREE]: (e) => {
                  e.newValue && "object" == typeof e.newValue
                    ? (this.tree = e.newValue)
                    : (this.tree = {}),
                    this.notifySubscribers();
                },
              });
            }
            notifySubscribers() {
              this.subscribers.forEach((e) => e());
            }
            subscribe(e) {
              return (
                this.subscribers.add(e),
                () => {
                  this.subscribers.delete(e);
                }
              );
            }
            _getNode(e, t = !1) {
              let r = e.split(".").filter((e) => e.length > 0);
              if (0 === r.length) return null;
              let n = this.tree,
                a = null;
              for (let e = 0; e < r.length; e++) {
                let s = r[e];
                if (!n[s]) {
                  if (!t) return null;
                  n[s] = { isActiveSelf: !1, children: {}, data: void 0 };
                }
                (a = n[s]), e < r.length - 1 && (n = a.children);
              }
              return a;
            }
            async setNodeValue(e, t, r = !0) {
              await this.initializationPromise;
              let n = this._getNode(e, !0);
              n
                ? ((n.data = t),
                  (n.isActiveSelf = r),
                  await this._saveTreeToStorage(),
                  this.notifySubscribers())
                : console.warn(
                    `RedPointManager: Could not set value for invalid path "${e}"`
                  );
            }
            async getNodeData(e) {
              await this.initializationPromise;
              let t = this._getNode(e);
              return t?.data;
            }
            _clearNodeRecursive(e, t = !1) {
              (e.isActiveSelf = !1),
                t && (e.data = void 0),
                Object.values(e.children).forEach((e) => {
                  this._clearNodeRecursive(e, t);
                });
            }
            async clearRedPoint(e, t = !1) {
              await this.initializationPromise;
              let r = this._getNode(e);
              r &&
                (this._clearNodeRecursive(r, t),
                await this._saveTreeToStorage(),
                this.notifySubscribers());
            }
            _hasActiveRedPointRecursive(e) {
              if (e.isActiveSelf) return !0;
              for (let t in e.children)
                if (this._hasActiveRedPointRecursive(e.children[t])) return !0;
              return !1;
            }
            async hasActiveRedPoint(e) {
              await this.initializationPromise;
              let t = this._getNode(e);
              return !!t && this._hasActiveRedPointRecursive(t);
            }
            async removeNode(e) {
              await this.initializationPromise;
              let t = e.split(".").filter((e) => e.length > 0);
              if (0 === t.length) {
                console.warn(
                  "RedPointManager: Cannot remove node for empty path."
                );
                return;
              }
              let r = t.pop();
              if (!r) return;
              if (0 === t.length) {
                this.tree.hasOwnProperty(r) &&
                  (delete this.tree[r],
                  await this._saveTreeToStorage(),
                  this.notifySubscribers());
                return;
              }
              let n = t.join("."),
                a = this._getNode(n);
              a &&
                a.children.hasOwnProperty(r) &&
                (delete a.children[r],
                await this._saveTreeToStorage(),
                this.notifySubscribers());
            }
          }
          function l(e) {
            let t = o.getInstance(),
              [r, n] = (0, a.useState)(!1),
              [s, i] = (0, a.useState)(void 0),
              l = (0, a.useCallback)(async () => {
                if (!e) {
                  n(!1), i(void 0);
                  return;
                }
                await t.ready();
                let r = await t.hasActiveRedPoint(e),
                  a = await t.getNodeData(e);
                n(r), i(a);
              }, [t, e]);
            (0, a.useEffect)(() => {
              let e = !0,
                r = async () => {
                  await t.ready(), e && l();
                };
              r();
              let n = t.subscribe(() => {
                e && l();
              });
              return () => {
                (e = !1), n();
              };
            }, [t, e, l]);
            let u = (0, a.useCallback)(
                async (r, n = !0) => {
                  e && (await t.ready(), await t.setNodeValue(e, r, n));
                },
                [t, e]
              ),
              c = (0, a.useCallback)(async () => {
                e && (await t.ready(), await t.clearRedPoint(e));
              }, [t, e]),
              d = (0, a.useCallback)(async () => {
                e && (await t.ready(), await t.removeNode(e));
              }, [t, e]);
            return { isActive: r, data: s, set: u, clear: c, remove: d };
          }
          let u = o.getInstance();
        },
        {
          react: "329PG",
          "~storage/keys": "6jPs1",
          "~utils": "5a0s7",
          "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl",
        },
      ],
      "5a0s7": [
        function (e, t, r) {
          var n = e("@parcel/transformer-js/src/esmodule-helpers.js");
          n.defineInteropFlag(r),
            n.export(r, "localStorage", () => s),
            n.export(r, "syncStorage", () => i),
            n.export(r, "sessionStorage", () => o),
            n.export(r, "compareVersions", () => l);
          var a = e("@plasmohq/storage");
          let s = new a.Storage({ area: "local" }),
            i = new a.Storage({ area: "sync" }),
            o = new a.Storage({ area: "session" }),
            l = (e, t) => {
              let r = e.split(".").map(Number),
                n = t.split(".").map(Number);
              for (let e = 0; e < Math.max(r.length, n.length); e++) {
                let t = r[e] || 0,
                  a = n[e] || 0;
                if (t > a) return 1;
                if (t < a) return -1;
              }
              return 0;
            };
        },
        {
          "@plasmohq/storage": "9RCRe",
          "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl",
        },
      ],
      "9RCRe": [
        function (e, t, r) {
          var n = e("@parcel/transformer-js/src/esmodule-helpers.js");
          n.defineInteropFlag(r),
            n.export(r, "BaseStorage", () => o),
            n.export(r, "Storage", () => l);
          var a = e("pify"),
            s = n.interopDefault(a),
            i = () => {
              try {
                let e =
                  globalThis.navigator?.userAgent.match(
                    /(opera|chrome|safari|firefox|msie|trident(?=\/))\/?\s*(\d+)/i
                  ) || [];
                if ("Chrome" === e[1])
                  return (
                    100 > parseInt(e[2]) ||
                    globalThis.chrome.runtime?.getManifest()
                      ?.manifest_version === 2
                  );
              } catch {}
              return !1;
            },
            o = class {
              #e;
              #t;
              get primaryClient() {
                return this.#t;
              }
              #r;
              get secondaryClient() {
                return this.#r;
              }
              #n;
              get area() {
                return this.#n;
              }
              get hasWebApi() {
                try {
                  return "u" > typeof window && !!window.localStorage;
                } catch (e) {
                  return console.error(e), !1;
                }
              }
              #a = new Map();
              #s;
              get copiedKeySet() {
                return this.#s;
              }
              isCopied = (e) =>
                this.hasWebApi && (this.allCopied || this.copiedKeySet.has(e));
              #i = !1;
              get allCopied() {
                return this.#i;
              }
              getExtStorageApi = () =>
                globalThis.browser?.storage || globalThis.chrome?.storage;
              get hasExtensionApi() {
                try {
                  return !!this.getExtStorageApi();
                } catch (e) {
                  return console.error(e), !1;
                }
              }
              isWatchSupported = () => this.hasExtensionApi;
              keyNamespace = "";
              isValidKey = (e) => e.startsWith(this.keyNamespace);
              getNamespacedKey = (e) => `${this.keyNamespace}${e}`;
              getUnnamespacedKey = (e) => e.slice(this.keyNamespace.length);
              serde = { serializer: JSON.stringify, deserializer: JSON.parse };
              constructor({
                area: e = "sync",
                allCopied: t = !1,
                copiedKeyList: r = [],
                serde: n = {},
              } = {}) {
                this.setCopiedKeySet(r),
                  (this.#n = e),
                  (this.#i = t),
                  (this.serde = { ...this.serde, ...n });
                try {
                  this.hasWebApi &&
                    (t || r.length > 0) &&
                    (this.#r = window.localStorage);
                } catch {}
                try {
                  this.hasExtensionApi &&
                    ((this.#e = this.getExtStorageApi()),
                    i()
                      ? (this.#t = (0, s.default)(this.#e[this.area], {
                          exclude: ["getBytesInUse"],
                          errorFirst: !1,
                        }))
                      : (this.#t = this.#e[this.area]));
                } catch {}
              }
              setCopiedKeySet(e) {
                this.#s = new Set(e);
              }
              rawGetAll = () => this.#t?.get();
              getAll = async () =>
                Object.entries(await this.rawGetAll())
                  .filter(([e]) => this.isValidKey(e))
                  .reduce(
                    (e, [t, r]) => ((e[this.getUnnamespacedKey(t)] = r), e),
                    {}
                  );
              copy = async (e) => {
                let t = void 0 === e;
                if (
                  (!t && !this.copiedKeySet.has(e)) ||
                  !this.allCopied ||
                  !this.hasExtensionApi
                )
                  return !1;
                let r = this.allCopied
                  ? await this.rawGetAll()
                  : await this.#t.get(
                      (t ? [...this.copiedKeySet] : [e]).map(
                        this.getNamespacedKey
                      )
                    );
                if (!r) return !1;
                let n = !1;
                for (let e in r) {
                  let t = r[e],
                    a = this.#r?.getItem(e);
                  this.#r?.setItem(e, t), (n ||= t !== a);
                }
                return n;
              };
              rawGet = async (e) => (await this.rawGetMany([e]))[e];
              rawGetMany = async (e) =>
                this.hasExtensionApi
                  ? await this.#t.get(e)
                  : e
                      .filter(this.isCopied)
                      .reduce((e, t) => ((e[t] = this.#r?.getItem(t)), e), {});
              rawSet = async (e, t) => await this.rawSetMany({ [e]: t });
              rawSetMany = async (e) => (
                this.#r &&
                  Object.entries(e)
                    .filter(([e]) => this.isCopied(e))
                    .forEach(([e, t]) => this.#r.setItem(e, t)),
                this.hasExtensionApi && (await this.#t.set(e)),
                null
              );
              clear = async (e = !1) => {
                e && this.#r?.clear(), await this.#t.clear();
              };
              rawRemove = async (e) => {
                await this.rawRemoveMany([e]);
              };
              rawRemoveMany = async (e) => {
                this.#r &&
                  e.filter(this.isCopied).forEach((e) => this.#r.removeItem(e)),
                  this.hasExtensionApi && (await this.#t.remove(e));
              };
              removeAll = async () => {
                let e = Object.keys(await this.getAll());
                await this.removeMany(e);
              };
              watch = (e) => {
                let t = this.isWatchSupported();
                return t && this.#o(e), t;
              };
              #o = (e) => {
                for (let t in e) {
                  let r = this.getNamespacedKey(t),
                    n = this.#a.get(r)?.callbackSet || new Set();
                  if ((n.add(e[t]), n.size > 1)) continue;
                  let a = (e, t) => {
                    if (t !== this.area || !e[r]) return;
                    let n = this.#a.get(r);
                    if (!n)
                      throw Error(
                        `Storage comms does not exist for nsKey: ${r}`
                      );
                    Promise.all([
                      this.parseValue(e[r].newValue),
                      this.parseValue(e[r].oldValue),
                    ]).then(([e, r]) => {
                      for (let a of n.callbackSet)
                        a({ newValue: e, oldValue: r }, t);
                    });
                  };
                  this.#e.onChanged.addListener(a),
                    this.#a.set(r, { callbackSet: n, listener: a });
                }
              };
              unwatch = (e) => {
                let t = this.isWatchSupported();
                return t && this.#l(e), t;
              };
              #l(e) {
                for (let t in e) {
                  let r = this.getNamespacedKey(t),
                    n = e[t],
                    a = this.#a.get(r);
                  a &&
                    (a.callbackSet.delete(n),
                    0 === a.callbackSet.size &&
                      (this.#a.delete(r),
                      this.#e.onChanged.removeListener(a.listener)));
                }
              }
              unwatchAll = () => this.#u();
              #u() {
                this.#a.forEach(({ listener: e }) =>
                  this.#e.onChanged.removeListener(e)
                ),
                  this.#a.clear();
              }
              async getItem(e) {
                return this.get(e);
              }
              async getItems(e) {
                return await this.getMany(e);
              }
              async setItem(e, t) {
                await this.set(e, t);
              }
              async setItems(e) {
                await await this.setMany(e);
              }
              async removeItem(e) {
                return this.remove(e);
              }
              async removeItems(e) {
                return await this.removeMany(e);
              }
            },
            l = class extends o {
              get = async (e) => {
                let t = this.getNamespacedKey(e),
                  r = await this.rawGet(t);
                return this.parseValue(r);
              };
              getMany = async (e) => {
                let t = e.map(this.getNamespacedKey),
                  r = await this.rawGetMany(t),
                  n = await Promise.all(Object.values(r).map(this.parseValue));
                return Object.keys(r).reduce(
                  (e, t, r) => ((e[this.getUnnamespacedKey(t)] = n[r]), e),
                  {}
                );
              };
              set = async (e, t) => {
                let r = this.getNamespacedKey(e),
                  n = this.serde.serializer(t);
                return this.rawSet(r, n);
              };
              setMany = async (e) => {
                let t = Object.entries(e).reduce(
                  (e, [t, r]) => (
                    (e[this.getNamespacedKey(t)] = this.serde.serializer(r)), e
                  ),
                  {}
                );
                return await this.rawSetMany(t);
              };
              remove = async (e) => {
                let t = this.getNamespacedKey(e);
                return this.rawRemove(t);
              };
              removeMany = async (e) => {
                let t = e.map(this.getNamespacedKey);
                return await this.rawRemoveMany(t);
              };
              setNamespace = (e) => {
                this.keyNamespace = e;
              };
              parseValue = async (e) => {
                try {
                  if (void 0 !== e) return this.serde.deserializer(e);
                } catch (e) {
                  console.error(e);
                }
              };
            };
        },
        {
          pify: "e8SYa",
          "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl",
        },
      ],
      e8SYa: [
        function (e, t, r) {
          var n = e("@parcel/transformer-js/src/esmodule-helpers.js");
          n.defineInteropFlag(r), n.export(r, "default", () => i);
          let a = (e, t, r, n) =>
              function (...a) {
                let s = t.promiseModule;
                return new s((s, i) => {
                  t.multiArgs
                    ? a.push((...e) => {
                        t.errorFirst ? (e[0] ? i(e) : (e.shift(), s(e))) : s(e);
                      })
                    : t.errorFirst
                    ? a.push((e, t) => {
                        e ? i(e) : s(t);
                      })
                    : a.push(s),
                    Reflect.apply(e, this === r ? n : this, a);
                });
              },
            s = new WeakMap();
          function i(e, t) {
            t = {
              exclude: [/.+(?:Sync|Stream)$/],
              errorFirst: !0,
              promiseModule: Promise,
              ...t,
            };
            let r = typeof e;
            if (!(null !== e && ("object" === r || "function" === r)))
              throw TypeError(
                `Expected \`input\` to be a \`Function\` or \`Object\`, got \`${
                  null === e ? "null" : r
                }\``
              );
            let n = (e, r) => {
                let n = s.get(e);
                if ((n || ((n = {}), s.set(e, n)), r in n)) return n[r];
                let a = (e) =>
                    "string" == typeof e || "symbol" == typeof r
                      ? r === e
                      : e.test(r),
                  i = Reflect.getOwnPropertyDescriptor(e, r),
                  o = void 0 === i || i.writable || i.configurable,
                  l = t.include
                    ? t.include.some((e) => a(e))
                    : !t.exclude.some((e) => a(e)),
                  u = l && o;
                return (n[r] = u), u;
              },
              i = new WeakMap(),
              o = new Proxy(e, {
                apply(e, r, n) {
                  let s = i.get(e);
                  if (s) return Reflect.apply(s, r, n);
                  let l = t.excludeMain ? e : a(e, t, o, e);
                  return i.set(e, l), Reflect.apply(l, r, n);
                },
                get(e, r) {
                  let s = e[r];
                  if (!n(e, r) || s === Function.prototype[r]) return s;
                  let l = i.get(s);
                  if (l) return l;
                  if ("function" == typeof s) {
                    let r = a(s, t, o, e);
                    return i.set(s, r), r;
                  }
                  return s;
                },
              });
            return o;
          }
        },
        { "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl" },
      ],
      OZvdp: [
        function (e, t, r) {
          var n = e("@parcel/transformer-js/src/esmodule-helpers.js");
          n.defineInteropFlag(r), n.export(r, "useXqAuth", () => s);
          var a = e("react");
          function s() {
            let [e, t] = (0, a.useState)(!0),
              [r, n] = (0, a.useState)({
                xueqiu_user_id: null,
                xq_is_login: !0,
              }),
              s = (0, a.useCallback)(async () => {
                try {
                  let [e, r] = await Promise.all([
                    chrome.cookies.get({
                      url: "https://xueqiu.com",
                      name: "u",
                    }),
                    chrome.cookies.get({
                      url: "https://xueqiu.com",
                      name: "xq_is_login",
                    }),
                  ]);
                  n({
                    xueqiu_user_id: e?.value ?? null,
                    xq_is_login: !!r?.value && "1" === r.value,
                  }),
                    t(!1);
                } catch (e) {
                  console.error("useXqAuth: failed to read cookies", e);
                }
              }, []);
            return (
              (0, a.useEffect)(() => {
                t(!0), s();
              }, [s]),
              [r, e]
            );
          }
        },
        {
          react: "329PG",
          "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl",
        },
      ],
      gBoT8: [
        function (e, t, r) {
          var n = e("@parcel/transformer-js/src/esmodule-helpers.js");
          n.defineInteropFlag(r),
            n.export(r, "useLocalStorage", () => i),
            n.export(r, "useSessionStorage", () => o),
            n.export(r, "useSyncStorage", () => l);
          var a = e("@plasmohq/storage/hook"),
            s = e("~utils");
          function i(e, t) {
            return (0, a.useStorage)({ key: e, instance: s.localStorage }, t);
          }
          function o(e, t) {
            return (0, a.useStorage)({ key: e, instance: s.sessionStorage }, t);
          }
          function l(e, t) {
            return (0, a.useStorage)({ key: e, instance: s.syncStorage }, t);
          }
        },
        {
          "@plasmohq/storage/hook": "8QXHm",
          "~utils": "5a0s7",
          "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl",
        },
      ],
      "8QXHm": [
        function (e, t, r) {
          var n,
            a = Object.create,
            s = Object.defineProperty,
            i = Object.getOwnPropertyDescriptor,
            o = Object.getOwnPropertyNames,
            l = Object.getPrototypeOf,
            u = Object.prototype.hasOwnProperty,
            c = (e, t, r, n) => {
              if ((t && "object" == typeof t) || "function" == typeof t)
                for (let a of o(t))
                  u.call(e, a) ||
                    a === r ||
                    s(e, a, {
                      get: () => t[a],
                      enumerable: !(n = i(t, a)) || n.enumerable,
                    });
              return e;
            },
            d = {};
          ((e, t) => {
            for (var r in t) s(e, r, { get: t[r], enumerable: !0 });
          })(d, { useStorage: () => g }),
            (t.exports = c(s({}, "__esModule", { value: !0 }), d));
          var f = e("83243a587bd543a9"),
            h = c(
              s(null != (n = e("71579dfbaecf2984")) ? a(l(n)) : {}, "default", {
                value: n,
                enumerable: !0,
              }),
              n
            ),
            p = () => {
              try {
                let e =
                  globalThis.navigator?.userAgent.match(
                    /(opera|chrome|safari|firefox|msie|trident(?=\/))\/?\s*(\d+)/i
                  ) || [];
                if ("Chrome" === e[1])
                  return (
                    100 > parseInt(e[2]) ||
                    globalThis.chrome.runtime?.getManifest()
                      ?.manifest_version === 2
                  );
              } catch {}
              return !1;
            },
            m = class {
              #n;
              #t;
              get primaryClient() {
                return this.#t;
              }
              #r;
              get secondaryClient() {
                return this.#r;
              }
              #a;
              get area() {
                return this.#a;
              }
              get hasWebApi() {
                try {
                  return "u" > typeof window && !!window.localStorage;
                } catch (e) {
                  return console.error(e), !1;
                }
              }
              #e = new Map();
              #s;
              get copiedKeySet() {
                return this.#s;
              }
              isCopied = (e) =>
                this.hasWebApi && (this.allCopied || this.copiedKeySet.has(e));
              #i = !1;
              get allCopied() {
                return this.#i;
              }
              getExtStorageApi = () =>
                globalThis.browser?.storage || globalThis.chrome?.storage;
              get hasExtensionApi() {
                try {
                  return !!this.getExtStorageApi();
                } catch (e) {
                  return console.error(e), !1;
                }
              }
              isWatchSupported = () => this.hasExtensionApi;
              keyNamespace = "";
              isValidKey = (e) => e.startsWith(this.keyNamespace);
              getNamespacedKey = (e) => `${this.keyNamespace}${e}`;
              getUnnamespacedKey = (e) => e.slice(this.keyNamespace.length);
              serde = { serializer: JSON.stringify, deserializer: JSON.parse };
              constructor({
                area: e = "sync",
                allCopied: t = !1,
                copiedKeyList: r = [],
                serde: n = {},
              } = {}) {
                this.setCopiedKeySet(r),
                  (this.#a = e),
                  (this.#i = t),
                  (this.serde = { ...this.serde, ...n });
                try {
                  this.hasWebApi &&
                    (t || r.length > 0) &&
                    (this.#r = window.localStorage);
                } catch {}
                try {
                  this.hasExtensionApi &&
                    ((this.#n = this.getExtStorageApi()),
                    p()
                      ? (this.#t = (0, h.default)(this.#n[this.area], {
                          exclude: ["getBytesInUse"],
                          errorFirst: !1,
                        }))
                      : (this.#t = this.#n[this.area]));
                } catch {}
              }
              setCopiedKeySet(e) {
                this.#s = new Set(e);
              }
              rawGetAll = () => this.#t?.get();
              getAll = async () =>
                Object.entries(await this.rawGetAll())
                  .filter(([e]) => this.isValidKey(e))
                  .reduce(
                    (e, [t, r]) => ((e[this.getUnnamespacedKey(t)] = r), e),
                    {}
                  );
              copy = async (e) => {
                let t = void 0 === e;
                if (
                  (!t && !this.copiedKeySet.has(e)) ||
                  !this.allCopied ||
                  !this.hasExtensionApi
                )
                  return !1;
                let r = this.allCopied
                  ? await this.rawGetAll()
                  : await this.#t.get(
                      (t ? [...this.copiedKeySet] : [e]).map(
                        this.getNamespacedKey
                      )
                    );
                if (!r) return !1;
                let n = !1;
                for (let e in r) {
                  let t = r[e],
                    a = this.#r?.getItem(e);
                  this.#r?.setItem(e, t), (n ||= t !== a);
                }
                return n;
              };
              rawGet = async (e) => (await this.rawGetMany([e]))[e];
              rawGetMany = async (e) =>
                this.hasExtensionApi
                  ? await this.#t.get(e)
                  : e
                      .filter(this.isCopied)
                      .reduce((e, t) => ((e[t] = this.#r?.getItem(t)), e), {});
              rawSet = async (e, t) => await this.rawSetMany({ [e]: t });
              rawSetMany = async (e) => (
                this.#r &&
                  Object.entries(e)
                    .filter(([e]) => this.isCopied(e))
                    .forEach(([e, t]) => this.#r.setItem(e, t)),
                this.hasExtensionApi && (await this.#t.set(e)),
                null
              );
              clear = async (e = !1) => {
                e && this.#r?.clear(), await this.#t.clear();
              };
              rawRemove = async (e) => {
                await this.rawRemoveMany([e]);
              };
              rawRemoveMany = async (e) => {
                this.#r &&
                  e.filter(this.isCopied).forEach((e) => this.#r.removeItem(e)),
                  this.hasExtensionApi && (await this.#t.remove(e));
              };
              removeAll = async () => {
                let e = Object.keys(await this.getAll());
                await this.removeMany(e);
              };
              watch = (e) => {
                let t = this.isWatchSupported();
                return t && this.#o(e), t;
              };
              #o = (e) => {
                for (let t in e) {
                  let r = this.getNamespacedKey(t),
                    n = this.#e.get(r)?.callbackSet || new Set();
                  if ((n.add(e[t]), n.size > 1)) continue;
                  let a = (e, t) => {
                    if (t !== this.area || !e[r]) return;
                    let n = this.#e.get(r);
                    if (!n)
                      throw Error(
                        `Storage comms does not exist for nsKey: ${r}`
                      );
                    Promise.all([
                      this.parseValue(e[r].newValue),
                      this.parseValue(e[r].oldValue),
                    ]).then(([e, r]) => {
                      for (let a of n.callbackSet)
                        a({ newValue: e, oldValue: r }, t);
                    });
                  };
                  this.#n.onChanged.addListener(a),
                    this.#e.set(r, { callbackSet: n, listener: a });
                }
              };
              unwatch = (e) => {
                let t = this.isWatchSupported();
                return t && this.#l(e), t;
              };
              #l(e) {
                for (let t in e) {
                  let r = this.getNamespacedKey(t),
                    n = e[t],
                    a = this.#e.get(r);
                  a &&
                    (a.callbackSet.delete(n),
                    0 === a.callbackSet.size &&
                      (this.#e.delete(r),
                      this.#n.onChanged.removeListener(a.listener)));
                }
              }
              unwatchAll = () => this.#c();
              #c() {
                this.#e.forEach(({ listener: e }) =>
                  this.#n.onChanged.removeListener(e)
                ),
                  this.#e.clear();
              }
              async getItem(e) {
                return this.get(e);
              }
              async getItems(e) {
                return await this.getMany(e);
              }
              async setItem(e, t) {
                await this.set(e, t);
              }
              async setItems(e) {
                await await this.setMany(e);
              }
              async removeItem(e) {
                return this.remove(e);
              }
              async removeItems(e) {
                return await this.removeMany(e);
              }
            },
            y = class extends m {
              get = async (e) => {
                let t = this.getNamespacedKey(e),
                  r = await this.rawGet(t);
                return this.parseValue(r);
              };
              getMany = async (e) => {
                let t = e.map(this.getNamespacedKey),
                  r = await this.rawGetMany(t),
                  n = await Promise.all(Object.values(r).map(this.parseValue));
                return Object.keys(r).reduce(
                  (e, t, r) => ((e[this.getUnnamespacedKey(t)] = n[r]), e),
                  {}
                );
              };
              set = async (e, t) => {
                let r = this.getNamespacedKey(e),
                  n = this.serde.serializer(t);
                return this.rawSet(r, n);
              };
              setMany = async (e) => {
                let t = Object.entries(e).reduce(
                  (e, [t, r]) => (
                    (e[this.getNamespacedKey(t)] = this.serde.serializer(r)), e
                  ),
                  {}
                );
                return await this.rawSetMany(t);
              };
              remove = async (e) => {
                let t = this.getNamespacedKey(e);
                return this.rawRemove(t);
              };
              removeMany = async (e) => {
                let t = e.map(this.getNamespacedKey);
                return await this.rawRemoveMany(t);
              };
              setNamespace = (e) => {
                this.keyNamespace = e;
              };
              parseValue = async (e) => {
                try {
                  if (void 0 !== e) return this.serde.deserializer(e);
                } catch (e) {
                  console.error(e);
                }
              };
            };
          function g(e, t) {
            let r = "object" == typeof e,
              n = r ? e.key : e,
              [a, s] = (0, f.useState)(t),
              [i, o] = (0, f.useState)(!0),
              l = (0, f.useRef)(!1),
              u = (0, f.useRef)(t instanceof Function ? t() : t);
            (0, f.useEffect)(() => {
              u.current = a;
            }, [a]);
            let c = (0, f.useRef)(r ? e.instance : new y()),
              d = (0, f.useCallback)(
                (e) => c.current.set(n, void 0 !== e ? e : u.current),
                [n]
              ),
              h = (0, f.useCallback)(
                async (e) => {
                  let t = e instanceof Function ? e(u.current) : e;
                  await d(t), l.current && s(t);
                },
                [d]
              );
            (0, f.useEffect)(() => {
              l.current = !0;
              let e = {
                [n]: (e) => {
                  l.current && (s(e.newValue), o(!1));
                },
              };
              return (
                c.current.watch(e),
                (async () => {
                  let e = await c.current.get(n);
                  if (t instanceof Function) {
                    let r = t?.(e, !0);
                    void 0 !== r && (await h(r));
                  } else s(void 0 !== e ? e : t);
                  o(!1);
                })(),
                () => {
                  (l.current = !1),
                    c.current.unwatch(e),
                    t instanceof Function && s(t);
                }
              );
            }, [n, h]);
            let p = (0, f.useCallback)(() => {
              c.current.remove(n), s(void 0);
            }, [n]);
            return [
              a,
              h,
              { setRenderValue: s, setStoreValue: d, remove: p, isLoading: i },
            ];
          }
        },
        { "83243a587bd543a9": "329PG", "71579dfbaecf2984": "e8SYa" },
      ],
      l8ipt: [
        function (e, t, r) {
          var n = e("@parcel/transformer-js/src/esmodule-helpers.js");
          async function a() {
            let e = { xueqiu_user_id: null, xq_is_login: !1 };
            try {
              let [t, r] = await Promise.all([
                chrome.cookies.get({ url: "https://xueqiu.com", name: "u" }),
                chrome.cookies.get({
                  url: "https://xueqiu.com",
                  name: "xq_is_login",
                }),
              ]);
              t && (e.xueqiu_user_id = t.value),
                r && (e.xq_is_login = "1" === r.value);
            } catch (e) {
              console.error(
                "Xueqiu Auth: \u83b7\u53d6\u96ea\u7403 Cookie \u65f6\u51fa\u9519:",
                e
              );
            }
            return e;
          }
          async function s() {
            let { xueqiu_user_id: e, xq_is_login: t } = await a();
            return !!(e && t);
          }
          n.defineInteropFlag(r),
            n.export(r, "getXueqiuAuthInfo", () => a),
            n.export(r, "isXueqiuLoggedIn", () => s);
        },
        { "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl" },
      ],
      e3xIW: [
        function (e, t, r) {
          var n = e("@parcel/transformer-js/src/esmodule-helpers.js");
          n.defineInteropFlag(r);
          var a = e("./useXueqiuQuery");
          n.exportAll(a, r);
          var s = e("./useBackgroundQuery");
          n.exportAll(s, r);
          var i = e("./useFundData");
          n.exportAll(i, r);
          var o = e("./useDanjuanFundHistory");
          n.exportAll(o, r);
          var l = e("./useXqAuth");
          n.exportAll(l, r);
          var u = e("./useStorageHooks");
          n.exportAll(u, r);
          var c = e("./useStockBatchQuote");
          n.exportAll(c, r);
          var d = e("./useMinuteQuery");
          n.exportAll(d, r);
          var f = e("./useColorTheme");
          n.exportAll(f, r);
          var h = e("./useRealtimeQuotec");
          n.exportAll(h, r);
          var p = e("./useXqHasLogin");
          n.exportAll(p, r);
          var m = e("./RebalanceDataManager");
          n.exportAll(m, r);
        },
        {
          "./useXueqiuQuery": "d6ME5",
          "./useBackgroundQuery": "k62AL",
          "./useFundData": "l5KAv",
          "./useDanjuanFundHistory": "fdmre",
          "./useXqAuth": "OZvdp",
          "./useStorageHooks": "gBoT8",
          "./useStockBatchQuote": "4r7Ne",
          "./useMinuteQuery": "3RsOR",
          "./useColorTheme": "cAvpQ",
          "./useRealtimeQuotec": "1FrmQ",
          "./useXqHasLogin": "8PgLS",
          "./RebalanceDataManager": "je1le",
          "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl",
        },
      ],
      k62AL: [
        function (e, t, r) {
          var n = e("@parcel/transformer-js/src/esmodule-helpers.js");
          n.defineInteropFlag(r),
            n.export(r, "useBackgroundQuery", () => s),
            n.export(r, "backgroundFetch", () => i),
            n.export(r, "backgroundSetQueryData", () => o);
          var a = e("@tanstack/react-query");
          function s(e, t, r = {}) {
            return (0, a.useQuery)({
              queryKey: e,
              queryFn: async () => {
                let n = {
                  staleTime: r.staleTime,
                  gcTime: r.gcTime,
                  retry: r.retry,
                };
                return new Promise((r, a) => {
                  chrome.runtime.sendMessage(
                    {
                      type: "QUERY",
                      payload: { queryKey: e, params: t, frontendOptions: n },
                    },
                    (e) => {
                      e?.success
                        ? r(e.data)
                        : a(Error(e?.error || "Unknown error"));
                    }
                  );
                });
              },
              enabled: r.enabled,
              refetchInterval: r.refetchInterval,
              refetchOnMount: r.refetchOnMount,
              refetchOnWindowFocus: r.refetchOnWindowFocus,
              refetchOnReconnect: r.refetchOnReconnect,
            });
          }
          async function i(e, t, r) {
            return new Promise((n, a) => {
              try {
                chrome.runtime.sendMessage(
                  {
                    type: "QUERY",
                    payload: { queryKey: e, params: t, frontendOptions: r },
                  },
                  (e) => {
                    e?.success
                      ? n(e.data)
                      : a(Error(e?.error || "Unknown error"));
                  }
                );
              } catch (e) {
                a(e);
              }
            });
          }
          async function o(e, t) {
            return new Promise((r, n) => {
              try {
                chrome.runtime.sendMessage(
                  { type: "SET_QUERY_DATA", payload: { queryKey: e, data: t } },
                  (e) => {
                    e?.success
                      ? r(!0)
                      : n(Error(e?.error || "SET_QUERY_DATA failed"));
                  }
                );
              } catch (e) {
                n(e);
              }
            });
          }
        },
        {
          "@tanstack/react-query": "7JJ8q",
          "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl",
        },
      ],
      l5KAv: [
        function (e, t, r) {
          var n = e("@parcel/transformer-js/src/esmodule-helpers.js");
          n.defineInteropFlag(r), n.export(r, "useFundData", () => i);
          var a = e("@tanstack/react-query"),
            s = e("~services/query-client");
          function i(e, t = !0) {
            return (0, a.useQuery)({
              queryKey: ["fundData", e],
              queryFn: async () => {
                if (!e) return {};
                let t = await fetch(`http://fundgz.1234567.com.cn/js/${e}.js`),
                  r = await t.text(),
                  n = r.match(/jsonpgz\((.+)\)/);
                if (!n) return {};
                try {
                  let e = JSON.parse(n[1]);
                  return e;
                } catch (e) {
                  return {};
                }
              },
              enabled: t,
              staleTime: 6e4,
              retry: 0,
              retryDelay: 1e3,
              persister: s.persister.persisterFn,
            });
          }
        },
        {
          "@tanstack/react-query": "7JJ8q",
          "~services/query-client": "941l3",
          "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl",
        },
      ],
      "941l3": [
        function (e, t, r) {
          var n = e("@parcel/transformer-js/src/esmodule-helpers.js");
          n.defineInteropFlag(r),
            n.export(r, "queryClient", () => o),
            n.export(r, "persister", () => l);
          var a = e("@tanstack/query-core"),
            s = e("@tanstack/query-persist-client-core"),
            i = e("idb-keyval");
          let o = new a.QueryClient({
              defaultOptions: { queries: { staleTime: 864e5, retry: 0 } },
            }),
            l = (0, s.experimental_createQueryPersister)({
              storage: {
                getItem: async (e) => {
                  let t = await (0, i.get)(e);
                  return t ?? null;
                },
                setItem: async (e, t) => {
                  await (0, i.set)(e, t);
                },
                removeItem: async (e) => {
                  await (0, i.del)(e);
                },
              },
              maxAge: 2592e5,
            });
        },
        {
          "@tanstack/query-core": "gPXYf",
          "@tanstack/query-persist-client-core": "dP7Dz",
          "idb-keyval": "etZew",
          "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl",
        },
      ],
      dP7Dz: [
        function (e, t, r) {
          var n = e("@parcel/transformer-js/src/esmodule-helpers.js");
          n.defineInteropFlag(r);
          var a = e("./persist.js");
          n.exportAll(a, r);
          var s = e("./retryStrategies.js");
          n.exportAll(s, r);
          var i = e("./createPersister.js");
          n.exportAll(i, r);
        },
        {
          "./persist.js": !1,
          "./retryStrategies.js": !1,
          "./createPersister.js": "3cLhq",
          "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl",
        },
      ],
      "3cLhq": [
        function (e, t, r) {
          var n = e("@parcel/transformer-js/src/esmodule-helpers.js");
          n.defineInteropFlag(r),
            n.export(r, "PERSISTER_KEY_PREFIX", () => s),
            n.export(r, "experimental_createQueryPersister", () => i);
          var a = e("@tanstack/query-core"),
            s = "tanstack-query";
          function i({
            storage: e,
            buster: t = "",
            maxAge: r = 864e5,
            serialize: n = JSON.stringify,
            deserialize: i = JSON.parse,
            prefix: o = s,
            filters: l,
          }) {
            function u(e) {
              if (e.state.dataUpdatedAt) {
                let n = Date.now() - e.state.dataUpdatedAt,
                  a = e.buster !== t;
                return n > r || !!a;
              }
              return !0;
            }
            async function c(t, r) {
              if (null != e) {
                let n = `${o}-${t}`;
                try {
                  let t = await e.getItem(n);
                  if (t) {
                    let s = await i(t);
                    if (!u(s))
                      return (
                        r && (0, a.notifyManager).schedule(() => r(s)),
                        s.state.data
                      );
                    await e.removeItem(n);
                  }
                } catch (t) {
                  await e.removeItem(n);
                }
              }
            }
            async function d(t, r) {
              if (null != e) {
                let e = r.getQueryCache().find({ queryKey: t });
                e && (await f(e));
              }
            }
            async function f(r) {
              if (null != e) {
                let a = `${o}-${r.queryHash}`;
                e.setItem(
                  a,
                  await n({
                    state: r.state,
                    queryKey: r.queryKey,
                    queryHash: r.queryHash,
                    buster: t,
                  })
                );
              }
            }
            return {
              persisterFn: async function (t, r, n) {
                let s = !l || (0, a.matchQuery)(l, n);
                if (s && void 0 === n.state.data && null != e) {
                  let e = await c(n.queryHash, (e) => {
                    n.setState({
                      dataUpdatedAt: e.state.dataUpdatedAt,
                      errorUpdatedAt: e.state.errorUpdatedAt,
                    }),
                      n.isStale() && n.fetch();
                  });
                  if (null != e) return Promise.resolve(e);
                }
                let i = await t(r);
                return (
                  s &&
                    null != e &&
                    (0, a.notifyManager).schedule(() => {
                      f(n);
                    }),
                  Promise.resolve(i)
                );
              },
              persistQuery: f,
              persistQueryByKey: d,
              retrieveQuery: c,
              persisterGc: async function () {
                if (null == e ? void 0 : e.entries) {
                  let t = await e.entries();
                  for (let [r, n] of t)
                    if (r.startsWith(o)) {
                      let t = await i(n);
                      u(t) && (await e.removeItem(r));
                    }
                }
              },
              restoreQueries: async function (t, r = {}) {
                let { exact: n, queryKey: s } = r;
                if (null == e ? void 0 : e.entries) {
                  let r = await e.entries();
                  for (let [l, c] of r)
                    if (l.startsWith(o)) {
                      let r = await i(c);
                      if (u(r)) {
                        await e.removeItem(l);
                        continue;
                      }
                      if (s) {
                        if (n) {
                          if (r.queryHash !== (0, a.hashKey)(s)) continue;
                        } else if (!(0, a.partialMatchKey)(r.queryKey, s))
                          continue;
                      }
                      t.setQueryData(r.queryKey, r.state.data, {
                        updatedAt: r.state.dataUpdatedAt,
                      });
                    }
                }
              },
            };
          }
        },
        {
          "@tanstack/query-core": "gPXYf",
          "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl",
        },
      ],
      etZew: [
        function (e, t, r) {
          var n,
            a = e("@parcel/transformer-js/src/esmodule-helpers.js");
          function s(e, t) {
            (null == t || t > e.length) && (t = e.length);
            for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
            return n;
          }
          function i(e) {
            return new Promise(function (t, r) {
              (e.oncomplete = e.onsuccess =
                function () {
                  return t(e.result);
                }),
                (e.onabort = e.onerror =
                  function () {
                    return r(e.error);
                  });
            });
          }
          function o(e, t) {
            var r,
              n = function () {
                if (r) return r;
                var n = indexedDB.open(e);
                return (
                  (n.onupgradeneeded = function () {
                    return n.result.createObjectStore(t);
                  }),
                  (r = i(n)).then(
                    function (e) {
                      e.onclose = function () {
                        return (r = void 0);
                      };
                    },
                    function () {}
                  ),
                  r
                );
              };
            return function (e, r) {
              return n().then(function (n) {
                return r(n.transaction(t, e).objectStore(t));
              });
            };
          }
          function l() {
            return n || (n = o("keyval-store", "keyval")), n;
          }
          function u(e) {
            var t =
              arguments.length > 1 && void 0 !== arguments[1]
                ? arguments[1]
                : l();
            return t("readonly", function (t) {
              return i(t.get(e));
            });
          }
          function c(e, t) {
            var r =
              arguments.length > 2 && void 0 !== arguments[2]
                ? arguments[2]
                : l();
            return r("readwrite", function (r) {
              return r.put(t, e), i(r.transaction);
            });
          }
          function d(e) {
            var t =
              arguments.length > 1 && void 0 !== arguments[1]
                ? arguments[1]
                : l();
            return t("readwrite", function (t) {
              return (
                e.forEach(function (e) {
                  return t.put(e[1], e[0]);
                }),
                i(t.transaction)
              );
            });
          }
          function f(e) {
            var t =
              arguments.length > 1 && void 0 !== arguments[1]
                ? arguments[1]
                : l();
            return t("readonly", function (t) {
              return Promise.all(
                e.map(function (e) {
                  return i(t.get(e));
                })
              );
            });
          }
          function h(e, t) {
            var r =
              arguments.length > 2 && void 0 !== arguments[2]
                ? arguments[2]
                : l();
            return r("readwrite", function (r) {
              return new Promise(function (n, a) {
                r.get(e).onsuccess = function () {
                  try {
                    r.put(t(this.result), e), n(i(r.transaction));
                  } catch (e) {
                    a(e);
                  }
                };
              });
            });
          }
          function p(e) {
            var t =
              arguments.length > 1 && void 0 !== arguments[1]
                ? arguments[1]
                : l();
            return t("readwrite", function (t) {
              return t.delete(e), i(t.transaction);
            });
          }
          function m(e) {
            var t =
              arguments.length > 1 && void 0 !== arguments[1]
                ? arguments[1]
                : l();
            return t("readwrite", function (t) {
              return (
                e.forEach(function (e) {
                  return t.delete(e);
                }),
                i(t.transaction)
              );
            });
          }
          function y() {
            var e =
              arguments.length > 0 && void 0 !== arguments[0]
                ? arguments[0]
                : l();
            return e("readwrite", function (e) {
              return e.clear(), i(e.transaction);
            });
          }
          function g(e, t) {
            return (
              (e.openCursor().onsuccess = function () {
                this.result && (t(this.result), this.result.continue());
              }),
              i(e.transaction)
            );
          }
          function v() {
            var e =
              arguments.length > 0 && void 0 !== arguments[0]
                ? arguments[0]
                : l();
            return e("readonly", function (e) {
              if (e.getAllKeys) return i(e.getAllKeys());
              var t = [];
              return g(e, function (e) {
                return t.push(e.key);
              }).then(function () {
                return t;
              });
            });
          }
          function b() {
            var e =
              arguments.length > 0 && void 0 !== arguments[0]
                ? arguments[0]
                : l();
            return e("readonly", function (e) {
              if (e.getAll) return i(e.getAll());
              var t = [];
              return g(e, function (e) {
                return t.push(e.value);
              }).then(function () {
                return t;
              });
            });
          }
          function _() {
            var e =
              arguments.length > 0 && void 0 !== arguments[0]
                ? arguments[0]
                : l();
            return e("readonly", function (t) {
              if (t.getAll && t.getAllKeys)
                return Promise.all([i(t.getAllKeys()), i(t.getAll())]).then(
                  function (e) {
                    var t =
                        (function (e) {
                          if (Array.isArray(e)) return e;
                        })(e) ||
                        (function (e, t) {
                          var r =
                            null == e
                              ? null
                              : ("undefined" != typeof Symbol &&
                                  e[Symbol.iterator]) ||
                                e["@@iterator"];
                          if (null != r) {
                            var n,
                              a,
                              s,
                              i,
                              o = [],
                              l = !0,
                              u = !1;
                            try {
                              if (((s = (r = r.call(e)).next), 0 === t)) {
                                if (Object(r) !== r) return;
                                l = !1;
                              } else
                                for (
                                  ;
                                  !(l = (n = s.call(r)).done) &&
                                  (o.push(n.value), o.length !== t);
                                  l = !0
                                );
                            } catch (e) {
                              (u = !0), (a = e);
                            } finally {
                              try {
                                if (
                                  !l &&
                                  null != r.return &&
                                  ((i = r.return()), Object(i) !== i)
                                )
                                  return;
                              } finally {
                                if (u) throw a;
                              }
                            }
                            return o;
                          }
                        })(e, 2) ||
                        (function (e, t) {
                          if (e) {
                            if ("string" == typeof e) return s(e, t);
                            var r = {}.toString.call(e).slice(8, -1);
                            return (
                              "Object" === r &&
                                e.constructor &&
                                (r = e.constructor.name),
                              "Map" === r || "Set" === r
                                ? Array.from(e)
                                : "Arguments" === r ||
                                  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(
                                    r
                                  )
                                ? s(e, t)
                                : void 0
                            );
                          }
                        })(e, 2) ||
                        (function () {
                          throw TypeError(
                            "Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."
                          );
                        })(),
                      r = t[0],
                      n = t[1];
                    return r.map(function (e, t) {
                      return [e, n[t]];
                    });
                  }
                );
              var r = [];
              return e("readonly", function (e) {
                return g(e, function (e) {
                  return r.push([e.key, e.value]);
                }).then(function () {
                  return r;
                });
              });
            });
          }
          a.defineInteropFlag(r),
            a.export(r, "clear", () => y),
            a.export(r, "createStore", () => o),
            a.export(r, "del", () => p),
            a.export(r, "delMany", () => m),
            a.export(r, "entries", () => _),
            a.export(r, "get", () => u),
            a.export(r, "getMany", () => f),
            a.export(r, "keys", () => v),
            a.export(r, "promisifyRequest", () => i),
            a.export(r, "set", () => c),
            a.export(r, "setMany", () => d),
            a.export(r, "update", () => h),
            a.export(r, "values", () => b);
        },
        { "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl" },
      ],
      fdmre: [
        function (e, t, r) {
          var n = e("@parcel/transformer-js/src/esmodule-helpers.js");
          n.defineInteropFlag(r), n.export(r, "useDanjuanFundHistory", () => i);
          var a = e("@tanstack/react-query"),
            s = e("~services/query-client");
          function i(e, t = !0) {
            return (0, a.useQuery)({
              queryKey: ["danjuanFundHistory", e],
              queryFn: async () => {
                if (!e) throw Error("Fund code is required");
                let t = await fetch(
                  `https://danjuanfunds.com/djapi/fund/nav/history/${e}?page=1&size=1`
                );
                if (!t.ok) throw Error(`HTTP error! status: ${t.status}`);
                let r = await t.json();
                return r;
              },
              enabled: t,
              staleTime: 6e4,
              gcTime: 6e4,
              retry: 0,
              retryDelay: 1e3,
              persister: s.persister.persisterFn,
            });
          }
        },
        {
          "@tanstack/react-query": "7JJ8q",
          "~services/query-client": "941l3",
          "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl",
        },
      ],
      "4r7Ne": [
        function (e, t, r) {
          var n = e("@parcel/transformer-js/src/esmodule-helpers.js");
          n.defineInteropFlag(r),
            n.export(r, "useStockBatchQuote", () => f),
            n.export(r, "clearStockQuoteCache", () => h),
            n.export(r, "getStockQuoteCacheInfo", () => p);
          var a = e("react"),
            s = n.interopDefault(a),
            i = e("~/hooks/useXueqiuQuery");
          let o = new Map(),
            l = (e) => [...e].sort(),
            u = (e) => {
              let t = Date.now();
              for (let [r, n] of o.entries())
                t - n.timestamp > e && o.delete(r);
            },
            c = (e, t) => {
              u(t);
              let r = [],
                n = [],
                a = Date.now();
              for (let s of e) {
                let e = o.get(s);
                e &&
                a - e.timestamp < t &&
                e.item.market?.status !== "\u4ea4\u6613\u4e2d" &&
                e.item.market?.status !== "\u96c6\u5408\u7ade\u4ef7"
                  ? r.push(e.item)
                  : n.push(s);
              }
              return { cachedItems: r, uncachedSymbols: n };
            },
            d = (e) => {
              let t = Date.now();
              for (let r of e)
                r?.quote?.symbol &&
                  o.set(r.quote.symbol, { item: r, timestamp: t });
            },
            f = (e, t = {}) => {
              let {
                  enabled: r = !0,
                  refetchInterval: n,
                  staleTime: a,
                  cacheTimeout: o = 18e4,
                } = t,
                u = (0, s.default).useMemo(() => l(e), [e]),
                {
                  cachedItems: f,
                  uncachedSymbols: h,
                  cacheHitRate: p,
                } = (0, s.default).useMemo(() => {
                  if (0 === u.length)
                    return {
                      cachedItems: [],
                      uncachedSymbols: [],
                      cacheHitRate: 0,
                    };
                  let { cachedItems: e, uncachedSymbols: t } = c(u, o),
                    r = u.length > 0 ? e.length / u.length : 0;
                  return {
                    cachedItems: e,
                    uncachedSymbols: t,
                    cacheHitRate: r,
                  };
                }, [u, o]),
                {
                  data: m,
                  isLoading: y,
                  error: g,
                } = (0, i.useXueqiuQuery)(
                  ["stock_batch_quote", { symbols: h }],
                  { symbols: h },
                  {
                    enabled: r && h.length > 0,
                    refetchInterval:
                      "function" == typeof n
                        ? (e) => 0 !== h.length && n(e)
                        : h.length > 0 && n,
                    staleTime: a,
                  }
                );
              (0, s.default).useEffect(() => {
                m?.data?.items && m.data.items.length > 0 && d(m.data.items);
              }, [m]);
              let v = (0, s.default).useMemo(() => {
                  if (0 === u.length) return;
                  if (m && m.error_code && 0 !== m.error_code)
                    return {
                      data: { items: [], items_size: 0 },
                      error_code: m.error_code,
                      error_description: m.error_description || "",
                    };
                  let e = m?.data?.items || [],
                    t = [...f, ...e],
                    r = u
                      .map((e) => t.find((t) => t?.quote?.symbol === e))
                      .filter(Boolean);
                  if (0 !== r.length)
                    return {
                      data: { items: r, items_size: r.length },
                      error_code: m?.error_code || 0,
                      error_description: m?.error_description || "",
                    };
                }, [u, f, m]),
                b =
                  (m && m.error_code && 0 !== m.error_code) ||
                  (h.length > 0 && g);
              return {
                data: v,
                isLoading: h.length > 0 && y,
                error: b ? g : null,
                cacheHitRate: p,
              };
            },
            h = (e) => {
              if (e) for (let t of e) o.delete(t);
              else o.clear();
            },
            p = () => ({ size: o.size, symbols: Array.from(o.keys()) });
        },
        {
          react: "329PG",
          "~/hooks/useXueqiuQuery": "d6ME5",
          "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl",
        },
      ],
      "3RsOR": [
        function (e, t, r) {
          var n = e("@parcel/transformer-js/src/esmodule-helpers.js");
          n.defineInteropFlag(r), n.export(r, "useMinuteQuery", () => o);
          var a = e("~hooks/useXueqiuQuery"),
            s = e("react"),
            i = e("~services/query-client");
          function o({ symbol: e, activeTab: t, isTrade: r }) {
            let { data: n, isLoading: o } = (0, a.useXueqiuQuery)(
                ["stockMinutes", [e, t]],
                { symbol: e, period: "5d" === t ? "5d" : "1d" },
                {
                  enabled: !!e && ("minute" === t || "5d" === t),
                  staleTime: !0 === r ? 6e4 : 36e5,
                  gcTime: !0 === r ? 6e4 : 36e5,
                  persister: i.persister.persisterFn,
                }
              ),
              l = (0, s.useCallback)(() => {
                if (!n?.data?.items) return [];
                let e = n.data.items.find((e) => null !== e.current),
                  t = e?.current - e?.chg;
                return n.data.items.map((e, r) => ({
                  timestamp: e.timestamp,
                  open:
                    0 === r ? t || 0 : n.data.items[r - 1].current || t || 0,
                  close: e.current || t || 0,
                  volume: e.volume || 0,
                  high: e.high || t || 0,
                  low: e.low || t || 0,
                  turnover: e.amount || 0,
                }));
              }, [n]);
            return {
              data: (0, s.useMemo)(() => l(), [n]),
              lastClose: n?.data?.last_close || 0,
              isLoading: o,
              rawData: n,
            };
          }
        },
        {
          "~hooks/useXueqiuQuery": "d6ME5",
          react: "329PG",
          "~services/query-client": "941l3",
          "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl",
        },
      ],
      cAvpQ: [
        function (e, t, r) {
          var n = e("@parcel/transformer-js/src/esmodule-helpers.js");
          n.defineInteropFlag(r), n.export(r, "useColorTheme", () => u);
          var a = e("react"),
            s = e("~/lib/color-theme"),
            i = e("~utils"),
            o = e("~storage/keys");
          let l = "redUpGreenDown";
          function u() {
            let [e, t] = (0, a.useState)(l),
              [r, n] = (0, a.useState)(!0);
            (0, a.useEffect)(() => {
              let e = async () => {
                try {
                  let e =
                      (await (0, i.syncStorage).get(
                        o.StorageKeys.GENERAL_SETTINGS
                      )) || {},
                    r = e.colorScheme || l;
                  t(r);
                } catch (e) {
                  console.error(
                    "\u52a0\u8f7d\u989c\u8272\u4e3b\u9898\u65f6\u51fa\u9519:",
                    e
                  ),
                    t(l);
                } finally {
                  n(!1);
                }
              };
              e();
            }, []);
            let u = (0, s.getColorTheme)(e || l),
              c = async (e) => {
                try {
                  t(e);
                  let r =
                      (await (0, i.syncStorage).get(
                        o.StorageKeys.GENERAL_SETTINGS
                      )) || {},
                    n = { ...r, colorScheme: e };
                  await (0, i.syncStorage).set(
                    o.StorageKeys.GENERAL_SETTINGS,
                    n
                  );
                } catch (e) {
                  console.error(
                    "\u4fdd\u5b58\u989c\u8272\u4e3b\u9898\u65f6\u51fa\u9519:",
                    e
                  );
                }
              },
              d = async () => {
                await c(l);
              };
            return {
              themeKey: e || l,
              theme: u,
              mainPageTheme:
                "grayModeRedUpGreenDown" === e ||
                "grayModeGreenUpRedDown" === e ||
                "grayMode" === e
                  ? s.GLOBAL_GRAY_MODE_THEME
                  : u,
              setTheme: c,
              resetToDefault: d,
              isGrayMode: u.isGrayMode,
              isLoading: r,
            };
          }
        },
        {
          react: "329PG",
          "~/lib/color-theme": "d3MLi",
          "~utils": "5a0s7",
          "~storage/keys": "6jPs1",
          "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl",
        },
      ],
      d3MLi: [
        function (e, t, r) {
          var n = e("@parcel/transformer-js/src/esmodule-helpers.js");
          n.defineInteropFlag(r),
            n.export(r, "RED_UP_GREEN_DOWN_THEME", () => a),
            n.export(r, "GREEN_UP_RED_DOWN_THEME", () => s),
            n.export(r, "GLOBAL_GRAY_MODE_THEME", () => i),
            n.export(r, "COLOR_THEMES", () => o),
            n.export(r, "DEFAULT_THEME", () => l),
            n.export(r, "getColorTheme", () => u);
          let a = {
              upColor: "#ef5350",
              downColor: "#26a69a",
              upColorTextTailwind: "text-red-500",
              downColorTextTailwind: "text-green-500",
              upFillColor1: "rgba(239, 83, 80, 0.28)",
              upFillColor2: "rgba(239, 83, 80, 0.05)",
              downFillColor1: "rgba(38, 166, 154, 0.28)",
              downFillColor2: "rgba(38, 166, 154, 0.05)",
              minuteLineColor: "#1E88E5",
              minuteTopColor: "rgba(30, 136, 229, 0.15)",
              minuteBottomColor: "rgba(30, 136, 229, 0.05)",
              timeScaleLabelColor: "#999",
              verticalLineColor: "rgba(213, 213, 213, 0.4)",
              horizontalLineColor: "#D6DCDE",
              buyLineColor: "#ef5350",
              sellLineColor: "#26a69a",
              chartColors: [
                "#60a5fa",
                "#3b82f6",
                "#93c5fd",
                "#76B7B2",
                "#59A14F",
                "#EDC948",
                "#B07AA1",
                "#FF9DA7",
                "#9C755F",
                "#BAB0AC",
              ],
              pieChartColors: [
                "#1E88E5",
                "#43A047",
                "#FB8C00",
                "#E53935",
                "#8E24AA",
              ],
              barChartColors: [
                "#1E88E5",
                "#43A047",
                "#FB8C00",
                "#E53935",
                "#8E24AA",
              ],
              isGrayMode: !1,
            },
            s = {
              upColor: "#26a69a",
              downColor: "#ef5350",
              upColorTextTailwind: "text-green-500",
              downColorTextTailwind: "text-red-500",
              upFillColor1: "rgba(38, 166, 154, 0.28)",
              upFillColor2: "rgba(38, 166, 154, 0.05)",
              downFillColor1: "rgba(239, 83, 80, 0.28)",
              downFillColor2: "rgba(239, 83, 80, 0.05)",
              minuteLineColor: "#1E88E5",
              minuteTopColor: "rgba(30, 136, 229, 0.3)",
              minuteBottomColor: "rgba(30, 136, 229, 0.1)",
              timeScaleLabelColor: "#999",
              verticalLineColor: "rgba(213, 213, 213, 0.4)",
              horizontalLineColor: "#D6DCDE",
              buyLineColor: "#1E88E5",
              sellLineColor: "#1E88E5",
              chartColors: [
                "#60a5fa",
                "#3b82f6",
                "#93c5fd",
                "#76B7B2",
                "#59A14F",
                "#EDC948",
                "#B07AA1",
                "#FF9DA7",
                "#9C755F",
                "#BAB0AC",
              ],
              pieChartColors: [
                "#1E88E5",
                "#43A047",
                "#FB8C00",
                "#E53935",
                "#8E24AA",
              ],
              barChartColors: [
                "#1E88E5",
                "#43A047",
                "#FB8C00",
                "#E53935",
                "#8E24AA",
              ],
              isGrayMode: !1,
            },
            i = {
              upColor: "#222",
              downColor: "#888",
              upColorTextTailwind: "text-gray-800",
              downColorTextTailwind: "text-gray-400",
              upFillColor1: "rgba(34, 34, 34, 0.18)",
              upFillColor2: "rgba(34, 34, 34, 0.05)",
              downFillColor1: "rgba(136, 136, 136, 0.18)",
              downFillColor2: "rgba(136, 136, 136, 0.05)",
              minuteLineColor: "#444",
              minuteTopColor: "rgba(100, 100, 100, 0.10)",
              minuteBottomColor: "rgba(180, 180, 180, 0.05)",
              timeScaleLabelColor: "#888",
              verticalLineColor: "rgba(180, 180, 180, 0.4)",
              horizontalLineColor: "#bbb",
              buyLineColor: "#444",
              sellLineColor: "#888",
              chartColors: [
                "#6b7280",
                "#9ca3af",
                "#d1d5db",
                "#e5e7eb",
                "#f3f4f6",
                "#f9fafb",
                "#d6d3d1",
                "#a8a29e",
                "#78716c",
                "#57534e",
              ],
              pieChartColors: [
                "#6b7280",
                "#9ca3af",
                "#d1d5db",
                "#e5e7eb",
                "#f3f4f6",
              ],
              barChartColors: [
                "#6b7280",
                "#9ca3af",
                "#d1d5db",
                "#e5e7eb",
                "#f3f4f6",
              ],
              isGrayMode: !0,
            },
            o = { redUpGreenDown: a, greenUpRedDown: s, grayMode: i },
            l = a;
          function u(e) {
            return o[e] || l;
          }
        },
        { "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl" },
      ],
      "1FrmQ": [
        function (e, t, r) {
          var n = e("@parcel/transformer-js/src/esmodule-helpers.js");
          n.defineInteropFlag(r), n.export(r, "useRealtimeQuotec", () => s);
          var a = e("~hooks");
          function s(e, t = !0) {
            return (0, a.useXueqiuQuery)(
              ["realTimeQuote", [e]],
              { symbols: [e] },
              {
                enabled: !!e && t,
                staleTime: 5e3,
                gcTime: 5e3,
                refetchInterval: 5e3,
              }
            );
          }
        },
        {
          "~hooks": "e3xIW",
          "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl",
        },
      ],
      "8PgLS": [
        function (e, t, r) {
          var n = e("@parcel/transformer-js/src/esmodule-helpers.js");
          n.defineInteropFlag(r), n.export(r, "useXqHasLogin", () => s);
          var a = e("react");
          function s(e = !0) {
            let [t, r] = (0, a.useState)(e),
              n = (0, a.useCallback)(
                async (e = !0) => {
                  try {
                    let t = await chrome.cookies.get({
                      url: "https://xueqiu.com",
                      name: "xq_is_login",
                    });
                    r(!!t || e);
                  } catch (e) {
                    console.error(
                      "useXqHasLogin: failed to read xq_is_login cookie",
                      e
                    );
                  }
                },
                [e]
              );
            return (
              (0, a.useEffect)(() => {
                n(e);
              }, [n]),
              (0, a.useEffect)(() => {
                let e = (e) => {
                  let { cookie: t } = e;
                  t.domain.includes("xueqiu.com") &&
                    "xq_is_login" === t.name &&
                    n();
                };
                return (
                  chrome.cookies.onChanged.addListener(e),
                  () => chrome.cookies.onChanged.removeListener(e)
                );
              }, [n]),
              t
            );
          }
        },
        {
          react: "329PG",
          "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl",
        },
      ],
      je1le: [
        function (e, t, r) {
          var n = e("@parcel/transformer-js/src/esmodule-helpers.js");
          n.defineInteropFlag(r),
            n.export(r, "RebalanceDataManager", () => h),
            n.export(r, "rebalanceDataManager", () => p);
          var a = e("~utils"),
            s = e("~storage/keys"),
            i = e("~/features/stock-list/latestRebalanceListUtils"),
            o = e("~hooks/useXueqiuQuery"),
            l = e("~services/query-client"),
            u = e("@tanstack/query-core/build/legacy/utils");
          let c = {
            RB_HISTORY_STALE_TIME: 1 / 0,
            RB_HISTORY_GC_TIME: 6e4,
            IM_SESSION_LIMIT: 200,
            IM_MESSAGE_LIMIT: 30,
            IM_MESSAGE_MORE_LIMIT: 50,
            SLEEP_INTERVAL: 50,
            CACHE_STALE_TIME: 5e3,
            CACHE_GC_TIME: 5e3,
            PORTFOLIOS_STALE_TIME: 6e4,
            IM_SESSION_STALE_TIME: 864e5,
            REBALANCING_HISTORY_COUNT: 20,
            REBALANCING_HISTORY_PAGE: 1,
          };
          class d extends Error {
            constructor(e, t, r) {
              super(e),
                (this.code = t),
                (this.context = r),
                (this.name = "RebalanceError");
            }
          }
          function f(e) {
            return (t, r) => {
              let n = t instanceof Error ? t.message : "Unknown error";
              new d(`${e} failed: ${n}`, e, r);
            };
          }
          class h {
            async init() {
              if (this.initialized) return;
              let e = await (0, a.localStorage).get(
                s.StorageKeys.XUEQIU_USER_ID
              );
              if (((this.userId = e || ""), !this.userId))
                throw Error(
                  "\u7528\u6237\u672a\u767b\u5f55\uff0c\u65e0\u6cd5\u83b7\u53d6 IM \u6d88\u606f"
                );
              await this.initIMSession(), await this.loadWatchedCubes();
              let t = [];
              if (
                this.sortedWatchedCubes.length > 0 ||
                this.imCubeInfoQueue.length > 0
              ) {
                let e = this.imCubeInfoQueue[0]?.timestamp || 0;
                for (; this.sortedWatchedCubes.length > 0; )
                  if (
                    this.sortedWatchedCubes[this.sortedWatchedCubes.length - 1]
                      .watched > e
                  )
                    t.push(this.sortedWatchedCubes.pop()?.symbol || "");
                  else break;
              }
              await Promise.allSettled(t.map((e) => this.initSymbolChain(e))),
                (this.initialized = !0);
            }
            async initIMSession() {
              let e = f("initIMSession");
              try {
                let e = await (0, o.xueqiuFetch)(
                    ["im_sessions", { user_id: this.userId }],
                    { user_id: this.userId, limit: c.IM_SESSION_LIMIT, all: 0 },
                    {
                      staleTime: c.IM_SESSION_STALE_TIME,
                      persister: l.persister.persisterFn,
                    }
                  ),
                  t = Array.isArray(e)
                    ? e.find(
                        (e) =>
                          e?.targetUserRef?.screenName ===
                          "\u96ea\u7403\u7ec4\u5408"
                      )
                    : void 0;
                if (
                  ((this.serviceAccountId = t?.targetUserRef?.id),
                  this.serviceAccountId)
                ) {
                  let e = await (0, o.xueqiuFetch)(
                    [
                      "im_session_messages",
                      {
                        session_id: `${this.serviceAccountId}-0`,
                        user_id: this.userId,
                      },
                    ],
                    {
                      session_id: `${this.serviceAccountId}-0`,
                      user_id: this.userId,
                      limit: c.IM_MESSAGE_LIMIT,
                    },
                    { staleTime: c.CACHE_STALE_TIME }
                  );
                  await this.processMessages(e || []);
                }
              } catch (t) {
                e(t, {
                  userId: this.userId,
                  serviceAccountId: this.serviceAccountId,
                });
              }
            }
            async fetchRebalanceItems(e) {
              this.initialized || (await this.init());
              let t = await this.processQueueOrderedOnce(e);
              if (t.length > 0) return t;
              await this.fetchMoreMessages();
              let r = await this.processQueueOrderedOnce(e);
              return r;
            }
            async processQueueOrderedOnce(e) {
              let t = [];
              for (; this.imCubeInfoQueue.length > 0; ) {
                let r = this.imCubeInfoQueue[0];
                if (await this.shouldSkipOrReorderCubeInfo(r)) continue;
                if (
                  (void 0 === this.chains[r.symbol] &&
                    (await this.initSymbolChain(r.symbol)),
                  Object.values(this.chains).some((e) => e.isLoading))
                ) {
                  await this.sleep();
                  continue;
                }
                let n = await this.tryConsumeFromBestHead(t, r);
                if (n) {
                  if (
                    (n === r.symbol && this.imCubeInfoQueue.shift(),
                    e && t.length >= e)
                  )
                    return t;
                  continue;
                }
                this.imCubeInfoQueue.shift();
              }
              if (0 === t.length) {
                let e = this.pickBestHead();
                if (e?.chunks.length) {
                  let r = e.chunks.shift() || [];
                  t.push(...r), await this.ensureHead(e);
                }
              }
              return t;
            }
            async shouldSkipOrReorderCubeInfo(e) {
              if (!this.watchedCubes.has(e.symbol))
                return this.imCubeInfoQueue.shift(), !0;
              if (this.sortedWatchedCubes.length > 0) {
                let t = e.timestamp,
                  r =
                    this.sortedWatchedCubes[this.sortedWatchedCubes.length - 1]
                      .watched;
                if (r > t) {
                  let e = this.sortedWatchedCubes.pop();
                  if (e)
                    return (
                      this.imCubeInfoQueue.unshift({
                        symbol: e.symbol,
                        timestamp: e.watched,
                      }),
                      !0
                    );
                }
              }
              return !1;
            }
            async tryConsumeFromBestHead(e, t) {
              let r = this.pickBestHead();
              if ((r.chunks[0]?.[0]?.created_at || 0) + 1e3 < t.timestamp)
                return null;
              if (r && r.chunks.length > 0) {
                let t = r.chunks.shift() || [];
                return e.push(...t), await this.ensureHead(r), r.symbol;
              }
              return null;
            }
            async waitForSymbolIdle(e) {
              for (; this.isSymbolLoading(e); ) await this.sleep();
            }
            async sleep(e = c.SLEEP_INTERVAL) {
              return new Promise((t) => setTimeout(t, e));
            }
            async processMessages(e) {
              if (!e || 0 === e.length) return;
              let t = await (0, a.localStorage).get("lastImMaxTs"),
                r = Math.max(...(e?.map((e) => e.timestamp ?? 0) ?? [0]));
              r = this.normalizeToMs(r) || r || 0;
              let n = (0, i.extractCubeInfoFromMessages)(e).map((e) => ({
                symbol: e.symbol,
                timestamp: this.normalizeToMs(e.timestamp) || e.timestamp || 0,
              }));
              this.imCubeInfoQueue = this.imCubeInfoQueue.concat(n);
              let s = this.normalizeToMs(t) || t || 0;
              this.imCubeInfoQueue.forEach((e) => {
                e.timestamp > s && (this.symbolIsNew[e.symbol] = !0);
              }),
                r > s
                  ? (await (0, a.localStorage).set("lastImMaxTs", r),
                    (this.hasNewMessages = !0))
                  : (this.hasNewMessages = !1);
              let o = Math.min(
                ...(e?.map((e) => e.timestamp ?? Number.MAX_SAFE_INTEGER) ?? [
                  Number.MAX_SAFE_INTEGER,
                ])
              );
              this.imUntilCursor = Number.isFinite(o) ? o - 1 : void 0;
            }
            async fetchMoreMessages() {
              if (
                !this.serviceAccountId ||
                !this.userId ||
                !this.imUntilCursor ||
                "" === this.userId
              )
                return;
              let e = f("fetchMoreMessages");
              try {
                let e = await (0, o.xueqiuFetch)(
                  [
                    "im_session_messages",
                    {
                      session_id: `${this.serviceAccountId}-0`,
                      user_id: this.userId,
                      until: this.imUntilCursor,
                    },
                  ],
                  {
                    session_id: `${this.serviceAccountId}-0`,
                    user_id: this.userId,
                    limit: c.IM_MESSAGE_MORE_LIMIT,
                    until: this.imUntilCursor,
                  }
                );
                Array.isArray(e) &&
                  e.length &&
                  (await this.processMessages(e),
                  (this.imCubeInfoQueue = this.imCubeInfoQueue.concat(
                    (0, i.extractCubeInfoFromMessages)(e).map((e) => ({
                      symbol: e.symbol,
                      timestamp:
                        this.normalizeToMs(e.timestamp) || e.timestamp || 0,
                    }))
                  )));
              } catch (t) {
                e(t, {
                  userId: this.userId,
                  serviceAccountId: this.serviceAccountId,
                  imUntilCursor: this.imUntilCursor,
                });
              }
            }
            normalizeToMs(e) {
              if (e && !(e <= 0)) return e > 1e12 ? e : 1e3 * e;
            }
            flattenRebalancing(e, t) {
              let r = this.normalizeToMs(e?.created_at) || e?.created_at || 0,
                n = e?.status,
                a = e?.rebalancing_histories || [];
              return a.map((e) => ({
                ...e,
                created_at: r,
                status: n,
                cube_symbol: t,
              }));
            }
            ensureChain(e) {
              return (
                this.chains[e] ||
                  (this.chains[e] = {
                    symbol: e,
                    chunks: [],
                    latestRbId: null,
                    nextPrevRbId: null,
                    isLoading: !1,
                    error: void 0,
                  }),
                this.chains[e]
              );
            }
            async initSymbolChain(e) {
              let t = this.ensureChain(e);
              if (!t.isLoading && (!t.chunks || !(t.chunks.length > 0))) {
                (t.isLoading = !0), (t.error = void 0);
                try {
                  let t = !!this.symbolIsNew[e],
                    r = await this.getCachedLatestRbId(e),
                    n = [
                      "rebalancing_show_origin",
                      { rb_id: r, cube_symbol: e },
                    ],
                    a = (0, u.hashQueryKeyByOptions)(n),
                    s = r ? await (0, l.persister).retrieveQuery(a) : null;
                  if (!t && r && s) {
                    let t = await this.getCachedLatestRbId(e);
                    if (t) {
                      let r = await (0, o.xueqiuFetch)(
                          [
                            "rebalancing_show_origin",
                            { rb_id: t, cube_symbol: e },
                          ],
                          { rb_id: t, cube_symbol: e },
                          {
                            staleTime: c.RB_HISTORY_STALE_TIME,
                            gcTime: c.RB_HISTORY_GC_TIME,
                            persister: l.persister.persisterFn,
                          }
                        ),
                        n = r?.rebalancing,
                        a = n ? this.flattenRebalancing(n, e) : [],
                        s =
                          n?.prev_rebalancing_id ??
                          n?.prev_bebalancing_id ??
                          null;
                      this.chains[e] = {
                        symbol: e,
                        chunks: a.length ? [a] : [],
                        latestRbId: t ?? null,
                        nextPrevRbId: s,
                        isLoading: !1,
                        error: void 0,
                      };
                    } else
                      (this.chains[e] = {
                        symbol: e,
                        chunks: [],
                        latestRbId: null,
                        nextPrevRbId: null,
                        isLoading: !1,
                        error: void 0,
                      }),
                        console.error("no cached latestRbId", e);
                  } else {
                    let t = await (0, o.xueqiuFetch)(
                        [
                          "cube_rebalancing_history",
                          {
                            cube_symbol: e,
                            count: c.REBALANCING_HISTORY_COUNT,
                            page: c.REBALANCING_HISTORY_PAGE,
                          },
                        ],
                        {
                          cube_symbol: e,
                          count: c.REBALANCING_HISTORY_COUNT,
                          page: c.REBALANCING_HISTORY_PAGE,
                        },
                        {
                          staleTime: c.CACHE_STALE_TIME,
                          gcTime: c.CACHE_GC_TIME,
                        }
                      ),
                      r = t?.list || [];
                    r.forEach((t) => {
                      let r = t?.id;
                      r &&
                        (0, o.setXueqiuQueryData)(
                          [
                            "rebalancing_show_origin",
                            { rb_id: r, cube_symbol: e },
                          ],
                          { rebalancing: t }
                        );
                    });
                    let n = r?.[0],
                      a = n?.id ?? null,
                      s = n ? this.flattenRebalancing(n, e) : [],
                      i =
                        n?.prev_rebalancing_id ??
                        n?.prev_bebalancing_id ??
                        null;
                    await this.setCachedLatestRbId(e, a),
                      (this.chains[e] = {
                        symbol: e,
                        chunks: s && s.length ? [s] : [],
                        latestRbId: a,
                        nextPrevRbId: i,
                        isLoading: !1,
                        error: void 0,
                      });
                  }
                } catch (t) {
                  this.chains[e] = {
                    ...this.chains[e],
                    symbol: e,
                    chunks: this.chains[e]?.chunks || [],
                    latestRbId: this.chains[e]?.latestRbId || null,
                    nextPrevRbId: this.chains[e]?.nextPrevRbId || null,
                    isLoading: !1,
                    error: t instanceof Error ? t.message : "Unknown error",
                  };
                }
              }
            }
            async loadPrevForChain(e) {
              let t = e.nextPrevRbId;
              if (t && !e.isLoading) {
                (e.isLoading = !0), (e.error = void 0);
                try {
                  let r = await (0, o.xueqiuFetch)(
                      [
                        "rebalancing_show_origin",
                        { rb_id: t, cube_symbol: e.symbol },
                      ],
                      { rb_id: t, cube_symbol: e.symbol },
                      {
                        staleTime: c.RB_HISTORY_STALE_TIME,
                        gcTime: c.RB_HISTORY_GC_TIME,
                        persister: l.persister.persisterFn,
                      }
                    ),
                    n = r?.rebalancing,
                    a = n ? this.flattenRebalancing(n, e.symbol) : [],
                    s =
                      n?.prev_rebalancing_id ?? n?.prev_bebalancing_id ?? null;
                  (e.chunks = a.length ? [...e.chunks, a] : e.chunks),
                    (e.nextPrevRbId = s),
                    (e.isLoading = !1);
                } catch (t) {
                  (e.isLoading = !1),
                    (e.error =
                      t instanceof Error ? t.message : "Unknown error");
                }
              }
            }
            isSymbolLoading(e) {
              return this.chains[e]?.isLoading || !1;
            }
            async loadWatchedCubes() {
              try {
                let e = await (0, o.xueqiuFetch)(
                    ["portfolios"],
                    {},
                    { staleTime: c.PORTFOLIOS_STALE_TIME }
                  ),
                  t = e?.data?.stocks || [];
                (this.sortedWatchedCubes = t
                  .map((e) => ({
                    symbol: e.symbol,
                    watched: this.normalizeToMs(e.watched) || e.watched || 0,
                  }))
                  .sort((e, t) => e.watched - t.watched)),
                  (this.watchedCubes = new Set(
                    this.sortedWatchedCubes.map((e) => e.symbol)
                  ));
              } catch (e) {
                (this.watchedCubes = new Set()), (this.sortedWatchedCubes = []);
              }
            }
            async ensureHead(e) {
              !(e.chunks.length > 0) &&
                e &&
                e.symbol &&
                (!e.chunks || 0 === e.chunks.length) &&
                e.nextPrevRbId &&
                !this.isSymbolLoading(e.symbol) &&
                (await this.loadPrevForChain(e));
            }
            pickBestHead() {
              let e = null;
              for (let t of Object.values(this.chains)) {
                let r = t.chunks[0]?.[0];
                r &&
                  (!e || r.created_at > e.chunks[0]?.[0]?.created_at) &&
                  (e = t);
              }
              return e;
            }
            reset() {
              (this.hasNewMessages = !1),
                (this.imCubeInfoQueue = []),
                (this.chains = {}),
                (this.initialized = !1),
                (this.imUntilCursor = void 0),
                (this.watchedCubes = new Set()),
                (this.sortedWatchedCubes = []);
            }
            hasMoreData() {
              return (
                this.imCubeInfoQueue.length > 0 ||
                Object.values(this.chains).some((e) => {
                  let t = e.chunks.length > 0,
                    r = !!e.nextPrevRbId;
                  return t || r;
                })
              );
            }
            async refresh() {
              this.reset(), await this.init();
            }
            cleanup(e = 18e5) {
              Date.now();
              let t = [];
              for (let [e, r] of Object.entries(this.chains)) {
                let n = r.chunks.length > 0 || r.isLoading;
                n || this.watchedCubes.has(e) || t.push(e);
              }
              t.forEach((e) => {
                delete this.chains[e], delete this.symbolIsNew[e];
              });
            }
            getMemoryStats() {
              return {
                chainsCount: Object.keys(this.chains).length,
                watchedCubesCount: this.watchedCubes.size,
                queueLength: this.imCubeInfoQueue.length,
              };
            }
            async getCachedLatestRbId(e) {
              try {
                return await (0, a.localStorage).get(this.latestRbIdKey(e));
              } catch (r) {
                let t = f("getCachedLatestRbId");
                return t(r, { symbol: e }), null;
              }
            }
            async setCachedLatestRbId(e, t) {
              if (null !== t)
                try {
                  await (0, a.localStorage).set(this.latestRbIdKey(e), t);
                } catch (n) {
                  let r = f("setCachedLatestRbId");
                  r(n, { symbol: e, rbId: t });
                }
            }
            latestRbIdKey(e) {
              return `latest_rb_id:${e}`;
            }
            constructor() {
              (this.userId = ""),
                (this.hasNewMessages = !1),
                (this.imCubeInfoQueue = []),
                (this.symbolIsNew = {}),
                (this.watchedCubes = new Set()),
                (this.sortedWatchedCubes = []),
                (this.chains = {}),
                (this.initialized = !1);
            }
          }
          let p = new h();
        },
        {
          "~utils": "5a0s7",
          "~storage/keys": "6jPs1",
          "~/features/stock-list/latestRebalanceListUtils": "7WPtI",
          "~hooks/useXueqiuQuery": "d6ME5",
          "~services/query-client": "941l3",
          "@tanstack/query-core/build/legacy/utils": "i1o97",
          "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl",
        },
      ],
      "7WPtI": [
        function (e, t, r) {
          var n = e("@parcel/transformer-js/src/esmodule-helpers.js");
          function a(e) {
            if (!e) return null;
            try {
              let t = JSON.parse(e),
                r = t?.url;
              if (!r) return null;
              let n = r.match(/\/P\/(ZH\d+)/);
              return n && n[1] ? n[1] : null;
            } catch {
              return null;
            }
          }
          function s(e) {
            let t = [...(e || [])].sort(
                (e, t) => (t.timestamp || 0) - (e.timestamp || 0)
              ),
              r = [];
            for (let e of t) {
              if (!e?.view) continue;
              let t = a(e.view);
              t && r.push(t);
            }
            return r;
          }
          function i(e) {
            let t = [...(e || [])].sort(
                (e, t) => (t.timestamp || 0) - (e.timestamp || 0)
              ),
              r = [];
            for (let e of t) {
              if (!e?.view) continue;
              let t = a(e.view);
              t && r.push({ symbol: t, timestamp: e.timestamp || 0 });
            }
            return r;
          }
          function o(e, t) {
            try {
              let r = JSON.parse(e),
                n = r?.url,
                s = r?.title,
                i = r?.text;
              if (
                !n ||
                !s ||
                !i ||
                (!s.includes("\u65b0\u8c03\u4ed3") &&
                  !s.includes("\u8c03\u4ed3"))
              )
                return null;
              let o = a(e);
              if (!o) return null;
              let l = (function (e) {
                  let t;
                  let r = [],
                    n =
                      /(\u4e70\u5165|\u5356\u51fa)([^:\uff1a]+)[\uff1a:]\s*([\d.]+)%\s*\u2192\s*([\d.]+)%/g;
                  for (; null !== (t = n.exec(e)); ) {
                    let e;
                    let [, n, a, s, i] = t,
                      o = parseFloat(s),
                      l = parseFloat(i);
                    (e =
                      "\u4e70\u5165" === n
                        ? "buy"
                        : "\u5356\u51fa" === n
                        ? "sell"
                        : l > o
                        ? "buy"
                        : "sell"),
                      r.push({
                        stockName: a.trim(),
                        action: e,
                        fromWeight: o,
                        toWeight: l,
                      });
                  }
                  return r;
                })(i),
                u = i.includes("...");
              return {
                symbol: o,
                timestamp: t,
                title: s,
                actions: l,
                hasMoreActions: u,
                url: n,
              };
            } catch {
              return null;
            }
          }
          function l(e) {
            let t = Date.now() - 2592e6,
              r = [];
            for (let n of e) {
              if (!n?.view || !n?.timestamp) continue;
              let e = n.timestamp > 1e12 ? n.timestamp : 1e3 * n.timestamp;
              if (e < t) continue;
              let a = o(n.view, e);
              a && r.push(a);
            }
            return r.sort((e, t) => t.timestamp - e.timestamp);
          }
          n.defineInteropFlag(r),
            n.export(r, "extractSymbolFromMessageView", () => a),
            n.export(r, "extractCubeSymbolsFromMessages", () => s),
            n.export(r, "extractCubeInfoFromMessages", () => i),
            n.export(r, "parseRebalanceNotification", () => o),
            n.export(r, "extractRebalanceNotifications", () => l);
        },
        { "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl" },
      ],
      "6ASlS": [
        function (e, t, r) {
          var n = e("@parcel/transformer-js/src/esmodule-helpers.js");
          n.defineInteropFlag(r),
            n.export(r, "notificationService", () => m),
            n.export(r, "startNotificationService", () => y),
            n.export(r, "stopNotificationService", () => g),
            n.export(r, "getNotificationServiceStatus", () => v),
            n.export(r, "testNotificationService", () => b);
          var a = e("./auth-service"),
            s = e("../../features/stock-list/latestRebalanceListUtils"),
            i = e("../../hooks/useXueqiuQuery"),
            o = e("../../notification-util"),
            l = e("../handlers/cube-handlers"),
            u = e("./badge-service"),
            c = e("../utils/message-utils"),
            d = e("../storage"),
            f = e("../../storage/keys"),
            h = e("~services/query-client"),
            p = e("../utils");
          let m = new (class {
            async start() {
              if (!this.isRunning && !this.isStarting) {
                this.isStarting = !0;
                try {
                  let e = await (0, a.getXueqiuAuthInfo)();
                  if (!e.xueqiu_user_id || !e.xq_is_login) return;
                  (this.currentUserId = e.xueqiu_user_id),
                    this.generateRandomId(),
                    (this.isRunning = !0),
                    this.startNotificationLoop();
                } finally {
                  this.isStarting = !1;
                }
              }
            }
            stop() {
              (this.isRunning = !1),
                this.abortController &&
                  (this.abortController.abort(), (this.abortController = null));
            }
            generateRandomId() {
              this.randomId = Math.floor(1e7 * Math.random());
            }
            async checkUserIdChange() {
              let e = await (0, a.getXueqiuAuthInfo)();
              return e.xueqiu_user_id && e.xq_is_login
                ? e.xueqiu_user_id !== this.currentUserId &&
                    ((this.currentUserId = e.xueqiu_user_id),
                    this.generateRandomId(),
                    !0)
                : ((this.currentUserId = null), !0);
            }
            async startNotificationLoop() {
              for (; this.isRunning; )
                try {
                  let e = await this.checkUserIdChange();
                  if (
                    (e && this.abortController && this.abortController.abort(),
                    !this.currentUserId)
                  ) {
                    this.stop();
                    break;
                  }
                  let t = await this.isNotificationFeatureEnabled();
                  if (!t) {
                    this.stop();
                    break;
                  }
                  this.abortController = new AbortController();
                  let r = await this.makeNotificationRequest();
                  r &&
                    !r.error &&
                    Array.isArray(r.result) &&
                    (await this.handleNotificationResponse(r.result)),
                    await this.delay(1e3);
                } catch (e) {
                  "AbortError" === e.name ||
                    (console.error(
                      "NotificationService: \u8bf7\u6c42\u51fa\u9519:",
                      e
                    ),
                    await this.delay(5e3));
                }
            }
            async makeNotificationRequest() {
              if (!this.currentUserId) return null;
              let e = await this.isNotificationFeatureEnabled();
              if (!e) {
                this.stop();
                let e = Error("Notifications disabled");
                throw ((e.name = "AbortError"), e);
              }
              let t = `https://im.xueqiu.com/im-comet/v2/notifications/${this.randomId}/comet.json?user_id=${this.currentUserId}`;
              try {
                let e = await fetch(t, {
                  signal: this.abortController?.signal,
                  headers: {
                    Accept: "application/json",
                    "User-Agent":
                      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
                  },
                });
                if (!e.ok) throw Error(`HTTP ${e.status}: ${e.statusText}`);
                let r = await e.json();
                return r;
              } catch (e) {
                throw (
                  ("AbortError" !== e.name &&
                    console.error(
                      "NotificationService: \u8bf7\u6c42\u5931\u8d25:",
                      e
                    ),
                  e)
                );
              }
            }
            async handleNotificationResponse(e) {
              let t = [];
              for (let r of e)
                if ("DELIVER" === r.type && r.messages?.length > 0) {
                  let e = await (0, p.filterUnprocessedMessages)(r.messages);
                  if (0 === e.length) continue;
                  let n = (0, s.extractCubeSymbolsFromMessages)(e),
                    a = [],
                    i = new Set();
                  for (let e of n) i.has(e) || (i.add(e), a.push(e));
                  for (let r of (a.length > 0 &&
                    (await this.processRebalancingNotifications(a),
                    await (0, u.incrementRebalanceBadgeCount)(a.length),
                    await (0, c.triggerRebalanceListRefresh)()),
                  e))
                    r.messageId && t.push(r.messageId);
                }
              t.length > 0 &&
                (await this.sendNotificationReceipts(t),
                await (0, p.addProcessedMessageIds)(t));
            }
            async sendNotificationReceipts(e) {
              try {
                let t = await fetch(
                  `https://im.xueqiu.com/im-comet/v2/notifications/${this.randomId}/receipts.json?user_id=${this.currentUserId}`,
                  {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(e),
                  }
                );
                t.ok ||
                  console.error(
                    "NotificationService: \u901a\u77e5\u56de\u6267\u53d1\u9001\u5931\u8d25:",
                    t.status,
                    t.statusText
                  );
              } catch (e) {
                console.error(
                  "NotificationService: \u53d1\u9001\u901a\u77e5\u56de\u6267\u65f6\u51fa\u9519:",
                  e
                );
              }
            }
            async processRebalancingNotifications(e) {
              for (let t of e)
                try {
                  let e = await (0, h.queryClient).fetchQuery({
                    queryKey: [
                      "cube_rebalancing_history",
                      { cube_symbol: t, count: 20, page: 1 },
                    ],
                    queryFn: () =>
                      (0, l.cubeHandlers).cube_rebalancing_history({
                        cube_symbol: t,
                        count: 20,
                        page: 1,
                      }),
                  });
                  if (e?.list?.length > 0) {
                    this.precacheRebalancingDetails(e.list, t);
                    let r = e.list[0];
                    await this.sendRebalancingNotification(r, t);
                  }
                } catch (e) {
                  console.error(
                    `NotificationService: \u5904\u7406\u7ec4\u5408 ${t} \u8c03\u4ed3\u4fe1\u606f\u5931\u8d25:`,
                    e
                  );
                }
            }
            precacheRebalancingDetails(e, t) {
              e.forEach((e) => {
                let r = e?.id;
                r &&
                  (0, i.setXueqiuQueryData)(
                    ["rebalancing_show_origin", { rb_id: r, cube_symbol: t }],
                    { rebalancing: e }
                  );
              });
            }
            async sendRebalancingNotification(e, t) {
              try {
                let r = await (0, l.cubeHandlers).cube_show({ cube_symbol: t }),
                  n = r?.name || "\u672a\u77e5\u7ec4\u5408";
                if (e?.rebalancing_histories?.length > 0)
                  for (let t of e.rebalancing_histories) {
                    let r = t.prev_weight || 0,
                      a = t.target_weight || 0,
                      s = {
                        portfolioName: n,
                        stockName: t.stock_name || "\u672a\u77e5\u80a1\u7968",
                        stockSymbol: t.stock_symbol || "",
                        action: a > r ? "buy" : "sell",
                        shares: 0,
                        beforePercentage: r,
                        afterPercentage: a,
                        currentPrice: t.price || 0,
                        priceChange: 0,
                        priceChangePercent: 0,
                        time: new Date(
                          e.created_at || Date.now()
                        ).toISOString(),
                      };
                    await (0, o.showRebalancingNotification)(s),
                      e.rebalancing_histories.length > 1 &&
                        (await this.delay(500));
                  }
              } catch (e) {
                console.error(
                  "NotificationService: \u53d1\u9001\u8c03\u4ed3\u901a\u77e5\u5931\u8d25:",
                  e
                );
              }
            }
            delay(e) {
              return new Promise((t) => setTimeout(t, e));
            }
            async isNotificationFeatureEnabled() {
              try {
                let e = await (0, d.syncStorage).get(
                    f.StorageKeys.GENERAL_SETTINGS
                  ),
                  t = !!e?.dynamicIcon,
                  r = await (0, d.syncStorage).get("systemNotification");
                return !!(t || r);
              } catch (e) {
                return (
                  console.warn(
                    "NotificationService: \u8bfb\u53d6\u901a\u77e5\u76f8\u5173\u8bbe\u7f6e\u5931\u8d25\uff0c\u6309\u5173\u95ed\u5904\u7406",
                    e
                  ),
                  !1
                );
              }
            }
            isServiceRunning() {
              return this.isRunning;
            }
            getCurrentUserId() {
              return this.currentUserId;
            }
            constructor() {
              (this.isRunning = !1),
                (this.currentUserId = null),
                (this.randomId = 0),
                (this.abortController = null),
                (this.isStarting = !1);
            }
          })();
          function y() {
            m.start();
          }
          function g() {
            m.stop();
          }
          function v() {
            return {
              isRunning: m.isServiceRunning(),
              currentUserId: m.getCurrentUserId(),
            };
          }
          async function b() {
            let e = {
              portfolioName: "\u6d4b\u8bd5\u7ec4\u5408",
              stockName: "\u6d4b\u8bd5\u80a1\u7968",
              stockSymbol: "000001",
              action: "buy",
              shares: 1e3,
              beforePercentage: 14.8,
              afterPercentage: 25.2,
              currentPrice: 12.5,
              priceChange: 0.25,
              priceChangePercent: 2.04,
              time: new Date().toISOString(),
            };
            try {
              await (0, o.showRebalancingNotification)(e, void 0, !0);
            } catch (e) {
              console.error(
                "NotificationService: \u6d4b\u8bd5\u901a\u77e5\u53d1\u9001\u5931\u8d25:",
                e
              );
            }
          }
        },
        {
          "./auth-service": "l8ipt",
          "../../features/stock-list/latestRebalanceListUtils": "7WPtI",
          "../../hooks/useXueqiuQuery": "d6ME5",
          "../../notification-util": "f4xcO",
          "../handlers/cube-handlers": "kJyQa",
          "./badge-service": "bzf26",
          "../utils/message-utils": "6hNkT",
          "../storage": "d5Ogk",
          "../../storage/keys": "6jPs1",
          "~services/query-client": "941l3",
          "../utils": "ewyVk",
          "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl",
        },
      ],
      f4xcO: [
        function (e, t, r) {
          var n = e("@parcel/transformer-js/src/esmodule-helpers.js");
          n.defineInteropFlag(r),
            n.export(r, "generateNotificationContent", () => i),
            n.export(r, "showRebalancingNotification", () => o),
            n.export(r, "checkNotificationPermission", () => l),
            n.export(r, "requestNotificationPermission", () => u);
          var a = e("~utils"),
            s = e("sonner");
          function i(e, t) {
            let r = "buy" === t.action ? "\u4e70\u5165" : "\u5356\u51fa";
            t.priceChange, t.priceChangePercent.toFixed(2);
            let n = new Date(t.time),
              a = n.getFullYear(),
              s = (n.getMonth() + 1).toString().padStart(2, "0"),
              i = n.getDate().toString().padStart(2, "0"),
              o = n.getHours().toString().padStart(2, "0"),
              l = n.getMinutes().toString().padStart(2, "0"),
              u = `${a}-${s}-${i} ${o}:${l}`;
            switch (e) {
              case "simple":
                return { title: "", message: `${t.portfolioName}` };
              case "basic":
              default:
                return {
                  title: "",
                  message: `${t.portfolioName} ${r} ${t.stockName}`,
                };
              case "detailed":
                return {
                  title: "",
                  message: `${t.portfolioName} ${u}
${r} ${t.stockName}(${t.stockSymbol})
${t.beforePercentage.toFixed(1)}% \u2192 ${t.afterPercentage.toFixed(1)}%`,
                };
              case "comprehensive":
                return {
                  title: "",
                  message: `${t.portfolioName} ${u}
${r} ${t.stockName}(${t.stockSymbol})
${t.beforePercentage.toFixed(1)}% \u2192 ${t.afterPercentage.toFixed(1)}%
\u53c2\u8003\u6210\u4ea4\u4ef7 ${t.currentPrice.toFixed(2)}`,
                };
            }
          }
          async function o(e, t, r) {
            try {
              let n = await (0, a.syncStorage).get("systemNotification");
              if (!n) {
                r &&
                  (0, s.toast).warning(
                    "\u8c03\u4ed3\u901a\u77e5\u5df2\u5173\u95ed\uff0c\u8df3\u8fc7\u901a\u77e5\u663e\u793a"
                  );
                return;
              }
              let o = await l();
              if (!o) {
                r &&
                  (0, s.toast).warning(
                    "\u901a\u77e5\u6743\u9650\u672a\u5f00\u542f\uff0c\u8df3\u8fc7\u901a\u77e5\u663e\u793a"
                  );
                return;
              }
              if (!t) {
                let e = await (0, a.syncStorage).get("notificationStyle");
                t = e || "basic";
              }
              let { title: u, message: c } = i(t, e),
                d = `rebalancing_${Date.now()}_${Math.random()
                  .toString(36)
                  .substr(2, 9)}`;
              await chrome.notifications.create(d, {
                type: "basic",
                iconUrl:
                  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAAC0lEQVQIHWNgAAIAAAUAAY27m/MAAAAASUVORK5CYII=",
                title: u,
                message: c,
                priority: 1,
                requireInteraction: !1,
              }),
                setTimeout(() => {
                  chrome.notifications.clear(d, () => {
                    chrome.runtime.lastError &&
                      console.error(
                        "\u6e05\u9664\u901a\u77e5\u5931\u8d25:",
                        chrome.runtime.lastError
                      );
                  });
                }, 5e3);
            } catch (e) {
              console.error(
                "\u663e\u793a\u8c03\u4ed3\u901a\u77e5\u65f6\u51fa\u9519:",
                e
              );
            }
          }
          async function l() {
            try {
              let e = await chrome.permissions.contains({
                permissions: ["notifications"],
              });
              return e;
            } catch (e) {
              return (
                console.error(
                  "\u68c0\u67e5\u901a\u77e5\u6743\u9650\u65f6\u51fa\u9519:",
                  e
                ),
                !1
              );
            }
          }
          async function u() {
            try {
              let e = await chrome.permissions.request({
                permissions: ["notifications"],
              });
              return e;
            } catch (e) {
              return (
                console.error(
                  "\u8bf7\u6c42\u901a\u77e5\u6743\u9650\u65f6\u51fa\u9519:",
                  e
                ),
                !1
              );
            }
          }
        },
        {
          "~utils": "5a0s7",
          sonner: "6s4nX",
          "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl",
        },
      ],
      "6s4nX": [
        function (e, t, r) {
          Object.defineProperty(r, "__esModule", { value: !0 });
          var n = e("cef29c59dfb422a4"),
            a = e("5a16f0aa1b112290");
          function s(e) {
            return e && e.__esModule ? e : { default: e };
          }
          var i = s(n),
            o = s(a);
          let l = (e) => {
              switch (e) {
                case "success":
                  return d;
                case "info":
                  return h;
                case "warning":
                  return f;
                case "error":
                  return p;
                default:
                  return null;
              }
            },
            u = Array(12).fill(0),
            c = ({ visible: e, className: t }) =>
              i.default.createElement(
                "div",
                {
                  className: ["sonner-loading-wrapper", t]
                    .filter(Boolean)
                    .join(" "),
                  "data-visible": e,
                },
                i.default.createElement(
                  "div",
                  { className: "sonner-spinner" },
                  u.map((e, t) =>
                    i.default.createElement("div", {
                      className: "sonner-loading-bar",
                      key: `spinner-bar-${t}`,
                    })
                  )
                )
              ),
            d = i.default.createElement(
              "svg",
              {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 20 20",
                fill: "currentColor",
                height: "20",
                width: "20",
              },
              i.default.createElement("path", {
                fillRule: "evenodd",
                d: "M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z",
                clipRule: "evenodd",
              })
            ),
            f = i.default.createElement(
              "svg",
              {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                height: "20",
                width: "20",
              },
              i.default.createElement("path", {
                fillRule: "evenodd",
                d: "M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z",
                clipRule: "evenodd",
              })
            ),
            h = i.default.createElement(
              "svg",
              {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 20 20",
                fill: "currentColor",
                height: "20",
                width: "20",
              },
              i.default.createElement("path", {
                fillRule: "evenodd",
                d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z",
                clipRule: "evenodd",
              })
            ),
            p = i.default.createElement(
              "svg",
              {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 20 20",
                fill: "currentColor",
                height: "20",
                width: "20",
              },
              i.default.createElement("path", {
                fillRule: "evenodd",
                d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z",
                clipRule: "evenodd",
              })
            ),
            m = i.default.createElement(
              "svg",
              {
                xmlns: "http://www.w3.org/2000/svg",
                width: "12",
                height: "12",
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "1.5",
                strokeLinecap: "round",
                strokeLinejoin: "round",
              },
              i.default.createElement("line", {
                x1: "18",
                y1: "6",
                x2: "6",
                y2: "18",
              }),
              i.default.createElement("line", {
                x1: "6",
                y1: "6",
                x2: "18",
                y2: "18",
              })
            ),
            y = () => {
              let [e, t] = i.default.useState(document.hidden);
              return (
                i.default.useEffect(() => {
                  let e = () => {
                    t(document.hidden);
                  };
                  return (
                    document.addEventListener("visibilitychange", e),
                    () => window.removeEventListener("visibilitychange", e)
                  );
                }, []),
                e
              );
            },
            g = 1,
            v = new (class {
              constructor() {
                (this.subscribe = (e) => (
                  this.subscribers.push(e),
                  () => {
                    let t = this.subscribers.indexOf(e);
                    this.subscribers.splice(t, 1);
                  }
                )),
                  (this.publish = (e) => {
                    this.subscribers.forEach((t) => t(e));
                  }),
                  (this.addToast = (e) => {
                    this.publish(e), (this.toasts = [...this.toasts, e]);
                  }),
                  (this.create = (e) => {
                    var t;
                    let { message: r, ...n } = e,
                      a =
                        "number" == typeof (null == e ? void 0 : e.id) ||
                        (null == (t = e.id) ? void 0 : t.length) > 0
                          ? e.id
                          : g++,
                      s = this.toasts.find((e) => e.id === a),
                      i = void 0 === e.dismissible || e.dismissible;
                    return (
                      this.dismissedToasts.has(a) &&
                        this.dismissedToasts.delete(a),
                      s
                        ? (this.toasts = this.toasts.map((t) =>
                            t.id === a
                              ? (this.publish({ ...t, ...e, id: a, title: r }),
                                { ...t, ...e, id: a, dismissible: i, title: r })
                              : t
                          ))
                        : this.addToast({
                            title: r,
                            ...n,
                            dismissible: i,
                            id: a,
                          }),
                      a
                    );
                  }),
                  (this.dismiss = (e) => (
                    e
                      ? (this.dismissedToasts.add(e),
                        requestAnimationFrame(() =>
                          this.subscribers.forEach((t) =>
                            t({ id: e, dismiss: !0 })
                          )
                        ))
                      : this.toasts.forEach((e) => {
                          this.subscribers.forEach((t) =>
                            t({ id: e.id, dismiss: !0 })
                          );
                        }),
                    e
                  )),
                  (this.message = (e, t) => this.create({ ...t, message: e })),
                  (this.error = (e, t) =>
                    this.create({ ...t, message: e, type: "error" })),
                  (this.success = (e, t) =>
                    this.create({ ...t, type: "success", message: e })),
                  (this.info = (e, t) =>
                    this.create({ ...t, type: "info", message: e })),
                  (this.warning = (e, t) =>
                    this.create({ ...t, type: "warning", message: e })),
                  (this.loading = (e, t) =>
                    this.create({ ...t, type: "loading", message: e })),
                  (this.promise = (e, t) => {
                    let r, n;
                    if (!t) return;
                    void 0 !== t.loading &&
                      (n = this.create({
                        ...t,
                        promise: e,
                        type: "loading",
                        message: t.loading,
                        description:
                          "function" != typeof t.description
                            ? t.description
                            : void 0,
                      }));
                    let a = Promise.resolve(e instanceof Function ? e() : e),
                      s = void 0 !== n,
                      o = a
                        .then(async (e) => {
                          r = ["resolve", e];
                          let a = i.default.isValidElement(e);
                          if (a)
                            (s = !1),
                              this.create({
                                id: n,
                                type: "default",
                                message: e,
                              });
                          else if (b(e) && !e.ok) {
                            s = !1;
                            let r =
                                "function" == typeof t.error
                                  ? await t.error(
                                      `HTTP error! status: ${e.status}`
                                    )
                                  : t.error,
                              a =
                                "function" == typeof t.description
                                  ? await t.description(
                                      `HTTP error! status: ${e.status}`
                                    )
                                  : t.description,
                              o =
                                "object" == typeof r &&
                                !i.default.isValidElement(r),
                              l = o ? r : { message: r };
                            this.create({
                              id: n,
                              type: "error",
                              description: a,
                              ...l,
                            });
                          } else if (e instanceof Error) {
                            s = !1;
                            let r =
                                "function" == typeof t.error
                                  ? await t.error(e)
                                  : t.error,
                              a =
                                "function" == typeof t.description
                                  ? await t.description(e)
                                  : t.description,
                              o =
                                "object" == typeof r &&
                                !i.default.isValidElement(r),
                              l = o ? r : { message: r };
                            this.create({
                              id: n,
                              type: "error",
                              description: a,
                              ...l,
                            });
                          } else if (void 0 !== t.success) {
                            s = !1;
                            let r =
                                "function" == typeof t.success
                                  ? await t.success(e)
                                  : t.success,
                              a =
                                "function" == typeof t.description
                                  ? await t.description(e)
                                  : t.description,
                              o =
                                "object" == typeof r &&
                                !i.default.isValidElement(r),
                              l = o ? r : { message: r };
                            this.create({
                              id: n,
                              type: "success",
                              description: a,
                              ...l,
                            });
                          }
                        })
                        .catch(async (e) => {
                          if (((r = ["reject", e]), void 0 !== t.error)) {
                            s = !1;
                            let r =
                                "function" == typeof t.error
                                  ? await t.error(e)
                                  : t.error,
                              a =
                                "function" == typeof t.description
                                  ? await t.description(e)
                                  : t.description,
                              o =
                                "object" == typeof r &&
                                !i.default.isValidElement(r),
                              l = o ? r : { message: r };
                            this.create({
                              id: n,
                              type: "error",
                              description: a,
                              ...l,
                            });
                          }
                        })
                        .finally(() => {
                          s && (this.dismiss(n), (n = void 0)),
                            null == t.finally || t.finally.call(t);
                        }),
                      l = () =>
                        new Promise((e, t) =>
                          o
                            .then(() => ("reject" === r[0] ? t(r[1]) : e(r[1])))
                            .catch(t)
                        );
                    return "string" != typeof n && "number" != typeof n
                      ? { unwrap: l }
                      : Object.assign(n, { unwrap: l });
                  }),
                  (this.custom = (e, t) => {
                    let r = (null == t ? void 0 : t.id) || g++;
                    return this.create({ jsx: e(r), id: r, ...t }), r;
                  }),
                  (this.getActiveToasts = () =>
                    this.toasts.filter((e) => !this.dismissedToasts.has(e.id))),
                  (this.subscribers = []),
                  (this.toasts = []),
                  (this.dismissedToasts = new Set());
              }
            })(),
            b = (e) =>
              e &&
              "object" == typeof e &&
              "ok" in e &&
              "boolean" == typeof e.ok &&
              "status" in e &&
              "number" == typeof e.status,
            _ = Object.assign(
              (e, t) => {
                let r = (null == t ? void 0 : t.id) || g++;
                return v.addToast({ title: e, ...t, id: r }), r;
              },
              {
                success: v.success,
                info: v.info,
                warning: v.warning,
                error: v.error,
                custom: v.custom,
                message: v.message,
                promise: v.promise,
                dismiss: v.dismiss,
                loading: v.loading,
              },
              {
                getHistory: () => v.toasts,
                getToasts: () => v.getActiveToasts(),
              }
            );
          function w(e) {
            return void 0 !== e.label;
          }
          function x(...e) {
            return e.filter(Boolean).join(" ");
          }
          !(function (e) {
            if (!e || "undefined" == typeof document) return;
            let t = document.head || document.getElementsByTagName("head")[0],
              r = document.createElement("style");
            (r.type = "text/css"),
              t.appendChild(r),
              r.styleSheet
                ? (r.styleSheet.cssText = e)
                : r.appendChild(document.createTextNode(e));
          })(
            "[data-sonner-toaster][dir=ltr],html[dir=ltr]{--toast-icon-margin-start:-3px;--toast-icon-margin-end:4px;--toast-svg-margin-start:-1px;--toast-svg-margin-end:0px;--toast-button-margin-start:auto;--toast-button-margin-end:0;--toast-close-button-start:0;--toast-close-button-end:unset;--toast-close-button-transform:translate(-35%, -35%)}[data-sonner-toaster][dir=rtl],html[dir=rtl]{--toast-icon-margin-start:4px;--toast-icon-margin-end:-3px;--toast-svg-margin-start:0px;--toast-svg-margin-end:-1px;--toast-button-margin-start:0;--toast-button-margin-end:auto;--toast-close-button-start:unset;--toast-close-button-end:0;--toast-close-button-transform:translate(35%, -35%)}[data-sonner-toaster]{position:fixed;width:var(--width);font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;--gray1:hsl(0, 0%, 99%);--gray2:hsl(0, 0%, 97.3%);--gray3:hsl(0, 0%, 95.1%);--gray4:hsl(0, 0%, 93%);--gray5:hsl(0, 0%, 90.9%);--gray6:hsl(0, 0%, 88.7%);--gray7:hsl(0, 0%, 85.8%);--gray8:hsl(0, 0%, 78%);--gray9:hsl(0, 0%, 56.1%);--gray10:hsl(0, 0%, 52.3%);--gray11:hsl(0, 0%, 43.5%);--gray12:hsl(0, 0%, 9%);--border-radius:8px;box-sizing:border-box;padding:0;margin:0;list-style:none;outline:0;z-index:999999999;transition:transform .4s ease}@media (hover:none) and (pointer:coarse){[data-sonner-toaster][data-lifted=true]{transform:none}}[data-sonner-toaster][data-x-position=right]{right:var(--offset-right)}[data-sonner-toaster][data-x-position=left]{left:var(--offset-left)}[data-sonner-toaster][data-x-position=center]{left:50%;transform:translateX(-50%)}[data-sonner-toaster][data-y-position=top]{top:var(--offset-top)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--offset-bottom)}[data-sonner-toast]{--y:translateY(100%);--lift-amount:calc(var(--lift) * var(--gap));z-index:var(--z-index);position:absolute;opacity:0;transform:var(--y);touch-action:none;transition:transform .4s,opacity .4s,height .4s,box-shadow .2s;box-sizing:border-box;outline:0;overflow-wrap:anywhere}[data-sonner-toast][data-styled=true]{padding:16px;background:var(--normal-bg);border:1px solid var(--normal-border);color:var(--normal-text);border-radius:var(--border-radius);box-shadow:0 4px 12px rgba(0,0,0,.1);width:var(--width);font-size:13px;display:flex;align-items:center;gap:6px}[data-sonner-toast]:focus-visible{box-shadow:0 4px 12px rgba(0,0,0,.1),0 0 0 2px rgba(0,0,0,.2)}[data-sonner-toast][data-y-position=top]{top:0;--y:translateY(-100%);--lift:1;--lift-amount:calc(1 * var(--gap))}[data-sonner-toast][data-y-position=bottom]{bottom:0;--y:translateY(100%);--lift:-1;--lift-amount:calc(var(--lift) * var(--gap))}[data-sonner-toast][data-styled=true] [data-description]{font-weight:400;line-height:1.4;color:#3f3f3f}[data-rich-colors=true][data-sonner-toast][data-styled=true] [data-description]{color:inherit}[data-sonner-toaster][data-sonner-theme=dark] [data-description]{color:#e8e8e8}[data-sonner-toast][data-styled=true] [data-title]{font-weight:500;line-height:1.5;color:inherit}[data-sonner-toast][data-styled=true] [data-icon]{display:flex;height:16px;width:16px;position:relative;justify-content:flex-start;align-items:center;flex-shrink:0;margin-left:var(--toast-icon-margin-start);margin-right:var(--toast-icon-margin-end)}[data-sonner-toast][data-promise=true] [data-icon]>svg{opacity:0;transform:scale(.8);transform-origin:center;animation:sonner-fade-in .3s ease forwards}[data-sonner-toast][data-styled=true] [data-icon]>*{flex-shrink:0}[data-sonner-toast][data-styled=true] [data-icon] svg{margin-left:var(--toast-svg-margin-start);margin-right:var(--toast-svg-margin-end)}[data-sonner-toast][data-styled=true] [data-content]{display:flex;flex-direction:column;gap:2px}[data-sonner-toast][data-styled=true] [data-button]{border-radius:4px;padding-left:8px;padding-right:8px;height:24px;font-size:12px;color:var(--normal-bg);background:var(--normal-text);margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end);border:none;font-weight:500;cursor:pointer;outline:0;display:flex;align-items:center;flex-shrink:0;transition:opacity .4s,box-shadow .2s}[data-sonner-toast][data-styled=true] [data-button]:focus-visible{box-shadow:0 0 0 2px rgba(0,0,0,.4)}[data-sonner-toast][data-styled=true] [data-button]:first-of-type{margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end)}[data-sonner-toast][data-styled=true] [data-cancel]{color:var(--normal-text);background:rgba(0,0,0,.08)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast][data-styled=true] [data-cancel]{background:rgba(255,255,255,.3)}[data-sonner-toast][data-styled=true] [data-close-button]{position:absolute;left:var(--toast-close-button-start);right:var(--toast-close-button-end);top:0;height:20px;width:20px;display:flex;justify-content:center;align-items:center;padding:0;color:var(--gray12);background:var(--normal-bg);border:1px solid var(--gray4);transform:var(--toast-close-button-transform);border-radius:50%;cursor:pointer;z-index:1;transition:opacity .1s,background .2s,border-color .2s}[data-sonner-toast][data-styled=true] [data-close-button]:focus-visible{box-shadow:0 4px 12px rgba(0,0,0,.1),0 0 0 2px rgba(0,0,0,.2)}[data-sonner-toast][data-styled=true] [data-disabled=true]{cursor:not-allowed}[data-sonner-toast][data-styled=true]:hover [data-close-button]:hover{background:var(--gray2);border-color:var(--gray5)}[data-sonner-toast][data-swiping=true]::before{content:'';position:absolute;left:-100%;right:-100%;height:100%;z-index:-1}[data-sonner-toast][data-y-position=top][data-swiping=true]::before{bottom:50%;transform:scaleY(3) translateY(50%)}[data-sonner-toast][data-y-position=bottom][data-swiping=true]::before{top:50%;transform:scaleY(3) translateY(-50%)}[data-sonner-toast][data-swiping=false][data-removed=true]::before{content:'';position:absolute;inset:0;transform:scaleY(2)}[data-sonner-toast][data-expanded=true]::after{content:'';position:absolute;left:0;height:calc(var(--gap) + 1px);bottom:100%;width:100%}[data-sonner-toast][data-mounted=true]{--y:translateY(0);opacity:1}[data-sonner-toast][data-expanded=false][data-front=false]{--scale:var(--toasts-before) * 0.05 + 1;--y:translateY(calc(var(--lift-amount) * var(--toasts-before))) scale(calc(-1 * var(--scale)));height:var(--front-toast-height)}[data-sonner-toast]>*{transition:opacity .4s}[data-sonner-toast][data-x-position=right]{right:0}[data-sonner-toast][data-x-position=left]{left:0}[data-sonner-toast][data-expanded=false][data-front=false][data-styled=true]>*{opacity:0}[data-sonner-toast][data-visible=false]{opacity:0;pointer-events:none}[data-sonner-toast][data-mounted=true][data-expanded=true]{--y:translateY(calc(var(--lift) * var(--offset)));height:var(--initial-height)}[data-sonner-toast][data-removed=true][data-front=true][data-swipe-out=false]{--y:translateY(calc(var(--lift) * -100%));opacity:0}[data-sonner-toast][data-removed=true][data-front=false][data-swipe-out=false][data-expanded=true]{--y:translateY(calc(var(--lift) * var(--offset) + var(--lift) * -100%));opacity:0}[data-sonner-toast][data-removed=true][data-front=false][data-swipe-out=false][data-expanded=false]{--y:translateY(40%);opacity:0;transition:transform .5s,opacity .2s}[data-sonner-toast][data-removed=true][data-front=false]::before{height:calc(var(--initial-height) + 20%)}[data-sonner-toast][data-swiping=true]{transform:var(--y) translateY(var(--swipe-amount-y,0)) translateX(var(--swipe-amount-x,0));transition:none}[data-sonner-toast][data-swiped=true]{user-select:none}[data-sonner-toast][data-swipe-out=true][data-y-position=bottom],[data-sonner-toast][data-swipe-out=true][data-y-position=top]{animation-duration:.2s;animation-timing-function:ease-out;animation-fill-mode:forwards}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=left]{animation-name:swipe-out-left}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=right]{animation-name:swipe-out-right}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=up]{animation-name:swipe-out-up}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=down]{animation-name:swipe-out-down}@keyframes swipe-out-left{from{transform:var(--y) translateX(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translateX(calc(var(--swipe-amount-x) - 100%));opacity:0}}@keyframes swipe-out-right{from{transform:var(--y) translateX(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translateX(calc(var(--swipe-amount-x) + 100%));opacity:0}}@keyframes swipe-out-up{from{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) - 100%));opacity:0}}@keyframes swipe-out-down{from{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) + 100%));opacity:0}}@media (max-width:600px){[data-sonner-toaster]{position:fixed;right:var(--mobile-offset-right);left:var(--mobile-offset-left);width:100%}[data-sonner-toaster][dir=rtl]{left:calc(var(--mobile-offset-left) * -1)}[data-sonner-toaster] [data-sonner-toast]{left:0;right:0;width:calc(100% - var(--mobile-offset-left) * 2)}[data-sonner-toaster][data-x-position=left]{left:var(--mobile-offset-left)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--mobile-offset-bottom)}[data-sonner-toaster][data-y-position=top]{top:var(--mobile-offset-top)}[data-sonner-toaster][data-x-position=center]{left:var(--mobile-offset-left);right:var(--mobile-offset-right);transform:none}}[data-sonner-toaster][data-sonner-theme=light]{--normal-bg:#fff;--normal-border:var(--gray4);--normal-text:var(--gray12);--success-bg:hsl(143, 85%, 96%);--success-border:hsl(145, 92%, 87%);--success-text:hsl(140, 100%, 27%);--info-bg:hsl(208, 100%, 97%);--info-border:hsl(221, 91%, 93%);--info-text:hsl(210, 92%, 45%);--warning-bg:hsl(49, 100%, 97%);--warning-border:hsl(49, 91%, 84%);--warning-text:hsl(31, 92%, 45%);--error-bg:hsl(359, 100%, 97%);--error-border:hsl(359, 100%, 94%);--error-text:hsl(360, 100%, 45%)}[data-sonner-toaster][data-sonner-theme=light] [data-sonner-toast][data-invert=true]{--normal-bg:#000;--normal-border:hsl(0, 0%, 20%);--normal-text:var(--gray1)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast][data-invert=true]{--normal-bg:#fff;--normal-border:var(--gray3);--normal-text:var(--gray12)}[data-sonner-toaster][data-sonner-theme=dark]{--normal-bg:#000;--normal-bg-hover:hsl(0, 0%, 12%);--normal-border:hsl(0, 0%, 20%);--normal-border-hover:hsl(0, 0%, 25%);--normal-text:var(--gray1);--success-bg:hsl(150, 100%, 6%);--success-border:hsl(147, 100%, 12%);--success-text:hsl(150, 86%, 65%);--info-bg:hsl(215, 100%, 6%);--info-border:hsl(223, 43%, 17%);--info-text:hsl(216, 87%, 65%);--warning-bg:hsl(64, 100%, 6%);--warning-border:hsl(60, 100%, 9%);--warning-text:hsl(46, 87%, 65%);--error-bg:hsl(358, 76%, 10%);--error-border:hsl(357, 89%, 16%);--error-text:hsl(358, 100%, 81%)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast] [data-close-button]{background:var(--normal-bg);border-color:var(--normal-border);color:var(--normal-text)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast] [data-close-button]:hover{background:var(--normal-bg-hover);border-color:var(--normal-border-hover)}[data-rich-colors=true][data-sonner-toast][data-type=success]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=success] [data-close-button]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=info]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=info] [data-close-button]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning] [data-close-button]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=error]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}[data-rich-colors=true][data-sonner-toast][data-type=error] [data-close-button]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}.sonner-loading-wrapper{--size:16px;height:var(--size);width:var(--size);position:absolute;inset:0;z-index:10}.sonner-loading-wrapper[data-visible=false]{transform-origin:center;animation:sonner-fade-out .2s ease forwards}.sonner-spinner{position:relative;top:50%;left:50%;height:var(--size);width:var(--size)}.sonner-loading-bar{animation:sonner-spin 1.2s linear infinite;background:var(--gray11);border-radius:6px;height:8%;left:-10%;position:absolute;top:-3.9%;width:24%}.sonner-loading-bar:first-child{animation-delay:-1.2s;transform:rotate(.0001deg) translate(146%)}.sonner-loading-bar:nth-child(2){animation-delay:-1.1s;transform:rotate(30deg) translate(146%)}.sonner-loading-bar:nth-child(3){animation-delay:-1s;transform:rotate(60deg) translate(146%)}.sonner-loading-bar:nth-child(4){animation-delay:-.9s;transform:rotate(90deg) translate(146%)}.sonner-loading-bar:nth-child(5){animation-delay:-.8s;transform:rotate(120deg) translate(146%)}.sonner-loading-bar:nth-child(6){animation-delay:-.7s;transform:rotate(150deg) translate(146%)}.sonner-loading-bar:nth-child(7){animation-delay:-.6s;transform:rotate(180deg) translate(146%)}.sonner-loading-bar:nth-child(8){animation-delay:-.5s;transform:rotate(210deg) translate(146%)}.sonner-loading-bar:nth-child(9){animation-delay:-.4s;transform:rotate(240deg) translate(146%)}.sonner-loading-bar:nth-child(10){animation-delay:-.3s;transform:rotate(270deg) translate(146%)}.sonner-loading-bar:nth-child(11){animation-delay:-.2s;transform:rotate(300deg) translate(146%)}.sonner-loading-bar:nth-child(12){animation-delay:-.1s;transform:rotate(330deg) translate(146%)}@keyframes sonner-fade-in{0%{opacity:0;transform:scale(.8)}100%{opacity:1;transform:scale(1)}}@keyframes sonner-fade-out{0%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(.8)}}@keyframes sonner-spin{0%{opacity:1}100%{opacity:.15}}@media (prefers-reduced-motion){.sonner-loading-bar,[data-sonner-toast],[data-sonner-toast]>*{transition:none!important;animation:none!important}}.sonner-loader{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);transform-origin:center;transition:opacity .2s,transform .2s}.sonner-loader[data-visible=false]{opacity:0;transform:scale(.8) translate(-50%,-50%)}"
          );
          let S = (e) => {
            var t, r, n, a, s, o, u, d, f, h, p, g, v;
            let {
                invert: b,
                toast: _,
                unstyled: S,
                interacting: k,
                setHeights: E,
                visibleToasts: j,
                heights: C,
                index: M,
                toasts: T,
                expanded: I,
                removeToast: P,
                defaultRichColors: R,
                closeButton: N,
                style: A,
                cancelButtonStyle: O,
                actionButtonStyle: G,
                className: F = "",
                descriptionClassName: L = "",
                duration: U,
                position: q,
                gap: D,
                expandByDefault: Q,
                classNames: z,
                icons: $,
                closeButtonAriaLabel: B = "Close toast",
              } = e,
              [H, K] = i.default.useState(null),
              [W, X] = i.default.useState(null),
              [V, Y] = i.default.useState(!1),
              [J, Z] = i.default.useState(!1),
              [ee, et] = i.default.useState(!1),
              [er, en] = i.default.useState(!1),
              [ea, es] = i.default.useState(!1),
              [ei, eo] = i.default.useState(0),
              [el, eu] = i.default.useState(0),
              ec = i.default.useRef(_.duration || U || 4e3),
              ed = i.default.useRef(null),
              ef = i.default.useRef(null),
              eh = 0 === M,
              ep = M + 1 <= j,
              em = _.type,
              ey = !1 !== _.dismissible,
              eg = _.className || "",
              ev = _.descriptionClassName || "",
              eb = i.default.useMemo(
                () => C.findIndex((e) => e.toastId === _.id) || 0,
                [C, _.id]
              ),
              e_ = i.default.useMemo(() => {
                var e;
                return null != (e = _.closeButton) ? e : N;
              }, [_.closeButton, N]),
              ew = i.default.useMemo(
                () => _.duration || U || 4e3,
                [_.duration, U]
              ),
              ex = i.default.useRef(0),
              eS = i.default.useRef(0),
              ek = i.default.useRef(0),
              eE = i.default.useRef(null),
              [ej, eC] = q.split("-"),
              eM = i.default.useMemo(
                () => C.reduce((e, t, r) => (r >= eb ? e : e + t.height), 0),
                [C, eb]
              ),
              eT = y(),
              eI = _.invert || b,
              eP = "loading" === em;
            (eS.current = i.default.useMemo(() => eb * D + eM, [eb, eM])),
              i.default.useEffect(() => {
                ec.current = ew;
              }, [ew]),
              i.default.useEffect(() => {
                Y(!0);
              }, []),
              i.default.useEffect(() => {
                let e = ef.current;
                if (e) {
                  let t = e.getBoundingClientRect().height;
                  return (
                    eu(t),
                    E((e) => [
                      { toastId: _.id, height: t, position: _.position },
                      ...e,
                    ]),
                    () => E((e) => e.filter((e) => e.toastId !== _.id))
                  );
                }
              }, [E, _.id]),
              i.default.useLayoutEffect(() => {
                if (!V) return;
                let e = ef.current,
                  t = e.style.height;
                e.style.height = "auto";
                let r = e.getBoundingClientRect().height;
                (e.style.height = t),
                  eu(r),
                  E((e) => {
                    let t = e.find((e) => e.toastId === _.id);
                    return t
                      ? e.map((e) =>
                          e.toastId === _.id ? { ...e, height: r } : e
                        )
                      : [
                          { toastId: _.id, height: r, position: _.position },
                          ...e,
                        ];
                  });
              }, [
                V,
                _.title,
                _.description,
                E,
                _.id,
                _.jsx,
                _.action,
                _.cancel,
              ]);
            let eR = i.default.useCallback(() => {
              Z(!0),
                eo(eS.current),
                E((e) => e.filter((e) => e.toastId !== _.id)),
                setTimeout(() => {
                  P(_);
                }, 200);
            }, [_, P, E, eS]);
            i.default.useEffect(() => {
              let e;
              if (
                (!_.promise || "loading" !== em) &&
                _.duration !== 1 / 0 &&
                "loading" !== _.type
              )
                return (
                  I || k || eT
                    ? (() => {
                        if (ek.current < ex.current) {
                          let e = new Date().getTime() - ex.current;
                          ec.current = ec.current - e;
                        }
                        ek.current = new Date().getTime();
                      })()
                    : ec.current !== 1 / 0 &&
                      ((ex.current = new Date().getTime()),
                      (e = setTimeout(() => {
                        null == _.onAutoClose || _.onAutoClose.call(_, _), eR();
                      }, ec.current))),
                  () => clearTimeout(e)
                );
            }, [I, k, _, em, eT, eR]),
              i.default.useEffect(() => {
                _.delete &&
                  (eR(), null == _.onDismiss || _.onDismiss.call(_, _));
              }, [eR, _.delete]);
            let eN = _.icon || (null == $ ? void 0 : $[em]) || l(em);
            return i.default.createElement(
              "li",
              {
                tabIndex: 0,
                ref: ef,
                className: x(
                  F,
                  eg,
                  null == z ? void 0 : z.toast,
                  null == _
                    ? void 0
                    : null == (t = _.classNames)
                    ? void 0
                    : t.toast,
                  null == z ? void 0 : z.default,
                  null == z ? void 0 : z[em],
                  null == _
                    ? void 0
                    : null == (r = _.classNames)
                    ? void 0
                    : r[em]
                ),
                "data-sonner-toast": "",
                "data-rich-colors": null != (h = _.richColors) ? h : R,
                "data-styled": !(_.jsx || _.unstyled || S),
                "data-mounted": V,
                "data-promise": !!_.promise,
                "data-swiped": ea,
                "data-removed": J,
                "data-visible": ep,
                "data-y-position": ej,
                "data-x-position": eC,
                "data-index": M,
                "data-front": eh,
                "data-swiping": ee,
                "data-dismissible": ey,
                "data-type": em,
                "data-invert": eI,
                "data-swipe-out": er,
                "data-swipe-direction": W,
                "data-expanded": !!(I || (Q && V)),
                "data-testid": _.testId,
                style: {
                  "--index": M,
                  "--toasts-before": M,
                  "--z-index": T.length - M,
                  "--offset": `${J ? ei : eS.current}px`,
                  "--initial-height": Q ? "auto" : `${el}px`,
                  ...A,
                  ..._.style,
                },
                onDragEnd: () => {
                  et(!1), K(null), (eE.current = null);
                },
                onPointerDown: (e) => {
                  2 !== e.button &&
                    !eP &&
                    ey &&
                    ((ed.current = new Date()),
                    eo(eS.current),
                    e.target.setPointerCapture(e.pointerId),
                    "BUTTON" !== e.target.tagName &&
                      (et(!0), (eE.current = { x: e.clientX, y: e.clientY })));
                },
                onPointerUp: () => {
                  var e, t, r, n, a;
                  if (er || !ey) return;
                  eE.current = null;
                  let s = Number(
                      (null == (e = ef.current)
                        ? void 0
                        : e.style
                            .getPropertyValue("--swipe-amount-x")
                            .replace("px", "")) || 0
                    ),
                    i = Number(
                      (null == (t = ef.current)
                        ? void 0
                        : t.style
                            .getPropertyValue("--swipe-amount-y")
                            .replace("px", "")) || 0
                    ),
                    o =
                      new Date().getTime() -
                      (null == (r = ed.current) ? void 0 : r.getTime()),
                    l = "x" === H ? s : i;
                  if (Math.abs(l) >= 45 || Math.abs(l) / o > 0.11) {
                    eo(eS.current),
                      null == _.onDismiss || _.onDismiss.call(_, _),
                      "x" === H
                        ? X(s > 0 ? "right" : "left")
                        : X(i > 0 ? "down" : "up"),
                      eR(),
                      en(!0);
                    return;
                  }
                  null == (n = ef.current) ||
                    n.style.setProperty("--swipe-amount-x", "0px"),
                    null == (a = ef.current) ||
                      a.style.setProperty("--swipe-amount-y", "0px"),
                    es(!1),
                    et(!1),
                    K(null);
                },
                onPointerMove: (t) => {
                  var r, n, a, s;
                  if (!eE.current || !ey) return;
                  let i =
                    (null == (r = window.getSelection())
                      ? void 0
                      : r.toString().length) > 0;
                  if (i) return;
                  let o = t.clientY - eE.current.y,
                    l = t.clientX - eE.current.x,
                    u =
                      null != (s = e.swipeDirections)
                        ? s
                        : (function (e) {
                            let [t, r] = e.split("-"),
                              n = [];
                            return t && n.push(t), r && n.push(r), n;
                          })(q);
                  !H &&
                    (Math.abs(l) > 1 || Math.abs(o) > 1) &&
                    K(Math.abs(l) > Math.abs(o) ? "x" : "y");
                  let c = { x: 0, y: 0 },
                    d = (e) => 1 / (1.5 + Math.abs(e) / 20);
                  if ("y" === H) {
                    if (u.includes("top") || u.includes("bottom")) {
                      if (
                        (u.includes("top") && o < 0) ||
                        (u.includes("bottom") && o > 0)
                      )
                        c.y = o;
                      else {
                        let e = o * d(o);
                        c.y = Math.abs(e) < Math.abs(o) ? e : o;
                      }
                    }
                  } else if (
                    "x" === H &&
                    (u.includes("left") || u.includes("right"))
                  ) {
                    if (
                      (u.includes("left") && l < 0) ||
                      (u.includes("right") && l > 0)
                    )
                      c.x = l;
                    else {
                      let e = l * d(l);
                      c.x = Math.abs(e) < Math.abs(l) ? e : l;
                    }
                  }
                  (Math.abs(c.x) > 0 || Math.abs(c.y) > 0) && es(!0),
                    null == (n = ef.current) ||
                      n.style.setProperty("--swipe-amount-x", `${c.x}px`),
                    null == (a = ef.current) ||
                      a.style.setProperty("--swipe-amount-y", `${c.y}px`);
                },
              },
              e_ && !_.jsx && "loading" !== em
                ? i.default.createElement(
                    "button",
                    {
                      "aria-label": B,
                      "data-disabled": eP,
                      "data-close-button": !0,
                      onClick:
                        eP || !ey
                          ? () => {}
                          : () => {
                              eR(),
                                null == _.onDismiss || _.onDismiss.call(_, _);
                            },
                      className: x(
                        null == z ? void 0 : z.closeButton,
                        null == _
                          ? void 0
                          : null == (n = _.classNames)
                          ? void 0
                          : n.closeButton
                      ),
                    },
                    null != (p = null == $ ? void 0 : $.close) ? p : m
                  )
                : null,
              (em || _.icon || _.promise) &&
                null !== _.icon &&
                ((null == $ ? void 0 : $[em]) !== null || _.icon)
                ? i.default.createElement(
                    "div",
                    {
                      "data-icon": "",
                      className: x(
                        null == z ? void 0 : z.icon,
                        null == _
                          ? void 0
                          : null == (a = _.classNames)
                          ? void 0
                          : a.icon
                      ),
                    },
                    _.promise || ("loading" === _.type && !_.icon)
                      ? _.icon ||
                          ((null == $ ? void 0 : $.loading)
                            ? i.default.createElement(
                                "div",
                                {
                                  className: x(
                                    null == z ? void 0 : z.loader,
                                    null == _
                                      ? void 0
                                      : null == (v = _.classNames)
                                      ? void 0
                                      : v.loader,
                                    "sonner-loader"
                                  ),
                                  "data-visible": "loading" === em,
                                },
                                $.loading
                              )
                            : i.default.createElement(c, {
                                className: x(
                                  null == z ? void 0 : z.loader,
                                  null == _
                                    ? void 0
                                    : null == (g = _.classNames)
                                    ? void 0
                                    : g.loader
                                ),
                                visible: "loading" === em,
                              }))
                      : null,
                    "loading" !== _.type ? eN : null
                  )
                : null,
              i.default.createElement(
                "div",
                {
                  "data-content": "",
                  className: x(
                    null == z ? void 0 : z.content,
                    null == _
                      ? void 0
                      : null == (s = _.classNames)
                      ? void 0
                      : s.content
                  ),
                },
                i.default.createElement(
                  "div",
                  {
                    "data-title": "",
                    className: x(
                      null == z ? void 0 : z.title,
                      null == _
                        ? void 0
                        : null == (o = _.classNames)
                        ? void 0
                        : o.title
                    ),
                  },
                  _.jsx
                    ? _.jsx
                    : "function" == typeof _.title
                    ? _.title()
                    : _.title
                ),
                _.description
                  ? i.default.createElement(
                      "div",
                      {
                        "data-description": "",
                        className: x(
                          L,
                          ev,
                          null == z ? void 0 : z.description,
                          null == _
                            ? void 0
                            : null == (u = _.classNames)
                            ? void 0
                            : u.description
                        ),
                      },
                      "function" == typeof _.description
                        ? _.description()
                        : _.description
                    )
                  : null
              ),
              i.default.isValidElement(_.cancel)
                ? _.cancel
                : _.cancel && w(_.cancel)
                ? i.default.createElement(
                    "button",
                    {
                      "data-button": !0,
                      "data-cancel": !0,
                      style: _.cancelButtonStyle || O,
                      onClick: (e) => {
                        w(_.cancel) &&
                          ey &&
                          (null == _.cancel.onClick ||
                            _.cancel.onClick.call(_.cancel, e),
                          eR());
                      },
                      className: x(
                        null == z ? void 0 : z.cancelButton,
                        null == _
                          ? void 0
                          : null == (d = _.classNames)
                          ? void 0
                          : d.cancelButton
                      ),
                    },
                    _.cancel.label
                  )
                : null,
              i.default.isValidElement(_.action)
                ? _.action
                : _.action && w(_.action)
                ? i.default.createElement(
                    "button",
                    {
                      "data-button": !0,
                      "data-action": !0,
                      style: _.actionButtonStyle || G,
                      onClick: (e) => {
                        w(_.action) &&
                          (null == _.action.onClick ||
                            _.action.onClick.call(_.action, e),
                          e.defaultPrevented || eR());
                      },
                      className: x(
                        null == z ? void 0 : z.actionButton,
                        null == _
                          ? void 0
                          : null == (f = _.classNames)
                          ? void 0
                          : f.actionButton
                      ),
                    },
                    _.action.label
                  )
                : null
            );
          };
          function k() {
            if ("undefined" == typeof window || "undefined" == typeof document)
              return "ltr";
            let e = document.documentElement.getAttribute("dir");
            return "auto" !== e && e
              ? e
              : window.getComputedStyle(document.documentElement).direction;
          }
          let E = i.default.forwardRef(function (e, t) {
            let {
                id: r,
                invert: n,
                position: a = "bottom-right",
                hotkey: s = ["altKey", "KeyT"],
                expand: l,
                closeButton: u,
                className: c,
                offset: d,
                mobileOffset: f,
                theme: h = "light",
                richColors: p,
                duration: m,
                style: y,
                visibleToasts: g = 3,
                toastOptions: b,
                dir: _ = k(),
                gap: w = 14,
                icons: x,
                containerAriaLabel: E = "Notifications",
              } = e,
              [j, C] = i.default.useState([]),
              M = i.default.useMemo(
                () =>
                  r
                    ? j.filter((e) => e.toasterId === r)
                    : j.filter((e) => !e.toasterId),
                [j, r]
              ),
              T = i.default.useMemo(
                () =>
                  Array.from(
                    new Set(
                      [a].concat(
                        M.filter((e) => e.position).map((e) => e.position)
                      )
                    )
                  ),
                [M, a]
              ),
              [I, P] = i.default.useState([]),
              [R, N] = i.default.useState(!1),
              [A, O] = i.default.useState(!1),
              [G, F] = i.default.useState(
                "system" !== h
                  ? h
                  : "undefined" != typeof window &&
                    window.matchMedia &&
                    window.matchMedia("(prefers-color-scheme: dark)").matches
                  ? "dark"
                  : "light"
              ),
              L = i.default.useRef(null),
              U = s.join("+").replace(/Key/g, "").replace(/Digit/g, ""),
              q = i.default.useRef(null),
              D = i.default.useRef(!1),
              Q = i.default.useCallback((e) => {
                C((t) => {
                  var r;
                  return (
                    (null == (r = t.find((t) => t.id === e.id))
                      ? void 0
                      : r.delete) || v.dismiss(e.id),
                    t.filter(({ id: t }) => t !== e.id)
                  );
                });
              }, []);
            return (
              i.default.useEffect(
                () =>
                  v.subscribe((e) => {
                    if (e.dismiss) {
                      requestAnimationFrame(() => {
                        C((t) =>
                          t.map((t) =>
                            t.id === e.id ? { ...t, delete: !0 } : t
                          )
                        );
                      });
                      return;
                    }
                    setTimeout(() => {
                      o.default.flushSync(() => {
                        C((t) => {
                          let r = t.findIndex((t) => t.id === e.id);
                          return -1 !== r
                            ? [
                                ...t.slice(0, r),
                                { ...t[r], ...e },
                                ...t.slice(r + 1),
                              ]
                            : [e, ...t];
                        });
                      });
                    });
                  }),
                [j]
              ),
              i.default.useEffect(() => {
                if ("system" !== h) {
                  F(h);
                  return;
                }
                if (
                  ("system" === h &&
                    (window.matchMedia &&
                    window.matchMedia("(prefers-color-scheme: dark)").matches
                      ? F("dark")
                      : F("light")),
                  "undefined" == typeof window)
                )
                  return;
                let e = window.matchMedia("(prefers-color-scheme: dark)");
                try {
                  e.addEventListener("change", ({ matches: e }) => {
                    e ? F("dark") : F("light");
                  });
                } catch (t) {
                  e.addListener(({ matches: e }) => {
                    try {
                      e ? F("dark") : F("light");
                    } catch (e) {
                      console.error(e);
                    }
                  });
                }
              }, [h]),
              i.default.useEffect(() => {
                j.length <= 1 && N(!1);
              }, [j]),
              i.default.useEffect(() => {
                let e = (e) => {
                  var t, r;
                  let n = s.every((t) => e[t] || e.code === t);
                  n && (N(!0), null == (r = L.current) || r.focus()),
                    "Escape" === e.code &&
                      (document.activeElement === L.current ||
                        (null == (t = L.current)
                          ? void 0
                          : t.contains(document.activeElement))) &&
                      N(!1);
                };
                return (
                  document.addEventListener("keydown", e),
                  () => document.removeEventListener("keydown", e)
                );
              }, [s]),
              i.default.useEffect(() => {
                if (L.current)
                  return () => {
                    q.current &&
                      (q.current.focus({ preventScroll: !0 }),
                      (q.current = null),
                      (D.current = !1));
                  };
              }, [L.current]),
              i.default.createElement(
                "section",
                {
                  ref: t,
                  "aria-label": `${E} ${U}`,
                  tabIndex: -1,
                  "aria-live": "polite",
                  "aria-relevant": "additions text",
                  "aria-atomic": "false",
                  suppressHydrationWarning: !0,
                },
                T.map((t, r) => {
                  var a;
                  let [s, o] = t.split("-");
                  return M.length
                    ? i.default.createElement(
                        "ol",
                        {
                          key: t,
                          dir: "auto" === _ ? k() : _,
                          tabIndex: -1,
                          ref: L,
                          className: c,
                          "data-sonner-toaster": !0,
                          "data-sonner-theme": G,
                          "data-y-position": s,
                          "data-x-position": o,
                          style: {
                            "--front-toast-height": `${
                              (null == (a = I[0]) ? void 0 : a.height) || 0
                            }px`,
                            "--width": "356px",
                            "--gap": `${w}px`,
                            ...y,
                            ...(function (e, t) {
                              let r = {};
                              return (
                                [e, t].forEach((e, t) => {
                                  let n = 1 === t,
                                    a = n ? "--mobile-offset" : "--offset",
                                    s = n ? "16px" : "24px";
                                  function i(e) {
                                    ["top", "right", "bottom", "left"].forEach(
                                      (t) => {
                                        r[`${a}-${t}`] =
                                          "number" == typeof e ? `${e}px` : e;
                                      }
                                    );
                                  }
                                  "number" == typeof e || "string" == typeof e
                                    ? i(e)
                                    : "object" == typeof e
                                    ? [
                                        "top",
                                        "right",
                                        "bottom",
                                        "left",
                                      ].forEach((t) => {
                                        void 0 === e[t]
                                          ? (r[`${a}-${t}`] = s)
                                          : (r[`${a}-${t}`] =
                                              "number" == typeof e[t]
                                                ? `${e[t]}px`
                                                : e[t]);
                                      })
                                    : i(s);
                                }),
                                r
                              );
                            })(d, f),
                          },
                          onBlur: (e) => {
                            D.current &&
                              !e.currentTarget.contains(e.relatedTarget) &&
                              ((D.current = !1),
                              q.current &&
                                (q.current.focus({ preventScroll: !0 }),
                                (q.current = null)));
                          },
                          onFocus: (e) => {
                            let t =
                              e.target instanceof HTMLElement &&
                              "false" === e.target.dataset.dismissible;
                            t ||
                              D.current ||
                              ((D.current = !0), (q.current = e.relatedTarget));
                          },
                          onMouseEnter: () => N(!0),
                          onMouseMove: () => N(!0),
                          onMouseLeave: () => {
                            A || N(!1);
                          },
                          onDragEnd: () => N(!1),
                          onPointerDown: (e) => {
                            let t =
                              e.target instanceof HTMLElement &&
                              "false" === e.target.dataset.dismissible;
                            t || O(!0);
                          },
                          onPointerUp: () => O(!1),
                        },
                        M.filter(
                          (e) => (!e.position && 0 === r) || e.position === t
                        ).map((r, a) => {
                          var s, o;
                          return i.default.createElement(S, {
                            key: r.id,
                            icons: x,
                            index: a,
                            toast: r,
                            defaultRichColors: p,
                            duration:
                              null != (s = null == b ? void 0 : b.duration)
                                ? s
                                : m,
                            className: null == b ? void 0 : b.className,
                            descriptionClassName:
                              null == b ? void 0 : b.descriptionClassName,
                            invert: n,
                            visibleToasts: g,
                            closeButton:
                              null != (o = null == b ? void 0 : b.closeButton)
                                ? o
                                : u,
                            interacting: A,
                            position: t,
                            style: null == b ? void 0 : b.style,
                            unstyled: null == b ? void 0 : b.unstyled,
                            classNames: null == b ? void 0 : b.classNames,
                            cancelButtonStyle:
                              null == b ? void 0 : b.cancelButtonStyle,
                            actionButtonStyle:
                              null == b ? void 0 : b.actionButtonStyle,
                            closeButtonAriaLabel:
                              null == b ? void 0 : b.closeButtonAriaLabel,
                            removeToast: Q,
                            toasts: M.filter((e) => e.position == r.position),
                            heights: I.filter((e) => e.position == r.position),
                            setHeights: P,
                            expandByDefault: l,
                            gap: w,
                            expanded: R,
                            swipeDirections: e.swipeDirections,
                          });
                        })
                      )
                    : null;
                })
              )
            );
          });
          (r.Toaster = E),
            (r.toast = _),
            (r.useSonner = function () {
              let [e, t] = i.default.useState([]);
              return (
                i.default.useEffect(
                  () =>
                    v.subscribe((e) => {
                      if (e.dismiss) {
                        setTimeout(() => {
                          o.default.flushSync(() => {
                            t((t) => t.filter((t) => t.id !== e.id));
                          });
                        });
                        return;
                      }
                      setTimeout(() => {
                        o.default.flushSync(() => {
                          t((t) => {
                            let r = t.findIndex((t) => t.id === e.id);
                            return -1 !== r
                              ? [
                                  ...t.slice(0, r),
                                  { ...t[r], ...e },
                                  ...t.slice(r + 1),
                                ]
                              : [e, ...t];
                          });
                        });
                      });
                    }),
                  []
                ),
                { toasts: e }
              );
            });
        },
        { cef29c59dfb422a4: "329PG", "5a16f0aa1b112290": "f20Gy" },
      ],
      f20Gy: [
        function (e, t, r) {
          (function e() {
            if (
              "undefined" != typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ &&
              "function" == typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE
            )
              try {
                __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e);
              } catch (e) {
                console.error(e);
              }
          })(),
            (t.exports = e("6a4f0a32037af21"));
        },
        { "6a4f0a32037af21": "glUXj" },
      ],
      glUXj: [
        function (e, t, r) {
          var n,
            a,
            s,
            i,
            o,
            l,
            u = e("c293e9ed31165f07"),
            c = e("fabf034282b0d218");
          function d(e) {
            for (
              var t =
                  "https://reactjs.org/docs/error-decoder.html?invariant=" + e,
                r = 1;
              r < arguments.length;
              r++
            )
              t += "&args[]=" + encodeURIComponent(arguments[r]);
            return (
              "Minified React error #" +
              e +
              "; visit " +
              t +
              " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
            );
          }
          var f = new Set(),
            h = {};
          function p(e, t) {
            m(e, t), m(e + "Capture", t);
          }
          function m(e, t) {
            for (h[e] = t, e = 0; e < t.length; e++) f.add(t[e]);
          }
          var y = !(
              "undefined" == typeof window ||
              void 0 === window.document ||
              void 0 === window.document.createElement
            ),
            g = Object.prototype.hasOwnProperty,
            v =
              /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,
            b = {},
            _ = {};
          function w(e, t, r, n, a, s, i) {
            (this.acceptsBooleans = 2 === t || 3 === t || 4 === t),
              (this.attributeName = n),
              (this.attributeNamespace = a),
              (this.mustUseProperty = r),
              (this.propertyName = e),
              (this.type = t),
              (this.sanitizeURL = s),
              (this.removeEmptyString = i);
          }
          var x = {};
          "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style"
            .split(" ")
            .forEach(function (e) {
              x[e] = new w(e, 0, !1, e, null, !1, !1);
            }),
            [
              ["acceptCharset", "accept-charset"],
              ["className", "class"],
              ["htmlFor", "for"],
              ["httpEquiv", "http-equiv"],
            ].forEach(function (e) {
              var t = e[0];
              x[t] = new w(t, 1, !1, e[1], null, !1, !1);
            }),
            ["contentEditable", "draggable", "spellCheck", "value"].forEach(
              function (e) {
                x[e] = new w(e, 2, !1, e.toLowerCase(), null, !1, !1);
              }
            ),
            [
              "autoReverse",
              "externalResourcesRequired",
              "focusable",
              "preserveAlpha",
            ].forEach(function (e) {
              x[e] = new w(e, 2, !1, e, null, !1, !1);
            }),
            "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope"
              .split(" ")
              .forEach(function (e) {
                x[e] = new w(e, 3, !1, e.toLowerCase(), null, !1, !1);
              }),
            ["checked", "multiple", "muted", "selected"].forEach(function (e) {
              x[e] = new w(e, 3, !0, e, null, !1, !1);
            }),
            ["capture", "download"].forEach(function (e) {
              x[e] = new w(e, 4, !1, e, null, !1, !1);
            }),
            ["cols", "rows", "size", "span"].forEach(function (e) {
              x[e] = new w(e, 6, !1, e, null, !1, !1);
            }),
            ["rowSpan", "start"].forEach(function (e) {
              x[e] = new w(e, 5, !1, e.toLowerCase(), null, !1, !1);
            });
          var S = /[\-:]([a-z])/g;
          function k(e) {
            return e[1].toUpperCase();
          }
          function E(e, t, r, n) {
            var a,
              s = x.hasOwnProperty(t) ? x[t] : null;
            (null !== s
              ? 0 !== s.type
              : n ||
                !(2 < t.length) ||
                ("o" !== t[0] && "O" !== t[0]) ||
                ("n" !== t[1] && "N" !== t[1])) &&
              ((function (e, t, r, n) {
                if (
                  null == t ||
                  (function (e, t, r, n) {
                    if (null !== r && 0 === r.type) return !1;
                    switch (typeof t) {
                      case "function":
                      case "symbol":
                        return !0;
                      case "boolean":
                        if (n) return !1;
                        if (null !== r) return !r.acceptsBooleans;
                        return (
                          "data-" !== (e = e.toLowerCase().slice(0, 5)) &&
                          "aria-" !== e
                        );
                      default:
                        return !1;
                    }
                  })(e, t, r, n)
                )
                  return !0;
                if (n) return !1;
                if (null !== r)
                  switch (r.type) {
                    case 3:
                      return !t;
                    case 4:
                      return !1 === t;
                    case 5:
                      return isNaN(t);
                    case 6:
                      return isNaN(t) || 1 > t;
                  }
                return !1;
              })(t, r, s, n) && (r = null),
              n || null === s
                ? ((a = t),
                  (!!g.call(_, a) ||
                    (!g.call(b, a) &&
                      (v.test(a) ? (_[a] = !0) : ((b[a] = !0), !1)))) &&
                    (null === r
                      ? e.removeAttribute(t)
                      : e.setAttribute(t, "" + r)))
                : s.mustUseProperty
                ? (e[s.propertyName] = null === r ? 3 !== s.type && "" : r)
                : ((t = s.attributeName),
                  (n = s.attributeNamespace),
                  null === r
                    ? e.removeAttribute(t)
                    : ((r =
                        3 === (s = s.type) || (4 === s && !0 === r)
                          ? ""
                          : "" + r),
                      n ? e.setAttributeNS(n, t, r) : e.setAttribute(t, r))));
          }
          "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height"
            .split(" ")
            .forEach(function (e) {
              var t = e.replace(S, k);
              x[t] = new w(t, 1, !1, e, null, !1, !1);
            }),
            "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type"
              .split(" ")
              .forEach(function (e) {
                var t = e.replace(S, k);
                x[t] = new w(
                  t,
                  1,
                  !1,
                  e,
                  "http://www.w3.org/1999/xlink",
                  !1,
                  !1
                );
              }),
            ["xml:base", "xml:lang", "xml:space"].forEach(function (e) {
              var t = e.replace(S, k);
              x[t] = new w(
                t,
                1,
                !1,
                e,
                "http://www.w3.org/XML/1998/namespace",
                !1,
                !1
              );
            }),
            ["tabIndex", "crossOrigin"].forEach(function (e) {
              x[e] = new w(e, 1, !1, e.toLowerCase(), null, !1, !1);
            }),
            (x.xlinkHref = new w(
              "xlinkHref",
              1,
              !1,
              "xlink:href",
              "http://www.w3.org/1999/xlink",
              !0,
              !1
            )),
            ["src", "href", "action", "formAction"].forEach(function (e) {
              x[e] = new w(e, 1, !1, e.toLowerCase(), null, !0, !0);
            });
          var j = u.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,
            C = Symbol.for("react.element"),
            M = Symbol.for("react.portal"),
            T = Symbol.for("react.fragment"),
            I = Symbol.for("react.strict_mode"),
            P = Symbol.for("react.profiler"),
            R = Symbol.for("react.provider"),
            N = Symbol.for("react.context"),
            A = Symbol.for("react.forward_ref"),
            O = Symbol.for("react.suspense"),
            G = Symbol.for("react.suspense_list"),
            F = Symbol.for("react.memo"),
            L = Symbol.for("react.lazy");
          Symbol.for("react.scope"), Symbol.for("react.debug_trace_mode");
          var U = Symbol.for("react.offscreen");
          Symbol.for("react.legacy_hidden"),
            Symbol.for("react.cache"),
            Symbol.for("react.tracing_marker");
          var q = Symbol.iterator;
          function D(e) {
            return null === e || "object" != typeof e
              ? null
              : "function" == typeof (e = (q && e[q]) || e["@@iterator"])
              ? e
              : null;
          }
          var Q,
            z = Object.assign;
          function $(e) {
            if (void 0 === Q)
              try {
                throw Error();
              } catch (e) {
                var t = e.stack.trim().match(/\n( *(at )?)/);
                Q = (t && t[1]) || "";
              }
            return "\n" + Q + e;
          }
          var B = !1;
          function H(e, t) {
            if (!e || B) return "";
            B = !0;
            var r = Error.prepareStackTrace;
            Error.prepareStackTrace = void 0;
            try {
              if (t) {
                if (
                  ((t = function () {
                    throw Error();
                  }),
                  Object.defineProperty(t.prototype, "props", {
                    set: function () {
                      throw Error();
                    },
                  }),
                  "object" == typeof Reflect && Reflect.construct)
                ) {
                  try {
                    Reflect.construct(t, []);
                  } catch (e) {
                    var n = e;
                  }
                  Reflect.construct(e, [], t);
                } else {
                  try {
                    t.call();
                  } catch (e) {
                    n = e;
                  }
                  e.call(t.prototype);
                }
              } else {
                try {
                  throw Error();
                } catch (e) {
                  n = e;
                }
                e();
              }
            } catch (t) {
              if (t && n && "string" == typeof t.stack) {
                for (
                  var a = t.stack.split("\n"),
                    s = n.stack.split("\n"),
                    i = a.length - 1,
                    o = s.length - 1;
                  1 <= i && 0 <= o && a[i] !== s[o];

                )
                  o--;
                for (; 1 <= i && 0 <= o; i--, o--)
                  if (a[i] !== s[o]) {
                    if (1 !== i || 1 !== o)
                      do
                        if ((i--, 0 > --o || a[i] !== s[o])) {
                          var l = "\n" + a[i].replace(" at new ", " at ");
                          return (
                            e.displayName &&
                              l.includes("<anonymous>") &&
                              (l = l.replace("<anonymous>", e.displayName)),
                            l
                          );
                        }
                      while (1 <= i && 0 <= o);
                    break;
                  }
              }
            } finally {
              (B = !1), (Error.prepareStackTrace = r);
            }
            return (e = e ? e.displayName || e.name : "") ? $(e) : "";
          }
          function K(e) {
            switch (typeof e) {
              case "boolean":
              case "number":
              case "string":
              case "undefined":
              case "object":
                return e;
              default:
                return "";
            }
          }
          function W(e) {
            var t = e.type;
            return (
              (e = e.nodeName) &&
              "input" === e.toLowerCase() &&
              ("checkbox" === t || "radio" === t)
            );
          }
          function X(e) {
            e._valueTracker ||
              (e._valueTracker = (function (e) {
                var t = W(e) ? "checked" : "value",
                  r = Object.getOwnPropertyDescriptor(
                    e.constructor.prototype,
                    t
                  ),
                  n = "" + e[t];
                if (
                  !e.hasOwnProperty(t) &&
                  void 0 !== r &&
                  "function" == typeof r.get &&
                  "function" == typeof r.set
                ) {
                  var a = r.get,
                    s = r.set;
                  return (
                    Object.defineProperty(e, t, {
                      configurable: !0,
                      get: function () {
                        return a.call(this);
                      },
                      set: function (e) {
                        (n = "" + e), s.call(this, e);
                      },
                    }),
                    Object.defineProperty(e, t, { enumerable: r.enumerable }),
                    {
                      getValue: function () {
                        return n;
                      },
                      setValue: function (e) {
                        n = "" + e;
                      },
                      stopTracking: function () {
                        (e._valueTracker = null), delete e[t];
                      },
                    }
                  );
                }
              })(e));
          }
          function V(e) {
            if (!e) return !1;
            var t = e._valueTracker;
            if (!t) return !0;
            var r = t.getValue(),
              n = "";
            return (
              e && (n = W(e) ? (e.checked ? "true" : "false") : e.value),
              (e = n) !== r && (t.setValue(e), !0)
            );
          }
          function Y(e) {
            if (
              void 0 ===
              (e = e || ("undefined" != typeof document ? document : void 0))
            )
              return null;
            try {
              return e.activeElement || e.body;
            } catch (t) {
              return e.body;
            }
          }
          function J(e, t) {
            var r = t.checked;
            return z({}, t, {
              defaultChecked: void 0,
              defaultValue: void 0,
              value: void 0,
              checked: null != r ? r : e._wrapperState.initialChecked,
            });
          }
          function Z(e, t) {
            var r = null == t.defaultValue ? "" : t.defaultValue,
              n = null != t.checked ? t.checked : t.defaultChecked;
            (r = K(null != t.value ? t.value : r)),
              (e._wrapperState = {
                initialChecked: n,
                initialValue: r,
                controlled:
                  "checkbox" === t.type || "radio" === t.type
                    ? null != t.checked
                    : null != t.value,
              });
          }
          function ee(e, t) {
            null != (t = t.checked) && E(e, "checked", t, !1);
          }
          function et(e, t) {
            ee(e, t);
            var r = K(t.value),
              n = t.type;
            if (null != r)
              "number" === n
                ? ((0 === r && "" === e.value) || e.value != r) &&
                  (e.value = "" + r)
                : e.value !== "" + r && (e.value = "" + r);
            else if ("submit" === n || "reset" === n) {
              e.removeAttribute("value");
              return;
            }
            t.hasOwnProperty("value")
              ? en(e, t.type, r)
              : t.hasOwnProperty("defaultValue") &&
                en(e, t.type, K(t.defaultValue)),
              null == t.checked &&
                null != t.defaultChecked &&
                (e.defaultChecked = !!t.defaultChecked);
          }
          function er(e, t, r) {
            if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
              var n = t.type;
              if (
                !(
                  ("submit" !== n && "reset" !== n) ||
                  (void 0 !== t.value && null !== t.value)
                )
              )
                return;
              (t = "" + e._wrapperState.initialValue),
                r || t === e.value || (e.value = t),
                (e.defaultValue = t);
            }
            "" !== (r = e.name) && (e.name = ""),
              (e.defaultChecked = !!e._wrapperState.initialChecked),
              "" !== r && (e.name = r);
          }
          function en(e, t, r) {
            ("number" !== t || Y(e.ownerDocument) !== e) &&
              (null == r
                ? (e.defaultValue = "" + e._wrapperState.initialValue)
                : e.defaultValue !== "" + r && (e.defaultValue = "" + r));
          }
          var ea = Array.isArray;
          function es(e, t, r, n) {
            if (((e = e.options), t)) {
              t = {};
              for (var a = 0; a < r.length; a++) t["$" + r[a]] = !0;
              for (r = 0; r < e.length; r++)
                (a = t.hasOwnProperty("$" + e[r].value)),
                  e[r].selected !== a && (e[r].selected = a),
                  a && n && (e[r].defaultSelected = !0);
            } else {
              for (a = 0, r = "" + K(r), t = null; a < e.length; a++) {
                if (e[a].value === r) {
                  (e[a].selected = !0), n && (e[a].defaultSelected = !0);
                  return;
                }
                null !== t || e[a].disabled || (t = e[a]);
              }
              null !== t && (t.selected = !0);
            }
          }
          function ei(e, t) {
            if (null != t.dangerouslySetInnerHTML) throw Error(d(91));
            return z({}, t, {
              value: void 0,
              defaultValue: void 0,
              children: "" + e._wrapperState.initialValue,
            });
          }
          function eo(e, t) {
            var r = t.value;
            if (null == r) {
              if (((r = t.children), (t = t.defaultValue), null != r)) {
                if (null != t) throw Error(d(92));
                if (ea(r)) {
                  if (1 < r.length) throw Error(d(93));
                  r = r[0];
                }
                t = r;
              }
              null == t && (t = ""), (r = t);
            }
            e._wrapperState = { initialValue: K(r) };
          }
          function el(e, t) {
            var r = K(t.value),
              n = K(t.defaultValue);
            null != r &&
              ((r = "" + r) !== e.value && (e.value = r),
              null == t.defaultValue &&
                e.defaultValue !== r &&
                (e.defaultValue = r)),
              null != n && (e.defaultValue = "" + n);
          }
          function eu(e) {
            var t = e.textContent;
            t === e._wrapperState.initialValue &&
              "" !== t &&
              null !== t &&
              (e.value = t);
          }
          function ec(e) {
            switch (e) {
              case "svg":
                return "http://www.w3.org/2000/svg";
              case "math":
                return "http://www.w3.org/1998/Math/MathML";
              default:
                return "http://www.w3.org/1999/xhtml";
            }
          }
          function ed(e, t) {
            return null == e || "http://www.w3.org/1999/xhtml" === e
              ? ec(t)
              : "http://www.w3.org/2000/svg" === e && "foreignObject" === t
              ? "http://www.w3.org/1999/xhtml"
              : e;
          }
          var ef,
            eh,
            ep =
              ((ef = function (e, t) {
                if (
                  "http://www.w3.org/2000/svg" !== e.namespaceURI ||
                  "innerHTML" in e
                )
                  e.innerHTML = t;
                else {
                  for (
                    (eh = eh || document.createElement("div")).innerHTML =
                      "<svg>" + t.valueOf().toString() + "</svg>",
                      t = eh.firstChild;
                    e.firstChild;

                  )
                    e.removeChild(e.firstChild);
                  for (; t.firstChild; ) e.appendChild(t.firstChild);
                }
              }),
              "undefined" != typeof MSApp && MSApp.execUnsafeLocalFunction
                ? function (e, t, r, n) {
                    MSApp.execUnsafeLocalFunction(function () {
                      return ef(e, t, r, n);
                    });
                  }
                : ef);
          function em(e, t) {
            if (t) {
              var r = e.firstChild;
              if (r && r === e.lastChild && 3 === r.nodeType) {
                r.nodeValue = t;
                return;
              }
            }
            e.textContent = t;
          }
          var ey = {
              animationIterationCount: !0,
              aspectRatio: !0,
              borderImageOutset: !0,
              borderImageSlice: !0,
              borderImageWidth: !0,
              boxFlex: !0,
              boxFlexGroup: !0,
              boxOrdinalGroup: !0,
              columnCount: !0,
              columns: !0,
              flex: !0,
              flexGrow: !0,
              flexPositive: !0,
              flexShrink: !0,
              flexNegative: !0,
              flexOrder: !0,
              gridArea: !0,
              gridRow: !0,
              gridRowEnd: !0,
              gridRowSpan: !0,
              gridRowStart: !0,
              gridColumn: !0,
              gridColumnEnd: !0,
              gridColumnSpan: !0,
              gridColumnStart: !0,
              fontWeight: !0,
              lineClamp: !0,
              lineHeight: !0,
              opacity: !0,
              order: !0,
              orphans: !0,
              tabSize: !0,
              widows: !0,
              zIndex: !0,
              zoom: !0,
              fillOpacity: !0,
              floodOpacity: !0,
              stopOpacity: !0,
              strokeDasharray: !0,
              strokeDashoffset: !0,
              strokeMiterlimit: !0,
              strokeOpacity: !0,
              strokeWidth: !0,
            },
            eg = ["Webkit", "ms", "Moz", "O"];
          function ev(e, t, r) {
            return null == t || "boolean" == typeof t || "" === t
              ? ""
              : r ||
                "number" != typeof t ||
                0 === t ||
                (ey.hasOwnProperty(e) && ey[e])
              ? ("" + t).trim()
              : t + "px";
          }
          function eb(e, t) {
            for (var r in ((e = e.style), t))
              if (t.hasOwnProperty(r)) {
                var n = 0 === r.indexOf("--"),
                  a = ev(r, t[r], n);
                "float" === r && (r = "cssFloat"),
                  n ? e.setProperty(r, a) : (e[r] = a);
              }
          }
          Object.keys(ey).forEach(function (e) {
            eg.forEach(function (t) {
              ey[(t = t + e.charAt(0).toUpperCase() + e.substring(1))] = ey[e];
            });
          });
          var e_ = z(
            { menuitem: !0 },
            {
              area: !0,
              base: !0,
              br: !0,
              col: !0,
              embed: !0,
              hr: !0,
              img: !0,
              input: !0,
              keygen: !0,
              link: !0,
              meta: !0,
              param: !0,
              source: !0,
              track: !0,
              wbr: !0,
            }
          );
          function ew(e, t) {
            if (t) {
              if (
                e_[e] &&
                (null != t.children || null != t.dangerouslySetInnerHTML)
              )
                throw Error(d(137, e));
              if (null != t.dangerouslySetInnerHTML) {
                if (null != t.children) throw Error(d(60));
                if (
                  "object" != typeof t.dangerouslySetInnerHTML ||
                  !("__html" in t.dangerouslySetInnerHTML)
                )
                  throw Error(d(61));
              }
              if (null != t.style && "object" != typeof t.style)
                throw Error(d(62));
            }
          }
          function ex(e, t) {
            if (-1 === e.indexOf("-")) return "string" == typeof t.is;
            switch (e) {
              case "annotation-xml":
              case "color-profile":
              case "font-face":
              case "font-face-src":
              case "font-face-uri":
              case "font-face-format":
              case "font-face-name":
              case "missing-glyph":
                return !1;
              default:
                return !0;
            }
          }
          var eS = null;
          function ek(e) {
            return (
              (e = e.target || e.srcElement || window)
                .correspondingUseElement && (e = e.correspondingUseElement),
              3 === e.nodeType ? e.parentNode : e
            );
          }
          var eE = null,
            ej = null,
            eC = null;
          function eM(e) {
            if ((e = nG(e))) {
              if ("function" != typeof eE) throw Error(d(280));
              var t = e.stateNode;
              t && ((t = nL(t)), eE(e.stateNode, e.type, t));
            }
          }
          function eT(e) {
            ej ? (eC ? eC.push(e) : (eC = [e])) : (ej = e);
          }
          function eI() {
            if (ej) {
              var e = ej,
                t = eC;
              if (((eC = ej = null), eM(e), t))
                for (e = 0; e < t.length; e++) eM(t[e]);
            }
          }
          function eP(e, t) {
            return e(t);
          }
          function eR() {}
          var eN = !1;
          function eA(e, t, r) {
            if (eN) return e(t, r);
            eN = !0;
            try {
              return eP(e, t, r);
            } finally {
              (eN = !1), (null !== ej || null !== eC) && (eR(), eI());
            }
          }
          function eO(e, t) {
            var r = e.stateNode;
            if (null === r) return null;
            var n = nL(r);
            if (null === n) return null;
            switch (((r = n[t]), t)) {
              case "onClick":
              case "onClickCapture":
              case "onDoubleClick":
              case "onDoubleClickCapture":
              case "onMouseDown":
              case "onMouseDownCapture":
              case "onMouseMove":
              case "onMouseMoveCapture":
              case "onMouseUp":
              case "onMouseUpCapture":
              case "onMouseEnter":
                (n = !n.disabled) ||
                  (n = !(
                    "button" === (e = e.type) ||
                    "input" === e ||
                    "select" === e ||
                    "textarea" === e
                  )),
                  (e = !n);
                break;
              default:
                e = !1;
            }
            if (e) return null;
            if (r && "function" != typeof r) throw Error(d(231, t, typeof r));
            return r;
          }
          var eG = !1;
          if (y)
            try {
              var eF = {};
              Object.defineProperty(eF, "passive", {
                get: function () {
                  eG = !0;
                },
              }),
                window.addEventListener("test", eF, eF),
                window.removeEventListener("test", eF, eF);
            } catch (e) {
              eG = !1;
            }
          function eL(e, t, r, n, a, s, i, o, l) {
            var u = Array.prototype.slice.call(arguments, 3);
            try {
              t.apply(r, u);
            } catch (e) {
              this.onError(e);
            }
          }
          var eU = !1,
            eq = null,
            eD = !1,
            eQ = null,
            ez = {
              onError: function (e) {
                (eU = !0), (eq = e);
              },
            };
          function e$(e, t, r, n, a, s, i, o, l) {
            (eU = !1), (eq = null), eL.apply(ez, arguments);
          }
          function eB(e) {
            var t = e,
              r = e;
            if (e.alternate) for (; t.return; ) t = t.return;
            else {
              e = t;
              do 0 != (4098 & (t = e).flags) && (r = t.return), (e = t.return);
              while (e);
            }
            return 3 === t.tag ? r : null;
          }
          function eH(e) {
            if (13 === e.tag) {
              var t = e.memoizedState;
              if (
                (null === t &&
                  null !== (e = e.alternate) &&
                  (t = e.memoizedState),
                null !== t)
              )
                return t.dehydrated;
            }
            return null;
          }
          function eK(e) {
            if (eB(e) !== e) throw Error(d(188));
          }
          function eW(e) {
            return null !==
              (e = (function (e) {
                var t = e.alternate;
                if (!t) {
                  if (null === (t = eB(e))) throw Error(d(188));
                  return t !== e ? null : e;
                }
                for (var r = e, n = t; ; ) {
                  var a = r.return;
                  if (null === a) break;
                  var s = a.alternate;
                  if (null === s) {
                    if (null !== (n = a.return)) {
                      r = n;
                      continue;
                    }
                    break;
                  }
                  if (a.child === s.child) {
                    for (s = a.child; s; ) {
                      if (s === r) return eK(a), e;
                      if (s === n) return eK(a), t;
                      s = s.sibling;
                    }
                    throw Error(d(188));
                  }
                  if (r.return !== n.return) (r = a), (n = s);
                  else {
                    for (var i = !1, o = a.child; o; ) {
                      if (o === r) {
                        (i = !0), (r = a), (n = s);
                        break;
                      }
                      if (o === n) {
                        (i = !0), (n = a), (r = s);
                        break;
                      }
                      o = o.sibling;
                    }
                    if (!i) {
                      for (o = s.child; o; ) {
                        if (o === r) {
                          (i = !0), (r = s), (n = a);
                          break;
                        }
                        if (o === n) {
                          (i = !0), (n = s), (r = a);
                          break;
                        }
                        o = o.sibling;
                      }
                      if (!i) throw Error(d(189));
                    }
                  }
                  if (r.alternate !== n) throw Error(d(190));
                }
                if (3 !== r.tag) throw Error(d(188));
                return r.stateNode.current === r ? e : t;
              })(e))
              ? (function e(t) {
                  if (5 === t.tag || 6 === t.tag) return t;
                  for (t = t.child; null !== t; ) {
                    var r = e(t);
                    if (null !== r) return r;
                    t = t.sibling;
                  }
                  return null;
                })(e)
              : null;
          }
          var eX = c.unstable_scheduleCallback,
            eV = c.unstable_cancelCallback,
            eY = c.unstable_shouldYield,
            eJ = c.unstable_requestPaint,
            eZ = c.unstable_now,
            e0 = c.unstable_getCurrentPriorityLevel,
            e1 = c.unstable_ImmediatePriority,
            e2 = c.unstable_UserBlockingPriority,
            e4 = c.unstable_NormalPriority,
            e3 = c.unstable_LowPriority,
            e5 = c.unstable_IdlePriority,
            e6 = null,
            e8 = null,
            e9 = Math.clz32
              ? Math.clz32
              : function (e) {
                  return 0 == (e >>>= 0) ? 32 : (31 - ((e7(e) / te) | 0)) | 0;
                },
            e7 = Math.log,
            te = Math.LN2,
            tt = 64,
            tr = 4194304;
          function tn(e) {
            switch (e & -e) {
              case 1:
                return 1;
              case 2:
                return 2;
              case 4:
                return 4;
              case 8:
                return 8;
              case 16:
                return 16;
              case 32:
                return 32;
              case 64:
              case 128:
              case 256:
              case 512:
              case 1024:
              case 2048:
              case 4096:
              case 8192:
              case 16384:
              case 32768:
              case 65536:
              case 131072:
              case 262144:
              case 524288:
              case 1048576:
              case 2097152:
                return 4194240 & e;
              case 4194304:
              case 8388608:
              case 16777216:
              case 33554432:
              case 67108864:
                return 130023424 & e;
              case 134217728:
                return 134217728;
              case 268435456:
                return 268435456;
              case 536870912:
                return 536870912;
              case 1073741824:
                return 1073741824;
              default:
                return e;
            }
          }
          function ta(e, t) {
            var r = e.pendingLanes;
            if (0 === r) return 0;
            var n = 0,
              a = e.suspendedLanes,
              s = e.pingedLanes,
              i = 268435455 & r;
            if (0 !== i) {
              var o = i & ~a;
              0 !== o ? (n = tn(o)) : 0 != (s &= i) && (n = tn(s));
            } else 0 != (i = r & ~a) ? (n = tn(i)) : 0 !== s && (n = tn(s));
            if (0 === n) return 0;
            if (
              0 !== t &&
              t !== n &&
              0 == (t & a) &&
              ((a = n & -n) >= (s = t & -t) || (16 === a && 0 != (4194240 & s)))
            )
              return t;
            if ((0 != (4 & n) && (n |= 16 & r), 0 !== (t = e.entangledLanes)))
              for (e = e.entanglements, t &= n; 0 < t; )
                (a = 1 << (r = 31 - e9(t))), (n |= e[r]), (t &= ~a);
            return n;
          }
          function ts(e) {
            return 0 != (e = -1073741825 & e.pendingLanes)
              ? e
              : 1073741824 & e
              ? 1073741824
              : 0;
          }
          function ti() {
            var e = tt;
            return 0 == (4194240 & (tt <<= 1)) && (tt = 64), e;
          }
          function to(e) {
            for (var t = [], r = 0; 31 > r; r++) t.push(e);
            return t;
          }
          function tl(e, t, r) {
            (e.pendingLanes |= t),
              536870912 !== t && ((e.suspendedLanes = 0), (e.pingedLanes = 0)),
              ((e = e.eventTimes)[(t = 31 - e9(t))] = r);
          }
          function tu(e, t) {
            var r = (e.entangledLanes |= t);
            for (e = e.entanglements; r; ) {
              var n = 31 - e9(r),
                a = 1 << n;
              (a & t) | (e[n] & t) && (e[n] |= t), (r &= ~a);
            }
          }
          var tc = 0;
          function td(e) {
            return 1 < (e &= -e)
              ? 4 < e
                ? 0 != (268435455 & e)
                  ? 16
                  : 536870912
                : 4
              : 1;
          }
          var tf,
            th,
            tp,
            tm,
            ty,
            tg = !1,
            tv = [],
            tb = null,
            t_ = null,
            tw = null,
            tx = new Map(),
            tS = new Map(),
            tk = [],
            tE =
              "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(
                " "
              );
          function tj(e, t) {
            switch (e) {
              case "focusin":
              case "focusout":
                tb = null;
                break;
              case "dragenter":
              case "dragleave":
                t_ = null;
                break;
              case "mouseover":
              case "mouseout":
                tw = null;
                break;
              case "pointerover":
              case "pointerout":
                tx.delete(t.pointerId);
                break;
              case "gotpointercapture":
              case "lostpointercapture":
                tS.delete(t.pointerId);
            }
          }
          function tC(e, t, r, n, a, s) {
            return (
              null === e || e.nativeEvent !== s
                ? ((e = {
                    blockedOn: t,
                    domEventName: r,
                    eventSystemFlags: n,
                    nativeEvent: s,
                    targetContainers: [a],
                  }),
                  null !== t && null !== (t = nG(t)) && th(t))
                : ((e.eventSystemFlags |= n),
                  (t = e.targetContainers),
                  null !== a && -1 === t.indexOf(a) && t.push(a)),
              e
            );
          }
          function tM(e) {
            var t = nO(e.target);
            if (null !== t) {
              var r = eB(t);
              if (null !== r) {
                if (13 === (t = r.tag)) {
                  if (null !== (t = eH(r))) {
                    (e.blockedOn = t),
                      ty(e.priority, function () {
                        tp(r);
                      });
                    return;
                  }
                } else if (
                  3 === t &&
                  r.stateNode.current.memoizedState.isDehydrated
                ) {
                  e.blockedOn = 3 === r.tag ? r.stateNode.containerInfo : null;
                  return;
                }
              }
            }
            e.blockedOn = null;
          }
          function tT(e) {
            if (null !== e.blockedOn) return !1;
            for (var t = e.targetContainers; 0 < t.length; ) {
              var r = tq(
                e.domEventName,
                e.eventSystemFlags,
                t[0],
                e.nativeEvent
              );
              if (null !== r)
                return null !== (t = nG(r)) && th(t), (e.blockedOn = r), !1;
              var n = new (r = e.nativeEvent).constructor(r.type, r);
              (eS = n), r.target.dispatchEvent(n), (eS = null), t.shift();
            }
            return !0;
          }
          function tI(e, t, r) {
            tT(e) && r.delete(t);
          }
          function tP() {
            (tg = !1),
              null !== tb && tT(tb) && (tb = null),
              null !== t_ && tT(t_) && (t_ = null),
              null !== tw && tT(tw) && (tw = null),
              tx.forEach(tI),
              tS.forEach(tI);
          }
          function tR(e, t) {
            e.blockedOn === t &&
              ((e.blockedOn = null),
              tg ||
                ((tg = !0),
                c.unstable_scheduleCallback(c.unstable_NormalPriority, tP)));
          }
          function tN(e) {
            function t(t) {
              return tR(t, e);
            }
            if (0 < tv.length) {
              tR(tv[0], e);
              for (var r = 1; r < tv.length; r++) {
                var n = tv[r];
                n.blockedOn === e && (n.blockedOn = null);
              }
            }
            for (
              null !== tb && tR(tb, e),
                null !== t_ && tR(t_, e),
                null !== tw && tR(tw, e),
                tx.forEach(t),
                tS.forEach(t),
                r = 0;
              r < tk.length;
              r++
            )
              (n = tk[r]).blockedOn === e && (n.blockedOn = null);
            for (; 0 < tk.length && null === (r = tk[0]).blockedOn; )
              tM(r), null === r.blockedOn && tk.shift();
          }
          var tA = j.ReactCurrentBatchConfig,
            tO = !0;
          function tG(e, t, r, n) {
            var a = tc,
              s = tA.transition;
            tA.transition = null;
            try {
              (tc = 1), tL(e, t, r, n);
            } finally {
              (tc = a), (tA.transition = s);
            }
          }
          function tF(e, t, r, n) {
            var a = tc,
              s = tA.transition;
            tA.transition = null;
            try {
              (tc = 4), tL(e, t, r, n);
            } finally {
              (tc = a), (tA.transition = s);
            }
          }
          function tL(e, t, r, n) {
            if (tO) {
              var a = tq(e, t, r, n);
              if (null === a) no(e, t, n, tU, r), tj(e, n);
              else if (
                (function (e, t, r, n, a) {
                  switch (t) {
                    case "focusin":
                      return (tb = tC(tb, e, t, r, n, a)), !0;
                    case "dragenter":
                      return (t_ = tC(t_, e, t, r, n, a)), !0;
                    case "mouseover":
                      return (tw = tC(tw, e, t, r, n, a)), !0;
                    case "pointerover":
                      var s = a.pointerId;
                      return (
                        tx.set(s, tC(tx.get(s) || null, e, t, r, n, a)), !0
                      );
                    case "gotpointercapture":
                      return (
                        (s = a.pointerId),
                        tS.set(s, tC(tS.get(s) || null, e, t, r, n, a)),
                        !0
                      );
                  }
                  return !1;
                })(a, e, t, r, n)
              )
                n.stopPropagation();
              else if ((tj(e, n), 4 & t && -1 < tE.indexOf(e))) {
                for (; null !== a; ) {
                  var s = nG(a);
                  if (
                    (null !== s && tf(s),
                    null === (s = tq(e, t, r, n)) && no(e, t, n, tU, r),
                    s === a)
                  )
                    break;
                  a = s;
                }
                null !== a && n.stopPropagation();
              } else no(e, t, n, null, r);
            }
          }
          var tU = null;
          function tq(e, t, r, n) {
            if (((tU = null), null !== (e = nO((e = ek(n)))))) {
              if (null === (t = eB(e))) e = null;
              else if (13 === (r = t.tag)) {
                if (null !== (e = eH(t))) return e;
                e = null;
              } else if (3 === r) {
                if (t.stateNode.current.memoizedState.isDehydrated)
                  return 3 === t.tag ? t.stateNode.containerInfo : null;
                e = null;
              } else t !== e && (e = null);
            }
            return (tU = e), null;
          }
          function tD(e) {
            switch (e) {
              case "cancel":
              case "click":
              case "close":
              case "contextmenu":
              case "copy":
              case "cut":
              case "auxclick":
              case "dblclick":
              case "dragend":
              case "dragstart":
              case "drop":
              case "focusin":
              case "focusout":
              case "input":
              case "invalid":
              case "keydown":
              case "keypress":
              case "keyup":
              case "mousedown":
              case "mouseup":
              case "paste":
              case "pause":
              case "play":
              case "pointercancel":
              case "pointerdown":
              case "pointerup":
              case "ratechange":
              case "reset":
              case "resize":
              case "seeked":
              case "submit":
              case "touchcancel":
              case "touchend":
              case "touchstart":
              case "volumechange":
              case "change":
              case "selectionchange":
              case "textInput":
              case "compositionstart":
              case "compositionend":
              case "compositionupdate":
              case "beforeblur":
              case "afterblur":
              case "beforeinput":
              case "blur":
              case "fullscreenchange":
              case "focus":
              case "hashchange":
              case "popstate":
              case "select":
              case "selectstart":
                return 1;
              case "drag":
              case "dragenter":
              case "dragexit":
              case "dragleave":
              case "dragover":
              case "mousemove":
              case "mouseout":
              case "mouseover":
              case "pointermove":
              case "pointerout":
              case "pointerover":
              case "scroll":
              case "toggle":
              case "touchmove":
              case "wheel":
              case "mouseenter":
              case "mouseleave":
              case "pointerenter":
              case "pointerleave":
                return 4;
              case "message":
                switch (e0()) {
                  case e1:
                    return 1;
                  case e2:
                    return 4;
                  case e4:
                  case e3:
                    return 16;
                  case e5:
                    return 536870912;
                  default:
                    return 16;
                }
              default:
                return 16;
            }
          }
          var tQ = null,
            tz = null,
            t$ = null;
          function tB() {
            if (t$) return t$;
            var e,
              t,
              r = tz,
              n = r.length,
              a = "value" in tQ ? tQ.value : tQ.textContent,
              s = a.length;
            for (e = 0; e < n && r[e] === a[e]; e++);
            var i = n - e;
            for (t = 1; t <= i && r[n - t] === a[s - t]; t++);
            return (t$ = a.slice(e, 1 < t ? 1 - t : void 0));
          }
          function tH(e) {
            var t = e.keyCode;
            return (
              "charCode" in e
                ? 0 === (e = e.charCode) && 13 === t && (e = 13)
                : (e = t),
              10 === e && (e = 13),
              32 <= e || 13 === e ? e : 0
            );
          }
          function tK() {
            return !0;
          }
          function tW() {
            return !1;
          }
          function tX(e) {
            function t(t, r, n, a, s) {
              for (var i in ((this._reactName = t),
              (this._targetInst = n),
              (this.type = r),
              (this.nativeEvent = a),
              (this.target = s),
              (this.currentTarget = null),
              e))
                e.hasOwnProperty(i) &&
                  ((t = e[i]), (this[i] = t ? t(a) : a[i]));
              return (
                (this.isDefaultPrevented = (
                  null != a.defaultPrevented
                    ? a.defaultPrevented
                    : !1 === a.returnValue
                )
                  ? tK
                  : tW),
                (this.isPropagationStopped = tW),
                this
              );
            }
            return (
              z(t.prototype, {
                preventDefault: function () {
                  this.defaultPrevented = !0;
                  var e = this.nativeEvent;
                  e &&
                    (e.preventDefault
                      ? e.preventDefault()
                      : "unknown" != typeof e.returnValue &&
                        (e.returnValue = !1),
                    (this.isDefaultPrevented = tK));
                },
                stopPropagation: function () {
                  var e = this.nativeEvent;
                  e &&
                    (e.stopPropagation
                      ? e.stopPropagation()
                      : "unknown" != typeof e.cancelBubble &&
                        (e.cancelBubble = !0),
                    (this.isPropagationStopped = tK));
                },
                persist: function () {},
                isPersistent: tK,
              }),
              t
            );
          }
          var tV,
            tY,
            tJ,
            tZ = {
              eventPhase: 0,
              bubbles: 0,
              cancelable: 0,
              timeStamp: function (e) {
                return e.timeStamp || Date.now();
              },
              defaultPrevented: 0,
              isTrusted: 0,
            },
            t0 = tX(tZ),
            t1 = z({}, tZ, { view: 0, detail: 0 }),
            t2 = tX(t1),
            t4 = z({}, t1, {
              screenX: 0,
              screenY: 0,
              clientX: 0,
              clientY: 0,
              pageX: 0,
              pageY: 0,
              ctrlKey: 0,
              shiftKey: 0,
              altKey: 0,
              metaKey: 0,
              getModifierState: ra,
              button: 0,
              buttons: 0,
              relatedTarget: function (e) {
                return void 0 === e.relatedTarget
                  ? e.fromElement === e.srcElement
                    ? e.toElement
                    : e.fromElement
                  : e.relatedTarget;
              },
              movementX: function (e) {
                return "movementX" in e
                  ? e.movementX
                  : (e !== tJ &&
                      (tJ && "mousemove" === e.type
                        ? ((tV = e.screenX - tJ.screenX),
                          (tY = e.screenY - tJ.screenY))
                        : (tY = tV = 0),
                      (tJ = e)),
                    tV);
              },
              movementY: function (e) {
                return "movementY" in e ? e.movementY : tY;
              },
            }),
            t3 = tX(t4),
            t5 = tX(z({}, t4, { dataTransfer: 0 })),
            t6 = tX(z({}, t1, { relatedTarget: 0 })),
            t8 = tX(
              z({}, tZ, { animationName: 0, elapsedTime: 0, pseudoElement: 0 })
            ),
            t9 = tX(
              z({}, tZ, {
                clipboardData: function (e) {
                  return "clipboardData" in e
                    ? e.clipboardData
                    : window.clipboardData;
                },
              })
            ),
            t7 = tX(z({}, tZ, { data: 0 })),
            re = {
              Esc: "Escape",
              Spacebar: " ",
              Left: "ArrowLeft",
              Up: "ArrowUp",
              Right: "ArrowRight",
              Down: "ArrowDown",
              Del: "Delete",
              Win: "OS",
              Menu: "ContextMenu",
              Apps: "ContextMenu",
              Scroll: "ScrollLock",
              MozPrintableKey: "Unidentified",
            },
            rt = {
              8: "Backspace",
              9: "Tab",
              12: "Clear",
              13: "Enter",
              16: "Shift",
              17: "Control",
              18: "Alt",
              19: "Pause",
              20: "CapsLock",
              27: "Escape",
              32: " ",
              33: "PageUp",
              34: "PageDown",
              35: "End",
              36: "Home",
              37: "ArrowLeft",
              38: "ArrowUp",
              39: "ArrowRight",
              40: "ArrowDown",
              45: "Insert",
              46: "Delete",
              112: "F1",
              113: "F2",
              114: "F3",
              115: "F4",
              116: "F5",
              117: "F6",
              118: "F7",
              119: "F8",
              120: "F9",
              121: "F10",
              122: "F11",
              123: "F12",
              144: "NumLock",
              145: "ScrollLock",
              224: "Meta",
            },
            rr = {
              Alt: "altKey",
              Control: "ctrlKey",
              Meta: "metaKey",
              Shift: "shiftKey",
            };
          function rn(e) {
            var t = this.nativeEvent;
            return t.getModifierState
              ? t.getModifierState(e)
              : !!(e = rr[e]) && !!t[e];
          }
          function ra() {
            return rn;
          }
          var rs = tX(
              z({}, t1, {
                key: function (e) {
                  if (e.key) {
                    var t = re[e.key] || e.key;
                    if ("Unidentified" !== t) return t;
                  }
                  return "keypress" === e.type
                    ? 13 === (e = tH(e))
                      ? "Enter"
                      : String.fromCharCode(e)
                    : "keydown" === e.type || "keyup" === e.type
                    ? rt[e.keyCode] || "Unidentified"
                    : "";
                },
                code: 0,
                location: 0,
                ctrlKey: 0,
                shiftKey: 0,
                altKey: 0,
                metaKey: 0,
                repeat: 0,
                locale: 0,
                getModifierState: ra,
                charCode: function (e) {
                  return "keypress" === e.type ? tH(e) : 0;
                },
                keyCode: function (e) {
                  return "keydown" === e.type || "keyup" === e.type
                    ? e.keyCode
                    : 0;
                },
                which: function (e) {
                  return "keypress" === e.type
                    ? tH(e)
                    : "keydown" === e.type || "keyup" === e.type
                    ? e.keyCode
                    : 0;
                },
              })
            ),
            ri = tX(
              z({}, t4, {
                pointerId: 0,
                width: 0,
                height: 0,
                pressure: 0,
                tangentialPressure: 0,
                tiltX: 0,
                tiltY: 0,
                twist: 0,
                pointerType: 0,
                isPrimary: 0,
              })
            ),
            ro = tX(
              z({}, t1, {
                touches: 0,
                targetTouches: 0,
                changedTouches: 0,
                altKey: 0,
                metaKey: 0,
                ctrlKey: 0,
                shiftKey: 0,
                getModifierState: ra,
              })
            ),
            rl = tX(
              z({}, tZ, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 })
            ),
            ru = tX(
              z({}, t4, {
                deltaX: function (e) {
                  return "deltaX" in e
                    ? e.deltaX
                    : "wheelDeltaX" in e
                    ? -e.wheelDeltaX
                    : 0;
                },
                deltaY: function (e) {
                  return "deltaY" in e
                    ? e.deltaY
                    : "wheelDeltaY" in e
                    ? -e.wheelDeltaY
                    : "wheelDelta" in e
                    ? -e.wheelDelta
                    : 0;
                },
                deltaZ: 0,
                deltaMode: 0,
              })
            ),
            rc = [9, 13, 27, 32],
            rd = y && "CompositionEvent" in window,
            rf = null;
          y && "documentMode" in document && (rf = document.documentMode);
          var rh = y && "TextEvent" in window && !rf,
            rp = y && (!rd || (rf && 8 < rf && 11 >= rf)),
            rm = !1;
          function ry(e, t) {
            switch (e) {
              case "keyup":
                return -1 !== rc.indexOf(t.keyCode);
              case "keydown":
                return 229 !== t.keyCode;
              case "keypress":
              case "mousedown":
              case "focusout":
                return !0;
              default:
                return !1;
            }
          }
          function rg(e) {
            return "object" == typeof (e = e.detail) && "data" in e
              ? e.data
              : null;
          }
          var rv = !1,
            rb = {
              color: !0,
              date: !0,
              datetime: !0,
              "datetime-local": !0,
              email: !0,
              month: !0,
              number: !0,
              password: !0,
              range: !0,
              search: !0,
              tel: !0,
              text: !0,
              time: !0,
              url: !0,
              week: !0,
            };
          function r_(e) {
            var t = e && e.nodeName && e.nodeName.toLowerCase();
            return "input" === t ? !!rb[e.type] : "textarea" === t;
          }
          function rw(e, t, r, n) {
            eT(n),
              0 < (t = nu(t, "onChange")).length &&
                ((r = new t0("onChange", "change", null, r, n)),
                e.push({ event: r, listeners: t }));
          }
          var rx = null,
            rS = null;
          function rk(e) {
            nt(e, 0);
          }
          function rE(e) {
            if (V(nF(e))) return e;
          }
          function rj(e, t) {
            if ("change" === e) return t;
          }
          var rC = !1;
          if (y) {
            if (y) {
              var rM = "oninput" in document;
              if (!rM) {
                var rT = document.createElement("div");
                rT.setAttribute("oninput", "return;"),
                  (rM = "function" == typeof rT.oninput);
              }
              n = rM;
            } else n = !1;
            rC = n && (!document.documentMode || 9 < document.documentMode);
          }
          function rI() {
            rx && (rx.detachEvent("onpropertychange", rP), (rS = rx = null));
          }
          function rP(e) {
            if ("value" === e.propertyName && rE(rS)) {
              var t = [];
              rw(t, rS, e, ek(e)), eA(rk, t);
            }
          }
          function rR(e, t, r) {
            "focusin" === e
              ? (rI(),
                (rx = t),
                (rS = r),
                rx.attachEvent("onpropertychange", rP))
              : "focusout" === e && rI();
          }
          function rN(e) {
            if ("selectionchange" === e || "keyup" === e || "keydown" === e)
              return rE(rS);
          }
          function rA(e, t) {
            if ("click" === e) return rE(t);
          }
          function rO(e, t) {
            if ("input" === e || "change" === e) return rE(t);
          }
          var rG =
            "function" == typeof Object.is
              ? Object.is
              : function (e, t) {
                  return (
                    (e === t && (0 !== e || 1 / e == 1 / t)) ||
                    (e != e && t != t)
                  );
                };
          function rF(e, t) {
            if (rG(e, t)) return !0;
            if (
              "object" != typeof e ||
              null === e ||
              "object" != typeof t ||
              null === t
            )
              return !1;
            var r = Object.keys(e),
              n = Object.keys(t);
            if (r.length !== n.length) return !1;
            for (n = 0; n < r.length; n++) {
              var a = r[n];
              if (!g.call(t, a) || !rG(e[a], t[a])) return !1;
            }
            return !0;
          }
          function rL(e) {
            for (; e && e.firstChild; ) e = e.firstChild;
            return e;
          }
          function rU(e, t) {
            var r,
              n = rL(e);
            for (e = 0; n; ) {
              if (3 === n.nodeType) {
                if (((r = e + n.textContent.length), e <= t && r >= t))
                  return { node: n, offset: t - e };
                e = r;
              }
              e: {
                for (; n; ) {
                  if (n.nextSibling) {
                    n = n.nextSibling;
                    break e;
                  }
                  n = n.parentNode;
                }
                n = void 0;
              }
              n = rL(n);
            }
          }
          function rq() {
            for (var e = window, t = Y(); t instanceof e.HTMLIFrameElement; ) {
              try {
                var r = "string" == typeof t.contentWindow.location.href;
              } catch (e) {
                r = !1;
              }
              if (r) e = t.contentWindow;
              else break;
              t = Y(e.document);
            }
            return t;
          }
          function rD(e) {
            var t = e && e.nodeName && e.nodeName.toLowerCase();
            return (
              t &&
              (("input" === t &&
                ("text" === e.type ||
                  "search" === e.type ||
                  "tel" === e.type ||
                  "url" === e.type ||
                  "password" === e.type)) ||
                "textarea" === t ||
                "true" === e.contentEditable)
            );
          }
          var rQ =
              y && "documentMode" in document && 11 >= document.documentMode,
            rz = null,
            r$ = null,
            rB = null,
            rH = !1;
          function rK(e, t, r) {
            var n =
              r.window === r
                ? r.document
                : 9 === r.nodeType
                ? r
                : r.ownerDocument;
            rH ||
              null == rz ||
              rz !== Y(n) ||
              ((n =
                "selectionStart" in (n = rz) && rD(n)
                  ? { start: n.selectionStart, end: n.selectionEnd }
                  : {
                      anchorNode: (n = (
                        (n.ownerDocument && n.ownerDocument.defaultView) ||
                        window
                      ).getSelection()).anchorNode,
                      anchorOffset: n.anchorOffset,
                      focusNode: n.focusNode,
                      focusOffset: n.focusOffset,
                    }),
              (rB && rF(rB, n)) ||
                ((rB = n),
                0 < (n = nu(r$, "onSelect")).length &&
                  ((t = new t0("onSelect", "select", null, t, r)),
                  e.push({ event: t, listeners: n }),
                  (t.target = rz))));
          }
          function rW(e, t) {
            var r = {};
            return (
              (r[e.toLowerCase()] = t.toLowerCase()),
              (r["Webkit" + e] = "webkit" + t),
              (r["Moz" + e] = "moz" + t),
              r
            );
          }
          var rX = {
              animationend: rW("Animation", "AnimationEnd"),
              animationiteration: rW("Animation", "AnimationIteration"),
              animationstart: rW("Animation", "AnimationStart"),
              transitionend: rW("Transition", "TransitionEnd"),
            },
            rV = {},
            rY = {};
          function rJ(e) {
            if (rV[e]) return rV[e];
            if (!rX[e]) return e;
            var t,
              r = rX[e];
            for (t in r)
              if (r.hasOwnProperty(t) && t in rY) return (rV[e] = r[t]);
            return e;
          }
          y &&
            ((rY = document.createElement("div").style),
            "AnimationEvent" in window ||
              (delete rX.animationend.animation,
              delete rX.animationiteration.animation,
              delete rX.animationstart.animation),
            "TransitionEvent" in window || delete rX.transitionend.transition);
          var rZ = rJ("animationend"),
            r0 = rJ("animationiteration"),
            r1 = rJ("animationstart"),
            r2 = rJ("transitionend"),
            r4 = new Map(),
            r3 =
              "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
                " "
              );
          function r5(e, t) {
            r4.set(e, t), p(t, [e]);
          }
          for (var r6 = 0; r6 < r3.length; r6++) {
            var r8 = r3[r6];
            r5(r8.toLowerCase(), "on" + (r8[0].toUpperCase() + r8.slice(1)));
          }
          r5(rZ, "onAnimationEnd"),
            r5(r0, "onAnimationIteration"),
            r5(r1, "onAnimationStart"),
            r5("dblclick", "onDoubleClick"),
            r5("focusin", "onFocus"),
            r5("focusout", "onBlur"),
            r5(r2, "onTransitionEnd"),
            m("onMouseEnter", ["mouseout", "mouseover"]),
            m("onMouseLeave", ["mouseout", "mouseover"]),
            m("onPointerEnter", ["pointerout", "pointerover"]),
            m("onPointerLeave", ["pointerout", "pointerover"]),
            p(
              "onChange",
              "change click focusin focusout input keydown keyup selectionchange".split(
                " "
              )
            ),
            p(
              "onSelect",
              "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
                " "
              )
            ),
            p("onBeforeInput", [
              "compositionend",
              "keypress",
              "textInput",
              "paste",
            ]),
            p(
              "onCompositionEnd",
              "compositionend focusout keydown keypress keyup mousedown".split(
                " "
              )
            ),
            p(
              "onCompositionStart",
              "compositionstart focusout keydown keypress keyup mousedown".split(
                " "
              )
            ),
            p(
              "onCompositionUpdate",
              "compositionupdate focusout keydown keypress keyup mousedown".split(
                " "
              )
            );
          var r9 =
              "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
                " "
              ),
            r7 = new Set(
              "cancel close invalid load scroll toggle".split(" ").concat(r9)
            );
          function ne(e, t, r) {
            var n = e.type || "unknown-event";
            (e.currentTarget = r),
              (function (e, t, r, n, a, s, i, o, l) {
                if ((e$.apply(this, arguments), eU)) {
                  if (eU) {
                    var u = eq;
                    (eU = !1), (eq = null);
                  } else throw Error(d(198));
                  eD || ((eD = !0), (eQ = u));
                }
              })(n, t, void 0, e),
              (e.currentTarget = null);
          }
          function nt(e, t) {
            t = 0 != (4 & t);
            for (var r = 0; r < e.length; r++) {
              var n = e[r],
                a = n.event;
              n = n.listeners;
              e: {
                var s = void 0;
                if (t)
                  for (var i = n.length - 1; 0 <= i; i--) {
                    var o = n[i],
                      l = o.instance,
                      u = o.currentTarget;
                    if (((o = o.listener), l !== s && a.isPropagationStopped()))
                      break e;
                    ne(a, o, u), (s = l);
                  }
                else
                  for (i = 0; i < n.length; i++) {
                    if (
                      ((l = (o = n[i]).instance),
                      (u = o.currentTarget),
                      (o = o.listener),
                      l !== s && a.isPropagationStopped())
                    )
                      break e;
                    ne(a, o, u), (s = l);
                  }
              }
            }
            if (eD) throw ((e = eQ), (eD = !1), (eQ = null), e);
          }
          function nr(e, t) {
            var r = t[nR];
            void 0 === r && (r = t[nR] = new Set());
            var n = e + "__bubble";
            r.has(n) || (ni(t, e, 2, !1), r.add(n));
          }
          function nn(e, t, r) {
            var n = 0;
            t && (n |= 4), ni(r, e, n, t);
          }
          var na = "_reactListening" + Math.random().toString(36).slice(2);
          function ns(e) {
            if (!e[na]) {
              (e[na] = !0),
                f.forEach(function (t) {
                  "selectionchange" !== t &&
                    (r7.has(t) || nn(t, !1, e), nn(t, !0, e));
                });
              var t = 9 === e.nodeType ? e : e.ownerDocument;
              null === t ||
                t[na] ||
                ((t[na] = !0), nn("selectionchange", !1, t));
            }
          }
          function ni(e, t, r, n) {
            switch (tD(t)) {
              case 1:
                var a = tG;
                break;
              case 4:
                a = tF;
                break;
              default:
                a = tL;
            }
            (r = a.bind(null, t, r, e)),
              (a = void 0),
              eG &&
                ("touchstart" === t || "touchmove" === t || "wheel" === t) &&
                (a = !0),
              n
                ? void 0 !== a
                  ? e.addEventListener(t, r, { capture: !0, passive: a })
                  : e.addEventListener(t, r, !0)
                : void 0 !== a
                ? e.addEventListener(t, r, { passive: a })
                : e.addEventListener(t, r, !1);
          }
          function no(e, t, r, n, a) {
            var s = n;
            if (0 == (1 & t) && 0 == (2 & t) && null !== n)
              e: for (;;) {
                if (null === n) return;
                var i = n.tag;
                if (3 === i || 4 === i) {
                  var o = n.stateNode.containerInfo;
                  if (o === a || (8 === o.nodeType && o.parentNode === a))
                    break;
                  if (4 === i)
                    for (i = n.return; null !== i; ) {
                      var l = i.tag;
                      if (
                        (3 === l || 4 === l) &&
                        ((l = i.stateNode.containerInfo) === a ||
                          (8 === l.nodeType && l.parentNode === a))
                      )
                        return;
                      i = i.return;
                    }
                  for (; null !== o; ) {
                    if (null === (i = nO(o))) return;
                    if (5 === (l = i.tag) || 6 === l) {
                      n = s = i;
                      continue e;
                    }
                    o = o.parentNode;
                  }
                }
                n = n.return;
              }
            eA(function () {
              var n = s,
                a = ek(r),
                i = [];
              e: {
                var o = r4.get(e);
                if (void 0 !== o) {
                  var l = t0,
                    u = e;
                  switch (e) {
                    case "keypress":
                      if (0 === tH(r)) break e;
                    case "keydown":
                    case "keyup":
                      l = rs;
                      break;
                    case "focusin":
                      (u = "focus"), (l = t6);
                      break;
                    case "focusout":
                      (u = "blur"), (l = t6);
                      break;
                    case "beforeblur":
                    case "afterblur":
                      l = t6;
                      break;
                    case "click":
                      if (2 === r.button) break e;
                    case "auxclick":
                    case "dblclick":
                    case "mousedown":
                    case "mousemove":
                    case "mouseup":
                    case "mouseout":
                    case "mouseover":
                    case "contextmenu":
                      l = t3;
                      break;
                    case "drag":
                    case "dragend":
                    case "dragenter":
                    case "dragexit":
                    case "dragleave":
                    case "dragover":
                    case "dragstart":
                    case "drop":
                      l = t5;
                      break;
                    case "touchcancel":
                    case "touchend":
                    case "touchmove":
                    case "touchstart":
                      l = ro;
                      break;
                    case rZ:
                    case r0:
                    case r1:
                      l = t8;
                      break;
                    case r2:
                      l = rl;
                      break;
                    case "scroll":
                      l = t2;
                      break;
                    case "wheel":
                      l = ru;
                      break;
                    case "copy":
                    case "cut":
                    case "paste":
                      l = t9;
                      break;
                    case "gotpointercapture":
                    case "lostpointercapture":
                    case "pointercancel":
                    case "pointerdown":
                    case "pointermove":
                    case "pointerout":
                    case "pointerover":
                    case "pointerup":
                      l = ri;
                  }
                  var c = 0 != (4 & t),
                    d = !c && "scroll" === e,
                    f = c ? (null !== o ? o + "Capture" : null) : o;
                  c = [];
                  for (var h, p = n; null !== p; ) {
                    var m = (h = p).stateNode;
                    if (
                      (5 === h.tag &&
                        null !== m &&
                        ((h = m),
                        null !== f &&
                          null != (m = eO(p, f)) &&
                          c.push(nl(p, m, h))),
                      d)
                    )
                      break;
                    p = p.return;
                  }
                  0 < c.length &&
                    ((o = new l(o, u, null, r, a)),
                    i.push({ event: o, listeners: c }));
                }
              }
              if (0 == (7 & t)) {
                if (
                  ((o = "mouseover" === e || "pointerover" === e),
                  (l = "mouseout" === e || "pointerout" === e),
                  !(
                    o &&
                    r !== eS &&
                    (u = r.relatedTarget || r.fromElement) &&
                    (nO(u) || u[nP])
                  ) &&
                    (l || o) &&
                    ((o =
                      a.window === a
                        ? a
                        : (o = a.ownerDocument)
                        ? o.defaultView || o.parentWindow
                        : window),
                    l
                      ? ((u = r.relatedTarget || r.toElement),
                        (l = n),
                        null !== (u = u ? nO(u) : null) &&
                          ((d = eB(u)),
                          u !== d || (5 !== u.tag && 6 !== u.tag)) &&
                          (u = null))
                      : ((l = null), (u = n)),
                    l !== u))
                ) {
                  if (
                    ((c = t3),
                    (m = "onMouseLeave"),
                    (f = "onMouseEnter"),
                    (p = "mouse"),
                    ("pointerout" === e || "pointerover" === e) &&
                      ((c = ri),
                      (m = "onPointerLeave"),
                      (f = "onPointerEnter"),
                      (p = "pointer")),
                    (d = null == l ? o : nF(l)),
                    (h = null == u ? o : nF(u)),
                    ((o = new c(m, p + "leave", l, r, a)).target = d),
                    (o.relatedTarget = h),
                    (m = null),
                    nO(a) === n &&
                      (((c = new c(f, p + "enter", u, r, a)).target = h),
                      (c.relatedTarget = d),
                      (m = c)),
                    (d = m),
                    l && u)
                  )
                    t: {
                      for (c = l, f = u, p = 0, h = c; h; h = nc(h)) p++;
                      for (h = 0, m = f; m; m = nc(m)) h++;
                      for (; 0 < p - h; ) (c = nc(c)), p--;
                      for (; 0 < h - p; ) (f = nc(f)), h--;
                      for (; p--; ) {
                        if (c === f || (null !== f && c === f.alternate))
                          break t;
                        (c = nc(c)), (f = nc(f));
                      }
                      c = null;
                    }
                  else c = null;
                  null !== l && nd(i, o, l, c, !1),
                    null !== u && null !== d && nd(i, d, u, c, !0);
                }
                e: {
                  if (
                    "select" ===
                      (l =
                        (o = n ? nF(n) : window).nodeName &&
                        o.nodeName.toLowerCase()) ||
                    ("input" === l && "file" === o.type)
                  )
                    var y,
                      g = rj;
                  else if (r_(o)) {
                    if (rC) g = rO;
                    else {
                      g = rN;
                      var v = rR;
                    }
                  } else
                    (l = o.nodeName) &&
                      "input" === l.toLowerCase() &&
                      ("checkbox" === o.type || "radio" === o.type) &&
                      (g = rA);
                  if (g && (g = g(e, n))) {
                    rw(i, g, r, a);
                    break e;
                  }
                  v && v(e, o, n),
                    "focusout" === e &&
                      (v = o._wrapperState) &&
                      v.controlled &&
                      "number" === o.type &&
                      en(o, "number", o.value);
                }
                switch (((v = n ? nF(n) : window), e)) {
                  case "focusin":
                    (r_(v) || "true" === v.contentEditable) &&
                      ((rz = v), (r$ = n), (rB = null));
                    break;
                  case "focusout":
                    rB = r$ = rz = null;
                    break;
                  case "mousedown":
                    rH = !0;
                    break;
                  case "contextmenu":
                  case "mouseup":
                  case "dragend":
                    (rH = !1), rK(i, r, a);
                    break;
                  case "selectionchange":
                    if (rQ) break;
                  case "keydown":
                  case "keyup":
                    rK(i, r, a);
                }
                if (rd)
                  t: {
                    switch (e) {
                      case "compositionstart":
                        var b = "onCompositionStart";
                        break t;
                      case "compositionend":
                        b = "onCompositionEnd";
                        break t;
                      case "compositionupdate":
                        b = "onCompositionUpdate";
                        break t;
                    }
                    b = void 0;
                  }
                else
                  rv
                    ? ry(e, r) && (b = "onCompositionEnd")
                    : "keydown" === e &&
                      229 === r.keyCode &&
                      (b = "onCompositionStart");
                b &&
                  (rp &&
                    "ko" !== r.locale &&
                    (rv || "onCompositionStart" !== b
                      ? "onCompositionEnd" === b && rv && (y = tB())
                      : ((tz = "value" in (tQ = a) ? tQ.value : tQ.textContent),
                        (rv = !0))),
                  0 < (v = nu(n, b)).length &&
                    ((b = new t7(b, e, null, r, a)),
                    i.push({ event: b, listeners: v }),
                    y ? (b.data = y) : null !== (y = rg(r)) && (b.data = y))),
                  (y = rh
                    ? (function (e, t) {
                        switch (e) {
                          case "compositionend":
                            return rg(t);
                          case "keypress":
                            if (32 !== t.which) return null;
                            return (rm = !0), " ";
                          case "textInput":
                            return " " === (e = t.data) && rm ? null : e;
                          default:
                            return null;
                        }
                      })(e, r)
                    : (function (e, t) {
                        if (rv)
                          return "compositionend" === e || (!rd && ry(e, t))
                            ? ((e = tB()), (t$ = tz = tQ = null), (rv = !1), e)
                            : null;
                        switch (e) {
                          case "paste":
                          default:
                            return null;
                          case "keypress":
                            if (
                              !(t.ctrlKey || t.altKey || t.metaKey) ||
                              (t.ctrlKey && t.altKey)
                            ) {
                              if (t.char && 1 < t.char.length) return t.char;
                              if (t.which) return String.fromCharCode(t.which);
                            }
                            return null;
                          case "compositionend":
                            return rp && "ko" !== t.locale ? null : t.data;
                        }
                      })(e, r)) &&
                    0 < (n = nu(n, "onBeforeInput")).length &&
                    ((a = new t7("onBeforeInput", "beforeinput", null, r, a)),
                    i.push({ event: a, listeners: n }),
                    (a.data = y));
              }
              nt(i, t);
            });
          }
          function nl(e, t, r) {
            return { instance: e, listener: t, currentTarget: r };
          }
          function nu(e, t) {
            for (var r = t + "Capture", n = []; null !== e; ) {
              var a = e,
                s = a.stateNode;
              5 === a.tag &&
                null !== s &&
                ((a = s),
                null != (s = eO(e, r)) && n.unshift(nl(e, s, a)),
                null != (s = eO(e, t)) && n.push(nl(e, s, a))),
                (e = e.return);
            }
            return n;
          }
          function nc(e) {
            if (null === e) return null;
            do e = e.return;
            while (e && 5 !== e.tag);
            return e || null;
          }
          function nd(e, t, r, n, a) {
            for (var s = t._reactName, i = []; null !== r && r !== n; ) {
              var o = r,
                l = o.alternate,
                u = o.stateNode;
              if (null !== l && l === n) break;
              5 === o.tag &&
                null !== u &&
                ((o = u),
                a
                  ? null != (l = eO(r, s)) && i.unshift(nl(r, l, o))
                  : a || (null != (l = eO(r, s)) && i.push(nl(r, l, o)))),
                (r = r.return);
            }
            0 !== i.length && e.push({ event: t, listeners: i });
          }
          var nf = /\r\n?/g,
            nh = /\u0000|\uFFFD/g;
          function np(e) {
            return ("string" == typeof e ? e : "" + e)
              .replace(nf, "\n")
              .replace(nh, "");
          }
          function nm(e, t, r) {
            if (((t = np(t)), np(e) !== t && r)) throw Error(d(425));
          }
          function ny() {}
          var ng = null,
            nv = null;
          function nb(e, t) {
            return (
              "textarea" === e ||
              "noscript" === e ||
              "string" == typeof t.children ||
              "number" == typeof t.children ||
              ("object" == typeof t.dangerouslySetInnerHTML &&
                null !== t.dangerouslySetInnerHTML &&
                null != t.dangerouslySetInnerHTML.__html)
            );
          }
          var n_ = "function" == typeof setTimeout ? setTimeout : void 0,
            nw = "function" == typeof clearTimeout ? clearTimeout : void 0,
            nx = "function" == typeof Promise ? Promise : void 0,
            nS =
              "function" == typeof queueMicrotask
                ? queueMicrotask
                : void 0 !== nx
                ? function (e) {
                    return nx.resolve(null).then(e).catch(nk);
                  }
                : n_;
          function nk(e) {
            setTimeout(function () {
              throw e;
            });
          }
          function nE(e, t) {
            var r = t,
              n = 0;
            do {
              var a = r.nextSibling;
              if ((e.removeChild(r), a && 8 === a.nodeType)) {
                if ("/$" === (r = a.data)) {
                  if (0 === n) {
                    e.removeChild(a), tN(t);
                    return;
                  }
                  n--;
                } else ("$" !== r && "$?" !== r && "$!" !== r) || n++;
              }
              r = a;
            } while (r);
            tN(t);
          }
          function nj(e) {
            for (; null != e; e = e.nextSibling) {
              var t = e.nodeType;
              if (1 === t || 3 === t) break;
              if (8 === t) {
                if ("$" === (t = e.data) || "$!" === t || "$?" === t) break;
                if ("/$" === t) return null;
              }
            }
            return e;
          }
          function nC(e) {
            e = e.previousSibling;
            for (var t = 0; e; ) {
              if (8 === e.nodeType) {
                var r = e.data;
                if ("$" === r || "$!" === r || "$?" === r) {
                  if (0 === t) return e;
                  t--;
                } else "/$" === r && t++;
              }
              e = e.previousSibling;
            }
            return null;
          }
          var nM = Math.random().toString(36).slice(2),
            nT = "__reactFiber$" + nM,
            nI = "__reactProps$" + nM,
            nP = "__reactContainer$" + nM,
            nR = "__reactEvents$" + nM,
            nN = "__reactListeners$" + nM,
            nA = "__reactHandles$" + nM;
          function nO(e) {
            var t = e[nT];
            if (t) return t;
            for (var r = e.parentNode; r; ) {
              if ((t = r[nP] || r[nT])) {
                if (
                  ((r = t.alternate),
                  null !== t.child || (null !== r && null !== r.child))
                )
                  for (e = nC(e); null !== e; ) {
                    if ((r = e[nT])) return r;
                    e = nC(e);
                  }
                return t;
              }
              r = (e = r).parentNode;
            }
            return null;
          }
          function nG(e) {
            return (e = e[nT] || e[nP]) &&
              (5 === e.tag || 6 === e.tag || 13 === e.tag || 3 === e.tag)
              ? e
              : null;
          }
          function nF(e) {
            if (5 === e.tag || 6 === e.tag) return e.stateNode;
            throw Error(d(33));
          }
          function nL(e) {
            return e[nI] || null;
          }
          var nU = [],
            nq = -1;
          function nD(e) {
            return { current: e };
          }
          function nQ(e) {
            0 > nq || ((e.current = nU[nq]), (nU[nq] = null), nq--);
          }
          function nz(e, t) {
            (nU[++nq] = e.current), (e.current = t);
          }
          var n$ = {},
            nB = nD(n$),
            nH = nD(!1),
            nK = n$;
          function nW(e, t) {
            var r = e.type.contextTypes;
            if (!r) return n$;
            var n = e.stateNode;
            if (n && n.__reactInternalMemoizedUnmaskedChildContext === t)
              return n.__reactInternalMemoizedMaskedChildContext;
            var a,
              s = {};
            for (a in r) s[a] = t[a];
            return (
              n &&
                (((e =
                  e.stateNode).__reactInternalMemoizedUnmaskedChildContext = t),
                (e.__reactInternalMemoizedMaskedChildContext = s)),
              s
            );
          }
          function nX(e) {
            return null != (e = e.childContextTypes);
          }
          function nV() {
            nQ(nH), nQ(nB);
          }
          function nY(e, t, r) {
            if (nB.current !== n$) throw Error(d(168));
            nz(nB, t), nz(nH, r);
          }
          function nJ(e, t, r) {
            var n = e.stateNode;
            if (
              ((t = t.childContextTypes),
              "function" != typeof n.getChildContext)
            )
              return r;
            for (var a in (n = n.getChildContext()))
              if (!(a in t))
                throw Error(
                  d(
                    108,
                    (function (e) {
                      var t = e.type;
                      switch (e.tag) {
                        case 24:
                          return "Cache";
                        case 9:
                          return (t.displayName || "Context") + ".Consumer";
                        case 10:
                          return (
                            (t._context.displayName || "Context") + ".Provider"
                          );
                        case 18:
                          return "DehydratedFragment";
                        case 11:
                          return (
                            (e = (e = t.render).displayName || e.name || ""),
                            t.displayName ||
                              ("" !== e
                                ? "ForwardRef(" + e + ")"
                                : "ForwardRef")
                          );
                        case 7:
                          return "Fragment";
                        case 5:
                          return t;
                        case 4:
                          return "Portal";
                        case 3:
                          return "Root";
                        case 6:
                          return "Text";
                        case 16:
                          return (function e(t) {
                            if (null == t) return null;
                            if ("function" == typeof t)
                              return t.displayName || t.name || null;
                            if ("string" == typeof t) return t;
                            switch (t) {
                              case T:
                                return "Fragment";
                              case M:
                                return "Portal";
                              case P:
                                return "Profiler";
                              case I:
                                return "StrictMode";
                              case O:
                                return "Suspense";
                              case G:
                                return "SuspenseList";
                            }
                            if ("object" == typeof t)
                              switch (t.$$typeof) {
                                case N:
                                  return (
                                    (t.displayName || "Context") + ".Consumer"
                                  );
                                case R:
                                  return (
                                    (t._context.displayName || "Context") +
                                    ".Provider"
                                  );
                                case A:
                                  var r = t.render;
                                  return (
                                    (t = t.displayName) ||
                                      (t =
                                        "" !==
                                        (t = r.displayName || r.name || "")
                                          ? "ForwardRef(" + t + ")"
                                          : "ForwardRef"),
                                    t
                                  );
                                case F:
                                  return null !== (r = t.displayName || null)
                                    ? r
                                    : e(t.type) || "Memo";
                                case L:
                                  (r = t._payload), (t = t._init);
                                  try {
                                    return e(t(r));
                                  } catch (e) {}
                              }
                            return null;
                          })(t);
                        case 8:
                          return t === I ? "StrictMode" : "Mode";
                        case 22:
                          return "Offscreen";
                        case 12:
                          return "Profiler";
                        case 21:
                          return "Scope";
                        case 13:
                          return "Suspense";
                        case 19:
                          return "SuspenseList";
                        case 25:
                          return "TracingMarker";
                        case 1:
                        case 0:
                        case 17:
                        case 2:
                        case 14:
                        case 15:
                          if ("function" == typeof t)
                            return t.displayName || t.name || null;
                          if ("string" == typeof t) return t;
                      }
                      return null;
                    })(e) || "Unknown",
                    a
                  )
                );
            return z({}, r, n);
          }
          function nZ(e) {
            return (
              (e =
                ((e = e.stateNode) &&
                  e.__reactInternalMemoizedMergedChildContext) ||
                n$),
              (nK = nB.current),
              nz(nB, e),
              nz(nH, nH.current),
              !0
            );
          }
          function n0(e, t, r) {
            var n = e.stateNode;
            if (!n) throw Error(d(169));
            r
              ? ((e = nJ(e, t, nK)),
                (n.__reactInternalMemoizedMergedChildContext = e),
                nQ(nH),
                nQ(nB),
                nz(nB, e))
              : nQ(nH),
              nz(nH, r);
          }
          var n1 = null,
            n2 = !1,
            n4 = !1;
          function n3(e) {
            null === n1 ? (n1 = [e]) : n1.push(e);
          }
          function n5() {
            if (!n4 && null !== n1) {
              n4 = !0;
              var e = 0,
                t = tc;
              try {
                var r = n1;
                for (tc = 1; e < r.length; e++) {
                  var n = r[e];
                  do n = n(!0);
                  while (null !== n);
                }
                (n1 = null), (n2 = !1);
              } catch (t) {
                throw (null !== n1 && (n1 = n1.slice(e + 1)), eX(e1, n5), t);
              } finally {
                (tc = t), (n4 = !1);
              }
            }
            return null;
          }
          var n6 = [],
            n8 = 0,
            n9 = null,
            n7 = 0,
            ae = [],
            at = 0,
            ar = null,
            an = 1,
            aa = "";
          function as(e, t) {
            (n6[n8++] = n7), (n6[n8++] = n9), (n9 = e), (n7 = t);
          }
          function ai(e, t, r) {
            (ae[at++] = an), (ae[at++] = aa), (ae[at++] = ar), (ar = e);
            var n = an;
            e = aa;
            var a = 32 - e9(n) - 1;
            (n &= ~(1 << a)), (r += 1);
            var s = 32 - e9(t) + a;
            if (30 < s) {
              var i = a - (a % 5);
              (s = (n & ((1 << i) - 1)).toString(32)),
                (n >>= i),
                (a -= i),
                (an = (1 << (32 - e9(t) + a)) | (r << a) | n),
                (aa = s + e);
            } else (an = (1 << s) | (r << a) | n), (aa = e);
          }
          function ao(e) {
            null !== e.return && (as(e, 1), ai(e, 1, 0));
          }
          function al(e) {
            for (; e === n9; )
              (n9 = n6[--n8]),
                (n6[n8] = null),
                (n7 = n6[--n8]),
                (n6[n8] = null);
            for (; e === ar; )
              (ar = ae[--at]),
                (ae[at] = null),
                (aa = ae[--at]),
                (ae[at] = null),
                (an = ae[--at]),
                (ae[at] = null);
          }
          var au = null,
            ac = null,
            ad = !1,
            af = null;
          function ah(e, t) {
            var r = oX(5, null, null, 0);
            (r.elementType = "DELETED"),
              (r.stateNode = t),
              (r.return = e),
              null === (t = e.deletions)
                ? ((e.deletions = [r]), (e.flags |= 16))
                : t.push(r);
          }
          function ap(e, t) {
            switch (e.tag) {
              case 5:
                var r = e.type;
                return (
                  null !==
                    (t =
                      1 !== t.nodeType ||
                      r.toLowerCase() !== t.nodeName.toLowerCase()
                        ? null
                        : t) &&
                  ((e.stateNode = t), (au = e), (ac = nj(t.firstChild)), !0)
                );
              case 6:
                return (
                  null !==
                    (t =
                      "" === e.pendingProps || 3 !== t.nodeType ? null : t) &&
                  ((e.stateNode = t), (au = e), (ac = null), !0)
                );
              case 13:
                return (
                  null !== (t = 8 !== t.nodeType ? null : t) &&
                  ((r = null !== ar ? { id: an, overflow: aa } : null),
                  (e.memoizedState = {
                    dehydrated: t,
                    treeContext: r,
                    retryLane: 1073741824,
                  }),
                  ((r = oX(18, null, null, 0)).stateNode = t),
                  (r.return = e),
                  (e.child = r),
                  (au = e),
                  (ac = null),
                  !0)
                );
              default:
                return !1;
            }
          }
          function am(e) {
            return 0 != (1 & e.mode) && 0 == (128 & e.flags);
          }
          function ay(e) {
            if (ad) {
              var t = ac;
              if (t) {
                var r = t;
                if (!ap(e, t)) {
                  if (am(e)) throw Error(d(418));
                  t = nj(r.nextSibling);
                  var n = au;
                  t && ap(e, t)
                    ? ah(n, r)
                    : ((e.flags = (-4097 & e.flags) | 2), (ad = !1), (au = e));
                }
              } else {
                if (am(e)) throw Error(d(418));
                (e.flags = (-4097 & e.flags) | 2), (ad = !1), (au = e);
              }
            }
          }
          function ag(e) {
            for (
              e = e.return;
              null !== e && 5 !== e.tag && 3 !== e.tag && 13 !== e.tag;

            )
              e = e.return;
            au = e;
          }
          function av(e) {
            if (e !== au) return !1;
            if (!ad) return ag(e), (ad = !0), !1;
            if (
              ((t = 3 !== e.tag) &&
                !(t = 5 !== e.tag) &&
                (t =
                  "head" !== (t = e.type) &&
                  "body" !== t &&
                  !nb(e.type, e.memoizedProps)),
              t && (t = ac))
            ) {
              if (am(e)) throw (ab(), Error(d(418)));
              for (; t; ) ah(e, t), (t = nj(t.nextSibling));
            }
            if ((ag(e), 13 === e.tag)) {
              if (!(e = null !== (e = e.memoizedState) ? e.dehydrated : null))
                throw Error(d(317));
              e: {
                for (t = 0, e = e.nextSibling; e; ) {
                  if (8 === e.nodeType) {
                    var t,
                      r = e.data;
                    if ("/$" === r) {
                      if (0 === t) {
                        ac = nj(e.nextSibling);
                        break e;
                      }
                      t--;
                    } else ("$" !== r && "$!" !== r && "$?" !== r) || t++;
                  }
                  e = e.nextSibling;
                }
                ac = null;
              }
            } else ac = au ? nj(e.stateNode.nextSibling) : null;
            return !0;
          }
          function ab() {
            for (var e = ac; e; ) e = nj(e.nextSibling);
          }
          function a_() {
            (ac = au = null), (ad = !1);
          }
          function aw(e) {
            null === af ? (af = [e]) : af.push(e);
          }
          var ax = j.ReactCurrentBatchConfig;
          function aS(e, t) {
            if (e && e.defaultProps)
              for (var r in ((t = z({}, t)), (e = e.defaultProps)))
                void 0 === t[r] && (t[r] = e[r]);
            return t;
          }
          var ak = nD(null),
            aE = null,
            aj = null,
            aC = null;
          function aM() {
            aC = aj = aE = null;
          }
          function aT(e) {
            var t = ak.current;
            nQ(ak), (e._currentValue = t);
          }
          function aI(e, t, r) {
            for (; null !== e; ) {
              var n = e.alternate;
              if (
                ((e.childLanes & t) !== t
                  ? ((e.childLanes |= t), null !== n && (n.childLanes |= t))
                  : null !== n &&
                    (n.childLanes & t) !== t &&
                    (n.childLanes |= t),
                e === r)
              )
                break;
              e = e.return;
            }
          }
          function aP(e, t) {
            (aE = e),
              (aC = aj = null),
              null !== (e = e.dependencies) &&
                null !== e.firstContext &&
                (0 != (e.lanes & t) && (io = !0), (e.firstContext = null));
          }
          function aR(e) {
            var t = e._currentValue;
            if (aC !== e) {
              if (
                ((e = { context: e, memoizedValue: t, next: null }),
                null === aj)
              ) {
                if (null === aE) throw Error(d(308));
                (aj = e), (aE.dependencies = { lanes: 0, firstContext: e });
              } else aj = aj.next = e;
            }
            return t;
          }
          var aN = null;
          function aA(e) {
            null === aN ? (aN = [e]) : aN.push(e);
          }
          function aO(e, t, r, n) {
            var a = t.interleaved;
            return (
              null === a
                ? ((r.next = r), aA(t))
                : ((r.next = a.next), (a.next = r)),
              (t.interleaved = r),
              aG(e, n)
            );
          }
          function aG(e, t) {
            e.lanes |= t;
            var r = e.alternate;
            for (
              null !== r && (r.lanes |= t), r = e, e = e.return;
              null !== e;

            )
              (e.childLanes |= t),
                null !== (r = e.alternate) && (r.childLanes |= t),
                (r = e),
                (e = e.return);
            return 3 === r.tag ? r.stateNode : null;
          }
          var aF = !1;
          function aL(e) {
            e.updateQueue = {
              baseState: e.memoizedState,
              firstBaseUpdate: null,
              lastBaseUpdate: null,
              shared: { pending: null, interleaved: null, lanes: 0 },
              effects: null,
            };
          }
          function aU(e, t) {
            (e = e.updateQueue),
              t.updateQueue === e &&
                (t.updateQueue = {
                  baseState: e.baseState,
                  firstBaseUpdate: e.firstBaseUpdate,
                  lastBaseUpdate: e.lastBaseUpdate,
                  shared: e.shared,
                  effects: e.effects,
                });
          }
          function aq(e, t) {
            return {
              eventTime: e,
              lane: t,
              tag: 0,
              payload: null,
              callback: null,
              next: null,
            };
          }
          function aD(e, t, r) {
            var n = e.updateQueue;
            if (null === n) return null;
            if (((n = n.shared), 0 != (2 & i5))) {
              var a = n.pending;
              return (
                null === a ? (t.next = t) : ((t.next = a.next), (a.next = t)),
                (n.pending = t),
                aG(e, r)
              );
            }
            return (
              null === (a = n.interleaved)
                ? ((t.next = t), aA(n))
                : ((t.next = a.next), (a.next = t)),
              (n.interleaved = t),
              aG(e, r)
            );
          }
          function aQ(e, t, r) {
            if (
              null !== (t = t.updateQueue) &&
              ((t = t.shared), 0 != (4194240 & r))
            ) {
              var n = t.lanes;
              (n &= e.pendingLanes), (r |= n), (t.lanes = r), tu(e, r);
            }
          }
          function az(e, t) {
            var r = e.updateQueue,
              n = e.alternate;
            if (null !== n && r === (n = n.updateQueue)) {
              var a = null,
                s = null;
              if (null !== (r = r.firstBaseUpdate)) {
                do {
                  var i = {
                    eventTime: r.eventTime,
                    lane: r.lane,
                    tag: r.tag,
                    payload: r.payload,
                    callback: r.callback,
                    next: null,
                  };
                  null === s ? (a = s = i) : (s = s.next = i), (r = r.next);
                } while (null !== r);
                null === s ? (a = s = t) : (s = s.next = t);
              } else a = s = t;
              (r = {
                baseState: n.baseState,
                firstBaseUpdate: a,
                lastBaseUpdate: s,
                shared: n.shared,
                effects: n.effects,
              }),
                (e.updateQueue = r);
              return;
            }
            null === (e = r.lastBaseUpdate)
              ? (r.firstBaseUpdate = t)
              : (e.next = t),
              (r.lastBaseUpdate = t);
          }
          function a$(e, t, r, n) {
            var a = e.updateQueue;
            aF = !1;
            var s = a.firstBaseUpdate,
              i = a.lastBaseUpdate,
              o = a.shared.pending;
            if (null !== o) {
              a.shared.pending = null;
              var l = o,
                u = l.next;
              (l.next = null), null === i ? (s = u) : (i.next = u), (i = l);
              var c = e.alternate;
              null !== c &&
                (o = (c = c.updateQueue).lastBaseUpdate) !== i &&
                (null === o ? (c.firstBaseUpdate = u) : (o.next = u),
                (c.lastBaseUpdate = l));
            }
            if (null !== s) {
              var d = a.baseState;
              for (i = 0, c = u = l = null, o = s; ; ) {
                var f = o.lane,
                  h = o.eventTime;
                if ((n & f) === f) {
                  null !== c &&
                    (c = c.next =
                      {
                        eventTime: h,
                        lane: 0,
                        tag: o.tag,
                        payload: o.payload,
                        callback: o.callback,
                        next: null,
                      });
                  e: {
                    var p = e,
                      m = o;
                    switch (((f = t), (h = r), m.tag)) {
                      case 1:
                        if ("function" == typeof (p = m.payload)) {
                          d = p.call(h, d, f);
                          break e;
                        }
                        d = p;
                        break e;
                      case 3:
                        p.flags = (-65537 & p.flags) | 128;
                      case 0:
                        if (
                          null ==
                          (f =
                            "function" == typeof (p = m.payload)
                              ? p.call(h, d, f)
                              : p)
                        )
                          break e;
                        d = z({}, d, f);
                        break e;
                      case 2:
                        aF = !0;
                    }
                  }
                  null !== o.callback &&
                    0 !== o.lane &&
                    ((e.flags |= 64),
                    null === (f = a.effects) ? (a.effects = [o]) : f.push(o));
                } else
                  (h = {
                    eventTime: h,
                    lane: f,
                    tag: o.tag,
                    payload: o.payload,
                    callback: o.callback,
                    next: null,
                  }),
                    null === c ? ((u = c = h), (l = d)) : (c = c.next = h),
                    (i |= f);
                if (null === (o = o.next)) {
                  if (null === (o = a.shared.pending)) break;
                  (o = (f = o).next),
                    (f.next = null),
                    (a.lastBaseUpdate = f),
                    (a.shared.pending = null);
                }
              }
              if (
                (null === c && (l = d),
                (a.baseState = l),
                (a.firstBaseUpdate = u),
                (a.lastBaseUpdate = c),
                null !== (t = a.shared.interleaved))
              ) {
                a = t;
                do (i |= a.lane), (a = a.next);
                while (a !== t);
              } else null === s && (a.shared.lanes = 0);
              (on |= i), (e.lanes = i), (e.memoizedState = d);
            }
          }
          function aB(e, t, r) {
            if (((e = t.effects), (t.effects = null), null !== e))
              for (t = 0; t < e.length; t++) {
                var n = e[t],
                  a = n.callback;
                if (null !== a) {
                  if (((n.callback = null), (n = r), "function" != typeof a))
                    throw Error(d(191, a));
                  a.call(n);
                }
              }
          }
          var aH = new u.Component().refs;
          function aK(e, t, r, n) {
            (r = null == (r = r(n, (t = e.memoizedState))) ? t : z({}, t, r)),
              (e.memoizedState = r),
              0 === e.lanes && (e.updateQueue.baseState = r);
          }
          var aW = {
            isMounted: function (e) {
              return !!(e = e._reactInternals) && eB(e) === e;
            },
            enqueueSetState: function (e, t, r) {
              e = e._reactInternals;
              var n = ow(),
                a = ox(e),
                s = aq(n, a);
              (s.payload = t),
                null != r && (s.callback = r),
                null !== (t = aD(e, s, a)) && (oS(t, e, a, n), aQ(t, e, a));
            },
            enqueueReplaceState: function (e, t, r) {
              e = e._reactInternals;
              var n = ow(),
                a = ox(e),
                s = aq(n, a);
              (s.tag = 1),
                (s.payload = t),
                null != r && (s.callback = r),
                null !== (t = aD(e, s, a)) && (oS(t, e, a, n), aQ(t, e, a));
            },
            enqueueForceUpdate: function (e, t) {
              e = e._reactInternals;
              var r = ow(),
                n = ox(e),
                a = aq(r, n);
              (a.tag = 2),
                null != t && (a.callback = t),
                null !== (t = aD(e, a, n)) && (oS(t, e, n, r), aQ(t, e, n));
            },
          };
          function aX(e, t, r, n, a, s, i) {
            return "function" == typeof (e = e.stateNode).shouldComponentUpdate
              ? e.shouldComponentUpdate(n, s, i)
              : !t.prototype ||
                  !t.prototype.isPureReactComponent ||
                  !rF(r, n) ||
                  !rF(a, s);
          }
          function aV(e, t, r) {
            var n = !1,
              a = n$,
              s = t.contextType;
            return (
              "object" == typeof s && null !== s
                ? (s = aR(s))
                : ((a = nX(t) ? nK : nB.current),
                  (s = (n = null != (n = t.contextTypes)) ? nW(e, a) : n$)),
              (t = new t(r, s)),
              (e.memoizedState =
                null !== t.state && void 0 !== t.state ? t.state : null),
              (t.updater = aW),
              (e.stateNode = t),
              (t._reactInternals = e),
              n &&
                (((e =
                  e.stateNode).__reactInternalMemoizedUnmaskedChildContext = a),
                (e.__reactInternalMemoizedMaskedChildContext = s)),
              t
            );
          }
          function aY(e, t, r, n) {
            (e = t.state),
              "function" == typeof t.componentWillReceiveProps &&
                t.componentWillReceiveProps(r, n),
              "function" == typeof t.UNSAFE_componentWillReceiveProps &&
                t.UNSAFE_componentWillReceiveProps(r, n),
              t.state !== e && aW.enqueueReplaceState(t, t.state, null);
          }
          function aJ(e, t, r, n) {
            var a = e.stateNode;
            (a.props = r), (a.state = e.memoizedState), (a.refs = aH), aL(e);
            var s = t.contextType;
            "object" == typeof s && null !== s
              ? (a.context = aR(s))
              : ((s = nX(t) ? nK : nB.current), (a.context = nW(e, s))),
              (a.state = e.memoizedState),
              "function" == typeof (s = t.getDerivedStateFromProps) &&
                (aK(e, t, s, r), (a.state = e.memoizedState)),
              "function" == typeof t.getDerivedStateFromProps ||
                "function" == typeof a.getSnapshotBeforeUpdate ||
                ("function" != typeof a.UNSAFE_componentWillMount &&
                  "function" != typeof a.componentWillMount) ||
                ((t = a.state),
                "function" == typeof a.componentWillMount &&
                  a.componentWillMount(),
                "function" == typeof a.UNSAFE_componentWillMount &&
                  a.UNSAFE_componentWillMount(),
                t !== a.state && aW.enqueueReplaceState(a, a.state, null),
                a$(e, r, a, n),
                (a.state = e.memoizedState)),
              "function" == typeof a.componentDidMount && (e.flags |= 4194308);
          }
          function aZ(e, t, r) {
            if (
              null !== (e = r.ref) &&
              "function" != typeof e &&
              "object" != typeof e
            ) {
              if (r._owner) {
                if ((r = r._owner)) {
                  if (1 !== r.tag) throw Error(d(309));
                  var n = r.stateNode;
                }
                if (!n) throw Error(d(147, e));
                var a = n,
                  s = "" + e;
                return null !== t &&
                  null !== t.ref &&
                  "function" == typeof t.ref &&
                  t.ref._stringRef === s
                  ? t.ref
                  : (((t = function (e) {
                      var t = a.refs;
                      t === aH && (t = a.refs = {}),
                        null === e ? delete t[s] : (t[s] = e);
                    })._stringRef = s),
                    t);
              }
              if ("string" != typeof e) throw Error(d(284));
              if (!r._owner) throw Error(d(290, e));
            }
            return e;
          }
          function a0(e, t) {
            throw Error(
              d(
                31,
                "[object Object]" === (e = Object.prototype.toString.call(t))
                  ? "object with keys {" + Object.keys(t).join(", ") + "}"
                  : e
              )
            );
          }
          function a1(e) {
            return (0, e._init)(e._payload);
          }
          function a2(e) {
            function t(t, r) {
              if (e) {
                var n = t.deletions;
                null === n ? ((t.deletions = [r]), (t.flags |= 16)) : n.push(r);
              }
            }
            function r(r, n) {
              if (!e) return null;
              for (; null !== n; ) t(r, n), (n = n.sibling);
              return null;
            }
            function n(e, t) {
              for (e = new Map(); null !== t; )
                null !== t.key ? e.set(t.key, t) : e.set(t.index, t),
                  (t = t.sibling);
              return e;
            }
            function a(e, t) {
              return ((e = oY(e, t)).index = 0), (e.sibling = null), e;
            }
            function s(t, r, n) {
              return ((t.index = n), e)
                ? null !== (n = t.alternate)
                  ? (n = n.index) < r
                    ? ((t.flags |= 2), r)
                    : n
                  : ((t.flags |= 2), r)
                : ((t.flags |= 1048576), r);
            }
            function i(t) {
              return e && null === t.alternate && (t.flags |= 2), t;
            }
            function o(e, t, r, n) {
              return (
                null === t || 6 !== t.tag
                  ? ((t = o1(r, e.mode, n)).return = e)
                  : ((t = a(t, r)).return = e),
                t
              );
            }
            function l(e, t, r, n) {
              var s = r.type;
              return s === T
                ? c(e, t, r.props.children, n, r.key)
                : (null !== t &&
                  (t.elementType === s ||
                    ("object" == typeof s &&
                      null !== s &&
                      s.$$typeof === L &&
                      a1(s) === t.type))
                    ? ((n = a(t, r.props)).ref = aZ(e, t, r))
                    : ((n = oJ(r.type, r.key, r.props, null, e.mode, n)).ref =
                        aZ(e, t, r)),
                  (n.return = e),
                  n);
            }
            function u(e, t, r, n) {
              return (
                null === t ||
                4 !== t.tag ||
                t.stateNode.containerInfo !== r.containerInfo ||
                t.stateNode.implementation !== r.implementation
                  ? ((t = o2(r, e.mode, n)).return = e)
                  : ((t = a(t, r.children || [])).return = e),
                t
              );
            }
            function c(e, t, r, n, s) {
              return (
                null === t || 7 !== t.tag
                  ? ((t = oZ(r, e.mode, n, s)).return = e)
                  : ((t = a(t, r)).return = e),
                t
              );
            }
            function f(e, t, r) {
              if (("string" == typeof t && "" !== t) || "number" == typeof t)
                return ((t = o1("" + t, e.mode, r)).return = e), t;
              if ("object" == typeof t && null !== t) {
                switch (t.$$typeof) {
                  case C:
                    return (
                      ((r = oJ(t.type, t.key, t.props, null, e.mode, r)).ref =
                        aZ(e, null, t)),
                      (r.return = e),
                      r
                    );
                  case M:
                    return ((t = o2(t, e.mode, r)).return = e), t;
                  case L:
                    return f(e, (0, t._init)(t._payload), r);
                }
                if (ea(t) || D(t))
                  return ((t = oZ(t, e.mode, r, null)).return = e), t;
                a0(e, t);
              }
              return null;
            }
            function h(e, t, r, n) {
              var a = null !== t ? t.key : null;
              if (("string" == typeof r && "" !== r) || "number" == typeof r)
                return null !== a ? null : o(e, t, "" + r, n);
              if ("object" == typeof r && null !== r) {
                switch (r.$$typeof) {
                  case C:
                    return r.key === a ? l(e, t, r, n) : null;
                  case M:
                    return r.key === a ? u(e, t, r, n) : null;
                  case L:
                    return h(e, t, (a = r._init)(r._payload), n);
                }
                if (ea(r) || D(r))
                  return null !== a ? null : c(e, t, r, n, null);
                a0(e, r);
              }
              return null;
            }
            function p(e, t, r, n, a) {
              if (("string" == typeof n && "" !== n) || "number" == typeof n)
                return o(t, (e = e.get(r) || null), "" + n, a);
              if ("object" == typeof n && null !== n) {
                switch (n.$$typeof) {
                  case C:
                    return l(
                      t,
                      (e = e.get(null === n.key ? r : n.key) || null),
                      n,
                      a
                    );
                  case M:
                    return u(
                      t,
                      (e = e.get(null === n.key ? r : n.key) || null),
                      n,
                      a
                    );
                  case L:
                    return p(e, t, r, (0, n._init)(n._payload), a);
                }
                if (ea(n) || D(n))
                  return c(t, (e = e.get(r) || null), n, a, null);
                a0(t, n);
              }
              return null;
            }
            return function o(l, u, c, m) {
              if (
                ("object" == typeof c &&
                  null !== c &&
                  c.type === T &&
                  null === c.key &&
                  (c = c.props.children),
                "object" == typeof c && null !== c)
              ) {
                switch (c.$$typeof) {
                  case C:
                    e: {
                      for (var y = c.key, g = u; null !== g; ) {
                        if (g.key === y) {
                          if ((y = c.type) === T) {
                            if (7 === g.tag) {
                              r(l, g.sibling),
                                ((u = a(g, c.props.children)).return = l),
                                (l = u);
                              break e;
                            }
                          } else if (
                            g.elementType === y ||
                            ("object" == typeof y &&
                              null !== y &&
                              y.$$typeof === L &&
                              a1(y) === g.type)
                          ) {
                            r(l, g.sibling),
                              ((u = a(g, c.props)).ref = aZ(l, g, c)),
                              (u.return = l),
                              (l = u);
                            break e;
                          }
                          r(l, g);
                          break;
                        }
                        t(l, g), (g = g.sibling);
                      }
                      c.type === T
                        ? (((u = oZ(
                            c.props.children,
                            l.mode,
                            m,
                            c.key
                          )).return = l),
                          (l = u))
                        : (((m = oJ(
                            c.type,
                            c.key,
                            c.props,
                            null,
                            l.mode,
                            m
                          )).ref = aZ(l, u, c)),
                          (m.return = l),
                          (l = m));
                    }
                    return i(l);
                  case M:
                    e: {
                      for (g = c.key; null !== u; ) {
                        if (u.key === g) {
                          if (
                            4 === u.tag &&
                            u.stateNode.containerInfo === c.containerInfo &&
                            u.stateNode.implementation === c.implementation
                          ) {
                            r(l, u.sibling),
                              ((u = a(u, c.children || [])).return = l),
                              (l = u);
                            break e;
                          }
                          r(l, u);
                          break;
                        }
                        t(l, u), (u = u.sibling);
                      }
                      ((u = o2(c, l.mode, m)).return = l), (l = u);
                    }
                    return i(l);
                  case L:
                    return o(l, u, (g = c._init)(c._payload), m);
                }
                if (ea(c))
                  return (function (a, i, o, l) {
                    for (
                      var u = null, c = null, d = i, m = (i = 0), y = null;
                      null !== d && m < o.length;
                      m++
                    ) {
                      d.index > m ? ((y = d), (d = null)) : (y = d.sibling);
                      var g = h(a, d, o[m], l);
                      if (null === g) {
                        null === d && (d = y);
                        break;
                      }
                      e && d && null === g.alternate && t(a, d),
                        (i = s(g, i, m)),
                        null === c ? (u = g) : (c.sibling = g),
                        (c = g),
                        (d = y);
                    }
                    if (m === o.length) return r(a, d), ad && as(a, m), u;
                    if (null === d) {
                      for (; m < o.length; m++)
                        null !== (d = f(a, o[m], l)) &&
                          ((i = s(d, i, m)),
                          null === c ? (u = d) : (c.sibling = d),
                          (c = d));
                      return ad && as(a, m), u;
                    }
                    for (d = n(a, d); m < o.length; m++)
                      null !== (y = p(d, a, m, o[m], l)) &&
                        (e &&
                          null !== y.alternate &&
                          d.delete(null === y.key ? m : y.key),
                        (i = s(y, i, m)),
                        null === c ? (u = y) : (c.sibling = y),
                        (c = y));
                    return (
                      e &&
                        d.forEach(function (e) {
                          return t(a, e);
                        }),
                      ad && as(a, m),
                      u
                    );
                  })(l, u, c, m);
                if (D(c))
                  return (function (a, i, o, l) {
                    var u = D(o);
                    if ("function" != typeof u) throw Error(d(150));
                    if (null == (o = u.call(o))) throw Error(d(151));
                    for (
                      var c = (u = null),
                        m = i,
                        y = (i = 0),
                        g = null,
                        v = o.next();
                      null !== m && !v.done;
                      y++, v = o.next()
                    ) {
                      m.index > y ? ((g = m), (m = null)) : (g = m.sibling);
                      var b = h(a, m, v.value, l);
                      if (null === b) {
                        null === m && (m = g);
                        break;
                      }
                      e && m && null === b.alternate && t(a, m),
                        (i = s(b, i, y)),
                        null === c ? (u = b) : (c.sibling = b),
                        (c = b),
                        (m = g);
                    }
                    if (v.done) return r(a, m), ad && as(a, y), u;
                    if (null === m) {
                      for (; !v.done; y++, v = o.next())
                        null !== (v = f(a, v.value, l)) &&
                          ((i = s(v, i, y)),
                          null === c ? (u = v) : (c.sibling = v),
                          (c = v));
                      return ad && as(a, y), u;
                    }
                    for (m = n(a, m); !v.done; y++, v = o.next())
                      null !== (v = p(m, a, y, v.value, l)) &&
                        (e &&
                          null !== v.alternate &&
                          m.delete(null === v.key ? y : v.key),
                        (i = s(v, i, y)),
                        null === c ? (u = v) : (c.sibling = v),
                        (c = v));
                    return (
                      e &&
                        m.forEach(function (e) {
                          return t(a, e);
                        }),
                      ad && as(a, y),
                      u
                    );
                  })(l, u, c, m);
                a0(l, c);
              }
              return ("string" == typeof c && "" !== c) || "number" == typeof c
                ? ((c = "" + c),
                  null !== u && 6 === u.tag
                    ? (r(l, u.sibling), ((u = a(u, c)).return = l))
                    : (r(l, u), ((u = o1(c, l.mode, m)).return = l)),
                  i((l = u)))
                : r(l, u);
            };
          }
          var a4 = a2(!0),
            a3 = a2(!1),
            a5 = {},
            a6 = nD(a5),
            a8 = nD(a5),
            a9 = nD(a5);
          function a7(e) {
            if (e === a5) throw Error(d(174));
            return e;
          }
          function se(e, t) {
            switch ((nz(a9, t), nz(a8, e), nz(a6, a5), (e = t.nodeType))) {
              case 9:
              case 11:
                t = (t = t.documentElement) ? t.namespaceURI : ed(null, "");
                break;
              default:
                t = ed(
                  (t = (e = 8 === e ? t.parentNode : t).namespaceURI || null),
                  (e = e.tagName)
                );
            }
            nQ(a6), nz(a6, t);
          }
          function st() {
            nQ(a6), nQ(a8), nQ(a9);
          }
          function sr(e) {
            a7(a9.current);
            var t = a7(a6.current),
              r = ed(t, e.type);
            t !== r && (nz(a8, e), nz(a6, r));
          }
          function sn(e) {
            a8.current === e && (nQ(a6), nQ(a8));
          }
          var sa = nD(0);
          function ss(e) {
            for (var t = e; null !== t; ) {
              if (13 === t.tag) {
                var r = t.memoizedState;
                if (
                  null !== r &&
                  (null === (r = r.dehydrated) ||
                    "$?" === r.data ||
                    "$!" === r.data)
                )
                  return t;
              } else if (
                19 === t.tag &&
                void 0 !== t.memoizedProps.revealOrder
              ) {
                if (0 != (128 & t.flags)) return t;
              } else if (null !== t.child) {
                (t.child.return = t), (t = t.child);
                continue;
              }
              if (t === e) break;
              for (; null === t.sibling; ) {
                if (null === t.return || t.return === e) return null;
                t = t.return;
              }
              (t.sibling.return = t.return), (t = t.sibling);
            }
            return null;
          }
          var si = [];
          function so() {
            for (var e = 0; e < si.length; e++)
              si[e]._workInProgressVersionPrimary = null;
            si.length = 0;
          }
          var sl = j.ReactCurrentDispatcher,
            su = j.ReactCurrentBatchConfig,
            sc = 0,
            sd = null,
            sf = null,
            sh = null,
            sp = !1,
            sm = !1,
            sy = 0,
            sg = 0;
          function sv() {
            throw Error(d(321));
          }
          function sb(e, t) {
            if (null === t) return !1;
            for (var r = 0; r < t.length && r < e.length; r++)
              if (!rG(e[r], t[r])) return !1;
            return !0;
          }
          function s_(e, t, r, n, a, s) {
            if (
              ((sc = s),
              (sd = t),
              (t.memoizedState = null),
              (t.updateQueue = null),
              (t.lanes = 0),
              (sl.current = null === e || null === e.memoizedState ? s4 : s3),
              (e = r(n, a)),
              sm)
            ) {
              s = 0;
              do {
                if (((sm = !1), (sy = 0), 25 <= s)) throw Error(d(301));
                (s += 1),
                  (sh = sf = null),
                  (t.updateQueue = null),
                  (sl.current = s5),
                  (e = r(n, a));
              } while (sm);
            }
            if (
              ((sl.current = s2),
              (t = null !== sf && null !== sf.next),
              (sc = 0),
              (sh = sf = sd = null),
              (sp = !1),
              t)
            )
              throw Error(d(300));
            return e;
          }
          function sw() {
            var e = 0 !== sy;
            return (sy = 0), e;
          }
          function sx() {
            var e = {
              memoizedState: null,
              baseState: null,
              baseQueue: null,
              queue: null,
              next: null,
            };
            return (
              null === sh ? (sd.memoizedState = sh = e) : (sh = sh.next = e), sh
            );
          }
          function sS() {
            if (null === sf) {
              var e = sd.alternate;
              e = null !== e ? e.memoizedState : null;
            } else e = sf.next;
            var t = null === sh ? sd.memoizedState : sh.next;
            if (null !== t) (sh = t), (sf = e);
            else {
              if (null === e) throw Error(d(310));
              (e = {
                memoizedState: (sf = e).memoizedState,
                baseState: sf.baseState,
                baseQueue: sf.baseQueue,
                queue: sf.queue,
                next: null,
              }),
                null === sh ? (sd.memoizedState = sh = e) : (sh = sh.next = e);
            }
            return sh;
          }
          function sk(e, t) {
            return "function" == typeof t ? t(e) : t;
          }
          function sE(e) {
            var t = sS(),
              r = t.queue;
            if (null === r) throw Error(d(311));
            r.lastRenderedReducer = e;
            var n = sf,
              a = n.baseQueue,
              s = r.pending;
            if (null !== s) {
              if (null !== a) {
                var i = a.next;
                (a.next = s.next), (s.next = i);
              }
              (n.baseQueue = a = s), (r.pending = null);
            }
            if (null !== a) {
              (s = a.next), (n = n.baseState);
              var o = (i = null),
                l = null,
                u = s;
              do {
                var c = u.lane;
                if ((sc & c) === c)
                  null !== l &&
                    (l = l.next =
                      {
                        lane: 0,
                        action: u.action,
                        hasEagerState: u.hasEagerState,
                        eagerState: u.eagerState,
                        next: null,
                      }),
                    (n = u.hasEagerState ? u.eagerState : e(n, u.action));
                else {
                  var f = {
                    lane: c,
                    action: u.action,
                    hasEagerState: u.hasEagerState,
                    eagerState: u.eagerState,
                    next: null,
                  };
                  null === l ? ((o = l = f), (i = n)) : (l = l.next = f),
                    (sd.lanes |= c),
                    (on |= c);
                }
                u = u.next;
              } while (null !== u && u !== s);
              null === l ? (i = n) : (l.next = o),
                rG(n, t.memoizedState) || (io = !0),
                (t.memoizedState = n),
                (t.baseState = i),
                (t.baseQueue = l),
                (r.lastRenderedState = n);
            }
            if (null !== (e = r.interleaved)) {
              a = e;
              do (s = a.lane), (sd.lanes |= s), (on |= s), (a = a.next);
              while (a !== e);
            } else null === a && (r.lanes = 0);
            return [t.memoizedState, r.dispatch];
          }
          function sj(e) {
            var t = sS(),
              r = t.queue;
            if (null === r) throw Error(d(311));
            r.lastRenderedReducer = e;
            var n = r.dispatch,
              a = r.pending,
              s = t.memoizedState;
            if (null !== a) {
              r.pending = null;
              var i = (a = a.next);
              do (s = e(s, i.action)), (i = i.next);
              while (i !== a);
              rG(s, t.memoizedState) || (io = !0),
                (t.memoizedState = s),
                null === t.baseQueue && (t.baseState = s),
                (r.lastRenderedState = s);
            }
            return [s, n];
          }
          function sC() {}
          function sM(e, t) {
            var r = sd,
              n = sS(),
              a = t(),
              s = !rG(n.memoizedState, a);
            if (
              (s && ((n.memoizedState = a), (io = !0)),
              (n = n.queue),
              sq(sP.bind(null, r, n, e), [e]),
              n.getSnapshot !== t ||
                s ||
                (null !== sh && 1 & sh.memoizedState.tag))
            ) {
              if (
                ((r.flags |= 2048),
                sO(9, sI.bind(null, r, n, a, t), void 0, null),
                null === i6)
              )
                throw Error(d(349));
              0 != (30 & sc) || sT(r, t, a);
            }
            return a;
          }
          function sT(e, t, r) {
            (e.flags |= 16384),
              (e = { getSnapshot: t, value: r }),
              null === (t = sd.updateQueue)
                ? ((t = { lastEffect: null, stores: null }),
                  (sd.updateQueue = t),
                  (t.stores = [e]))
                : null === (r = t.stores)
                ? (t.stores = [e])
                : r.push(e);
          }
          function sI(e, t, r, n) {
            (t.value = r), (t.getSnapshot = n), sR(t) && sN(e);
          }
          function sP(e, t, r) {
            return r(function () {
              sR(t) && sN(e);
            });
          }
          function sR(e) {
            var t = e.getSnapshot;
            e = e.value;
            try {
              var r = t();
              return !rG(e, r);
            } catch (e) {
              return !0;
            }
          }
          function sN(e) {
            var t = aG(e, 1);
            null !== t && oS(t, e, 1, -1);
          }
          function sA(e) {
            var t = sx();
            return (
              "function" == typeof e && (e = e()),
              (t.memoizedState = t.baseState = e),
              (e = {
                pending: null,
                interleaved: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: sk,
                lastRenderedState: e,
              }),
              (t.queue = e),
              (e = e.dispatch = sJ.bind(null, sd, e)),
              [t.memoizedState, e]
            );
          }
          function sO(e, t, r, n) {
            return (
              (e = { tag: e, create: t, destroy: r, deps: n, next: null }),
              null === (t = sd.updateQueue)
                ? ((t = { lastEffect: null, stores: null }),
                  (sd.updateQueue = t),
                  (t.lastEffect = e.next = e))
                : null === (r = t.lastEffect)
                ? (t.lastEffect = e.next = e)
                : ((n = r.next),
                  (r.next = e),
                  (e.next = n),
                  (t.lastEffect = e)),
              e
            );
          }
          function sG() {
            return sS().memoizedState;
          }
          function sF(e, t, r, n) {
            var a = sx();
            (sd.flags |= e),
              (a.memoizedState = sO(1 | t, r, void 0, void 0 === n ? null : n));
          }
          function sL(e, t, r, n) {
            var a = sS();
            n = void 0 === n ? null : n;
            var s = void 0;
            if (null !== sf) {
              var i = sf.memoizedState;
              if (((s = i.destroy), null !== n && sb(n, i.deps))) {
                a.memoizedState = sO(t, r, s, n);
                return;
              }
            }
            (sd.flags |= e), (a.memoizedState = sO(1 | t, r, s, n));
          }
          function sU(e, t) {
            return sF(8390656, 8, e, t);
          }
          function sq(e, t) {
            return sL(2048, 8, e, t);
          }
          function sD(e, t) {
            return sL(4, 2, e, t);
          }
          function sQ(e, t) {
            return sL(4, 4, e, t);
          }
          function sz(e, t) {
            return "function" == typeof t
              ? (t((e = e())),
                function () {
                  t(null);
                })
              : null != t
              ? ((e = e()),
                (t.current = e),
                function () {
                  t.current = null;
                })
              : void 0;
          }
          function s$(e, t, r) {
            return (
              (r = null != r ? r.concat([e]) : null),
              sL(4, 4, sz.bind(null, t, e), r)
            );
          }
          function sB() {}
          function sH(e, t) {
            var r = sS();
            t = void 0 === t ? null : t;
            var n = r.memoizedState;
            return null !== n && null !== t && sb(t, n[1])
              ? n[0]
              : ((r.memoizedState = [e, t]), e);
          }
          function sK(e, t) {
            var r = sS();
            t = void 0 === t ? null : t;
            var n = r.memoizedState;
            return null !== n && null !== t && sb(t, n[1])
              ? n[0]
              : ((e = e()), (r.memoizedState = [e, t]), e);
          }
          function sW(e, t, r) {
            return 0 == (21 & sc)
              ? (e.baseState && ((e.baseState = !1), (io = !0)),
                (e.memoizedState = r))
              : (rG(r, t) ||
                  ((r = ti()), (sd.lanes |= r), (on |= r), (e.baseState = !0)),
                t);
          }
          function sX(e, t) {
            var r = tc;
            (tc = 0 !== r && 4 > r ? r : 4), e(!0);
            var n = su.transition;
            su.transition = {};
            try {
              e(!1), t();
            } finally {
              (tc = r), (su.transition = n);
            }
          }
          function sV() {
            return sS().memoizedState;
          }
          function sY(e, t, r) {
            var n = ox(e);
            (r = {
              lane: n,
              action: r,
              hasEagerState: !1,
              eagerState: null,
              next: null,
            }),
              sZ(e)
                ? s0(t, r)
                : null !== (r = aO(e, t, r, n)) &&
                  (oS(r, e, n, ow()), s1(r, t, n));
          }
          function sJ(e, t, r) {
            var n = ox(e),
              a = {
                lane: n,
                action: r,
                hasEagerState: !1,
                eagerState: null,
                next: null,
              };
            if (sZ(e)) s0(t, a);
            else {
              var s = e.alternate;
              if (
                0 === e.lanes &&
                (null === s || 0 === s.lanes) &&
                null !== (s = t.lastRenderedReducer)
              )
                try {
                  var i = t.lastRenderedState,
                    o = s(i, r);
                  if (((a.hasEagerState = !0), (a.eagerState = o), rG(o, i))) {
                    var l = t.interleaved;
                    null === l
                      ? ((a.next = a), aA(t))
                      : ((a.next = l.next), (l.next = a)),
                      (t.interleaved = a);
                    return;
                  }
                } catch (e) {
                } finally {
                }
              null !== (r = aO(e, t, a, n)) &&
                (oS(r, e, n, (a = ow())), s1(r, t, n));
            }
          }
          function sZ(e) {
            var t = e.alternate;
            return e === sd || (null !== t && t === sd);
          }
          function s0(e, t) {
            sm = sp = !0;
            var r = e.pending;
            null === r ? (t.next = t) : ((t.next = r.next), (r.next = t)),
              (e.pending = t);
          }
          function s1(e, t, r) {
            if (0 != (4194240 & r)) {
              var n = t.lanes;
              (n &= e.pendingLanes), (r |= n), (t.lanes = r), tu(e, r);
            }
          }
          var s2 = {
              readContext: aR,
              useCallback: sv,
              useContext: sv,
              useEffect: sv,
              useImperativeHandle: sv,
              useInsertionEffect: sv,
              useLayoutEffect: sv,
              useMemo: sv,
              useReducer: sv,
              useRef: sv,
              useState: sv,
              useDebugValue: sv,
              useDeferredValue: sv,
              useTransition: sv,
              useMutableSource: sv,
              useSyncExternalStore: sv,
              useId: sv,
              unstable_isNewReconciler: !1,
            },
            s4 = {
              readContext: aR,
              useCallback: function (e, t) {
                return (sx().memoizedState = [e, void 0 === t ? null : t]), e;
              },
              useContext: aR,
              useEffect: sU,
              useImperativeHandle: function (e, t, r) {
                return (
                  (r = null != r ? r.concat([e]) : null),
                  sF(4194308, 4, sz.bind(null, t, e), r)
                );
              },
              useLayoutEffect: function (e, t) {
                return sF(4194308, 4, e, t);
              },
              useInsertionEffect: function (e, t) {
                return sF(4, 2, e, t);
              },
              useMemo: function (e, t) {
                var r = sx();
                return (
                  (t = void 0 === t ? null : t),
                  (e = e()),
                  (r.memoizedState = [e, t]),
                  e
                );
              },
              useReducer: function (e, t, r) {
                var n = sx();
                return (
                  (t = void 0 !== r ? r(t) : t),
                  (n.memoizedState = n.baseState = t),
                  (e = {
                    pending: null,
                    interleaved: null,
                    lanes: 0,
                    dispatch: null,
                    lastRenderedReducer: e,
                    lastRenderedState: t,
                  }),
                  (n.queue = e),
                  (e = e.dispatch = sY.bind(null, sd, e)),
                  [n.memoizedState, e]
                );
              },
              useRef: function (e) {
                return (e = { current: e }), (sx().memoizedState = e);
              },
              useState: sA,
              useDebugValue: sB,
              useDeferredValue: function (e) {
                return (sx().memoizedState = e);
              },
              useTransition: function () {
                var e = sA(!1),
                  t = e[0];
                return (
                  (e = sX.bind(null, e[1])), (sx().memoizedState = e), [t, e]
                );
              },
              useMutableSource: function () {},
              useSyncExternalStore: function (e, t, r) {
                var n = sd,
                  a = sx();
                if (ad) {
                  if (void 0 === r) throw Error(d(407));
                  r = r();
                } else {
                  if (((r = t()), null === i6)) throw Error(d(349));
                  0 != (30 & sc) || sT(n, t, r);
                }
                a.memoizedState = r;
                var s = { value: r, getSnapshot: t };
                return (
                  (a.queue = s),
                  sU(sP.bind(null, n, s, e), [e]),
                  (n.flags |= 2048),
                  sO(9, sI.bind(null, n, s, r, t), void 0, null),
                  r
                );
              },
              useId: function () {
                var e = sx(),
                  t = i6.identifierPrefix;
                if (ad) {
                  var r = aa,
                    n = an;
                  (t =
                    ":" +
                    t +
                    "R" +
                    (r = (n & ~(1 << (32 - e9(n) - 1))).toString(32) + r)),
                    0 < (r = sy++) && (t += "H" + r.toString(32)),
                    (t += ":");
                } else t = ":" + t + "r" + (r = sg++).toString(32) + ":";
                return (e.memoizedState = t);
              },
              unstable_isNewReconciler: !1,
            },
            s3 = {
              readContext: aR,
              useCallback: sH,
              useContext: aR,
              useEffect: sq,
              useImperativeHandle: s$,
              useInsertionEffect: sD,
              useLayoutEffect: sQ,
              useMemo: sK,
              useReducer: sE,
              useRef: sG,
              useState: function () {
                return sE(sk);
              },
              useDebugValue: sB,
              useDeferredValue: function (e) {
                return sW(sS(), sf.memoizedState, e);
              },
              useTransition: function () {
                return [sE(sk)[0], sS().memoizedState];
              },
              useMutableSource: sC,
              useSyncExternalStore: sM,
              useId: sV,
              unstable_isNewReconciler: !1,
            },
            s5 = {
              readContext: aR,
              useCallback: sH,
              useContext: aR,
              useEffect: sq,
              useImperativeHandle: s$,
              useInsertionEffect: sD,
              useLayoutEffect: sQ,
              useMemo: sK,
              useReducer: sj,
              useRef: sG,
              useState: function () {
                return sj(sk);
              },
              useDebugValue: sB,
              useDeferredValue: function (e) {
                var t = sS();
                return null === sf
                  ? (t.memoizedState = e)
                  : sW(t, sf.memoizedState, e);
              },
              useTransition: function () {
                return [sj(sk)[0], sS().memoizedState];
              },
              useMutableSource: sC,
              useSyncExternalStore: sM,
              useId: sV,
              unstable_isNewReconciler: !1,
            };
          function s6(e, t) {
            try {
              var r = "",
                n = t;
              do
                (r += (function (e) {
                  switch (e.tag) {
                    case 5:
                      return $(e.type);
                    case 16:
                      return $("Lazy");
                    case 13:
                      return $("Suspense");
                    case 19:
                      return $("SuspenseList");
                    case 0:
                    case 2:
                    case 15:
                      return (e = H(e.type, !1));
                    case 11:
                      return (e = H(e.type.render, !1));
                    case 1:
                      return (e = H(e.type, !0));
                    default:
                      return "";
                  }
                })(n)),
                  (n = n.return);
              while (n);
              var a = r;
            } catch (e) {
              a = "\nError generating stack: " + e.message + "\n" + e.stack;
            }
            return { value: e, source: t, stack: a, digest: null };
          }
          function s8(e, t, r) {
            return {
              value: e,
              source: null,
              stack: null != r ? r : null,
              digest: null != t ? t : null,
            };
          }
          function s9(e, t) {
            try {
              console.error(t.value);
            } catch (e) {
              setTimeout(function () {
                throw e;
              });
            }
          }
          var s7 = "function" == typeof WeakMap ? WeakMap : Map;
          function ie(e, t, r) {
            ((r = aq(-1, r)).tag = 3), (r.payload = { element: null });
            var n = t.value;
            return (
              (r.callback = function () {
                od || ((od = !0), (of = n)), s9(e, t);
              }),
              r
            );
          }
          function it(e, t, r) {
            (r = aq(-1, r)).tag = 3;
            var n = e.type.getDerivedStateFromError;
            if ("function" == typeof n) {
              var a = t.value;
              (r.payload = function () {
                return n(a);
              }),
                (r.callback = function () {
                  s9(e, t);
                });
            }
            var s = e.stateNode;
            return (
              null !== s &&
                "function" == typeof s.componentDidCatch &&
                (r.callback = function () {
                  s9(e, t),
                    "function" != typeof n &&
                      (null === oh ? (oh = new Set([this])) : oh.add(this));
                  var r = t.stack;
                  this.componentDidCatch(t.value, {
                    componentStack: null !== r ? r : "",
                  });
                }),
              r
            );
          }
          function ir(e, t, r) {
            var n = e.pingCache;
            if (null === n) {
              n = e.pingCache = new s7();
              var a = new Set();
              n.set(t, a);
            } else void 0 === (a = n.get(t)) && ((a = new Set()), n.set(t, a));
            a.has(r) || (a.add(r), (e = o$.bind(null, e, t, r)), t.then(e, e));
          }
          function ia(e) {
            do {
              var t;
              if (
                ((t = 13 === e.tag) &&
                  (t = null === (t = e.memoizedState) || null !== t.dehydrated),
                t)
              )
                return e;
              e = e.return;
            } while (null !== e);
            return null;
          }
          function is(e, t, r, n, a) {
            return (
              0 == (1 & e.mode)
                ? e === t
                  ? (e.flags |= 65536)
                  : ((e.flags |= 128),
                    (r.flags |= 131072),
                    (r.flags &= -52805),
                    1 === r.tag &&
                      (null === r.alternate
                        ? (r.tag = 17)
                        : (((t = aq(-1, 1)).tag = 2), aD(r, t, 1))),
                    (r.lanes |= 1))
                : ((e.flags |= 65536), (e.lanes = a)),
              e
            );
          }
          var ii = j.ReactCurrentOwner,
            io = !1;
          function il(e, t, r, n) {
            t.child = null === e ? a3(t, null, r, n) : a4(t, e.child, r, n);
          }
          function iu(e, t, r, n, a) {
            r = r.render;
            var s = t.ref;
            return (aP(t, a),
            (n = s_(e, t, r, n, s, a)),
            (r = sw()),
            null === e || io)
              ? (ad && r && ao(t), (t.flags |= 1), il(e, t, n, a), t.child)
              : ((t.updateQueue = e.updateQueue),
                (t.flags &= -2053),
                (e.lanes &= ~a),
                iT(e, t, a));
          }
          function ic(e, t, r, n, a) {
            if (null === e) {
              var s = r.type;
              return "function" != typeof s ||
                oV(s) ||
                void 0 !== s.defaultProps ||
                null !== r.compare ||
                void 0 !== r.defaultProps
                ? (((e = oJ(r.type, null, n, t, t.mode, a)).ref = t.ref),
                  (e.return = t),
                  (t.child = e))
                : ((t.tag = 15), (t.type = s), id(e, t, s, n, a));
            }
            if (((s = e.child), 0 == (e.lanes & a))) {
              var i = s.memoizedProps;
              if (
                (r = null !== (r = r.compare) ? r : rF)(i, n) &&
                e.ref === t.ref
              )
                return iT(e, t, a);
            }
            return (
              (t.flags |= 1),
              ((e = oY(s, n)).ref = t.ref),
              (e.return = t),
              (t.child = e)
            );
          }
          function id(e, t, r, n, a) {
            if (null !== e) {
              var s = e.memoizedProps;
              if (rF(s, n) && e.ref === t.ref) {
                if (((io = !1), (t.pendingProps = n = s), 0 == (e.lanes & a)))
                  return (t.lanes = e.lanes), iT(e, t, a);
                0 != (131072 & e.flags) && (io = !0);
              }
            }
            return im(e, t, r, n, a);
          }
          function ih(e, t, r) {
            var n = t.pendingProps,
              a = n.children,
              s = null !== e ? e.memoizedState : null;
            if ("hidden" === n.mode) {
              if (0 == (1 & t.mode))
                (t.memoizedState = {
                  baseLanes: 0,
                  cachePool: null,
                  transitions: null,
                }),
                  nz(oe, i7),
                  (i7 |= r);
              else {
                if (0 == (1073741824 & r))
                  return (
                    (e = null !== s ? s.baseLanes | r : r),
                    (t.lanes = t.childLanes = 1073741824),
                    (t.memoizedState = {
                      baseLanes: e,
                      cachePool: null,
                      transitions: null,
                    }),
                    (t.updateQueue = null),
                    nz(oe, i7),
                    (i7 |= e),
                    null
                  );
                (t.memoizedState = {
                  baseLanes: 0,
                  cachePool: null,
                  transitions: null,
                }),
                  (n = null !== s ? s.baseLanes : r),
                  nz(oe, i7),
                  (i7 |= n);
              }
            } else
              null !== s
                ? ((n = s.baseLanes | r), (t.memoizedState = null))
                : (n = r),
                nz(oe, i7),
                (i7 |= n);
            return il(e, t, a, r), t.child;
          }
          function ip(e, t) {
            var r = t.ref;
            ((null === e && null !== r) || (null !== e && e.ref !== r)) &&
              ((t.flags |= 512), (t.flags |= 2097152));
          }
          function im(e, t, r, n, a) {
            var s = nX(r) ? nK : nB.current;
            return ((s = nW(t, s)),
            aP(t, a),
            (r = s_(e, t, r, n, s, a)),
            (n = sw()),
            null === e || io)
              ? (ad && n && ao(t), (t.flags |= 1), il(e, t, r, a), t.child)
              : ((t.updateQueue = e.updateQueue),
                (t.flags &= -2053),
                (e.lanes &= ~a),
                iT(e, t, a));
          }
          function iy(e, t, r, n, a) {
            if (nX(r)) {
              var s = !0;
              nZ(t);
            } else s = !1;
            if ((aP(t, a), null === t.stateNode))
              iM(e, t), aV(t, r, n), aJ(t, r, n, a), (n = !0);
            else if (null === e) {
              var i = t.stateNode,
                o = t.memoizedProps;
              i.props = o;
              var l = i.context,
                u = r.contextType;
              u =
                "object" == typeof u && null !== u
                  ? aR(u)
                  : nW(t, (u = nX(r) ? nK : nB.current));
              var c = r.getDerivedStateFromProps,
                d =
                  "function" == typeof c ||
                  "function" == typeof i.getSnapshotBeforeUpdate;
              d ||
                ("function" != typeof i.UNSAFE_componentWillReceiveProps &&
                  "function" != typeof i.componentWillReceiveProps) ||
                ((o !== n || l !== u) && aY(t, i, n, u)),
                (aF = !1);
              var f = t.memoizedState;
              (i.state = f),
                a$(t, n, i, a),
                (l = t.memoizedState),
                o !== n || f !== l || nH.current || aF
                  ? ("function" == typeof c &&
                      (aK(t, r, c, n), (l = t.memoizedState)),
                    (o = aF || aX(t, r, o, n, f, l, u))
                      ? (d ||
                          ("function" != typeof i.UNSAFE_componentWillMount &&
                            "function" != typeof i.componentWillMount) ||
                          ("function" == typeof i.componentWillMount &&
                            i.componentWillMount(),
                          "function" == typeof i.UNSAFE_componentWillMount &&
                            i.UNSAFE_componentWillMount()),
                        "function" == typeof i.componentDidMount &&
                          (t.flags |= 4194308))
                      : ("function" == typeof i.componentDidMount &&
                          (t.flags |= 4194308),
                        (t.memoizedProps = n),
                        (t.memoizedState = l)),
                    (i.props = n),
                    (i.state = l),
                    (i.context = u),
                    (n = o))
                  : ("function" == typeof i.componentDidMount &&
                      (t.flags |= 4194308),
                    (n = !1));
            } else {
              (i = t.stateNode),
                aU(e, t),
                (o = t.memoizedProps),
                (u = t.type === t.elementType ? o : aS(t.type, o)),
                (i.props = u),
                (d = t.pendingProps),
                (f = i.context),
                (l =
                  "object" == typeof (l = r.contextType) && null !== l
                    ? aR(l)
                    : nW(t, (l = nX(r) ? nK : nB.current)));
              var h = r.getDerivedStateFromProps;
              (c =
                "function" == typeof h ||
                "function" == typeof i.getSnapshotBeforeUpdate) ||
                ("function" != typeof i.UNSAFE_componentWillReceiveProps &&
                  "function" != typeof i.componentWillReceiveProps) ||
                ((o !== d || f !== l) && aY(t, i, n, l)),
                (aF = !1),
                (f = t.memoizedState),
                (i.state = f),
                a$(t, n, i, a);
              var p = t.memoizedState;
              o !== d || f !== p || nH.current || aF
                ? ("function" == typeof h &&
                    (aK(t, r, h, n), (p = t.memoizedState)),
                  (u = aF || aX(t, r, u, n, f, p, l) || !1)
                    ? (c ||
                        ("function" != typeof i.UNSAFE_componentWillUpdate &&
                          "function" != typeof i.componentWillUpdate) ||
                        ("function" == typeof i.componentWillUpdate &&
                          i.componentWillUpdate(n, p, l),
                        "function" == typeof i.UNSAFE_componentWillUpdate &&
                          i.UNSAFE_componentWillUpdate(n, p, l)),
                      "function" == typeof i.componentDidUpdate &&
                        (t.flags |= 4),
                      "function" == typeof i.getSnapshotBeforeUpdate &&
                        (t.flags |= 1024))
                    : ("function" != typeof i.componentDidUpdate ||
                        (o === e.memoizedProps && f === e.memoizedState) ||
                        (t.flags |= 4),
                      "function" != typeof i.getSnapshotBeforeUpdate ||
                        (o === e.memoizedProps && f === e.memoizedState) ||
                        (t.flags |= 1024),
                      (t.memoizedProps = n),
                      (t.memoizedState = p)),
                  (i.props = n),
                  (i.state = p),
                  (i.context = l),
                  (n = u))
                : ("function" != typeof i.componentDidUpdate ||
                    (o === e.memoizedProps && f === e.memoizedState) ||
                    (t.flags |= 4),
                  "function" != typeof i.getSnapshotBeforeUpdate ||
                    (o === e.memoizedProps && f === e.memoizedState) ||
                    (t.flags |= 1024),
                  (n = !1));
            }
            return ig(e, t, r, n, s, a);
          }
          function ig(e, t, r, n, a, s) {
            ip(e, t);
            var i = 0 != (128 & t.flags);
            if (!n && !i) return a && n0(t, r, !1), iT(e, t, s);
            (n = t.stateNode), (ii.current = t);
            var o =
              i && "function" != typeof r.getDerivedStateFromError
                ? null
                : n.render();
            return (
              (t.flags |= 1),
              null !== e && i
                ? ((t.child = a4(t, e.child, null, s)),
                  (t.child = a4(t, null, o, s)))
                : il(e, t, o, s),
              (t.memoizedState = n.state),
              a && n0(t, r, !0),
              t.child
            );
          }
          function iv(e) {
            var t = e.stateNode;
            t.pendingContext
              ? nY(e, t.pendingContext, t.pendingContext !== t.context)
              : t.context && nY(e, t.context, !1),
              se(e, t.containerInfo);
          }
          function ib(e, t, r, n, a) {
            return a_(), aw(a), (t.flags |= 256), il(e, t, r, n), t.child;
          }
          var i_ = { dehydrated: null, treeContext: null, retryLane: 0 };
          function iw(e) {
            return { baseLanes: e, cachePool: null, transitions: null };
          }
          function ix(e, t, r) {
            var n,
              a = t.pendingProps,
              s = sa.current,
              i = !1,
              o = 0 != (128 & t.flags);
            if (
              ((n = o) ||
                (n = (null === e || null !== e.memoizedState) && 0 != (2 & s)),
              n
                ? ((i = !0), (t.flags &= -129))
                : (null === e || null !== e.memoizedState) && (s |= 1),
              nz(sa, 1 & s),
              null === e)
            )
              return (ay(t),
              null !== (e = t.memoizedState) && null !== (e = e.dehydrated))
                ? (0 == (1 & t.mode)
                    ? (t.lanes = 1)
                    : "$!" === e.data
                    ? (t.lanes = 8)
                    : (t.lanes = 1073741824),
                  null)
                : ((o = a.children),
                  (e = a.fallback),
                  i
                    ? ((a = t.mode),
                      (i = t.child),
                      (o = { mode: "hidden", children: o }),
                      0 == (1 & a) && null !== i
                        ? ((i.childLanes = 0), (i.pendingProps = o))
                        : (i = o0(o, a, 0, null)),
                      (e = oZ(e, a, r, null)),
                      (i.return = t),
                      (e.return = t),
                      (i.sibling = e),
                      (t.child = i),
                      (t.child.memoizedState = iw(r)),
                      (t.memoizedState = i_),
                      e)
                    : iS(t, o));
            if (null !== (s = e.memoizedState) && null !== (n = s.dehydrated))
              return (function (e, t, r, n, a, s, i) {
                if (r)
                  return 256 & t.flags
                    ? ((t.flags &= -257), ik(e, t, i, (n = s8(Error(d(422))))))
                    : null !== t.memoizedState
                    ? ((t.child = e.child), (t.flags |= 128), null)
                    : ((s = n.fallback),
                      (a = t.mode),
                      (n = o0(
                        { mode: "visible", children: n.children },
                        a,
                        0,
                        null
                      )),
                      (s = oZ(s, a, i, null)),
                      (s.flags |= 2),
                      (n.return = t),
                      (s.return = t),
                      (n.sibling = s),
                      (t.child = n),
                      0 != (1 & t.mode) && a4(t, e.child, null, i),
                      (t.child.memoizedState = iw(i)),
                      (t.memoizedState = i_),
                      s);
                if (0 == (1 & t.mode)) return ik(e, t, i, null);
                if ("$!" === a.data) {
                  if ((n = a.nextSibling && a.nextSibling.dataset))
                    var o = n.dgst;
                  return (
                    (n = o),
                    ik(e, t, i, (n = s8((s = Error(d(419))), n, void 0)))
                  );
                }
                if (((o = 0 != (i & e.childLanes)), io || o)) {
                  if (null !== (n = i6)) {
                    switch (i & -i) {
                      case 4:
                        a = 2;
                        break;
                      case 16:
                        a = 8;
                        break;
                      case 64:
                      case 128:
                      case 256:
                      case 512:
                      case 1024:
                      case 2048:
                      case 4096:
                      case 8192:
                      case 16384:
                      case 32768:
                      case 65536:
                      case 131072:
                      case 262144:
                      case 524288:
                      case 1048576:
                      case 2097152:
                      case 4194304:
                      case 8388608:
                      case 16777216:
                      case 33554432:
                      case 67108864:
                        a = 32;
                        break;
                      case 536870912:
                        a = 268435456;
                        break;
                      default:
                        a = 0;
                    }
                    0 !== (a = 0 != (a & (n.suspendedLanes | i)) ? 0 : a) &&
                      a !== s.retryLane &&
                      ((s.retryLane = a), aG(e, a), oS(n, e, a, -1));
                  }
                  return oG(), ik(e, t, i, (n = s8(Error(d(421)))));
                }
                return "$?" === a.data
                  ? ((t.flags |= 128),
                    (t.child = e.child),
                    (t = oH.bind(null, e)),
                    (a._reactRetry = t),
                    null)
                  : ((e = s.treeContext),
                    (ac = nj(a.nextSibling)),
                    (au = t),
                    (ad = !0),
                    (af = null),
                    null !== e &&
                      ((ae[at++] = an),
                      (ae[at++] = aa),
                      (ae[at++] = ar),
                      (an = e.id),
                      (aa = e.overflow),
                      (ar = t)),
                    (t = iS(t, n.children)),
                    (t.flags |= 4096),
                    t);
              })(e, t, o, a, n, s, r);
            if (i) {
              (i = a.fallback), (o = t.mode), (n = (s = e.child).sibling);
              var l = { mode: "hidden", children: a.children };
              return (
                0 == (1 & o) && t.child !== s
                  ? (((a = t.child).childLanes = 0),
                    (a.pendingProps = l),
                    (t.deletions = null))
                  : ((a = oY(s, l)).subtreeFlags = 14680064 & s.subtreeFlags),
                null !== n
                  ? (i = oY(n, i))
                  : ((i = oZ(i, o, r, null)), (i.flags |= 2)),
                (i.return = t),
                (a.return = t),
                (a.sibling = i),
                (t.child = a),
                (a = i),
                (i = t.child),
                (o =
                  null === (o = e.child.memoizedState)
                    ? iw(r)
                    : {
                        baseLanes: o.baseLanes | r,
                        cachePool: null,
                        transitions: o.transitions,
                      }),
                (i.memoizedState = o),
                (i.childLanes = e.childLanes & ~r),
                (t.memoizedState = i_),
                a
              );
            }
            return (
              (e = (i = e.child).sibling),
              (a = oY(i, { mode: "visible", children: a.children })),
              0 == (1 & t.mode) && (a.lanes = r),
              (a.return = t),
              (a.sibling = null),
              null !== e &&
                (null === (r = t.deletions)
                  ? ((t.deletions = [e]), (t.flags |= 16))
                  : r.push(e)),
              (t.child = a),
              (t.memoizedState = null),
              a
            );
          }
          function iS(e, t) {
            return (
              ((t = o0(
                { mode: "visible", children: t },
                e.mode,
                0,
                null
              )).return = e),
              (e.child = t)
            );
          }
          function ik(e, t, r, n) {
            return (
              null !== n && aw(n),
              a4(t, e.child, null, r),
              (e = iS(t, t.pendingProps.children)),
              (e.flags |= 2),
              (t.memoizedState = null),
              e
            );
          }
          function iE(e, t, r) {
            e.lanes |= t;
            var n = e.alternate;
            null !== n && (n.lanes |= t), aI(e.return, t, r);
          }
          function ij(e, t, r, n, a) {
            var s = e.memoizedState;
            null === s
              ? (e.memoizedState = {
                  isBackwards: t,
                  rendering: null,
                  renderingStartTime: 0,
                  last: n,
                  tail: r,
                  tailMode: a,
                })
              : ((s.isBackwards = t),
                (s.rendering = null),
                (s.renderingStartTime = 0),
                (s.last = n),
                (s.tail = r),
                (s.tailMode = a));
          }
          function iC(e, t, r) {
            var n = t.pendingProps,
              a = n.revealOrder,
              s = n.tail;
            if ((il(e, t, n.children, r), 0 != (2 & (n = sa.current))))
              (n = (1 & n) | 2), (t.flags |= 128);
            else {
              if (null !== e && 0 != (128 & e.flags))
                e: for (e = t.child; null !== e; ) {
                  if (13 === e.tag) null !== e.memoizedState && iE(e, r, t);
                  else if (19 === e.tag) iE(e, r, t);
                  else if (null !== e.child) {
                    (e.child.return = e), (e = e.child);
                    continue;
                  }
                  if (e === t) break;
                  for (; null === e.sibling; ) {
                    if (null === e.return || e.return === t) break e;
                    e = e.return;
                  }
                  (e.sibling.return = e.return), (e = e.sibling);
                }
              n &= 1;
            }
            if ((nz(sa, n), 0 == (1 & t.mode))) t.memoizedState = null;
            else
              switch (a) {
                case "forwards":
                  for (a = null, r = t.child; null !== r; )
                    null !== (e = r.alternate) && null === ss(e) && (a = r),
                      (r = r.sibling);
                  null === (r = a)
                    ? ((a = t.child), (t.child = null))
                    : ((a = r.sibling), (r.sibling = null)),
                    ij(t, !1, a, r, s);
                  break;
                case "backwards":
                  for (r = null, a = t.child, t.child = null; null !== a; ) {
                    if (null !== (e = a.alternate) && null === ss(e)) {
                      t.child = a;
                      break;
                    }
                    (e = a.sibling), (a.sibling = r), (r = a), (a = e);
                  }
                  ij(t, !0, r, null, s);
                  break;
                case "together":
                  ij(t, !1, null, null, void 0);
                  break;
                default:
                  t.memoizedState = null;
              }
            return t.child;
          }
          function iM(e, t) {
            0 == (1 & t.mode) &&
              null !== e &&
              ((e.alternate = null), (t.alternate = null), (t.flags |= 2));
          }
          function iT(e, t, r) {
            if (
              (null !== e && (t.dependencies = e.dependencies),
              (on |= t.lanes),
              0 == (r & t.childLanes))
            )
              return null;
            if (null !== e && t.child !== e.child) throw Error(d(153));
            if (null !== t.child) {
              for (
                r = oY((e = t.child), e.pendingProps),
                  t.child = r,
                  r.return = t;
                null !== e.sibling;

              )
                (e = e.sibling),
                  ((r = r.sibling = oY(e, e.pendingProps)).return = t);
              r.sibling = null;
            }
            return t.child;
          }
          function iI(e, t) {
            if (!ad)
              switch (e.tailMode) {
                case "hidden":
                  t = e.tail;
                  for (var r = null; null !== t; )
                    null !== t.alternate && (r = t), (t = t.sibling);
                  null === r ? (e.tail = null) : (r.sibling = null);
                  break;
                case "collapsed":
                  r = e.tail;
                  for (var n = null; null !== r; )
                    null !== r.alternate && (n = r), (r = r.sibling);
                  null === n
                    ? t || null === e.tail
                      ? (e.tail = null)
                      : (e.tail.sibling = null)
                    : (n.sibling = null);
              }
          }
          function iP(e) {
            var t = null !== e.alternate && e.alternate.child === e.child,
              r = 0,
              n = 0;
            if (t)
              for (var a = e.child; null !== a; )
                (r |= a.lanes | a.childLanes),
                  (n |= 14680064 & a.subtreeFlags),
                  (n |= 14680064 & a.flags),
                  (a.return = e),
                  (a = a.sibling);
            else
              for (a = e.child; null !== a; )
                (r |= a.lanes | a.childLanes),
                  (n |= a.subtreeFlags),
                  (n |= a.flags),
                  (a.return = e),
                  (a = a.sibling);
            return (e.subtreeFlags |= n), (e.childLanes = r), t;
          }
          (a = function (e, t) {
            for (var r = t.child; null !== r; ) {
              if (5 === r.tag || 6 === r.tag) e.appendChild(r.stateNode);
              else if (4 !== r.tag && null !== r.child) {
                (r.child.return = r), (r = r.child);
                continue;
              }
              if (r === t) break;
              for (; null === r.sibling; ) {
                if (null === r.return || r.return === t) return;
                r = r.return;
              }
              (r.sibling.return = r.return), (r = r.sibling);
            }
          }),
            (s = function () {}),
            (i = function (e, t, r, n) {
              var a = e.memoizedProps;
              if (a !== n) {
                (e = t.stateNode), a7(a6.current);
                var s,
                  i = null;
                switch (r) {
                  case "input":
                    (a = J(e, a)), (n = J(e, n)), (i = []);
                    break;
                  case "select":
                    (a = z({}, a, { value: void 0 })),
                      (n = z({}, n, { value: void 0 })),
                      (i = []);
                    break;
                  case "textarea":
                    (a = ei(e, a)), (n = ei(e, n)), (i = []);
                    break;
                  default:
                    "function" != typeof a.onClick &&
                      "function" == typeof n.onClick &&
                      (e.onclick = ny);
                }
                for (u in (ew(r, n), (r = null), a))
                  if (
                    !n.hasOwnProperty(u) &&
                    a.hasOwnProperty(u) &&
                    null != a[u]
                  ) {
                    if ("style" === u) {
                      var o = a[u];
                      for (s in o)
                        o.hasOwnProperty(s) && (r || (r = {}), (r[s] = ""));
                    } else
                      "dangerouslySetInnerHTML" !== u &&
                        "children" !== u &&
                        "suppressContentEditableWarning" !== u &&
                        "suppressHydrationWarning" !== u &&
                        "autoFocus" !== u &&
                        (h.hasOwnProperty(u)
                          ? i || (i = [])
                          : (i = i || []).push(u, null));
                  }
                for (u in n) {
                  var l = n[u];
                  if (
                    ((o = null != a ? a[u] : void 0),
                    n.hasOwnProperty(u) && l !== o && (null != l || null != o))
                  ) {
                    if ("style" === u) {
                      if (o) {
                        for (s in o)
                          !o.hasOwnProperty(s) ||
                            (l && l.hasOwnProperty(s)) ||
                            (r || (r = {}), (r[s] = ""));
                        for (s in l)
                          l.hasOwnProperty(s) &&
                            o[s] !== l[s] &&
                            (r || (r = {}), (r[s] = l[s]));
                      } else r || (i || (i = []), i.push(u, r)), (r = l);
                    } else
                      "dangerouslySetInnerHTML" === u
                        ? ((l = l ? l.__html : void 0),
                          (o = o ? o.__html : void 0),
                          null != l && o !== l && (i = i || []).push(u, l))
                        : "children" === u
                        ? ("string" != typeof l && "number" != typeof l) ||
                          (i = i || []).push(u, "" + l)
                        : "suppressContentEditableWarning" !== u &&
                          "suppressHydrationWarning" !== u &&
                          (h.hasOwnProperty(u)
                            ? (null != l && "onScroll" === u && nr("scroll", e),
                              i || o === l || (i = []))
                            : (i = i || []).push(u, l));
                  }
                }
                r && (i = i || []).push("style", r);
                var u = i;
                (t.updateQueue = u) && (t.flags |= 4);
              }
            }),
            (o = function (e, t, r, n) {
              r !== n && (t.flags |= 4);
            });
          var iR = !1,
            iN = !1,
            iA = "function" == typeof WeakSet ? WeakSet : Set,
            iO = null;
          function iG(e, t) {
            var r = e.ref;
            if (null !== r) {
              if ("function" == typeof r)
                try {
                  r(null);
                } catch (r) {
                  oz(e, t, r);
                }
              else r.current = null;
            }
          }
          function iF(e, t, r) {
            try {
              r();
            } catch (r) {
              oz(e, t, r);
            }
          }
          var iL = !1;
          function iU(e, t, r) {
            var n = t.updateQueue;
            if (null !== (n = null !== n ? n.lastEffect : null)) {
              var a = (n = n.next);
              do {
                if ((a.tag & e) === e) {
                  var s = a.destroy;
                  (a.destroy = void 0), void 0 !== s && iF(t, r, s);
                }
                a = a.next;
              } while (a !== n);
            }
          }
          function iq(e, t) {
            if (
              null !== (t = null !== (t = t.updateQueue) ? t.lastEffect : null)
            ) {
              var r = (t = t.next);
              do {
                if ((r.tag & e) === e) {
                  var n = r.create;
                  r.destroy = n();
                }
                r = r.next;
              } while (r !== t);
            }
          }
          function iD(e) {
            var t = e.ref;
            if (null !== t) {
              var r = e.stateNode;
              e.tag, (e = r), "function" == typeof t ? t(e) : (t.current = e);
            }
          }
          function iQ(e) {
            return 5 === e.tag || 3 === e.tag || 4 === e.tag;
          }
          function iz(e) {
            e: for (;;) {
              for (; null === e.sibling; ) {
                if (null === e.return || iQ(e.return)) return null;
                e = e.return;
              }
              for (
                e.sibling.return = e.return, e = e.sibling;
                5 !== e.tag && 6 !== e.tag && 18 !== e.tag;

              ) {
                if (2 & e.flags || null === e.child || 4 === e.tag) continue e;
                (e.child.return = e), (e = e.child);
              }
              if (!(2 & e.flags)) return e.stateNode;
            }
          }
          var i$ = null,
            iB = !1;
          function iH(e, t, r) {
            for (r = r.child; null !== r; ) iK(e, t, r), (r = r.sibling);
          }
          function iK(e, t, r) {
            if (e8 && "function" == typeof e8.onCommitFiberUnmount)
              try {
                e8.onCommitFiberUnmount(e6, r);
              } catch (e) {}
            switch (r.tag) {
              case 5:
                iN || iG(r, t);
              case 6:
                var n = i$,
                  a = iB;
                (i$ = null),
                  iH(e, t, r),
                  (i$ = n),
                  (iB = a),
                  null !== i$ &&
                    (iB
                      ? ((e = i$),
                        (r = r.stateNode),
                        8 === e.nodeType
                          ? e.parentNode.removeChild(r)
                          : e.removeChild(r))
                      : i$.removeChild(r.stateNode));
                break;
              case 18:
                null !== i$ &&
                  (iB
                    ? ((e = i$),
                      (r = r.stateNode),
                      8 === e.nodeType
                        ? nE(e.parentNode, r)
                        : 1 === e.nodeType && nE(e, r),
                      tN(e))
                    : nE(i$, r.stateNode));
                break;
              case 4:
                (n = i$),
                  (a = iB),
                  (i$ = r.stateNode.containerInfo),
                  (iB = !0),
                  iH(e, t, r),
                  (i$ = n),
                  (iB = a);
                break;
              case 0:
              case 11:
              case 14:
              case 15:
                if (
                  !iN &&
                  null !== (n = r.updateQueue) &&
                  null !== (n = n.lastEffect)
                ) {
                  a = n = n.next;
                  do {
                    var s = a,
                      i = s.destroy;
                    (s = s.tag),
                      void 0 !== i &&
                        (0 != (2 & s)
                          ? iF(r, t, i)
                          : 0 != (4 & s) && iF(r, t, i)),
                      (a = a.next);
                  } while (a !== n);
                }
                iH(e, t, r);
                break;
              case 1:
                if (
                  !iN &&
                  (iG(r, t),
                  "function" == typeof (n = r.stateNode).componentWillUnmount)
                )
                  try {
                    (n.props = r.memoizedProps),
                      (n.state = r.memoizedState),
                      n.componentWillUnmount();
                  } catch (e) {
                    oz(r, t, e);
                  }
                iH(e, t, r);
                break;
              case 21:
              default:
                iH(e, t, r);
                break;
              case 22:
                1 & r.mode
                  ? ((iN = (n = iN) || null !== r.memoizedState),
                    iH(e, t, r),
                    (iN = n))
                  : iH(e, t, r);
            }
          }
          function iW(e) {
            var t = e.updateQueue;
            if (null !== t) {
              e.updateQueue = null;
              var r = e.stateNode;
              null === r && (r = e.stateNode = new iA()),
                t.forEach(function (t) {
                  var n = oK.bind(null, e, t);
                  r.has(t) || (r.add(t), t.then(n, n));
                });
            }
          }
          function iX(e, t) {
            var r = t.deletions;
            if (null !== r)
              for (var n = 0; n < r.length; n++) {
                var a = r[n];
                try {
                  var s = t,
                    i = s;
                  e: for (; null !== i; ) {
                    switch (i.tag) {
                      case 5:
                        (i$ = i.stateNode), (iB = !1);
                        break e;
                      case 3:
                      case 4:
                        (i$ = i.stateNode.containerInfo), (iB = !0);
                        break e;
                    }
                    i = i.return;
                  }
                  if (null === i$) throw Error(d(160));
                  iK(e, s, a), (i$ = null), (iB = !1);
                  var o = a.alternate;
                  null !== o && (o.return = null), (a.return = null);
                } catch (e) {
                  oz(a, t, e);
                }
              }
            if (12854 & t.subtreeFlags)
              for (t = t.child; null !== t; ) iV(t, e), (t = t.sibling);
          }
          function iV(e, t) {
            var r = e.alternate,
              n = e.flags;
            switch (e.tag) {
              case 0:
              case 11:
              case 14:
              case 15:
                if ((iX(t, e), iY(e), 4 & n)) {
                  try {
                    iU(3, e, e.return), iq(3, e);
                  } catch (t) {
                    oz(e, e.return, t);
                  }
                  try {
                    iU(5, e, e.return);
                  } catch (t) {
                    oz(e, e.return, t);
                  }
                }
                break;
              case 1:
                iX(t, e), iY(e), 512 & n && null !== r && iG(r, r.return);
                break;
              case 5:
                if (
                  (iX(t, e),
                  iY(e),
                  512 & n && null !== r && iG(r, r.return),
                  32 & e.flags)
                ) {
                  var a = e.stateNode;
                  try {
                    em(a, "");
                  } catch (t) {
                    oz(e, e.return, t);
                  }
                }
                if (4 & n && null != (a = e.stateNode)) {
                  var s = e.memoizedProps,
                    i = null !== r ? r.memoizedProps : s,
                    o = e.type,
                    l = e.updateQueue;
                  if (((e.updateQueue = null), null !== l))
                    try {
                      "input" === o &&
                        "radio" === s.type &&
                        null != s.name &&
                        ee(a, s),
                        ex(o, i);
                      var u = ex(o, s);
                      for (i = 0; i < l.length; i += 2) {
                        var c = l[i],
                          f = l[i + 1];
                        "style" === c
                          ? eb(a, f)
                          : "dangerouslySetInnerHTML" === c
                          ? ep(a, f)
                          : "children" === c
                          ? em(a, f)
                          : E(a, c, f, u);
                      }
                      switch (o) {
                        case "input":
                          et(a, s);
                          break;
                        case "textarea":
                          el(a, s);
                          break;
                        case "select":
                          var h = a._wrapperState.wasMultiple;
                          a._wrapperState.wasMultiple = !!s.multiple;
                          var p = s.value;
                          null != p
                            ? es(a, !!s.multiple, p, !1)
                            : !!s.multiple !== h &&
                              (null != s.defaultValue
                                ? es(a, !!s.multiple, s.defaultValue, !0)
                                : es(
                                    a,
                                    !!s.multiple,
                                    s.multiple ? [] : "",
                                    !1
                                  ));
                      }
                      a[nI] = s;
                    } catch (t) {
                      oz(e, e.return, t);
                    }
                }
                break;
              case 6:
                if ((iX(t, e), iY(e), 4 & n)) {
                  if (null === e.stateNode) throw Error(d(162));
                  (a = e.stateNode), (s = e.memoizedProps);
                  try {
                    a.nodeValue = s;
                  } catch (t) {
                    oz(e, e.return, t);
                  }
                }
                break;
              case 3:
                if (
                  (iX(t, e),
                  iY(e),
                  4 & n && null !== r && r.memoizedState.isDehydrated)
                )
                  try {
                    tN(t.containerInfo);
                  } catch (t) {
                    oz(e, e.return, t);
                  }
                break;
              case 4:
              default:
                iX(t, e), iY(e);
                break;
              case 13:
                iX(t, e),
                  iY(e),
                  8192 & (a = e.child).flags &&
                    ((s = null !== a.memoizedState),
                    (a.stateNode.isHidden = s),
                    s &&
                      (null === a.alternate ||
                        null === a.alternate.memoizedState) &&
                      (ol = eZ())),
                  4 & n && iW(e);
                break;
              case 22:
                if (
                  ((c = null !== r && null !== r.memoizedState),
                  1 & e.mode
                    ? ((iN = (u = iN) || c), iX(t, e), (iN = u))
                    : iX(t, e),
                  iY(e),
                  8192 & n)
                ) {
                  if (
                    ((u = null !== e.memoizedState),
                    (e.stateNode.isHidden = u) && !c && 0 != (1 & e.mode))
                  )
                    for (iO = e, c = e.child; null !== c; ) {
                      for (f = iO = c; null !== iO; ) {
                        switch (((p = (h = iO).child), h.tag)) {
                          case 0:
                          case 11:
                          case 14:
                          case 15:
                            iU(4, h, h.return);
                            break;
                          case 1:
                            iG(h, h.return);
                            var m = h.stateNode;
                            if ("function" == typeof m.componentWillUnmount) {
                              (n = h), (r = h.return);
                              try {
                                (t = n),
                                  (m.props = t.memoizedProps),
                                  (m.state = t.memoizedState),
                                  m.componentWillUnmount();
                              } catch (e) {
                                oz(n, r, e);
                              }
                            }
                            break;
                          case 5:
                            iG(h, h.return);
                            break;
                          case 22:
                            if (null !== h.memoizedState) {
                              iZ(f);
                              continue;
                            }
                        }
                        null !== p ? ((p.return = h), (iO = p)) : iZ(f);
                      }
                      c = c.sibling;
                    }
                  e: for (c = null, f = e; ; ) {
                    if (5 === f.tag) {
                      if (null === c) {
                        c = f;
                        try {
                          (a = f.stateNode),
                            u
                              ? ((s = a.style),
                                "function" == typeof s.setProperty
                                  ? s.setProperty(
                                      "display",
                                      "none",
                                      "important"
                                    )
                                  : (s.display = "none"))
                              : ((o = f.stateNode),
                                (i =
                                  null != (l = f.memoizedProps.style) &&
                                  l.hasOwnProperty("display")
                                    ? l.display
                                    : null),
                                (o.style.display = ev("display", i)));
                        } catch (t) {
                          oz(e, e.return, t);
                        }
                      }
                    } else if (6 === f.tag) {
                      if (null === c)
                        try {
                          f.stateNode.nodeValue = u ? "" : f.memoizedProps;
                        } catch (t) {
                          oz(e, e.return, t);
                        }
                    } else if (
                      ((22 !== f.tag && 23 !== f.tag) ||
                        null === f.memoizedState ||
                        f === e) &&
                      null !== f.child
                    ) {
                      (f.child.return = f), (f = f.child);
                      continue;
                    }
                    if (f === e) break;
                    for (; null === f.sibling; ) {
                      if (null === f.return || f.return === e) break e;
                      c === f && (c = null), (f = f.return);
                    }
                    c === f && (c = null),
                      (f.sibling.return = f.return),
                      (f = f.sibling);
                  }
                }
                break;
              case 19:
                iX(t, e), iY(e), 4 & n && iW(e);
              case 21:
            }
          }
          function iY(e) {
            var t = e.flags;
            if (2 & t) {
              try {
                e: {
                  for (var r = e.return; null !== r; ) {
                    if (iQ(r)) {
                      var n = r;
                      break e;
                    }
                    r = r.return;
                  }
                  throw Error(d(160));
                }
                switch (n.tag) {
                  case 5:
                    var a = n.stateNode;
                    32 & n.flags && (em(a, ""), (n.flags &= -33));
                    var s = iz(e);
                    !(function e(t, r, n) {
                      var a = t.tag;
                      if (5 === a || 6 === a)
                        (t = t.stateNode),
                          r ? n.insertBefore(t, r) : n.appendChild(t);
                      else if (4 !== a && null !== (t = t.child))
                        for (e(t, r, n), t = t.sibling; null !== t; )
                          e(t, r, n), (t = t.sibling);
                    })(e, s, a);
                    break;
                  case 3:
                  case 4:
                    var i = n.stateNode.containerInfo,
                      o = iz(e);
                    !(function e(t, r, n) {
                      var a = t.tag;
                      if (5 === a || 6 === a)
                        (t = t.stateNode),
                          r
                            ? 8 === n.nodeType
                              ? n.parentNode.insertBefore(t, r)
                              : n.insertBefore(t, r)
                            : (8 === n.nodeType
                                ? (r = n.parentNode).insertBefore(t, n)
                                : (r = n).appendChild(t),
                              null != (n = n._reactRootContainer) ||
                                null !== r.onclick ||
                                (r.onclick = ny));
                      else if (4 !== a && null !== (t = t.child))
                        for (e(t, r, n), t = t.sibling; null !== t; )
                          e(t, r, n), (t = t.sibling);
                    })(e, o, i);
                    break;
                  default:
                    throw Error(d(161));
                }
              } catch (t) {
                oz(e, e.return, t);
              }
              e.flags &= -3;
            }
            4096 & t && (e.flags &= -4097);
          }
          function iJ(e) {
            for (; null !== iO; ) {
              var t = iO;
              if (0 != (8772 & t.flags)) {
                var r = t.alternate;
                try {
                  if (0 != (8772 & t.flags))
                    switch (t.tag) {
                      case 0:
                      case 11:
                      case 15:
                        iN || iq(5, t);
                        break;
                      case 1:
                        var n = t.stateNode;
                        if (4 & t.flags && !iN) {
                          if (null === r) n.componentDidMount();
                          else {
                            var a =
                              t.elementType === t.type
                                ? r.memoizedProps
                                : aS(t.type, r.memoizedProps);
                            n.componentDidUpdate(
                              a,
                              r.memoizedState,
                              n.__reactInternalSnapshotBeforeUpdate
                            );
                          }
                        }
                        var s = t.updateQueue;
                        null !== s && aB(t, s, n);
                        break;
                      case 3:
                        var i = t.updateQueue;
                        if (null !== i) {
                          if (((r = null), null !== t.child))
                            switch (t.child.tag) {
                              case 5:
                              case 1:
                                r = t.child.stateNode;
                            }
                          aB(t, i, r);
                        }
                        break;
                      case 5:
                        var o = t.stateNode;
                        if (null === r && 4 & t.flags) {
                          r = o;
                          var l = t.memoizedProps;
                          switch (t.type) {
                            case "button":
                            case "input":
                            case "select":
                            case "textarea":
                              l.autoFocus && r.focus();
                              break;
                            case "img":
                              l.src && (r.src = l.src);
                          }
                        }
                        break;
                      case 6:
                      case 4:
                      case 12:
                      case 19:
                      case 17:
                      case 21:
                      case 22:
                      case 23:
                      case 25:
                        break;
                      case 13:
                        if (null === t.memoizedState) {
                          var u = t.alternate;
                          if (null !== u) {
                            var c = u.memoizedState;
                            if (null !== c) {
                              var f = c.dehydrated;
                              null !== f && tN(f);
                            }
                          }
                        }
                        break;
                      default:
                        throw Error(d(163));
                    }
                  iN || (512 & t.flags && iD(t));
                } catch (e) {
                  oz(t, t.return, e);
                }
              }
              if (t === e) {
                iO = null;
                break;
              }
              if (null !== (r = t.sibling)) {
                (r.return = t.return), (iO = r);
                break;
              }
              iO = t.return;
            }
          }
          function iZ(e) {
            for (; null !== iO; ) {
              var t = iO;
              if (t === e) {
                iO = null;
                break;
              }
              var r = t.sibling;
              if (null !== r) {
                (r.return = t.return), (iO = r);
                break;
              }
              iO = t.return;
            }
          }
          function i0(e) {
            for (; null !== iO; ) {
              var t = iO;
              try {
                switch (t.tag) {
                  case 0:
                  case 11:
                  case 15:
                    var r = t.return;
                    try {
                      iq(4, t);
                    } catch (e) {
                      oz(t, r, e);
                    }
                    break;
                  case 1:
                    var n = t.stateNode;
                    if ("function" == typeof n.componentDidMount) {
                      var a = t.return;
                      try {
                        n.componentDidMount();
                      } catch (e) {
                        oz(t, a, e);
                      }
                    }
                    var s = t.return;
                    try {
                      iD(t);
                    } catch (e) {
                      oz(t, s, e);
                    }
                    break;
                  case 5:
                    var i = t.return;
                    try {
                      iD(t);
                    } catch (e) {
                      oz(t, i, e);
                    }
                }
              } catch (e) {
                oz(t, t.return, e);
              }
              if (t === e) {
                iO = null;
                break;
              }
              var o = t.sibling;
              if (null !== o) {
                (o.return = t.return), (iO = o);
                break;
              }
              iO = t.return;
            }
          }
          var i1 = Math.ceil,
            i2 = j.ReactCurrentDispatcher,
            i4 = j.ReactCurrentOwner,
            i3 = j.ReactCurrentBatchConfig,
            i5 = 0,
            i6 = null,
            i8 = null,
            i9 = 0,
            i7 = 0,
            oe = nD(0),
            ot = 0,
            or = null,
            on = 0,
            oa = 0,
            os = 0,
            oi = null,
            oo = null,
            ol = 0,
            ou = 1 / 0,
            oc = null,
            od = !1,
            of = null,
            oh = null,
            op = !1,
            om = null,
            oy = 0,
            og = 0,
            ov = null,
            ob = -1,
            o_ = 0;
          function ow() {
            return 0 != (6 & i5) ? eZ() : -1 !== ob ? ob : (ob = eZ());
          }
          function ox(e) {
            return 0 == (1 & e.mode)
              ? 1
              : 0 != (2 & i5) && 0 !== i9
              ? i9 & -i9
              : null !== ax.transition
              ? (0 === o_ && (o_ = ti()), o_)
              : 0 !== (e = tc)
              ? e
              : (e = void 0 === (e = window.event) ? 16 : tD(e.type));
          }
          function oS(e, t, r, n) {
            if (50 < og) throw ((og = 0), (ov = null), Error(d(185)));
            tl(e, r, n),
              (0 == (2 & i5) || e !== i6) &&
                (e === i6 &&
                  (0 == (2 & i5) && (oa |= r), 4 === ot && oM(e, i9)),
                ok(e, n),
                1 === r &&
                  0 === i5 &&
                  0 == (1 & t.mode) &&
                  ((ou = eZ() + 500), n2 && n5()));
          }
          function ok(e, t) {
            var r,
              n,
              a,
              s = e.callbackNode;
            !(function (e, t) {
              for (
                var r = e.suspendedLanes,
                  n = e.pingedLanes,
                  a = e.expirationTimes,
                  s = e.pendingLanes;
                0 < s;

              ) {
                var i = 31 - e9(s),
                  o = 1 << i,
                  l = a[i];
                -1 === l
                  ? (0 == (o & r) || 0 != (o & n)) &&
                    (a[i] = (function (e, t) {
                      switch (e) {
                        case 1:
                        case 2:
                        case 4:
                          return t + 250;
                        case 8:
                        case 16:
                        case 32:
                        case 64:
                        case 128:
                        case 256:
                        case 512:
                        case 1024:
                        case 2048:
                        case 4096:
                        case 8192:
                        case 16384:
                        case 32768:
                        case 65536:
                        case 131072:
                        case 262144:
                        case 524288:
                        case 1048576:
                        case 2097152:
                          return t + 5e3;
                        default:
                          return -1;
                      }
                    })(o, t))
                  : l <= t && (e.expiredLanes |= o),
                  (s &= ~o);
              }
            })(e, t);
            var i = ta(e, e === i6 ? i9 : 0);
            if (0 === i)
              null !== s && eV(s),
                (e.callbackNode = null),
                (e.callbackPriority = 0);
            else if (((t = i & -i), e.callbackPriority !== t)) {
              if ((null != s && eV(s), 1 === t))
                0 === e.tag
                  ? ((a = oT.bind(null, e)), (n2 = !0), n3(a))
                  : n3(oT.bind(null, e)),
                  nS(function () {
                    0 == (6 & i5) && n5();
                  }),
                  (s = null);
              else {
                switch (td(i)) {
                  case 1:
                    s = e1;
                    break;
                  case 4:
                    s = e2;
                    break;
                  case 16:
                  default:
                    s = e4;
                    break;
                  case 536870912:
                    s = e5;
                }
                s = eX(s, oE.bind(null, e));
              }
              (e.callbackPriority = t), (e.callbackNode = s);
            }
          }
          function oE(e, t) {
            if (((ob = -1), (o_ = 0), 0 != (6 & i5))) throw Error(d(327));
            var r = e.callbackNode;
            if (oD() && e.callbackNode !== r) return null;
            var n = ta(e, e === i6 ? i9 : 0);
            if (0 === n) return null;
            if (0 != (30 & n) || 0 != (n & e.expiredLanes) || t) t = oF(e, n);
            else {
              t = n;
              var a = i5;
              i5 |= 2;
              var s = oO();
              for (
                (i6 !== e || i9 !== t) &&
                ((oc = null), (ou = eZ() + 500), oN(e, t));
                ;

              )
                try {
                  (function () {
                    for (; null !== i8 && !eY(); ) oL(i8);
                  })();
                  break;
                } catch (t) {
                  oA(e, t);
                }
              aM(),
                (i2.current = s),
                (i5 = a),
                null !== i8 ? (t = 0) : ((i6 = null), (i9 = 0), (t = ot));
            }
            if (0 !== t) {
              if (
                (2 === t && 0 !== (a = ts(e)) && ((n = a), (t = oj(e, a))),
                1 === t)
              )
                throw ((r = or), oN(e, 0), oM(e, n), ok(e, eZ()), r);
              if (6 === t) oM(e, n);
              else {
                if (
                  ((a = e.current.alternate),
                  0 == (30 & n) &&
                    !(function (e) {
                      for (var t = e; ; ) {
                        if (16384 & t.flags) {
                          var r = t.updateQueue;
                          if (null !== r && null !== (r = r.stores))
                            for (var n = 0; n < r.length; n++) {
                              var a = r[n],
                                s = a.getSnapshot;
                              a = a.value;
                              try {
                                if (!rG(s(), a)) return !1;
                              } catch (e) {
                                return !1;
                              }
                            }
                        }
                        if (
                          ((r = t.child), 16384 & t.subtreeFlags && null !== r)
                        )
                          (r.return = t), (t = r);
                        else {
                          if (t === e) break;
                          for (; null === t.sibling; ) {
                            if (null === t.return || t.return === e) return !0;
                            t = t.return;
                          }
                          (t.sibling.return = t.return), (t = t.sibling);
                        }
                      }
                      return !0;
                    })(a) &&
                    (2 === (t = oF(e, n)) &&
                      0 !== (s = ts(e)) &&
                      ((n = s), (t = oj(e, s))),
                    1 === t))
                )
                  throw ((r = or), oN(e, 0), oM(e, n), ok(e, eZ()), r);
                switch (((e.finishedWork = a), (e.finishedLanes = n), t)) {
                  case 0:
                  case 1:
                    throw Error(d(345));
                  case 2:
                  case 5:
                    oq(e, oo, oc);
                    break;
                  case 3:
                    if (
                      (oM(e, n),
                      (130023424 & n) === n && 10 < (t = ol + 500 - eZ()))
                    ) {
                      if (0 !== ta(e, 0)) break;
                      if (((a = e.suspendedLanes) & n) !== n) {
                        ow(), (e.pingedLanes |= e.suspendedLanes & a);
                        break;
                      }
                      e.timeoutHandle = n_(oq.bind(null, e, oo, oc), t);
                      break;
                    }
                    oq(e, oo, oc);
                    break;
                  case 4:
                    if ((oM(e, n), (4194240 & n) === n)) break;
                    for (a = -1, t = e.eventTimes; 0 < n; ) {
                      var i = 31 - e9(n);
                      (s = 1 << i), (i = t[i]) > a && (a = i), (n &= ~s);
                    }
                    if (
                      ((n = a),
                      10 <
                        (n =
                          (120 > (n = eZ() - n)
                            ? 120
                            : 480 > n
                            ? 480
                            : 1080 > n
                            ? 1080
                            : 1920 > n
                            ? 1920
                            : 3e3 > n
                            ? 3e3
                            : 4320 > n
                            ? 4320
                            : 1960 * i1(n / 1960)) - n))
                    ) {
                      e.timeoutHandle = n_(oq.bind(null, e, oo, oc), n);
                      break;
                    }
                    oq(e, oo, oc);
                    break;
                  default:
                    throw Error(d(329));
                }
              }
            }
            return ok(e, eZ()), e.callbackNode === r ? oE.bind(null, e) : null;
          }
          function oj(e, t) {
            var r = oi;
            return (
              e.current.memoizedState.isDehydrated && (oN(e, t).flags |= 256),
              2 !== (e = oF(e, t)) && ((t = oo), (oo = r), null !== t && oC(t)),
              e
            );
          }
          function oC(e) {
            null === oo ? (oo = e) : oo.push.apply(oo, e);
          }
          function oM(e, t) {
            for (
              t &= ~os,
                t &= ~oa,
                e.suspendedLanes |= t,
                e.pingedLanes &= ~t,
                e = e.expirationTimes;
              0 < t;

            ) {
              var r = 31 - e9(t),
                n = 1 << r;
              (e[r] = -1), (t &= ~n);
            }
          }
          function oT(e) {
            if (0 != (6 & i5)) throw Error(d(327));
            oD();
            var t = ta(e, 0);
            if (0 == (1 & t)) return ok(e, eZ()), null;
            var r = oF(e, t);
            if (0 !== e.tag && 2 === r) {
              var n = ts(e);
              0 !== n && ((t = n), (r = oj(e, n)));
            }
            if (1 === r) throw ((r = or), oN(e, 0), oM(e, t), ok(e, eZ()), r);
            if (6 === r) throw Error(d(345));
            return (
              (e.finishedWork = e.current.alternate),
              (e.finishedLanes = t),
              oq(e, oo, oc),
              ok(e, eZ()),
              null
            );
          }
          function oI(e, t) {
            var r = i5;
            i5 |= 1;
            try {
              return e(t);
            } finally {
              0 === (i5 = r) && ((ou = eZ() + 500), n2 && n5());
            }
          }
          function oP(e) {
            null !== om && 0 === om.tag && 0 == (6 & i5) && oD();
            var t = i5;
            i5 |= 1;
            var r = i3.transition,
              n = tc;
            try {
              if (((i3.transition = null), (tc = 1), e)) return e();
            } finally {
              (tc = n), (i3.transition = r), 0 == (6 & (i5 = t)) && n5();
            }
          }
          function oR() {
            (i7 = oe.current), nQ(oe);
          }
          function oN(e, t) {
            (e.finishedWork = null), (e.finishedLanes = 0);
            var r = e.timeoutHandle;
            if ((-1 !== r && ((e.timeoutHandle = -1), nw(r)), null !== i8))
              for (r = i8.return; null !== r; ) {
                var n = r;
                switch ((al(n), n.tag)) {
                  case 1:
                    null != (n = n.type.childContextTypes) && nV();
                    break;
                  case 3:
                    st(), nQ(nH), nQ(nB), so();
                    break;
                  case 5:
                    sn(n);
                    break;
                  case 4:
                    st();
                    break;
                  case 13:
                  case 19:
                    nQ(sa);
                    break;
                  case 10:
                    aT(n.type._context);
                    break;
                  case 22:
                  case 23:
                    oR();
                }
                r = r.return;
              }
            if (
              ((i6 = e),
              (i8 = e = oY(e.current, null)),
              (i9 = i7 = t),
              (ot = 0),
              (or = null),
              (os = oa = on = 0),
              (oo = oi = null),
              null !== aN)
            ) {
              for (t = 0; t < aN.length; t++)
                if (null !== (n = (r = aN[t]).interleaved)) {
                  r.interleaved = null;
                  var a = n.next,
                    s = r.pending;
                  if (null !== s) {
                    var i = s.next;
                    (s.next = a), (n.next = i);
                  }
                  r.pending = n;
                }
              aN = null;
            }
            return e;
          }
          function oA(e, t) {
            for (;;) {
              var r = i8;
              try {
                if ((aM(), (sl.current = s2), sp)) {
                  for (var n = sd.memoizedState; null !== n; ) {
                    var a = n.queue;
                    null !== a && (a.pending = null), (n = n.next);
                  }
                  sp = !1;
                }
                if (
                  ((sc = 0),
                  (sh = sf = sd = null),
                  (sm = !1),
                  (sy = 0),
                  (i4.current = null),
                  null === r || null === r.return)
                ) {
                  (ot = 1), (or = t), (i8 = null);
                  break;
                }
                e: {
                  var s = e,
                    i = r.return,
                    o = r,
                    l = t;
                  if (
                    ((t = i9),
                    (o.flags |= 32768),
                    null !== l &&
                      "object" == typeof l &&
                      "function" == typeof l.then)
                  ) {
                    var u = l,
                      c = o,
                      f = c.tag;
                    if (
                      0 == (1 & c.mode) &&
                      (0 === f || 11 === f || 15 === f)
                    ) {
                      var h = c.alternate;
                      h
                        ? ((c.updateQueue = h.updateQueue),
                          (c.memoizedState = h.memoizedState),
                          (c.lanes = h.lanes))
                        : ((c.updateQueue = null), (c.memoizedState = null));
                    }
                    var p = ia(i);
                    if (null !== p) {
                      (p.flags &= -257),
                        is(p, i, o, s, t),
                        1 & p.mode && ir(s, u, t),
                        (t = p),
                        (l = u);
                      var m = t.updateQueue;
                      if (null === m) {
                        var y = new Set();
                        y.add(l), (t.updateQueue = y);
                      } else m.add(l);
                      break e;
                    }
                    if (0 == (1 & t)) {
                      ir(s, u, t), oG();
                      break e;
                    }
                    l = Error(d(426));
                  } else if (ad && 1 & o.mode) {
                    var g = ia(i);
                    if (null !== g) {
                      0 == (65536 & g.flags) && (g.flags |= 256),
                        is(g, i, o, s, t),
                        aw(s6(l, o));
                      break e;
                    }
                  }
                  (s = l = s6(l, o)),
                    4 !== ot && (ot = 2),
                    null === oi ? (oi = [s]) : oi.push(s),
                    (s = i);
                  do {
                    switch (s.tag) {
                      case 3:
                        (s.flags |= 65536), (t &= -t), (s.lanes |= t);
                        var v = ie(s, l, t);
                        az(s, v);
                        break e;
                      case 1:
                        o = l;
                        var b = s.type,
                          _ = s.stateNode;
                        if (
                          0 == (128 & s.flags) &&
                          ("function" == typeof b.getDerivedStateFromError ||
                            (null !== _ &&
                              "function" == typeof _.componentDidCatch &&
                              (null === oh || !oh.has(_))))
                        ) {
                          (s.flags |= 65536), (t &= -t), (s.lanes |= t);
                          var w = it(s, o, t);
                          az(s, w);
                          break e;
                        }
                    }
                    s = s.return;
                  } while (null !== s);
                }
                oU(r);
              } catch (e) {
                (t = e), i8 === r && null !== r && (i8 = r = r.return);
                continue;
              }
              break;
            }
          }
          function oO() {
            var e = i2.current;
            return (i2.current = s2), null === e ? s2 : e;
          }
          function oG() {
            (0 === ot || 3 === ot || 2 === ot) && (ot = 4),
              null === i6 ||
                (0 == (268435455 & on) && 0 == (268435455 & oa)) ||
                oM(i6, i9);
          }
          function oF(e, t) {
            var r = i5;
            i5 |= 2;
            var n = oO();
            for ((i6 !== e || i9 !== t) && ((oc = null), oN(e, t)); ; )
              try {
                (function () {
                  for (; null !== i8; ) oL(i8);
                })();
                break;
              } catch (t) {
                oA(e, t);
              }
            if ((aM(), (i5 = r), (i2.current = n), null !== i8))
              throw Error(d(261));
            return (i6 = null), (i9 = 0), ot;
          }
          function oL(e) {
            var t = l(e.alternate, e, i7);
            (e.memoizedProps = e.pendingProps),
              null === t ? oU(e) : (i8 = t),
              (i4.current = null);
          }
          function oU(e) {
            var t = e;
            do {
              var r = t.alternate;
              if (((e = t.return), 0 == (32768 & t.flags))) {
                if (
                  null !==
                  (r = (function (e, t, r) {
                    var n = t.pendingProps;
                    switch ((al(t), t.tag)) {
                      case 2:
                      case 16:
                      case 15:
                      case 0:
                      case 11:
                      case 7:
                      case 8:
                      case 12:
                      case 9:
                      case 14:
                        return iP(t), null;
                      case 1:
                      case 17:
                        return nX(t.type) && nV(), iP(t), null;
                      case 3:
                        return (
                          (n = t.stateNode),
                          st(),
                          nQ(nH),
                          nQ(nB),
                          so(),
                          n.pendingContext &&
                            ((n.context = n.pendingContext),
                            (n.pendingContext = null)),
                          (null === e || null === e.child) &&
                            (av(t)
                              ? (t.flags |= 4)
                              : null === e ||
                                (e.memoizedState.isDehydrated &&
                                  0 == (256 & t.flags)) ||
                                ((t.flags |= 1024),
                                null !== af && (oC(af), (af = null)))),
                          s(e, t),
                          iP(t),
                          null
                        );
                      case 5:
                        sn(t);
                        var l = a7(a9.current);
                        if (((r = t.type), null !== e && null != t.stateNode))
                          i(e, t, r, n, l),
                            e.ref !== t.ref &&
                              ((t.flags |= 512), (t.flags |= 2097152));
                        else {
                          if (!n) {
                            if (null === t.stateNode) throw Error(d(166));
                            return iP(t), null;
                          }
                          if (((e = a7(a6.current)), av(t))) {
                            (n = t.stateNode), (r = t.type);
                            var u = t.memoizedProps;
                            switch (
                              ((n[nT] = t),
                              (n[nI] = u),
                              (e = 0 != (1 & t.mode)),
                              r)
                            ) {
                              case "dialog":
                                nr("cancel", n), nr("close", n);
                                break;
                              case "iframe":
                              case "object":
                              case "embed":
                                nr("load", n);
                                break;
                              case "video":
                              case "audio":
                                for (l = 0; l < r9.length; l++) nr(r9[l], n);
                                break;
                              case "source":
                                nr("error", n);
                                break;
                              case "img":
                              case "image":
                              case "link":
                                nr("error", n), nr("load", n);
                                break;
                              case "details":
                                nr("toggle", n);
                                break;
                              case "input":
                                Z(n, u), nr("invalid", n);
                                break;
                              case "select":
                                (n._wrapperState = {
                                  wasMultiple: !!u.multiple,
                                }),
                                  nr("invalid", n);
                                break;
                              case "textarea":
                                eo(n, u), nr("invalid", n);
                            }
                            for (var c in (ew(r, u), (l = null), u))
                              if (u.hasOwnProperty(c)) {
                                var f = u[c];
                                "children" === c
                                  ? "string" == typeof f
                                    ? n.textContent !== f &&
                                      (!0 !== u.suppressHydrationWarning &&
                                        nm(n.textContent, f, e),
                                      (l = ["children", f]))
                                    : "number" == typeof f &&
                                      n.textContent !== "" + f &&
                                      (!0 !== u.suppressHydrationWarning &&
                                        nm(n.textContent, f, e),
                                      (l = ["children", "" + f]))
                                  : h.hasOwnProperty(c) &&
                                    null != f &&
                                    "onScroll" === c &&
                                    nr("scroll", n);
                              }
                            switch (r) {
                              case "input":
                                X(n), er(n, u, !0);
                                break;
                              case "textarea":
                                X(n), eu(n);
                                break;
                              case "select":
                              case "option":
                                break;
                              default:
                                "function" == typeof u.onClick &&
                                  (n.onclick = ny);
                            }
                            (n = l),
                              (t.updateQueue = n),
                              null !== n && (t.flags |= 4);
                          } else {
                            (c = 9 === l.nodeType ? l : l.ownerDocument),
                              "http://www.w3.org/1999/xhtml" === e &&
                                (e = ec(r)),
                              "http://www.w3.org/1999/xhtml" === e
                                ? "script" === r
                                  ? (((e = c.createElement("div")).innerHTML =
                                      "<script></script>"),
                                    (e = e.removeChild(e.firstChild)))
                                  : "string" == typeof n.is
                                  ? (e = c.createElement(r, { is: n.is }))
                                  : ((e = c.createElement(r)),
                                    "select" === r &&
                                      ((c = e),
                                      n.multiple
                                        ? (c.multiple = !0)
                                        : n.size && (c.size = n.size)))
                                : (e = c.createElementNS(e, r)),
                              (e[nT] = t),
                              (e[nI] = n),
                              a(e, t, !1, !1),
                              (t.stateNode = e);
                            e: {
                              switch (((c = ex(r, n)), r)) {
                                case "dialog":
                                  nr("cancel", e), nr("close", e), (l = n);
                                  break;
                                case "iframe":
                                case "object":
                                case "embed":
                                  nr("load", e), (l = n);
                                  break;
                                case "video":
                                case "audio":
                                  for (l = 0; l < r9.length; l++) nr(r9[l], e);
                                  l = n;
                                  break;
                                case "source":
                                  nr("error", e), (l = n);
                                  break;
                                case "img":
                                case "image":
                                case "link":
                                  nr("error", e), nr("load", e), (l = n);
                                  break;
                                case "details":
                                  nr("toggle", e), (l = n);
                                  break;
                                case "input":
                                  Z(e, n), (l = J(e, n)), nr("invalid", e);
                                  break;
                                case "option":
                                default:
                                  l = n;
                                  break;
                                case "select":
                                  (e._wrapperState = {
                                    wasMultiple: !!n.multiple,
                                  }),
                                    (l = z({}, n, { value: void 0 })),
                                    nr("invalid", e);
                                  break;
                                case "textarea":
                                  eo(e, n), (l = ei(e, n)), nr("invalid", e);
                              }
                              for (u in (ew(r, l), (f = l)))
                                if (f.hasOwnProperty(u)) {
                                  var p = f[u];
                                  "style" === u
                                    ? eb(e, p)
                                    : "dangerouslySetInnerHTML" === u
                                    ? null != (p = p ? p.__html : void 0) &&
                                      ep(e, p)
                                    : "children" === u
                                    ? "string" == typeof p
                                      ? ("textarea" !== r || "" !== p) &&
                                        em(e, p)
                                      : "number" == typeof p && em(e, "" + p)
                                    : "suppressContentEditableWarning" !== u &&
                                      "suppressHydrationWarning" !== u &&
                                      "autoFocus" !== u &&
                                      (h.hasOwnProperty(u)
                                        ? null != p &&
                                          "onScroll" === u &&
                                          nr("scroll", e)
                                        : null != p && E(e, u, p, c));
                                }
                              switch (r) {
                                case "input":
                                  X(e), er(e, n, !1);
                                  break;
                                case "textarea":
                                  X(e), eu(e);
                                  break;
                                case "option":
                                  null != n.value &&
                                    e.setAttribute("value", "" + K(n.value));
                                  break;
                                case "select":
                                  (e.multiple = !!n.multiple),
                                    null != (u = n.value)
                                      ? es(e, !!n.multiple, u, !1)
                                      : null != n.defaultValue &&
                                        es(e, !!n.multiple, n.defaultValue, !0);
                                  break;
                                default:
                                  "function" == typeof l.onClick &&
                                    (e.onclick = ny);
                              }
                              switch (r) {
                                case "button":
                                case "input":
                                case "select":
                                case "textarea":
                                  n = !!n.autoFocus;
                                  break e;
                                case "img":
                                  n = !0;
                                  break e;
                                default:
                                  n = !1;
                              }
                            }
                            n && (t.flags |= 4);
                          }
                          null !== t.ref &&
                            ((t.flags |= 512), (t.flags |= 2097152));
                        }
                        return iP(t), null;
                      case 6:
                        if (e && null != t.stateNode)
                          o(e, t, e.memoizedProps, n);
                        else {
                          if ("string" != typeof n && null === t.stateNode)
                            throw Error(d(166));
                          if (((r = a7(a9.current)), a7(a6.current), av(t))) {
                            if (
                              ((n = t.stateNode),
                              (r = t.memoizedProps),
                              (n[nT] = t),
                              (u = n.nodeValue !== r) && null !== (e = au))
                            )
                              switch (e.tag) {
                                case 3:
                                  nm(n.nodeValue, r, 0 != (1 & e.mode));
                                  break;
                                case 5:
                                  !0 !==
                                    e.memoizedProps.suppressHydrationWarning &&
                                    nm(n.nodeValue, r, 0 != (1 & e.mode));
                              }
                            u && (t.flags |= 4);
                          } else
                            ((n = (
                              9 === r.nodeType ? r : r.ownerDocument
                            ).createTextNode(n))[nT] = t),
                              (t.stateNode = n);
                        }
                        return iP(t), null;
                      case 13:
                        if (
                          (nQ(sa),
                          (n = t.memoizedState),
                          null === e ||
                            (null !== e.memoizedState &&
                              null !== e.memoizedState.dehydrated))
                        ) {
                          if (
                            ad &&
                            null !== ac &&
                            0 != (1 & t.mode) &&
                            0 == (128 & t.flags)
                          )
                            ab(), a_(), (t.flags |= 98560), (u = !1);
                          else if (
                            ((u = av(t)), null !== n && null !== n.dehydrated)
                          ) {
                            if (null === e) {
                              if (!u) throw Error(d(318));
                              if (
                                !(u =
                                  null !== (u = t.memoizedState)
                                    ? u.dehydrated
                                    : null)
                              )
                                throw Error(d(317));
                              u[nT] = t;
                            } else
                              a_(),
                                0 == (128 & t.flags) &&
                                  (t.memoizedState = null),
                                (t.flags |= 4);
                            iP(t), (u = !1);
                          } else null !== af && (oC(af), (af = null)), (u = !0);
                          if (!u) return 65536 & t.flags ? t : null;
                        }
                        if (0 != (128 & t.flags)) return (t.lanes = r), t;
                        return (
                          (n = null !== n) !=
                            (null !== e && null !== e.memoizedState) &&
                            n &&
                            ((t.child.flags |= 8192),
                            0 != (1 & t.mode) &&
                              (null === e || 0 != (1 & sa.current)
                                ? 0 === ot && (ot = 3)
                                : oG())),
                          null !== t.updateQueue && (t.flags |= 4),
                          iP(t),
                          null
                        );
                      case 4:
                        return (
                          st(),
                          s(e, t),
                          null === e && ns(t.stateNode.containerInfo),
                          iP(t),
                          null
                        );
                      case 10:
                        return aT(t.type._context), iP(t), null;
                      case 19:
                        if ((nQ(sa), null === (u = t.memoizedState)))
                          return iP(t), null;
                        if (
                          ((n = 0 != (128 & t.flags)),
                          null === (c = u.rendering))
                        ) {
                          if (n) iI(u, !1);
                          else {
                            if (
                              0 !== ot ||
                              (null !== e && 0 != (128 & e.flags))
                            )
                              for (e = t.child; null !== e; ) {
                                if (null !== (c = ss(e))) {
                                  for (
                                    t.flags |= 128,
                                      iI(u, !1),
                                      null !== (n = c.updateQueue) &&
                                        ((t.updateQueue = n), (t.flags |= 4)),
                                      t.subtreeFlags = 0,
                                      n = r,
                                      r = t.child;
                                    null !== r;

                                  )
                                    (u = r),
                                      (e = n),
                                      (u.flags &= 14680066),
                                      null === (c = u.alternate)
                                        ? ((u.childLanes = 0),
                                          (u.lanes = e),
                                          (u.child = null),
                                          (u.subtreeFlags = 0),
                                          (u.memoizedProps = null),
                                          (u.memoizedState = null),
                                          (u.updateQueue = null),
                                          (u.dependencies = null),
                                          (u.stateNode = null))
                                        : ((u.childLanes = c.childLanes),
                                          (u.lanes = c.lanes),
                                          (u.child = c.child),
                                          (u.subtreeFlags = 0),
                                          (u.deletions = null),
                                          (u.memoizedProps = c.memoizedProps),
                                          (u.memoizedState = c.memoizedState),
                                          (u.updateQueue = c.updateQueue),
                                          (u.type = c.type),
                                          (e = c.dependencies),
                                          (u.dependencies =
                                            null === e
                                              ? null
                                              : {
                                                  lanes: e.lanes,
                                                  firstContext: e.firstContext,
                                                })),
                                      (r = r.sibling);
                                  return nz(sa, (1 & sa.current) | 2), t.child;
                                }
                                e = e.sibling;
                              }
                            null !== u.tail &&
                              eZ() > ou &&
                              ((t.flags |= 128),
                              (n = !0),
                              iI(u, !1),
                              (t.lanes = 4194304));
                          }
                        } else {
                          if (!n) {
                            if (null !== (e = ss(c))) {
                              if (
                                ((t.flags |= 128),
                                (n = !0),
                                null !== (r = e.updateQueue) &&
                                  ((t.updateQueue = r), (t.flags |= 4)),
                                iI(u, !0),
                                null === u.tail &&
                                  "hidden" === u.tailMode &&
                                  !c.alternate &&
                                  !ad)
                              )
                                return iP(t), null;
                            } else
                              2 * eZ() - u.renderingStartTime > ou &&
                                1073741824 !== r &&
                                ((t.flags |= 128),
                                (n = !0),
                                iI(u, !1),
                                (t.lanes = 4194304));
                          }
                          u.isBackwards
                            ? ((c.sibling = t.child), (t.child = c))
                            : (null !== (r = u.last)
                                ? (r.sibling = c)
                                : (t.child = c),
                              (u.last = c));
                        }
                        if (null !== u.tail)
                          return (
                            (t = u.tail),
                            (u.rendering = t),
                            (u.tail = t.sibling),
                            (u.renderingStartTime = eZ()),
                            (t.sibling = null),
                            (r = sa.current),
                            nz(sa, n ? (1 & r) | 2 : 1 & r),
                            t
                          );
                        return iP(t), null;
                      case 22:
                      case 23:
                        return (
                          oR(),
                          (n = null !== t.memoizedState),
                          null !== e &&
                            (null !== e.memoizedState) !== n &&
                            (t.flags |= 8192),
                          n && 0 != (1 & t.mode)
                            ? 0 != (1073741824 & i7) &&
                              (iP(t), 6 & t.subtreeFlags && (t.flags |= 8192))
                            : iP(t),
                          null
                        );
                      case 24:
                      case 25:
                        return null;
                    }
                    throw Error(d(156, t.tag));
                  })(r, t, i7))
                ) {
                  i8 = r;
                  return;
                }
              } else {
                if (
                  null !==
                  (r = (function (e, t) {
                    switch ((al(t), t.tag)) {
                      case 1:
                        return (
                          nX(t.type) && nV(),
                          65536 & (e = t.flags)
                            ? ((t.flags = (-65537 & e) | 128), t)
                            : null
                        );
                      case 3:
                        return (
                          st(),
                          nQ(nH),
                          nQ(nB),
                          so(),
                          0 != (65536 & (e = t.flags)) && 0 == (128 & e)
                            ? ((t.flags = (-65537 & e) | 128), t)
                            : null
                        );
                      case 5:
                        return sn(t), null;
                      case 13:
                        if (
                          (nQ(sa),
                          null !== (e = t.memoizedState) &&
                            null !== e.dehydrated)
                        ) {
                          if (null === t.alternate) throw Error(d(340));
                          a_();
                        }
                        return 65536 & (e = t.flags)
                          ? ((t.flags = (-65537 & e) | 128), t)
                          : null;
                      case 19:
                        return nQ(sa), null;
                      case 4:
                        return st(), null;
                      case 10:
                        return aT(t.type._context), null;
                      case 22:
                      case 23:
                        return oR(), null;
                      default:
                        return null;
                    }
                  })(r, t))
                ) {
                  (r.flags &= 32767), (i8 = r);
                  return;
                }
                if (null !== e)
                  (e.flags |= 32768),
                    (e.subtreeFlags = 0),
                    (e.deletions = null);
                else {
                  (ot = 6), (i8 = null);
                  return;
                }
              }
              if (null !== (t = t.sibling)) {
                i8 = t;
                return;
              }
              i8 = t = e;
            } while (null !== t);
            0 === ot && (ot = 5);
          }
          function oq(e, t, r) {
            var n = tc,
              a = i3.transition;
            try {
              (i3.transition = null),
                (tc = 1),
                (function (e, t, r, n) {
                  do oD();
                  while (null !== om);
                  if (0 != (6 & i5)) throw Error(d(327));
                  r = e.finishedWork;
                  var a = e.finishedLanes;
                  if (null !== r) {
                    if (
                      ((e.finishedWork = null),
                      (e.finishedLanes = 0),
                      r === e.current)
                    )
                      throw Error(d(177));
                    (e.callbackNode = null), (e.callbackPriority = 0);
                    var s = r.lanes | r.childLanes;
                    if (
                      ((function (e, t) {
                        var r = e.pendingLanes & ~t;
                        (e.pendingLanes = t),
                          (e.suspendedLanes = 0),
                          (e.pingedLanes = 0),
                          (e.expiredLanes &= t),
                          (e.mutableReadLanes &= t),
                          (e.entangledLanes &= t),
                          (t = e.entanglements);
                        var n = e.eventTimes;
                        for (e = e.expirationTimes; 0 < r; ) {
                          var a = 31 - e9(r),
                            s = 1 << a;
                          (t[a] = 0), (n[a] = -1), (e[a] = -1), (r &= ~s);
                        }
                      })(e, s),
                      e === i6 && ((i8 = i6 = null), (i9 = 0)),
                      (0 == (2064 & r.subtreeFlags) && 0 == (2064 & r.flags)) ||
                        op ||
                        ((op = !0),
                        eX(e4, function () {
                          return oD(), null;
                        })),
                      (s = 0 != (15990 & r.flags)),
                      0 != (15990 & r.subtreeFlags) || s)
                    ) {
                      (s = i3.transition), (i3.transition = null);
                      var i,
                        o,
                        l,
                        u = tc;
                      tc = 1;
                      var c = i5;
                      (i5 |= 4),
                        (i4.current = null),
                        (function (e, t) {
                          if (((ng = tO), rD((e = rq())))) {
                            if ("selectionStart" in e)
                              var r = {
                                start: e.selectionStart,
                                end: e.selectionEnd,
                              };
                            else
                              e: {
                                var n =
                                  (r =
                                    ((r = e.ownerDocument) && r.defaultView) ||
                                    window).getSelection && r.getSelection();
                                if (n && 0 !== n.rangeCount) {
                                  r = n.anchorNode;
                                  var a,
                                    s = n.anchorOffset,
                                    i = n.focusNode;
                                  n = n.focusOffset;
                                  try {
                                    r.nodeType, i.nodeType;
                                  } catch (e) {
                                    r = null;
                                    break e;
                                  }
                                  var o = 0,
                                    l = -1,
                                    u = -1,
                                    c = 0,
                                    f = 0,
                                    h = e,
                                    p = null;
                                  t: for (;;) {
                                    for (
                                      ;
                                      h !== r ||
                                        (0 !== s && 3 !== h.nodeType) ||
                                        (l = o + s),
                                        h !== i ||
                                          (0 !== n && 3 !== h.nodeType) ||
                                          (u = o + n),
                                        3 === h.nodeType &&
                                          (o += h.nodeValue.length),
                                        null !== (a = h.firstChild);

                                    )
                                      (p = h), (h = a);
                                    for (;;) {
                                      if (h === e) break t;
                                      if (
                                        (p === r && ++c === s && (l = o),
                                        p === i && ++f === n && (u = o),
                                        null !== (a = h.nextSibling))
                                      )
                                        break;
                                      p = (h = p).parentNode;
                                    }
                                    h = a;
                                  }
                                  r =
                                    -1 === l || -1 === u
                                      ? null
                                      : { start: l, end: u };
                                } else r = null;
                              }
                            r = r || { start: 0, end: 0 };
                          } else r = null;
                          for (
                            nv = { focusedElem: e, selectionRange: r },
                              tO = !1,
                              iO = t;
                            null !== iO;

                          )
                            if (
                              ((e = (t = iO).child),
                              0 != (1028 & t.subtreeFlags) && null !== e)
                            )
                              (e.return = t), (iO = e);
                            else
                              for (; null !== iO; ) {
                                t = iO;
                                try {
                                  var m = t.alternate;
                                  if (0 != (1024 & t.flags))
                                    switch (t.tag) {
                                      case 0:
                                      case 11:
                                      case 15:
                                      case 5:
                                      case 6:
                                      case 4:
                                      case 17:
                                        break;
                                      case 1:
                                        if (null !== m) {
                                          var y = m.memoizedProps,
                                            g = m.memoizedState,
                                            v = t.stateNode,
                                            b = v.getSnapshotBeforeUpdate(
                                              t.elementType === t.type
                                                ? y
                                                : aS(t.type, y),
                                              g
                                            );
                                          v.__reactInternalSnapshotBeforeUpdate =
                                            b;
                                        }
                                        break;
                                      case 3:
                                        var _ = t.stateNode.containerInfo;
                                        1 === _.nodeType
                                          ? (_.textContent = "")
                                          : 9 === _.nodeType &&
                                            _.documentElement &&
                                            _.removeChild(_.documentElement);
                                        break;
                                      default:
                                        throw Error(d(163));
                                    }
                                } catch (e) {
                                  oz(t, t.return, e);
                                }
                                if (null !== (e = t.sibling)) {
                                  (e.return = t.return), (iO = e);
                                  break;
                                }
                                iO = t.return;
                              }
                          (m = iL), (iL = !1);
                        })(e, r),
                        iV(r, e),
                        (function (e) {
                          var t = rq(),
                            r = e.focusedElem,
                            n = e.selectionRange;
                          if (
                            t !== r &&
                            r &&
                            r.ownerDocument &&
                            (function e(t, r) {
                              return (
                                !!t &&
                                !!r &&
                                (t === r ||
                                  ((!t || 3 !== t.nodeType) &&
                                    (r && 3 === r.nodeType
                                      ? e(t, r.parentNode)
                                      : "contains" in t
                                      ? t.contains(r)
                                      : !!t.compareDocumentPosition &&
                                        !!(16 & t.compareDocumentPosition(r)))))
                              );
                            })(r.ownerDocument.documentElement, r)
                          ) {
                            if (null !== n && rD(r)) {
                              if (
                                ((t = n.start),
                                void 0 === (e = n.end) && (e = t),
                                "selectionStart" in r)
                              )
                                (r.selectionStart = t),
                                  (r.selectionEnd = Math.min(
                                    e,
                                    r.value.length
                                  ));
                              else if (
                                (e =
                                  ((t = r.ownerDocument || document) &&
                                    t.defaultView) ||
                                  window).getSelection
                              ) {
                                e = e.getSelection();
                                var a = r.textContent.length,
                                  s = Math.min(n.start, a);
                                (n = void 0 === n.end ? s : Math.min(n.end, a)),
                                  !e.extend &&
                                    s > n &&
                                    ((a = n), (n = s), (s = a)),
                                  (a = rU(r, s));
                                var i = rU(r, n);
                                a &&
                                  i &&
                                  (1 !== e.rangeCount ||
                                    e.anchorNode !== a.node ||
                                    e.anchorOffset !== a.offset ||
                                    e.focusNode !== i.node ||
                                    e.focusOffset !== i.offset) &&
                                  ((t = t.createRange()).setStart(
                                    a.node,
                                    a.offset
                                  ),
                                  e.removeAllRanges(),
                                  s > n
                                    ? (e.addRange(t),
                                      e.extend(i.node, i.offset))
                                    : (t.setEnd(i.node, i.offset),
                                      e.addRange(t)));
                              }
                            }
                            for (t = [], e = r; (e = e.parentNode); )
                              1 === e.nodeType &&
                                t.push({
                                  element: e,
                                  left: e.scrollLeft,
                                  top: e.scrollTop,
                                });
                            for (
                              "function" == typeof r.focus && r.focus(), r = 0;
                              r < t.length;
                              r++
                            )
                              ((e = t[r]).element.scrollLeft = e.left),
                                (e.element.scrollTop = e.top);
                          }
                        })(nv),
                        (tO = !!ng),
                        (nv = ng = null),
                        (e.current = r),
                        (i = r),
                        (o = e),
                        (l = a),
                        (iO = i),
                        (function e(t, r, n) {
                          for (var a = 0 != (1 & t.mode); null !== iO; ) {
                            var s = iO,
                              i = s.child;
                            if (22 === s.tag && a) {
                              var o = null !== s.memoizedState || iR;
                              if (!o) {
                                var l = s.alternate,
                                  u =
                                    (null !== l && null !== l.memoizedState) ||
                                    iN;
                                l = iR;
                                var c = iN;
                                if (((iR = o), (iN = u) && !c))
                                  for (iO = s; null !== iO; )
                                    (u = (o = iO).child),
                                      22 === o.tag && null !== o.memoizedState
                                        ? i0(s)
                                        : null !== u
                                        ? ((u.return = o), (iO = u))
                                        : i0(s);
                                for (; null !== i; )
                                  (iO = i), e(i, r, n), (i = i.sibling);
                                (iO = s), (iR = l), (iN = c);
                              }
                              iJ(t, r, n);
                            } else
                              0 != (8772 & s.subtreeFlags) && null !== i
                                ? ((i.return = s), (iO = i))
                                : iJ(t, r, n);
                          }
                        })(i, o, l),
                        eJ(),
                        (i5 = c),
                        (tc = u),
                        (i3.transition = s);
                    } else e.current = r;
                    if (
                      (op && ((op = !1), (om = e), (oy = a)),
                      0 === (s = e.pendingLanes) && (oh = null),
                      (function (e) {
                        if (e8 && "function" == typeof e8.onCommitFiberRoot)
                          try {
                            e8.onCommitFiberRoot(
                              e6,
                              e,
                              void 0,
                              128 == (128 & e.current.flags)
                            );
                          } catch (e) {}
                      })(r.stateNode, n),
                      ok(e, eZ()),
                      null !== t)
                    )
                      for (n = e.onRecoverableError, r = 0; r < t.length; r++)
                        n((a = t[r]).value, {
                          componentStack: a.stack,
                          digest: a.digest,
                        });
                    if (od) throw ((od = !1), (e = of), (of = null), e);
                    0 != (1 & oy) && 0 !== e.tag && oD(),
                      0 != (1 & (s = e.pendingLanes))
                        ? e === ov
                          ? og++
                          : ((og = 0), (ov = e))
                        : (og = 0),
                      n5();
                  }
                })(e, t, r, n);
            } finally {
              (i3.transition = a), (tc = n);
            }
            return null;
          }
          function oD() {
            if (null !== om) {
              var e = td(oy),
                t = i3.transition,
                r = tc;
              try {
                if (
                  ((i3.transition = null), (tc = 16 > e ? 16 : e), null === om)
                )
                  var n = !1;
                else {
                  if (((e = om), (om = null), (oy = 0), 0 != (6 & i5)))
                    throw Error(d(331));
                  var a = i5;
                  for (i5 |= 4, iO = e.current; null !== iO; ) {
                    var s = iO,
                      i = s.child;
                    if (0 != (16 & iO.flags)) {
                      var o = s.deletions;
                      if (null !== o) {
                        for (var l = 0; l < o.length; l++) {
                          var u = o[l];
                          for (iO = u; null !== iO; ) {
                            var c = iO;
                            switch (c.tag) {
                              case 0:
                              case 11:
                              case 15:
                                iU(8, c, s);
                            }
                            var f = c.child;
                            if (null !== f) (f.return = c), (iO = f);
                            else
                              for (; null !== iO; ) {
                                var h = (c = iO).sibling,
                                  p = c.return;
                                if (
                                  ((function e(t) {
                                    var r = t.alternate;
                                    null !== r && ((t.alternate = null), e(r)),
                                      (t.child = null),
                                      (t.deletions = null),
                                      (t.sibling = null),
                                      5 === t.tag &&
                                        null !== (r = t.stateNode) &&
                                        (delete r[nT],
                                        delete r[nI],
                                        delete r[nR],
                                        delete r[nN],
                                        delete r[nA]),
                                      (t.stateNode = null),
                                      (t.return = null),
                                      (t.dependencies = null),
                                      (t.memoizedProps = null),
                                      (t.memoizedState = null),
                                      (t.pendingProps = null),
                                      (t.stateNode = null),
                                      (t.updateQueue = null);
                                  })(c),
                                  c === u)
                                ) {
                                  iO = null;
                                  break;
                                }
                                if (null !== h) {
                                  (h.return = p), (iO = h);
                                  break;
                                }
                                iO = p;
                              }
                          }
                        }
                        var m = s.alternate;
                        if (null !== m) {
                          var y = m.child;
                          if (null !== y) {
                            m.child = null;
                            do {
                              var g = y.sibling;
                              (y.sibling = null), (y = g);
                            } while (null !== y);
                          }
                        }
                        iO = s;
                      }
                    }
                    if (0 != (2064 & s.subtreeFlags) && null !== i)
                      (i.return = s), (iO = i);
                    else
                      for (; null !== iO; ) {
                        if (((s = iO), 0 != (2048 & s.flags)))
                          switch (s.tag) {
                            case 0:
                            case 11:
                            case 15:
                              iU(9, s, s.return);
                          }
                        var v = s.sibling;
                        if (null !== v) {
                          (v.return = s.return), (iO = v);
                          break;
                        }
                        iO = s.return;
                      }
                  }
                  var b = e.current;
                  for (iO = b; null !== iO; ) {
                    var _ = (i = iO).child;
                    if (0 != (2064 & i.subtreeFlags) && null !== _)
                      (_.return = i), (iO = _);
                    else
                      for (i = b; null !== iO; ) {
                        if (((o = iO), 0 != (2048 & o.flags)))
                          try {
                            switch (o.tag) {
                              case 0:
                              case 11:
                              case 15:
                                iq(9, o);
                            }
                          } catch (e) {
                            oz(o, o.return, e);
                          }
                        if (o === i) {
                          iO = null;
                          break;
                        }
                        var w = o.sibling;
                        if (null !== w) {
                          (w.return = o.return), (iO = w);
                          break;
                        }
                        iO = o.return;
                      }
                  }
                  if (
                    ((i5 = a),
                    n5(),
                    e8 && "function" == typeof e8.onPostCommitFiberRoot)
                  )
                    try {
                      e8.onPostCommitFiberRoot(e6, e);
                    } catch (e) {}
                  n = !0;
                }
                return n;
              } finally {
                (tc = r), (i3.transition = t);
              }
            }
            return !1;
          }
          function oQ(e, t, r) {
            (t = ie(e, (t = s6(r, t)), 1)),
              (e = aD(e, t, 1)),
              (t = ow()),
              null !== e && (tl(e, 1, t), ok(e, t));
          }
          function oz(e, t, r) {
            if (3 === e.tag) oQ(e, e, r);
            else
              for (; null !== t; ) {
                if (3 === t.tag) {
                  oQ(t, e, r);
                  break;
                }
                if (1 === t.tag) {
                  var n = t.stateNode;
                  if (
                    "function" == typeof t.type.getDerivedStateFromError ||
                    ("function" == typeof n.componentDidCatch &&
                      (null === oh || !oh.has(n)))
                  ) {
                    (e = it(t, (e = s6(r, e)), 1)),
                      (t = aD(t, e, 1)),
                      (e = ow()),
                      null !== t && (tl(t, 1, e), ok(t, e));
                    break;
                  }
                }
                t = t.return;
              }
          }
          function o$(e, t, r) {
            var n = e.pingCache;
            null !== n && n.delete(t),
              (t = ow()),
              (e.pingedLanes |= e.suspendedLanes & r),
              i6 === e &&
                (i9 & r) === r &&
                (4 === ot ||
                (3 === ot && (130023424 & i9) === i9 && 500 > eZ() - ol)
                  ? oN(e, 0)
                  : (os |= r)),
              ok(e, t);
          }
          function oB(e, t) {
            0 === t &&
              (0 == (1 & e.mode)
                ? (t = 1)
                : ((t = tr), 0 == (130023424 & (tr <<= 1)) && (tr = 4194304)));
            var r = ow();
            null !== (e = aG(e, t)) && (tl(e, t, r), ok(e, r));
          }
          function oH(e) {
            var t = e.memoizedState,
              r = 0;
            null !== t && (r = t.retryLane), oB(e, r);
          }
          function oK(e, t) {
            var r = 0;
            switch (e.tag) {
              case 13:
                var n = e.stateNode,
                  a = e.memoizedState;
                null !== a && (r = a.retryLane);
                break;
              case 19:
                n = e.stateNode;
                break;
              default:
                throw Error(d(314));
            }
            null !== n && n.delete(t), oB(e, r);
          }
          function oW(e, t, r, n) {
            (this.tag = e),
              (this.key = r),
              (this.sibling =
                this.child =
                this.return =
                this.stateNode =
                this.type =
                this.elementType =
                  null),
              (this.index = 0),
              (this.ref = null),
              (this.pendingProps = t),
              (this.dependencies =
                this.memoizedState =
                this.updateQueue =
                this.memoizedProps =
                  null),
              (this.mode = n),
              (this.subtreeFlags = this.flags = 0),
              (this.deletions = null),
              (this.childLanes = this.lanes = 0),
              (this.alternate = null);
          }
          function oX(e, t, r, n) {
            return new oW(e, t, r, n);
          }
          function oV(e) {
            return !(!(e = e.prototype) || !e.isReactComponent);
          }
          function oY(e, t) {
            var r = e.alternate;
            return (
              null === r
                ? (((r = oX(e.tag, t, e.key, e.mode)).elementType =
                    e.elementType),
                  (r.type = e.type),
                  (r.stateNode = e.stateNode),
                  (r.alternate = e),
                  (e.alternate = r))
                : ((r.pendingProps = t),
                  (r.type = e.type),
                  (r.flags = 0),
                  (r.subtreeFlags = 0),
                  (r.deletions = null)),
              (r.flags = 14680064 & e.flags),
              (r.childLanes = e.childLanes),
              (r.lanes = e.lanes),
              (r.child = e.child),
              (r.memoizedProps = e.memoizedProps),
              (r.memoizedState = e.memoizedState),
              (r.updateQueue = e.updateQueue),
              (t = e.dependencies),
              (r.dependencies =
                null === t
                  ? null
                  : { lanes: t.lanes, firstContext: t.firstContext }),
              (r.sibling = e.sibling),
              (r.index = e.index),
              (r.ref = e.ref),
              r
            );
          }
          function oJ(e, t, r, n, a, s) {
            var i = 2;
            if (((n = e), "function" == typeof e)) oV(e) && (i = 1);
            else if ("string" == typeof e) i = 5;
            else
              e: switch (e) {
                case T:
                  return oZ(r.children, a, s, t);
                case I:
                  (i = 8), (a |= 8);
                  break;
                case P:
                  return (
                    ((e = oX(12, r, t, 2 | a)).elementType = P),
                    (e.lanes = s),
                    e
                  );
                case O:
                  return (
                    ((e = oX(13, r, t, a)).elementType = O), (e.lanes = s), e
                  );
                case G:
                  return (
                    ((e = oX(19, r, t, a)).elementType = G), (e.lanes = s), e
                  );
                case U:
                  return o0(r, a, s, t);
                default:
                  if ("object" == typeof e && null !== e)
                    switch (e.$$typeof) {
                      case R:
                        i = 10;
                        break e;
                      case N:
                        i = 9;
                        break e;
                      case A:
                        i = 11;
                        break e;
                      case F:
                        i = 14;
                        break e;
                      case L:
                        (i = 16), (n = null);
                        break e;
                    }
                  throw Error(d(130, null == e ? e : typeof e, ""));
              }
            return (
              ((t = oX(i, r, t, a)).elementType = e),
              (t.type = n),
              (t.lanes = s),
              t
            );
          }
          function oZ(e, t, r, n) {
            return ((e = oX(7, e, n, t)).lanes = r), e;
          }
          function o0(e, t, r, n) {
            return (
              ((e = oX(22, e, n, t)).elementType = U),
              (e.lanes = r),
              (e.stateNode = { isHidden: !1 }),
              e
            );
          }
          function o1(e, t, r) {
            return ((e = oX(6, e, null, t)).lanes = r), e;
          }
          function o2(e, t, r) {
            return (
              ((t = oX(
                4,
                null !== e.children ? e.children : [],
                e.key,
                t
              )).lanes = r),
              (t.stateNode = {
                containerInfo: e.containerInfo,
                pendingChildren: null,
                implementation: e.implementation,
              }),
              t
            );
          }
          function o4(e, t, r, n, a) {
            (this.tag = t),
              (this.containerInfo = e),
              (this.finishedWork =
                this.pingCache =
                this.current =
                this.pendingChildren =
                  null),
              (this.timeoutHandle = -1),
              (this.callbackNode = this.pendingContext = this.context = null),
              (this.callbackPriority = 0),
              (this.eventTimes = to(0)),
              (this.expirationTimes = to(-1)),
              (this.entangledLanes =
                this.finishedLanes =
                this.mutableReadLanes =
                this.expiredLanes =
                this.pingedLanes =
                this.suspendedLanes =
                this.pendingLanes =
                  0),
              (this.entanglements = to(0)),
              (this.identifierPrefix = n),
              (this.onRecoverableError = a),
              (this.mutableSourceEagerHydrationData = null);
          }
          function o3(e, t, r, n, a, s, i, o, l) {
            return (
              (e = new o4(e, t, r, o, l)),
              1 === t ? ((t = 1), !0 === s && (t |= 8)) : (t = 0),
              (s = oX(3, null, null, t)),
              (e.current = s),
              (s.stateNode = e),
              (s.memoizedState = {
                element: n,
                isDehydrated: r,
                cache: null,
                transitions: null,
                pendingSuspenseBoundaries: null,
              }),
              aL(s),
              e
            );
          }
          function o5(e) {
            if (!e) return n$;
            e = e._reactInternals;
            e: {
              if (eB(e) !== e || 1 !== e.tag) throw Error(d(170));
              var t = e;
              do {
                switch (t.tag) {
                  case 3:
                    t = t.stateNode.context;
                    break e;
                  case 1:
                    if (nX(t.type)) {
                      t = t.stateNode.__reactInternalMemoizedMergedChildContext;
                      break e;
                    }
                }
                t = t.return;
              } while (null !== t);
              throw Error(d(171));
            }
            if (1 === e.tag) {
              var r = e.type;
              if (nX(r)) return nJ(e, r, t);
            }
            return t;
          }
          function o6(e, t, r, n, a, s, i, o, l) {
            return (
              ((e = o3(r, n, !0, e, a, s, i, o, l)).context = o5(null)),
              (r = e.current),
              ((s = aq((n = ow()), (a = ox(r)))).callback =
                null != t ? t : null),
              aD(r, s, a),
              (e.current.lanes = a),
              tl(e, a, n),
              ok(e, n),
              e
            );
          }
          function o8(e, t, r, n) {
            var a = t.current,
              s = ow(),
              i = ox(a);
            return (
              (r = o5(r)),
              null === t.context ? (t.context = r) : (t.pendingContext = r),
              ((t = aq(s, i)).payload = { element: e }),
              null !== (n = void 0 === n ? null : n) && (t.callback = n),
              null !== (e = aD(a, t, i)) && (oS(e, a, i, s), aQ(e, a, i)),
              i
            );
          }
          function o9(e) {
            return (e = e.current).child
              ? (e.child.tag, e.child.stateNode)
              : null;
          }
          function o7(e, t) {
            if (null !== (e = e.memoizedState) && null !== e.dehydrated) {
              var r = e.retryLane;
              e.retryLane = 0 !== r && r < t ? r : t;
            }
          }
          function le(e, t) {
            o7(e, t), (e = e.alternate) && o7(e, t);
          }
          l = function (e, t, r) {
            if (null !== e) {
              if (e.memoizedProps !== t.pendingProps || nH.current) io = !0;
              else {
                if (0 == (e.lanes & r) && 0 == (128 & t.flags))
                  return (
                    (io = !1),
                    (function (e, t, r) {
                      switch (t.tag) {
                        case 3:
                          iv(t), a_();
                          break;
                        case 5:
                          sr(t);
                          break;
                        case 1:
                          nX(t.type) && nZ(t);
                          break;
                        case 4:
                          se(t, t.stateNode.containerInfo);
                          break;
                        case 10:
                          var n = t.type._context,
                            a = t.memoizedProps.value;
                          nz(ak, n._currentValue), (n._currentValue = a);
                          break;
                        case 13:
                          if (null !== (n = t.memoizedState)) {
                            if (null !== n.dehydrated)
                              return (
                                nz(sa, 1 & sa.current), (t.flags |= 128), null
                              );
                            if (0 != (r & t.child.childLanes))
                              return ix(e, t, r);
                            return (
                              nz(sa, 1 & sa.current),
                              null !== (e = iT(e, t, r)) ? e.sibling : null
                            );
                          }
                          nz(sa, 1 & sa.current);
                          break;
                        case 19:
                          if (
                            ((n = 0 != (r & t.childLanes)),
                            0 != (128 & e.flags))
                          ) {
                            if (n) return iC(e, t, r);
                            t.flags |= 128;
                          }
                          if (
                            (null !== (a = t.memoizedState) &&
                              ((a.rendering = null),
                              (a.tail = null),
                              (a.lastEffect = null)),
                            nz(sa, sa.current),
                            !n)
                          )
                            return null;
                          break;
                        case 22:
                        case 23:
                          return (t.lanes = 0), ih(e, t, r);
                      }
                      return iT(e, t, r);
                    })(e, t, r)
                  );
                io = 0 != (131072 & e.flags);
              }
            } else
              (io = !1), ad && 0 != (1048576 & t.flags) && ai(t, n7, t.index);
            switch (((t.lanes = 0), t.tag)) {
              case 2:
                var n = t.type;
                iM(e, t), (e = t.pendingProps);
                var a = nW(t, nB.current);
                aP(t, r), (a = s_(null, t, n, e, a, r));
                var s = sw();
                return (
                  (t.flags |= 1),
                  "object" == typeof a &&
                  null !== a &&
                  "function" == typeof a.render &&
                  void 0 === a.$$typeof
                    ? ((t.tag = 1),
                      (t.memoizedState = null),
                      (t.updateQueue = null),
                      nX(n) ? ((s = !0), nZ(t)) : (s = !1),
                      (t.memoizedState =
                        null !== a.state && void 0 !== a.state
                          ? a.state
                          : null),
                      aL(t),
                      (a.updater = aW),
                      (t.stateNode = a),
                      (a._reactInternals = t),
                      aJ(t, n, e, r),
                      (t = ig(null, t, n, !0, s, r)))
                    : ((t.tag = 0),
                      ad && s && ao(t),
                      il(null, t, a, r),
                      (t = t.child)),
                  t
                );
              case 16:
                n = t.elementType;
                e: {
                  switch (
                    (iM(e, t),
                    (e = t.pendingProps),
                    (n = (a = n._init)(n._payload)),
                    (t.type = n),
                    (a = t.tag =
                      (function (e) {
                        if ("function" == typeof e) return oV(e) ? 1 : 0;
                        if (null != e) {
                          if ((e = e.$$typeof) === A) return 11;
                          if (e === F) return 14;
                        }
                        return 2;
                      })(n)),
                    (e = aS(n, e)),
                    a)
                  ) {
                    case 0:
                      t = im(null, t, n, e, r);
                      break e;
                    case 1:
                      t = iy(null, t, n, e, r);
                      break e;
                    case 11:
                      t = iu(null, t, n, e, r);
                      break e;
                    case 14:
                      t = ic(null, t, n, aS(n.type, e), r);
                      break e;
                  }
                  throw Error(d(306, n, ""));
                }
                return t;
              case 0:
                return (
                  (n = t.type),
                  (a = t.pendingProps),
                  (a = t.elementType === n ? a : aS(n, a)),
                  im(e, t, n, a, r)
                );
              case 1:
                return (
                  (n = t.type),
                  (a = t.pendingProps),
                  (a = t.elementType === n ? a : aS(n, a)),
                  iy(e, t, n, a, r)
                );
              case 3:
                e: {
                  if ((iv(t), null === e)) throw Error(d(387));
                  (n = t.pendingProps),
                    (a = (s = t.memoizedState).element),
                    aU(e, t),
                    a$(t, n, null, r);
                  var i = t.memoizedState;
                  if (((n = i.element), s.isDehydrated)) {
                    if (
                      ((s = {
                        element: n,
                        isDehydrated: !1,
                        cache: i.cache,
                        pendingSuspenseBoundaries: i.pendingSuspenseBoundaries,
                        transitions: i.transitions,
                      }),
                      (t.updateQueue.baseState = s),
                      (t.memoizedState = s),
                      256 & t.flags)
                    ) {
                      (a = s6(Error(d(423)), t)), (t = ib(e, t, n, r, a));
                      break e;
                    }
                    if (n !== a) {
                      (a = s6(Error(d(424)), t)), (t = ib(e, t, n, r, a));
                      break e;
                    }
                    for (
                      ac = nj(t.stateNode.containerInfo.firstChild),
                        au = t,
                        ad = !0,
                        af = null,
                        r = a3(t, null, n, r),
                        t.child = r;
                      r;

                    )
                      (r.flags = (-3 & r.flags) | 4096), (r = r.sibling);
                  } else {
                    if ((a_(), n === a)) {
                      t = iT(e, t, r);
                      break e;
                    }
                    il(e, t, n, r);
                  }
                  t = t.child;
                }
                return t;
              case 5:
                return (
                  sr(t),
                  null === e && ay(t),
                  (n = t.type),
                  (a = t.pendingProps),
                  (s = null !== e ? e.memoizedProps : null),
                  (i = a.children),
                  nb(n, a)
                    ? (i = null)
                    : null !== s && nb(n, s) && (t.flags |= 32),
                  ip(e, t),
                  il(e, t, i, r),
                  t.child
                );
              case 6:
                return null === e && ay(t), null;
              case 13:
                return ix(e, t, r);
              case 4:
                return (
                  se(t, t.stateNode.containerInfo),
                  (n = t.pendingProps),
                  null === e ? (t.child = a4(t, null, n, r)) : il(e, t, n, r),
                  t.child
                );
              case 11:
                return (
                  (n = t.type),
                  (a = t.pendingProps),
                  (a = t.elementType === n ? a : aS(n, a)),
                  iu(e, t, n, a, r)
                );
              case 7:
                return il(e, t, t.pendingProps, r), t.child;
              case 8:
              case 12:
                return il(e, t, t.pendingProps.children, r), t.child;
              case 10:
                e: {
                  if (
                    ((n = t.type._context),
                    (a = t.pendingProps),
                    (s = t.memoizedProps),
                    (i = a.value),
                    nz(ak, n._currentValue),
                    (n._currentValue = i),
                    null !== s)
                  ) {
                    if (rG(s.value, i)) {
                      if (s.children === a.children && !nH.current) {
                        t = iT(e, t, r);
                        break e;
                      }
                    } else
                      for (
                        null !== (s = t.child) && (s.return = t);
                        null !== s;

                      ) {
                        var o = s.dependencies;
                        if (null !== o) {
                          i = s.child;
                          for (var l = o.firstContext; null !== l; ) {
                            if (l.context === n) {
                              if (1 === s.tag) {
                                (l = aq(-1, r & -r)).tag = 2;
                                var u = s.updateQueue;
                                if (null !== u) {
                                  var c = (u = u.shared).pending;
                                  null === c
                                    ? (l.next = l)
                                    : ((l.next = c.next), (c.next = l)),
                                    (u.pending = l);
                                }
                              }
                              (s.lanes |= r),
                                null !== (l = s.alternate) && (l.lanes |= r),
                                aI(s.return, r, t),
                                (o.lanes |= r);
                              break;
                            }
                            l = l.next;
                          }
                        } else if (10 === s.tag)
                          i = s.type === t.type ? null : s.child;
                        else if (18 === s.tag) {
                          if (null === (i = s.return)) throw Error(d(341));
                          (i.lanes |= r),
                            null !== (o = i.alternate) && (o.lanes |= r),
                            aI(i, r, t),
                            (i = s.sibling);
                        } else i = s.child;
                        if (null !== i) i.return = s;
                        else
                          for (i = s; null !== i; ) {
                            if (i === t) {
                              i = null;
                              break;
                            }
                            if (null !== (s = i.sibling)) {
                              (s.return = i.return), (i = s);
                              break;
                            }
                            i = i.return;
                          }
                        s = i;
                      }
                  }
                  il(e, t, a.children, r), (t = t.child);
                }
                return t;
              case 9:
                return (
                  (a = t.type),
                  (n = t.pendingProps.children),
                  aP(t, r),
                  (n = n((a = aR(a)))),
                  (t.flags |= 1),
                  il(e, t, n, r),
                  t.child
                );
              case 14:
                return (
                  (a = aS((n = t.type), t.pendingProps)),
                  (a = aS(n.type, a)),
                  ic(e, t, n, a, r)
                );
              case 15:
                return id(e, t, t.type, t.pendingProps, r);
              case 17:
                return (
                  (n = t.type),
                  (a = t.pendingProps),
                  (a = t.elementType === n ? a : aS(n, a)),
                  iM(e, t),
                  (t.tag = 1),
                  nX(n) ? ((e = !0), nZ(t)) : (e = !1),
                  aP(t, r),
                  aV(t, n, a),
                  aJ(t, n, a, r),
                  ig(null, t, n, !0, e, r)
                );
              case 19:
                return iC(e, t, r);
              case 22:
                return ih(e, t, r);
            }
            throw Error(d(156, t.tag));
          };
          var lt =
            "function" == typeof reportError
              ? reportError
              : function (e) {
                  console.error(e);
                };
          function lr(e) {
            this._internalRoot = e;
          }
          function ln(e) {
            this._internalRoot = e;
          }
          function la(e) {
            return !(
              !e ||
              (1 !== e.nodeType && 9 !== e.nodeType && 11 !== e.nodeType)
            );
          }
          function ls(e) {
            return !(
              !e ||
              (1 !== e.nodeType &&
                9 !== e.nodeType &&
                11 !== e.nodeType &&
                (8 !== e.nodeType ||
                  " react-mount-point-unstable " !== e.nodeValue))
            );
          }
          function li() {}
          function lo(e, t, r, n, a) {
            var s = r._reactRootContainer;
            if (s) {
              var i = s;
              if ("function" == typeof a) {
                var o = a;
                a = function () {
                  var e = o9(i);
                  o.call(e);
                };
              }
              o8(t, i, e, a);
            } else
              i = (function (e, t, r, n, a) {
                if (a) {
                  if ("function" == typeof n) {
                    var s = n;
                    n = function () {
                      var e = o9(i);
                      s.call(e);
                    };
                  }
                  var i = o6(t, n, e, 0, null, !1, !1, "", li);
                  return (
                    (e._reactRootContainer = i),
                    (e[nP] = i.current),
                    ns(8 === e.nodeType ? e.parentNode : e),
                    oP(),
                    i
                  );
                }
                for (; (a = e.lastChild); ) e.removeChild(a);
                if ("function" == typeof n) {
                  var o = n;
                  n = function () {
                    var e = o9(l);
                    o.call(e);
                  };
                }
                var l = o3(e, 0, !1, null, null, !1, !1, "", li);
                return (
                  (e._reactRootContainer = l),
                  (e[nP] = l.current),
                  ns(8 === e.nodeType ? e.parentNode : e),
                  oP(function () {
                    o8(t, l, r, n);
                  }),
                  l
                );
              })(r, t, e, a, n);
            return o9(i);
          }
          (ln.prototype.render = lr.prototype.render =
            function (e) {
              var t = this._internalRoot;
              if (null === t) throw Error(d(409));
              o8(e, t, null, null);
            }),
            (ln.prototype.unmount = lr.prototype.unmount =
              function () {
                var e = this._internalRoot;
                if (null !== e) {
                  this._internalRoot = null;
                  var t = e.containerInfo;
                  oP(function () {
                    o8(null, e, null, null);
                  }),
                    (t[nP] = null);
                }
              }),
            (ln.prototype.unstable_scheduleHydration = function (e) {
              if (e) {
                var t = tm();
                e = { blockedOn: null, target: e, priority: t };
                for (
                  var r = 0;
                  r < tk.length && 0 !== t && t < tk[r].priority;
                  r++
                );
                tk.splice(r, 0, e), 0 === r && tM(e);
              }
            }),
            (tf = function (e) {
              switch (e.tag) {
                case 3:
                  var t = e.stateNode;
                  if (t.current.memoizedState.isDehydrated) {
                    var r = tn(t.pendingLanes);
                    0 !== r &&
                      (tu(t, 1 | r),
                      ok(t, eZ()),
                      0 == (6 & i5) && ((ou = eZ() + 500), n5()));
                  }
                  break;
                case 13:
                  oP(function () {
                    var t = aG(e, 1);
                    null !== t && oS(t, e, 1, ow());
                  }),
                    le(e, 1);
              }
            }),
            (th = function (e) {
              if (13 === e.tag) {
                var t = aG(e, 134217728);
                null !== t && oS(t, e, 134217728, ow()), le(e, 134217728);
              }
            }),
            (tp = function (e) {
              if (13 === e.tag) {
                var t = ox(e),
                  r = aG(e, t);
                null !== r && oS(r, e, t, ow()), le(e, t);
              }
            }),
            (tm = function () {
              return tc;
            }),
            (ty = function (e, t) {
              var r = tc;
              try {
                return (tc = e), t();
              } finally {
                tc = r;
              }
            }),
            (eE = function (e, t, r) {
              switch (t) {
                case "input":
                  if (
                    (et(e, r), (t = r.name), "radio" === r.type && null != t)
                  ) {
                    for (r = e; r.parentNode; ) r = r.parentNode;
                    for (
                      r = r.querySelectorAll(
                        "input[name=" +
                          JSON.stringify("" + t) +
                          '][type="radio"]'
                      ),
                        t = 0;
                      t < r.length;
                      t++
                    ) {
                      var n = r[t];
                      if (n !== e && n.form === e.form) {
                        var a = nL(n);
                        if (!a) throw Error(d(90));
                        V(n), et(n, a);
                      }
                    }
                  }
                  break;
                case "textarea":
                  el(e, r);
                  break;
                case "select":
                  null != (t = r.value) && es(e, !!r.multiple, t, !1);
              }
            }),
            (eP = oI),
            (eR = oP);
          var ll = {
              findFiberByHostInstance: nO,
              bundleType: 0,
              version: "18.2.0",
              rendererPackageName: "react-dom",
            },
            lu = {
              bundleType: ll.bundleType,
              version: ll.version,
              rendererPackageName: ll.rendererPackageName,
              rendererConfig: ll.rendererConfig,
              overrideHookState: null,
              overrideHookStateDeletePath: null,
              overrideHookStateRenamePath: null,
              overrideProps: null,
              overridePropsDeletePath: null,
              overridePropsRenamePath: null,
              setErrorHandler: null,
              setSuspenseHandler: null,
              scheduleUpdate: null,
              currentDispatcherRef: j.ReactCurrentDispatcher,
              findHostInstanceByFiber: function (e) {
                return null === (e = eW(e)) ? null : e.stateNode;
              },
              findFiberByHostInstance:
                ll.findFiberByHostInstance ||
                function () {
                  return null;
                },
              findHostInstancesForRefresh: null,
              scheduleRefresh: null,
              scheduleRoot: null,
              setRefreshHandler: null,
              getCurrentFiber: null,
              reconcilerVersion: "18.2.0-next-9e3b772b8-20220608",
            };
          if ("undefined" != typeof __REACT_DEVTOOLS_GLOBAL_HOOK__) {
            var lc = __REACT_DEVTOOLS_GLOBAL_HOOK__;
            if (!lc.isDisabled && lc.supportsFiber)
              try {
                (e6 = lc.inject(lu)), (e8 = lc);
              } catch (e) {}
          }
          (r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = {
            usingClientEntryPoint: !1,
            Events: [nG, nF, nL, eT, eI, oI],
          }),
            (r.createPortal = function (e, t) {
              var r =
                2 < arguments.length && void 0 !== arguments[2]
                  ? arguments[2]
                  : null;
              if (!la(t)) throw Error(d(200));
              return (function (e, t, r) {
                var n =
                  3 < arguments.length && void 0 !== arguments[3]
                    ? arguments[3]
                    : null;
                return {
                  $$typeof: M,
                  key: null == n ? null : "" + n,
                  children: e,
                  containerInfo: t,
                  implementation: null,
                };
              })(e, t, null, r);
            }),
            (r.createRoot = function (e, t) {
              if (!la(e)) throw Error(d(299));
              var r = !1,
                n = "",
                a = lt;
              return (
                null != t &&
                  (!0 === t.unstable_strictMode && (r = !0),
                  void 0 !== t.identifierPrefix && (n = t.identifierPrefix),
                  void 0 !== t.onRecoverableError &&
                    (a = t.onRecoverableError)),
                (t = o3(e, 1, !1, null, null, r, !1, n, a)),
                (e[nP] = t.current),
                ns(8 === e.nodeType ? e.parentNode : e),
                new lr(t)
              );
            }),
            (r.findDOMNode = function (e) {
              if (null == e) return null;
              if (1 === e.nodeType) return e;
              var t = e._reactInternals;
              if (void 0 === t) {
                if ("function" == typeof e.render) throw Error(d(188));
                throw Error(d(268, (e = Object.keys(e).join(","))));
              }
              return (e = null === (e = eW(t)) ? null : e.stateNode);
            }),
            (r.flushSync = function (e) {
              return oP(e);
            }),
            (r.hydrate = function (e, t, r) {
              if (!ls(t)) throw Error(d(200));
              return lo(null, e, t, !0, r);
            }),
            (r.hydrateRoot = function (e, t, r) {
              if (!la(e)) throw Error(d(405));
              var n = (null != r && r.hydratedSources) || null,
                a = !1,
                s = "",
                i = lt;
              if (
                (null != r &&
                  (!0 === r.unstable_strictMode && (a = !0),
                  void 0 !== r.identifierPrefix && (s = r.identifierPrefix),
                  void 0 !== r.onRecoverableError &&
                    (i = r.onRecoverableError)),
                (t = o6(t, null, e, 1, null != r ? r : null, a, !1, s, i)),
                (e[nP] = t.current),
                ns(e),
                n)
              )
                for (e = 0; e < n.length; e++)
                  (a = (a = (r = n[e])._getVersion)(r._source)),
                    null == t.mutableSourceEagerHydrationData
                      ? (t.mutableSourceEagerHydrationData = [r, a])
                      : t.mutableSourceEagerHydrationData.push(r, a);
              return new ln(t);
            }),
            (r.render = function (e, t, r) {
              if (!ls(t)) throw Error(d(200));
              return lo(null, e, t, !1, r);
            }),
            (r.unmountComponentAtNode = function (e) {
              if (!ls(e)) throw Error(d(40));
              return (
                !!e._reactRootContainer &&
                (oP(function () {
                  lo(null, null, e, !1, function () {
                    (e._reactRootContainer = null), (e[nP] = null);
                  });
                }),
                !0)
              );
            }),
            (r.unstable_batchedUpdates = oI),
            (r.unstable_renderSubtreeIntoContainer = function (e, t, r, n) {
              if (!ls(r)) throw Error(d(200));
              if (null == e || void 0 === e._reactInternals) throw Error(d(38));
              return lo(e, t, r, !1, n);
            }),
            (r.version = "18.2.0-next-9e3b772b8-20220608");
        },
        { c293e9ed31165f07: "329PG", fabf034282b0d218: "27BDD" },
      ],
      "27BDD": [
        function (e, t, r) {
          t.exports = e("13524e09db3ad441");
        },
        { "13524e09db3ad441": "jX71I" },
      ],
      jX71I: [
        function (e, t, r) {
          function n(e, t) {
            var r = e.length;
            for (e.push(t); 0 < r; ) {
              var n = (r - 1) >>> 1,
                a = e[n];
              if (0 < i(a, t)) (e[n] = t), (e[r] = a), (r = n);
              else break;
            }
          }
          function a(e) {
            return 0 === e.length ? null : e[0];
          }
          function s(e) {
            if (0 === e.length) return null;
            var t = e[0],
              r = e.pop();
            if (r !== t) {
              e[0] = r;
              for (var n = 0, a = e.length, s = a >>> 1; n < s; ) {
                var o = 2 * (n + 1) - 1,
                  l = e[o],
                  u = o + 1,
                  c = e[u];
                if (0 > i(l, r))
                  u < a && 0 > i(c, l)
                    ? ((e[n] = c), (e[u] = r), (n = u))
                    : ((e[n] = l), (e[o] = r), (n = o));
                else if (u < a && 0 > i(c, r)) (e[n] = c), (e[u] = r), (n = u);
                else break;
              }
            }
            return t;
          }
          function i(e, t) {
            var r = e.sortIndex - t.sortIndex;
            return 0 !== r ? r : e.id - t.id;
          }
          if (
            "object" == typeof performance &&
            "function" == typeof performance.now
          ) {
            var o,
              l = performance;
            r.unstable_now = function () {
              return l.now();
            };
          } else {
            var u = Date,
              c = u.now();
            r.unstable_now = function () {
              return u.now() - c;
            };
          }
          var d = [],
            f = [],
            h = 1,
            p = null,
            m = 3,
            y = !1,
            g = !1,
            v = !1,
            b = "function" == typeof setTimeout ? setTimeout : null,
            _ = "function" == typeof clearTimeout ? clearTimeout : null,
            w = "undefined" != typeof setImmediate ? setImmediate : null;
          function x(e) {
            for (var t = a(f); null !== t; ) {
              if (null === t.callback) s(f);
              else if (t.startTime <= e)
                s(f), (t.sortIndex = t.expirationTime), n(d, t);
              else break;
              t = a(f);
            }
          }
          function S(e) {
            if (((v = !1), x(e), !g)) {
              if (null !== a(d)) (g = !0), A(k);
              else {
                var t = a(f);
                null !== t && O(S, t.startTime - e);
              }
            }
          }
          function k(e, t) {
            (g = !1), v && ((v = !1), _(C), (C = -1)), (y = !0);
            var n = m;
            try {
              for (
                x(t), p = a(d);
                null !== p && (!(p.expirationTime > t) || (e && !I()));

              ) {
                var i = p.callback;
                if ("function" == typeof i) {
                  (p.callback = null), (m = p.priorityLevel);
                  var o = i(p.expirationTime <= t);
                  (t = r.unstable_now()),
                    "function" == typeof o
                      ? (p.callback = o)
                      : p === a(d) && s(d),
                    x(t);
                } else s(d);
                p = a(d);
              }
              if (null !== p) var l = !0;
              else {
                var u = a(f);
                null !== u && O(S, u.startTime - t), (l = !1);
              }
              return l;
            } finally {
              (p = null), (m = n), (y = !1);
            }
          }
          "undefined" != typeof navigator &&
            void 0 !== navigator.scheduling &&
            void 0 !== navigator.scheduling.isInputPending &&
            navigator.scheduling.isInputPending.bind(navigator.scheduling);
          var E = !1,
            j = null,
            C = -1,
            M = 5,
            T = -1;
          function I() {
            return !(r.unstable_now() - T < M);
          }
          function P() {
            if (null !== j) {
              var e = r.unstable_now();
              T = e;
              var t = !0;
              try {
                t = j(!0, e);
              } finally {
                t ? o() : ((E = !1), (j = null));
              }
            } else E = !1;
          }
          if ("function" == typeof w)
            o = function () {
              w(P);
            };
          else if ("undefined" != typeof MessageChannel) {
            var R = new MessageChannel(),
              N = R.port2;
            (R.port1.onmessage = P),
              (o = function () {
                N.postMessage(null);
              });
          } else
            o = function () {
              b(P, 0);
            };
          function A(e) {
            (j = e), E || ((E = !0), o());
          }
          function O(e, t) {
            C = b(function () {
              e(r.unstable_now());
            }, t);
          }
          (r.unstable_IdlePriority = 5),
            (r.unstable_ImmediatePriority = 1),
            (r.unstable_LowPriority = 4),
            (r.unstable_NormalPriority = 3),
            (r.unstable_Profiling = null),
            (r.unstable_UserBlockingPriority = 2),
            (r.unstable_cancelCallback = function (e) {
              e.callback = null;
            }),
            (r.unstable_continueExecution = function () {
              g || y || ((g = !0), A(k));
            }),
            (r.unstable_forceFrameRate = function (e) {
              0 > e || 125 < e
                ? console.error(
                    "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
                  )
                : (M = 0 < e ? Math.floor(1e3 / e) : 5);
            }),
            (r.unstable_getCurrentPriorityLevel = function () {
              return m;
            }),
            (r.unstable_getFirstCallbackNode = function () {
              return a(d);
            }),
            (r.unstable_next = function (e) {
              switch (m) {
                case 1:
                case 2:
                case 3:
                  var t = 3;
                  break;
                default:
                  t = m;
              }
              var r = m;
              m = t;
              try {
                return e();
              } finally {
                m = r;
              }
            }),
            (r.unstable_pauseExecution = function () {}),
            (r.unstable_requestPaint = function () {}),
            (r.unstable_runWithPriority = function (e, t) {
              switch (e) {
                case 1:
                case 2:
                case 3:
                case 4:
                case 5:
                  break;
                default:
                  e = 3;
              }
              var r = m;
              m = e;
              try {
                return t();
              } finally {
                m = r;
              }
            }),
            (r.unstable_scheduleCallback = function (e, t, s) {
              var i = r.unstable_now();
              switch (
                ((s =
                  "object" == typeof s &&
                  null !== s &&
                  "number" == typeof (s = s.delay) &&
                  0 < s
                    ? i + s
                    : i),
                e)
              ) {
                case 1:
                  var o = -1;
                  break;
                case 2:
                  o = 250;
                  break;
                case 5:
                  o = 1073741823;
                  break;
                case 4:
                  o = 1e4;
                  break;
                default:
                  o = 5e3;
              }
              return (
                (o = s + o),
                (e = {
                  id: h++,
                  callback: t,
                  priorityLevel: e,
                  startTime: s,
                  expirationTime: o,
                  sortIndex: -1,
                }),
                s > i
                  ? ((e.sortIndex = s),
                    n(f, e),
                    null === a(d) &&
                      e === a(f) &&
                      (v ? (_(C), (C = -1)) : (v = !0), O(S, s - i)))
                  : ((e.sortIndex = o), n(d, e), g || y || ((g = !0), A(k))),
                e
              );
            }),
            (r.unstable_shouldYield = I),
            (r.unstable_wrapCallback = function (e) {
              var t = m;
              return function () {
                var r = m;
                m = t;
                try {
                  return e.apply(this, arguments);
                } finally {
                  m = r;
                }
              };
            });
        },
        {},
      ],
      bzf26: [
        function (e, t, r) {
          var n = e("@parcel/transformer-js/src/esmodule-helpers.js");
          n.defineInteropFlag(r),
            n.export(r, "setExtensionBadge", () => u),
            n.export(r, "refreshBadgeFromStoredTree", () => c),
            n.export(r, "initRedPointBadgeWatcher", () => d),
            n.export(r, "checkAndControlNotificationService", () => f),
            n.export(r, "initGeneralSettingsWatcher", () => h),
            n.export(r, "incrementRebalanceBadgeCount", () => p),
            n.export(r, "clearRebalanceBadgeCount", () => m),
            n.export(r, "getRebalanceBadgeCount", () => y);
          var a = e("~storage/keys"),
            s = e("../storage"),
            i = e("../config"),
            o = e("./notification-service");
          let l = (e) => {
              if (!e) return !1;
              if (e.isActiveSelf) return !0;
              let t = e.children || {};
              for (let e of Object.keys(t)) if (l(t[e])) return !0;
              return !1;
            },
            u = async (e, t) => {
              try {
                let r = await chrome.action.getBadgeText({}),
                  n = await (0, s.syncStorage).get(
                    a.StorageKeys.GENERAL_SETTINGS
                  ),
                  o = n?.showFeedbackNotification,
                  l = n?.dynamicIcon,
                  u = await (0, s.syncStorage).get("systemNotification"),
                  c = !!(l && u && t && t > 0);
                if (e && o) {
                  chrome.action.setBadgeText({ text: i.BADGE_CONFIG.TEXT }),
                    chrome.action.setBadgeTextColor({
                      color: i.BADGE_CONFIG.COLOR_TEXT,
                    }),
                    chrome.action.setBadgeBackgroundColor({
                      color: c ? "#007BFF" : i.BADGE_CONFIG.COLOR,
                    });
                  return;
                }
                if (c) {
                  let e = t > 99 ? "99+" : t.toString();
                  chrome.action.setBadgeText({ text: e }),
                    chrome.action.setBadgeTextColor({
                      color: i.BADGE_CONFIG.COLOR_TEXT,
                    }),
                    chrome.action.setBadgeBackgroundColor({ color: "#007BFF" });
                  return;
                }
                r && chrome.action.setBadgeText({ text: i.BADGE_CONFIG.EMPTY });
              } catch (e) {
                console.warn("Failed to set badge:", e);
              }
            },
            c = async () => {
              let e = await (0, s.localStorage).get(
                  a.StorageKeys.RED_POINT_TREE
                ),
                t = !!e && Object.values(e).some(l),
                r =
                  (await (0, s.localStorage).get(
                    a.StorageKeys.REBALANCE_BADGE_COUNT
                  )) || 0;
              await u(t, r);
            },
            d = () => {
              c(),
                (0, s.localStorage).watch({
                  [a.StorageKeys.RED_POINT_TREE]: async (e) => {
                    let t = e?.newValue,
                      r = !!t && Object.values(t).some(l),
                      n =
                        (await (0, s.localStorage).get(
                          a.StorageKeys.REBALANCE_BADGE_COUNT
                        )) || 0;
                    u(r, n);
                  },
                  [a.StorageKeys.REBALANCE_BADGE_COUNT]: async (e) => {
                    let t = await (0, s.localStorage).get(
                        a.StorageKeys.RED_POINT_TREE
                      ),
                      r = !!t && Object.values(t).some(l),
                      n = e?.newValue || 0;
                    u(r, n);
                  },
                });
            },
            f = async () => {
              let e = await (0, s.syncStorage).get(
                  a.StorageKeys.GENERAL_SETTINGS
                ),
                t = e?.dynamicIcon,
                r = await (0, s.syncStorage).get("systemNotification");
              if (t || r) {
                let { isRunning: e } = (0, o.getNotificationServiceStatus)();
                e || (0, o.startNotificationService)();
              } else {
                let { isRunning: e } = (0, o.getNotificationServiceStatus)();
                e && (0, o.stopNotificationService)();
              }
            },
            h = () => {
              (0, s.syncStorage).watch({
                [a.StorageKeys.GENERAL_SETTINGS]: async (e) => {
                  await c(), await f();
                },
              }),
                (0, s.syncStorage).watch({
                  systemNotification: async () => {
                    await c(), await f();
                  },
                });
            },
            p = async (e = 1) => {
              try {
                let t =
                  (await (0, s.localStorage).get(
                    a.StorageKeys.REBALANCE_BADGE_COUNT
                  )) || 0;
                await (0, s.localStorage).set(
                  a.StorageKeys.REBALANCE_BADGE_COUNT,
                  t + e
                );
              } catch (e) {
                console.error(
                  "RebalanceBadge: \u589e\u52a0\u8ba1\u6570\u5931\u8d25:",
                  e
                );
              }
            },
            m = async () => {
              try {
                await (0, s.localStorage).set(
                  a.StorageKeys.REBALANCE_BADGE_COUNT,
                  0
                );
              } catch (e) {
                console.error(
                  "RebalanceBadge: \u6e05\u9664\u8ba1\u6570\u5931\u8d25:",
                  e
                );
              }
            },
            y = async () => {
              try {
                return (
                  (await (0, s.localStorage).get(
                    a.StorageKeys.REBALANCE_BADGE_COUNT
                  )) || 0
                );
              } catch (e) {
                return (
                  console.error(
                    "RebalanceBadge: \u83b7\u53d6\u8ba1\u6570\u5931\u8d25:",
                    e
                  ),
                  0
                );
              }
            };
        },
        {
          "~storage/keys": "6jPs1",
          "../storage": "d5Ogk",
          "../config": "h1tMo",
          "./notification-service": "6ASlS",
          "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl",
        },
      ],
      d5Ogk: [
        function (e, t, r) {
          var n = e("@parcel/transformer-js/src/esmodule-helpers.js");
          n.defineInteropFlag(r),
            n.export(r, "syncStorage", () => s),
            n.export(r, "localStorage", () => i),
            n.export(r, "sessionStorage", () => o);
          var a = e("@plasmohq/storage");
          let s = new a.Storage({ area: "sync" }),
            i = new a.Storage({ area: "local" }),
            o = new a.Storage({ area: "session" });
        },
        {
          "@plasmohq/storage": "9RCRe",
          "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl",
        },
      ],
      h1tMo: [
        function (e, t, r) {
          var n = e("@parcel/transformer-js/src/esmodule-helpers.js");
          n.defineInteropFlag(r),
            n.export(r, "BACKEND_API_URL", () => a),
            n.export(r, "REGISTER_ENDPOINT", () => s),
            n.export(r, "UNINSTALL_URL_TEMPLATE", () => i),
            n.export(r, "DEFAULT_CACHE_TIME", () => o),
            n.export(r, "BADGE_CONFIG", () => l);
          let a = "https://extension.xueqiuzuhe.com/api/v1",
            s = `${a}/auth/register`,
            i = `${a}/uninstall?client_id=`,
            o = { STALE_TIME: 5e3, GC_TIME: 5e3 },
            l = {
              TEXT: "\u65b0",
              COLOR: "#E53935",
              COLOR_TEXT: "#FFFFFF",
              EMPTY: "",
            };
        },
        { "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl" },
      ],
      "6hNkT": [
        function (e, t, r) {
          var n = e("@parcel/transformer-js/src/esmodule-helpers.js");
          async function a(e) {
            return new Promise((t) => {
              try {
                chrome.runtime.sendMessage(
                  {
                    type: "INVALIDATE_QUERIES_REQUEST",
                    payload: { queryKey: e },
                  },
                  (e) => {
                    chrome.runtime.lastError
                      ? t(!1)
                      : e?.success
                      ? t(!0)
                      : t(!1);
                  }
                );
              } catch (e) {
                console.error("Error sending invalidate queries message:", e),
                  t(!1);
              }
            });
          }
          async function s() {
            try {
              await a(["portfolios"]);
            } catch (e) {
              console.error(
                "Background: \u89e6\u53d1\u8c03\u4ed3\u5217\u8868\u5237\u65b0\u65f6\u51fa\u9519:",
                e
              );
            }
          }
          n.defineInteropFlag(r),
            n.export(r, "invalidateQueries", () => a),
            n.export(r, "triggerRebalanceListRefresh", () => s);
        },
        { "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl" },
      ],
      ewyVk: [
        function (e, t, r) {
          var n = e("@parcel/transformer-js/src/esmodule-helpers.js");
          n.defineInteropFlag(r),
            n.export(r, "getClientId", () => o),
            n.export(r, "getProcessedMessageIds", () => l),
            n.export(r, "addProcessedMessageIds", () => u),
            n.export(r, "isMessageProcessed", () => c),
            n.export(r, "filterUnprocessedMessages", () => d);
          var a = e("~analytics-util"),
            s = e("~storage/keys"),
            i = e("./storage");
          let o = async () => {
              let e = await (0, i.localStorage).get(s.StorageKeys.CLIENT_ID);
              return (
                e ||
                  ((e = (0, a.GenClientId)()),
                  await (0, i.localStorage).set(s.StorageKeys.CLIENT_ID, e)),
                e
              );
            },
            l = async () => {
              let e = await (0, i.sessionStorage).get(
                s.StorageKeys.PROCESSED_MESSAGE_IDS
              );
              return new Set(e || []);
            },
            u = async (e) => {
              let t = await l(),
                r = [...t, ...e],
                n = r.length > 1e3 ? r.slice(-1e3) : r;
              await (0, i.sessionStorage).set(
                s.StorageKeys.PROCESSED_MESSAGE_IDS,
                n
              );
            },
            c = async (e) => {
              let t = await l();
              return t.has(e);
            },
            d = async (e) => {
              let t = await l();
              return e.filter((e) => !t.has(e.messageId));
            };
        },
        {
          "~analytics-util": "a3BRM",
          "~storage/keys": "6jPs1",
          "./storage": "d5Ogk",
          "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl",
        },
      ],
      a3BRM: [
        function (e, t, r) {
          var n = e("@parcel/transformer-js/src/esmodule-helpers.js");
          n.defineInteropFlag(r),
            n.export(r, "PAGE_TYPES", () => o),
            n.export(r, "GenClientId", () => c),
            n.export(r, "AnalyticsEvent", () => d),
            n.export(r, "UnhandledErrorEvent", () => f),
            n.export(r, "PageViewEvent", () => p),
            n.export(r, "ExtensionLifecycleEvent", () => m),
            n.export(r, "createPageViewEvent", () => y),
            n.export(r, "stockPageView", () => g),
            n.export(r, "fundPageView", () => v),
            n.export(r, "cubePageView", () => b),
            n.export(r, "extensionInstallEvent", () => _),
            n.export(r, "extensionUpdateEvent", () => w),
            n.export(r, "extensionUninstallEvent", () => x),
            n.export(r, "errorDrawerPageView", () => S),
            n.export(r, "versionUpdateDrawerPageView", () => k);
          var a = e("nanoid"),
            s = e("~storage/keys"),
            i = e("~utils");
          let o = {
              STOCK: "stock",
              FUND: "fund",
              CUBE: "cube",
              EXTENSION_INSTALL: "extension_install",
              EXTENSION_UPDATE: "extension_update",
              EXTENSION_UNINSTALL: "extension_uninstall",
              ERROR_DRAWER: "error_drawer",
              VERSION_UPDATE_DRAWER: "version_update_drawer",
            },
            l = new Map(),
            u = async () => {
              try {
                let [e, t, r] = await Promise.all([
                    (0, i.syncStorage).get(s.StorageKeys.GENERAL_SETTINGS),
                    (0, i.syncStorage).get("notificationStyle"),
                    (0, i.syncStorage).get("systemNotification"),
                  ]),
                  n = e && "object" == typeof e && !Array.isArray(e) ? e : {},
                  a = {};
                return (
                  void 0 !== n.autoRefresh &&
                    (a.setting_auto_refresh = !!n.autoRefresh),
                  void 0 !== n.displayMode &&
                    (a.setting_display_mode = String(n.displayMode)),
                  void 0 !== n.colorScheme &&
                    (a.setting_color_scheme = String(n.colorScheme)),
                  void 0 !== n.dynamicIcon &&
                    (a.setting_dynamic_icon = !!n.dynamicIcon),
                  void 0 !== n.flashOnRefresh &&
                    (a.setting_flash_on_refresh = !!n.flashOnRefresh),
                  void 0 !== n.showFeedbackNotification &&
                    (a.setting_show_feedback_notification =
                      !!n.showFeedbackNotification),
                  void 0 !== t && (a.setting_notification_style = String(t)),
                  void 0 !== r && (a.setting_system_notification = !!r),
                  a
                );
              } catch (e) {
                return (
                  console.warn(
                    "[Analytics] Failed to load analytics context:",
                    e
                  ),
                  {}
                );
              }
            },
            c = () => {
              let e = (0, a.customAlphabet)(
                "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
                12
              );
              return e();
            },
            d = async (e) => {
              let t = await (0, i.localStorage).get(s.StorageKeys.CLIENT_ID);
              return (
                t ||
                  ((t = c()),
                  await (0, i.localStorage).set(s.StorageKeys.CLIENT_ID, t)),
                await fetch(
                  "https://www.google-analytics.com/mp/collect?measurement_id=G-39FEFM1HLH&api_secret=wvVMiXfEQQm3YOxg53VYTA",
                  {
                    method: "POST",
                    body: JSON.stringify({ client_id: t, events: e }),
                  }
                )
              );
            },
            f = async (e) => {
              await d([{ name: "unhandled_error", params: { error: e } }]);
            },
            h = (e) => {
              let t = Date.now(),
                r = l.get(e);
              return (!r || t - r > 1e3) && (l.set(e, t), !0);
            },
            p = async (e, t) => {
              try {
                if (!h(e)) return;
                let r = await u(),
                  n = await d([
                    {
                      name: "page_view",
                      params: {
                        page_title: e,
                        ...t,
                        ...r,
                        timestamp: new Date().toISOString(),
                      },
                    },
                  ]);
                return (
                  n.ok ||
                    console.warn(
                      `[Analytics] Page view failed for ${e}:`,
                      n.status,
                      n.statusText
                    ),
                  n
                );
              } catch (t) {
                throw (
                  (console.error(
                    `[Analytics] Error sending page view for ${e}:`,
                    t
                  ),
                  t)
                );
              }
            },
            m = async (e, t) => {
              try {
                let r = `extension_${e}`;
                if (!h(r)) return;
                let n = await u(),
                  a = await d([
                    {
                      name: "extension_lifecycle",
                      params: {
                        event_type: e,
                        ...t,
                        ...n,
                        timestamp: new Date().toISOString(),
                      },
                    },
                  ]);
                return (
                  a.ok ||
                    console.warn(
                      `[Analytics] Extension lifecycle event failed for ${e}:`,
                      a.status,
                      a.statusText
                    ),
                  a
                );
              } catch (t) {
                throw (
                  (console.error(
                    `[Analytics] Error sending extension lifecycle event for ${e}:`,
                    t
                  ),
                  t)
                );
              }
            },
            y = (e) => (t, r) => {
              let n = { ...r, symbol: t };
              return p(e, n);
            },
            g = y(o.STOCK),
            v = y(o.FUND),
            b = y(o.CUBE),
            _ = (e) => m(o.EXTENSION_INSTALL, e),
            w = (e) => m(o.EXTENSION_UPDATE, e),
            x = (e) => m(o.EXTENSION_UNINSTALL, e),
            S = y(o.ERROR_DRAWER),
            k = y(o.VERSION_UPDATE_DRAWER);
        },
        {
          nanoid: "ikbHe",
          "~storage/keys": "6jPs1",
          "~utils": "5a0s7",
          "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl",
        },
      ],
      ikbHe: [
        function (e, t, r) {
          var n = e("@parcel/transformer-js/src/esmodule-helpers.js");
          n.defineInteropFlag(r),
            n.export(r, "urlAlphabet", () => a.urlAlphabet),
            n.export(r, "random", () => s),
            n.export(r, "customRandom", () => i),
            n.export(r, "customAlphabet", () => o),
            n.export(r, "nanoid", () => l);
          var a = e("./url-alphabet/index.js");
          let s = (e) => crypto.getRandomValues(new Uint8Array(e)),
            i = (e, t, r) => {
              let n = (2 << Math.log2(e.length - 1)) - 1,
                a = -~((1.6 * n * t) / e.length);
              return (s = t) => {
                let i = "";
                for (;;) {
                  let t = r(a),
                    o = 0 | a;
                  for (; o--; )
                    if ((i += e[t[o] & n] || "").length >= s) return i;
                }
              };
            },
            o = (e, t = 21) => i(e, 0 | t, s),
            l = (e = 21) => {
              let t = "",
                r = crypto.getRandomValues(new Uint8Array((e |= 0)));
              for (; e--; ) t += a.urlAlphabet[63 & r[e]];
              return t;
            };
        },
        {
          "./url-alphabet/index.js": !1,
          "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl",
        },
      ],
      "9VKmm": [
        function (e, t, r) {
          var n = e("@parcel/transformer-js/src/esmodule-helpers.js");
          n.defineInteropFlag(r),
            n.export(r, "getThemeClasses", () => a),
            n.export(r, "getPriceChangeClass", () => s),
            n.export(r, "getThemeColorClass", () => i),
            n.export(r, "getThemePalette", () => o);
          let a = (e) => ({
              textPrimary: e.isGrayMode ? "text-gray-800" : "text-gray-900",
              textSecondary: e.isGrayMode ? "text-gray-600" : "text-gray-700",
              textTertiary: e.isGrayMode ? "text-gray-500" : "text-gray-600",
              textMuted: e.isGrayMode ? "text-gray-400" : "text-gray-500",
              textDisabled: e.isGrayMode ? "text-gray-300" : "text-gray-400",
              textTitle: e.isGrayMode ? "text-gray-800" : "text-gray-900",
              textSubtitle: e.isGrayMode ? "text-gray-700" : "text-gray-800",
              textLink: e.isGrayMode ? "text-gray-500" : "text-blue-600",
              textLinkHover: e.isGrayMode ? "text-gray-700" : "text-blue-700",
              textUp: e.upColorTextTailwind,
              textDown: e.downColorTextTailwind,
              bgPrimary: (e.isGrayMode, "bg-white"),
              bgSecondary: (e.isGrayMode, "bg-gray-50"),
              bgTertiary: (e.isGrayMode, "bg-gray-100"),
              bgMuted: (e.isGrayMode, "bg-gray-200"),
              bgCard: (e.isGrayMode, "bg-gray-50"),
              bgCardHover: (e.isGrayMode, "bg-gray-100"),
              borderPrimary: (e.isGrayMode, "border-gray-200"),
              borderSecondary: (e.isGrayMode, "border-gray-300"),
              borderMuted: (e.isGrayMode, "border-gray-100"),
              btnPrimary: e.isGrayMode
                ? "bg-gray-300 text-gray-800"
                : "bg-blue-600 text-white",
              btnPrimaryHover: e.isGrayMode ? "bg-gray-700" : "bg-blue-700",
              btnSecondary: (e.isGrayMode, "bg-gray-100 text-gray-800"),
              btnSecondaryHover: (e.isGrayMode, "bg-gray-200"),
              tagActive: e.isGrayMode
                ? "bg-gray-200 text-gray-800"
                : "bg-blue-100 text-blue-700",
              tagInactive: (e.isGrayMode, "bg-gray-100 text-gray-700"),
              tagHover: e.isGrayMode ? "bg-gray-300" : "bg-gray-200",
              skeleton: (e.isGrayMode, "bg-gray-200"),
              divider: (e.isGrayMode, "border-gray-200"),
              bgInfo: e.isGrayMode ? "bg-gray-100" : "bg-blue-50",
              starIcon: e.isGrayMode ? "text-gray-500" : "!text-yellow-500",
              starIconHover: e.isGrayMode
                ? "text-gray-500"
                : "!text-yellow-500",
            }),
            s = (e, t) =>
              t > 0
                ? e.upColorTextTailwind
                : t < 0
                ? e.downColorTextTailwind
                : (e.isGrayMode, "text-gray-500"),
            i = (e) => (e.isGrayMode ? "text-gray-600" : "text-blue-600"),
            o = (e) => ({
              successColor: e.isGrayMode ? "#d1d5db" : "#52c41a",
              warningColor: e.isGrayMode ? "#a8a29e" : "#faad14",
              errorColor: e.isGrayMode ? "#6b7280" : "#ff4d4f",
              infoColor: e.isGrayMode ? "#9ca3af" : "#1890ff",
              upGradientClass: e.isGrayMode
                ? "bg-gradient-to-r from-gray-100 to-gray-200"
                : "bg-gradient-to-r from-red-50 to-red-100",
              downGradientClass: e.isGrayMode
                ? "bg-gradient-to-r from-gray-100 to-gray-200"
                : "bg-gradient-to-r from-green-50 to-green-100",
              neutralGradientClass:
                (e.isGrayMode, "bg-gradient-to-r from-gray-50 to-gray-100"),
              lightInfoBgColor: e.isGrayMode
                ? "rgba(243,244,246,0.8)"
                : "rgba(24,144,255,0.08)",
              neutralColor: (e.isGrayMode, "#666"),
              white: "#fff",
            });
        },
        { "@parcel/transformer-js/src/esmodule-helpers.js": "cHUbl" },
      ],
    },
    [],
    null,
    "parcelRequire5c36"
  ),
  (globalThis.define = t);
