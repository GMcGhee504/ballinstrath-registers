(function () {
  const o = document.createElement("link").relList;
  if (o && o.supports && o.supports("modulepreload")) return;
  for (const f of document.querySelectorAll('link[rel="modulepreload"]')) c(f);
  new MutationObserver((f) => {
    for (const p of f)
      if (p.type === "childList")
        for (const m of p.addedNodes)
          m.tagName === "LINK" && m.rel === "modulepreload" && c(m);
  }).observe(document, { childList: !0, subtree: !0 });
  function u(f) {
    const p = {};
    return (
      f.integrity && (p.integrity = f.integrity),
      f.referrerPolicy && (p.referrerPolicy = f.referrerPolicy),
      f.crossOrigin === "use-credentials"
        ? (p.credentials = "include")
        : f.crossOrigin === "anonymous"
          ? (p.credentials = "omit")
          : (p.credentials = "same-origin"),
      p
    );
  }
  function c(f) {
    if (f.ep) return;
    f.ep = !0;
    const p = u(f);
    fetch(f.href, p);
  }
})();
var xa = { exports: {} },
  Qr = {},
  ja = { exports: {} },
  ue = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Vc;
function Dp() {
  if (Vc) return ue;
  Vc = 1;
  var i = Symbol.for("react.element"),
    o = Symbol.for("react.portal"),
    u = Symbol.for("react.fragment"),
    c = Symbol.for("react.strict_mode"),
    f = Symbol.for("react.profiler"),
    p = Symbol.for("react.provider"),
    m = Symbol.for("react.context"),
    h = Symbol.for("react.forward_ref"),
    v = Symbol.for("react.suspense"),
    w = Symbol.for("react.memo"),
    k = Symbol.for("react.lazy"),
    T = Symbol.iterator;
  function O(P) {
    return P === null || typeof P != "object"
      ? null
      : ((P = (T && P[T]) || P["@@iterator"]),
        typeof P == "function" ? P : null);
  }
  var g = {
      isMounted: function () {
        return !1;
      },
      enqueueForceUpdate: function () {},
      enqueueReplaceState: function () {},
      enqueueSetState: function () {},
    },
    L = Object.assign,
    N = {};
  function b(P, A, oe) {
    ((this.props = P),
      (this.context = A),
      (this.refs = N),
      (this.updater = oe || g));
  }
  ((b.prototype.isReactComponent = {}),
    (b.prototype.setState = function (P, A) {
      if (typeof P != "object" && typeof P != "function" && P != null)
        throw Error(
          "setState(...): takes an object of state variables to update or a function which returns an object of state variables.",
        );
      this.updater.enqueueSetState(this, P, A, "setState");
    }),
    (b.prototype.forceUpdate = function (P) {
      this.updater.enqueueForceUpdate(this, P, "forceUpdate");
    }));
  function x() {}
  x.prototype = b.prototype;
  function B(P, A, oe) {
    ((this.props = P),
      (this.context = A),
      (this.refs = N),
      (this.updater = oe || g));
  }
  var C = (B.prototype = new x());
  ((C.constructor = B), L(C, b.prototype), (C.isPureReactComponent = !0));
  var R = Array.isArray,
    I = Object.prototype.hasOwnProperty,
    E = { current: null },
    U = { key: !0, ref: !0, __self: !0, __source: !0 };
  function se(P, A, oe) {
    var de,
      pe = {},
      me = null,
      xe = null;
    if (A != null)
      for (de in (A.ref !== void 0 && (xe = A.ref),
      A.key !== void 0 && (me = "" + A.key),
      A))
        I.call(A, de) && !U.hasOwnProperty(de) && (pe[de] = A[de]);
    var ye = arguments.length - 2;
    if (ye === 1) pe.children = oe;
    else if (1 < ye) {
      for (var ke = Array(ye), st = 0; st < ye; st++)
        ke[st] = arguments[st + 2];
      pe.children = ke;
    }
    if (P && P.defaultProps)
      for (de in ((ye = P.defaultProps), ye))
        pe[de] === void 0 && (pe[de] = ye[de]);
    return {
      $$typeof: i,
      type: P,
      key: me,
      ref: xe,
      props: pe,
      _owner: E.current,
    };
  }
  function be(P, A) {
    return {
      $$typeof: i,
      type: P.type,
      key: A,
      ref: P.ref,
      props: P.props,
      _owner: P._owner,
    };
  }
  function Ae(P) {
    return typeof P == "object" && P !== null && P.$$typeof === i;
  }
  function dt(P) {
    var A = { "=": "=0", ":": "=2" };
    return (
      "$" +
      P.replace(/[=:]/g, function (oe) {
        return A[oe];
      })
    );
  }
  var Fe = /\/+/g;
  function V(P, A) {
    return typeof P == "object" && P !== null && P.key != null
      ? dt("" + P.key)
      : A.toString(36);
  }
  function te(P, A, oe, de, pe) {
    var me = typeof P;
    (me === "undefined" || me === "boolean") && (P = null);
    var xe = !1;
    if (P === null) xe = !0;
    else
      switch (me) {
        case "string":
        case "number":
          xe = !0;
          break;
        case "object":
          switch (P.$$typeof) {
            case i:
            case o:
              xe = !0;
          }
      }
    if (xe)
      return (
        (xe = P),
        (pe = pe(xe)),
        (P = de === "" ? "." + V(xe, 0) : de),
        R(pe)
          ? ((oe = ""),
            P != null && (oe = P.replace(Fe, "$&/") + "/"),
            te(pe, A, oe, "", function (st) {
              return st;
            }))
          : pe != null &&
            (Ae(pe) &&
              (pe = be(
                pe,
                oe +
                  (!pe.key || (xe && xe.key === pe.key)
                    ? ""
                    : ("" + pe.key).replace(Fe, "$&/") + "/") +
                  P,
              )),
            A.push(pe)),
        1
      );
    if (((xe = 0), (de = de === "" ? "." : de + ":"), R(P)))
      for (var ye = 0; ye < P.length; ye++) {
        me = P[ye];
        var ke = de + V(me, ye);
        xe += te(me, A, oe, ke, pe);
      }
    else if (((ke = O(P)), typeof ke == "function"))
      for (P = ke.call(P), ye = 0; !(me = P.next()).done; )
        ((me = me.value),
          (ke = de + V(me, ye++)),
          (xe += te(me, A, oe, ke, pe)));
    else if (me === "object")
      throw (
        (A = String(P)),
        Error(
          "Objects are not valid as a React child (found: " +
            (A === "[object Object]"
              ? "object with keys {" + Object.keys(P).join(", ") + "}"
              : A) +
            "). If you meant to render a collection of children, use an array instead.",
        )
      );
    return xe;
  }
  function X(P, A, oe) {
    if (P == null) return P;
    var de = [],
      pe = 0;
    return (
      te(P, de, "", "", function (me) {
        return A.call(oe, me, pe++);
      }),
      de
    );
  }
  function ce(P) {
    if (P._status === -1) {
      var A = P._result;
      ((A = A()),
        A.then(
          function (oe) {
            (P._status === 0 || P._status === -1) &&
              ((P._status = 1), (P._result = oe));
          },
          function (oe) {
            (P._status === 0 || P._status === -1) &&
              ((P._status = 2), (P._result = oe));
          },
        ),
        P._status === -1 && ((P._status = 0), (P._result = A)));
    }
    if (P._status === 1) return P._result.default;
    throw P._result;
  }
  var ie = { current: null },
    Q = { transition: null },
    K = {
      ReactCurrentDispatcher: ie,
      ReactCurrentBatchConfig: Q,
      ReactCurrentOwner: E,
    };
  function G() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return (
    (ue.Children = {
      map: X,
      forEach: function (P, A, oe) {
        X(
          P,
          function () {
            A.apply(this, arguments);
          },
          oe,
        );
      },
      count: function (P) {
        var A = 0;
        return (
          X(P, function () {
            A++;
          }),
          A
        );
      },
      toArray: function (P) {
        return (
          X(P, function (A) {
            return A;
          }) || []
        );
      },
      only: function (P) {
        if (!Ae(P))
          throw Error(
            "React.Children.only expected to receive a single React element child.",
          );
        return P;
      },
    }),
    (ue.Component = b),
    (ue.Fragment = u),
    (ue.Profiler = f),
    (ue.PureComponent = B),
    (ue.StrictMode = c),
    (ue.Suspense = v),
    (ue.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = K),
    (ue.act = G),
    (ue.cloneElement = function (P, A, oe) {
      if (P == null)
        throw Error(
          "React.cloneElement(...): The argument must be a React element, but you passed " +
            P +
            ".",
        );
      var de = L({}, P.props),
        pe = P.key,
        me = P.ref,
        xe = P._owner;
      if (A != null) {
        if (
          (A.ref !== void 0 && ((me = A.ref), (xe = E.current)),
          A.key !== void 0 && (pe = "" + A.key),
          P.type && P.type.defaultProps)
        )
          var ye = P.type.defaultProps;
        for (ke in A)
          I.call(A, ke) &&
            !U.hasOwnProperty(ke) &&
            (de[ke] = A[ke] === void 0 && ye !== void 0 ? ye[ke] : A[ke]);
      }
      var ke = arguments.length - 2;
      if (ke === 1) de.children = oe;
      else if (1 < ke) {
        ye = Array(ke);
        for (var st = 0; st < ke; st++) ye[st] = arguments[st + 2];
        de.children = ye;
      }
      return {
        $$typeof: i,
        type: P.type,
        key: pe,
        ref: me,
        props: de,
        _owner: xe,
      };
    }),
    (ue.createContext = function (P) {
      return (
        (P = {
          $$typeof: m,
          _currentValue: P,
          _currentValue2: P,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
          _defaultValue: null,
          _globalName: null,
        }),
        (P.Provider = { $$typeof: p, _context: P }),
        (P.Consumer = P)
      );
    }),
    (ue.createElement = se),
    (ue.createFactory = function (P) {
      var A = se.bind(null, P);
      return ((A.type = P), A);
    }),
    (ue.createRef = function () {
      return { current: null };
    }),
    (ue.forwardRef = function (P) {
      return { $$typeof: h, render: P };
    }),
    (ue.isValidElement = Ae),
    (ue.lazy = function (P) {
      return { $$typeof: k, _payload: { _status: -1, _result: P }, _init: ce };
    }),
    (ue.memo = function (P, A) {
      return { $$typeof: w, type: P, compare: A === void 0 ? null : A };
    }),
    (ue.startTransition = function (P) {
      var A = Q.transition;
      Q.transition = {};
      try {
        P();
      } finally {
        Q.transition = A;
      }
    }),
    (ue.unstable_act = G),
    (ue.useCallback = function (P, A) {
      return ie.current.useCallback(P, A);
    }),
    (ue.useContext = function (P) {
      return ie.current.useContext(P);
    }),
    (ue.useDebugValue = function () {}),
    (ue.useDeferredValue = function (P) {
      return ie.current.useDeferredValue(P);
    }),
    (ue.useEffect = function (P, A) {
      return ie.current.useEffect(P, A);
    }),
    (ue.useId = function () {
      return ie.current.useId();
    }),
    (ue.useImperativeHandle = function (P, A, oe) {
      return ie.current.useImperativeHandle(P, A, oe);
    }),
    (ue.useInsertionEffect = function (P, A) {
      return ie.current.useInsertionEffect(P, A);
    }),
    (ue.useLayoutEffect = function (P, A) {
      return ie.current.useLayoutEffect(P, A);
    }),
    (ue.useMemo = function (P, A) {
      return ie.current.useMemo(P, A);
    }),
    (ue.useReducer = function (P, A, oe) {
      return ie.current.useReducer(P, A, oe);
    }),
    (ue.useRef = function (P) {
      return ie.current.useRef(P);
    }),
    (ue.useState = function (P) {
      return ie.current.useState(P);
    }),
    (ue.useSyncExternalStore = function (P, A, oe) {
      return ie.current.useSyncExternalStore(P, A, oe);
    }),
    (ue.useTransition = function () {
      return ie.current.useTransition();
    }),
    (ue.version = "18.3.1"),
    ue
  );
}
var Wc;
function Oa() {
  return (Wc || ((Wc = 1), (ja.exports = Dp())), ja.exports);
}
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Hc;
function Lp() {
  if (Hc) return Qr;
  Hc = 1;
  var i = Oa(),
    o = Symbol.for("react.element"),
    u = Symbol.for("react.fragment"),
    c = Object.prototype.hasOwnProperty,
    f = i.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,
    p = { key: !0, ref: !0, __self: !0, __source: !0 };
  function m(h, v, w) {
    var k,
      T = {},
      O = null,
      g = null;
    (w !== void 0 && (O = "" + w),
      v.key !== void 0 && (O = "" + v.key),
      v.ref !== void 0 && (g = v.ref));
    for (k in v) c.call(v, k) && !p.hasOwnProperty(k) && (T[k] = v[k]);
    if (h && h.defaultProps)
      for (k in ((v = h.defaultProps), v)) T[k] === void 0 && (T[k] = v[k]);
    return {
      $$typeof: o,
      type: h,
      key: O,
      ref: g,
      props: T,
      _owner: f.current,
    };
  }
  return ((Qr.Fragment = u), (Qr.jsx = m), (Qr.jsxs = m), Qr);
}
var Qc;
function Rp() {
  return (Qc || ((Qc = 1), (xa.exports = Lp())), xa.exports);
}
var r = Rp(),
  W = Oa(),
  ul = {},
  Na = { exports: {} },
  nt = {},
  wa = { exports: {} },
  ka = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Kc;
function Op() {
  return (
    Kc ||
      ((Kc = 1),
      (function (i) {
        function o(Q, K) {
          var G = Q.length;
          Q.push(K);
          e: for (; 0 < G; ) {
            var P = (G - 1) >>> 1,
              A = Q[P];
            if (0 < f(A, K)) ((Q[P] = K), (Q[G] = A), (G = P));
            else break e;
          }
        }
        function u(Q) {
          return Q.length === 0 ? null : Q[0];
        }
        function c(Q) {
          if (Q.length === 0) return null;
          var K = Q[0],
            G = Q.pop();
          if (G !== K) {
            Q[0] = G;
            e: for (var P = 0, A = Q.length, oe = A >>> 1; P < oe; ) {
              var de = 2 * (P + 1) - 1,
                pe = Q[de],
                me = de + 1,
                xe = Q[me];
              if (0 > f(pe, G))
                me < A && 0 > f(xe, pe)
                  ? ((Q[P] = xe), (Q[me] = G), (P = me))
                  : ((Q[P] = pe), (Q[de] = G), (P = de));
              else if (me < A && 0 > f(xe, G))
                ((Q[P] = xe), (Q[me] = G), (P = me));
              else break e;
            }
          }
          return K;
        }
        function f(Q, K) {
          var G = Q.sortIndex - K.sortIndex;
          return G !== 0 ? G : Q.id - K.id;
        }
        if (
          typeof performance == "object" &&
          typeof performance.now == "function"
        ) {
          var p = performance;
          i.unstable_now = function () {
            return p.now();
          };
        } else {
          var m = Date,
            h = m.now();
          i.unstable_now = function () {
            return m.now() - h;
          };
        }
        var v = [],
          w = [],
          k = 1,
          T = null,
          O = 3,
          g = !1,
          L = !1,
          N = !1,
          b = typeof setTimeout == "function" ? setTimeout : null,
          x = typeof clearTimeout == "function" ? clearTimeout : null,
          B = typeof setImmediate < "u" ? setImmediate : null;
        typeof navigator < "u" &&
          navigator.scheduling !== void 0 &&
          navigator.scheduling.isInputPending !== void 0 &&
          navigator.scheduling.isInputPending.bind(navigator.scheduling);
        function C(Q) {
          for (var K = u(w); K !== null; ) {
            if (K.callback === null) c(w);
            else if (K.startTime <= Q)
              (c(w), (K.sortIndex = K.expirationTime), o(v, K));
            else break;
            K = u(w);
          }
        }
        function R(Q) {
          if (((N = !1), C(Q), !L))
            if (u(v) !== null) ((L = !0), ce(I));
            else {
              var K = u(w);
              K !== null && ie(R, K.startTime - Q);
            }
        }
        function I(Q, K) {
          ((L = !1), N && ((N = !1), x(se), (se = -1)), (g = !0));
          var G = O;
          try {
            for (
              C(K), T = u(v);
              T !== null && (!(T.expirationTime > K) || (Q && !dt()));
            ) {
              var P = T.callback;
              if (typeof P == "function") {
                ((T.callback = null), (O = T.priorityLevel));
                var A = P(T.expirationTime <= K);
                ((K = i.unstable_now()),
                  typeof A == "function"
                    ? (T.callback = A)
                    : T === u(v) && c(v),
                  C(K));
              } else c(v);
              T = u(v);
            }
            if (T !== null) var oe = !0;
            else {
              var de = u(w);
              (de !== null && ie(R, de.startTime - K), (oe = !1));
            }
            return oe;
          } finally {
            ((T = null), (O = G), (g = !1));
          }
        }
        var E = !1,
          U = null,
          se = -1,
          be = 5,
          Ae = -1;
        function dt() {
          return !(i.unstable_now() - Ae < be);
        }
        function Fe() {
          if (U !== null) {
            var Q = i.unstable_now();
            Ae = Q;
            var K = !0;
            try {
              K = U(!0, Q);
            } finally {
              K ? V() : ((E = !1), (U = null));
            }
          } else E = !1;
        }
        var V;
        if (typeof B == "function")
          V = function () {
            B(Fe);
          };
        else if (typeof MessageChannel < "u") {
          var te = new MessageChannel(),
            X = te.port2;
          ((te.port1.onmessage = Fe),
            (V = function () {
              X.postMessage(null);
            }));
        } else
          V = function () {
            b(Fe, 0);
          };
        function ce(Q) {
          ((U = Q), E || ((E = !0), V()));
        }
        function ie(Q, K) {
          se = b(function () {
            Q(i.unstable_now());
          }, K);
        }
        ((i.unstable_IdlePriority = 5),
          (i.unstable_ImmediatePriority = 1),
          (i.unstable_LowPriority = 4),
          (i.unstable_NormalPriority = 3),
          (i.unstable_Profiling = null),
          (i.unstable_UserBlockingPriority = 2),
          (i.unstable_cancelCallback = function (Q) {
            Q.callback = null;
          }),
          (i.unstable_continueExecution = function () {
            L || g || ((L = !0), ce(I));
          }),
          (i.unstable_forceFrameRate = function (Q) {
            0 > Q || 125 < Q
              ? console.error(
                  "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
                )
              : (be = 0 < Q ? Math.floor(1e3 / Q) : 5);
          }),
          (i.unstable_getCurrentPriorityLevel = function () {
            return O;
          }),
          (i.unstable_getFirstCallbackNode = function () {
            return u(v);
          }),
          (i.unstable_next = function (Q) {
            switch (O) {
              case 1:
              case 2:
              case 3:
                var K = 3;
                break;
              default:
                K = O;
            }
            var G = O;
            O = K;
            try {
              return Q();
            } finally {
              O = G;
            }
          }),
          (i.unstable_pauseExecution = function () {}),
          (i.unstable_requestPaint = function () {}),
          (i.unstable_runWithPriority = function (Q, K) {
            switch (Q) {
              case 1:
              case 2:
              case 3:
              case 4:
              case 5:
                break;
              default:
                Q = 3;
            }
            var G = O;
            O = Q;
            try {
              return K();
            } finally {
              O = G;
            }
          }),
          (i.unstable_scheduleCallback = function (Q, K, G) {
            var P = i.unstable_now();
            switch (
              (typeof G == "object" && G !== null
                ? ((G = G.delay),
                  (G = typeof G == "number" && 0 < G ? P + G : P))
                : (G = P),
              Q)
            ) {
              case 1:
                var A = -1;
                break;
              case 2:
                A = 250;
                break;
              case 5:
                A = 1073741823;
                break;
              case 4:
                A = 1e4;
                break;
              default:
                A = 5e3;
            }
            return (
              (A = G + A),
              (Q = {
                id: k++,
                callback: K,
                priorityLevel: Q,
                startTime: G,
                expirationTime: A,
                sortIndex: -1,
              }),
              G > P
                ? ((Q.sortIndex = G),
                  o(w, Q),
                  u(v) === null &&
                    Q === u(w) &&
                    (N ? (x(se), (se = -1)) : (N = !0), ie(R, G - P)))
                : ((Q.sortIndex = A), o(v, Q), L || g || ((L = !0), ce(I))),
              Q
            );
          }),
          (i.unstable_shouldYield = dt),
          (i.unstable_wrapCallback = function (Q) {
            var K = O;
            return function () {
              var G = O;
              O = K;
              try {
                return Q.apply(this, arguments);
              } finally {
                O = G;
              }
            };
          }));
      })(ka)),
    ka
  );
}
var Gc;
function Mp() {
  return (Gc || ((Gc = 1), (wa.exports = Op())), wa.exports);
}
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Yc;
function Ap() {
  if (Yc) return nt;
  Yc = 1;
  var i = Oa(),
    o = Mp();
  function u(e) {
    for (
      var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e,
        n = 1;
      n < arguments.length;
      n++
    )
      t += "&args[]=" + encodeURIComponent(arguments[n]);
    return (
      "Minified React error #" +
      e +
      "; visit " +
      t +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  var c = new Set(),
    f = {};
  function p(e, t) {
    (m(e, t), m(e + "Capture", t));
  }
  function m(e, t) {
    for (f[e] = t, e = 0; e < t.length; e++) c.add(t[e]);
  }
  var h = !(
      typeof window > "u" ||
      typeof window.document > "u" ||
      typeof window.document.createElement > "u"
    ),
    v = Object.prototype.hasOwnProperty,
    w =
      /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,
    k = {},
    T = {};
  function O(e) {
    return v.call(T, e)
      ? !0
      : v.call(k, e)
        ? !1
        : w.test(e)
          ? (T[e] = !0)
          : ((k[e] = !0), !1);
  }
  function g(e, t, n, s) {
    if (n !== null && n.type === 0) return !1;
    switch (typeof t) {
      case "function":
      case "symbol":
        return !0;
      case "boolean":
        return s
          ? !1
          : n !== null
            ? !n.acceptsBooleans
            : ((e = e.toLowerCase().slice(0, 5)),
              e !== "data-" && e !== "aria-");
      default:
        return !1;
    }
  }
  function L(e, t, n, s) {
    if (t === null || typeof t > "u" || g(e, t, n, s)) return !0;
    if (s) return !1;
    if (n !== null)
      switch (n.type) {
        case 3:
          return !t;
        case 4:
          return t === !1;
        case 5:
          return isNaN(t);
        case 6:
          return isNaN(t) || 1 > t;
      }
    return !1;
  }
  function N(e, t, n, s, l, a, d) {
    ((this.acceptsBooleans = t === 2 || t === 3 || t === 4),
      (this.attributeName = s),
      (this.attributeNamespace = l),
      (this.mustUseProperty = n),
      (this.propertyName = e),
      (this.type = t),
      (this.sanitizeURL = a),
      (this.removeEmptyString = d));
  }
  var b = {};
  ("children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style"
    .split(" ")
    .forEach(function (e) {
      b[e] = new N(e, 0, !1, e, null, !1, !1);
    }),
    [
      ["acceptCharset", "accept-charset"],
      ["className", "class"],
      ["htmlFor", "for"],
      ["httpEquiv", "http-equiv"],
    ].forEach(function (e) {
      var t = e[0];
      b[t] = new N(t, 1, !1, e[1], null, !1, !1);
    }),
    ["contentEditable", "draggable", "spellCheck", "value"].forEach(
      function (e) {
        b[e] = new N(e, 2, !1, e.toLowerCase(), null, !1, !1);
      },
    ),
    [
      "autoReverse",
      "externalResourcesRequired",
      "focusable",
      "preserveAlpha",
    ].forEach(function (e) {
      b[e] = new N(e, 2, !1, e, null, !1, !1);
    }),
    "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope"
      .split(" ")
      .forEach(function (e) {
        b[e] = new N(e, 3, !1, e.toLowerCase(), null, !1, !1);
      }),
    ["checked", "multiple", "muted", "selected"].forEach(function (e) {
      b[e] = new N(e, 3, !0, e, null, !1, !1);
    }),
    ["capture", "download"].forEach(function (e) {
      b[e] = new N(e, 4, !1, e, null, !1, !1);
    }),
    ["cols", "rows", "size", "span"].forEach(function (e) {
      b[e] = new N(e, 6, !1, e, null, !1, !1);
    }),
    ["rowSpan", "start"].forEach(function (e) {
      b[e] = new N(e, 5, !1, e.toLowerCase(), null, !1, !1);
    }));
  var x = /[\-:]([a-z])/g;
  function B(e) {
    return e[1].toUpperCase();
  }
  ("accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height"
    .split(" ")
    .forEach(function (e) {
      var t = e.replace(x, B);
      b[t] = new N(t, 1, !1, e, null, !1, !1);
    }),
    "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type"
      .split(" ")
      .forEach(function (e) {
        var t = e.replace(x, B);
        b[t] = new N(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
      }),
    ["xml:base", "xml:lang", "xml:space"].forEach(function (e) {
      var t = e.replace(x, B);
      b[t] = new N(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
    }),
    ["tabIndex", "crossOrigin"].forEach(function (e) {
      b[e] = new N(e, 1, !1, e.toLowerCase(), null, !1, !1);
    }),
    (b.xlinkHref = new N(
      "xlinkHref",
      1,
      !1,
      "xlink:href",
      "http://www.w3.org/1999/xlink",
      !0,
      !1,
    )),
    ["src", "href", "action", "formAction"].forEach(function (e) {
      b[e] = new N(e, 1, !1, e.toLowerCase(), null, !0, !0);
    }));
  function C(e, t, n, s) {
    var l = b.hasOwnProperty(t) ? b[t] : null;
    (l !== null
      ? l.type !== 0
      : s ||
        !(2 < t.length) ||
        (t[0] !== "o" && t[0] !== "O") ||
        (t[1] !== "n" && t[1] !== "N")) &&
      (L(t, n, l, s) && (n = null),
      s || l === null
        ? O(t) &&
          (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n))
        : l.mustUseProperty
          ? (e[l.propertyName] = n === null ? (l.type === 3 ? !1 : "") : n)
          : ((t = l.attributeName),
            (s = l.attributeNamespace),
            n === null
              ? e.removeAttribute(t)
              : ((l = l.type),
                (n = l === 3 || (l === 4 && n === !0) ? "" : "" + n),
                s ? e.setAttributeNS(s, t, n) : e.setAttribute(t, n))));
  }
  var R = i.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,
    I = Symbol.for("react.element"),
    E = Symbol.for("react.portal"),
    U = Symbol.for("react.fragment"),
    se = Symbol.for("react.strict_mode"),
    be = Symbol.for("react.profiler"),
    Ae = Symbol.for("react.provider"),
    dt = Symbol.for("react.context"),
    Fe = Symbol.for("react.forward_ref"),
    V = Symbol.for("react.suspense"),
    te = Symbol.for("react.suspense_list"),
    X = Symbol.for("react.memo"),
    ce = Symbol.for("react.lazy"),
    ie = Symbol.for("react.offscreen"),
    Q = Symbol.iterator;
  function K(e) {
    return e === null || typeof e != "object"
      ? null
      : ((e = (Q && e[Q]) || e["@@iterator"]),
        typeof e == "function" ? e : null);
  }
  var G = Object.assign,
    P;
  function A(e) {
    if (P === void 0)
      try {
        throw Error();
      } catch (n) {
        var t = n.stack.trim().match(/\n( *(at )?)/);
        P = (t && t[1]) || "";
      }
    return (
      `
` +
      P +
      e
    );
  }
  var oe = !1;
  function de(e, t) {
    if (!e || oe) return "";
    oe = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      if (t)
        if (
          ((t = function () {
            throw Error();
          }),
          Object.defineProperty(t.prototype, "props", {
            set: function () {
              throw Error();
            },
          }),
          typeof Reflect == "object" && Reflect.construct)
        ) {
          try {
            Reflect.construct(t, []);
          } catch (D) {
            var s = D;
          }
          Reflect.construct(e, [], t);
        } else {
          try {
            t.call();
          } catch (D) {
            s = D;
          }
          e.call(t.prototype);
        }
      else {
        try {
          throw Error();
        } catch (D) {
          s = D;
        }
        e();
      }
    } catch (D) {
      if (D && s && typeof D.stack == "string") {
        for (
          var l = D.stack.split(`
`),
            a = s.stack.split(`
`),
            d = l.length - 1,
            y = a.length - 1;
          1 <= d && 0 <= y && l[d] !== a[y];
        )
          y--;
        for (; 1 <= d && 0 <= y; d--, y--)
          if (l[d] !== a[y]) {
            if (d !== 1 || y !== 1)
              do
                if ((d--, y--, 0 > y || l[d] !== a[y])) {
                  var j =
                    `
` + l[d].replace(" at new ", " at ");
                  return (
                    e.displayName &&
                      j.includes("<anonymous>") &&
                      (j = j.replace("<anonymous>", e.displayName)),
                    j
                  );
                }
              while (1 <= d && 0 <= y);
            break;
          }
      }
    } finally {
      ((oe = !1), (Error.prepareStackTrace = n));
    }
    return (e = e ? e.displayName || e.name : "") ? A(e) : "";
  }
  function pe(e) {
    switch (e.tag) {
      case 5:
        return A(e.type);
      case 16:
        return A("Lazy");
      case 13:
        return A("Suspense");
      case 19:
        return A("SuspenseList");
      case 0:
      case 2:
      case 15:
        return ((e = de(e.type, !1)), e);
      case 11:
        return ((e = de(e.type.render, !1)), e);
      case 1:
        return ((e = de(e.type, !0)), e);
      default:
        return "";
    }
  }
  function me(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case U:
        return "Fragment";
      case E:
        return "Portal";
      case be:
        return "Profiler";
      case se:
        return "StrictMode";
      case V:
        return "Suspense";
      case te:
        return "SuspenseList";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case dt:
          return (e.displayName || "Context") + ".Consumer";
        case Ae:
          return (e._context.displayName || "Context") + ".Provider";
        case Fe:
          var t = e.render;
          return (
            (e = e.displayName),
            e ||
              ((e = t.displayName || t.name || ""),
              (e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")),
            e
          );
        case X:
          return (
            (t = e.displayName || null),
            t !== null ? t : me(e.type) || "Memo"
          );
        case ce:
          ((t = e._payload), (e = e._init));
          try {
            return me(e(t));
          } catch {}
      }
    return null;
  }
  function xe(e) {
    var t = e.type;
    switch (e.tag) {
      case 24:
        return "Cache";
      case 9:
        return (t.displayName || "Context") + ".Consumer";
      case 10:
        return (t._context.displayName || "Context") + ".Provider";
      case 18:
        return "DehydratedFragment";
      case 11:
        return (
          (e = t.render),
          (e = e.displayName || e.name || ""),
          t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")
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
        return me(t);
      case 8:
        return t === se ? "StrictMode" : "Mode";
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
        if (typeof t == "function") return t.displayName || t.name || null;
        if (typeof t == "string") return t;
    }
    return null;
  }
  function ye(e) {
    switch (typeof e) {
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function ke(e) {
    var t = e.type;
    return (
      (e = e.nodeName) &&
      e.toLowerCase() === "input" &&
      (t === "checkbox" || t === "radio")
    );
  }
  function st(e) {
    var t = ke(e) ? "checked" : "value",
      n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t),
      s = "" + e[t];
    if (
      !e.hasOwnProperty(t) &&
      typeof n < "u" &&
      typeof n.get == "function" &&
      typeof n.set == "function"
    ) {
      var l = n.get,
        a = n.set;
      return (
        Object.defineProperty(e, t, {
          configurable: !0,
          get: function () {
            return l.call(this);
          },
          set: function (d) {
            ((s = "" + d), a.call(this, d));
          },
        }),
        Object.defineProperty(e, t, { enumerable: n.enumerable }),
        {
          getValue: function () {
            return s;
          },
          setValue: function (d) {
            s = "" + d;
          },
          stopTracking: function () {
            ((e._valueTracker = null), delete e[t]);
          },
        }
      );
    }
  }
  function qr(e) {
    e._valueTracker || (e._valueTracker = st(e));
  }
  function Ga(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(),
      s = "";
    return (
      e && (s = ke(e) ? (e.checked ? "true" : "false") : e.value),
      (e = s),
      e !== n ? (t.setValue(e), !0) : !1
    );
  }
  function es(e) {
    if (
      ((e = e || (typeof document < "u" ? document : void 0)), typeof e > "u")
    )
      return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function El(e, t) {
    var n = t.checked;
    return G({}, t, {
      defaultChecked: void 0,
      defaultValue: void 0,
      value: void 0,
      checked: n ?? e._wrapperState.initialChecked,
    });
  }
  function Ya(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue,
      s = t.checked != null ? t.checked : t.defaultChecked;
    ((n = ye(t.value != null ? t.value : n)),
      (e._wrapperState = {
        initialChecked: s,
        initialValue: n,
        controlled:
          t.type === "checkbox" || t.type === "radio"
            ? t.checked != null
            : t.value != null,
      }));
  }
  function Ja(e, t) {
    ((t = t.checked), t != null && C(e, "checked", t, !1));
  }
  function Il(e, t) {
    Ja(e, t);
    var n = ye(t.value),
      s = t.type;
    if (n != null)
      s === "number"
        ? ((n === 0 && e.value === "") || e.value != n) && (e.value = "" + n)
        : e.value !== "" + n && (e.value = "" + n);
    else if (s === "submit" || s === "reset") {
      e.removeAttribute("value");
      return;
    }
    (t.hasOwnProperty("value")
      ? Pl(e, t.type, n)
      : t.hasOwnProperty("defaultValue") && Pl(e, t.type, ye(t.defaultValue)),
      t.checked == null &&
        t.defaultChecked != null &&
        (e.defaultChecked = !!t.defaultChecked));
  }
  function Xa(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var s = t.type;
      if (
        !(
          (s !== "submit" && s !== "reset") ||
          (t.value !== void 0 && t.value !== null)
        )
      )
        return;
      ((t = "" + e._wrapperState.initialValue),
        n || t === e.value || (e.value = t),
        (e.defaultValue = t));
    }
    ((n = e.name),
      n !== "" && (e.name = ""),
      (e.defaultChecked = !!e._wrapperState.initialChecked),
      n !== "" && (e.name = n));
  }
  function Pl(e, t, n) {
    (t !== "number" || es(e.ownerDocument) !== e) &&
      (n == null
        ? (e.defaultValue = "" + e._wrapperState.initialValue)
        : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
  }
  var ar = Array.isArray;
  function _n(e, t, n, s) {
    if (((e = e.options), t)) {
      t = {};
      for (var l = 0; l < n.length; l++) t["$" + n[l]] = !0;
      for (n = 0; n < e.length; n++)
        ((l = t.hasOwnProperty("$" + e[n].value)),
          e[n].selected !== l && (e[n].selected = l),
          l && s && (e[n].defaultSelected = !0));
    } else {
      for (n = "" + ye(n), t = null, l = 0; l < e.length; l++) {
        if (e[l].value === n) {
          ((e[l].selected = !0), s && (e[l].defaultSelected = !0));
          return;
        }
        t !== null || e[l].disabled || (t = e[l]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function _l(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(u(91));
    return G({}, t, {
      value: void 0,
      defaultValue: void 0,
      children: "" + e._wrapperState.initialValue,
    });
  }
  function Za(e, t) {
    var n = t.value;
    if (n == null) {
      if (((n = t.children), (t = t.defaultValue), n != null)) {
        if (t != null) throw Error(u(92));
        if (ar(n)) {
          if (1 < n.length) throw Error(u(93));
          n = n[0];
        }
        t = n;
      }
      (t == null && (t = ""), (n = t));
    }
    e._wrapperState = { initialValue: ye(n) };
  }
  function qa(e, t) {
    var n = ye(t.value),
      s = ye(t.defaultValue);
    (n != null &&
      ((n = "" + n),
      n !== e.value && (e.value = n),
      t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)),
      s != null && (e.defaultValue = "" + s));
  }
  function eo(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue &&
      t !== "" &&
      t !== null &&
      (e.value = t);
  }
  function to(e) {
    switch (e) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function $l(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml"
      ? to(t)
      : e === "http://www.w3.org/2000/svg" && t === "foreignObject"
        ? "http://www.w3.org/1999/xhtml"
        : e;
  }
  var ts,
    no = (function (e) {
      return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction
        ? function (t, n, s, l) {
            MSApp.execUnsafeLocalFunction(function () {
              return e(t, n, s, l);
            });
          }
        : e;
    })(function (e, t) {
      if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e)
        e.innerHTML = t;
      else {
        for (
          ts = ts || document.createElement("div"),
            ts.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>",
            t = ts.firstChild;
          e.firstChild;
        )
          e.removeChild(e.firstChild);
        for (; t.firstChild; ) e.appendChild(t.firstChild);
      }
    });
  function or(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var ur = {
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
    Od = ["Webkit", "ms", "Moz", "O"];
  Object.keys(ur).forEach(function (e) {
    Od.forEach(function (t) {
      ((t = t + e.charAt(0).toUpperCase() + e.substring(1)), (ur[t] = ur[e]));
    });
  });
  function ro(e, t, n) {
    return t == null || typeof t == "boolean" || t === ""
      ? ""
      : n || typeof t != "number" || t === 0 || (ur.hasOwnProperty(e) && ur[e])
        ? ("" + t).trim()
        : t + "px";
  }
  function so(e, t) {
    e = e.style;
    for (var n in t)
      if (t.hasOwnProperty(n)) {
        var s = n.indexOf("--") === 0,
          l = ro(n, t[n], s);
        (n === "float" && (n = "cssFloat"),
          s ? e.setProperty(n, l) : (e[n] = l));
      }
  }
  var Md = G(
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
    },
  );
  function bl(e, t) {
    if (t) {
      if (Md[e] && (t.children != null || t.dangerouslySetInnerHTML != null))
        throw Error(u(137, e));
      if (t.dangerouslySetInnerHTML != null) {
        if (t.children != null) throw Error(u(60));
        if (
          typeof t.dangerouslySetInnerHTML != "object" ||
          !("__html" in t.dangerouslySetInnerHTML)
        )
          throw Error(u(61));
      }
      if (t.style != null && typeof t.style != "object") throw Error(u(62));
    }
  }
  function Tl(e, t) {
    if (e.indexOf("-") === -1) return typeof t.is == "string";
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
  var Dl = null;
  function Ll(e) {
    return (
      (e = e.target || e.srcElement || window),
      e.correspondingUseElement && (e = e.correspondingUseElement),
      e.nodeType === 3 ? e.parentNode : e
    );
  }
  var Rl = null,
    $n = null,
    bn = null;
  function lo(e) {
    if ((e = br(e))) {
      if (typeof Rl != "function") throw Error(u(280));
      var t = e.stateNode;
      t && ((t = Ss(t)), Rl(e.stateNode, e.type, t));
    }
  }
  function io(e) {
    $n ? (bn ? bn.push(e) : (bn = [e])) : ($n = e);
  }
  function ao() {
    if ($n) {
      var e = $n,
        t = bn;
      if (((bn = $n = null), lo(e), t)) for (e = 0; e < t.length; e++) lo(t[e]);
    }
  }
  function oo(e, t) {
    return e(t);
  }
  function uo() {}
  var Ol = !1;
  function co(e, t, n) {
    if (Ol) return e(t, n);
    Ol = !0;
    try {
      return oo(e, t, n);
    } finally {
      ((Ol = !1), ($n !== null || bn !== null) && (uo(), ao()));
    }
  }
  function cr(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var s = Ss(n);
    if (s === null) return null;
    n = s[t];
    e: switch (t) {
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
        ((s = !s.disabled) ||
          ((e = e.type),
          (s = !(
            e === "button" ||
            e === "input" ||
            e === "select" ||
            e === "textarea"
          ))),
          (e = !s));
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (n && typeof n != "function") throw Error(u(231, t, typeof n));
    return n;
  }
  var Ml = !1;
  if (h)
    try {
      var dr = {};
      (Object.defineProperty(dr, "passive", {
        get: function () {
          Ml = !0;
        },
      }),
        window.addEventListener("test", dr, dr),
        window.removeEventListener("test", dr, dr));
    } catch {
      Ml = !1;
    }
  function Ad(e, t, n, s, l, a, d, y, j) {
    var D = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, D);
    } catch (F) {
      this.onError(F);
    }
  }
  var fr = !1,
    ns = null,
    rs = !1,
    Al = null,
    Fd = {
      onError: function (e) {
        ((fr = !0), (ns = e));
      },
    };
  function zd(e, t, n, s, l, a, d, y, j) {
    ((fr = !1), (ns = null), Ad.apply(Fd, arguments));
  }
  function Bd(e, t, n, s, l, a, d, y, j) {
    if ((zd.apply(this, arguments), fr)) {
      if (fr) {
        var D = ns;
        ((fr = !1), (ns = null));
      } else throw Error(u(198));
      rs || ((rs = !0), (Al = D));
    }
  }
  function mn(e) {
    var t = e,
      n = e;
    if (e.alternate) for (; t.return; ) t = t.return;
    else {
      e = t;
      do ((t = e), t.flags & 4098 && (n = t.return), (e = t.return));
      while (e);
    }
    return t.tag === 3 ? n : null;
  }
  function fo(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (
        (t === null && ((e = e.alternate), e !== null && (t = e.memoizedState)),
        t !== null)
      )
        return t.dehydrated;
    }
    return null;
  }
  function po(e) {
    if (mn(e) !== e) throw Error(u(188));
  }
  function Ud(e) {
    var t = e.alternate;
    if (!t) {
      if (((t = mn(e)), t === null)) throw Error(u(188));
      return t !== e ? null : e;
    }
    for (var n = e, s = t; ; ) {
      var l = n.return;
      if (l === null) break;
      var a = l.alternate;
      if (a === null) {
        if (((s = l.return), s !== null)) {
          n = s;
          continue;
        }
        break;
      }
      if (l.child === a.child) {
        for (a = l.child; a; ) {
          if (a === n) return (po(l), e);
          if (a === s) return (po(l), t);
          a = a.sibling;
        }
        throw Error(u(188));
      }
      if (n.return !== s.return) ((n = l), (s = a));
      else {
        for (var d = !1, y = l.child; y; ) {
          if (y === n) {
            ((d = !0), (n = l), (s = a));
            break;
          }
          if (y === s) {
            ((d = !0), (s = l), (n = a));
            break;
          }
          y = y.sibling;
        }
        if (!d) {
          for (y = a.child; y; ) {
            if (y === n) {
              ((d = !0), (n = a), (s = l));
              break;
            }
            if (y === s) {
              ((d = !0), (s = a), (n = l));
              break;
            }
            y = y.sibling;
          }
          if (!d) throw Error(u(189));
        }
      }
      if (n.alternate !== s) throw Error(u(190));
    }
    if (n.tag !== 3) throw Error(u(188));
    return n.stateNode.current === n ? e : t;
  }
  function mo(e) {
    return ((e = Ud(e)), e !== null ? ho(e) : null);
  }
  function ho(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = ho(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var go = o.unstable_scheduleCallback,
    yo = o.unstable_cancelCallback,
    Vd = o.unstable_shouldYield,
    Wd = o.unstable_requestPaint,
    Pe = o.unstable_now,
    Hd = o.unstable_getCurrentPriorityLevel,
    Fl = o.unstable_ImmediatePriority,
    vo = o.unstable_UserBlockingPriority,
    ss = o.unstable_NormalPriority,
    Qd = o.unstable_LowPriority,
    xo = o.unstable_IdlePriority,
    ls = null,
    $t = null;
  function Kd(e) {
    if ($t && typeof $t.onCommitFiberRoot == "function")
      try {
        $t.onCommitFiberRoot(ls, e, void 0, (e.current.flags & 128) === 128);
      } catch {}
  }
  var Nt = Math.clz32 ? Math.clz32 : Jd,
    Gd = Math.log,
    Yd = Math.LN2;
  function Jd(e) {
    return ((e >>>= 0), e === 0 ? 32 : (31 - ((Gd(e) / Yd) | 0)) | 0);
  }
  var is = 64,
    as = 4194304;
  function pr(e) {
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
        return e & 4194240;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return e & 130023424;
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
  function os(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var s = 0,
      l = e.suspendedLanes,
      a = e.pingedLanes,
      d = n & 268435455;
    if (d !== 0) {
      var y = d & ~l;
      y !== 0 ? (s = pr(y)) : ((a &= d), a !== 0 && (s = pr(a)));
    } else ((d = n & ~l), d !== 0 ? (s = pr(d)) : a !== 0 && (s = pr(a)));
    if (s === 0) return 0;
    if (
      t !== 0 &&
      t !== s &&
      !(t & l) &&
      ((l = s & -s), (a = t & -t), l >= a || (l === 16 && (a & 4194240) !== 0))
    )
      return t;
    if ((s & 4 && (s |= n & 16), (t = e.entangledLanes), t !== 0))
      for (e = e.entanglements, t &= s; 0 < t; )
        ((n = 31 - Nt(t)), (l = 1 << n), (s |= e[n]), (t &= ~l));
    return s;
  }
  function Xd(e, t) {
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
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return -1;
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function Zd(e, t) {
    for (
      var n = e.suspendedLanes,
        s = e.pingedLanes,
        l = e.expirationTimes,
        a = e.pendingLanes;
      0 < a;
    ) {
      var d = 31 - Nt(a),
        y = 1 << d,
        j = l[d];
      (j === -1
        ? (!(y & n) || y & s) && (l[d] = Xd(y, t))
        : j <= t && (e.expiredLanes |= y),
        (a &= ~y));
    }
  }
  function zl(e) {
    return (
      (e = e.pendingLanes & -1073741825),
      e !== 0 ? e : e & 1073741824 ? 1073741824 : 0
    );
  }
  function jo() {
    var e = is;
    return ((is <<= 1), !(is & 4194240) && (is = 64), e);
  }
  function Bl(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function mr(e, t, n) {
    ((e.pendingLanes |= t),
      t !== 536870912 && ((e.suspendedLanes = 0), (e.pingedLanes = 0)),
      (e = e.eventTimes),
      (t = 31 - Nt(t)),
      (e[t] = n));
  }
  function qd(e, t) {
    var n = e.pendingLanes & ~t;
    ((e.pendingLanes = t),
      (e.suspendedLanes = 0),
      (e.pingedLanes = 0),
      (e.expiredLanes &= t),
      (e.mutableReadLanes &= t),
      (e.entangledLanes &= t),
      (t = e.entanglements));
    var s = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
      var l = 31 - Nt(n),
        a = 1 << l;
      ((t[l] = 0), (s[l] = -1), (e[l] = -1), (n &= ~a));
    }
  }
  function Ul(e, t) {
    var n = (e.entangledLanes |= t);
    for (e = e.entanglements; n; ) {
      var s = 31 - Nt(n),
        l = 1 << s;
      ((l & t) | (e[s] & t) && (e[s] |= t), (n &= ~l));
    }
  }
  var ve = 0;
  function No(e) {
    return (
      (e &= -e),
      1 < e ? (4 < e ? (e & 268435455 ? 16 : 536870912) : 4) : 1
    );
  }
  var wo,
    Vl,
    ko,
    So,
    Co,
    Wl = !1,
    us = [],
    Kt = null,
    Gt = null,
    Yt = null,
    hr = new Map(),
    gr = new Map(),
    Jt = [],
    ef =
      "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(
        " ",
      );
  function Eo(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Kt = null;
        break;
      case "dragenter":
      case "dragleave":
        Gt = null;
        break;
      case "mouseover":
      case "mouseout":
        Yt = null;
        break;
      case "pointerover":
      case "pointerout":
        hr.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        gr.delete(t.pointerId);
    }
  }
  function yr(e, t, n, s, l, a) {
    return e === null || e.nativeEvent !== a
      ? ((e = {
          blockedOn: t,
          domEventName: n,
          eventSystemFlags: s,
          nativeEvent: a,
          targetContainers: [l],
        }),
        t !== null && ((t = br(t)), t !== null && Vl(t)),
        e)
      : ((e.eventSystemFlags |= s),
        (t = e.targetContainers),
        l !== null && t.indexOf(l) === -1 && t.push(l),
        e);
  }
  function tf(e, t, n, s, l) {
    switch (t) {
      case "focusin":
        return ((Kt = yr(Kt, e, t, n, s, l)), !0);
      case "dragenter":
        return ((Gt = yr(Gt, e, t, n, s, l)), !0);
      case "mouseover":
        return ((Yt = yr(Yt, e, t, n, s, l)), !0);
      case "pointerover":
        var a = l.pointerId;
        return (hr.set(a, yr(hr.get(a) || null, e, t, n, s, l)), !0);
      case "gotpointercapture":
        return (
          (a = l.pointerId),
          gr.set(a, yr(gr.get(a) || null, e, t, n, s, l)),
          !0
        );
    }
    return !1;
  }
  function Io(e) {
    var t = hn(e.target);
    if (t !== null) {
      var n = mn(t);
      if (n !== null) {
        if (((t = n.tag), t === 13)) {
          if (((t = fo(n)), t !== null)) {
            ((e.blockedOn = t),
              Co(e.priority, function () {
                ko(n);
              }));
            return;
          }
        } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function cs(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = Ql(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var s = new n.constructor(n.type, n);
        ((Dl = s), n.target.dispatchEvent(s), (Dl = null));
      } else return ((t = br(n)), t !== null && Vl(t), (e.blockedOn = n), !1);
      t.shift();
    }
    return !0;
  }
  function Po(e, t, n) {
    cs(e) && n.delete(t);
  }
  function nf() {
    ((Wl = !1),
      Kt !== null && cs(Kt) && (Kt = null),
      Gt !== null && cs(Gt) && (Gt = null),
      Yt !== null && cs(Yt) && (Yt = null),
      hr.forEach(Po),
      gr.forEach(Po));
  }
  function vr(e, t) {
    e.blockedOn === t &&
      ((e.blockedOn = null),
      Wl ||
        ((Wl = !0),
        o.unstable_scheduleCallback(o.unstable_NormalPriority, nf)));
  }
  function xr(e) {
    function t(l) {
      return vr(l, e);
    }
    if (0 < us.length) {
      vr(us[0], e);
      for (var n = 1; n < us.length; n++) {
        var s = us[n];
        s.blockedOn === e && (s.blockedOn = null);
      }
    }
    for (
      Kt !== null && vr(Kt, e),
        Gt !== null && vr(Gt, e),
        Yt !== null && vr(Yt, e),
        hr.forEach(t),
        gr.forEach(t),
        n = 0;
      n < Jt.length;
      n++
    )
      ((s = Jt[n]), s.blockedOn === e && (s.blockedOn = null));
    for (; 0 < Jt.length && ((n = Jt[0]), n.blockedOn === null); )
      (Io(n), n.blockedOn === null && Jt.shift());
  }
  var Tn = R.ReactCurrentBatchConfig,
    ds = !0;
  function rf(e, t, n, s) {
    var l = ve,
      a = Tn.transition;
    Tn.transition = null;
    try {
      ((ve = 1), Hl(e, t, n, s));
    } finally {
      ((ve = l), (Tn.transition = a));
    }
  }
  function sf(e, t, n, s) {
    var l = ve,
      a = Tn.transition;
    Tn.transition = null;
    try {
      ((ve = 4), Hl(e, t, n, s));
    } finally {
      ((ve = l), (Tn.transition = a));
    }
  }
  function Hl(e, t, n, s) {
    if (ds) {
      var l = Ql(e, t, n, s);
      if (l === null) (ui(e, t, s, fs, n), Eo(e, s));
      else if (tf(l, e, t, n, s)) s.stopPropagation();
      else if ((Eo(e, s), t & 4 && -1 < ef.indexOf(e))) {
        for (; l !== null; ) {
          var a = br(l);
          if (
            (a !== null && wo(a),
            (a = Ql(e, t, n, s)),
            a === null && ui(e, t, s, fs, n),
            a === l)
          )
            break;
          l = a;
        }
        l !== null && s.stopPropagation();
      } else ui(e, t, s, null, n);
    }
  }
  var fs = null;
  function Ql(e, t, n, s) {
    if (((fs = null), (e = Ll(s)), (e = hn(e)), e !== null))
      if (((t = mn(e)), t === null)) e = null;
      else if (((n = t.tag), n === 13)) {
        if (((e = fo(t)), e !== null)) return e;
        e = null;
      } else if (n === 3) {
        if (t.stateNode.current.memoizedState.isDehydrated)
          return t.tag === 3 ? t.stateNode.containerInfo : null;
        e = null;
      } else t !== e && (e = null);
    return ((fs = e), null);
  }
  function _o(e) {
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
        switch (Hd()) {
          case Fl:
            return 1;
          case vo:
            return 4;
          case ss:
          case Qd:
            return 16;
          case xo:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var Xt = null,
    Kl = null,
    ps = null;
  function $o() {
    if (ps) return ps;
    var e,
      t = Kl,
      n = t.length,
      s,
      l = "value" in Xt ? Xt.value : Xt.textContent,
      a = l.length;
    for (e = 0; e < n && t[e] === l[e]; e++);
    var d = n - e;
    for (s = 1; s <= d && t[n - s] === l[a - s]; s++);
    return (ps = l.slice(e, 1 < s ? 1 - s : void 0));
  }
  function ms(e) {
    var t = e.keyCode;
    return (
      "charCode" in e
        ? ((e = e.charCode), e === 0 && t === 13 && (e = 13))
        : (e = t),
      e === 10 && (e = 13),
      32 <= e || e === 13 ? e : 0
    );
  }
  function hs() {
    return !0;
  }
  function bo() {
    return !1;
  }
  function lt(e) {
    function t(n, s, l, a, d) {
      ((this._reactName = n),
        (this._targetInst = l),
        (this.type = s),
        (this.nativeEvent = a),
        (this.target = d),
        (this.currentTarget = null));
      for (var y in e)
        e.hasOwnProperty(y) && ((n = e[y]), (this[y] = n ? n(a) : a[y]));
      return (
        (this.isDefaultPrevented = (
          a.defaultPrevented != null ? a.defaultPrevented : a.returnValue === !1
        )
          ? hs
          : bo),
        (this.isPropagationStopped = bo),
        this
      );
    }
    return (
      G(t.prototype, {
        preventDefault: function () {
          this.defaultPrevented = !0;
          var n = this.nativeEvent;
          n &&
            (n.preventDefault
              ? n.preventDefault()
              : typeof n.returnValue != "unknown" && (n.returnValue = !1),
            (this.isDefaultPrevented = hs));
        },
        stopPropagation: function () {
          var n = this.nativeEvent;
          n &&
            (n.stopPropagation
              ? n.stopPropagation()
              : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0),
            (this.isPropagationStopped = hs));
        },
        persist: function () {},
        isPersistent: hs,
      }),
      t
    );
  }
  var Dn = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function (e) {
        return e.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0,
    },
    Gl = lt(Dn),
    jr = G({}, Dn, { view: 0, detail: 0 }),
    lf = lt(jr),
    Yl,
    Jl,
    Nr,
    gs = G({}, jr, {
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
      getModifierState: Zl,
      button: 0,
      buttons: 0,
      relatedTarget: function (e) {
        return e.relatedTarget === void 0
          ? e.fromElement === e.srcElement
            ? e.toElement
            : e.fromElement
          : e.relatedTarget;
      },
      movementX: function (e) {
        return "movementX" in e
          ? e.movementX
          : (e !== Nr &&
              (Nr && e.type === "mousemove"
                ? ((Yl = e.screenX - Nr.screenX), (Jl = e.screenY - Nr.screenY))
                : (Jl = Yl = 0),
              (Nr = e)),
            Yl);
      },
      movementY: function (e) {
        return "movementY" in e ? e.movementY : Jl;
      },
    }),
    To = lt(gs),
    af = G({}, gs, { dataTransfer: 0 }),
    of = lt(af),
    uf = G({}, jr, { relatedTarget: 0 }),
    Xl = lt(uf),
    cf = G({}, Dn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
    df = lt(cf),
    ff = G({}, Dn, {
      clipboardData: function (e) {
        return "clipboardData" in e ? e.clipboardData : window.clipboardData;
      },
    }),
    pf = lt(ff),
    mf = G({}, Dn, { data: 0 }),
    Do = lt(mf),
    hf = {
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
    gf = {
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
    yf = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey",
    };
  function vf(e) {
    var t = this.nativeEvent;
    return t.getModifierState
      ? t.getModifierState(e)
      : (e = yf[e])
        ? !!t[e]
        : !1;
  }
  function Zl() {
    return vf;
  }
  var xf = G({}, jr, {
      key: function (e) {
        if (e.key) {
          var t = hf[e.key] || e.key;
          if (t !== "Unidentified") return t;
        }
        return e.type === "keypress"
          ? ((e = ms(e)), e === 13 ? "Enter" : String.fromCharCode(e))
          : e.type === "keydown" || e.type === "keyup"
            ? gf[e.keyCode] || "Unidentified"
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
      getModifierState: Zl,
      charCode: function (e) {
        return e.type === "keypress" ? ms(e) : 0;
      },
      keyCode: function (e) {
        return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
      },
      which: function (e) {
        return e.type === "keypress"
          ? ms(e)
          : e.type === "keydown" || e.type === "keyup"
            ? e.keyCode
            : 0;
      },
    }),
    jf = lt(xf),
    Nf = G({}, gs, {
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
    }),
    Lo = lt(Nf),
    wf = G({}, jr, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: Zl,
    }),
    kf = lt(wf),
    Sf = G({}, Dn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
    Cf = lt(Sf),
    Ef = G({}, gs, {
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
    }),
    If = lt(Ef),
    Pf = [9, 13, 27, 32],
    ql = h && "CompositionEvent" in window,
    wr = null;
  h && "documentMode" in document && (wr = document.documentMode);
  var _f = h && "TextEvent" in window && !wr,
    Ro = h && (!ql || (wr && 8 < wr && 11 >= wr)),
    Oo = " ",
    Mo = !1;
  function Ao(e, t) {
    switch (e) {
      case "keyup":
        return Pf.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function Fo(e) {
    return (
      (e = e.detail),
      typeof e == "object" && "data" in e ? e.data : null
    );
  }
  var Ln = !1;
  function $f(e, t) {
    switch (e) {
      case "compositionend":
        return Fo(t);
      case "keypress":
        return t.which !== 32 ? null : ((Mo = !0), Oo);
      case "textInput":
        return ((e = t.data), e === Oo && Mo ? null : e);
      default:
        return null;
    }
  }
  function bf(e, t) {
    if (Ln)
      return e === "compositionend" || (!ql && Ao(e, t))
        ? ((e = $o()), (ps = Kl = Xt = null), (Ln = !1), e)
        : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || (t.ctrlKey && t.altKey)) {
          if (t.char && 1 < t.char.length) return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return Ro && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Tf = {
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
  function zo(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Tf[e.type] : t === "textarea";
  }
  function Bo(e, t, n, s) {
    (io(s),
      (t = Ns(t, "onChange")),
      0 < t.length &&
        ((n = new Gl("onChange", "change", null, n, s)),
        e.push({ event: n, listeners: t })));
  }
  var kr = null,
    Sr = null;
  function Df(e) {
    lu(e, 0);
  }
  function ys(e) {
    var t = Fn(e);
    if (Ga(t)) return e;
  }
  function Lf(e, t) {
    if (e === "change") return t;
  }
  var Uo = !1;
  if (h) {
    var ei;
    if (h) {
      var ti = "oninput" in document;
      if (!ti) {
        var Vo = document.createElement("div");
        (Vo.setAttribute("oninput", "return;"),
          (ti = typeof Vo.oninput == "function"));
      }
      ei = ti;
    } else ei = !1;
    Uo = ei && (!document.documentMode || 9 < document.documentMode);
  }
  function Wo() {
    kr && (kr.detachEvent("onpropertychange", Ho), (Sr = kr = null));
  }
  function Ho(e) {
    if (e.propertyName === "value" && ys(Sr)) {
      var t = [];
      (Bo(t, Sr, e, Ll(e)), co(Df, t));
    }
  }
  function Rf(e, t, n) {
    e === "focusin"
      ? (Wo(), (kr = t), (Sr = n), kr.attachEvent("onpropertychange", Ho))
      : e === "focusout" && Wo();
  }
  function Of(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return ys(Sr);
  }
  function Mf(e, t) {
    if (e === "click") return ys(t);
  }
  function Af(e, t) {
    if (e === "input" || e === "change") return ys(t);
  }
  function Ff(e, t) {
    return (e === t && (e !== 0 || 1 / e === 1 / t)) || (e !== e && t !== t);
  }
  var wt = typeof Object.is == "function" ? Object.is : Ff;
  function Cr(e, t) {
    if (wt(e, t)) return !0;
    if (
      typeof e != "object" ||
      e === null ||
      typeof t != "object" ||
      t === null
    )
      return !1;
    var n = Object.keys(e),
      s = Object.keys(t);
    if (n.length !== s.length) return !1;
    for (s = 0; s < n.length; s++) {
      var l = n[s];
      if (!v.call(t, l) || !wt(e[l], t[l])) return !1;
    }
    return !0;
  }
  function Qo(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Ko(e, t) {
    var n = Qo(e);
    e = 0;
    for (var s; n; ) {
      if (n.nodeType === 3) {
        if (((s = e + n.textContent.length), e <= t && s >= t))
          return { node: n, offset: t - e };
        e = s;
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
      n = Qo(n);
    }
  }
  function Go(e, t) {
    return e && t
      ? e === t
        ? !0
        : e && e.nodeType === 3
          ? !1
          : t && t.nodeType === 3
            ? Go(e, t.parentNode)
            : "contains" in e
              ? e.contains(t)
              : e.compareDocumentPosition
                ? !!(e.compareDocumentPosition(t) & 16)
                : !1
      : !1;
  }
  function Yo() {
    for (var e = window, t = es(); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = es(e.document);
    }
    return t;
  }
  function ni(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return (
      t &&
      ((t === "input" &&
        (e.type === "text" ||
          e.type === "search" ||
          e.type === "tel" ||
          e.type === "url" ||
          e.type === "password")) ||
        t === "textarea" ||
        e.contentEditable === "true")
    );
  }
  function zf(e) {
    var t = Yo(),
      n = e.focusedElem,
      s = e.selectionRange;
    if (
      t !== n &&
      n &&
      n.ownerDocument &&
      Go(n.ownerDocument.documentElement, n)
    ) {
      if (s !== null && ni(n)) {
        if (
          ((t = s.start),
          (e = s.end),
          e === void 0 && (e = t),
          "selectionStart" in n)
        )
          ((n.selectionStart = t),
            (n.selectionEnd = Math.min(e, n.value.length)));
        else if (
          ((e = ((t = n.ownerDocument || document) && t.defaultView) || window),
          e.getSelection)
        ) {
          e = e.getSelection();
          var l = n.textContent.length,
            a = Math.min(s.start, l);
          ((s = s.end === void 0 ? a : Math.min(s.end, l)),
            !e.extend && a > s && ((l = s), (s = a), (a = l)),
            (l = Ko(n, a)));
          var d = Ko(n, s);
          l &&
            d &&
            (e.rangeCount !== 1 ||
              e.anchorNode !== l.node ||
              e.anchorOffset !== l.offset ||
              e.focusNode !== d.node ||
              e.focusOffset !== d.offset) &&
            ((t = t.createRange()),
            t.setStart(l.node, l.offset),
            e.removeAllRanges(),
            a > s
              ? (e.addRange(t), e.extend(d.node, d.offset))
              : (t.setEnd(d.node, d.offset), e.addRange(t)));
        }
      }
      for (t = [], e = n; (e = e.parentNode); )
        e.nodeType === 1 &&
          t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++)
        ((e = t[n]),
          (e.element.scrollLeft = e.left),
          (e.element.scrollTop = e.top));
    }
  }
  var Bf = h && "documentMode" in document && 11 >= document.documentMode,
    Rn = null,
    ri = null,
    Er = null,
    si = !1;
  function Jo(e, t, n) {
    var s =
      n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    si ||
      Rn == null ||
      Rn !== es(s) ||
      ((s = Rn),
      "selectionStart" in s && ni(s)
        ? (s = { start: s.selectionStart, end: s.selectionEnd })
        : ((s = (
            (s.ownerDocument && s.ownerDocument.defaultView) ||
            window
          ).getSelection()),
          (s = {
            anchorNode: s.anchorNode,
            anchorOffset: s.anchorOffset,
            focusNode: s.focusNode,
            focusOffset: s.focusOffset,
          })),
      (Er && Cr(Er, s)) ||
        ((Er = s),
        (s = Ns(ri, "onSelect")),
        0 < s.length &&
          ((t = new Gl("onSelect", "select", null, t, n)),
          e.push({ event: t, listeners: s }),
          (t.target = Rn))));
  }
  function vs(e, t) {
    var n = {};
    return (
      (n[e.toLowerCase()] = t.toLowerCase()),
      (n["Webkit" + e] = "webkit" + t),
      (n["Moz" + e] = "moz" + t),
      n
    );
  }
  var On = {
      animationend: vs("Animation", "AnimationEnd"),
      animationiteration: vs("Animation", "AnimationIteration"),
      animationstart: vs("Animation", "AnimationStart"),
      transitionend: vs("Transition", "TransitionEnd"),
    },
    li = {},
    Xo = {};
  h &&
    ((Xo = document.createElement("div").style),
    "AnimationEvent" in window ||
      (delete On.animationend.animation,
      delete On.animationiteration.animation,
      delete On.animationstart.animation),
    "TransitionEvent" in window || delete On.transitionend.transition);
  function xs(e) {
    if (li[e]) return li[e];
    if (!On[e]) return e;
    var t = On[e],
      n;
    for (n in t) if (t.hasOwnProperty(n) && n in Xo) return (li[e] = t[n]);
    return e;
  }
  var Zo = xs("animationend"),
    qo = xs("animationiteration"),
    eu = xs("animationstart"),
    tu = xs("transitionend"),
    nu = new Map(),
    ru =
      "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
        " ",
      );
  function Zt(e, t) {
    (nu.set(e, t), p(t, [e]));
  }
  for (var ii = 0; ii < ru.length; ii++) {
    var ai = ru[ii],
      Uf = ai.toLowerCase(),
      Vf = ai[0].toUpperCase() + ai.slice(1);
    Zt(Uf, "on" + Vf);
  }
  (Zt(Zo, "onAnimationEnd"),
    Zt(qo, "onAnimationIteration"),
    Zt(eu, "onAnimationStart"),
    Zt("dblclick", "onDoubleClick"),
    Zt("focusin", "onFocus"),
    Zt("focusout", "onBlur"),
    Zt(tu, "onTransitionEnd"),
    m("onMouseEnter", ["mouseout", "mouseover"]),
    m("onMouseLeave", ["mouseout", "mouseover"]),
    m("onPointerEnter", ["pointerout", "pointerover"]),
    m("onPointerLeave", ["pointerout", "pointerover"]),
    p(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(
        " ",
      ),
    ),
    p(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " ",
      ),
    ),
    p("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
    p(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" "),
    ),
    p(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" "),
    ),
    p(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
    ));
  var Ir =
      "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
        " ",
      ),
    Wf = new Set(
      "cancel close invalid load scroll toggle".split(" ").concat(Ir),
    );
  function su(e, t, n) {
    var s = e.type || "unknown-event";
    ((e.currentTarget = n), Bd(s, t, void 0, e), (e.currentTarget = null));
  }
  function lu(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var s = e[n],
        l = s.event;
      s = s.listeners;
      e: {
        var a = void 0;
        if (t)
          for (var d = s.length - 1; 0 <= d; d--) {
            var y = s[d],
              j = y.instance,
              D = y.currentTarget;
            if (((y = y.listener), j !== a && l.isPropagationStopped()))
              break e;
            (su(l, y, D), (a = j));
          }
        else
          for (d = 0; d < s.length; d++) {
            if (
              ((y = s[d]),
              (j = y.instance),
              (D = y.currentTarget),
              (y = y.listener),
              j !== a && l.isPropagationStopped())
            )
              break e;
            (su(l, y, D), (a = j));
          }
      }
    }
    if (rs) throw ((e = Al), (rs = !1), (Al = null), e);
  }
  function Ne(e, t) {
    var n = t[hi];
    n === void 0 && (n = t[hi] = new Set());
    var s = e + "__bubble";
    n.has(s) || (iu(t, e, 2, !1), n.add(s));
  }
  function oi(e, t, n) {
    var s = 0;
    (t && (s |= 4), iu(n, e, s, t));
  }
  var js = "_reactListening" + Math.random().toString(36).slice(2);
  function Pr(e) {
    if (!e[js]) {
      ((e[js] = !0),
        c.forEach(function (n) {
          n !== "selectionchange" && (Wf.has(n) || oi(n, !1, e), oi(n, !0, e));
        }));
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[js] || ((t[js] = !0), oi("selectionchange", !1, t));
    }
  }
  function iu(e, t, n, s) {
    switch (_o(t)) {
      case 1:
        var l = rf;
        break;
      case 4:
        l = sf;
        break;
      default:
        l = Hl;
    }
    ((n = l.bind(null, t, n, e)),
      (l = void 0),
      !Ml ||
        (t !== "touchstart" && t !== "touchmove" && t !== "wheel") ||
        (l = !0),
      s
        ? l !== void 0
          ? e.addEventListener(t, n, { capture: !0, passive: l })
          : e.addEventListener(t, n, !0)
        : l !== void 0
          ? e.addEventListener(t, n, { passive: l })
          : e.addEventListener(t, n, !1));
  }
  function ui(e, t, n, s, l) {
    var a = s;
    if (!(t & 1) && !(t & 2) && s !== null)
      e: for (;;) {
        if (s === null) return;
        var d = s.tag;
        if (d === 3 || d === 4) {
          var y = s.stateNode.containerInfo;
          if (y === l || (y.nodeType === 8 && y.parentNode === l)) break;
          if (d === 4)
            for (d = s.return; d !== null; ) {
              var j = d.tag;
              if (
                (j === 3 || j === 4) &&
                ((j = d.stateNode.containerInfo),
                j === l || (j.nodeType === 8 && j.parentNode === l))
              )
                return;
              d = d.return;
            }
          for (; y !== null; ) {
            if (((d = hn(y)), d === null)) return;
            if (((j = d.tag), j === 5 || j === 6)) {
              s = a = d;
              continue e;
            }
            y = y.parentNode;
          }
        }
        s = s.return;
      }
    co(function () {
      var D = a,
        F = Ll(n),
        z = [];
      e: {
        var M = nu.get(e);
        if (M !== void 0) {
          var Y = Gl,
            Z = e;
          switch (e) {
            case "keypress":
              if (ms(n) === 0) break e;
            case "keydown":
            case "keyup":
              Y = jf;
              break;
            case "focusin":
              ((Z = "focus"), (Y = Xl));
              break;
            case "focusout":
              ((Z = "blur"), (Y = Xl));
              break;
            case "beforeblur":
            case "afterblur":
              Y = Xl;
              break;
            case "click":
              if (n.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              Y = To;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              Y = of;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              Y = kf;
              break;
            case Zo:
            case qo:
            case eu:
              Y = df;
              break;
            case tu:
              Y = Cf;
              break;
            case "scroll":
              Y = lf;
              break;
            case "wheel":
              Y = If;
              break;
            case "copy":
            case "cut":
            case "paste":
              Y = pf;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              Y = Lo;
          }
          var q = (t & 4) !== 0,
            _e = !q && e === "scroll",
            _ = q ? (M !== null ? M + "Capture" : null) : M;
          q = [];
          for (var S = D, $; S !== null; ) {
            $ = S;
            var H = $.stateNode;
            if (
              ($.tag === 5 &&
                H !== null &&
                (($ = H),
                _ !== null &&
                  ((H = cr(S, _)), H != null && q.push(_r(S, H, $)))),
              _e)
            )
              break;
            S = S.return;
          }
          0 < q.length &&
            ((M = new Y(M, Z, null, n, F)), z.push({ event: M, listeners: q }));
        }
      }
      if (!(t & 7)) {
        e: {
          if (
            ((M = e === "mouseover" || e === "pointerover"),
            (Y = e === "mouseout" || e === "pointerout"),
            M &&
              n !== Dl &&
              (Z = n.relatedTarget || n.fromElement) &&
              (hn(Z) || Z[Mt]))
          )
            break e;
          if (
            (Y || M) &&
            ((M =
              F.window === F
                ? F
                : (M = F.ownerDocument)
                  ? M.defaultView || M.parentWindow
                  : window),
            Y
              ? ((Z = n.relatedTarget || n.toElement),
                (Y = D),
                (Z = Z ? hn(Z) : null),
                Z !== null &&
                  ((_e = mn(Z)), Z !== _e || (Z.tag !== 5 && Z.tag !== 6)) &&
                  (Z = null))
              : ((Y = null), (Z = D)),
            Y !== Z)
          ) {
            if (
              ((q = To),
              (H = "onMouseLeave"),
              (_ = "onMouseEnter"),
              (S = "mouse"),
              (e === "pointerout" || e === "pointerover") &&
                ((q = Lo),
                (H = "onPointerLeave"),
                (_ = "onPointerEnter"),
                (S = "pointer")),
              (_e = Y == null ? M : Fn(Y)),
              ($ = Z == null ? M : Fn(Z)),
              (M = new q(H, S + "leave", Y, n, F)),
              (M.target = _e),
              (M.relatedTarget = $),
              (H = null),
              hn(F) === D &&
                ((q = new q(_, S + "enter", Z, n, F)),
                (q.target = $),
                (q.relatedTarget = _e),
                (H = q)),
              (_e = H),
              Y && Z)
            )
              t: {
                for (q = Y, _ = Z, S = 0, $ = q; $; $ = Mn($)) S++;
                for ($ = 0, H = _; H; H = Mn(H)) $++;
                for (; 0 < S - $; ) ((q = Mn(q)), S--);
                for (; 0 < $ - S; ) ((_ = Mn(_)), $--);
                for (; S--; ) {
                  if (q === _ || (_ !== null && q === _.alternate)) break t;
                  ((q = Mn(q)), (_ = Mn(_)));
                }
                q = null;
              }
            else q = null;
            (Y !== null && au(z, M, Y, q, !1),
              Z !== null && _e !== null && au(z, _e, Z, q, !0));
          }
        }
        e: {
          if (
            ((M = D ? Fn(D) : window),
            (Y = M.nodeName && M.nodeName.toLowerCase()),
            Y === "select" || (Y === "input" && M.type === "file"))
          )
            var ee = Lf;
          else if (zo(M))
            if (Uo) ee = Af;
            else {
              ee = Of;
              var ne = Rf;
            }
          else
            (Y = M.nodeName) &&
              Y.toLowerCase() === "input" &&
              (M.type === "checkbox" || M.type === "radio") &&
              (ee = Mf);
          if (ee && (ee = ee(e, D))) {
            Bo(z, ee, n, F);
            break e;
          }
          (ne && ne(e, M, D),
            e === "focusout" &&
              (ne = M._wrapperState) &&
              ne.controlled &&
              M.type === "number" &&
              Pl(M, "number", M.value));
        }
        switch (((ne = D ? Fn(D) : window), e)) {
          case "focusin":
            (zo(ne) || ne.contentEditable === "true") &&
              ((Rn = ne), (ri = D), (Er = null));
            break;
          case "focusout":
            Er = ri = Rn = null;
            break;
          case "mousedown":
            si = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            ((si = !1), Jo(z, n, F));
            break;
          case "selectionchange":
            if (Bf) break;
          case "keydown":
          case "keyup":
            Jo(z, n, F);
        }
        var re;
        if (ql)
          e: {
            switch (e) {
              case "compositionstart":
                var le = "onCompositionStart";
                break e;
              case "compositionend":
                le = "onCompositionEnd";
                break e;
              case "compositionupdate":
                le = "onCompositionUpdate";
                break e;
            }
            le = void 0;
          }
        else
          Ln
            ? Ao(e, n) && (le = "onCompositionEnd")
            : e === "keydown" &&
              n.keyCode === 229 &&
              (le = "onCompositionStart");
        (le &&
          (Ro &&
            n.locale !== "ko" &&
            (Ln || le !== "onCompositionStart"
              ? le === "onCompositionEnd" && Ln && (re = $o())
              : ((Xt = F),
                (Kl = "value" in Xt ? Xt.value : Xt.textContent),
                (Ln = !0))),
          (ne = Ns(D, le)),
          0 < ne.length &&
            ((le = new Do(le, e, null, n, F)),
            z.push({ event: le, listeners: ne }),
            re
              ? (le.data = re)
              : ((re = Fo(n)), re !== null && (le.data = re)))),
          (re = _f ? $f(e, n) : bf(e, n)) &&
            ((D = Ns(D, "onBeforeInput")),
            0 < D.length &&
              ((F = new Do("onBeforeInput", "beforeinput", null, n, F)),
              z.push({ event: F, listeners: D }),
              (F.data = re))));
      }
      lu(z, t);
    });
  }
  function _r(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function Ns(e, t) {
    for (var n = t + "Capture", s = []; e !== null; ) {
      var l = e,
        a = l.stateNode;
      (l.tag === 5 &&
        a !== null &&
        ((l = a),
        (a = cr(e, n)),
        a != null && s.unshift(_r(e, a, l)),
        (a = cr(e, t)),
        a != null && s.push(_r(e, a, l))),
        (e = e.return));
    }
    return s;
  }
  function Mn(e) {
    if (e === null) return null;
    do e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function au(e, t, n, s, l) {
    for (var a = t._reactName, d = []; n !== null && n !== s; ) {
      var y = n,
        j = y.alternate,
        D = y.stateNode;
      if (j !== null && j === s) break;
      (y.tag === 5 &&
        D !== null &&
        ((y = D),
        l
          ? ((j = cr(n, a)), j != null && d.unshift(_r(n, j, y)))
          : l || ((j = cr(n, a)), j != null && d.push(_r(n, j, y)))),
        (n = n.return));
    }
    d.length !== 0 && e.push({ event: t, listeners: d });
  }
  var Hf = /\r\n?/g,
    Qf = /\u0000|\uFFFD/g;
  function ou(e) {
    return (typeof e == "string" ? e : "" + e)
      .replace(
        Hf,
        `
`,
      )
      .replace(Qf, "");
  }
  function ws(e, t, n) {
    if (((t = ou(t)), ou(e) !== t && n)) throw Error(u(425));
  }
  function ks() {}
  var ci = null,
    di = null;
  function fi(e, t) {
    return (
      e === "textarea" ||
      e === "noscript" ||
      typeof t.children == "string" ||
      typeof t.children == "number" ||
      (typeof t.dangerouslySetInnerHTML == "object" &&
        t.dangerouslySetInnerHTML !== null &&
        t.dangerouslySetInnerHTML.__html != null)
    );
  }
  var pi = typeof setTimeout == "function" ? setTimeout : void 0,
    Kf = typeof clearTimeout == "function" ? clearTimeout : void 0,
    uu = typeof Promise == "function" ? Promise : void 0,
    Gf =
      typeof queueMicrotask == "function"
        ? queueMicrotask
        : typeof uu < "u"
          ? function (e) {
              return uu.resolve(null).then(e).catch(Yf);
            }
          : pi;
  function Yf(e) {
    setTimeout(function () {
      throw e;
    });
  }
  function mi(e, t) {
    var n = t,
      s = 0;
    do {
      var l = n.nextSibling;
      if ((e.removeChild(n), l && l.nodeType === 8))
        if (((n = l.data), n === "/$")) {
          if (s === 0) {
            (e.removeChild(l), xr(t));
            return;
          }
          s--;
        } else (n !== "$" && n !== "$?" && n !== "$!") || s++;
      n = l;
    } while (n);
    xr(t);
  }
  function qt(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (((t = e.data), t === "$" || t === "$!" || t === "$?")) break;
        if (t === "/$") return null;
      }
    }
    return e;
  }
  function cu(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var n = e.data;
        if (n === "$" || n === "$!" || n === "$?") {
          if (t === 0) return e;
          t--;
        } else n === "/$" && t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  var An = Math.random().toString(36).slice(2),
    bt = "__reactFiber$" + An,
    $r = "__reactProps$" + An,
    Mt = "__reactContainer$" + An,
    hi = "__reactEvents$" + An,
    Jf = "__reactListeners$" + An,
    Xf = "__reactHandles$" + An;
  function hn(e) {
    var t = e[bt];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if ((t = n[Mt] || n[bt])) {
        if (
          ((n = t.alternate),
          t.child !== null || (n !== null && n.child !== null))
        )
          for (e = cu(e); e !== null; ) {
            if ((n = e[bt])) return n;
            e = cu(e);
          }
        return t;
      }
      ((e = n), (n = e.parentNode));
    }
    return null;
  }
  function br(e) {
    return (
      (e = e[bt] || e[Mt]),
      !e || (e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3)
        ? null
        : e
    );
  }
  function Fn(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(u(33));
  }
  function Ss(e) {
    return e[$r] || null;
  }
  var gi = [],
    zn = -1;
  function en(e) {
    return { current: e };
  }
  function we(e) {
    0 > zn || ((e.current = gi[zn]), (gi[zn] = null), zn--);
  }
  function je(e, t) {
    (zn++, (gi[zn] = e.current), (e.current = t));
  }
  var tn = {},
    We = en(tn),
    Xe = en(!1),
    gn = tn;
  function Bn(e, t) {
    var n = e.type.contextTypes;
    if (!n) return tn;
    var s = e.stateNode;
    if (s && s.__reactInternalMemoizedUnmaskedChildContext === t)
      return s.__reactInternalMemoizedMaskedChildContext;
    var l = {},
      a;
    for (a in n) l[a] = t[a];
    return (
      s &&
        ((e = e.stateNode),
        (e.__reactInternalMemoizedUnmaskedChildContext = t),
        (e.__reactInternalMemoizedMaskedChildContext = l)),
      l
    );
  }
  function Ze(e) {
    return ((e = e.childContextTypes), e != null);
  }
  function Cs() {
    (we(Xe), we(We));
  }
  function du(e, t, n) {
    if (We.current !== tn) throw Error(u(168));
    (je(We, t), je(Xe, n));
  }
  function fu(e, t, n) {
    var s = e.stateNode;
    if (((t = t.childContextTypes), typeof s.getChildContext != "function"))
      return n;
    s = s.getChildContext();
    for (var l in s) if (!(l in t)) throw Error(u(108, xe(e) || "Unknown", l));
    return G({}, n, s);
  }
  function Es(e) {
    return (
      (e =
        ((e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext) ||
        tn),
      (gn = We.current),
      je(We, e),
      je(Xe, Xe.current),
      !0
    );
  }
  function pu(e, t, n) {
    var s = e.stateNode;
    if (!s) throw Error(u(169));
    (n
      ? ((e = fu(e, t, gn)),
        (s.__reactInternalMemoizedMergedChildContext = e),
        we(Xe),
        we(We),
        je(We, e))
      : we(Xe),
      je(Xe, n));
  }
  var At = null,
    Is = !1,
    yi = !1;
  function mu(e) {
    At === null ? (At = [e]) : At.push(e);
  }
  function Zf(e) {
    ((Is = !0), mu(e));
  }
  function nn() {
    if (!yi && At !== null) {
      yi = !0;
      var e = 0,
        t = ve;
      try {
        var n = At;
        for (ve = 1; e < n.length; e++) {
          var s = n[e];
          do s = s(!0);
          while (s !== null);
        }
        ((At = null), (Is = !1));
      } catch (l) {
        throw (At !== null && (At = At.slice(e + 1)), go(Fl, nn), l);
      } finally {
        ((ve = t), (yi = !1));
      }
    }
    return null;
  }
  var Un = [],
    Vn = 0,
    Ps = null,
    _s = 0,
    ft = [],
    pt = 0,
    yn = null,
    Ft = 1,
    zt = "";
  function vn(e, t) {
    ((Un[Vn++] = _s), (Un[Vn++] = Ps), (Ps = e), (_s = t));
  }
  function hu(e, t, n) {
    ((ft[pt++] = Ft), (ft[pt++] = zt), (ft[pt++] = yn), (yn = e));
    var s = Ft;
    e = zt;
    var l = 32 - Nt(s) - 1;
    ((s &= ~(1 << l)), (n += 1));
    var a = 32 - Nt(t) + l;
    if (30 < a) {
      var d = l - (l % 5);
      ((a = (s & ((1 << d) - 1)).toString(32)),
        (s >>= d),
        (l -= d),
        (Ft = (1 << (32 - Nt(t) + l)) | (n << l) | s),
        (zt = a + e));
    } else ((Ft = (1 << a) | (n << l) | s), (zt = e));
  }
  function vi(e) {
    e.return !== null && (vn(e, 1), hu(e, 1, 0));
  }
  function xi(e) {
    for (; e === Ps; )
      ((Ps = Un[--Vn]), (Un[Vn] = null), (_s = Un[--Vn]), (Un[Vn] = null));
    for (; e === yn; )
      ((yn = ft[--pt]),
        (ft[pt] = null),
        (zt = ft[--pt]),
        (ft[pt] = null),
        (Ft = ft[--pt]),
        (ft[pt] = null));
  }
  var it = null,
    at = null,
    Se = !1,
    kt = null;
  function gu(e, t) {
    var n = yt(5, null, null, 0);
    ((n.elementType = "DELETED"),
      (n.stateNode = t),
      (n.return = e),
      (t = e.deletions),
      t === null ? ((e.deletions = [n]), (e.flags |= 16)) : t.push(n));
  }
  function yu(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return (
          (t =
            t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase()
              ? null
              : t),
          t !== null
            ? ((e.stateNode = t), (it = e), (at = qt(t.firstChild)), !0)
            : !1
        );
      case 6:
        return (
          (t = e.pendingProps === "" || t.nodeType !== 3 ? null : t),
          t !== null ? ((e.stateNode = t), (it = e), (at = null), !0) : !1
        );
      case 13:
        return (
          (t = t.nodeType !== 8 ? null : t),
          t !== null
            ? ((n = yn !== null ? { id: Ft, overflow: zt } : null),
              (e.memoizedState = {
                dehydrated: t,
                treeContext: n,
                retryLane: 1073741824,
              }),
              (n = yt(18, null, null, 0)),
              (n.stateNode = t),
              (n.return = e),
              (e.child = n),
              (it = e),
              (at = null),
              !0)
            : !1
        );
      default:
        return !1;
    }
  }
  function ji(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function Ni(e) {
    if (Se) {
      var t = at;
      if (t) {
        var n = t;
        if (!yu(e, t)) {
          if (ji(e)) throw Error(u(418));
          t = qt(n.nextSibling);
          var s = it;
          t && yu(e, t)
            ? gu(s, n)
            : ((e.flags = (e.flags & -4097) | 2), (Se = !1), (it = e));
        }
      } else {
        if (ji(e)) throw Error(u(418));
        ((e.flags = (e.flags & -4097) | 2), (Se = !1), (it = e));
      }
    }
  }
  function vu(e) {
    for (
      e = e.return;
      e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13;
    )
      e = e.return;
    it = e;
  }
  function $s(e) {
    if (e !== it) return !1;
    if (!Se) return (vu(e), (Se = !0), !1);
    var t;
    if (
      ((t = e.tag !== 3) &&
        !(t = e.tag !== 5) &&
        ((t = e.type),
        (t = t !== "head" && t !== "body" && !fi(e.type, e.memoizedProps))),
      t && (t = at))
    ) {
      if (ji(e)) throw (xu(), Error(u(418)));
      for (; t; ) (gu(e, t), (t = qt(t.nextSibling)));
    }
    if ((vu(e), e.tag === 13)) {
      if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
        throw Error(u(317));
      e: {
        for (e = e.nextSibling, t = 0; e; ) {
          if (e.nodeType === 8) {
            var n = e.data;
            if (n === "/$") {
              if (t === 0) {
                at = qt(e.nextSibling);
                break e;
              }
              t--;
            } else (n !== "$" && n !== "$!" && n !== "$?") || t++;
          }
          e = e.nextSibling;
        }
        at = null;
      }
    } else at = it ? qt(e.stateNode.nextSibling) : null;
    return !0;
  }
  function xu() {
    for (var e = at; e; ) e = qt(e.nextSibling);
  }
  function Wn() {
    ((at = it = null), (Se = !1));
  }
  function wi(e) {
    kt === null ? (kt = [e]) : kt.push(e);
  }
  var qf = R.ReactCurrentBatchConfig;
  function Tr(e, t, n) {
    if (
      ((e = n.ref),
      e !== null && typeof e != "function" && typeof e != "object")
    ) {
      if (n._owner) {
        if (((n = n._owner), n)) {
          if (n.tag !== 1) throw Error(u(309));
          var s = n.stateNode;
        }
        if (!s) throw Error(u(147, e));
        var l = s,
          a = "" + e;
        return t !== null &&
          t.ref !== null &&
          typeof t.ref == "function" &&
          t.ref._stringRef === a
          ? t.ref
          : ((t = function (d) {
              var y = l.refs;
              d === null ? delete y[a] : (y[a] = d);
            }),
            (t._stringRef = a),
            t);
      }
      if (typeof e != "string") throw Error(u(284));
      if (!n._owner) throw Error(u(290, e));
    }
    return e;
  }
  function bs(e, t) {
    throw (
      (e = Object.prototype.toString.call(t)),
      Error(
        u(
          31,
          e === "[object Object]"
            ? "object with keys {" + Object.keys(t).join(", ") + "}"
            : e,
        ),
      )
    );
  }
  function ju(e) {
    var t = e._init;
    return t(e._payload);
  }
  function Nu(e) {
    function t(_, S) {
      if (e) {
        var $ = _.deletions;
        $ === null ? ((_.deletions = [S]), (_.flags |= 16)) : $.push(S);
      }
    }
    function n(_, S) {
      if (!e) return null;
      for (; S !== null; ) (t(_, S), (S = S.sibling));
      return null;
    }
    function s(_, S) {
      for (_ = new Map(); S !== null; )
        (S.key !== null ? _.set(S.key, S) : _.set(S.index, S), (S = S.sibling));
      return _;
    }
    function l(_, S) {
      return ((_ = dn(_, S)), (_.index = 0), (_.sibling = null), _);
    }
    function a(_, S, $) {
      return (
        (_.index = $),
        e
          ? (($ = _.alternate),
            $ !== null
              ? (($ = $.index), $ < S ? ((_.flags |= 2), S) : $)
              : ((_.flags |= 2), S))
          : ((_.flags |= 1048576), S)
      );
    }
    function d(_) {
      return (e && _.alternate === null && (_.flags |= 2), _);
    }
    function y(_, S, $, H) {
      return S === null || S.tag !== 6
        ? ((S = pa($, _.mode, H)), (S.return = _), S)
        : ((S = l(S, $)), (S.return = _), S);
    }
    function j(_, S, $, H) {
      var ee = $.type;
      return ee === U
        ? F(_, S, $.props.children, H, $.key)
        : S !== null &&
            (S.elementType === ee ||
              (typeof ee == "object" &&
                ee !== null &&
                ee.$$typeof === ce &&
                ju(ee) === S.type))
          ? ((H = l(S, $.props)), (H.ref = Tr(_, S, $)), (H.return = _), H)
          : ((H = tl($.type, $.key, $.props, null, _.mode, H)),
            (H.ref = Tr(_, S, $)),
            (H.return = _),
            H);
    }
    function D(_, S, $, H) {
      return S === null ||
        S.tag !== 4 ||
        S.stateNode.containerInfo !== $.containerInfo ||
        S.stateNode.implementation !== $.implementation
        ? ((S = ma($, _.mode, H)), (S.return = _), S)
        : ((S = l(S, $.children || [])), (S.return = _), S);
    }
    function F(_, S, $, H, ee) {
      return S === null || S.tag !== 7
        ? ((S = En($, _.mode, H, ee)), (S.return = _), S)
        : ((S = l(S, $)), (S.return = _), S);
    }
    function z(_, S, $) {
      if ((typeof S == "string" && S !== "") || typeof S == "number")
        return ((S = pa("" + S, _.mode, $)), (S.return = _), S);
      if (typeof S == "object" && S !== null) {
        switch (S.$$typeof) {
          case I:
            return (
              ($ = tl(S.type, S.key, S.props, null, _.mode, $)),
              ($.ref = Tr(_, null, S)),
              ($.return = _),
              $
            );
          case E:
            return ((S = ma(S, _.mode, $)), (S.return = _), S);
          case ce:
            var H = S._init;
            return z(_, H(S._payload), $);
        }
        if (ar(S) || K(S))
          return ((S = En(S, _.mode, $, null)), (S.return = _), S);
        bs(_, S);
      }
      return null;
    }
    function M(_, S, $, H) {
      var ee = S !== null ? S.key : null;
      if ((typeof $ == "string" && $ !== "") || typeof $ == "number")
        return ee !== null ? null : y(_, S, "" + $, H);
      if (typeof $ == "object" && $ !== null) {
        switch ($.$$typeof) {
          case I:
            return $.key === ee ? j(_, S, $, H) : null;
          case E:
            return $.key === ee ? D(_, S, $, H) : null;
          case ce:
            return ((ee = $._init), M(_, S, ee($._payload), H));
        }
        if (ar($) || K($)) return ee !== null ? null : F(_, S, $, H, null);
        bs(_, $);
      }
      return null;
    }
    function Y(_, S, $, H, ee) {
      if ((typeof H == "string" && H !== "") || typeof H == "number")
        return ((_ = _.get($) || null), y(S, _, "" + H, ee));
      if (typeof H == "object" && H !== null) {
        switch (H.$$typeof) {
          case I:
            return (
              (_ = _.get(H.key === null ? $ : H.key) || null),
              j(S, _, H, ee)
            );
          case E:
            return (
              (_ = _.get(H.key === null ? $ : H.key) || null),
              D(S, _, H, ee)
            );
          case ce:
            var ne = H._init;
            return Y(_, S, $, ne(H._payload), ee);
        }
        if (ar(H) || K(H))
          return ((_ = _.get($) || null), F(S, _, H, ee, null));
        bs(S, H);
      }
      return null;
    }
    function Z(_, S, $, H) {
      for (
        var ee = null, ne = null, re = S, le = (S = 0), Oe = null;
        re !== null && le < $.length;
        le++
      ) {
        re.index > le ? ((Oe = re), (re = null)) : (Oe = re.sibling);
        var he = M(_, re, $[le], H);
        if (he === null) {
          re === null && (re = Oe);
          break;
        }
        (e && re && he.alternate === null && t(_, re),
          (S = a(he, S, le)),
          ne === null ? (ee = he) : (ne.sibling = he),
          (ne = he),
          (re = Oe));
      }
      if (le === $.length) return (n(_, re), Se && vn(_, le), ee);
      if (re === null) {
        for (; le < $.length; le++)
          ((re = z(_, $[le], H)),
            re !== null &&
              ((S = a(re, S, le)),
              ne === null ? (ee = re) : (ne.sibling = re),
              (ne = re)));
        return (Se && vn(_, le), ee);
      }
      for (re = s(_, re); le < $.length; le++)
        ((Oe = Y(re, _, le, $[le], H)),
          Oe !== null &&
            (e &&
              Oe.alternate !== null &&
              re.delete(Oe.key === null ? le : Oe.key),
            (S = a(Oe, S, le)),
            ne === null ? (ee = Oe) : (ne.sibling = Oe),
            (ne = Oe)));
      return (
        e &&
          re.forEach(function (fn) {
            return t(_, fn);
          }),
        Se && vn(_, le),
        ee
      );
    }
    function q(_, S, $, H) {
      var ee = K($);
      if (typeof ee != "function") throw Error(u(150));
      if ((($ = ee.call($)), $ == null)) throw Error(u(151));
      for (
        var ne = (ee = null), re = S, le = (S = 0), Oe = null, he = $.next();
        re !== null && !he.done;
        le++, he = $.next()
      ) {
        re.index > le ? ((Oe = re), (re = null)) : (Oe = re.sibling);
        var fn = M(_, re, he.value, H);
        if (fn === null) {
          re === null && (re = Oe);
          break;
        }
        (e && re && fn.alternate === null && t(_, re),
          (S = a(fn, S, le)),
          ne === null ? (ee = fn) : (ne.sibling = fn),
          (ne = fn),
          (re = Oe));
      }
      if (he.done) return (n(_, re), Se && vn(_, le), ee);
      if (re === null) {
        for (; !he.done; le++, he = $.next())
          ((he = z(_, he.value, H)),
            he !== null &&
              ((S = a(he, S, le)),
              ne === null ? (ee = he) : (ne.sibling = he),
              (ne = he)));
        return (Se && vn(_, le), ee);
      }
      for (re = s(_, re); !he.done; le++, he = $.next())
        ((he = Y(re, _, le, he.value, H)),
          he !== null &&
            (e &&
              he.alternate !== null &&
              re.delete(he.key === null ? le : he.key),
            (S = a(he, S, le)),
            ne === null ? (ee = he) : (ne.sibling = he),
            (ne = he)));
      return (
        e &&
          re.forEach(function (Tp) {
            return t(_, Tp);
          }),
        Se && vn(_, le),
        ee
      );
    }
    function _e(_, S, $, H) {
      if (
        (typeof $ == "object" &&
          $ !== null &&
          $.type === U &&
          $.key === null &&
          ($ = $.props.children),
        typeof $ == "object" && $ !== null)
      ) {
        switch ($.$$typeof) {
          case I:
            e: {
              for (var ee = $.key, ne = S; ne !== null; ) {
                if (ne.key === ee) {
                  if (((ee = $.type), ee === U)) {
                    if (ne.tag === 7) {
                      (n(_, ne.sibling),
                        (S = l(ne, $.props.children)),
                        (S.return = _),
                        (_ = S));
                      break e;
                    }
                  } else if (
                    ne.elementType === ee ||
                    (typeof ee == "object" &&
                      ee !== null &&
                      ee.$$typeof === ce &&
                      ju(ee) === ne.type)
                  ) {
                    (n(_, ne.sibling),
                      (S = l(ne, $.props)),
                      (S.ref = Tr(_, ne, $)),
                      (S.return = _),
                      (_ = S));
                    break e;
                  }
                  n(_, ne);
                  break;
                } else t(_, ne);
                ne = ne.sibling;
              }
              $.type === U
                ? ((S = En($.props.children, _.mode, H, $.key)),
                  (S.return = _),
                  (_ = S))
                : ((H = tl($.type, $.key, $.props, null, _.mode, H)),
                  (H.ref = Tr(_, S, $)),
                  (H.return = _),
                  (_ = H));
            }
            return d(_);
          case E:
            e: {
              for (ne = $.key; S !== null; ) {
                if (S.key === ne)
                  if (
                    S.tag === 4 &&
                    S.stateNode.containerInfo === $.containerInfo &&
                    S.stateNode.implementation === $.implementation
                  ) {
                    (n(_, S.sibling),
                      (S = l(S, $.children || [])),
                      (S.return = _),
                      (_ = S));
                    break e;
                  } else {
                    n(_, S);
                    break;
                  }
                else t(_, S);
                S = S.sibling;
              }
              ((S = ma($, _.mode, H)), (S.return = _), (_ = S));
            }
            return d(_);
          case ce:
            return ((ne = $._init), _e(_, S, ne($._payload), H));
        }
        if (ar($)) return Z(_, S, $, H);
        if (K($)) return q(_, S, $, H);
        bs(_, $);
      }
      return (typeof $ == "string" && $ !== "") || typeof $ == "number"
        ? (($ = "" + $),
          S !== null && S.tag === 6
            ? (n(_, S.sibling), (S = l(S, $)), (S.return = _), (_ = S))
            : (n(_, S), (S = pa($, _.mode, H)), (S.return = _), (_ = S)),
          d(_))
        : n(_, S);
    }
    return _e;
  }
  var Hn = Nu(!0),
    wu = Nu(!1),
    Ts = en(null),
    Ds = null,
    Qn = null,
    ki = null;
  function Si() {
    ki = Qn = Ds = null;
  }
  function Ci(e) {
    var t = Ts.current;
    (we(Ts), (e._currentValue = t));
  }
  function Ei(e, t, n) {
    for (; e !== null; ) {
      var s = e.alternate;
      if (
        ((e.childLanes & t) !== t
          ? ((e.childLanes |= t), s !== null && (s.childLanes |= t))
          : s !== null && (s.childLanes & t) !== t && (s.childLanes |= t),
        e === n)
      )
        break;
      e = e.return;
    }
  }
  function Kn(e, t) {
    ((Ds = e),
      (ki = Qn = null),
      (e = e.dependencies),
      e !== null &&
        e.firstContext !== null &&
        (e.lanes & t && (qe = !0), (e.firstContext = null)));
  }
  function mt(e) {
    var t = e._currentValue;
    if (ki !== e)
      if (((e = { context: e, memoizedValue: t, next: null }), Qn === null)) {
        if (Ds === null) throw Error(u(308));
        ((Qn = e), (Ds.dependencies = { lanes: 0, firstContext: e }));
      } else Qn = Qn.next = e;
    return t;
  }
  var xn = null;
  function Ii(e) {
    xn === null ? (xn = [e]) : xn.push(e);
  }
  function ku(e, t, n, s) {
    var l = t.interleaved;
    return (
      l === null ? ((n.next = n), Ii(t)) : ((n.next = l.next), (l.next = n)),
      (t.interleaved = n),
      Bt(e, s)
    );
  }
  function Bt(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; )
      ((e.childLanes |= t),
        (n = e.alternate),
        n !== null && (n.childLanes |= t),
        (n = e),
        (e = e.return));
    return n.tag === 3 ? n.stateNode : null;
  }
  var rn = !1;
  function Pi(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, interleaved: null, lanes: 0 },
      effects: null,
    };
  }
  function Su(e, t) {
    ((e = e.updateQueue),
      t.updateQueue === e &&
        (t.updateQueue = {
          baseState: e.baseState,
          firstBaseUpdate: e.firstBaseUpdate,
          lastBaseUpdate: e.lastBaseUpdate,
          shared: e.shared,
          effects: e.effects,
        }));
  }
  function Ut(e, t) {
    return {
      eventTime: e,
      lane: t,
      tag: 0,
      payload: null,
      callback: null,
      next: null,
    };
  }
  function sn(e, t, n) {
    var s = e.updateQueue;
    if (s === null) return null;
    if (((s = s.shared), fe & 2)) {
      var l = s.pending;
      return (
        l === null ? (t.next = t) : ((t.next = l.next), (l.next = t)),
        (s.pending = t),
        Bt(e, n)
      );
    }
    return (
      (l = s.interleaved),
      l === null ? ((t.next = t), Ii(s)) : ((t.next = l.next), (l.next = t)),
      (s.interleaved = t),
      Bt(e, n)
    );
  }
  function Ls(e, t, n) {
    if (
      ((t = t.updateQueue), t !== null && ((t = t.shared), (n & 4194240) !== 0))
    ) {
      var s = t.lanes;
      ((s &= e.pendingLanes), (n |= s), (t.lanes = n), Ul(e, n));
    }
  }
  function Cu(e, t) {
    var n = e.updateQueue,
      s = e.alternate;
    if (s !== null && ((s = s.updateQueue), n === s)) {
      var l = null,
        a = null;
      if (((n = n.firstBaseUpdate), n !== null)) {
        do {
          var d = {
            eventTime: n.eventTime,
            lane: n.lane,
            tag: n.tag,
            payload: n.payload,
            callback: n.callback,
            next: null,
          };
          (a === null ? (l = a = d) : (a = a.next = d), (n = n.next));
        } while (n !== null);
        a === null ? (l = a = t) : (a = a.next = t);
      } else l = a = t;
      ((n = {
        baseState: s.baseState,
        firstBaseUpdate: l,
        lastBaseUpdate: a,
        shared: s.shared,
        effects: s.effects,
      }),
        (e.updateQueue = n));
      return;
    }
    ((e = n.lastBaseUpdate),
      e === null ? (n.firstBaseUpdate = t) : (e.next = t),
      (n.lastBaseUpdate = t));
  }
  function Rs(e, t, n, s) {
    var l = e.updateQueue;
    rn = !1;
    var a = l.firstBaseUpdate,
      d = l.lastBaseUpdate,
      y = l.shared.pending;
    if (y !== null) {
      l.shared.pending = null;
      var j = y,
        D = j.next;
      ((j.next = null), d === null ? (a = D) : (d.next = D), (d = j));
      var F = e.alternate;
      F !== null &&
        ((F = F.updateQueue),
        (y = F.lastBaseUpdate),
        y !== d &&
          (y === null ? (F.firstBaseUpdate = D) : (y.next = D),
          (F.lastBaseUpdate = j)));
    }
    if (a !== null) {
      var z = l.baseState;
      ((d = 0), (F = D = j = null), (y = a));
      do {
        var M = y.lane,
          Y = y.eventTime;
        if ((s & M) === M) {
          F !== null &&
            (F = F.next =
              {
                eventTime: Y,
                lane: 0,
                tag: y.tag,
                payload: y.payload,
                callback: y.callback,
                next: null,
              });
          e: {
            var Z = e,
              q = y;
            switch (((M = t), (Y = n), q.tag)) {
              case 1:
                if (((Z = q.payload), typeof Z == "function")) {
                  z = Z.call(Y, z, M);
                  break e;
                }
                z = Z;
                break e;
              case 3:
                Z.flags = (Z.flags & -65537) | 128;
              case 0:
                if (
                  ((Z = q.payload),
                  (M = typeof Z == "function" ? Z.call(Y, z, M) : Z),
                  M == null)
                )
                  break e;
                z = G({}, z, M);
                break e;
              case 2:
                rn = !0;
            }
          }
          y.callback !== null &&
            y.lane !== 0 &&
            ((e.flags |= 64),
            (M = l.effects),
            M === null ? (l.effects = [y]) : M.push(y));
        } else
          ((Y = {
            eventTime: Y,
            lane: M,
            tag: y.tag,
            payload: y.payload,
            callback: y.callback,
            next: null,
          }),
            F === null ? ((D = F = Y), (j = z)) : (F = F.next = Y),
            (d |= M));
        if (((y = y.next), y === null)) {
          if (((y = l.shared.pending), y === null)) break;
          ((M = y),
            (y = M.next),
            (M.next = null),
            (l.lastBaseUpdate = M),
            (l.shared.pending = null));
        }
      } while (!0);
      if (
        (F === null && (j = z),
        (l.baseState = j),
        (l.firstBaseUpdate = D),
        (l.lastBaseUpdate = F),
        (t = l.shared.interleaved),
        t !== null)
      ) {
        l = t;
        do ((d |= l.lane), (l = l.next));
        while (l !== t);
      } else a === null && (l.shared.lanes = 0);
      ((wn |= d), (e.lanes = d), (e.memoizedState = z));
    }
  }
  function Eu(e, t, n) {
    if (((e = t.effects), (t.effects = null), e !== null))
      for (t = 0; t < e.length; t++) {
        var s = e[t],
          l = s.callback;
        if (l !== null) {
          if (((s.callback = null), (s = n), typeof l != "function"))
            throw Error(u(191, l));
          l.call(s);
        }
      }
  }
  var Dr = {},
    Tt = en(Dr),
    Lr = en(Dr),
    Rr = en(Dr);
  function jn(e) {
    if (e === Dr) throw Error(u(174));
    return e;
  }
  function _i(e, t) {
    switch ((je(Rr, t), je(Lr, e), je(Tt, Dr), (e = t.nodeType), e)) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : $l(null, "");
        break;
      default:
        ((e = e === 8 ? t.parentNode : t),
          (t = e.namespaceURI || null),
          (e = e.tagName),
          (t = $l(t, e)));
    }
    (we(Tt), je(Tt, t));
  }
  function Gn() {
    (we(Tt), we(Lr), we(Rr));
  }
  function Iu(e) {
    jn(Rr.current);
    var t = jn(Tt.current),
      n = $l(t, e.type);
    t !== n && (je(Lr, e), je(Tt, n));
  }
  function $i(e) {
    Lr.current === e && (we(Tt), we(Lr));
  }
  var Ce = en(0);
  function Os(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var n = t.memoizedState;
        if (
          n !== null &&
          ((n = n.dehydrated), n === null || n.data === "$?" || n.data === "$!")
        )
          return t;
      } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
        if (t.flags & 128) return t;
      } else if (t.child !== null) {
        ((t.child.return = t), (t = t.child));
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      ((t.sibling.return = t.return), (t = t.sibling));
    }
    return null;
  }
  var bi = [];
  function Ti() {
    for (var e = 0; e < bi.length; e++)
      bi[e]._workInProgressVersionPrimary = null;
    bi.length = 0;
  }
  var Ms = R.ReactCurrentDispatcher,
    Di = R.ReactCurrentBatchConfig,
    Nn = 0,
    Ee = null,
    Te = null,
    Le = null,
    As = !1,
    Or = !1,
    Mr = 0,
    ep = 0;
  function He() {
    throw Error(u(321));
  }
  function Li(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++)
      if (!wt(e[n], t[n])) return !1;
    return !0;
  }
  function Ri(e, t, n, s, l, a) {
    if (
      ((Nn = a),
      (Ee = t),
      (t.memoizedState = null),
      (t.updateQueue = null),
      (t.lanes = 0),
      (Ms.current = e === null || e.memoizedState === null ? sp : lp),
      (e = n(s, l)),
      Or)
    ) {
      a = 0;
      do {
        if (((Or = !1), (Mr = 0), 25 <= a)) throw Error(u(301));
        ((a += 1),
          (Le = Te = null),
          (t.updateQueue = null),
          (Ms.current = ip),
          (e = n(s, l)));
      } while (Or);
    }
    if (
      ((Ms.current = Bs),
      (t = Te !== null && Te.next !== null),
      (Nn = 0),
      (Le = Te = Ee = null),
      (As = !1),
      t)
    )
      throw Error(u(300));
    return e;
  }
  function Oi() {
    var e = Mr !== 0;
    return ((Mr = 0), e);
  }
  function Dt() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null,
    };
    return (Le === null ? (Ee.memoizedState = Le = e) : (Le = Le.next = e), Le);
  }
  function ht() {
    if (Te === null) {
      var e = Ee.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Te.next;
    var t = Le === null ? Ee.memoizedState : Le.next;
    if (t !== null) ((Le = t), (Te = e));
    else {
      if (e === null) throw Error(u(310));
      ((Te = e),
        (e = {
          memoizedState: Te.memoizedState,
          baseState: Te.baseState,
          baseQueue: Te.baseQueue,
          queue: Te.queue,
          next: null,
        }),
        Le === null ? (Ee.memoizedState = Le = e) : (Le = Le.next = e));
    }
    return Le;
  }
  function Ar(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Mi(e) {
    var t = ht(),
      n = t.queue;
    if (n === null) throw Error(u(311));
    n.lastRenderedReducer = e;
    var s = Te,
      l = s.baseQueue,
      a = n.pending;
    if (a !== null) {
      if (l !== null) {
        var d = l.next;
        ((l.next = a.next), (a.next = d));
      }
      ((s.baseQueue = l = a), (n.pending = null));
    }
    if (l !== null) {
      ((a = l.next), (s = s.baseState));
      var y = (d = null),
        j = null,
        D = a;
      do {
        var F = D.lane;
        if ((Nn & F) === F)
          (j !== null &&
            (j = j.next =
              {
                lane: 0,
                action: D.action,
                hasEagerState: D.hasEagerState,
                eagerState: D.eagerState,
                next: null,
              }),
            (s = D.hasEagerState ? D.eagerState : e(s, D.action)));
        else {
          var z = {
            lane: F,
            action: D.action,
            hasEagerState: D.hasEagerState,
            eagerState: D.eagerState,
            next: null,
          };
          (j === null ? ((y = j = z), (d = s)) : (j = j.next = z),
            (Ee.lanes |= F),
            (wn |= F));
        }
        D = D.next;
      } while (D !== null && D !== a);
      (j === null ? (d = s) : (j.next = y),
        wt(s, t.memoizedState) || (qe = !0),
        (t.memoizedState = s),
        (t.baseState = d),
        (t.baseQueue = j),
        (n.lastRenderedState = s));
    }
    if (((e = n.interleaved), e !== null)) {
      l = e;
      do ((a = l.lane), (Ee.lanes |= a), (wn |= a), (l = l.next));
      while (l !== e);
    } else l === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch];
  }
  function Ai(e) {
    var t = ht(),
      n = t.queue;
    if (n === null) throw Error(u(311));
    n.lastRenderedReducer = e;
    var s = n.dispatch,
      l = n.pending,
      a = t.memoizedState;
    if (l !== null) {
      n.pending = null;
      var d = (l = l.next);
      do ((a = e(a, d.action)), (d = d.next));
      while (d !== l);
      (wt(a, t.memoizedState) || (qe = !0),
        (t.memoizedState = a),
        t.baseQueue === null && (t.baseState = a),
        (n.lastRenderedState = a));
    }
    return [a, s];
  }
  function Pu() {}
  function _u(e, t) {
    var n = Ee,
      s = ht(),
      l = t(),
      a = !wt(s.memoizedState, l);
    if (
      (a && ((s.memoizedState = l), (qe = !0)),
      (s = s.queue),
      Fi(Tu.bind(null, n, s, e), [e]),
      s.getSnapshot !== t || a || (Le !== null && Le.memoizedState.tag & 1))
    ) {
      if (
        ((n.flags |= 2048),
        Fr(9, bu.bind(null, n, s, l, t), void 0, null),
        Re === null)
      )
        throw Error(u(349));
      Nn & 30 || $u(n, t, l);
    }
    return l;
  }
  function $u(e, t, n) {
    ((e.flags |= 16384),
      (e = { getSnapshot: t, value: n }),
      (t = Ee.updateQueue),
      t === null
        ? ((t = { lastEffect: null, stores: null }),
          (Ee.updateQueue = t),
          (t.stores = [e]))
        : ((n = t.stores), n === null ? (t.stores = [e]) : n.push(e)));
  }
  function bu(e, t, n, s) {
    ((t.value = n), (t.getSnapshot = s), Du(t) && Lu(e));
  }
  function Tu(e, t, n) {
    return n(function () {
      Du(t) && Lu(e);
    });
  }
  function Du(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !wt(e, n);
    } catch {
      return !0;
    }
  }
  function Lu(e) {
    var t = Bt(e, 1);
    t !== null && It(t, e, 1, -1);
  }
  function Ru(e) {
    var t = Dt();
    return (
      typeof e == "function" && (e = e()),
      (t.memoizedState = t.baseState = e),
      (e = {
        pending: null,
        interleaved: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Ar,
        lastRenderedState: e,
      }),
      (t.queue = e),
      (e = e.dispatch = rp.bind(null, Ee, e)),
      [t.memoizedState, e]
    );
  }
  function Fr(e, t, n, s) {
    return (
      (e = { tag: e, create: t, destroy: n, deps: s, next: null }),
      (t = Ee.updateQueue),
      t === null
        ? ((t = { lastEffect: null, stores: null }),
          (Ee.updateQueue = t),
          (t.lastEffect = e.next = e))
        : ((n = t.lastEffect),
          n === null
            ? (t.lastEffect = e.next = e)
            : ((s = n.next), (n.next = e), (e.next = s), (t.lastEffect = e))),
      e
    );
  }
  function Ou() {
    return ht().memoizedState;
  }
  function Fs(e, t, n, s) {
    var l = Dt();
    ((Ee.flags |= e),
      (l.memoizedState = Fr(1 | t, n, void 0, s === void 0 ? null : s)));
  }
  function zs(e, t, n, s) {
    var l = ht();
    s = s === void 0 ? null : s;
    var a = void 0;
    if (Te !== null) {
      var d = Te.memoizedState;
      if (((a = d.destroy), s !== null && Li(s, d.deps))) {
        l.memoizedState = Fr(t, n, a, s);
        return;
      }
    }
    ((Ee.flags |= e), (l.memoizedState = Fr(1 | t, n, a, s)));
  }
  function Mu(e, t) {
    return Fs(8390656, 8, e, t);
  }
  function Fi(e, t) {
    return zs(2048, 8, e, t);
  }
  function Au(e, t) {
    return zs(4, 2, e, t);
  }
  function Fu(e, t) {
    return zs(4, 4, e, t);
  }
  function zu(e, t) {
    if (typeof t == "function")
      return (
        (e = e()),
        t(e),
        function () {
          t(null);
        }
      );
    if (t != null)
      return (
        (e = e()),
        (t.current = e),
        function () {
          t.current = null;
        }
      );
  }
  function Bu(e, t, n) {
    return (
      (n = n != null ? n.concat([e]) : null),
      zs(4, 4, zu.bind(null, t, e), n)
    );
  }
  function zi() {}
  function Uu(e, t) {
    var n = ht();
    t = t === void 0 ? null : t;
    var s = n.memoizedState;
    return s !== null && t !== null && Li(t, s[1])
      ? s[0]
      : ((n.memoizedState = [e, t]), e);
  }
  function Vu(e, t) {
    var n = ht();
    t = t === void 0 ? null : t;
    var s = n.memoizedState;
    return s !== null && t !== null && Li(t, s[1])
      ? s[0]
      : ((e = e()), (n.memoizedState = [e, t]), e);
  }
  function Wu(e, t, n) {
    return Nn & 21
      ? (wt(n, t) ||
          ((n = jo()), (Ee.lanes |= n), (wn |= n), (e.baseState = !0)),
        t)
      : (e.baseState && ((e.baseState = !1), (qe = !0)), (e.memoizedState = n));
  }
  function tp(e, t) {
    var n = ve;
    ((ve = n !== 0 && 4 > n ? n : 4), e(!0));
    var s = Di.transition;
    Di.transition = {};
    try {
      (e(!1), t());
    } finally {
      ((ve = n), (Di.transition = s));
    }
  }
  function Hu() {
    return ht().memoizedState;
  }
  function np(e, t, n) {
    var s = un(e);
    if (
      ((n = {
        lane: s,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
      Qu(e))
    )
      Ku(t, n);
    else if (((n = ku(e, t, n, s)), n !== null)) {
      var l = Ye();
      (It(n, e, s, l), Gu(n, t, s));
    }
  }
  function rp(e, t, n) {
    var s = un(e),
      l = {
        lane: s,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      };
    if (Qu(e)) Ku(t, l);
    else {
      var a = e.alternate;
      if (
        e.lanes === 0 &&
        (a === null || a.lanes === 0) &&
        ((a = t.lastRenderedReducer), a !== null)
      )
        try {
          var d = t.lastRenderedState,
            y = a(d, n);
          if (((l.hasEagerState = !0), (l.eagerState = y), wt(y, d))) {
            var j = t.interleaved;
            (j === null
              ? ((l.next = l), Ii(t))
              : ((l.next = j.next), (j.next = l)),
              (t.interleaved = l));
            return;
          }
        } catch {
        } finally {
        }
      ((n = ku(e, t, l, s)),
        n !== null && ((l = Ye()), It(n, e, s, l), Gu(n, t, s)));
    }
  }
  function Qu(e) {
    var t = e.alternate;
    return e === Ee || (t !== null && t === Ee);
  }
  function Ku(e, t) {
    Or = As = !0;
    var n = e.pending;
    (n === null ? (t.next = t) : ((t.next = n.next), (n.next = t)),
      (e.pending = t));
  }
  function Gu(e, t, n) {
    if (n & 4194240) {
      var s = t.lanes;
      ((s &= e.pendingLanes), (n |= s), (t.lanes = n), Ul(e, n));
    }
  }
  var Bs = {
      readContext: mt,
      useCallback: He,
      useContext: He,
      useEffect: He,
      useImperativeHandle: He,
      useInsertionEffect: He,
      useLayoutEffect: He,
      useMemo: He,
      useReducer: He,
      useRef: He,
      useState: He,
      useDebugValue: He,
      useDeferredValue: He,
      useTransition: He,
      useMutableSource: He,
      useSyncExternalStore: He,
      useId: He,
      unstable_isNewReconciler: !1,
    },
    sp = {
      readContext: mt,
      useCallback: function (e, t) {
        return ((Dt().memoizedState = [e, t === void 0 ? null : t]), e);
      },
      useContext: mt,
      useEffect: Mu,
      useImperativeHandle: function (e, t, n) {
        return (
          (n = n != null ? n.concat([e]) : null),
          Fs(4194308, 4, zu.bind(null, t, e), n)
        );
      },
      useLayoutEffect: function (e, t) {
        return Fs(4194308, 4, e, t);
      },
      useInsertionEffect: function (e, t) {
        return Fs(4, 2, e, t);
      },
      useMemo: function (e, t) {
        var n = Dt();
        return (
          (t = t === void 0 ? null : t),
          (e = e()),
          (n.memoizedState = [e, t]),
          e
        );
      },
      useReducer: function (e, t, n) {
        var s = Dt();
        return (
          (t = n !== void 0 ? n(t) : t),
          (s.memoizedState = s.baseState = t),
          (e = {
            pending: null,
            interleaved: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: e,
            lastRenderedState: t,
          }),
          (s.queue = e),
          (e = e.dispatch = np.bind(null, Ee, e)),
          [s.memoizedState, e]
        );
      },
      useRef: function (e) {
        var t = Dt();
        return ((e = { current: e }), (t.memoizedState = e));
      },
      useState: Ru,
      useDebugValue: zi,
      useDeferredValue: function (e) {
        return (Dt().memoizedState = e);
      },
      useTransition: function () {
        var e = Ru(!1),
          t = e[0];
        return ((e = tp.bind(null, e[1])), (Dt().memoizedState = e), [t, e]);
      },
      useMutableSource: function () {},
      useSyncExternalStore: function (e, t, n) {
        var s = Ee,
          l = Dt();
        if (Se) {
          if (n === void 0) throw Error(u(407));
          n = n();
        } else {
          if (((n = t()), Re === null)) throw Error(u(349));
          Nn & 30 || $u(s, t, n);
        }
        l.memoizedState = n;
        var a = { value: n, getSnapshot: t };
        return (
          (l.queue = a),
          Mu(Tu.bind(null, s, a, e), [e]),
          (s.flags |= 2048),
          Fr(9, bu.bind(null, s, a, n, t), void 0, null),
          n
        );
      },
      useId: function () {
        var e = Dt(),
          t = Re.identifierPrefix;
        if (Se) {
          var n = zt,
            s = Ft;
          ((n = (s & ~(1 << (32 - Nt(s) - 1))).toString(32) + n),
            (t = ":" + t + "R" + n),
            (n = Mr++),
            0 < n && (t += "H" + n.toString(32)),
            (t += ":"));
        } else ((n = ep++), (t = ":" + t + "r" + n.toString(32) + ":"));
        return (e.memoizedState = t);
      },
      unstable_isNewReconciler: !1,
    },
    lp = {
      readContext: mt,
      useCallback: Uu,
      useContext: mt,
      useEffect: Fi,
      useImperativeHandle: Bu,
      useInsertionEffect: Au,
      useLayoutEffect: Fu,
      useMemo: Vu,
      useReducer: Mi,
      useRef: Ou,
      useState: function () {
        return Mi(Ar);
      },
      useDebugValue: zi,
      useDeferredValue: function (e) {
        var t = ht();
        return Wu(t, Te.memoizedState, e);
      },
      useTransition: function () {
        var e = Mi(Ar)[0],
          t = ht().memoizedState;
        return [e, t];
      },
      useMutableSource: Pu,
      useSyncExternalStore: _u,
      useId: Hu,
      unstable_isNewReconciler: !1,
    },
    ip = {
      readContext: mt,
      useCallback: Uu,
      useContext: mt,
      useEffect: Fi,
      useImperativeHandle: Bu,
      useInsertionEffect: Au,
      useLayoutEffect: Fu,
      useMemo: Vu,
      useReducer: Ai,
      useRef: Ou,
      useState: function () {
        return Ai(Ar);
      },
      useDebugValue: zi,
      useDeferredValue: function (e) {
        var t = ht();
        return Te === null ? (t.memoizedState = e) : Wu(t, Te.memoizedState, e);
      },
      useTransition: function () {
        var e = Ai(Ar)[0],
          t = ht().memoizedState;
        return [e, t];
      },
      useMutableSource: Pu,
      useSyncExternalStore: _u,
      useId: Hu,
      unstable_isNewReconciler: !1,
    };
  function St(e, t) {
    if (e && e.defaultProps) {
      ((t = G({}, t)), (e = e.defaultProps));
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function Bi(e, t, n, s) {
    ((t = e.memoizedState),
      (n = n(s, t)),
      (n = n == null ? t : G({}, t, n)),
      (e.memoizedState = n),
      e.lanes === 0 && (e.updateQueue.baseState = n));
  }
  var Us = {
    isMounted: function (e) {
      return (e = e._reactInternals) ? mn(e) === e : !1;
    },
    enqueueSetState: function (e, t, n) {
      e = e._reactInternals;
      var s = Ye(),
        l = un(e),
        a = Ut(s, l);
      ((a.payload = t),
        n != null && (a.callback = n),
        (t = sn(e, a, l)),
        t !== null && (It(t, e, l, s), Ls(t, e, l)));
    },
    enqueueReplaceState: function (e, t, n) {
      e = e._reactInternals;
      var s = Ye(),
        l = un(e),
        a = Ut(s, l);
      ((a.tag = 1),
        (a.payload = t),
        n != null && (a.callback = n),
        (t = sn(e, a, l)),
        t !== null && (It(t, e, l, s), Ls(t, e, l)));
    },
    enqueueForceUpdate: function (e, t) {
      e = e._reactInternals;
      var n = Ye(),
        s = un(e),
        l = Ut(n, s);
      ((l.tag = 2),
        t != null && (l.callback = t),
        (t = sn(e, l, s)),
        t !== null && (It(t, e, s, n), Ls(t, e, s)));
    },
  };
  function Yu(e, t, n, s, l, a, d) {
    return (
      (e = e.stateNode),
      typeof e.shouldComponentUpdate == "function"
        ? e.shouldComponentUpdate(s, a, d)
        : t.prototype && t.prototype.isPureReactComponent
          ? !Cr(n, s) || !Cr(l, a)
          : !0
    );
  }
  function Ju(e, t, n) {
    var s = !1,
      l = tn,
      a = t.contextType;
    return (
      typeof a == "object" && a !== null
        ? (a = mt(a))
        : ((l = Ze(t) ? gn : We.current),
          (s = t.contextTypes),
          (a = (s = s != null) ? Bn(e, l) : tn)),
      (t = new t(n, a)),
      (e.memoizedState =
        t.state !== null && t.state !== void 0 ? t.state : null),
      (t.updater = Us),
      (e.stateNode = t),
      (t._reactInternals = e),
      s &&
        ((e = e.stateNode),
        (e.__reactInternalMemoizedUnmaskedChildContext = l),
        (e.__reactInternalMemoizedMaskedChildContext = a)),
      t
    );
  }
  function Xu(e, t, n, s) {
    ((e = t.state),
      typeof t.componentWillReceiveProps == "function" &&
        t.componentWillReceiveProps(n, s),
      typeof t.UNSAFE_componentWillReceiveProps == "function" &&
        t.UNSAFE_componentWillReceiveProps(n, s),
      t.state !== e && Us.enqueueReplaceState(t, t.state, null));
  }
  function Ui(e, t, n, s) {
    var l = e.stateNode;
    ((l.props = n), (l.state = e.memoizedState), (l.refs = {}), Pi(e));
    var a = t.contextType;
    (typeof a == "object" && a !== null
      ? (l.context = mt(a))
      : ((a = Ze(t) ? gn : We.current), (l.context = Bn(e, a))),
      (l.state = e.memoizedState),
      (a = t.getDerivedStateFromProps),
      typeof a == "function" && (Bi(e, t, a, n), (l.state = e.memoizedState)),
      typeof t.getDerivedStateFromProps == "function" ||
        typeof l.getSnapshotBeforeUpdate == "function" ||
        (typeof l.UNSAFE_componentWillMount != "function" &&
          typeof l.componentWillMount != "function") ||
        ((t = l.state),
        typeof l.componentWillMount == "function" && l.componentWillMount(),
        typeof l.UNSAFE_componentWillMount == "function" &&
          l.UNSAFE_componentWillMount(),
        t !== l.state && Us.enqueueReplaceState(l, l.state, null),
        Rs(e, n, l, s),
        (l.state = e.memoizedState)),
      typeof l.componentDidMount == "function" && (e.flags |= 4194308));
  }
  function Yn(e, t) {
    try {
      var n = "",
        s = t;
      do ((n += pe(s)), (s = s.return));
      while (s);
      var l = n;
    } catch (a) {
      l =
        `
Error generating stack: ` +
        a.message +
        `
` +
        a.stack;
    }
    return { value: e, source: t, stack: l, digest: null };
  }
  function Vi(e, t, n) {
    return { value: e, source: null, stack: n ?? null, digest: t ?? null };
  }
  function Wi(e, t) {
    try {
      console.error(t.value);
    } catch (n) {
      setTimeout(function () {
        throw n;
      });
    }
  }
  var ap = typeof WeakMap == "function" ? WeakMap : Map;
  function Zu(e, t, n) {
    ((n = Ut(-1, n)), (n.tag = 3), (n.payload = { element: null }));
    var s = t.value;
    return (
      (n.callback = function () {
        (Ys || ((Ys = !0), (la = s)), Wi(e, t));
      }),
      n
    );
  }
  function qu(e, t, n) {
    ((n = Ut(-1, n)), (n.tag = 3));
    var s = e.type.getDerivedStateFromError;
    if (typeof s == "function") {
      var l = t.value;
      ((n.payload = function () {
        return s(l);
      }),
        (n.callback = function () {
          Wi(e, t);
        }));
    }
    var a = e.stateNode;
    return (
      a !== null &&
        typeof a.componentDidCatch == "function" &&
        (n.callback = function () {
          (Wi(e, t),
            typeof s != "function" &&
              (an === null ? (an = new Set([this])) : an.add(this)));
          var d = t.stack;
          this.componentDidCatch(t.value, {
            componentStack: d !== null ? d : "",
          });
        }),
      n
    );
  }
  function ec(e, t, n) {
    var s = e.pingCache;
    if (s === null) {
      s = e.pingCache = new ap();
      var l = new Set();
      s.set(t, l);
    } else ((l = s.get(t)), l === void 0 && ((l = new Set()), s.set(t, l)));
    l.has(n) || (l.add(n), (e = Np.bind(null, e, t, n)), t.then(e, e));
  }
  function tc(e) {
    do {
      var t;
      if (
        ((t = e.tag === 13) &&
          ((t = e.memoizedState),
          (t = t !== null ? t.dehydrated !== null : !0)),
        t)
      )
        return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function nc(e, t, n, s, l) {
    return e.mode & 1
      ? ((e.flags |= 65536), (e.lanes = l), e)
      : (e === t
          ? (e.flags |= 65536)
          : ((e.flags |= 128),
            (n.flags |= 131072),
            (n.flags &= -52805),
            n.tag === 1 &&
              (n.alternate === null
                ? (n.tag = 17)
                : ((t = Ut(-1, 1)), (t.tag = 2), sn(n, t, 1))),
            (n.lanes |= 1)),
        e);
  }
  var op = R.ReactCurrentOwner,
    qe = !1;
  function Ge(e, t, n, s) {
    t.child = e === null ? wu(t, null, n, s) : Hn(t, e.child, n, s);
  }
  function rc(e, t, n, s, l) {
    n = n.render;
    var a = t.ref;
    return (
      Kn(t, l),
      (s = Ri(e, t, n, s, a, l)),
      (n = Oi()),
      e !== null && !qe
        ? ((t.updateQueue = e.updateQueue),
          (t.flags &= -2053),
          (e.lanes &= ~l),
          Vt(e, t, l))
        : (Se && n && vi(t), (t.flags |= 1), Ge(e, t, s, l), t.child)
    );
  }
  function sc(e, t, n, s, l) {
    if (e === null) {
      var a = n.type;
      return typeof a == "function" &&
        !fa(a) &&
        a.defaultProps === void 0 &&
        n.compare === null &&
        n.defaultProps === void 0
        ? ((t.tag = 15), (t.type = a), lc(e, t, a, s, l))
        : ((e = tl(n.type, null, s, t, t.mode, l)),
          (e.ref = t.ref),
          (e.return = t),
          (t.child = e));
    }
    if (((a = e.child), !(e.lanes & l))) {
      var d = a.memoizedProps;
      if (
        ((n = n.compare), (n = n !== null ? n : Cr), n(d, s) && e.ref === t.ref)
      )
        return Vt(e, t, l);
    }
    return (
      (t.flags |= 1),
      (e = dn(a, s)),
      (e.ref = t.ref),
      (e.return = t),
      (t.child = e)
    );
  }
  function lc(e, t, n, s, l) {
    if (e !== null) {
      var a = e.memoizedProps;
      if (Cr(a, s) && e.ref === t.ref)
        if (((qe = !1), (t.pendingProps = s = a), (e.lanes & l) !== 0))
          e.flags & 131072 && (qe = !0);
        else return ((t.lanes = e.lanes), Vt(e, t, l));
    }
    return Hi(e, t, n, s, l);
  }
  function ic(e, t, n) {
    var s = t.pendingProps,
      l = s.children,
      a = e !== null ? e.memoizedState : null;
    if (s.mode === "hidden")
      if (!(t.mode & 1))
        ((t.memoizedState = {
          baseLanes: 0,
          cachePool: null,
          transitions: null,
        }),
          je(Xn, ot),
          (ot |= n));
      else {
        if (!(n & 1073741824))
          return (
            (e = a !== null ? a.baseLanes | n : n),
            (t.lanes = t.childLanes = 1073741824),
            (t.memoizedState = {
              baseLanes: e,
              cachePool: null,
              transitions: null,
            }),
            (t.updateQueue = null),
            je(Xn, ot),
            (ot |= e),
            null
          );
        ((t.memoizedState = {
          baseLanes: 0,
          cachePool: null,
          transitions: null,
        }),
          (s = a !== null ? a.baseLanes : n),
          je(Xn, ot),
          (ot |= s));
      }
    else
      (a !== null ? ((s = a.baseLanes | n), (t.memoizedState = null)) : (s = n),
        je(Xn, ot),
        (ot |= s));
    return (Ge(e, t, l, n), t.child);
  }
  function ac(e, t) {
    var n = t.ref;
    ((e === null && n !== null) || (e !== null && e.ref !== n)) &&
      ((t.flags |= 512), (t.flags |= 2097152));
  }
  function Hi(e, t, n, s, l) {
    var a = Ze(n) ? gn : We.current;
    return (
      (a = Bn(t, a)),
      Kn(t, l),
      (n = Ri(e, t, n, s, a, l)),
      (s = Oi()),
      e !== null && !qe
        ? ((t.updateQueue = e.updateQueue),
          (t.flags &= -2053),
          (e.lanes &= ~l),
          Vt(e, t, l))
        : (Se && s && vi(t), (t.flags |= 1), Ge(e, t, n, l), t.child)
    );
  }
  function oc(e, t, n, s, l) {
    if (Ze(n)) {
      var a = !0;
      Es(t);
    } else a = !1;
    if ((Kn(t, l), t.stateNode === null))
      (Ws(e, t), Ju(t, n, s), Ui(t, n, s, l), (s = !0));
    else if (e === null) {
      var d = t.stateNode,
        y = t.memoizedProps;
      d.props = y;
      var j = d.context,
        D = n.contextType;
      typeof D == "object" && D !== null
        ? (D = mt(D))
        : ((D = Ze(n) ? gn : We.current), (D = Bn(t, D)));
      var F = n.getDerivedStateFromProps,
        z =
          typeof F == "function" ||
          typeof d.getSnapshotBeforeUpdate == "function";
      (z ||
        (typeof d.UNSAFE_componentWillReceiveProps != "function" &&
          typeof d.componentWillReceiveProps != "function") ||
        ((y !== s || j !== D) && Xu(t, d, s, D)),
        (rn = !1));
      var M = t.memoizedState;
      ((d.state = M),
        Rs(t, s, d, l),
        (j = t.memoizedState),
        y !== s || M !== j || Xe.current || rn
          ? (typeof F == "function" && (Bi(t, n, F, s), (j = t.memoizedState)),
            (y = rn || Yu(t, n, y, s, M, j, D))
              ? (z ||
                  (typeof d.UNSAFE_componentWillMount != "function" &&
                    typeof d.componentWillMount != "function") ||
                  (typeof d.componentWillMount == "function" &&
                    d.componentWillMount(),
                  typeof d.UNSAFE_componentWillMount == "function" &&
                    d.UNSAFE_componentWillMount()),
                typeof d.componentDidMount == "function" &&
                  (t.flags |= 4194308))
              : (typeof d.componentDidMount == "function" &&
                  (t.flags |= 4194308),
                (t.memoizedProps = s),
                (t.memoizedState = j)),
            (d.props = s),
            (d.state = j),
            (d.context = D),
            (s = y))
          : (typeof d.componentDidMount == "function" && (t.flags |= 4194308),
            (s = !1)));
    } else {
      ((d = t.stateNode),
        Su(e, t),
        (y = t.memoizedProps),
        (D = t.type === t.elementType ? y : St(t.type, y)),
        (d.props = D),
        (z = t.pendingProps),
        (M = d.context),
        (j = n.contextType),
        typeof j == "object" && j !== null
          ? (j = mt(j))
          : ((j = Ze(n) ? gn : We.current), (j = Bn(t, j))));
      var Y = n.getDerivedStateFromProps;
      ((F =
        typeof Y == "function" ||
        typeof d.getSnapshotBeforeUpdate == "function") ||
        (typeof d.UNSAFE_componentWillReceiveProps != "function" &&
          typeof d.componentWillReceiveProps != "function") ||
        ((y !== z || M !== j) && Xu(t, d, s, j)),
        (rn = !1),
        (M = t.memoizedState),
        (d.state = M),
        Rs(t, s, d, l));
      var Z = t.memoizedState;
      y !== z || M !== Z || Xe.current || rn
        ? (typeof Y == "function" && (Bi(t, n, Y, s), (Z = t.memoizedState)),
          (D = rn || Yu(t, n, D, s, M, Z, j) || !1)
            ? (F ||
                (typeof d.UNSAFE_componentWillUpdate != "function" &&
                  typeof d.componentWillUpdate != "function") ||
                (typeof d.componentWillUpdate == "function" &&
                  d.componentWillUpdate(s, Z, j),
                typeof d.UNSAFE_componentWillUpdate == "function" &&
                  d.UNSAFE_componentWillUpdate(s, Z, j)),
              typeof d.componentDidUpdate == "function" && (t.flags |= 4),
              typeof d.getSnapshotBeforeUpdate == "function" &&
                (t.flags |= 1024))
            : (typeof d.componentDidUpdate != "function" ||
                (y === e.memoizedProps && M === e.memoizedState) ||
                (t.flags |= 4),
              typeof d.getSnapshotBeforeUpdate != "function" ||
                (y === e.memoizedProps && M === e.memoizedState) ||
                (t.flags |= 1024),
              (t.memoizedProps = s),
              (t.memoizedState = Z)),
          (d.props = s),
          (d.state = Z),
          (d.context = j),
          (s = D))
        : (typeof d.componentDidUpdate != "function" ||
            (y === e.memoizedProps && M === e.memoizedState) ||
            (t.flags |= 4),
          typeof d.getSnapshotBeforeUpdate != "function" ||
            (y === e.memoizedProps && M === e.memoizedState) ||
            (t.flags |= 1024),
          (s = !1));
    }
    return Qi(e, t, n, s, a, l);
  }
  function Qi(e, t, n, s, l, a) {
    ac(e, t);
    var d = (t.flags & 128) !== 0;
    if (!s && !d) return (l && pu(t, n, !1), Vt(e, t, a));
    ((s = t.stateNode), (op.current = t));
    var y =
      d && typeof n.getDerivedStateFromError != "function" ? null : s.render();
    return (
      (t.flags |= 1),
      e !== null && d
        ? ((t.child = Hn(t, e.child, null, a)), (t.child = Hn(t, null, y, a)))
        : Ge(e, t, y, a),
      (t.memoizedState = s.state),
      l && pu(t, n, !0),
      t.child
    );
  }
  function uc(e) {
    var t = e.stateNode;
    (t.pendingContext
      ? du(e, t.pendingContext, t.pendingContext !== t.context)
      : t.context && du(e, t.context, !1),
      _i(e, t.containerInfo));
  }
  function cc(e, t, n, s, l) {
    return (Wn(), wi(l), (t.flags |= 256), Ge(e, t, n, s), t.child);
  }
  var Ki = { dehydrated: null, treeContext: null, retryLane: 0 };
  function Gi(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function dc(e, t, n) {
    var s = t.pendingProps,
      l = Ce.current,
      a = !1,
      d = (t.flags & 128) !== 0,
      y;
    if (
      ((y = d) ||
        (y = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0),
      y
        ? ((a = !0), (t.flags &= -129))
        : (e === null || e.memoizedState !== null) && (l |= 1),
      je(Ce, l & 1),
      e === null)
    )
      return (
        Ni(t),
        (e = t.memoizedState),
        e !== null && ((e = e.dehydrated), e !== null)
          ? (t.mode & 1
              ? e.data === "$!"
                ? (t.lanes = 8)
                : (t.lanes = 1073741824)
              : (t.lanes = 1),
            null)
          : ((d = s.children),
            (e = s.fallback),
            a
              ? ((s = t.mode),
                (a = t.child),
                (d = { mode: "hidden", children: d }),
                !(s & 1) && a !== null
                  ? ((a.childLanes = 0), (a.pendingProps = d))
                  : (a = nl(d, s, 0, null)),
                (e = En(e, s, n, null)),
                (a.return = t),
                (e.return = t),
                (a.sibling = e),
                (t.child = a),
                (t.child.memoizedState = Gi(n)),
                (t.memoizedState = Ki),
                e)
              : Yi(t, d))
      );
    if (((l = e.memoizedState), l !== null && ((y = l.dehydrated), y !== null)))
      return up(e, t, d, s, y, l, n);
    if (a) {
      ((a = s.fallback), (d = t.mode), (l = e.child), (y = l.sibling));
      var j = { mode: "hidden", children: s.children };
      return (
        !(d & 1) && t.child !== l
          ? ((s = t.child),
            (s.childLanes = 0),
            (s.pendingProps = j),
            (t.deletions = null))
          : ((s = dn(l, j)), (s.subtreeFlags = l.subtreeFlags & 14680064)),
        y !== null ? (a = dn(y, a)) : ((a = En(a, d, n, null)), (a.flags |= 2)),
        (a.return = t),
        (s.return = t),
        (s.sibling = a),
        (t.child = s),
        (s = a),
        (a = t.child),
        (d = e.child.memoizedState),
        (d =
          d === null
            ? Gi(n)
            : {
                baseLanes: d.baseLanes | n,
                cachePool: null,
                transitions: d.transitions,
              }),
        (a.memoizedState = d),
        (a.childLanes = e.childLanes & ~n),
        (t.memoizedState = Ki),
        s
      );
    }
    return (
      (a = e.child),
      (e = a.sibling),
      (s = dn(a, { mode: "visible", children: s.children })),
      !(t.mode & 1) && (s.lanes = n),
      (s.return = t),
      (s.sibling = null),
      e !== null &&
        ((n = t.deletions),
        n === null ? ((t.deletions = [e]), (t.flags |= 16)) : n.push(e)),
      (t.child = s),
      (t.memoizedState = null),
      s
    );
  }
  function Yi(e, t) {
    return (
      (t = nl({ mode: "visible", children: t }, e.mode, 0, null)),
      (t.return = e),
      (e.child = t)
    );
  }
  function Vs(e, t, n, s) {
    return (
      s !== null && wi(s),
      Hn(t, e.child, null, n),
      (e = Yi(t, t.pendingProps.children)),
      (e.flags |= 2),
      (t.memoizedState = null),
      e
    );
  }
  function up(e, t, n, s, l, a, d) {
    if (n)
      return t.flags & 256
        ? ((t.flags &= -257), (s = Vi(Error(u(422)))), Vs(e, t, d, s))
        : t.memoizedState !== null
          ? ((t.child = e.child), (t.flags |= 128), null)
          : ((a = s.fallback),
            (l = t.mode),
            (s = nl({ mode: "visible", children: s.children }, l, 0, null)),
            (a = En(a, l, d, null)),
            (a.flags |= 2),
            (s.return = t),
            (a.return = t),
            (s.sibling = a),
            (t.child = s),
            t.mode & 1 && Hn(t, e.child, null, d),
            (t.child.memoizedState = Gi(d)),
            (t.memoizedState = Ki),
            a);
    if (!(t.mode & 1)) return Vs(e, t, d, null);
    if (l.data === "$!") {
      if (((s = l.nextSibling && l.nextSibling.dataset), s)) var y = s.dgst;
      return (
        (s = y),
        (a = Error(u(419))),
        (s = Vi(a, s, void 0)),
        Vs(e, t, d, s)
      );
    }
    if (((y = (d & e.childLanes) !== 0), qe || y)) {
      if (((s = Re), s !== null)) {
        switch (d & -d) {
          case 4:
            l = 2;
            break;
          case 16:
            l = 8;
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
            l = 32;
            break;
          case 536870912:
            l = 268435456;
            break;
          default:
            l = 0;
        }
        ((l = l & (s.suspendedLanes | d) ? 0 : l),
          l !== 0 &&
            l !== a.retryLane &&
            ((a.retryLane = l), Bt(e, l), It(s, e, l, -1)));
      }
      return (da(), (s = Vi(Error(u(421)))), Vs(e, t, d, s));
    }
    return l.data === "$?"
      ? ((t.flags |= 128),
        (t.child = e.child),
        (t = wp.bind(null, e)),
        (l._reactRetry = t),
        null)
      : ((e = a.treeContext),
        (at = qt(l.nextSibling)),
        (it = t),
        (Se = !0),
        (kt = null),
        e !== null &&
          ((ft[pt++] = Ft),
          (ft[pt++] = zt),
          (ft[pt++] = yn),
          (Ft = e.id),
          (zt = e.overflow),
          (yn = t)),
        (t = Yi(t, s.children)),
        (t.flags |= 4096),
        t);
  }
  function fc(e, t, n) {
    e.lanes |= t;
    var s = e.alternate;
    (s !== null && (s.lanes |= t), Ei(e.return, t, n));
  }
  function Ji(e, t, n, s, l) {
    var a = e.memoizedState;
    a === null
      ? (e.memoizedState = {
          isBackwards: t,
          rendering: null,
          renderingStartTime: 0,
          last: s,
          tail: n,
          tailMode: l,
        })
      : ((a.isBackwards = t),
        (a.rendering = null),
        (a.renderingStartTime = 0),
        (a.last = s),
        (a.tail = n),
        (a.tailMode = l));
  }
  function pc(e, t, n) {
    var s = t.pendingProps,
      l = s.revealOrder,
      a = s.tail;
    if ((Ge(e, t, s.children, n), (s = Ce.current), s & 2))
      ((s = (s & 1) | 2), (t.flags |= 128));
    else {
      if (e !== null && e.flags & 128)
        e: for (e = t.child; e !== null; ) {
          if (e.tag === 13) e.memoizedState !== null && fc(e, n, t);
          else if (e.tag === 19) fc(e, n, t);
          else if (e.child !== null) {
            ((e.child.return = e), (e = e.child));
            continue;
          }
          if (e === t) break e;
          for (; e.sibling === null; ) {
            if (e.return === null || e.return === t) break e;
            e = e.return;
          }
          ((e.sibling.return = e.return), (e = e.sibling));
        }
      s &= 1;
    }
    if ((je(Ce, s), !(t.mode & 1))) t.memoizedState = null;
    else
      switch (l) {
        case "forwards":
          for (n = t.child, l = null; n !== null; )
            ((e = n.alternate),
              e !== null && Os(e) === null && (l = n),
              (n = n.sibling));
          ((n = l),
            n === null
              ? ((l = t.child), (t.child = null))
              : ((l = n.sibling), (n.sibling = null)),
            Ji(t, !1, l, n, a));
          break;
        case "backwards":
          for (n = null, l = t.child, t.child = null; l !== null; ) {
            if (((e = l.alternate), e !== null && Os(e) === null)) {
              t.child = l;
              break;
            }
            ((e = l.sibling), (l.sibling = n), (n = l), (l = e));
          }
          Ji(t, !0, n, null, a);
          break;
        case "together":
          Ji(t, !1, null, null, void 0);
          break;
        default:
          t.memoizedState = null;
      }
    return t.child;
  }
  function Ws(e, t) {
    !(t.mode & 1) &&
      e !== null &&
      ((e.alternate = null), (t.alternate = null), (t.flags |= 2));
  }
  function Vt(e, t, n) {
    if (
      (e !== null && (t.dependencies = e.dependencies),
      (wn |= t.lanes),
      !(n & t.childLanes))
    )
      return null;
    if (e !== null && t.child !== e.child) throw Error(u(153));
    if (t.child !== null) {
      for (
        e = t.child, n = dn(e, e.pendingProps), t.child = n, n.return = t;
        e.sibling !== null;
      )
        ((e = e.sibling),
          (n = n.sibling = dn(e, e.pendingProps)),
          (n.return = t));
      n.sibling = null;
    }
    return t.child;
  }
  function cp(e, t, n) {
    switch (t.tag) {
      case 3:
        (uc(t), Wn());
        break;
      case 5:
        Iu(t);
        break;
      case 1:
        Ze(t.type) && Es(t);
        break;
      case 4:
        _i(t, t.stateNode.containerInfo);
        break;
      case 10:
        var s = t.type._context,
          l = t.memoizedProps.value;
        (je(Ts, s._currentValue), (s._currentValue = l));
        break;
      case 13:
        if (((s = t.memoizedState), s !== null))
          return s.dehydrated !== null
            ? (je(Ce, Ce.current & 1), (t.flags |= 128), null)
            : n & t.child.childLanes
              ? dc(e, t, n)
              : (je(Ce, Ce.current & 1),
                (e = Vt(e, t, n)),
                e !== null ? e.sibling : null);
        je(Ce, Ce.current & 1);
        break;
      case 19:
        if (((s = (n & t.childLanes) !== 0), e.flags & 128)) {
          if (s) return pc(e, t, n);
          t.flags |= 128;
        }
        if (
          ((l = t.memoizedState),
          l !== null &&
            ((l.rendering = null), (l.tail = null), (l.lastEffect = null)),
          je(Ce, Ce.current),
          s)
        )
          break;
        return null;
      case 22:
      case 23:
        return ((t.lanes = 0), ic(e, t, n));
    }
    return Vt(e, t, n);
  }
  var mc, Xi, hc, gc;
  ((mc = function (e, t) {
    for (var n = t.child; n !== null; ) {
      if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode);
      else if (n.tag !== 4 && n.child !== null) {
        ((n.child.return = n), (n = n.child));
        continue;
      }
      if (n === t) break;
      for (; n.sibling === null; ) {
        if (n.return === null || n.return === t) return;
        n = n.return;
      }
      ((n.sibling.return = n.return), (n = n.sibling));
    }
  }),
    (Xi = function () {}),
    (hc = function (e, t, n, s) {
      var l = e.memoizedProps;
      if (l !== s) {
        ((e = t.stateNode), jn(Tt.current));
        var a = null;
        switch (n) {
          case "input":
            ((l = El(e, l)), (s = El(e, s)), (a = []));
            break;
          case "select":
            ((l = G({}, l, { value: void 0 })),
              (s = G({}, s, { value: void 0 })),
              (a = []));
            break;
          case "textarea":
            ((l = _l(e, l)), (s = _l(e, s)), (a = []));
            break;
          default:
            typeof l.onClick != "function" &&
              typeof s.onClick == "function" &&
              (e.onclick = ks);
        }
        bl(n, s);
        var d;
        n = null;
        for (D in l)
          if (!s.hasOwnProperty(D) && l.hasOwnProperty(D) && l[D] != null)
            if (D === "style") {
              var y = l[D];
              for (d in y) y.hasOwnProperty(d) && (n || (n = {}), (n[d] = ""));
            } else
              D !== "dangerouslySetInnerHTML" &&
                D !== "children" &&
                D !== "suppressContentEditableWarning" &&
                D !== "suppressHydrationWarning" &&
                D !== "autoFocus" &&
                (f.hasOwnProperty(D)
                  ? a || (a = [])
                  : (a = a || []).push(D, null));
        for (D in s) {
          var j = s[D];
          if (
            ((y = l != null ? l[D] : void 0),
            s.hasOwnProperty(D) && j !== y && (j != null || y != null))
          )
            if (D === "style")
              if (y) {
                for (d in y)
                  !y.hasOwnProperty(d) ||
                    (j && j.hasOwnProperty(d)) ||
                    (n || (n = {}), (n[d] = ""));
                for (d in j)
                  j.hasOwnProperty(d) &&
                    y[d] !== j[d] &&
                    (n || (n = {}), (n[d] = j[d]));
              } else (n || (a || (a = []), a.push(D, n)), (n = j));
            else
              D === "dangerouslySetInnerHTML"
                ? ((j = j ? j.__html : void 0),
                  (y = y ? y.__html : void 0),
                  j != null && y !== j && (a = a || []).push(D, j))
                : D === "children"
                  ? (typeof j != "string" && typeof j != "number") ||
                    (a = a || []).push(D, "" + j)
                  : D !== "suppressContentEditableWarning" &&
                    D !== "suppressHydrationWarning" &&
                    (f.hasOwnProperty(D)
                      ? (j != null && D === "onScroll" && Ne("scroll", e),
                        a || y === j || (a = []))
                      : (a = a || []).push(D, j));
        }
        n && (a = a || []).push("style", n);
        var D = a;
        (t.updateQueue = D) && (t.flags |= 4);
      }
    }),
    (gc = function (e, t, n, s) {
      n !== s && (t.flags |= 4);
    }));
  function zr(e, t) {
    if (!Se)
      switch (e.tailMode) {
        case "hidden":
          t = e.tail;
          for (var n = null; t !== null; )
            (t.alternate !== null && (n = t), (t = t.sibling));
          n === null ? (e.tail = null) : (n.sibling = null);
          break;
        case "collapsed":
          n = e.tail;
          for (var s = null; n !== null; )
            (n.alternate !== null && (s = n), (n = n.sibling));
          s === null
            ? t || e.tail === null
              ? (e.tail = null)
              : (e.tail.sibling = null)
            : (s.sibling = null);
      }
  }
  function Qe(e) {
    var t = e.alternate !== null && e.alternate.child === e.child,
      n = 0,
      s = 0;
    if (t)
      for (var l = e.child; l !== null; )
        ((n |= l.lanes | l.childLanes),
          (s |= l.subtreeFlags & 14680064),
          (s |= l.flags & 14680064),
          (l.return = e),
          (l = l.sibling));
    else
      for (l = e.child; l !== null; )
        ((n |= l.lanes | l.childLanes),
          (s |= l.subtreeFlags),
          (s |= l.flags),
          (l.return = e),
          (l = l.sibling));
    return ((e.subtreeFlags |= s), (e.childLanes = n), t);
  }
  function dp(e, t, n) {
    var s = t.pendingProps;
    switch ((xi(t), t.tag)) {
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
        return (Qe(t), null);
      case 1:
        return (Ze(t.type) && Cs(), Qe(t), null);
      case 3:
        return (
          (s = t.stateNode),
          Gn(),
          we(Xe),
          we(We),
          Ti(),
          s.pendingContext &&
            ((s.context = s.pendingContext), (s.pendingContext = null)),
          (e === null || e.child === null) &&
            ($s(t)
              ? (t.flags |= 4)
              : e === null ||
                (e.memoizedState.isDehydrated && !(t.flags & 256)) ||
                ((t.flags |= 1024), kt !== null && (oa(kt), (kt = null)))),
          Xi(e, t),
          Qe(t),
          null
        );
      case 5:
        $i(t);
        var l = jn(Rr.current);
        if (((n = t.type), e !== null && t.stateNode != null))
          (hc(e, t, n, s, l),
            e.ref !== t.ref && ((t.flags |= 512), (t.flags |= 2097152)));
        else {
          if (!s) {
            if (t.stateNode === null) throw Error(u(166));
            return (Qe(t), null);
          }
          if (((e = jn(Tt.current)), $s(t))) {
            ((s = t.stateNode), (n = t.type));
            var a = t.memoizedProps;
            switch (((s[bt] = t), (s[$r] = a), (e = (t.mode & 1) !== 0), n)) {
              case "dialog":
                (Ne("cancel", s), Ne("close", s));
                break;
              case "iframe":
              case "object":
              case "embed":
                Ne("load", s);
                break;
              case "video":
              case "audio":
                for (l = 0; l < Ir.length; l++) Ne(Ir[l], s);
                break;
              case "source":
                Ne("error", s);
                break;
              case "img":
              case "image":
              case "link":
                (Ne("error", s), Ne("load", s));
                break;
              case "details":
                Ne("toggle", s);
                break;
              case "input":
                (Ya(s, a), Ne("invalid", s));
                break;
              case "select":
                ((s._wrapperState = { wasMultiple: !!a.multiple }),
                  Ne("invalid", s));
                break;
              case "textarea":
                (Za(s, a), Ne("invalid", s));
            }
            (bl(n, a), (l = null));
            for (var d in a)
              if (a.hasOwnProperty(d)) {
                var y = a[d];
                d === "children"
                  ? typeof y == "string"
                    ? s.textContent !== y &&
                      (a.suppressHydrationWarning !== !0 &&
                        ws(s.textContent, y, e),
                      (l = ["children", y]))
                    : typeof y == "number" &&
                      s.textContent !== "" + y &&
                      (a.suppressHydrationWarning !== !0 &&
                        ws(s.textContent, y, e),
                      (l = ["children", "" + y]))
                  : f.hasOwnProperty(d) &&
                    y != null &&
                    d === "onScroll" &&
                    Ne("scroll", s);
              }
            switch (n) {
              case "input":
                (qr(s), Xa(s, a, !0));
                break;
              case "textarea":
                (qr(s), eo(s));
                break;
              case "select":
              case "option":
                break;
              default:
                typeof a.onClick == "function" && (s.onclick = ks);
            }
            ((s = l), (t.updateQueue = s), s !== null && (t.flags |= 4));
          } else {
            ((d = l.nodeType === 9 ? l : l.ownerDocument),
              e === "http://www.w3.org/1999/xhtml" && (e = to(n)),
              e === "http://www.w3.org/1999/xhtml"
                ? n === "script"
                  ? ((e = d.createElement("div")),
                    (e.innerHTML = "<script><\/script>"),
                    (e = e.removeChild(e.firstChild)))
                  : typeof s.is == "string"
                    ? (e = d.createElement(n, { is: s.is }))
                    : ((e = d.createElement(n)),
                      n === "select" &&
                        ((d = e),
                        s.multiple
                          ? (d.multiple = !0)
                          : s.size && (d.size = s.size)))
                : (e = d.createElementNS(e, n)),
              (e[bt] = t),
              (e[$r] = s),
              mc(e, t, !1, !1),
              (t.stateNode = e));
            e: {
              switch (((d = Tl(n, s)), n)) {
                case "dialog":
                  (Ne("cancel", e), Ne("close", e), (l = s));
                  break;
                case "iframe":
                case "object":
                case "embed":
                  (Ne("load", e), (l = s));
                  break;
                case "video":
                case "audio":
                  for (l = 0; l < Ir.length; l++) Ne(Ir[l], e);
                  l = s;
                  break;
                case "source":
                  (Ne("error", e), (l = s));
                  break;
                case "img":
                case "image":
                case "link":
                  (Ne("error", e), Ne("load", e), (l = s));
                  break;
                case "details":
                  (Ne("toggle", e), (l = s));
                  break;
                case "input":
                  (Ya(e, s), (l = El(e, s)), Ne("invalid", e));
                  break;
                case "option":
                  l = s;
                  break;
                case "select":
                  ((e._wrapperState = { wasMultiple: !!s.multiple }),
                    (l = G({}, s, { value: void 0 })),
                    Ne("invalid", e));
                  break;
                case "textarea":
                  (Za(e, s), (l = _l(e, s)), Ne("invalid", e));
                  break;
                default:
                  l = s;
              }
              (bl(n, l), (y = l));
              for (a in y)
                if (y.hasOwnProperty(a)) {
                  var j = y[a];
                  a === "style"
                    ? so(e, j)
                    : a === "dangerouslySetInnerHTML"
                      ? ((j = j ? j.__html : void 0), j != null && no(e, j))
                      : a === "children"
                        ? typeof j == "string"
                          ? (n !== "textarea" || j !== "") && or(e, j)
                          : typeof j == "number" && or(e, "" + j)
                        : a !== "suppressContentEditableWarning" &&
                          a !== "suppressHydrationWarning" &&
                          a !== "autoFocus" &&
                          (f.hasOwnProperty(a)
                            ? j != null && a === "onScroll" && Ne("scroll", e)
                            : j != null && C(e, a, j, d));
                }
              switch (n) {
                case "input":
                  (qr(e), Xa(e, s, !1));
                  break;
                case "textarea":
                  (qr(e), eo(e));
                  break;
                case "option":
                  s.value != null && e.setAttribute("value", "" + ye(s.value));
                  break;
                case "select":
                  ((e.multiple = !!s.multiple),
                    (a = s.value),
                    a != null
                      ? _n(e, !!s.multiple, a, !1)
                      : s.defaultValue != null &&
                        _n(e, !!s.multiple, s.defaultValue, !0));
                  break;
                default:
                  typeof l.onClick == "function" && (e.onclick = ks);
              }
              switch (n) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  s = !!s.autoFocus;
                  break e;
                case "img":
                  s = !0;
                  break e;
                default:
                  s = !1;
              }
            }
            s && (t.flags |= 4);
          }
          t.ref !== null && ((t.flags |= 512), (t.flags |= 2097152));
        }
        return (Qe(t), null);
      case 6:
        if (e && t.stateNode != null) gc(e, t, e.memoizedProps, s);
        else {
          if (typeof s != "string" && t.stateNode === null) throw Error(u(166));
          if (((n = jn(Rr.current)), jn(Tt.current), $s(t))) {
            if (
              ((s = t.stateNode),
              (n = t.memoizedProps),
              (s[bt] = t),
              (a = s.nodeValue !== n) && ((e = it), e !== null))
            )
              switch (e.tag) {
                case 3:
                  ws(s.nodeValue, n, (e.mode & 1) !== 0);
                  break;
                case 5:
                  e.memoizedProps.suppressHydrationWarning !== !0 &&
                    ws(s.nodeValue, n, (e.mode & 1) !== 0);
              }
            a && (t.flags |= 4);
          } else
            ((s = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(s)),
              (s[bt] = t),
              (t.stateNode = s));
        }
        return (Qe(t), null);
      case 13:
        if (
          (we(Ce),
          (s = t.memoizedState),
          e === null ||
            (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
        ) {
          if (Se && at !== null && t.mode & 1 && !(t.flags & 128))
            (xu(), Wn(), (t.flags |= 98560), (a = !1));
          else if (((a = $s(t)), s !== null && s.dehydrated !== null)) {
            if (e === null) {
              if (!a) throw Error(u(318));
              if (
                ((a = t.memoizedState),
                (a = a !== null ? a.dehydrated : null),
                !a)
              )
                throw Error(u(317));
              a[bt] = t;
            } else
              (Wn(),
                !(t.flags & 128) && (t.memoizedState = null),
                (t.flags |= 4));
            (Qe(t), (a = !1));
          } else (kt !== null && (oa(kt), (kt = null)), (a = !0));
          if (!a) return t.flags & 65536 ? t : null;
        }
        return t.flags & 128
          ? ((t.lanes = n), t)
          : ((s = s !== null),
            s !== (e !== null && e.memoizedState !== null) &&
              s &&
              ((t.child.flags |= 8192),
              t.mode & 1 &&
                (e === null || Ce.current & 1 ? De === 0 && (De = 3) : da())),
            t.updateQueue !== null && (t.flags |= 4),
            Qe(t),
            null);
      case 4:
        return (
          Gn(),
          Xi(e, t),
          e === null && Pr(t.stateNode.containerInfo),
          Qe(t),
          null
        );
      case 10:
        return (Ci(t.type._context), Qe(t), null);
      case 17:
        return (Ze(t.type) && Cs(), Qe(t), null);
      case 19:
        if ((we(Ce), (a = t.memoizedState), a === null)) return (Qe(t), null);
        if (((s = (t.flags & 128) !== 0), (d = a.rendering), d === null))
          if (s) zr(a, !1);
          else {
            if (De !== 0 || (e !== null && e.flags & 128))
              for (e = t.child; e !== null; ) {
                if (((d = Os(e)), d !== null)) {
                  for (
                    t.flags |= 128,
                      zr(a, !1),
                      s = d.updateQueue,
                      s !== null && ((t.updateQueue = s), (t.flags |= 4)),
                      t.subtreeFlags = 0,
                      s = n,
                      n = t.child;
                    n !== null;
                  )
                    ((a = n),
                      (e = s),
                      (a.flags &= 14680066),
                      (d = a.alternate),
                      d === null
                        ? ((a.childLanes = 0),
                          (a.lanes = e),
                          (a.child = null),
                          (a.subtreeFlags = 0),
                          (a.memoizedProps = null),
                          (a.memoizedState = null),
                          (a.updateQueue = null),
                          (a.dependencies = null),
                          (a.stateNode = null))
                        : ((a.childLanes = d.childLanes),
                          (a.lanes = d.lanes),
                          (a.child = d.child),
                          (a.subtreeFlags = 0),
                          (a.deletions = null),
                          (a.memoizedProps = d.memoizedProps),
                          (a.memoizedState = d.memoizedState),
                          (a.updateQueue = d.updateQueue),
                          (a.type = d.type),
                          (e = d.dependencies),
                          (a.dependencies =
                            e === null
                              ? null
                              : {
                                  lanes: e.lanes,
                                  firstContext: e.firstContext,
                                })),
                      (n = n.sibling));
                  return (je(Ce, (Ce.current & 1) | 2), t.child);
                }
                e = e.sibling;
              }
            a.tail !== null &&
              Pe() > Zn &&
              ((t.flags |= 128), (s = !0), zr(a, !1), (t.lanes = 4194304));
          }
        else {
          if (!s)
            if (((e = Os(d)), e !== null)) {
              if (
                ((t.flags |= 128),
                (s = !0),
                (n = e.updateQueue),
                n !== null && ((t.updateQueue = n), (t.flags |= 4)),
                zr(a, !0),
                a.tail === null &&
                  a.tailMode === "hidden" &&
                  !d.alternate &&
                  !Se)
              )
                return (Qe(t), null);
            } else
              2 * Pe() - a.renderingStartTime > Zn &&
                n !== 1073741824 &&
                ((t.flags |= 128), (s = !0), zr(a, !1), (t.lanes = 4194304));
          a.isBackwards
            ? ((d.sibling = t.child), (t.child = d))
            : ((n = a.last),
              n !== null ? (n.sibling = d) : (t.child = d),
              (a.last = d));
        }
        return a.tail !== null
          ? ((t = a.tail),
            (a.rendering = t),
            (a.tail = t.sibling),
            (a.renderingStartTime = Pe()),
            (t.sibling = null),
            (n = Ce.current),
            je(Ce, s ? (n & 1) | 2 : n & 1),
            t)
          : (Qe(t), null);
      case 22:
      case 23:
        return (
          ca(),
          (s = t.memoizedState !== null),
          e !== null && (e.memoizedState !== null) !== s && (t.flags |= 8192),
          s && t.mode & 1
            ? ot & 1073741824 &&
              (Qe(t), t.subtreeFlags & 6 && (t.flags |= 8192))
            : Qe(t),
          null
        );
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(u(156, t.tag));
  }
  function fp(e, t) {
    switch ((xi(t), t.tag)) {
      case 1:
        return (
          Ze(t.type) && Cs(),
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 3:
        return (
          Gn(),
          we(Xe),
          we(We),
          Ti(),
          (e = t.flags),
          e & 65536 && !(e & 128) ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 5:
        return ($i(t), null);
      case 13:
        if (
          (we(Ce), (e = t.memoizedState), e !== null && e.dehydrated !== null)
        ) {
          if (t.alternate === null) throw Error(u(340));
          Wn();
        }
        return (
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 19:
        return (we(Ce), null);
      case 4:
        return (Gn(), null);
      case 10:
        return (Ci(t.type._context), null);
      case 22:
      case 23:
        return (ca(), null);
      case 24:
        return null;
      default:
        return null;
    }
  }
  var Hs = !1,
    Ke = !1,
    pp = typeof WeakSet == "function" ? WeakSet : Set,
    J = null;
  function Jn(e, t) {
    var n = e.ref;
    if (n !== null)
      if (typeof n == "function")
        try {
          n(null);
        } catch (s) {
          Ie(e, t, s);
        }
      else n.current = null;
  }
  function Zi(e, t, n) {
    try {
      n();
    } catch (s) {
      Ie(e, t, s);
    }
  }
  var yc = !1;
  function mp(e, t) {
    if (((ci = ds), (e = Yo()), ni(e))) {
      if ("selectionStart" in e)
        var n = { start: e.selectionStart, end: e.selectionEnd };
      else
        e: {
          n = ((n = e.ownerDocument) && n.defaultView) || window;
          var s = n.getSelection && n.getSelection();
          if (s && s.rangeCount !== 0) {
            n = s.anchorNode;
            var l = s.anchorOffset,
              a = s.focusNode;
            s = s.focusOffset;
            try {
              (n.nodeType, a.nodeType);
            } catch {
              n = null;
              break e;
            }
            var d = 0,
              y = -1,
              j = -1,
              D = 0,
              F = 0,
              z = e,
              M = null;
            t: for (;;) {
              for (
                var Y;
                z !== n || (l !== 0 && z.nodeType !== 3) || (y = d + l),
                  z !== a || (s !== 0 && z.nodeType !== 3) || (j = d + s),
                  z.nodeType === 3 && (d += z.nodeValue.length),
                  (Y = z.firstChild) !== null;
              )
                ((M = z), (z = Y));
              for (;;) {
                if (z === e) break t;
                if (
                  (M === n && ++D === l && (y = d),
                  M === a && ++F === s && (j = d),
                  (Y = z.nextSibling) !== null)
                )
                  break;
                ((z = M), (M = z.parentNode));
              }
              z = Y;
            }
            n = y === -1 || j === -1 ? null : { start: y, end: j };
          } else n = null;
        }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (
      di = { focusedElem: e, selectionRange: n }, ds = !1, J = t;
      J !== null;
    )
      if (((t = J), (e = t.child), (t.subtreeFlags & 1028) !== 0 && e !== null))
        ((e.return = t), (J = e));
      else
        for (; J !== null; ) {
          t = J;
          try {
            var Z = t.alternate;
            if (t.flags & 1024)
              switch (t.tag) {
                case 0:
                case 11:
                case 15:
                  break;
                case 1:
                  if (Z !== null) {
                    var q = Z.memoizedProps,
                      _e = Z.memoizedState,
                      _ = t.stateNode,
                      S = _.getSnapshotBeforeUpdate(
                        t.elementType === t.type ? q : St(t.type, q),
                        _e,
                      );
                    _.__reactInternalSnapshotBeforeUpdate = S;
                  }
                  break;
                case 3:
                  var $ = t.stateNode.containerInfo;
                  $.nodeType === 1
                    ? ($.textContent = "")
                    : $.nodeType === 9 &&
                      $.documentElement &&
                      $.removeChild($.documentElement);
                  break;
                case 5:
                case 6:
                case 4:
                case 17:
                  break;
                default:
                  throw Error(u(163));
              }
          } catch (H) {
            Ie(t, t.return, H);
          }
          if (((e = t.sibling), e !== null)) {
            ((e.return = t.return), (J = e));
            break;
          }
          J = t.return;
        }
    return ((Z = yc), (yc = !1), Z);
  }
  function Br(e, t, n) {
    var s = t.updateQueue;
    if (((s = s !== null ? s.lastEffect : null), s !== null)) {
      var l = (s = s.next);
      do {
        if ((l.tag & e) === e) {
          var a = l.destroy;
          ((l.destroy = void 0), a !== void 0 && Zi(t, n, a));
        }
        l = l.next;
      } while (l !== s);
    }
  }
  function Qs(e, t) {
    if (
      ((t = t.updateQueue), (t = t !== null ? t.lastEffect : null), t !== null)
    ) {
      var n = (t = t.next);
      do {
        if ((n.tag & e) === e) {
          var s = n.create;
          n.destroy = s();
        }
        n = n.next;
      } while (n !== t);
    }
  }
  function qi(e) {
    var t = e.ref;
    if (t !== null) {
      var n = e.stateNode;
      switch (e.tag) {
        case 5:
          e = n;
          break;
        default:
          e = n;
      }
      typeof t == "function" ? t(e) : (t.current = e);
    }
  }
  function vc(e) {
    var t = e.alternate;
    (t !== null && ((e.alternate = null), vc(t)),
      (e.child = null),
      (e.deletions = null),
      (e.sibling = null),
      e.tag === 5 &&
        ((t = e.stateNode),
        t !== null &&
          (delete t[bt],
          delete t[$r],
          delete t[hi],
          delete t[Jf],
          delete t[Xf])),
      (e.stateNode = null),
      (e.return = null),
      (e.dependencies = null),
      (e.memoizedProps = null),
      (e.memoizedState = null),
      (e.pendingProps = null),
      (e.stateNode = null),
      (e.updateQueue = null));
  }
  function xc(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function jc(e) {
    e: for (;;) {
      for (; e.sibling === null; ) {
        if (e.return === null || xc(e.return)) return null;
        e = e.return;
      }
      for (
        e.sibling.return = e.return, e = e.sibling;
        e.tag !== 5 && e.tag !== 6 && e.tag !== 18;
      ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        ((e.child.return = e), (e = e.child));
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function ea(e, t, n) {
    var s = e.tag;
    if (s === 5 || s === 6)
      ((e = e.stateNode),
        t
          ? n.nodeType === 8
            ? n.parentNode.insertBefore(e, t)
            : n.insertBefore(e, t)
          : (n.nodeType === 8
              ? ((t = n.parentNode), t.insertBefore(e, n))
              : ((t = n), t.appendChild(e)),
            (n = n._reactRootContainer),
            n != null || t.onclick !== null || (t.onclick = ks)));
    else if (s !== 4 && ((e = e.child), e !== null))
      for (ea(e, t, n), e = e.sibling; e !== null; )
        (ea(e, t, n), (e = e.sibling));
  }
  function ta(e, t, n) {
    var s = e.tag;
    if (s === 5 || s === 6)
      ((e = e.stateNode), t ? n.insertBefore(e, t) : n.appendChild(e));
    else if (s !== 4 && ((e = e.child), e !== null))
      for (ta(e, t, n), e = e.sibling; e !== null; )
        (ta(e, t, n), (e = e.sibling));
  }
  var ze = null,
    Ct = !1;
  function ln(e, t, n) {
    for (n = n.child; n !== null; ) (Nc(e, t, n), (n = n.sibling));
  }
  function Nc(e, t, n) {
    if ($t && typeof $t.onCommitFiberUnmount == "function")
      try {
        $t.onCommitFiberUnmount(ls, n);
      } catch {}
    switch (n.tag) {
      case 5:
        Ke || Jn(n, t);
      case 6:
        var s = ze,
          l = Ct;
        ((ze = null),
          ln(e, t, n),
          (ze = s),
          (Ct = l),
          ze !== null &&
            (Ct
              ? ((e = ze),
                (n = n.stateNode),
                e.nodeType === 8
                  ? e.parentNode.removeChild(n)
                  : e.removeChild(n))
              : ze.removeChild(n.stateNode)));
        break;
      case 18:
        ze !== null &&
          (Ct
            ? ((e = ze),
              (n = n.stateNode),
              e.nodeType === 8
                ? mi(e.parentNode, n)
                : e.nodeType === 1 && mi(e, n),
              xr(e))
            : mi(ze, n.stateNode));
        break;
      case 4:
        ((s = ze),
          (l = Ct),
          (ze = n.stateNode.containerInfo),
          (Ct = !0),
          ln(e, t, n),
          (ze = s),
          (Ct = l));
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (
          !Ke &&
          ((s = n.updateQueue), s !== null && ((s = s.lastEffect), s !== null))
        ) {
          l = s = s.next;
          do {
            var a = l,
              d = a.destroy;
            ((a = a.tag),
              d !== void 0 && (a & 2 || a & 4) && Zi(n, t, d),
              (l = l.next));
          } while (l !== s);
        }
        ln(e, t, n);
        break;
      case 1:
        if (
          !Ke &&
          (Jn(n, t),
          (s = n.stateNode),
          typeof s.componentWillUnmount == "function")
        )
          try {
            ((s.props = n.memoizedProps),
              (s.state = n.memoizedState),
              s.componentWillUnmount());
          } catch (y) {
            Ie(n, t, y);
          }
        ln(e, t, n);
        break;
      case 21:
        ln(e, t, n);
        break;
      case 22:
        n.mode & 1
          ? ((Ke = (s = Ke) || n.memoizedState !== null), ln(e, t, n), (Ke = s))
          : ln(e, t, n);
        break;
      default:
        ln(e, t, n);
    }
  }
  function wc(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      (n === null && (n = e.stateNode = new pp()),
        t.forEach(function (s) {
          var l = kp.bind(null, e, s);
          n.has(s) || (n.add(s), s.then(l, l));
        }));
    }
  }
  function Et(e, t) {
    var n = t.deletions;
    if (n !== null)
      for (var s = 0; s < n.length; s++) {
        var l = n[s];
        try {
          var a = e,
            d = t,
            y = d;
          e: for (; y !== null; ) {
            switch (y.tag) {
              case 5:
                ((ze = y.stateNode), (Ct = !1));
                break e;
              case 3:
                ((ze = y.stateNode.containerInfo), (Ct = !0));
                break e;
              case 4:
                ((ze = y.stateNode.containerInfo), (Ct = !0));
                break e;
            }
            y = y.return;
          }
          if (ze === null) throw Error(u(160));
          (Nc(a, d, l), (ze = null), (Ct = !1));
          var j = l.alternate;
          (j !== null && (j.return = null), (l.return = null));
        } catch (D) {
          Ie(l, t, D);
        }
      }
    if (t.subtreeFlags & 12854)
      for (t = t.child; t !== null; ) (kc(t, e), (t = t.sibling));
  }
  function kc(e, t) {
    var n = e.alternate,
      s = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if ((Et(t, e), Lt(e), s & 4)) {
          try {
            (Br(3, e, e.return), Qs(3, e));
          } catch (q) {
            Ie(e, e.return, q);
          }
          try {
            Br(5, e, e.return);
          } catch (q) {
            Ie(e, e.return, q);
          }
        }
        break;
      case 1:
        (Et(t, e), Lt(e), s & 512 && n !== null && Jn(n, n.return));
        break;
      case 5:
        if (
          (Et(t, e),
          Lt(e),
          s & 512 && n !== null && Jn(n, n.return),
          e.flags & 32)
        ) {
          var l = e.stateNode;
          try {
            or(l, "");
          } catch (q) {
            Ie(e, e.return, q);
          }
        }
        if (s & 4 && ((l = e.stateNode), l != null)) {
          var a = e.memoizedProps,
            d = n !== null ? n.memoizedProps : a,
            y = e.type,
            j = e.updateQueue;
          if (((e.updateQueue = null), j !== null))
            try {
              (y === "input" &&
                a.type === "radio" &&
                a.name != null &&
                Ja(l, a),
                Tl(y, d));
              var D = Tl(y, a);
              for (d = 0; d < j.length; d += 2) {
                var F = j[d],
                  z = j[d + 1];
                F === "style"
                  ? so(l, z)
                  : F === "dangerouslySetInnerHTML"
                    ? no(l, z)
                    : F === "children"
                      ? or(l, z)
                      : C(l, F, z, D);
              }
              switch (y) {
                case "input":
                  Il(l, a);
                  break;
                case "textarea":
                  qa(l, a);
                  break;
                case "select":
                  var M = l._wrapperState.wasMultiple;
                  l._wrapperState.wasMultiple = !!a.multiple;
                  var Y = a.value;
                  Y != null
                    ? _n(l, !!a.multiple, Y, !1)
                    : M !== !!a.multiple &&
                      (a.defaultValue != null
                        ? _n(l, !!a.multiple, a.defaultValue, !0)
                        : _n(l, !!a.multiple, a.multiple ? [] : "", !1));
              }
              l[$r] = a;
            } catch (q) {
              Ie(e, e.return, q);
            }
        }
        break;
      case 6:
        if ((Et(t, e), Lt(e), s & 4)) {
          if (e.stateNode === null) throw Error(u(162));
          ((l = e.stateNode), (a = e.memoizedProps));
          try {
            l.nodeValue = a;
          } catch (q) {
            Ie(e, e.return, q);
          }
        }
        break;
      case 3:
        if (
          (Et(t, e), Lt(e), s & 4 && n !== null && n.memoizedState.isDehydrated)
        )
          try {
            xr(t.containerInfo);
          } catch (q) {
            Ie(e, e.return, q);
          }
        break;
      case 4:
        (Et(t, e), Lt(e));
        break;
      case 13:
        (Et(t, e),
          Lt(e),
          (l = e.child),
          l.flags & 8192 &&
            ((a = l.memoizedState !== null),
            (l.stateNode.isHidden = a),
            !a ||
              (l.alternate !== null && l.alternate.memoizedState !== null) ||
              (sa = Pe())),
          s & 4 && wc(e));
        break;
      case 22:
        if (
          ((F = n !== null && n.memoizedState !== null),
          e.mode & 1 ? ((Ke = (D = Ke) || F), Et(t, e), (Ke = D)) : Et(t, e),
          Lt(e),
          s & 8192)
        ) {
          if (
            ((D = e.memoizedState !== null),
            (e.stateNode.isHidden = D) && !F && e.mode & 1)
          )
            for (J = e, F = e.child; F !== null; ) {
              for (z = J = F; J !== null; ) {
                switch (((M = J), (Y = M.child), M.tag)) {
                  case 0:
                  case 11:
                  case 14:
                  case 15:
                    Br(4, M, M.return);
                    break;
                  case 1:
                    Jn(M, M.return);
                    var Z = M.stateNode;
                    if (typeof Z.componentWillUnmount == "function") {
                      ((s = M), (n = M.return));
                      try {
                        ((t = s),
                          (Z.props = t.memoizedProps),
                          (Z.state = t.memoizedState),
                          Z.componentWillUnmount());
                      } catch (q) {
                        Ie(s, n, q);
                      }
                    }
                    break;
                  case 5:
                    Jn(M, M.return);
                    break;
                  case 22:
                    if (M.memoizedState !== null) {
                      Ec(z);
                      continue;
                    }
                }
                Y !== null ? ((Y.return = M), (J = Y)) : Ec(z);
              }
              F = F.sibling;
            }
          e: for (F = null, z = e; ; ) {
            if (z.tag === 5) {
              if (F === null) {
                F = z;
                try {
                  ((l = z.stateNode),
                    D
                      ? ((a = l.style),
                        typeof a.setProperty == "function"
                          ? a.setProperty("display", "none", "important")
                          : (a.display = "none"))
                      : ((y = z.stateNode),
                        (j = z.memoizedProps.style),
                        (d =
                          j != null && j.hasOwnProperty("display")
                            ? j.display
                            : null),
                        (y.style.display = ro("display", d))));
                } catch (q) {
                  Ie(e, e.return, q);
                }
              }
            } else if (z.tag === 6) {
              if (F === null)
                try {
                  z.stateNode.nodeValue = D ? "" : z.memoizedProps;
                } catch (q) {
                  Ie(e, e.return, q);
                }
            } else if (
              ((z.tag !== 22 && z.tag !== 23) ||
                z.memoizedState === null ||
                z === e) &&
              z.child !== null
            ) {
              ((z.child.return = z), (z = z.child));
              continue;
            }
            if (z === e) break e;
            for (; z.sibling === null; ) {
              if (z.return === null || z.return === e) break e;
              (F === z && (F = null), (z = z.return));
            }
            (F === z && (F = null),
              (z.sibling.return = z.return),
              (z = z.sibling));
          }
        }
        break;
      case 19:
        (Et(t, e), Lt(e), s & 4 && wc(e));
        break;
      case 21:
        break;
      default:
        (Et(t, e), Lt(e));
    }
  }
  function Lt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        e: {
          for (var n = e.return; n !== null; ) {
            if (xc(n)) {
              var s = n;
              break e;
            }
            n = n.return;
          }
          throw Error(u(160));
        }
        switch (s.tag) {
          case 5:
            var l = s.stateNode;
            s.flags & 32 && (or(l, ""), (s.flags &= -33));
            var a = jc(e);
            ta(e, a, l);
            break;
          case 3:
          case 4:
            var d = s.stateNode.containerInfo,
              y = jc(e);
            ea(e, y, d);
            break;
          default:
            throw Error(u(161));
        }
      } catch (j) {
        Ie(e, e.return, j);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function hp(e, t, n) {
    ((J = e), Sc(e));
  }
  function Sc(e, t, n) {
    for (var s = (e.mode & 1) !== 0; J !== null; ) {
      var l = J,
        a = l.child;
      if (l.tag === 22 && s) {
        var d = l.memoizedState !== null || Hs;
        if (!d) {
          var y = l.alternate,
            j = (y !== null && y.memoizedState !== null) || Ke;
          y = Hs;
          var D = Ke;
          if (((Hs = d), (Ke = j) && !D))
            for (J = l; J !== null; )
              ((d = J),
                (j = d.child),
                d.tag === 22 && d.memoizedState !== null
                  ? Ic(l)
                  : j !== null
                    ? ((j.return = d), (J = j))
                    : Ic(l));
          for (; a !== null; ) ((J = a), Sc(a), (a = a.sibling));
          ((J = l), (Hs = y), (Ke = D));
        }
        Cc(e);
      } else
        l.subtreeFlags & 8772 && a !== null ? ((a.return = l), (J = a)) : Cc(e);
    }
  }
  function Cc(e) {
    for (; J !== null; ) {
      var t = J;
      if (t.flags & 8772) {
        var n = t.alternate;
        try {
          if (t.flags & 8772)
            switch (t.tag) {
              case 0:
              case 11:
              case 15:
                Ke || Qs(5, t);
                break;
              case 1:
                var s = t.stateNode;
                if (t.flags & 4 && !Ke)
                  if (n === null) s.componentDidMount();
                  else {
                    var l =
                      t.elementType === t.type
                        ? n.memoizedProps
                        : St(t.type, n.memoizedProps);
                    s.componentDidUpdate(
                      l,
                      n.memoizedState,
                      s.__reactInternalSnapshotBeforeUpdate,
                    );
                  }
                var a = t.updateQueue;
                a !== null && Eu(t, a, s);
                break;
              case 3:
                var d = t.updateQueue;
                if (d !== null) {
                  if (((n = null), t.child !== null))
                    switch (t.child.tag) {
                      case 5:
                        n = t.child.stateNode;
                        break;
                      case 1:
                        n = t.child.stateNode;
                    }
                  Eu(t, d, n);
                }
                break;
              case 5:
                var y = t.stateNode;
                if (n === null && t.flags & 4) {
                  n = y;
                  var j = t.memoizedProps;
                  switch (t.type) {
                    case "button":
                    case "input":
                    case "select":
                    case "textarea":
                      j.autoFocus && n.focus();
                      break;
                    case "img":
                      j.src && (n.src = j.src);
                  }
                }
                break;
              case 6:
                break;
              case 4:
                break;
              case 12:
                break;
              case 13:
                if (t.memoizedState === null) {
                  var D = t.alternate;
                  if (D !== null) {
                    var F = D.memoizedState;
                    if (F !== null) {
                      var z = F.dehydrated;
                      z !== null && xr(z);
                    }
                  }
                }
                break;
              case 19:
              case 17:
              case 21:
              case 22:
              case 23:
              case 25:
                break;
              default:
                throw Error(u(163));
            }
          Ke || (t.flags & 512 && qi(t));
        } catch (M) {
          Ie(t, t.return, M);
        }
      }
      if (t === e) {
        J = null;
        break;
      }
      if (((n = t.sibling), n !== null)) {
        ((n.return = t.return), (J = n));
        break;
      }
      J = t.return;
    }
  }
  function Ec(e) {
    for (; J !== null; ) {
      var t = J;
      if (t === e) {
        J = null;
        break;
      }
      var n = t.sibling;
      if (n !== null) {
        ((n.return = t.return), (J = n));
        break;
      }
      J = t.return;
    }
  }
  function Ic(e) {
    for (; J !== null; ) {
      var t = J;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var n = t.return;
            try {
              Qs(4, t);
            } catch (j) {
              Ie(t, n, j);
            }
            break;
          case 1:
            var s = t.stateNode;
            if (typeof s.componentDidMount == "function") {
              var l = t.return;
              try {
                s.componentDidMount();
              } catch (j) {
                Ie(t, l, j);
              }
            }
            var a = t.return;
            try {
              qi(t);
            } catch (j) {
              Ie(t, a, j);
            }
            break;
          case 5:
            var d = t.return;
            try {
              qi(t);
            } catch (j) {
              Ie(t, d, j);
            }
        }
      } catch (j) {
        Ie(t, t.return, j);
      }
      if (t === e) {
        J = null;
        break;
      }
      var y = t.sibling;
      if (y !== null) {
        ((y.return = t.return), (J = y));
        break;
      }
      J = t.return;
    }
  }
  var gp = Math.ceil,
    Ks = R.ReactCurrentDispatcher,
    na = R.ReactCurrentOwner,
    gt = R.ReactCurrentBatchConfig,
    fe = 0,
    Re = null,
    $e = null,
    Be = 0,
    ot = 0,
    Xn = en(0),
    De = 0,
    Ur = null,
    wn = 0,
    Gs = 0,
    ra = 0,
    Vr = null,
    et = null,
    sa = 0,
    Zn = 1 / 0,
    Wt = null,
    Ys = !1,
    la = null,
    an = null,
    Js = !1,
    on = null,
    Xs = 0,
    Wr = 0,
    ia = null,
    Zs = -1,
    qs = 0;
  function Ye() {
    return fe & 6 ? Pe() : Zs !== -1 ? Zs : (Zs = Pe());
  }
  function un(e) {
    return e.mode & 1
      ? fe & 2 && Be !== 0
        ? Be & -Be
        : qf.transition !== null
          ? (qs === 0 && (qs = jo()), qs)
          : ((e = ve),
            e !== 0 ||
              ((e = window.event), (e = e === void 0 ? 16 : _o(e.type))),
            e)
      : 1;
  }
  function It(e, t, n, s) {
    if (50 < Wr) throw ((Wr = 0), (ia = null), Error(u(185)));
    (mr(e, n, s),
      (!(fe & 2) || e !== Re) &&
        (e === Re && (!(fe & 2) && (Gs |= n), De === 4 && cn(e, Be)),
        tt(e, s),
        n === 1 &&
          fe === 0 &&
          !(t.mode & 1) &&
          ((Zn = Pe() + 500), Is && nn())));
  }
  function tt(e, t) {
    var n = e.callbackNode;
    Zd(e, t);
    var s = os(e, e === Re ? Be : 0);
    if (s === 0)
      (n !== null && yo(n), (e.callbackNode = null), (e.callbackPriority = 0));
    else if (((t = s & -s), e.callbackPriority !== t)) {
      if ((n != null && yo(n), t === 1))
        (e.tag === 0 ? Zf(_c.bind(null, e)) : mu(_c.bind(null, e)),
          Gf(function () {
            !(fe & 6) && nn();
          }),
          (n = null));
      else {
        switch (No(s)) {
          case 1:
            n = Fl;
            break;
          case 4:
            n = vo;
            break;
          case 16:
            n = ss;
            break;
          case 536870912:
            n = xo;
            break;
          default:
            n = ss;
        }
        n = Mc(n, Pc.bind(null, e));
      }
      ((e.callbackPriority = t), (e.callbackNode = n));
    }
  }
  function Pc(e, t) {
    if (((Zs = -1), (qs = 0), fe & 6)) throw Error(u(327));
    var n = e.callbackNode;
    if (qn() && e.callbackNode !== n) return null;
    var s = os(e, e === Re ? Be : 0);
    if (s === 0) return null;
    if (s & 30 || s & e.expiredLanes || t) t = el(e, s);
    else {
      t = s;
      var l = fe;
      fe |= 2;
      var a = bc();
      (Re !== e || Be !== t) && ((Wt = null), (Zn = Pe() + 500), Sn(e, t));
      do
        try {
          xp();
          break;
        } catch (y) {
          $c(e, y);
        }
      while (!0);
      (Si(),
        (Ks.current = a),
        (fe = l),
        $e !== null ? (t = 0) : ((Re = null), (Be = 0), (t = De)));
    }
    if (t !== 0) {
      if (
        (t === 2 && ((l = zl(e)), l !== 0 && ((s = l), (t = aa(e, l)))),
        t === 1)
      )
        throw ((n = Ur), Sn(e, 0), cn(e, s), tt(e, Pe()), n);
      if (t === 6) cn(e, s);
      else {
        if (
          ((l = e.current.alternate),
          !(s & 30) &&
            !yp(l) &&
            ((t = el(e, s)),
            t === 2 && ((a = zl(e)), a !== 0 && ((s = a), (t = aa(e, a)))),
            t === 1))
        )
          throw ((n = Ur), Sn(e, 0), cn(e, s), tt(e, Pe()), n);
        switch (((e.finishedWork = l), (e.finishedLanes = s), t)) {
          case 0:
          case 1:
            throw Error(u(345));
          case 2:
            Cn(e, et, Wt);
            break;
          case 3:
            if (
              (cn(e, s),
              (s & 130023424) === s && ((t = sa + 500 - Pe()), 10 < t))
            ) {
              if (os(e, 0) !== 0) break;
              if (((l = e.suspendedLanes), (l & s) !== s)) {
                (Ye(), (e.pingedLanes |= e.suspendedLanes & l));
                break;
              }
              e.timeoutHandle = pi(Cn.bind(null, e, et, Wt), t);
              break;
            }
            Cn(e, et, Wt);
            break;
          case 4:
            if ((cn(e, s), (s & 4194240) === s)) break;
            for (t = e.eventTimes, l = -1; 0 < s; ) {
              var d = 31 - Nt(s);
              ((a = 1 << d), (d = t[d]), d > l && (l = d), (s &= ~a));
            }
            if (
              ((s = l),
              (s = Pe() - s),
              (s =
                (120 > s
                  ? 120
                  : 480 > s
                    ? 480
                    : 1080 > s
                      ? 1080
                      : 1920 > s
                        ? 1920
                        : 3e3 > s
                          ? 3e3
                          : 4320 > s
                            ? 4320
                            : 1960 * gp(s / 1960)) - s),
              10 < s)
            ) {
              e.timeoutHandle = pi(Cn.bind(null, e, et, Wt), s);
              break;
            }
            Cn(e, et, Wt);
            break;
          case 5:
            Cn(e, et, Wt);
            break;
          default:
            throw Error(u(329));
        }
      }
    }
    return (tt(e, Pe()), e.callbackNode === n ? Pc.bind(null, e) : null);
  }
  function aa(e, t) {
    var n = Vr;
    return (
      e.current.memoizedState.isDehydrated && (Sn(e, t).flags |= 256),
      (e = el(e, t)),
      e !== 2 && ((t = et), (et = n), t !== null && oa(t)),
      e
    );
  }
  function oa(e) {
    et === null ? (et = e) : et.push.apply(et, e);
  }
  function yp(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var n = t.updateQueue;
        if (n !== null && ((n = n.stores), n !== null))
          for (var s = 0; s < n.length; s++) {
            var l = n[s],
              a = l.getSnapshot;
            l = l.value;
            try {
              if (!wt(a(), l)) return !1;
            } catch {
              return !1;
            }
          }
      }
      if (((n = t.child), t.subtreeFlags & 16384 && n !== null))
        ((n.return = t), (t = n));
      else {
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        ((t.sibling.return = t.return), (t = t.sibling));
      }
    }
    return !0;
  }
  function cn(e, t) {
    for (
      t &= ~ra,
        t &= ~Gs,
        e.suspendedLanes |= t,
        e.pingedLanes &= ~t,
        e = e.expirationTimes;
      0 < t;
    ) {
      var n = 31 - Nt(t),
        s = 1 << n;
      ((e[n] = -1), (t &= ~s));
    }
  }
  function _c(e) {
    if (fe & 6) throw Error(u(327));
    qn();
    var t = os(e, 0);
    if (!(t & 1)) return (tt(e, Pe()), null);
    var n = el(e, t);
    if (e.tag !== 0 && n === 2) {
      var s = zl(e);
      s !== 0 && ((t = s), (n = aa(e, s)));
    }
    if (n === 1) throw ((n = Ur), Sn(e, 0), cn(e, t), tt(e, Pe()), n);
    if (n === 6) throw Error(u(345));
    return (
      (e.finishedWork = e.current.alternate),
      (e.finishedLanes = t),
      Cn(e, et, Wt),
      tt(e, Pe()),
      null
    );
  }
  function ua(e, t) {
    var n = fe;
    fe |= 1;
    try {
      return e(t);
    } finally {
      ((fe = n), fe === 0 && ((Zn = Pe() + 500), Is && nn()));
    }
  }
  function kn(e) {
    on !== null && on.tag === 0 && !(fe & 6) && qn();
    var t = fe;
    fe |= 1;
    var n = gt.transition,
      s = ve;
    try {
      if (((gt.transition = null), (ve = 1), e)) return e();
    } finally {
      ((ve = s), (gt.transition = n), (fe = t), !(fe & 6) && nn());
    }
  }
  function ca() {
    ((ot = Xn.current), we(Xn));
  }
  function Sn(e, t) {
    ((e.finishedWork = null), (e.finishedLanes = 0));
    var n = e.timeoutHandle;
    if ((n !== -1 && ((e.timeoutHandle = -1), Kf(n)), $e !== null))
      for (n = $e.return; n !== null; ) {
        var s = n;
        switch ((xi(s), s.tag)) {
          case 1:
            ((s = s.type.childContextTypes), s != null && Cs());
            break;
          case 3:
            (Gn(), we(Xe), we(We), Ti());
            break;
          case 5:
            $i(s);
            break;
          case 4:
            Gn();
            break;
          case 13:
            we(Ce);
            break;
          case 19:
            we(Ce);
            break;
          case 10:
            Ci(s.type._context);
            break;
          case 22:
          case 23:
            ca();
        }
        n = n.return;
      }
    if (
      ((Re = e),
      ($e = e = dn(e.current, null)),
      (Be = ot = t),
      (De = 0),
      (Ur = null),
      (ra = Gs = wn = 0),
      (et = Vr = null),
      xn !== null)
    ) {
      for (t = 0; t < xn.length; t++)
        if (((n = xn[t]), (s = n.interleaved), s !== null)) {
          n.interleaved = null;
          var l = s.next,
            a = n.pending;
          if (a !== null) {
            var d = a.next;
            ((a.next = l), (s.next = d));
          }
          n.pending = s;
        }
      xn = null;
    }
    return e;
  }
  function $c(e, t) {
    do {
      var n = $e;
      try {
        if ((Si(), (Ms.current = Bs), As)) {
          for (var s = Ee.memoizedState; s !== null; ) {
            var l = s.queue;
            (l !== null && (l.pending = null), (s = s.next));
          }
          As = !1;
        }
        if (
          ((Nn = 0),
          (Le = Te = Ee = null),
          (Or = !1),
          (Mr = 0),
          (na.current = null),
          n === null || n.return === null)
        ) {
          ((De = 1), (Ur = t), ($e = null));
          break;
        }
        e: {
          var a = e,
            d = n.return,
            y = n,
            j = t;
          if (
            ((t = Be),
            (y.flags |= 32768),
            j !== null && typeof j == "object" && typeof j.then == "function")
          ) {
            var D = j,
              F = y,
              z = F.tag;
            if (!(F.mode & 1) && (z === 0 || z === 11 || z === 15)) {
              var M = F.alternate;
              M
                ? ((F.updateQueue = M.updateQueue),
                  (F.memoizedState = M.memoizedState),
                  (F.lanes = M.lanes))
                : ((F.updateQueue = null), (F.memoizedState = null));
            }
            var Y = tc(d);
            if (Y !== null) {
              ((Y.flags &= -257),
                nc(Y, d, y, a, t),
                Y.mode & 1 && ec(a, D, t),
                (t = Y),
                (j = D));
              var Z = t.updateQueue;
              if (Z === null) {
                var q = new Set();
                (q.add(j), (t.updateQueue = q));
              } else Z.add(j);
              break e;
            } else {
              if (!(t & 1)) {
                (ec(a, D, t), da());
                break e;
              }
              j = Error(u(426));
            }
          } else if (Se && y.mode & 1) {
            var _e = tc(d);
            if (_e !== null) {
              (!(_e.flags & 65536) && (_e.flags |= 256),
                nc(_e, d, y, a, t),
                wi(Yn(j, y)));
              break e;
            }
          }
          ((a = j = Yn(j, y)),
            De !== 4 && (De = 2),
            Vr === null ? (Vr = [a]) : Vr.push(a),
            (a = d));
          do {
            switch (a.tag) {
              case 3:
                ((a.flags |= 65536), (t &= -t), (a.lanes |= t));
                var _ = Zu(a, j, t);
                Cu(a, _);
                break e;
              case 1:
                y = j;
                var S = a.type,
                  $ = a.stateNode;
                if (
                  !(a.flags & 128) &&
                  (typeof S.getDerivedStateFromError == "function" ||
                    ($ !== null &&
                      typeof $.componentDidCatch == "function" &&
                      (an === null || !an.has($))))
                ) {
                  ((a.flags |= 65536), (t &= -t), (a.lanes |= t));
                  var H = qu(a, y, t);
                  Cu(a, H);
                  break e;
                }
            }
            a = a.return;
          } while (a !== null);
        }
        Dc(n);
      } catch (ee) {
        ((t = ee), $e === n && n !== null && ($e = n = n.return));
        continue;
      }
      break;
    } while (!0);
  }
  function bc() {
    var e = Ks.current;
    return ((Ks.current = Bs), e === null ? Bs : e);
  }
  function da() {
    ((De === 0 || De === 3 || De === 2) && (De = 4),
      Re === null || (!(wn & 268435455) && !(Gs & 268435455)) || cn(Re, Be));
  }
  function el(e, t) {
    var n = fe;
    fe |= 2;
    var s = bc();
    (Re !== e || Be !== t) && ((Wt = null), Sn(e, t));
    do
      try {
        vp();
        break;
      } catch (l) {
        $c(e, l);
      }
    while (!0);
    if ((Si(), (fe = n), (Ks.current = s), $e !== null)) throw Error(u(261));
    return ((Re = null), (Be = 0), De);
  }
  function vp() {
    for (; $e !== null; ) Tc($e);
  }
  function xp() {
    for (; $e !== null && !Vd(); ) Tc($e);
  }
  function Tc(e) {
    var t = Oc(e.alternate, e, ot);
    ((e.memoizedProps = e.pendingProps),
      t === null ? Dc(e) : ($e = t),
      (na.current = null));
  }
  function Dc(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (((e = t.return), t.flags & 32768)) {
        if (((n = fp(n, t)), n !== null)) {
          ((n.flags &= 32767), ($e = n));
          return;
        }
        if (e !== null)
          ((e.flags |= 32768), (e.subtreeFlags = 0), (e.deletions = null));
        else {
          ((De = 6), ($e = null));
          return;
        }
      } else if (((n = dp(n, t, ot)), n !== null)) {
        $e = n;
        return;
      }
      if (((t = t.sibling), t !== null)) {
        $e = t;
        return;
      }
      $e = t = e;
    } while (t !== null);
    De === 0 && (De = 5);
  }
  function Cn(e, t, n) {
    var s = ve,
      l = gt.transition;
    try {
      ((gt.transition = null), (ve = 1), jp(e, t, n, s));
    } finally {
      ((gt.transition = l), (ve = s));
    }
    return null;
  }
  function jp(e, t, n, s) {
    do qn();
    while (on !== null);
    if (fe & 6) throw Error(u(327));
    n = e.finishedWork;
    var l = e.finishedLanes;
    if (n === null) return null;
    if (((e.finishedWork = null), (e.finishedLanes = 0), n === e.current))
      throw Error(u(177));
    ((e.callbackNode = null), (e.callbackPriority = 0));
    var a = n.lanes | n.childLanes;
    if (
      (qd(e, a),
      e === Re && (($e = Re = null), (Be = 0)),
      (!(n.subtreeFlags & 2064) && !(n.flags & 2064)) ||
        Js ||
        ((Js = !0),
        Mc(ss, function () {
          return (qn(), null);
        })),
      (a = (n.flags & 15990) !== 0),
      n.subtreeFlags & 15990 || a)
    ) {
      ((a = gt.transition), (gt.transition = null));
      var d = ve;
      ve = 1;
      var y = fe;
      ((fe |= 4),
        (na.current = null),
        mp(e, n),
        kc(n, e),
        zf(di),
        (ds = !!ci),
        (di = ci = null),
        (e.current = n),
        hp(n),
        Wd(),
        (fe = y),
        (ve = d),
        (gt.transition = a));
    } else e.current = n;
    if (
      (Js && ((Js = !1), (on = e), (Xs = l)),
      (a = e.pendingLanes),
      a === 0 && (an = null),
      Kd(n.stateNode),
      tt(e, Pe()),
      t !== null)
    )
      for (s = e.onRecoverableError, n = 0; n < t.length; n++)
        ((l = t[n]), s(l.value, { componentStack: l.stack, digest: l.digest }));
    if (Ys) throw ((Ys = !1), (e = la), (la = null), e);
    return (
      Xs & 1 && e.tag !== 0 && qn(),
      (a = e.pendingLanes),
      a & 1 ? (e === ia ? Wr++ : ((Wr = 0), (ia = e))) : (Wr = 0),
      nn(),
      null
    );
  }
  function qn() {
    if (on !== null) {
      var e = No(Xs),
        t = gt.transition,
        n = ve;
      try {
        if (((gt.transition = null), (ve = 16 > e ? 16 : e), on === null))
          var s = !1;
        else {
          if (((e = on), (on = null), (Xs = 0), fe & 6)) throw Error(u(331));
          var l = fe;
          for (fe |= 4, J = e.current; J !== null; ) {
            var a = J,
              d = a.child;
            if (J.flags & 16) {
              var y = a.deletions;
              if (y !== null) {
                for (var j = 0; j < y.length; j++) {
                  var D = y[j];
                  for (J = D; J !== null; ) {
                    var F = J;
                    switch (F.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Br(8, F, a);
                    }
                    var z = F.child;
                    if (z !== null) ((z.return = F), (J = z));
                    else
                      for (; J !== null; ) {
                        F = J;
                        var M = F.sibling,
                          Y = F.return;
                        if ((vc(F), F === D)) {
                          J = null;
                          break;
                        }
                        if (M !== null) {
                          ((M.return = Y), (J = M));
                          break;
                        }
                        J = Y;
                      }
                  }
                }
                var Z = a.alternate;
                if (Z !== null) {
                  var q = Z.child;
                  if (q !== null) {
                    Z.child = null;
                    do {
                      var _e = q.sibling;
                      ((q.sibling = null), (q = _e));
                    } while (q !== null);
                  }
                }
                J = a;
              }
            }
            if (a.subtreeFlags & 2064 && d !== null) ((d.return = a), (J = d));
            else
              e: for (; J !== null; ) {
                if (((a = J), a.flags & 2048))
                  switch (a.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Br(9, a, a.return);
                  }
                var _ = a.sibling;
                if (_ !== null) {
                  ((_.return = a.return), (J = _));
                  break e;
                }
                J = a.return;
              }
          }
          var S = e.current;
          for (J = S; J !== null; ) {
            d = J;
            var $ = d.child;
            if (d.subtreeFlags & 2064 && $ !== null) (($.return = d), (J = $));
            else
              e: for (d = S; J !== null; ) {
                if (((y = J), y.flags & 2048))
                  try {
                    switch (y.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Qs(9, y);
                    }
                  } catch (ee) {
                    Ie(y, y.return, ee);
                  }
                if (y === d) {
                  J = null;
                  break e;
                }
                var H = y.sibling;
                if (H !== null) {
                  ((H.return = y.return), (J = H));
                  break e;
                }
                J = y.return;
              }
          }
          if (
            ((fe = l),
            nn(),
            $t && typeof $t.onPostCommitFiberRoot == "function")
          )
            try {
              $t.onPostCommitFiberRoot(ls, e);
            } catch {}
          s = !0;
        }
        return s;
      } finally {
        ((ve = n), (gt.transition = t));
      }
    }
    return !1;
  }
  function Lc(e, t, n) {
    ((t = Yn(n, t)),
      (t = Zu(e, t, 1)),
      (e = sn(e, t, 1)),
      (t = Ye()),
      e !== null && (mr(e, 1, t), tt(e, t)));
  }
  function Ie(e, t, n) {
    if (e.tag === 3) Lc(e, e, n);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Lc(t, e, n);
          break;
        } else if (t.tag === 1) {
          var s = t.stateNode;
          if (
            typeof t.type.getDerivedStateFromError == "function" ||
            (typeof s.componentDidCatch == "function" &&
              (an === null || !an.has(s)))
          ) {
            ((e = Yn(n, e)),
              (e = qu(t, e, 1)),
              (t = sn(t, e, 1)),
              (e = Ye()),
              t !== null && (mr(t, 1, e), tt(t, e)));
            break;
          }
        }
        t = t.return;
      }
  }
  function Np(e, t, n) {
    var s = e.pingCache;
    (s !== null && s.delete(t),
      (t = Ye()),
      (e.pingedLanes |= e.suspendedLanes & n),
      Re === e &&
        (Be & n) === n &&
        (De === 4 || (De === 3 && (Be & 130023424) === Be && 500 > Pe() - sa)
          ? Sn(e, 0)
          : (ra |= n)),
      tt(e, t));
  }
  function Rc(e, t) {
    t === 0 &&
      (e.mode & 1
        ? ((t = as), (as <<= 1), !(as & 130023424) && (as = 4194304))
        : (t = 1));
    var n = Ye();
    ((e = Bt(e, t)), e !== null && (mr(e, t, n), tt(e, n)));
  }
  function wp(e) {
    var t = e.memoizedState,
      n = 0;
    (t !== null && (n = t.retryLane), Rc(e, n));
  }
  function kp(e, t) {
    var n = 0;
    switch (e.tag) {
      case 13:
        var s = e.stateNode,
          l = e.memoizedState;
        l !== null && (n = l.retryLane);
        break;
      case 19:
        s = e.stateNode;
        break;
      default:
        throw Error(u(314));
    }
    (s !== null && s.delete(t), Rc(e, n));
  }
  var Oc;
  Oc = function (e, t, n) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps || Xe.current) qe = !0;
      else {
        if (!(e.lanes & n) && !(t.flags & 128)) return ((qe = !1), cp(e, t, n));
        qe = !!(e.flags & 131072);
      }
    else ((qe = !1), Se && t.flags & 1048576 && hu(t, _s, t.index));
    switch (((t.lanes = 0), t.tag)) {
      case 2:
        var s = t.type;
        (Ws(e, t), (e = t.pendingProps));
        var l = Bn(t, We.current);
        (Kn(t, n), (l = Ri(null, t, s, e, l, n)));
        var a = Oi();
        return (
          (t.flags |= 1),
          typeof l == "object" &&
          l !== null &&
          typeof l.render == "function" &&
          l.$$typeof === void 0
            ? ((t.tag = 1),
              (t.memoizedState = null),
              (t.updateQueue = null),
              Ze(s) ? ((a = !0), Es(t)) : (a = !1),
              (t.memoizedState =
                l.state !== null && l.state !== void 0 ? l.state : null),
              Pi(t),
              (l.updater = Us),
              (t.stateNode = l),
              (l._reactInternals = t),
              Ui(t, s, e, n),
              (t = Qi(null, t, s, !0, a, n)))
            : ((t.tag = 0), Se && a && vi(t), Ge(null, t, l, n), (t = t.child)),
          t
        );
      case 16:
        s = t.elementType;
        e: {
          switch (
            (Ws(e, t),
            (e = t.pendingProps),
            (l = s._init),
            (s = l(s._payload)),
            (t.type = s),
            (l = t.tag = Cp(s)),
            (e = St(s, e)),
            l)
          ) {
            case 0:
              t = Hi(null, t, s, e, n);
              break e;
            case 1:
              t = oc(null, t, s, e, n);
              break e;
            case 11:
              t = rc(null, t, s, e, n);
              break e;
            case 14:
              t = sc(null, t, s, St(s.type, e), n);
              break e;
          }
          throw Error(u(306, s, ""));
        }
        return t;
      case 0:
        return (
          (s = t.type),
          (l = t.pendingProps),
          (l = t.elementType === s ? l : St(s, l)),
          Hi(e, t, s, l, n)
        );
      case 1:
        return (
          (s = t.type),
          (l = t.pendingProps),
          (l = t.elementType === s ? l : St(s, l)),
          oc(e, t, s, l, n)
        );
      case 3:
        e: {
          if ((uc(t), e === null)) throw Error(u(387));
          ((s = t.pendingProps),
            (a = t.memoizedState),
            (l = a.element),
            Su(e, t),
            Rs(t, s, null, n));
          var d = t.memoizedState;
          if (((s = d.element), a.isDehydrated))
            if (
              ((a = {
                element: s,
                isDehydrated: !1,
                cache: d.cache,
                pendingSuspenseBoundaries: d.pendingSuspenseBoundaries,
                transitions: d.transitions,
              }),
              (t.updateQueue.baseState = a),
              (t.memoizedState = a),
              t.flags & 256)
            ) {
              ((l = Yn(Error(u(423)), t)), (t = cc(e, t, s, n, l)));
              break e;
            } else if (s !== l) {
              ((l = Yn(Error(u(424)), t)), (t = cc(e, t, s, n, l)));
              break e;
            } else
              for (
                at = qt(t.stateNode.containerInfo.firstChild),
                  it = t,
                  Se = !0,
                  kt = null,
                  n = wu(t, null, s, n),
                  t.child = n;
                n;
              )
                ((n.flags = (n.flags & -3) | 4096), (n = n.sibling));
          else {
            if ((Wn(), s === l)) {
              t = Vt(e, t, n);
              break e;
            }
            Ge(e, t, s, n);
          }
          t = t.child;
        }
        return t;
      case 5:
        return (
          Iu(t),
          e === null && Ni(t),
          (s = t.type),
          (l = t.pendingProps),
          (a = e !== null ? e.memoizedProps : null),
          (d = l.children),
          fi(s, l) ? (d = null) : a !== null && fi(s, a) && (t.flags |= 32),
          ac(e, t),
          Ge(e, t, d, n),
          t.child
        );
      case 6:
        return (e === null && Ni(t), null);
      case 13:
        return dc(e, t, n);
      case 4:
        return (
          _i(t, t.stateNode.containerInfo),
          (s = t.pendingProps),
          e === null ? (t.child = Hn(t, null, s, n)) : Ge(e, t, s, n),
          t.child
        );
      case 11:
        return (
          (s = t.type),
          (l = t.pendingProps),
          (l = t.elementType === s ? l : St(s, l)),
          rc(e, t, s, l, n)
        );
      case 7:
        return (Ge(e, t, t.pendingProps, n), t.child);
      case 8:
        return (Ge(e, t, t.pendingProps.children, n), t.child);
      case 12:
        return (Ge(e, t, t.pendingProps.children, n), t.child);
      case 10:
        e: {
          if (
            ((s = t.type._context),
            (l = t.pendingProps),
            (a = t.memoizedProps),
            (d = l.value),
            je(Ts, s._currentValue),
            (s._currentValue = d),
            a !== null)
          )
            if (wt(a.value, d)) {
              if (a.children === l.children && !Xe.current) {
                t = Vt(e, t, n);
                break e;
              }
            } else
              for (a = t.child, a !== null && (a.return = t); a !== null; ) {
                var y = a.dependencies;
                if (y !== null) {
                  d = a.child;
                  for (var j = y.firstContext; j !== null; ) {
                    if (j.context === s) {
                      if (a.tag === 1) {
                        ((j = Ut(-1, n & -n)), (j.tag = 2));
                        var D = a.updateQueue;
                        if (D !== null) {
                          D = D.shared;
                          var F = D.pending;
                          (F === null
                            ? (j.next = j)
                            : ((j.next = F.next), (F.next = j)),
                            (D.pending = j));
                        }
                      }
                      ((a.lanes |= n),
                        (j = a.alternate),
                        j !== null && (j.lanes |= n),
                        Ei(a.return, n, t),
                        (y.lanes |= n));
                      break;
                    }
                    j = j.next;
                  }
                } else if (a.tag === 10) d = a.type === t.type ? null : a.child;
                else if (a.tag === 18) {
                  if (((d = a.return), d === null)) throw Error(u(341));
                  ((d.lanes |= n),
                    (y = d.alternate),
                    y !== null && (y.lanes |= n),
                    Ei(d, n, t),
                    (d = a.sibling));
                } else d = a.child;
                if (d !== null) d.return = a;
                else
                  for (d = a; d !== null; ) {
                    if (d === t) {
                      d = null;
                      break;
                    }
                    if (((a = d.sibling), a !== null)) {
                      ((a.return = d.return), (d = a));
                      break;
                    }
                    d = d.return;
                  }
                a = d;
              }
          (Ge(e, t, l.children, n), (t = t.child));
        }
        return t;
      case 9:
        return (
          (l = t.type),
          (s = t.pendingProps.children),
          Kn(t, n),
          (l = mt(l)),
          (s = s(l)),
          (t.flags |= 1),
          Ge(e, t, s, n),
          t.child
        );
      case 14:
        return (
          (s = t.type),
          (l = St(s, t.pendingProps)),
          (l = St(s.type, l)),
          sc(e, t, s, l, n)
        );
      case 15:
        return lc(e, t, t.type, t.pendingProps, n);
      case 17:
        return (
          (s = t.type),
          (l = t.pendingProps),
          (l = t.elementType === s ? l : St(s, l)),
          Ws(e, t),
          (t.tag = 1),
          Ze(s) ? ((e = !0), Es(t)) : (e = !1),
          Kn(t, n),
          Ju(t, s, l),
          Ui(t, s, l, n),
          Qi(null, t, s, !0, e, n)
        );
      case 19:
        return pc(e, t, n);
      case 22:
        return ic(e, t, n);
    }
    throw Error(u(156, t.tag));
  };
  function Mc(e, t) {
    return go(e, t);
  }
  function Sp(e, t, n, s) {
    ((this.tag = e),
      (this.key = n),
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
      (this.mode = s),
      (this.subtreeFlags = this.flags = 0),
      (this.deletions = null),
      (this.childLanes = this.lanes = 0),
      (this.alternate = null));
  }
  function yt(e, t, n, s) {
    return new Sp(e, t, n, s);
  }
  function fa(e) {
    return ((e = e.prototype), !(!e || !e.isReactComponent));
  }
  function Cp(e) {
    if (typeof e == "function") return fa(e) ? 1 : 0;
    if (e != null) {
      if (((e = e.$$typeof), e === Fe)) return 11;
      if (e === X) return 14;
    }
    return 2;
  }
  function dn(e, t) {
    var n = e.alternate;
    return (
      n === null
        ? ((n = yt(e.tag, t, e.key, e.mode)),
          (n.elementType = e.elementType),
          (n.type = e.type),
          (n.stateNode = e.stateNode),
          (n.alternate = e),
          (e.alternate = n))
        : ((n.pendingProps = t),
          (n.type = e.type),
          (n.flags = 0),
          (n.subtreeFlags = 0),
          (n.deletions = null)),
      (n.flags = e.flags & 14680064),
      (n.childLanes = e.childLanes),
      (n.lanes = e.lanes),
      (n.child = e.child),
      (n.memoizedProps = e.memoizedProps),
      (n.memoizedState = e.memoizedState),
      (n.updateQueue = e.updateQueue),
      (t = e.dependencies),
      (n.dependencies =
        t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }),
      (n.sibling = e.sibling),
      (n.index = e.index),
      (n.ref = e.ref),
      n
    );
  }
  function tl(e, t, n, s, l, a) {
    var d = 2;
    if (((s = e), typeof e == "function")) fa(e) && (d = 1);
    else if (typeof e == "string") d = 5;
    else
      e: switch (e) {
        case U:
          return En(n.children, l, a, t);
        case se:
          ((d = 8), (l |= 8));
          break;
        case be:
          return (
            (e = yt(12, n, t, l | 2)),
            (e.elementType = be),
            (e.lanes = a),
            e
          );
        case V:
          return ((e = yt(13, n, t, l)), (e.elementType = V), (e.lanes = a), e);
        case te:
          return (
            (e = yt(19, n, t, l)),
            (e.elementType = te),
            (e.lanes = a),
            e
          );
        case ie:
          return nl(n, l, a, t);
        default:
          if (typeof e == "object" && e !== null)
            switch (e.$$typeof) {
              case Ae:
                d = 10;
                break e;
              case dt:
                d = 9;
                break e;
              case Fe:
                d = 11;
                break e;
              case X:
                d = 14;
                break e;
              case ce:
                ((d = 16), (s = null));
                break e;
            }
          throw Error(u(130, e == null ? e : typeof e, ""));
      }
    return (
      (t = yt(d, n, t, l)),
      (t.elementType = e),
      (t.type = s),
      (t.lanes = a),
      t
    );
  }
  function En(e, t, n, s) {
    return ((e = yt(7, e, s, t)), (e.lanes = n), e);
  }
  function nl(e, t, n, s) {
    return (
      (e = yt(22, e, s, t)),
      (e.elementType = ie),
      (e.lanes = n),
      (e.stateNode = { isHidden: !1 }),
      e
    );
  }
  function pa(e, t, n) {
    return ((e = yt(6, e, null, t)), (e.lanes = n), e);
  }
  function ma(e, t, n) {
    return (
      (t = yt(4, e.children !== null ? e.children : [], e.key, t)),
      (t.lanes = n),
      (t.stateNode = {
        containerInfo: e.containerInfo,
        pendingChildren: null,
        implementation: e.implementation,
      }),
      t
    );
  }
  function Ep(e, t, n, s, l) {
    ((this.tag = t),
      (this.containerInfo = e),
      (this.finishedWork =
        this.pingCache =
        this.current =
        this.pendingChildren =
          null),
      (this.timeoutHandle = -1),
      (this.callbackNode = this.pendingContext = this.context = null),
      (this.callbackPriority = 0),
      (this.eventTimes = Bl(0)),
      (this.expirationTimes = Bl(-1)),
      (this.entangledLanes =
        this.finishedLanes =
        this.mutableReadLanes =
        this.expiredLanes =
        this.pingedLanes =
        this.suspendedLanes =
        this.pendingLanes =
          0),
      (this.entanglements = Bl(0)),
      (this.identifierPrefix = s),
      (this.onRecoverableError = l),
      (this.mutableSourceEagerHydrationData = null));
  }
  function ha(e, t, n, s, l, a, d, y, j) {
    return (
      (e = new Ep(e, t, n, y, j)),
      t === 1 ? ((t = 1), a === !0 && (t |= 8)) : (t = 0),
      (a = yt(3, null, null, t)),
      (e.current = a),
      (a.stateNode = e),
      (a.memoizedState = {
        element: s,
        isDehydrated: n,
        cache: null,
        transitions: null,
        pendingSuspenseBoundaries: null,
      }),
      Pi(a),
      e
    );
  }
  function Ip(e, t, n) {
    var s =
      3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: E,
      key: s == null ? null : "" + s,
      children: e,
      containerInfo: t,
      implementation: n,
    };
  }
  function Ac(e) {
    if (!e) return tn;
    e = e._reactInternals;
    e: {
      if (mn(e) !== e || e.tag !== 1) throw Error(u(170));
      var t = e;
      do {
        switch (t.tag) {
          case 3:
            t = t.stateNode.context;
            break e;
          case 1:
            if (Ze(t.type)) {
              t = t.stateNode.__reactInternalMemoizedMergedChildContext;
              break e;
            }
        }
        t = t.return;
      } while (t !== null);
      throw Error(u(171));
    }
    if (e.tag === 1) {
      var n = e.type;
      if (Ze(n)) return fu(e, n, t);
    }
    return t;
  }
  function Fc(e, t, n, s, l, a, d, y, j) {
    return (
      (e = ha(n, s, !0, e, l, a, d, y, j)),
      (e.context = Ac(null)),
      (n = e.current),
      (s = Ye()),
      (l = un(n)),
      (a = Ut(s, l)),
      (a.callback = t ?? null),
      sn(n, a, l),
      (e.current.lanes = l),
      mr(e, l, s),
      tt(e, s),
      e
    );
  }
  function rl(e, t, n, s) {
    var l = t.current,
      a = Ye(),
      d = un(l);
    return (
      (n = Ac(n)),
      t.context === null ? (t.context = n) : (t.pendingContext = n),
      (t = Ut(a, d)),
      (t.payload = { element: e }),
      (s = s === void 0 ? null : s),
      s !== null && (t.callback = s),
      (e = sn(l, t, d)),
      e !== null && (It(e, l, d, a), Ls(e, l, d)),
      d
    );
  }
  function sl(e) {
    if (((e = e.current), !e.child)) return null;
    switch (e.child.tag) {
      case 5:
        return e.child.stateNode;
      default:
        return e.child.stateNode;
    }
  }
  function zc(e, t) {
    if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function ga(e, t) {
    (zc(e, t), (e = e.alternate) && zc(e, t));
  }
  function Pp() {
    return null;
  }
  var Bc =
    typeof reportError == "function"
      ? reportError
      : function (e) {
          console.error(e);
        };
  function ya(e) {
    this._internalRoot = e;
  }
  ((ll.prototype.render = ya.prototype.render =
    function (e) {
      var t = this._internalRoot;
      if (t === null) throw Error(u(409));
      rl(e, t, null, null);
    }),
    (ll.prototype.unmount = ya.prototype.unmount =
      function () {
        var e = this._internalRoot;
        if (e !== null) {
          this._internalRoot = null;
          var t = e.containerInfo;
          (kn(function () {
            rl(null, e, null, null);
          }),
            (t[Mt] = null));
        }
      }));
  function ll(e) {
    this._internalRoot = e;
  }
  ll.prototype.unstable_scheduleHydration = function (e) {
    if (e) {
      var t = So();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < Jt.length && t !== 0 && t < Jt[n].priority; n++);
      (Jt.splice(n, 0, e), n === 0 && Io(e));
    }
  };
  function va(e) {
    return !(!e || (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11));
  }
  function il(e) {
    return !(
      !e ||
      (e.nodeType !== 1 &&
        e.nodeType !== 9 &&
        e.nodeType !== 11 &&
        (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "))
    );
  }
  function Uc() {}
  function _p(e, t, n, s, l) {
    if (l) {
      if (typeof s == "function") {
        var a = s;
        s = function () {
          var D = sl(d);
          a.call(D);
        };
      }
      var d = Fc(t, s, e, 0, null, !1, !1, "", Uc);
      return (
        (e._reactRootContainer = d),
        (e[Mt] = d.current),
        Pr(e.nodeType === 8 ? e.parentNode : e),
        kn(),
        d
      );
    }
    for (; (l = e.lastChild); ) e.removeChild(l);
    if (typeof s == "function") {
      var y = s;
      s = function () {
        var D = sl(j);
        y.call(D);
      };
    }
    var j = ha(e, 0, !1, null, null, !1, !1, "", Uc);
    return (
      (e._reactRootContainer = j),
      (e[Mt] = j.current),
      Pr(e.nodeType === 8 ? e.parentNode : e),
      kn(function () {
        rl(t, j, n, s);
      }),
      j
    );
  }
  function al(e, t, n, s, l) {
    var a = n._reactRootContainer;
    if (a) {
      var d = a;
      if (typeof l == "function") {
        var y = l;
        l = function () {
          var j = sl(d);
          y.call(j);
        };
      }
      rl(t, d, e, l);
    } else d = _p(n, t, e, l, s);
    return sl(d);
  }
  ((wo = function (e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = pr(t.pendingLanes);
          n !== 0 &&
            (Ul(t, n | 1), tt(t, Pe()), !(fe & 6) && ((Zn = Pe() + 500), nn()));
        }
        break;
      case 13:
        (kn(function () {
          var s = Bt(e, 1);
          if (s !== null) {
            var l = Ye();
            It(s, e, 1, l);
          }
        }),
          ga(e, 1));
    }
  }),
    (Vl = function (e) {
      if (e.tag === 13) {
        var t = Bt(e, 134217728);
        if (t !== null) {
          var n = Ye();
          It(t, e, 134217728, n);
        }
        ga(e, 134217728);
      }
    }),
    (ko = function (e) {
      if (e.tag === 13) {
        var t = un(e),
          n = Bt(e, t);
        if (n !== null) {
          var s = Ye();
          It(n, e, t, s);
        }
        ga(e, t);
      }
    }),
    (So = function () {
      return ve;
    }),
    (Co = function (e, t) {
      var n = ve;
      try {
        return ((ve = e), t());
      } finally {
        ve = n;
      }
    }),
    (Rl = function (e, t, n) {
      switch (t) {
        case "input":
          if ((Il(e, n), (t = n.name), n.type === "radio" && t != null)) {
            for (n = e; n.parentNode; ) n = n.parentNode;
            for (
              n = n.querySelectorAll(
                "input[name=" + JSON.stringify("" + t) + '][type="radio"]',
              ),
                t = 0;
              t < n.length;
              t++
            ) {
              var s = n[t];
              if (s !== e && s.form === e.form) {
                var l = Ss(s);
                if (!l) throw Error(u(90));
                (Ga(s), Il(s, l));
              }
            }
          }
          break;
        case "textarea":
          qa(e, n);
          break;
        case "select":
          ((t = n.value), t != null && _n(e, !!n.multiple, t, !1));
      }
    }),
    (oo = ua),
    (uo = kn));
  var $p = { usingClientEntryPoint: !1, Events: [br, Fn, Ss, io, ao, ua] },
    Hr = {
      findFiberByHostInstance: hn,
      bundleType: 0,
      version: "18.3.1",
      rendererPackageName: "react-dom",
    },
    bp = {
      bundleType: Hr.bundleType,
      version: Hr.version,
      rendererPackageName: Hr.rendererPackageName,
      rendererConfig: Hr.rendererConfig,
      overrideHookState: null,
      overrideHookStateDeletePath: null,
      overrideHookStateRenamePath: null,
      overrideProps: null,
      overridePropsDeletePath: null,
      overridePropsRenamePath: null,
      setErrorHandler: null,
      setSuspenseHandler: null,
      scheduleUpdate: null,
      currentDispatcherRef: R.ReactCurrentDispatcher,
      findHostInstanceByFiber: function (e) {
        return ((e = mo(e)), e === null ? null : e.stateNode);
      },
      findFiberByHostInstance: Hr.findFiberByHostInstance || Pp,
      findHostInstancesForRefresh: null,
      scheduleRefresh: null,
      scheduleRoot: null,
      setRefreshHandler: null,
      getCurrentFiber: null,
      reconcilerVersion: "18.3.1-next-f1338f8080-20240426",
    };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var ol = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!ol.isDisabled && ol.supportsFiber)
      try {
        ((ls = ol.inject(bp)), ($t = ol));
      } catch {}
  }
  return (
    (nt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = $p),
    (nt.createPortal = function (e, t) {
      var n =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!va(t)) throw Error(u(200));
      return Ip(e, t, null, n);
    }),
    (nt.createRoot = function (e, t) {
      if (!va(e)) throw Error(u(299));
      var n = !1,
        s = "",
        l = Bc;
      return (
        t != null &&
          (t.unstable_strictMode === !0 && (n = !0),
          t.identifierPrefix !== void 0 && (s = t.identifierPrefix),
          t.onRecoverableError !== void 0 && (l = t.onRecoverableError)),
        (t = ha(e, 1, !1, null, null, n, !1, s, l)),
        (e[Mt] = t.current),
        Pr(e.nodeType === 8 ? e.parentNode : e),
        new ya(t)
      );
    }),
    (nt.findDOMNode = function (e) {
      if (e == null) return null;
      if (e.nodeType === 1) return e;
      var t = e._reactInternals;
      if (t === void 0)
        throw typeof e.render == "function"
          ? Error(u(188))
          : ((e = Object.keys(e).join(",")), Error(u(268, e)));
      return ((e = mo(t)), (e = e === null ? null : e.stateNode), e);
    }),
    (nt.flushSync = function (e) {
      return kn(e);
    }),
    (nt.hydrate = function (e, t, n) {
      if (!il(t)) throw Error(u(200));
      return al(null, e, t, !0, n);
    }),
    (nt.hydrateRoot = function (e, t, n) {
      if (!va(e)) throw Error(u(405));
      var s = (n != null && n.hydratedSources) || null,
        l = !1,
        a = "",
        d = Bc;
      if (
        (n != null &&
          (n.unstable_strictMode === !0 && (l = !0),
          n.identifierPrefix !== void 0 && (a = n.identifierPrefix),
          n.onRecoverableError !== void 0 && (d = n.onRecoverableError)),
        (t = Fc(t, null, e, 1, n ?? null, l, !1, a, d)),
        (e[Mt] = t.current),
        Pr(e),
        s)
      )
        for (e = 0; e < s.length; e++)
          ((n = s[e]),
            (l = n._getVersion),
            (l = l(n._source)),
            t.mutableSourceEagerHydrationData == null
              ? (t.mutableSourceEagerHydrationData = [n, l])
              : t.mutableSourceEagerHydrationData.push(n, l));
      return new ll(t);
    }),
    (nt.render = function (e, t, n) {
      if (!il(t)) throw Error(u(200));
      return al(null, e, t, !1, n);
    }),
    (nt.unmountComponentAtNode = function (e) {
      if (!il(e)) throw Error(u(40));
      return e._reactRootContainer
        ? (kn(function () {
            al(null, null, e, !1, function () {
              ((e._reactRootContainer = null), (e[Mt] = null));
            });
          }),
          !0)
        : !1;
    }),
    (nt.unstable_batchedUpdates = ua),
    (nt.unstable_renderSubtreeIntoContainer = function (e, t, n, s) {
      if (!il(n)) throw Error(u(200));
      if (e == null || e._reactInternals === void 0) throw Error(u(38));
      return al(e, t, n, !1, s);
    }),
    (nt.version = "18.3.1-next-f1338f8080-20240426"),
    nt
  );
}
var Jc;
function Fp() {
  if (Jc) return Na.exports;
  Jc = 1;
  function i() {
    if (
      !(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      )
    )
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i);
      } catch (o) {
        console.error(o);
      }
  }
  return (i(), (Na.exports = Ap()), Na.exports);
}
var Xc;
function zp() {
  if (Xc) return ul;
  Xc = 1;
  var i = Fp();
  return ((ul.createRoot = i.createRoot), (ul.hydrateRoot = i.hydrateRoot), ul);
}
var Bp = zp();
const vt = ["mon", "tue", "wed", "thu", "fri"],
  Kr = {
    reached: "Spoke to parent",
    "no-answer": "No answer",
    "left-message": "Left a message",
  },
  fl = {
    attendance: "Attendance",
    authorised: "Authorised absence",
    unauthorised: "Unauthorised absence",
    exclusion: "Exclusion",
    "not-counted": "Not counted",
    "not-a-mark": "Not a mark",
  },
  _a = {
    none: "Day pupil",
    weekly: "Weekly boarder",
    flexi: "Flexi boarder",
    full: "Full-time boarder",
  },
  Ma = {
    teacher: "Teacher",
    office: "Office",
    boarding: "Boarding",
    leader: "Senior leader",
    admin: "Administrator",
    it: "IT support",
    welfare: "Welfare-trained",
    kitchen: "Kitchen",
  },
  In = {
    pickup: "Pickups",
    bus: "School buses",
    dropoff: "Drop-offs",
    boarding: "Boarding",
    absent: "Absent",
  },
  Pt = ["P1", "P2", "P3", "P4", "P5", "P6", "P7"],
  Ht = ["S1", "S2", "S3", "S4", "S5", "S6"];
function id(i) {
  return Pt.includes(i) ? "junior" : Ht.includes(i) ? "senior" : null;
}
function ae(i) {
  return i ? `${i.firstName} ${i.lastName}` : "A pupil who has left";
}
function Rt(i) {
  return i
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
function tr(i) {
  let o = i >>> 0;
  const u = () => {
    o = (o + 1831565813) >>> 0;
    let f = o;
    return (
      (f = Math.imul(f ^ (f >>> 15), f | 1)),
      (f ^= f + Math.imul(f ^ (f >>> 7), f | 61)),
      ((f ^ (f >>> 14)) >>> 0) / 4294967296
    );
  };
  return { next: u, pick: (f) => f[Math.floor(u() * f.length)] };
}
const Up = [
    ["PU 3.40pm", "pickup"],
    ["PU 5pm", "pickup"],
    ["PU Fixture/Event", "pickup"],
    ["Early Pickup", "pickup"],
    ["Late Pickup", "pickup"],
    ["PDA Pickup", "pickup"],
    ["Pool Pickup", "pickup"],
    ["Bus - Arbroath", "bus"],
    ["Bus - Deeside", "bus"],
    ["Bus - Laurencekirk", "bus"],
    ["Bus - North", "bus"],
    ["Bus - South", "bus"],
    ["D/O Stracathro", "dropoff"],
    ["D/O Finavon", "dropoff"],
    ["D/O Stonehaven", "dropoff"],
    ["D/O Aberdeen", "dropoff"],
    ["D/O Montrose", "dropoff"],
    ["D/O Inverurie", "dropoff"],
    ["D/O Dundee", "dropoff"],
    ["Boarding", "boarding"],
    ["Absent", "absent"],
  ],
  Vp = [
    ["College", "attendance", !1, "Learning elsewhere"],
    ["Field Trip", "attendance", !1, "Filled in automatically from the event"],
    ["DofE", "attendance", !1, ""],
    [
      "Fixture",
      "attendance",
      !1,
      "Could merge with External Fixture/Sports Trng",
    ],
    ["External Fixture/Sports Trng", "attendance", !1, ""],
    ["Music Lesson", "attendance", !1, "In school; information only"],
    ["LAMDA", "attendance", !1, "In school; information only"],
    ["External Exam", "attendance", !1, ""],
    ["External PDA", "attendance", !1, "Personal Development Afternoon"],
    ["Work Experience", "attendance", !1, ""],
    [
      "With Matron",
      "attendance",
      !1,
      "In school; becomes Illness if sent home",
    ],
    ["Study Leave", "attendance", !0, ""],
    [
      "WFH - authorised",
      "authorised",
      !0,
      "Could count as attendance if work is set and checked",
    ],
    [
      "Med Appt",
      "authorised",
      !1,
      "Short appointments may count as attendance under the 2026 guidance",
    ],
    ["Appntmnt", "authorised", !1, "Could merge with Med Appt"],
    ["Illness (short)", "authorised", !1, ""],
    ["Illness (long)", "authorised", !1, ""],
    ["Bereavement", "authorised", !1, ""],
    ["Family Reason", "authorised", !1, ""],
    [
      "Parent Request",
      "authorised",
      !0,
      "Depends on whether the Head agreed it",
    ],
    ["Holiday", "authorised", !0, "Unauthorised unless the Head agreed it"],
    ["Other", "authorised", !1, "A note is required"],
    [
      "Weather",
      "authorised",
      !0,
      "School open, but the pupil could not travel",
    ],
    [
      "Unknown",
      "unauthorised",
      !1,
      "Goes on the office list until a reason is found",
    ],
    ["Snow Day", "not-counted", !1, "School closed"],
    [
      "Leaver",
      "not-a-mark",
      !1,
      "The pupil leaves the roll on their leaving date",
    ],
  ],
  Wp = [
    "Isla",
    "Freya",
    "Ava",
    "Olivia",
    "Emily",
    "Sophie",
    "Grace",
    "Millie",
    "Ella",
    "Eilidh",
    "Mairi",
    "Rosie",
    "Harriet",
    "Lucy",
    "Orla",
    "Skye",
    "Iona",
    "Ruby",
    "Amelia",
    "Catriona",
    "Jack",
    "Lewis",
    "Harris",
    "Finlay",
    "Callum",
    "Rory",
    "Fraser",
    "Angus",
    "Euan",
    "Hamish",
    "Archie",
    "Oliver",
    "Alfie",
    "Murray",
    "Ruaridh",
    "Cameron",
    "Struan",
    "Theo",
    "Max",
    "Ewan",
  ],
  Hp = [
    "Anderson",
    "Baird",
    "Buchanan",
    "Cameron",
    "Campbell",
    "Christie",
    "Crawford",
    "Duncan",
    "Ferguson",
    "Forbes",
    "Fraser",
    "Gordon",
    "Graham",
    "Grant",
    "Hamilton",
    "Hay",
    "Innes",
    "Johnston",
    "Keith",
    "Kerr",
    "Leslie",
    "Lindsay",
    "MacDonald",
    "MacKay",
    "MacLeod",
    "Mackenzie",
    "Menzies",
    "Munro",
    "Murray",
    "Ogilvie",
    "Paterson",
    "Ramsay",
    "Reid",
    "Robertson",
    "Ross",
    "Scott",
    "Sinclair",
    "Stewart",
    "Sutherland",
    "Wallace",
  ],
  Qp = [
    {
      title: "Mrs",
      first: "Fiona",
      last: "Lennox",
      job: "Head",
      roles: ["leader", "admin"],
      depts: ["junior", "senior"],
    },
    {
      title: "Mr",
      first: "Douglas",
      last: "Rennie",
      job: "Head of Junior School",
      roles: ["leader", "teacher"],
      depts: ["junior"],
    },
    {
      title: "Dr",
      first: "Alison",
      last: "Weir",
      job: "Head of Senior School",
      roles: ["leader", "teacher"],
      depts: ["senior"],
    },
    {
      title: "Mrs",
      first: "Karen",
      last: "Mathieson",
      job: "School Office",
      roles: ["office"],
      depts: ["junior", "senior"],
    },
    {
      title: "Ms",
      first: "Lorna",
      last: "Petrie",
      job: "School Office",
      roles: ["office", "admin"],
      depts: ["junior", "senior"],
    },
    {
      title: "Mr",
      first: "Neil",
      last: "Carnegie",
      job: "Houseparent",
      roles: ["boarding"],
      depts: ["senior"],
    },
    {
      title: "Mrs",
      first: "Gillian",
      last: "Carnegie",
      job: "Matron",
      roles: ["boarding"],
      depts: ["junior", "senior"],
    },
    {
      title: "Miss",
      first: "Hannah",
      last: "Brodie",
      job: "Junior School Teacher",
      roles: ["teacher"],
      depts: ["junior"],
    },
    {
      title: "Mrs",
      first: "Claire",
      last: "Lumsden",
      job: "Junior School Teacher",
      roles: ["teacher"],
      depts: ["junior"],
    },
    {
      title: "Mr",
      first: "Stuart",
      last: "Fyfe",
      job: "Junior School Teacher",
      roles: ["teacher"],
      depts: ["junior"],
    },
    {
      title: "Mrs",
      first: "Joanna",
      last: "Tosh",
      job: "Junior School Teacher",
      roles: ["teacher"],
      depts: ["junior"],
    },
    {
      title: "Miss",
      first: "Rachel",
      last: "Durward",
      job: "Junior School Teacher",
      roles: ["teacher"],
      depts: ["junior"],
    },
    {
      title: "Mr",
      first: "Graeme",
      last: "Coutts",
      job: "Junior School Teacher",
      roles: ["teacher"],
      depts: ["junior"],
    },
    {
      title: "Mrs",
      first: "Elaine",
      last: "Smart",
      job: "Junior School Teacher",
      roles: ["teacher"],
      depts: ["junior"],
    },
    {
      title: "Mr",
      first: "Craig",
      last: "Milne",
      job: "Teacher of Maths",
      roles: ["teacher"],
      depts: ["senior"],
    },
    {
      title: "Ms",
      first: "Kirsty",
      last: "Lowson",
      job: "Teacher of English",
      roles: ["teacher"],
      depts: ["senior"],
    },
    {
      title: "Mr",
      first: "Iain",
      last: "Doig",
      job: "Teacher of PE",
      roles: ["teacher"],
      depts: ["senior", "junior"],
    },
    {
      title: "Dr",
      first: "Morag",
      last: "Sturrock",
      job: "Teacher of Biology",
      roles: ["teacher"],
      depts: ["senior"],
    },
    {
      title: "Mrs",
      first: "Sarah",
      last: "Guthrie",
      job: "Teacher of History",
      roles: ["teacher"],
      depts: ["senior"],
    },
    {
      title: "Mr",
      first: "Alan",
      last: "Strachan",
      job: "Director of Music",
      roles: ["teacher"],
      depts: ["senior", "junior"],
    },
  ],
  Kp = {
    P1: 12,
    P2: 13,
    P3: 14,
    P4: 14,
    P5: 15,
    P6: 16,
    P7: 16,
    S1: 18,
    S2: 19,
    S3: 18,
    S4: 17,
    S5: 15,
    S6: 13,
  };
function $a() {
  return addPeople($a0());
}
function $a0() {
  const i = tr(20261103),
    o = [
      {
        id: "junior",
        name: "Junior School",
        years: Pt,
        amDeadline: "08:45",
        pmDeadline: "14:00",
      },
      {
        id: "senior",
        name: "Senior School",
        years: Ht,
        amDeadline: "08:45",
        pmDeadline: "14:00",
      },
    ],
    u = Up.map(([N, b]) => ({ id: Rt(N), label: N, kind: b })),
    c = Vp.map(([N, b, x, B]) => ({
      id: Rt(N),
      label: N,
      category: b,
      check: x,
      note: B,
    })),
    f = Qp.map((N) => ({
      id: Rt(`${N.first} ${N.last}`),
      title: N.title,
      firstName: N.first,
      lastName: N.last,
      email: `${N.first[0].toLowerCase()}.${N.last.toLowerCase()}@ballinstrath.example`,
      roles: N.roles,
      departmentIds: N.depts,
      jobTitle: N.job,
    })),
    p = (N, b) => Rt(`${N} ${b}`),
    m = [...Pt, ...Ht].map((N) => ({
      id: Rt(N),
      name: N,
      kind: "registration",
      departmentId: Pt.includes(N) ? "junior" : "senior",
      tutorIds: [],
      pupilIds: [],
    })),
    v = u
      .filter((N) => N.kind !== "boarding" && N.kind !== "absent")
      .filter(
        (N) =>
          ![
            "early-pickup",
            "pu-fixture-event",
            "pda-pickup",
            "pool-pickup",
          ].includes(N.id),
      ),
    w = [],
    k = new Set();
  for (const N of [...Pt, ...Ht]) {
    const b = Pt.includes(N) ? "junior" : "senior";
    for (let x = 0; x < Kp[N]; x++) {
      let B = "",
        C = "";
      do ((B = i.pick(Wp)), (C = i.pick(Hp)));
      while (k.has(`${B} ${C}`));
      k.add(`${B} ${C}`);
      const R = i.pick(v).id,
        I = Object.fromEntries(vt.map((E) => [E, R]));
      (i.next() < 0.3 &&
        (I[i.pick(vt)] = i.next() < 0.5 ? "pu-5pm" : "late-pickup"),
        w.push({
          id: `p${String(w.length + 1).padStart(3, "0")}`,
          firstName: B,
          lastName: C,
          year: N,
          departmentId: b,
          groupId: Rt(N),
          boarding: "none",
          journey: I,
          notes: "",
        }));
    }
  }
  const T = [
      "full",
      "full",
      "full",
      "full",
      "full",
      "weekly",
      "weekly",
      "weekly",
      "weekly",
      "weekly",
      "weekly",
      "flexi",
      "flexi",
      "flexi",
      "flexi",
    ],
    O = w.filter((N) =>
      ["P6", "P7", "S1", "S2", "S3", "S4", "S5", "S6"].includes(N.year),
    ),
    g = new Set();
  for (const N of T) {
    let b;
    do b = i.pick(O);
    while (g.has(b.id));
    if ((g.add(b.id), (b.boarding = N), N === "full" || N === "weekly"))
      for (const x of vt) b.journey[x] = "boarding";
    else ((b.journey.mon = "boarding"), (b.journey.wed = "boarding"));
  }
  const L = (N, b) => {
    const x = new Set();
    for (; x.size < N; ) x.add(i.pick(b).id);
    return [...x];
  };
  return (
    m.push(
      {
        id: "choir",
        name: "Chamber Choir",
        kind: "activity",
        departmentId: null,
        tutorIds: [p("Alan", "Strachan")],
        pupilIds: L(
          18,
          w.filter((N) => !["P1", "P2", "P3"].includes(N.year)),
        ),
      },
      {
        id: "1st-xi-hockey",
        name: "1st XI Hockey",
        kind: "activity",
        departmentId: "senior",
        tutorIds: [p("Iain", "Doig")],
        pupilIds: L(
          14,
          w.filter((N) => ["S3", "S4", "S5", "S6"].includes(N.year)),
        ),
      },
    ),
    {
      version: 5,
      school: { name: "Ballinstrath School", demo: !0 },
      settings: {
        escalateAt: "10:30",
        rollCallAt: "18:00",
        termStart: "2026-08-18",
        holidays: [
          { name: "October holiday", from: "2026-10-12", to: "2026-10-16" },
        ],
        persistentBelow: 90,
      },
      departments: o,
      groups: m,
      pupils: w,
      staff: f,
      transport: u,
      reasons: c,
      marks: {},
      registers: {},
      contacts: [],
      changes: [],
      dayJourney: {},
      events: [],
      signOuts: [],
      rollCalls: [],
      sickBay: {},
      simulatedDates: [],
    }
  );
}
/* ===== People and sets: sample data (added November 2026) ===== */
const SUBJECTS = [
  { id: "english", name: "English", core: !0 },
  { id: "maths", name: "Maths", core: !0 },
  { id: "science", name: "Science", junior: !0 },
  { id: "biology", name: "Biology" },
  { id: "chemistry", name: "Chemistry" },
  { id: "physics", name: "Physics" },
  { id: "history", name: "History" },
  { id: "geography", name: "Geography" },
  { id: "french", name: "French" },
  { id: "art", name: "Art and Design" },
  { id: "music", name: "Music" },
  { id: "pe", name: "PE" },
  { id: "computing", name: "Computing Science" },
  { id: "business", name: "Business Management" },
];
const SUBJECT_TEACHERS = {
  english: ["kirsty-lowson"],
  maths: ["craig-milne"],
  science: ["peter-ritchie", "morag-sturrock"],
  biology: ["morag-sturrock"],
  chemistry: ["peter-ritchie"],
  physics: ["peter-ritchie"],
  history: ["sarah-guthrie"],
  geography: ["anna-baxter"],
  french: ["elspeth-gray"],
  art: ["kate-robb"],
  music: ["alan-strachan"],
  pe: ["iain-doig"],
  computing: ["david-cowie"],
  business: ["david-cowie"],
};
const EXTRA_STAFF = [
  { title: "Mr", first: "Peter", last: "Ritchie", job: "Teacher of Chemistry and Physics" },
  { title: "Ms", first: "Anna", last: "Baxter", job: "Teacher of Geography" },
  { title: "Mrs", first: "Elspeth", last: "Gray", job: "Teacher of Modern Languages" },
  { title: "Ms", first: "Kate", last: "Robb", job: "Teacher of Art and Design" },
  { title: "Mr", first: "David", last: "Cowie", job: "Teacher of Computing and Business" },
  { title: "Mr", first: "Gary", last: "Low", job: "IT Manager", roles: ["it"], depts: [] },
];
/* How many subjects (besides English and Maths) pupils choose in each year */
const ELECTIVES_BY_YEAR = { S3: 5, S4: 5, S5: 4, S6: 3 };

function subjectOrder(id) {
  const n = SUBJECTS.findIndex((s) => s.id === id);
  return n < 0 ? 99 : n;
}
function setOrder(a, b) {
  return (
    Ht.indexOf(a.year) - Ht.indexOf(b.year) ||
    subjectOrder(a.subjectId) - subjectOrder(b.subjectId) ||
    a.name.localeCompare(b.name)
  );
}
function byPupilName(a, b) {
  return (
    a.lastName.localeCompare(b.lastName) || a.firstName.localeCompare(b.firstName)
  );
}

function buildSets(d, rnd) {
  const reg = (y) =>
    d.groups.find((g) => g.kind === "registration" && g.name === y);
  const electives = SUBJECTS.filter((s) => !s.core && !s.junior).map((s) => s.id);
  const subjectName = (id) => SUBJECTS.find((s) => s.id === id).name;
  const choices = {};
  const sets = [];
  const blank = {
    confirmedBy: "",
    confirmedAt: "",
  };
  for (const y of Ht) {
    const g = reg(y);
    if (!g) continue;
    const pupils = d.pupils.filter((p) => p.groupId === g.id);
    /* S1 and S2 move as one class for every subject. From S3, only English and Maths do. */
    const whole =
      y === "S1" || y === "S2"
        ? SUBJECTS.filter(
            (s) => !["business", "biology", "chemistry", "physics"].includes(s.id),
          )
        : SUBJECTS.filter((s) => s.core);
    for (const s of whole)
      sets.push({
        id: `${Rt(y)}-${s.id}`,
        name: `${y} ${s.name}`,
        year: y,
        subjectId: s.id,
        teacherIds: [...(SUBJECT_TEACHERS[s.id] ?? [])],
        source: "group",
        groupId: g.id,
        pupilIds: [],
        status: "automatic",
        ...blank,
      });
    const n = ELECTIVES_BY_YEAR[y];
    if (!n) continue;
    for (const p of pupils) {
      const pool = [...electives],
        picked = [];
      for (; picked.length < n && pool.length; )
        picked.push(pool.splice(Math.floor(rnd.next() * pool.length), 1)[0]);
      choices[p.id] = picked;
    }
    for (const sid of electives) {
      const ids = pupils
        .filter((p) => choices[p.id].includes(sid))
        .map((p) => p.id);
      if (!ids.length) continue;
      sets.push({
        id: `${Rt(y)}-${sid}`,
        name: `${y} ${subjectName(sid)}`,
        year: y,
        subjectId: sid,
        teacherIds: [...(SUBJECT_TEACHERS[sid] ?? [])],
        source: "choices",
        groupId: g.id,
        pupilIds: ids,
        status: "to-check",
        ...blank,
      });
    }
  }
  /* Realistic loose ends for the demo: three pupils changed their choice to a
     science after the lists were drafted, and one dropped a subject. */
  const flagged = new Set();
  const science = sets.filter(
    (s) =>
      s.source === "choices" &&
      (s.subjectId === "chemistry" || s.subjectId === "physics"),
  );
  for (let k = 0; k < 3 && science.length; k++) {
    const s = science[Math.floor(rnd.next() * science.length)];
    const cand = d.pupils.filter(
      (p) =>
        p.year === s.year &&
        choices[p.id] &&
        !choices[p.id].includes(s.subjectId),
    );
    if (!cand.length) continue;
    const p = cand[Math.floor(rnd.next() * cand.length)];
    choices[p.id] = [...choices[p.id], s.subjectId];
    flagged.add(s.id);
  }
  const hist = sets.find(
    (s) => s.source === "choices" && s.subjectId === "geography" && s.pupilIds.length > 3,
  );
  if (hist) {
    const pid = hist.pupilIds[0];
    choices[pid] = choices[pid].filter((x) => x !== hist.subjectId);
    flagged.add(hist.id);
  }
  /* Some teachers have already checked their lists */
  let minute = 0;
  for (const s of sets) {
    if (s.source !== "choices" || flagged.has(s.id)) continue;
    const early = ["morag-sturrock", "sarah-guthrie"].includes(s.teacherIds[0]);
    if (early || (s.teacherIds[0] !== "peter-ritchie" && rnd.next() < 0.3)) {
      s.status = "confirmed";
      s.confirmedBy = s.teacherIds[0] ?? "";
      minute += 7;
      s.confirmedAt = `2026-11-0${early ? 3 : 4}T${String(12 + Math.floor(minute / 60) % 5).padStart(2, "0")}:${String(minute % 60).padStart(2, "0")}:00`;
    }
  }
  return {
    subjects: SUBJECTS.map((s) => ({ id: s.id, name: s.name, core: !!s.core })),
    sets,
    subjectChoices: choices,
  };
}

const PARENT_F = ["Fiona", "Karen", "Lynne", "Morag", "Claire", "Gillian", "Joanne", "Nicola", "Kirsty", "Louise", "Heather", "Alison", "Emma", "Rachel", "Shona", "Lesley", "Jennifer", "Susan"];
const PARENT_M = ["Graham", "Stuart", "Craig", "Andrew", "Neil", "Kenneth", "Euan", "Scott", "Gordon", "Douglas", "Martin", "Colin", "Alistair", "Derek", "Ross", "Barry", "Grant", "Mark"];
const TOWNS = ["Montrose", "Brechin", "Stonehaven", "Laurencekirk", "Aberdeen", "Forfar", "Arbroath", "Edzell", "Banchory", "Inverurie"];

function buildParents(d, rnd) {
  const contacts = [],
    links = [],
    emails = new Set();
  const pick = (a) => a[Math.floor(rnd.next() * a.length)];
  const addContact = (fam, title, first, last, town, household) => {
    let e = `${first}.${last}`.toLowerCase().replace(/[^a-z.]/g, "");
    let base = e,
      n = 1;
    for (; emails.has(e); ) e = `${base}${++n}`;
    emails.add(e);
    const c = {
      id: `c${String(contacts.length + 1).padStart(3, "0")}`,
      familyId: fam,
      title,
      firstName: first,
      lastName: last,
      email: `${e}@example.com`,
      phone: `07700 900${String(contacts.length + 1).padStart(3, "0")}`,
      town,
      household,
    };
    return (contacts.push(c), c);
  };
  /* Group pupils into families. Some share a surname and become siblings. */
  const pupils = [...d.pupils].sort(
    (a, b) => a.lastName.localeCompare(b.lastName) || a.id.localeCompare(b.id),
  );
  const noContact = pupils.filter((p) => p.year === "S1")[3];
  const families = [];
  for (const p of pupils) {
    if (noContact && p.id === noContact.id) continue;
    const last = families[families.length - 1];
    if (
      last &&
      last.lastName === p.lastName &&
      last.children.length < 3 &&
      rnd.next() < 0.6
    )
      last.children.push(p);
    else families.push({ lastName: p.lastName, children: [p] });
  }
  families.forEach((f, idx) => {
    const fam = `f${String(idx + 1).padStart(3, "0")}`;
    const town = pick(TOWNS);
    const roll = rnd.next();
    const people = [];
    const both = { reports: !0, letters: !0, portal: !0 };
    if (roll < 0.7) {
      const mumLast = rnd.next() < 0.15 ? pick(Hp) : f.lastName;
      people.push([addContact(fam, "Mrs", pick(PARENT_F), mumLast, town, "A"), "Mother", !0, !0, both]);
      people.push([addContact(fam, "Mr", pick(PARENT_M), f.lastName, town, "A"), "Father", !0, !0, both]);
    } else if (roll < 0.82) {
      /* Two households: both parents keep parental responsibility and get reports */
      const other = pick(TOWNS.filter((t) => t !== town));
      people.push([addContact(fam, "Ms", pick(PARENT_F), pick(Hp), town, "A"), "Mother", !0, !0, both]);
      people.push([addContact(fam, "Mr", pick(PARENT_M), f.lastName, other, "B"), "Father", rnd.next() < 0.5, !0, both]);
    } else if (roll < 0.92) {
      const mum = rnd.next() < 0.7;
      people.push([
        addContact(fam, mum ? "Ms" : "Mr", pick(mum ? PARENT_F : PARENT_M), f.lastName, town, "A"),
        mum ? "Mother" : "Father",
        !0,
        !0,
        both,
      ]);
    } else {
      people.push([addContact(fam, "Mrs", pick(PARENT_F), f.lastName, town, "A"), "Grandmother (guardian)", !0, !0, both]);
    }
    const boarder = f.children.some((c) => c.boarding === "full");
    if (boarder)
      people.push([
        addContact(fam, "Mrs", pick(PARENT_F), pick(Hp), pick(TOWNS), "C"),
        "Local guardian",
        !1,
        !1,
        { reports: !1, letters: !0, portal: !1 },
      ]);
    else if (rnd.next() < 0.25) {
      const woman = rnd.next() < 0.5;
      people.push([
        addContact(fam, woman ? "Mrs" : "Mr", pick(woman ? PARENT_F : PARENT_M), pick(Hp), town, "C"),
        rnd.next() < 0.5 ? "Aunt or uncle" : "Grandparent",
        !1,
        !1,
        { reports: !1, letters: !1, portal: !1 },
      ]);
    }
    for (const child of f.children)
      people.forEach(([c, rel, lives, resp, gets], i) =>
        links.push({
          pupilId: child.id,
          contactId: c.id,
          relationship: rel,
          priority: i + 1,
          livesWith: lives,
          responsibility: resp,
          receives: gets,
        }),
      );
  });
  return { parents: contacts, parentLinks: links };
}

function addPeople(d) {
  const out = { ...d };
  const have = new Set(out.staff.map((s) => s.id));
  const extra = EXTRA_STAFF.filter((s) => !have.has(Rt(`${s.first} ${s.last}`))).map(
    (s) => ({
      id: Rt(`${s.first} ${s.last}`),
      title: s.title,
      firstName: s.first,
      lastName: s.last,
      email: `${s.first[0].toLowerCase()}.${s.last.toLowerCase()}@ballinstrath.example`,
      roles: s.roles ?? ["teacher"],
      departmentIds: s.depts ?? ["senior"],
      jobTitle: s.job,
    }),
  );
  out.staff = [...out.staff, ...extra].map((s) =>
    s.id === "lorna-petrie" && s.jobTitle === "School Office" ? { ...s, jobTitle: "Office Manager" } : s,
  );
  if (!Array.isArray(out.sets)) Object.assign(out, buildSets(out, tr(20261105)));
  if (!Array.isArray(out.parents)) Object.assign(out, buildParents(out, tr(20261106)));
  /* Tidy titles so they match first names */
  out.parents = out.parents.map((c) =>
    PARENT_M.includes(c.firstName) && c.title !== "Mr"
      ? { ...c, title: "Mr" }
      : PARENT_F.includes(c.firstName) && c.title === "Mr"
        ? { ...c, title: "Mrs" }
        : c,
  );
  out.subjectChoices = out.subjectChoices ?? {};
  out.parentLinks = out.parentLinks ?? [];
  out.version = 6;
  return addRoll(out);
}

/* ===== Joiners, leavers, group history and the record log (added November 2026) ===== */
function todayStr() {
  return Ve(new Date());
}
function dayBefore(s) {
  const t = pl(s);
  return (t.setDate(t.getDate() - 1), Ve(t));
}
function nextYearOf(y) {
  const all = [...Pt, ...Ht];
  const k = all.indexOf(y);
  return k < 0 || k === all.length - 1 ? null : all[k + 1];
}
function allPupilsOf(d) {
  return [...d.pupils, ...(d.pupilsUpcoming ?? []), ...(d.pupilsLeft ?? [])];
}
function nextPupilId(d) {
  const n =
    allPupilsOf(d).reduce((m, p) => Math.max(m, Number(p.id.replace(/\D/g, "")) || 0), 0) + 1;
  return `p${String(n).padStart(3, "0")}`;
}
function regGroupFor(d, year) {
  return d.groups.find((g) => g.kind === "registration" && g.name === year);
}
function withRollFields(p, start) {
  return {
    ...p,
    scn: p.scn ?? "",
    startDate: p.startDate || start,
    leaveDate: p.leaveDate ?? "",
    memberships: p.memberships ?? [{ groupId: p.groupId, from: p.startDate || start, to: "" }],
  };
}
function stripFromLists(d, id) {
  return {
    ...d,
    groups: d.groups.map((g) => ({ ...g, pupilIds: g.pupilIds.filter((x) => x !== id) })),
    sets: (d.sets ?? []).map((s) => ({ ...s, pupilIds: s.pupilIds.filter((x) => x !== id) })),
  };
}
function closeMemberships(p, on) {
  return (p.memberships ?? []).map((m) => (m.to ? m : { ...m, to: on }));
}
/* Moves pupils between "starting soon", "on roll" and "left" by their dates */
function applyRollDates(d, today) {
  let out = d;
  const arrive = (d.pupilsUpcoming ?? []).filter((p) => p.startDate && p.startDate <= today);
  const go = d.pupils.filter((p) => p.leaveDate && p.leaveDate < today);
  if (!arrive.length && !go.length) return d;
  const goIds = new Set(go.map((p) => p.id));
  const arriveIds = new Set(arrive.map((p) => p.id));
  out = {
    ...out,
    pupils: [...out.pupils.filter((p) => !goIds.has(p.id)), ...arrive],
    pupilsUpcoming: (out.pupilsUpcoming ?? []).filter((p) => !arriveIds.has(p.id)),
    pupilsLeft: [
      ...(out.pupilsLeft ?? []),
      ...go.map((p) => ({ ...p, memberships: closeMemberships(p, p.leaveDate) })),
    ],
  };
  for (const id of goIds) out = stripFromLists(out, id);
  return out;
}
function seedRoll(d) {
  const start = d.settings?.termStart || "2026-08-18";
  const out = { ...d };
  out.pupils = out.pupils.map((p) => withRollFields(p, start));
  /* A current short-stay pupil from abroad */
  const visitor = out.pupils.find((p) => p.year === "S4" && p.boarding === "none");
  visitor &&
    (out.pupils = out.pupils.map((p) =>
      p.id === visitor.id
        ? {
            ...p,
            leaveDate: "2026-12-18",
            notes: p.notes || "Visiting from Madrid for the autumn term.",
          }
        : p,
    ));
  const mk = (first, last, year, startDate, leaveDate, notes) => {
    const g = regGroupFor(out, year);
    const rec = withRollFields(
      {
        id: nextPupilId(out),
        firstName: first,
        lastName: last,
        year,
        departmentId: id(year) ?? "junior",
        groupId: g ? g.id : Rt(year),
        boarding: "none",
        journey: Object.fromEntries(vt.map((v) => [v, "pu-3-40pm"])),
        notes,
        scn: "",
      },
      startDate,
    );
    return ((rec.startDate = startDate), (rec.leaveDate = leaveDate), (rec.memberships = [{ groupId: rec.groupId, from: startDate, to: leaveDate && leaveDate < todayStr() ? leaveDate : "" }]), rec);
  };
  out.pupilsUpcoming = [];
  out.pupilsLeft = [];
  out.pupilsUpcoming.push(mk("Clara", "Fernández", "S3", "2027-01-06", "2027-03-26", "Visiting from Valencia for the spring term. Weekly boarder from her second week."));
  out.pupilsUpcoming.push(mk("Noah", "Bennett", "P4", "2027-01-06", "", "Family moving up from Newcastle at Christmas."));
  out.pupilsLeft.push(mk("Harry", "Lyall", "S5", start, "2026-10-09", "Family moved to Inverness."));
  out.pupilsLeft.push(mk("Mia", "Petrie", "P6", start, "2026-09-25", ""));
  /* Give the left pupils a closed group history */
  out.pupilsLeft = out.pupilsLeft.map((p) => ({ ...p, memberships: closeMemberships(p, p.leaveDate) }));
  /* One pupil who changed registration group in October */
  const mover = out.pupils.find((p) => p.year === "P5");
  const other = mover && out.groups.find((g) => g.kind === "activity");
  mover &&
    other &&
    (out.pupils = out.pupils.map((p) =>
      p.id === mover.id
        ? {
            ...p,
            memberships: [
              { groupId: "p4", from: "2026-08-18", to: "2026-08-28" },
              { groupId: p.groupId, from: "2026-08-31", to: "" },
            ],
          }
        : p,
    ));
  out.peopleLog = [];
  mover &&
    out.peopleLog.push({ at: "2026-08-31T09:12:00", by: "karen-mathieson", pupilId: mover.id, field: "Registration group", from: "P4", to: "P5" });
  visitor &&
    out.peopleLog.push({ at: "2026-08-14T11:40:00", by: "karen-mathieson", pupilId: visitor.id, field: "Leaving date", from: "", to: "2026-12-18" });
  out.rollovers = [];
  return out;
}
function addRoll(d) {
  let out = d;
  if (!Array.isArray(out.pupilsUpcoming)) out = seedRoll(out);
  const start = out.settings?.termStart || "2026-08-18";
  out = {
    ...out,
    pupils: out.pupils.map((p) => withRollFields(p, start)),
    pupilsUpcoming: (out.pupilsUpcoming ?? []).map((p) => withRollFields(p, start)),
    pupilsLeft: (out.pupilsLeft ?? []).map((p) => withRollFields(p, start)),
    peopleLog: out.peopleLog ?? [],
    rollovers: out.rollovers ?? [],
  };
  return addConcerns(upgradePermissions(addBranding(addEvening(addReports(addLunches(addPrivacy(applyRollDates(out, todayStr()))))))));
}

const LOGGED_FIELDS = [
  ["firstName", "First name"],
  ["lastName", "Last name"],
  ["year", "Year"],
  ["groupId", "Registration group"],
  ["boarding", "Boarding"],
  ["scn", "SCN"],
  ["startDate", "Start date"],
  ["leaveDate", "Leaving date"],
  ["notes", "Notes"],
  ["diet", "Dietary requirements"],
];
function savePupilRecord(E, I, isNew, me) {
  const today = todayStr();
  const now = new Date().toISOString().slice(0, 19);
  const by = me ? me.id : "";
  const gname = (gid) => (E.groups.find((g) => g.id === gid) ?? {}).name ?? gid;
  let rec = { ...I };
  let log = [...(E.peopleLog ?? [])];
  if (isNew) {
    rec.id = nextPupilId(E);
    rec.startDate = rec.startDate || today;
    rec.memberships = [{ groupId: rec.groupId, from: rec.startDate, to: "" }];
    log.push({ at: now, by, pupilId: rec.id, field: "Record", from: "", to: "Added" });
  } else {
    const old = allPupilsOf(E).find((p) => p.id === rec.id);
    if (old) {
      if (old.groupId !== rec.groupId) {
        const on = old.startDate > today ? old.startDate : today;
        rec.memberships = [...closeMemberships(old, on), { groupId: rec.groupId, from: on, to: "" }];
      }
      for (const [k, label] of LOGGED_FIELDS) {
        const a = old[k] ?? "",
          b = rec[k] ?? "";
        a !== b &&
          log.push({
            at: now,
            by,
            pupilId: rec.id,
            field: label,
            from: k === "groupId" ? gname(a) : k === "boarding" ? _a[a] ?? a : a,
            to: k === "groupId" ? gname(b) : k === "boarding" ? _a[b] ?? b : b,
          });
      }
      (old.welfareNotes ?? "") !== (rec.welfareNotes ?? "") &&
        log.push({ at: now, by, pupilId: rec.id, field: "Medical and pastoral notes", from: "", to: "Changed" });
      JSON.stringify(old.journey) !== JSON.stringify(rec.journey) &&
        log.push({ at: now, by, pupilId: rec.id, field: "Usual journey home", from: "", to: "Changed" });
    }
  }
  let out = {
    ...E,
    peopleLog: log,
    pupils: E.pupils.filter((p) => p.id !== rec.id),
    pupilsUpcoming: (E.pupilsUpcoming ?? []).filter((p) => p.id !== rec.id),
    pupilsLeft: (E.pupilsLeft ?? []).filter((p) => p.id !== rec.id),
  };
  rec.startDate > today ? out.pupilsUpcoming.push(rec) : out.pupils.push(rec);
  return applyRollDates(out, today);
}
function leavePupil(E, pid, me) {
  const today = todayStr();
  const p = allPupilsOf(E).find((x) => x.id === pid);
  if (!p) return E;
  const gone = { ...p, leaveDate: today, memberships: closeMemberships(p, today) };
  let out = {
    ...E,
    pupils: E.pupils.filter((x) => x.id !== pid),
    pupilsUpcoming: (E.pupilsUpcoming ?? []).filter((x) => x.id !== pid),
    pupilsLeft: [...(E.pupilsLeft ?? []).filter((x) => x.id !== pid), gone],
    peopleLog: [
      ...(E.peopleLog ?? []),
      { at: new Date().toISOString().slice(0, 19), by: me ? me.id : "", pupilId: pid, field: "Left the roll", from: "", to: today },
    ],
  };
  return stripFromLists(out, pid);
}
function restorePupil(E, pid, me) {
  const today = todayStr();
  const p = (E.pupilsLeft ?? []).find((x) => x.id === pid);
  if (!p) return E;
  const back = {
    ...p,
    leaveDate: "",
    memberships: [...(p.memberships ?? []), { groupId: p.groupId, from: today, to: "" }],
  };
  return {
    ...E,
    pupils: [...E.pupils, back],
    pupilsLeft: E.pupilsLeft.filter((x) => x.id !== pid),
    peopleLog: [
      ...(E.peopleLog ?? []),
      { at: new Date().toISOString().slice(0, 19), by: me ? me.id : "", pupilId: pid, field: "Put back on the roll", from: p.leaveDate, to: "" },
    ],
  };
}
/* The year-end rollover. plan maps pupil id to "up", "repeat" or "leave". */
function runRollover(E, plan, newStart, me) {
  const today = todayStr();
  const now = new Date().toISOString().slice(0, 19);
  const by = me ? me.id : "";
  let groups = [...E.groups];
  const log = [...(E.peopleLog ?? [])];
  const kept = [],
    gone = [];
  let up = 0,
    rep = 0;
  for (const p of E.pupils) {
    const act = plan[p.id] ?? "up";
    if (act === "leave" || (act === "up" && !nextYearOf(p.year))) {
      gone.push({ ...p, leaveDate: p.leaveDate && p.leaveDate < today ? p.leaveDate : today, memberships: closeMemberships(p, today) });
      log.push({ at: now, by, pupilId: p.id, field: "Left the roll", from: p.year, to: "Year-end rollover" });
      continue;
    }
    const year = act === "repeat" ? p.year : nextYearOf(p.year);
    let g = groups.find((x) => x.kind === "registration" && x.name === year);
    g ||
      ((g = { id: Rt(year), name: year, kind: "registration", departmentId: id(year) ?? "senior", tutorIds: [], pupilIds: [] }),
      groups.push(g));
    const moved = g.id !== p.groupId;
    act === "repeat" ? rep++ : up++;
    log.push({ at: now, by, pupilId: p.id, field: "Year", from: p.year, to: act === "repeat" ? `${year} (repeating)` : year });
    kept.push({
      ...p,
      year,
      departmentId: id(year) ?? p.departmentId,
      groupId: g.id,
      memberships: moved ? [...closeMemberships(p, dayBefore(newStart)), { groupId: g.id, from: newStart, to: "" }] : p.memberships,
    });
  }
  let out = {
    ...E,
    groups,
    pupils: kept,
    pupilsLeft: [...(E.pupilsLeft ?? []), ...gone],
    peopleLog: log,
    rollovers: [
      ...(E.rollovers ?? []),
      { at: now, by, newStart, movedUp: up, repeating: rep, left: gone.length },
    ],
  };
  for (const p of gone) out = stripFromLists(out, p.id);
  /* Senior sets are redrafted from next year's subject choices and go back to teachers */
  const sets = buildSets(out, tr(Number(newStart.replace(/-/g, ""))));
  sets.sets = sets.sets.map((x) =>
    x.source === "choices" ? { ...x, status: "to-check", confirmedBy: "", confirmedAt: "" } : x,
  );
  return { ...out, ...sets };
}

const Sa = "school-register-poc:v1";
function Gp(i) {
  const o = Gp0(i);
  return o ? addPeople(o) : null;
}
function Gp0(i) {
  const o = i;
  if (
    !o ||
    !Array.isArray(o.pupils) ||
    !Array.isArray(o.groups) ||
    !Array.isArray(o.staff) ||
    ![1, 2, 3, 4, 5, 6].includes(o.version ?? 0)
  )
    return null;
  const u = o,
    c = { ...(o.dayJourney ?? {}) };
  for (const [m, h] of Object.entries(u.boardingTonight ?? {}))
    h && !c[m] && (c[m] = { transportId: "boarding", by: "", at: "" });
  const { boardingTonight: f, ...p } = o;
  return {
    ...p,
    version: 5,
    groups: (o.groups ?? []).map((m) =>
      m.kind === "registration" ? { ...m, tutorIds: [] } : m,
    ),
    settings: {
      escalateAt: "10:30",
      rollCallAt: "18:00",
      termStart: "2026-08-18",
      holidays: [
        { name: "October holiday", from: "2026-10-12", to: "2026-10-16" },
      ],
      persistentBelow: 90,
      ...(o.settings ?? {}),
    },
    marks: o.marks ?? {},
    registers: o.registers ?? {},
    contacts: o.contacts ?? [],
    changes: o.changes ?? [],
    dayJourney: c,
    events: o.events ?? [],
    signOuts: o.signOuts ?? [],
    rollCalls: o.rollCalls ?? [],
    sickBay: o.sickBay ?? {},
    simulatedDates: o.simulatedDates ?? [],
  };
}
/* DATA LAYER: every load and save of school data goes through Ca. To move
   to a real database, replace load, save and reset here; the screens stay
   the same. */
const Ca = {
    load() {
      try {
        const i = localStorage.getItem(Sa);
        if (i) {
          const o = Gp(JSON.parse(i));
          if (o) return o;
        }
      } catch {}
      return $a();
    },
    save(i) {
      try {
        localStorage.setItem(Sa, JSON.stringify(i));
      } catch {}
    },
    reset() {
      try {
        localStorage.removeItem(Sa);
      } catch {}
      return $a();
    },
  },
  Yp = [
    "first_name",
    "last_name",
    "year",
    "group",
    "boarding",
    "mon",
    "tue",
    "wed",
    "thu",
    "fri",
    "notes",
    "id",
    "scn",
  ],
  Jp = {
    "": "none",
    none: "none",
    day: "none",
    weekly: "weekly",
    flexi: "flexi",
    full: "full",
    "full-time": "full",
    fulltime: "full",
  };
function Xp(i) {
  const o = [];
  let u = [],
    c = "",
    f = !1;
  const p = i.replace(/^﻿/, "");
  for (let m = 0; m < p.length; m++) {
    const h = p[m];
    f
      ? h === '"'
        ? p[m + 1] === '"'
          ? ((c += '"'), m++)
          : (f = !1)
        : (c += h)
      : h === '"'
        ? (f = !0)
        : h === ","
          ? (u.push(c), (c = ""))
          : h ===
                `
` || h === "\r"
            ? (h === "\r" &&
                p[m + 1] ===
                  `
` &&
                m++,
              u.push(c),
              o.push(u),
              (u = []),
              (c = ""))
            : (c += h);
  }
  return (
    (c !== "" || u.length) && (u.push(c), o.push(u)),
    o.filter((m) => m.some((h) => h.trim() !== ""))
  );
}
function Zp(i) {
  return /[",\n\r]/.test(i) ? `"${i.replace(/"/g, '""')}"` : i;
}
function qp(i) {
  return i.map((o) => o.map(Zp).join(",")).join(`
`);
}
function em(i) {
  const o = (f) => {
      var p;
      return (
        ((p = i.transport.find((m) => m.id === f)) == null
          ? void 0
          : p.label) ?? f
      );
    },
    u = (f) => {
      var p;
      return (
        ((p = i.groups.find((m) => m.id === f)) == null ? void 0 : p.name) ?? f
      );
    },
    c = i.pupils.map((f) => [
      f.firstName,
      f.lastName,
      f.year,
      u(f.groupId),
      f.boarding,
      ...vt.map((p) => o(f.journey[p])),
      f.notes,
      f.id,
      f.scn ?? "",
    ]);
  return qp([[...Yp], ...c]);
}
function tm(i, o) {
  const u = Xp(i),
    c = [];
  if (u.length === 0)
    return {
      pupils: o.pupils,
      newGroups: [],
      errors: ["The file is empty."],
      added: 0,
      updated: 0,
    };
  const f = u[0].map((g) => Rt(g).replace(/-/g, "_")),
    p = (g) => f.indexOf(g);
  for (const g of ["first_name", "last_name", "year"])
    p(g) < 0 && c.push(`The header row needs a "${g}" column.`);
  if (c.length)
    return { pupils: o.pupils, newGroups: [], errors: c, added: 0, updated: 0 };
  const m = new Map(o.transport.map((g) => [g.label.toLowerCase(), g.id])),
    h = o.pupils.map((g) => ({ ...g, journey: { ...g.journey } })),
    v = [...o.groups],
    w = [];
  let k = 0,
    T = 0,
    O =
      allPupilsOf(o).reduce((g, L) => Math.max(g, Number(L.id.replace(/\D/g, "")) || 0), 0) +
      1;
  return (
    u.slice(1).forEach((g, L) => {
      const N = L + 2,
        b = (V) => (p(V) >= 0 ? (g[p(V)] ?? "").trim() : ""),
        x = b("first_name"),
        B = b("last_name"),
        C = b("year").toUpperCase();
      if (!x || !B) {
        c.push(`Row ${N}: first and last name are both needed.`);
        return;
      }
      const R = id(C);
      if (!R) {
        c.push(`Row ${N}: "${b("year")}" is not a year from P1 to S6.`);
        return;
      }
      const I = b("boarding").toLowerCase(),
        E = Jp[I];
      if (!E) {
        c.push(
          `Row ${N}: boarding must be blank, weekly, flexi or full, not "${b("boarding")}".`,
        );
        return;
      }
      const U = b("group") || C;
      let se = v.find(
        (V) =>
          V.kind === "registration" && V.name.toLowerCase() === U.toLowerCase(),
      );
      se ||
        ((se = {
          id: Rt(U) || `group-${v.length + 1}`,
          name: U,
          kind: "registration",
          departmentId: R,
          tutorIds: [],
          pupilIds: [],
        }),
        v.push(se),
        w.push(se));
      const be = {};
      let Ae = "";
      for (const V of vt) {
        const te = b(V);
        if (!te) {
          be[V] = E === "full" || E === "weekly" ? "boarding" : "pu-3-40pm";
          continue;
        }
        const X = m.get(te.toLowerCase());
        X
          ? (be[V] = X)
          : (Ae = `Row ${N}: "${te}" is not one of the school's journey home options.`);
      }
      if (Ae) {
        c.push(Ae);
        return;
      }
      const __id = b("id"),
        __scn = b("scn"),
        __named = h.filter(
          (V) =>
            V.firstName.toLowerCase() === x.toLowerCase() &&
            V.lastName.toLowerCase() === B.toLowerCase() &&
            V.year === C,
        );
      if (!__id && !__scn && __named.length > 1) {
        c.push(
          `Row ${N}: there are ${__named.length} pupils called ${x} ${B} in ${C}. Add an id or scn column so the right one is updated.`,
        );
        return;
      }
      const dt =
          (__id && h.find((V) => V.id === __id)) ||
          (__scn && h.find((V) => (V.scn ?? "") === __scn)) ||
          (__named.length === 1 ? __named[0] : void 0),
        Fe = {
          firstName: x,
          lastName: B,
          year: C,
          departmentId: R,
          groupId: se.id,
          boarding: E,
          journey: be,
          notes: b("notes"),
          ...(__scn ? { scn: __scn } : {}),
        };
      dt
        ? (Object.assign(dt, Fe), T++)
        : (h.push(withRollFields({ id: `p${String(O++).padStart(3, "0")}`, ...Fe }, Ve(new Date()))), k++);
    }),
    { pupils: h, newGroups: w, errors: c, added: k, updated: T }
  );
}
function nm(i) {
  let o = 0;
  for (let u = 0; u < i.length; u++) o = (o * 31 + i.charCodeAt(u)) >>> 0;
  return o;
}
function rm(i) {
  var u, c;
  const o = i.trim().split(/\s+/);
  return (
    (((u = o[0]) == null ? void 0 : u[0]) ?? "") +
    (((c = o[o.length - 1]) == null ? void 0 : c[0]) ?? "")
  ).toUpperCase();
}
function rt({ name: i, small: o, large: u }) {
  const c = (nm(i) % 6) + 1,
    f = o ? "avatar small" : u ? "avatar large" : "avatar";
  return r.jsx("span", {
    className: `${f} tone-${c}`,
    "aria-hidden": "true",
    children: rm(i),
  });
}
function Yr({ type: i }) {
  if (i === "none") return null;
  const o =
    i === "full"
      ? "Full-time boarder"
      : i === "weekly"
        ? "Weekly boarder"
        : "Flexi boarder";
  return r.jsx("span", { className: `pill boarding-${i}`, children: o });
}
function jt({ title: i, summary: o, actions: u }) {
  return r.jsxs("div", {
    className: "page-header",
    children: [
      r.jsxs("div", {
        className: "page-header-text",
        children: [
          r.jsx("h1", { children: i }),
          o && r.jsx("p", { className: "lede", children: o }),
        ],
      }),
      u && r.jsx("div", { className: "page-actions", children: u }),
    ],
  });
}
function Qt({ title: i, onClose: o, children: u, footer: c }) {
  const f = W.useRef(null);
  return (
    W.useEffect(() => {
      var m;
      const p = (h) => h.key === "Escape" && o();
      return (
        window.addEventListener("keydown", p),
        (m = f.current) == null || m.focus(),
        () => window.removeEventListener("keydown", p)
      );
    }, [o]),
    r.jsx("div", {
      className: "panel-backdrop",
      onClick: o,
      children: r.jsxs("div", {
        className: "panel",
        role: "dialog",
        "aria-modal": "true",
        "aria-label": i,
        ref: f,
        tabIndex: -1,
        onClick: (p) => p.stopPropagation(),
        children: [
          r.jsxs("div", {
            className: "panel-head",
            children: [
              r.jsx("h2", { children: i }),
              r.jsx("button", {
                type: "button",
                className: "btn ghost small",
                onClick: o,
                children: "Close",
              }),
            ],
          }),
          r.jsx("div", { className: "panel-body", children: u }),
          c && r.jsx("div", { className: "panel-foot", children: c }),
        ],
      }),
    })
  );
}
function gl({ label: i, confirmLabel: o, onConfirm: u, danger: c }) {
  const [f, p] = W.useState(!1);
  return f
    ? r.jsxs("span", {
        className: "confirm",
        children: [
          r.jsx("button", {
            type: "button",
            className: c ? "btn danger" : "btn primary",
            onClick: () => {
              (p(!1), u());
            },
            children: o,
          }),
          r.jsx("button", {
            type: "button",
            className: "btn ghost",
            onClick: () => p(!1),
            children: "Cancel",
          }),
        ],
      })
    : r.jsx("button", {
        type: "button",
        className: c ? "btn danger-outline" : "btn",
        onClick: () => p(!0),
        children: i,
      });
}
function yl(i, o) {
  return i.pupils
    .filter((u) => kd(i, u, o) === "boarding")
    .map((u) => ({ pupil: u, oneOff: u.boarding === "none" }))
    .sort(
      (u, c) =>
        u.pupil.lastName.localeCompare(c.pupil.lastName) ||
        u.pupil.firstName.localeCompare(c.pupil.firstName),
    );
}
function Aa(i, o, u) {
  return i.signOuts.find((c) => c.pupilId === o && c.date === u && !c.returned);
}
function nr(i, o, u) {
  return Aa(i, o, u) ? "signed-out" : i.sickBay[pn(u, o)] ? "sick-bay" : "in";
}
function Zc(i, o, u) {
  if (i.returned) return !1;
  const c = Ve(u);
  if (o < c) return !0;
  const f = `${String(u.getHours()).padStart(2, "0")}:${String(u.getMinutes()).padStart(2, "0")}`;
  return o === c && f > i.backBy;
}
function ad(i, o, u, c, f, p, m) {
  if (Aa(i, o, u)) return i;
  const h = {
    id: `so-${i.signOuts.length + 1}-${u}-${c}`,
    pupilId: o,
    date: u,
    out: c,
    backBy: f,
    destination: p,
    returned: null,
    by: m,
  };
  return { ...i, signOuts: [...i.signOuts, h] };
}
function od(i, o, u, c) {
  return {
    ...i,
    signOuts: i.signOuts.map((f) =>
      f.pupilId === o && f.date === u && !f.returned
        ? { ...f, returned: c }
        : f,
    ),
  };
}
function sm(i, o, u, c) {
  const f = i.departments.find((h) => h.id === c) ?? i.departments[0];
  if (u < f.amDeadline) return { date: o, session: "am" };
  if (u < f.pmDeadline) return { date: o, session: "pm" };
  const p = new Date(`${o}T12:00:00`);
  return (
    p.setDate(p.getDate() + 1),
    { date: vl(Ve(p), Ve(new Date(p.getTime() + 7 * 864e5)))[0], session: "am" }
  );
}
function ud(i, o, u, c, f) {
  const p = i.pupils.find((w) => w.id === o);
  if (!p) return i;
  const m = `${u}T${c}:00`;
  let h = { ...i, sickBay: { ...i.sickBay, [pn(u, o)]: { by: f, at: m } } };
  const v = sm(i, u, c, p.departmentId);
  return (
    h.marks[Me(v.date, v.session, o)] ||
      (h = Xr(
        h,
        o,
        v.date,
        v.session,
        { value: "absent", reasonId: "with-matron", source: "", arrival: "" },
        f,
        !0,
        m,
      ).data),
    h
  );
}
function lm(i, o, u) {
  const c = { ...i.sickBay };
  return (delete c[pn(u, o)], { ...i, sickBay: c });
}
const im = new Set(["music-lesson", "lamda", "with-matron"]),
  cd = "17:30";
function dd(i, o, u) {
  var p;
  if (u >= cd)
    return yl(i, o)
      .filter((m) => nr(i, m.pupil.id, o) !== "signed-out")
      .map((m) => ({
        pupilId: m.pupil.id,
        note: nr(i, m.pupil.id, o) === "sick-bay" ? "Sick bay" : "Boarder",
      }));
  const c = u >= er ? "pm" : "am",
    f = [];
  for (const m of i.pupils) {
    if (Aa(i, m.id, o)) continue;
    const h =
      i.marks[Me(o, c, m.id)] ??
      (c === "pm" ? i.marks[Me(o, "am", m.id)] : void 0);
    if (!h) {
      f.push({ pupilId: m.id, note: "Not registered yet" });
      continue;
    }
    h.value === "present"
      ? f.push({ pupilId: m.id, note: "" })
      : h.value === "late"
        ? f.push({
            pupilId: m.id,
            note: h.arrival ? `Arrived ${h.arrival}` : "Late",
          })
        : h.reasonId &&
          im.has(h.reasonId) &&
          f.push({
            pupilId: m.id,
            note:
              ((p = i.reasons.find((v) => v.id === h.reasonId)) == null
                ? void 0
                : p.label) ?? "",
          });
  }
  return f;
}
function fd(i, o) {
  return yl(i, o)
    .filter((u) => nr(i, u.pupil.id, o) !== "signed-out")
    .map((u) => ({
      pupilId: u.pupil.id,
      note:
        nr(i, u.pupil.id, o) === "sick-bay"
          ? "Sick bay"
          : u.oneOff
            ? "One-off"
            : "",
    }));
}
function Fa(i, o, u, c, f, p = `rc-${o}-${u}-${c}-${i.rollCalls.length + 1}`) {
  const m = o === "fire" ? dd(i, u, c) : fd(i, u),
    h = {
      id: p,
      kind: o,
      date: u,
      startedAt: c,
      finishedAt: null,
      by: f,
      expected: m,
      found: [],
    };
  return { data: { ...i, rollCalls: [...i.rollCalls, h] }, id: p };
}
function ba(i, o, u, c) {
  return {
    ...i,
    rollCalls: i.rollCalls.map((f) =>
      f.id !== o
        ? f
        : {
            ...f,
            found: c
              ? [...new Set([...f.found, u])]
              : f.found.filter((p) => p !== u),
          },
    ),
  };
}
function pd(i, o, u) {
  return {
    ...i,
    rollCalls: i.rollCalls.map((c) =>
      c.id === o ? { ...c, finishedAt: u } : c,
    ),
  };
}
function Ta(i) {
  return i.expected.map((o) => o.pupilId).filter((o) => !i.found.includes(o));
}
function am(i, o, u) {
  return [...i.rollCalls].reverse().find((c) => c.kind === o && c.date === u);
}
const Da = 5,
  er = "12:30",
  xt = { am: "Morning", pm: "Afternoon" };
function Ve(i) {
  const o = i.getFullYear(),
    u = String(i.getMonth() + 1).padStart(2, "0"),
    c = String(i.getDate()).padStart(2, "0");
  return `${o}-${u}-${c}`;
}
function Ue(i) {
  return `${String(i.getHours()).padStart(2, "0")}:${String(i.getMinutes()).padStart(2, "0")}`;
}
function pl(i) {
  const [o, u, c] = i.split("-").map(Number);
  return new Date(o, u - 1, c, 12);
}
function Pn(i, o) {
  const [u, c] = i.split(":").map(Number),
    f = u * 60 + c + o;
  return `${String(Math.floor(f / 60)).padStart(2, "0")}:${String(f % 60).padStart(2, "0")}`;
}
function sr(i) {
  const o = pl(i).getDay();
  return o >= 1 && o <= 5 ? vt[o - 1] : null;
}
function Je(i) {
  const o = new Date(i);
  for (; o.getDay() === 0 || o.getDay() === 6; ) o.setDate(o.getDate() - 1);
  return Ve(o);
}
function Ot(i) {
  return pl(i).toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
}
function vl(i, o) {
  const u = [],
    c = pl(i),
    f = pl(o);
  for (; c <= f && u.length < 120; )
    (c.getDay() >= 1 && c.getDay() <= 5 && u.push(Ve(c)),
      c.setDate(c.getDate() + 1));
  return u;
}
const Me = (i, o, u) => `${i}|${o}|${u}`,
  Jr = (i, o, u) => `${i}|${o}|${u}`,
  pn = (i, o) => `${i}|${o}`;
function za(i, o) {
  return o != null && o.reasonId
    ? i.reasons.find((u) => u.id === o.reasonId)
    : void 0;
}
function xl(i, o) {
  if (o.value !== "absent") return "attendance";
  const u = za(i, o);
  return !u || !o.reasonConfirmed ? "pending" : u.category;
}
function rr(i, o) {
  if (!o) return "Not marked";
  if (o.value === "present") return "Present";
  if (o.value === "late")
    return o.arrival ? `Late, arrived ${o.arrival}` : "Late";
  const u = za(i, o);
  return u
    ? o.reasonConfirmed
      ? `Away: ${u.label}`
      : `Away: ${u.label} (to confirm)`
    : "Absent, no reason";
}
function md(i, o) {
  if (!o) return "none";
  if (o.value === "present") return "present";
  if (o.value === "late") return "late";
  const u = xl(i, o);
  return u === "pending" || u === "unauthorised"
    ? "unexplained"
    : u === "attendance"
      ? "info"
      : "authorised";
}
function lr(i, o, u) {
  const c =
    i.departments.find((f) => f.id === o.departmentId) ?? i.departments[0];
  return u === "am" ? c.amDeadline : c.pmDeadline;
}
function Ba(i, o, u, c, f) {
  if (i.registers[Jr(u, c, o.id)]) return "submitted";
  const p = Ve(f);
  if (u < p) return "overdue";
  if (u > p) return "upcoming";
  const m = Ue(f);
  return c === "pm" && m < er
    ? "upcoming"
    : m > Pn(lr(i, o, c), Da)
      ? "overdue"
      : "open";
}
function jl(i) {
  const o = [...i.departments.flatMap((u) => u.years)];
  return i.groups
    .filter((u) => u.kind === "registration")
    .sort(
      (u, c) =>
        o.indexOf(u.name) - o.indexOf(c.name) || u.name.localeCompare(c.name),
    );
}
function Ua(i, o) {
  return i.pupils
    .filter((u) => u.groupId === o)
    .sort(
      (u, c) =>
        u.lastName.localeCompare(c.lastName) ||
        u.firstName.localeCompare(c.firstName),
    );
}
function Xr(i, o, u, c, f, p, m, h) {
  const v = Me(u, c, o),
    w = i.marks[v],
    k = f.value === "absent",
    T = k ? f.reasonId : null,
    O =
      w &&
      w.value === f.value &&
      w.reasonId === T &&
      (f.value !== "late" || w.arrival === f.arrival);
  if (w != null && w.setByOffice && !m)
    return O
      ? { data: i }
      : {
          data: i,
          error:
            "The office has already recorded this pupil. Ask the office to change it.",
        };
  if (O && (!m || w.reasonConfirmed || !T)) return { data: i };
  const g = !!w && w.reasonConfirmed && w.reasonId === T,
    L = {
      pupilId: o,
      date: u,
      session: c,
      value: f.value,
      reasonId: T,
      reasonConfirmed: k ? (m ? !!T : g) : !0,
      source: k && !m ? f.source : "",
      arrival: f.value === "late" ? f.arrival : "",
      setByOffice: m || !!(w != null && w.setByOffice),
      updatedBy: p,
      updatedAt: h,
    };
  return {
    data: {
      ...i,
      marks: { ...i.marks, [v]: L },
      changes: [
        ...i.changes,
        {
          at: h,
          by: p,
          pupilId: o,
          date: u,
          session: c,
          from: rr(i, w),
          to: rr(i, L),
        },
      ],
    },
  };
}
function hd(i, o, u, c, f, p, m, h = !1) {
  let v = i;
  for (const [T, O] of Object.entries(f)) v = Xr(v, T, u, c, O, p, h, m).data;
  const w = Jr(u, c, o),
    k = v.registers[w];
  return {
    ...v,
    registers: {
      ...v.registers,
      [w]: k ?? {
        groupId: o,
        date: u,
        session: c,
        submittedBy: p,
        submittedAt: m,
      },
    },
  };
}
function om(i, o, u) {
  const c = {
    onRoll: i.pupils.length,
    present: 0,
    late: 0,
    away: 0,
    authorised: 0,
    unexplained: 0,
    notMarked: 0,
  };
  for (const f of i.pupils) {
    const p = md(i, i.marks[Me(o, u, f.id)]);
    p === "present"
      ? c.present++
      : p === "late"
        ? c.late++
        : p === "info"
          ? c.away++
          : p === "authorised"
            ? c.authorised++
            : p === "unexplained"
              ? c.unexplained++
              : c.notMarked++;
  }
  return c;
}
function gd(i, o) {
  const u = [];
  for (const c of i.pupils) {
    const f = ["am", "pm"]
      .map((h) => i.marks[Me(o, h, c.id)])
      .filter(
        (h) =>
          !!h && h.value === "absent" && (!h.reasonId || !h.reasonConfirmed),
      );
    if (!f.length) continue;
    const p = i.contacts.filter((h) => h.pupilId === c.id && h.date === o),
      m = f.find((h) => h.reasonId);
    u.push({
      pupil: c,
      sessions: f.map((h) => h.session),
      marks: f,
      suggested: m ? { reasonId: m.reasonId, source: m.source } : null,
      contacts: p,
      reached: p.some((h) => h.outcome === "reached"),
    });
  }
  return u.sort((c, f) => ae(c.pupil).localeCompare(ae(f.pupil)));
}
function um(i, o, u, c) {
  return (
    u === Ve(c) && Ue(c) >= i.settings.escalateAt && !o.reached && !o.suggested
  );
}
function yd(i, o) {
  return (
    i.staff.find(
      (c) =>
        c.roles.includes("leader") &&
        c.departmentIds.length === 1 &&
        c.departmentIds[0] === o.departmentId,
    ) ?? i.staff.find((c) => c.roles.includes("leader"))
  );
}
function cm(i, o, u, c, f, p) {
  let m = i;
  for (const h of ["am", "pm"]) {
    const v = m.marks[Me(u, h, o)];
    (v == null ? void 0 : v.value) === "absent" &&
      (m = Xr(
        m,
        o,
        u,
        h,
        { value: "absent", reasonId: c, source: "", arrival: "" },
        f,
        !0,
        p,
      ).data);
  }
  return m;
}
function vd(i, o, u, c, f, p, m) {
  const h = `c${i.contacts.length + 1}-${m}`;
  return {
    ...i,
    contacts: [
      ...i.contacts,
      { id: h, pupilId: o, date: u, at: m, by: p, outcome: c, note: f },
    ],
  };
}
function xd(i, o, u, c, f, p, m, h) {
  let v = i,
    w = 0;
  for (const k of vl(u, c))
    for (const T of f)
      ((v = Xr(
        v,
        o,
        k,
        T,
        { value: "absent", reasonId: p, source: "", arrival: "" },
        m,
        !0,
        h,
      ).data),
        w++);
  return { data: v, count: w };
}
function dm(i, o, u, c, f, p) {
  const m = c >= er ? "pm" : "am";
  return Xr(
    i,
    o,
    u,
    m,
    { value: "late", reasonId: null, source: "", arrival: c },
    f,
    !0,
    p,
  ).data;
}
function _t(i, o, u) {
  const c = i.dayJourney[pn(u, o.id)],
    f = sr(u),
    p = f ? o.journey[f] : "";
  return c
    ? { id: c.transportId, changed: c.transportId !== p }
    : { id: p, changed: !1 };
}
function ml(i, o, u, c, f, p) {
  var h;
  const m = pn(u, o);
  return ((h = i.dayJourney[m]) == null ? void 0 : h.transportId) === c
    ? i
    : {
        ...i,
        dayJourney: { ...i.dayJourney, [m]: { transportId: c, by: f, at: p } },
      };
}
function fm(i) {
  let o = 2166136261;
  for (let u = 0; u < i.length; u++)
    o = Math.imul(o ^ i.charCodeAt(u), 16777619) >>> 0;
  return o;
}
const pm = ["p1", "p4", "s1", "s3"];
function mm(i, o, u) {
  if (!i.school.demo || !sr(o)) return i;
  const c = o < Ve(u),
    f = Ue(u);
  let p = i;
  const m = tr(fm(o)),
    h = "karen-mathieson",
    v = (g) => `${o}T${g}:00`,
    w = jl(i),
    k = (g) => g[Math.floor(m.next() * g.length)],
    T = new Set();
  if (!p.simulatedDates.includes(`${o}|known`)) {
    const g = [
      "illness-short",
      "med-appt",
      "music-lesson",
      "external-exam",
      "family-reason",
    ];
    for (const L of g) {
      let N;
      do N = k(i.pupils);
      while (T.has(N.id));
      T.add(N.id);
      const b =
        L === "illness-short" || L === "family-reason" ? ["am", "pm"] : ["am"];
      p = xd(p, N.id, o, o, b, L, h, v("08:15")).data;
    }
    p = { ...p, simulatedDates: [...p.simulatedDates, `${o}|known`] };
  }
  if (!p.simulatedDates.includes(`${o}|events`)) {
    const g = i.groups.find((x) => x.id === "1st-xi-hockey"),
      L = i.pupils.filter((x) => x.year === "S4"),
      N = [
        k(i.pupils.filter((x) => ["P5", "P6", "P7"].includes(x.year))),
        k(i.pupils.filter((x) => x.departmentId === "senior")),
        k(i.pupils.filter((x) => x.departmentId === "senior")),
      ],
      b = [
        {
          id: `${o}-hockey`,
          title: "Hockey v Fettermuir (away)",
          kind: "fixture",
          date: o,
          start: "13:00",
          end: "16:30",
          offSite: !0,
          reasonId: "fixture",
          collectedFromEvent: !0,
          pupilIds: g ? g.pupilIds : [],
          createdBy: "iain-doig",
        },
        {
          id: `${o}-biology`,
          title: "Biology field trip, Montrose Basin",
          kind: "trip",
          date: o,
          start: "09:00",
          end: "12:00",
          offSite: !0,
          reasonId: "field-trip",
          collectedFromEvent: !1,
          pupilIds: L.slice(0, 7).map((x) => x.id),
          createdBy: "morag-sturrock",
        },
        {
          id: `${o}-piano`,
          title: "Piano",
          kind: "music",
          date: o,
          start: "10:20",
          end: "10:50",
          offSite: !1,
          reasonId: null,
          collectedFromEvent: !1,
          pupilIds: [N[0].id],
          createdBy: "alan-strachan",
        },
        {
          id: `${o}-violin`,
          title: "Violin",
          kind: "music",
          date: o,
          start: "11:00",
          end: "11:30",
          offSite: !1,
          reasonId: null,
          collectedFromEvent: !1,
          pupilIds: [N[1].id],
          createdBy: "alan-strachan",
        },
        {
          id: `${o}-singing`,
          title: "Singing",
          kind: "music",
          date: o,
          start: "14:15",
          end: "14:45",
          offSite: !1,
          reasonId: null,
          collectedFromEvent: !1,
          pupilIds: [N[2].id],
          createdBy: "alan-strachan",
        },
      ];
    for (const x of b) x.pupilIds.length && (p = wd(p, x, h, v("08:00")));
    p = { ...p, simulatedDates: [...p.simulatedDates, `${o}|events`] };
  }
  const O = (g) => {
    const L = new Set(
      Object.values(p.marks)
        .filter(
          (N) =>
            N.date === o &&
            N.session === "am" &&
            N.value === "absent" &&
            xl(p, N) !== "attendance",
        )
        .map((N) => N.pupilId),
    );
    for (const N of w) {
      if (pm.includes(N.id)) continue;
      const b = p.staff.filter(
          (I) =>
            I.roles.includes("teacher") &&
            I.departmentIds.includes(N.departmentId ?? "junior"),
        ),
        x = b.length ? k(b).id : h,
        B = lr(p, N, g),
        C = Pn(B, -1 - Math.floor(m.next() * 12)),
        R = {};
      for (const I of Ua(p, N.id)) {
        const E = m.next();
        if (
          (g === "pm" && L.has(I.id)
            ? (R[I.id] = {
                value: "absent",
                reasonId: null,
                source: "",
                arrival: "",
              })
            : E < 0.025
              ? (R[I.id] = {
                  value: "absent",
                  reasonId: null,
                  source: "",
                  arrival: "",
                })
              : E < 0.035
                ? (R[I.id] = {
                    value: "absent",
                    reasonId: "illness-short",
                    source: "Told by a classmate",
                    arrival: "",
                  })
                : E < 0.06 && g === "am"
                  ? (R[I.id] = {
                      value: "late",
                      reasonId: null,
                      source: "",
                      arrival: Pn(B, -2 - Math.floor(m.next() * 8)),
                    })
                  : (R[I.id] = {
                      value: "present",
                      reasonId: null,
                      source: "",
                      arrival: "",
                    }),
          g === "am" && R[I.id].value !== "absent")
        ) {
          const U = m.next();
          if (I.boarding === "flexi") {
            const se = _t(p, I, o).id,
              Ae = U < 0.6 ? "boarding" : se === "boarding" ? "pu-5pm" : se;
            p = ml(p, I.id, o, Ae, x, v(C));
          } else
            I.boarding === "none" &&
              U < 0.07 &&
              (p = ml(
                p,
                I.id,
                o,
                k([
                  "pu-5pm",
                  "late-pickup",
                  "pu-fixture-event",
                  "early-pickup",
                ]),
                x,
                v(C),
              ));
        }
      }
      p = hd(p, N.id, o, g, R, x, v(C));
    }
    p = { ...p, simulatedDates: [...p.simulatedDates, `${o}|${g}`] };
  };
  if (!p.simulatedDates.includes(`${o}|am`) && (c || f >= "08:50")) {
    O("am");
    const g = gd(p, o).find((L) => !L.suggested);
    g &&
      (c || f >= "09:10") &&
      (p = vd(
        p,
        g.pupil.id,
        o,
        "left-message",
        "Mobile went to voicemail",
        h,
        v("09:05"),
      ));
  }
  if (
    (!p.simulatedDates.includes(`${o}|pm`) && (c || f >= "14:10") && O("pm"),
    !p.simulatedDates.includes(`${o}|castle`) && (c || f >= "16:40"))
  ) {
    const g = yl(p, o).filter((x) => !x.oneOff),
      L = g.filter((x) => ["S4", "S5", "S6"].includes(x.pupil.year)),
      N = "neil-carnegie";
    if (L.length) {
      const x = L[0].pupil;
      ((p = ad(
        p,
        x.id,
        o,
        "16:30",
        "18:00",
        "Walk into Brechin with a friend",
        N,
      )),
        (c || f >= "17:55") && (p = od(p, x.id, o, "17:55")));
    }
    const b = g.find((x) => {
      var B;
      return x.pupil.id !== ((B = L[0]) == null ? void 0 : B.pupil.id);
    });
    (b && (p = ud(p, b.pupil.id, o, "16:40", "gillian-carnegie")),
      (p = { ...p, simulatedDates: [...p.simulatedDates, `${o}|castle`] }));
  }
  if (!p.simulatedDates.includes(`${o}|evening`) && (c || f >= "18:10")) {
    const g = Fa(p, "evening", o, "18:02", "neil-carnegie");
    p = g.data;
    for (const L of p.rollCalls.find((N) => N.id === g.id).expected)
      p = ba(p, g.id, L.pupilId, !0);
    ((p = pd(p, g.id, "18:06")),
      (p = { ...p, simulatedDates: [...p.simulatedDates, `${o}|evening`] }));
  }
  return p;
}
const dl = {
  fixture: { label: "Fixture", offSite: !0, reasonId: "fixture" },
  trip: { label: "Trip", offSite: !0, reasonId: "field-trip" },
  music: { label: "Music or LAMDA lesson", offSite: !1, reasonId: null },
  exam: { label: "External exam", offSite: !0, reasonId: "external-exam" },
  other: { label: "Other", offSite: !1, reasonId: null },
};
function Va(i) {
  if (!i.offSite) return [];
  const o = [];
  return (
    i.start < er && o.push("am"),
    ((i.end || i.start) > er || i.start >= er) && o.push("pm"),
    o
  );
}
function hm(i, o, u) {
  return i.events
    .filter((c) => c.date === u && c.pupilIds.includes(o))
    .sort((c, f) => c.start.localeCompare(f.start));
}
function gm(i) {
  return i.offSite ? `${i.title}, leaves ${i.start}` : `${i.title} ${i.start}`;
}
function jd(i, o, u, c) {
  const f = { ...i.marks },
    p = [...i.changes];
  for (const [m, h] of Object.entries(i.marks))
    h.eventId === o &&
      (delete f[m],
      p.push({
        at: c,
        by: u,
        pupilId: h.pupilId,
        date: h.date,
        session: h.session,
        from: rr(i, h),
        to: "Not marked",
      }));
  return { ...i, marks: f, changes: p };
}
function Nd(i, o) {
  var c;
  if (!o.collectedFromEvent) return i;
  const u = { ...i.dayJourney };
  for (const f of o.pupilIds) {
    const p = pn(o.date, f);
    ((c = u[p]) == null ? void 0 : c.transportId) === "pu-fixture-event" &&
      delete u[p];
  }
  return { ...i, dayJourney: u };
}
function wd(i, o, u, c) {
  const f = i.events.find((v) => v.id === o.id);
  let p = i;
  (f && ((p = jd(p, f.id, u, c)), (p = Nd(p, f))),
    (p = { ...p, events: [...p.events.filter((v) => v.id !== o.id), o] }));
  const m = { ...p.marks },
    h = [...p.changes];
  for (const v of o.pupilIds) {
    for (const w of Va(o)) {
      const k = Me(o.date, w, v),
        T = m[k];
      if (T != null && T.setByOffice && !T.eventId) continue;
      const O = {
        pupilId: v,
        date: o.date,
        session: w,
        value: "absent",
        reasonId: o.reasonId,
        reasonConfirmed: !!o.reasonId,
        source: "",
        arrival: "",
        setByOffice: !0,
        eventId: o.id,
        updatedBy: u,
        updatedAt: c,
      };
      ((m[k] = O),
        h.push({
          at: c,
          by: u,
          pupilId: v,
          date: o.date,
          session: w,
          from: rr(p, T),
          to: rr(p, O),
        }));
    }
    o.collectedFromEvent &&
      (p = {
        ...p,
        dayJourney: {
          ...p.dayJourney,
          [pn(o.date, v)]: { transportId: "pu-fixture-event", by: u, at: c },
        },
      });
  }
  return { ...p, marks: m, changes: h };
}
function ym(i, o, u, c) {
  const f = i.events.find((m) => m.id === o);
  if (!f) return i;
  const p = Nd(jd(i, o, u, c), f);
  return { ...p, events: p.events.filter((m) => m.id !== o) };
}
function qc(i, o) {
  return !!o && o.value === "absent" && xl(i, o) !== "attendance";
}
function kd(i, o, u) {
  const c = i.marks[Me(u, "am", o.id)],
    f = i.marks[Me(u, "pm", o.id)];
  return qc(i, f) || (!f && qc(i, c)) ? "absent" : _t(i, o, u).id;
}
function vm(i, o) {
  const u = new Map(
      i.transport.map((p) => [
        p.id,
        { optionId: p.id, label: p.label, kind: p.kind, pupils: [] },
      ]),
    ),
    c = [...i.departments.flatMap((p) => p.years)],
    f = [...i.pupils].sort(
      (p, m) =>
        c.indexOf(p.year) - c.indexOf(m.year) ||
        p.lastName.localeCompare(m.lastName),
    );
  for (const p of f) {
    const m = kd(i, p, o),
      h = u.get(m);
    h &&
      h.pupils.push({
        pupil: p,
        changed: m !== "absent" && _t(i, p, o).changed,
      });
  }
  return [...u.values()];
}
function xm(i, o) {
  return i.pupils
    .map((u) => {
      const c = _t(i, u, o);
      if (!c.changed) return null;
      const f = i.dayJourney[pn(o, u.id)],
        p = new Date(`${o}T12:00:00`).getDay(),
        m =
          p >= 1 && p <= 5
            ? u.journey[["mon", "tue", "wed", "thu", "fri"][p - 1]]
            : "";
      return {
        pupil: u,
        from: m,
        to: c.id,
        by: (f == null ? void 0 : f.by) ?? "",
      };
    })
    .filter((u) => !!u)
    .sort((u, c) => u.pupil.lastName.localeCompare(c.pupil.lastName));
}
function ir() {
  const [i, o] = W.useState(() => new Date());
  return (
    W.useEffect(() => {
      const u = setInterval(() => o(new Date()), 3e4);
      return () => clearInterval(u);
    }, []),
    i
  );
}
function Wa(i, o) {
  const u = i.staff.find((c) => c.id === o);
  return u ? `${u.title} ${u.lastName}` : "Unknown";
}
function Nl(i) {
  return i.slice(11, 16);
}
const jm = {
  submitted: "Submitted",
  open: "Open",
  overdue: "Overdue",
  upcoming: "Not open yet",
};
function Ha({ status: i }) {
  return r.jsx("span", { className: `status status-${i}`, children: jm[i] });
}
const Nm = {
  present: "/",
  late: "L",
  unexplained: "?",
  authorised: "A",
  info: "E",
  none: "",
};
function Qa({ data: i, pupilId: o, date: u, session: c }) {
  const f = i.marks[Me(u, c, o)],
    p = md(i, f);
  return r.jsxs("span", {
    className: `mark-chip tone-${p}`,
    children: [
      p !== "none" &&
        r.jsx("span", {
          className: "mark-letter",
          "aria-hidden": "true",
          children: Nm[p],
        }),
      rr(i, f),
    ],
  });
}
function Sd({ date: i, session: o, onDate: u, onSession: c }) {
  return r.jsxs("div", {
    className: "day-session",
    children: [
      r.jsxs("label", {
        className: "field",
        children: [
          r.jsx("span", { className: "field-label", children: "Day" }),
          r.jsx("input", {
            id: "register-date",
            type: "date",
            value: i,
            onChange: (f) => f.target.value && u(f.target.value),
          }),
        ],
      }),
      r.jsx("div", {
        className: "segmented",
        role: "group",
        "aria-label": "Session",
        children: ["am", "pm"].map((f) =>
          r.jsx(
            "button",
            {
              type: "button",
              className: f === o ? "seg active" : "seg",
              "aria-pressed": f === o,
              onClick: () => c(f),
              children: xt[f],
            },
            f,
          ),
        ),
      }),
    ],
  });
}
function Cd(i) {
  return Ue(i) >= "12:30" ? "pm" : "am";
}
function wm() {
  const { data: i, user: o } = ge(),
    u = ir(),
    [c, f] = W.useState(() => Je(new Date())),
    [p, m] = W.useState(() => Cd(new Date())),
    [h, v] = W.useState(null),
    w = jl(i),
    k = w.find((x) => x.id === h),
    T = Ve(new Date(u.getTime() - 14 * 864e5)),
    O = new Set(
      Object.values(i.registers)
        .filter((x) => x.submittedBy === o.id && x.date >= T)
        .map((x) => x.groupId),
    ),
    g = w.filter((x) => O.has(x.id)),
    L = [...i.departments].sort(
      (x, B) =>
        Number(o.departmentIds.includes(B.id)) -
        Number(o.departmentIds.includes(x.id)),
    );
  if (k)
    return r.jsx(Sm, { group: k, date: c, session: p, onDone: () => v(null) });
  const N = (x) => {
      const B = Ba(i, x, c, p, u),
        C = i.registers[Jr(c, p, x.id)],
        R = Ua(i, x.id).length;
      return r.jsx(
        "li",
        {
          children: r.jsxs("button", {
            type: "button",
            className: "register-row",
            onClick: () => v(x.id),
            children: [
              r.jsx("span", { className: "register-name", children: x.name }),
              r.jsxs("span", {
                className: "register-meta",
                children: [
                  r.jsxs("span", { children: [R, " pupils"] }),
                  r.jsx("span", {
                    className: "muted",
                    children: C
                      ? `Taken by ${Wa(i, C.submittedBy)} at ${Nl(C.submittedAt)}`
                      : `Closes at ${lr(i, x, p)}`,
                  }),
                ],
              }),
              r.jsx(Ha, { status: B }),
            ],
          }),
        },
        x.id,
      );
    },
    b = !!sr(c);
  return r.jsxs("div", {
    className: "stack",
    children: [
      r.jsx(jt, {
        title: "Registers",
        summary: `${xt[p]} registers for ${Ot(c)}.`,
        actions: r.jsx(Sd, { date: c, session: p, onDate: f, onSession: m }),
      }),
      !b &&
        r.jsx("p", {
          className: "notice",
          children: "That day is a weekend. Choose a school day.",
        }),
      b &&
        r.jsx("p", {
          className: "muted",
          children: "Choose the group you are with.",
        }),
      b &&
        g.length > 0 &&
        r.jsxs("section", {
          className: "stack-tight",
          children: [
            r.jsx("h2", {
              className: "section-title",
              children: "You took these recently",
            }),
            r.jsx("ul", { className: "register-list", children: g.map(N) }),
          ],
        }),
      b &&
        L.map((x) =>
          r.jsxs(
            "section",
            {
              className: "stack-tight",
              children: [
                r.jsx("h2", { className: "section-title", children: x.name }),
                r.jsx("ul", {
                  className: "register-list",
                  children: w.filter((B) => B.departmentId === x.id).map(N),
                }),
              ],
            },
            x.id,
          ),
        ),
    ],
  });
}
function Ed({ id: i, value: o, boarder: u, onChange: c }) {
  var h;
  const { data: f } = ge(),
    p = u
      ? ["boarding", "pickup", "bus", "dropoff"]
      : ["pickup", "bus", "dropoff", "boarding"],
    m =
      ((h = f.transport.find((v) => v.id === o)) == null ? void 0 : h.kind) ??
      "pickup";
  return r.jsx("select", {
    id: i,
    className: `journey-select journey-${m}`,
    value: o,
    onChange: (v) => c(v.target.value),
    children: p.map((v) =>
      r.jsx(
        "optgroup",
        {
          label: In[v],
          children: f.transport
            .filter((w) => w.kind === v)
            .map((w) =>
              r.jsx("option", { value: w.id, children: w.label }, w.id),
            ),
        },
        v,
      ),
    ),
  });
}
const ed = [
    "Told by a classmate",
    "Told by the pupil earlier",
    "Note or message from home",
    "Other",
  ],
  km = [
    { value: "present", label: "Present", letter: "/" },
    { value: "late", label: "Late", letter: "L" },
    { value: "absent", label: "Absent", letter: "A" },
  ];
function Sm({ group: i, date: o, session: u, onDone: c }) {
  const { data: f, update: p, user: m, can: h, toast: v } = ge(),
    w = ir(),
    k = h("office"),
    T = Ua(f, i.id),
    O = f.registers[Jr(o, u, i.id)],
    g = Ba(f, i, o, u, w),
    L = lr(f, i, u),
    [N, b] = W.useState(() => {
      const V = {};
      for (const te of T) {
        const X = f.marks[Me(o, u, te.id)];
        V[te.id] = X
          ? {
              value: X.value,
              reasonId: X.reasonId,
              source: X.source,
              arrival: X.arrival,
            }
          : void 0;
      }
      return V;
    }),
    [x, B] = W.useState(() =>
      Object.fromEntries(T.map((V) => [V.id, _t(f, V, o).id])),
    ),
    C = (V) => {
      var ie, Q, K, G;
      const te = R(V)
        ? (ie = f.marks[Me(o, u, V.id)]) == null
          ? void 0
          : ie.value
        : (Q = N[V.id]) == null
          ? void 0
          : Q.value;
      if (!te) return "";
      const X = R(V)
          ? (K = f.marks[Me(o, u, V.id)]) == null
            ? void 0
            : K.reasonId
          : (G = N[V.id]) == null
            ? void 0
            : G.reasonId,
        ce = f.reasons.find((P) => P.id === X);
      return te === "absent" &&
        (ce == null ? void 0 : ce.category) === "attendance"
        ? "is-away"
        : `is-${te}`;
    },
    R = (V) => {
      var te;
      return !k && !!((te = f.marks[Me(o, u, V.id)]) != null && te.setByOffice);
    },
    I = T.filter((V) => !R(V) && !N[V.id]),
    E = o === Ve(w),
    U = sr(o),
    se = (V, te) =>
      b((X) => {
        var ce, ie, Q;
        return {
          ...X,
          [V.id]: {
            value: te,
            reasonId:
              te === "absent"
                ? (((ce = X[V.id]) == null ? void 0 : ce.reasonId) ?? null)
                : null,
            source:
              te === "absent"
                ? (((ie = X[V.id]) == null ? void 0 : ie.source) ?? "")
                : "",
            arrival:
              te === "late"
                ? ((Q = X[V.id]) == null ? void 0 : Q.arrival) ||
                  (E ? Ue(new Date()) : L)
                : "",
          },
        };
      }),
    be = (V, te) => b((X) => ({ ...X, [V.id]: { ...X[V.id], ...te } })),
    Ae = () =>
      b((V) => {
        const te = { ...V };
        for (const X of T)
          !R(X) &&
            !te[X.id] &&
            (te[X.id] = {
              value: "present",
              reasonId: null,
              source: "",
              arrival: "",
            });
        return te;
      }),
    dt = () => {
      const V = `${o}T${Ue(new Date())}:00`,
        te = {};
      for (const ce of T) {
        const ie = N[ce.id];
        ie && !R(ce) && (te[ce.id] = ie);
      }
      p((ce) => {
        let ie = hd(ce, i.id, o, u, te, m.id, V, k);
        for (const Q of T)
          x[Q.id] &&
            x[Q.id] !== _t(ie, Q, o).id &&
            (ie = ml(ie, Q.id, o, x[Q.id], m.id, V));
        return ie;
      });
      const X = Object.values(te).filter((ce) => ce.value === "absent").length;
      (v(
        O
          ? `Saved changes to ${i.name}`
          : `${i.name} submitted${X ? `; ${X} absence${X === 1 ? "" : "s"} sent to the office` : ""}`,
      ),
        c());
    },
    Fe = W.useMemo(() => {
      var te, X;
      const V = { present: 0, late: 0, absent: 0 };
      for (const ce of T) {
        const ie = R(ce)
          ? (te = f.marks[Me(o, u, ce.id)]) == null
            ? void 0
            : te.value
          : (X = N[ce.id]) == null
            ? void 0
            : X.value;
        ie && V[ie]++;
      }
      return V;
    }, [N, T]);
  return r.jsxs("div", {
    className: "stack register-screen",
    children: [
      r.jsxs("div", {
        className: "register-head",
        children: [
          r.jsx("button", {
            type: "button",
            className: "btn ghost small back",
            onClick: c,
            children: "← All registers",
          }),
          r.jsxs("div", {
            className: "register-title",
            children: [
              r.jsxs("h1", {
                children: [
                  i.name,
                  " ",
                  r.jsx("span", {
                    className: "muted session-word",
                    children: xt[u].toLowerCase(),
                  }),
                ],
              }),
              r.jsx(Ha, { status: g }),
            ],
          }),
          r.jsxs("p", {
            className: "lede",
            children: [
              Ot(o),
              " · closes at ",
              r.jsx("span", { className: "mono", children: L }),
              O &&
                r.jsxs(r.Fragment, {
                  children: [
                    " ",
                    "· submitted by ",
                    Wa(f, O.submittedBy),
                    " at ",
                    r.jsx("span", {
                      className: "mono",
                      children: Nl(O.submittedAt),
                    }),
                  ],
                }),
            ],
          }),
        ],
      }),
      r.jsxs("div", {
        className: "register-toolbar",
        children: [
          r.jsxs("span", {
            className: "tally",
            children: [
              r.jsxs("span", {
                className: "tally-item tone-present",
                children: [Fe.present, " present"],
              }),
              r.jsxs("span", {
                className: "tally-item tone-late",
                children: [Fe.late, " late"],
              }),
              r.jsxs("span", {
                className: "tally-item tone-unexplained",
                children: [Fe.absent, " absent"],
              }),
            ],
          }),
          r.jsx("button", {
            type: "button",
            className: "btn",
            onClick: Ae,
            disabled: I.length === 0,
            children: "Mark everyone else present",
          }),
        ],
      }),
      r.jsx("ol", {
        className: "register",
        children: T.map((V) => {
          const te = f.marks[Me(o, u, V.id)],
            X = N[V.id],
            ce = R(V),
            ie = U ? V.journey[U] : "",
            Q = x[V.id] !== ie;
          return r.jsxs(
            "li",
            {
              className: `reg-row ${C(V)} ${ce ? "is-locked" : ""}`,
              children: [
                r.jsxs("div", {
                  className: "reg-who",
                  children: [
                    r.jsx(rt, { name: ae(V) }),
                    r.jsxs("div", {
                      className: "reg-name-block",
                      children: [
                        r.jsxs(ProfileName, {
                          pupil: V,
                          className: "reg-name",
                          children: [
                            V.firstName,
                            " ",
                            r.jsx("strong", { children: V.lastName }),
                          ],
                        }),
                        r.jsxs("span", {
                          className: "reg-tags",
                          children: [
                            r.jsx(Yr, { type: V.boarding }),
                            hm(f, V.id, o).map((K) =>
                              r.jsx(
                                "span",
                                {
                                  className: `pill event ${K.offSite ? "off-site" : ""}`,
                                  children: gm(K),
                                },
                                K.id,
                              ),
                            ),
                            V.notes &&
                              r.jsx("span", {
                                className: "muted small-text",
                                children: V.notes,
                              }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                ce
                  ? r.jsxs("div", {
                      className: "reg-locked",
                      children: [
                        r.jsx(Qa, {
                          data: f,
                          pupilId: V.id,
                          date: o,
                          session: u,
                        }),
                        r.jsx("span", {
                          className: "muted small-text",
                          children: "Recorded by the office",
                        }),
                      ],
                    })
                  : r.jsxs("div", {
                      className: "reg-controls",
                      children: [
                        r.jsx("div", {
                          className: "mark-buttons",
                          role: "group",
                          "aria-label": `Mark for ${ae(V)}`,
                          children: km.map((K) =>
                            r.jsxs(
                              "button",
                              {
                                type: "button",
                                className: `mark-btn mark-${K.value} ${(X == null ? void 0 : X.value) === K.value ? "on" : ""}`,
                                "aria-pressed":
                                  (X == null ? void 0 : X.value) === K.value,
                                onClick: () => se(V, K.value),
                                children: [
                                  r.jsx("span", {
                                    className: "mark-letter",
                                    "aria-hidden": "true",
                                    children: K.letter,
                                  }),
                                  K.label,
                                ],
                              },
                              K.value,
                            ),
                          ),
                        }),
                        (X == null ? void 0 : X.value) === "late" &&
                          r.jsxs("label", {
                            className: "field inline-field",
                            children: [
                              r.jsx("span", {
                                className: "field-label",
                                children: "Arrived",
                              }),
                              r.jsx("input", {
                                id: `arrival-${V.id}`,
                                type: "time",
                                value: X.arrival,
                                onChange: (K) =>
                                  be(V, { arrival: K.target.value }),
                              }),
                            ],
                          }),
                        (X == null ? void 0 : X.value) === "absent" &&
                          r.jsxs("div", {
                            className: "absent-detail",
                            children: [
                              r.jsxs("label", {
                                className: "field",
                                children: [
                                  r.jsx("span", {
                                    className: "field-label",
                                    children: "Reason, if known",
                                  }),
                                  r.jsxs("select", {
                                    id: `reason-${V.id}`,
                                    value: X.reasonId ?? "",
                                    onChange: (K) =>
                                      be(V, {
                                        reasonId: K.target.value || null,
                                        source: K.target.value
                                          ? X.source || ed[0]
                                          : "",
                                      }),
                                    children: [
                                      r.jsx("option", {
                                        value: "",
                                        children:
                                          "Not known: office to follow up",
                                      }),
                                      f.reasons
                                        .filter(
                                          (K) =>
                                            K.category !== "not-a-mark" &&
                                            K.id !== "unknown",
                                        )
                                        .map((K) =>
                                          r.jsx(
                                            "option",
                                            { value: K.id, children: K.label },
                                            K.id,
                                          ),
                                        ),
                                    ],
                                  }),
                                ],
                              }),
                              X.reasonId &&
                                !k &&
                                r.jsxs("label", {
                                  className: "field",
                                  children: [
                                    r.jsx("span", {
                                      className: "field-label",
                                      children: "Who told you?",
                                    }),
                                    r.jsx("select", {
                                      id: `source-${V.id}`,
                                      value: X.source,
                                      onChange: (K) =>
                                        be(V, { source: K.target.value }),
                                      children: ed.map((K) =>
                                        r.jsx("option", { children: K }, K),
                                      ),
                                    }),
                                  ],
                                }),
                            ],
                          }),
                        te &&
                          te.value === "absent" &&
                          te.reasonId &&
                          te.reasonConfirmed &&
                          (X == null ? void 0 : X.value) === "absent" &&
                          X.reasonId === te.reasonId &&
                          r.jsx("span", {
                            className: "muted small-text",
                            children: "Reason confirmed by the office",
                          }),
                      ],
                    }),
                (ce
                  ? te == null
                    ? void 0
                    : te.value
                  : X == null
                    ? void 0
                    : X.value) !== "absent" &&
                  r.jsxs("div", {
                    className: "home-today",
                    children: [
                      r.jsx("label", {
                        className: "field-label",
                        htmlFor: `home-${V.id}`,
                        children:
                          V.boarding === "flexi" ? "Tonight" : "Home today",
                      }),
                      r.jsx(Ed, {
                        id: `home-${V.id}`,
                        value: x[V.id],
                        boarder: V.boarding !== "none",
                        onChange: (K) => B((G) => ({ ...G, [V.id]: K })),
                      }),
                      Q &&
                        r.jsx("span", {
                          className: "pill warn",
                          children: "Changed today",
                        }),
                    ],
                  }),
              ],
            },
            V.id,
          );
        }),
      }),
      r.jsx("div", {
        className: "submit-bar",
        children: r.jsxs("div", {
          className: "submit-inner",
          children: [
            r.jsx("span", {
              className: "submit-note",
              children: I.length
                ? `${I.length} still to mark`
                : "Everyone is marked",
            }),
            r.jsx("button", {
              type: "button",
              className: "btn primary big",
              disabled: I.length > 0,
              onClick: dt,
              children: O ? "Save changes" : "Submit register",
            }),
          ],
        }),
      }),
    ],
  });
}
function Cm() {
  const { data: i } = ge(),
    o = ir(),
    [u, c] = W.useState(() => Je(new Date())),
    [f, p] = W.useState(() => Cd(new Date())),
    [m, h] = W.useState(null),
    [v, w] = W.useState(null),
    k = om(i, u, f),
    T = jl(i),
    g = T.map((x) => ({ g: x, status: Ba(i, x, u, f, o) })).filter(
      (x) => x.status !== "submitted",
    ),
    L = gd(i, u),
    N = L.find((x) => x.pupil.id === m) ?? null,
    b = [
      { key: "present", label: "Present", tone: "present" },
      { key: "late", label: "Late", tone: "late" },
      { key: "unexplained", label: "Unexplained", tone: "unexplained" },
      { key: "authorised", label: "Authorised absence", tone: "authorised" },
      { key: "away", label: "Out on school activity", tone: "info" },
      { key: "notMarked", label: "Not yet marked", tone: "none" },
    ];
  return r.jsxs("div", {
    className: "stack",
    children: [
      r.jsx(jt, {
        title: "Attendance",
        summary: `${xt[f]}, ${Ot(u)}.`,
        actions: r.jsx(Sd, { date: u, session: f, onDate: c, onSession: p }),
      }),
      r.jsxs("div", {
        className: "quick-actions",
        children: [
          r.jsx("button", {
            type: "button",
            className: "btn",
            onClick: () => w("advance"),
            children: "Record an absence in advance",
          }),
          r.jsx("button", {
            type: "button",
            className: "btn",
            onClick: () => w("late"),
            children: "Sign in a late arrival",
          }),
        ],
      }),
      r.jsx("div", {
        className: "tiles",
        children: b.map((x) =>
          r.jsxs(
            "div",
            {
              className: `tile tone-${x.tone} ${x.key === "unexplained" && k.unexplained > 0 ? "alert" : ""}`,
              children: [
                r.jsx("span", { className: "tile-figure", children: k[x.key] }),
                r.jsx("span", { className: "tile-label", children: x.label }),
              ],
            },
            x.key,
          ),
        ),
      }),
      r.jsxs("div", {
        className: "office-grid",
        children: [
          r.jsxs("section", {
            className: "card",
            children: [
              r.jsxs("div", {
                className: "card-head",
                children: [
                  r.jsx("h2", {
                    className: "section-title",
                    children: "To follow up",
                  }),
                  r.jsx("span", { className: "muted", children: L.length }),
                ],
              }),
              r.jsxs("p", {
                className: "muted small-text",
                children: [
                  "Absent with no confirmed reason. Phone home and record what you find. Not reached by ",
                  r.jsx("span", {
                    className: "mono",
                    children: i.settings.escalateAt,
                  }),
                  ": tell the head of school.",
                ],
              }),
              L.length === 0
                ? r.jsx("p", {
                    className: "empty-note",
                    children:
                      "Nothing to follow up. Every absence has a confirmed reason.",
                  })
                : r.jsx("ul", {
                    className: "follow-list",
                    children: L.map((x) =>
                      r.jsx(
                        Em,
                        {
                          item: x,
                          date: u,
                          now: o,
                          onOpen: () => h(x.pupil.id),
                        },
                        x.pupil.id,
                      ),
                    ),
                  }),
            ],
          }),
          r.jsxs("section", {
            className: "card",
            children: [
              r.jsxs("div", {
                className: "card-head",
                children: [
                  r.jsx("h2", {
                    className: "section-title",
                    children: "Registers",
                  }),
                  r.jsxs("span", {
                    className: "muted",
                    children: [T.length - g.length, " of ", T.length, " in"],
                  }),
                ],
              }),
              g.length === 0
                ? r.jsx("p", {
                    className: "empty-note",
                    children: "All registers are in.",
                  })
                : r.jsx("ul", {
                    className: "missing-list",
                    children: g.map(({ g: x, status: B }) =>
                      r.jsxs(
                        "li",
                        {
                          children: [
                            r.jsx("span", {
                              className: "strong",
                              children: x.name,
                            }),
                            r.jsxs("span", {
                              className: "muted",
                              children: ["Closes ", lr(i, x, f)],
                            }),
                            r.jsx(Ha, { status: B }),
                          ],
                        },
                        x.id,
                      ),
                    ),
                  }),
              r.jsx("a", {
                className: "small-text",
                href: "#registers",
                children: "Open any register",
              }),
            ],
          }),
        ],
      }),
      N && r.jsx(Im, { item: N, date: u, onClose: () => h(null) }),
      v === "advance" && r.jsx(Pm, { onClose: () => w(null) }),
      v === "late" && r.jsx(_m, { date: u, onClose: () => w(null) }),
    ],
  });
}
function Em({ item: i, date: o, now: u, onOpen: c }) {
  const { data: f } = ge(),
    p = um(f, i, o, u),
    m = yd(f, i.pupil),
    h = i.suggested
      ? f.reasons.find((w) => w.id === i.suggested.reasonId)
      : null,
    v = i.contacts[i.contacts.length - 1];
  return r.jsx("li", {
    children: r.jsxs("button", {
      type: "button",
      className: `follow-row ${p ? "escalate" : ""}`,
      onClick: c,
      children: [
        r.jsx(rt, { name: ae(i.pupil), small: !0 }),
        r.jsxs("span", {
          className: "follow-main",
          children: [
            r.jsxs("span", {
              className: "strong",
              children: [
                i.pupil.firstName,
                " ",
                i.pupil.lastName,
                " ",
                r.jsx("span", {
                  className: "muted mono",
                  children: i.pupil.year,
                }),
              ],
            }),
            r.jsxs("span", {
              className: "small-text muted",
              children: [
                "Absent ",
                i.sessions.map((w) => xt[w].toLowerCase()).join(" and "),
                h && ` · ${h.label}? (${i.suggested.source.toLowerCase()})`,
                v && ` · ${Kr[v.outcome]} at ${Nl(v.at)}`,
              ],
            }),
          ],
        }),
        p && m
          ? r.jsxs("span", {
              className: "pill bad",
              children: ["Tell ", m.title, " ", m.lastName],
            })
          : h
            ? r.jsx("span", { className: "pill warn", children: "Confirm" })
            : r.jsx("span", {
                className: "pill neutral",
                children: "Phone home",
              }),
      ],
    }),
  });
}
function Im({ item: i, date: o, onClose: u }) {
  var R, I;
  const { data: c, update: f, user: p, toast: m } = ge(),
    [h, v] = W.useState("reached"),
    [w, k] = W.useState(""),
    [T, O] = W.useState(
      ((R = i.suggested) == null ? void 0 : R.reasonId) ?? "",
    ),
    g = i.pupil,
    L = c.groups.find((E) => E.id === g.groupId),
    N = yd(c, g),
    b = () => `${o}T${Ue(new Date())}:00`,
    x = () => {
      (f((E) => vd(E, g.id, o, h, w.trim(), p.id, b())),
        k(""),
        m(`Logged: ${Kr[h].toLowerCase()}`));
    },
    B = () => {
      if (!T) return;
      f((U) => cm(U, g.id, o, T, p.id, b()));
      const E = c.reasons.find((U) => U.id === T);
      (m(`${ae(g)}: ${E == null ? void 0 : E.label} recorded`), u());
    },
    C = c.reasons.find((E) => E.id === T);
  return r.jsxs(Qt, {
    title: ae(g),
    onClose: u,
    children: [
      r.jsxs("div", {
        className: "profile",
        children: [
          r.jsx(rt, { name: ae(g), large: !0 }),
          r.jsxs("div", {
            children: [
              r.jsx("div", { className: "profile-name", children: ae(g) }),
              r.jsx("div", {
                className: "muted",
                children:
                  L && L.name !== g.year ? `${L.name} · ${g.year}` : g.year,
              }),
              r.jsx(Yr, { type: g.boarding }),
            ],
          }),
        ],
      }),
      r.jsx("h3", { className: "sub-title", children: Ot(o) }),
      r.jsx("dl", {
        className: "week",
        children: ["am", "pm"].map((E) =>
          r.jsxs(
            "div",
            {
              children: [
                r.jsx("dt", { children: xt[E] }),
                r.jsx("dd", {
                  children: r.jsx(Qa, {
                    data: c,
                    pupilId: g.id,
                    date: o,
                    session: E,
                  }),
                }),
              ],
            },
            E,
          ),
        ),
      }),
      i.suggested &&
        r.jsxs("p", {
          className: "notice",
          children: [
            "The register says ",
            r.jsx("strong", {
              children:
                (I = za(
                  c,
                  i.marks.find((E) => E.reasonId),
                )) == null
                  ? void 0
                  : I.label,
            }),
            ", ",
            i.suggested.source.toLowerCase(),
            ". Check with home before confirming.",
          ],
        }),
      r.jsx("h3", { className: "sub-title", children: "Calls home" }),
      i.contacts.length === 0
        ? r.jsx("p", { className: "muted", children: "No calls logged yet." })
        : r.jsx("ul", {
            className: "contact-log",
            children: i.contacts.map((E) =>
              r.jsxs(
                "li",
                {
                  children: [
                    r.jsx("span", { className: "mono", children: Nl(E.at) }),
                    r.jsxs("span", {
                      children: [
                        r.jsx("strong", { children: Kr[E.outcome] }),
                        E.note && ` · ${E.note}`,
                        r.jsxs("span", {
                          className: "muted",
                          children: [" · ", Wa(c, E.by)],
                        }),
                      ],
                    }),
                  ],
                },
                E.id,
              ),
            ),
          }),
      r.jsxs("div", {
        className: "call-form",
        children: [
          r.jsx("div", {
            className: "segmented",
            role: "group",
            "aria-label": "Call outcome",
            children: Object.keys(Kr).map((E) =>
              r.jsx(
                "button",
                {
                  type: "button",
                  className: E === h ? "seg active" : "seg",
                  "aria-pressed": E === h,
                  onClick: () => v(E),
                  children: Kr[E],
                },
                E,
              ),
            ),
          }),
          r.jsxs("label", {
            className: "field",
            children: [
              r.jsx("span", {
                className: "field-label",
                children: "Note (optional)",
              }),
              r.jsx("input", {
                id: "call-note",
                value: w,
                placeholder: "For example: Mum says she has a temperature",
                onChange: (E) => k(E.target.value),
              }),
            ],
          }),
          r.jsx("button", {
            type: "button",
            className: "btn",
            onClick: x,
            children: "Log call",
          }),
        ],
      }),
      r.jsx("h3", { className: "sub-title", children: "Record the reason" }),
      r.jsxs("div", {
        className: "call-form",
        children: [
          r.jsxs("label", {
            className: "field",
            children: [
              r.jsx("span", { className: "field-label", children: "Reason" }),
              r.jsxs("select", {
                id: "resolve-reason",
                value: T,
                onChange: (E) => O(E.target.value),
                children: [
                  r.jsx("option", { value: "", children: "Choose a reason" }),
                  c.reasons
                    .filter((E) => E.category !== "not-a-mark")
                    .map((E) =>
                      r.jsx("option", { value: E.id, children: E.label }, E.id),
                    ),
                ],
              }),
            ],
          }),
          C &&
            r.jsxs("p", {
              className: "muted small-text",
              children: ["Counts as: ", fl[C.category]],
            }),
          r.jsx("button", {
            type: "button",
            className: "btn primary",
            disabled: !T,
            onClick: B,
            children: "Confirm reason",
          }),
        ],
      }),
      N &&
        r.jsxs("p", {
          className: "muted small-text",
          children: [
            "If home cannot be reached by ",
            c.settings.escalateAt,
            ", tell ",
            N.title,
            " ",
            N.firstName,
            " ",
            N.lastName,
            ".",
          ],
        }),
    ],
  });
}
function wl({ value: i, onChange: o }) {
  const { data: u } = ge(),
    [c, f] = W.useState(""),
    p = u.pupils.find((v) => v.id === i),
    m = c.trim().toLowerCase(),
    h = m
      ? u.pupils
          .filter(
            (v) =>
              ae(v).toLowerCase().includes(m) ||
              `${v.lastName} ${v.firstName}`.toLowerCase().includes(m),
          )
          .slice(0, 6)
      : [];
  return p
    ? r.jsxs("div", {
        className: "picked",
        children: [
          r.jsx(rt, { name: ae(p), small: !0 }),
          r.jsx("span", { className: "strong", children: ae(p) }),
          r.jsx("span", { className: "muted mono", children: p.year }),
          r.jsx("button", {
            type: "button",
            className: "btn ghost small",
            onClick: () => o(""),
            children: "Change",
          }),
        ],
      })
    : r.jsxs("div", {
        className: "picker",
        children: [
          r.jsxs("label", {
            className: "field",
            children: [
              r.jsx("span", { className: "field-label", children: "Pupil" }),
              r.jsx("input", {
                id: "pupil-pick",
                type: "search",
                placeholder: "Start typing a name",
                value: c,
                onChange: (v) => f(v.target.value),
                autoComplete: "off",
              }),
            ],
          }),
          h.length > 0 &&
            r.jsx("ul", {
              className: "picker-list",
              children: h.map((v) =>
                r.jsx(
                  "li",
                  {
                    children: r.jsxs("button", {
                      type: "button",
                      onClick: () => o(v.id),
                      children: [
                        ae(v),
                        " ",
                        r.jsx("span", {
                          className: "muted mono",
                          children: v.year,
                        }),
                      ],
                    }),
                  },
                  v.id,
                ),
              ),
            }),
        ],
      });
}
function Pm({ onClose: i }) {
  const { data: o, update: u, user: c, toast: f } = ge(),
    p = Je(new Date()),
    [m, h] = W.useState(""),
    [v, w] = W.useState(p),
    [k, T] = W.useState(p),
    [O, g] = W.useState("both"),
    [L, N] = W.useState(""),
    [b, x] = W.useState(""),
    B = () => {
      if (!m || !L) {
        x("Choose a pupil and a reason.");
        return;
      }
      if (k < v) {
        x("The last day must be on or after the first day.");
        return;
      }
      const C = O === "both" ? ["am", "pm"] : [O],
        R = vl(v, k).length * C.length;
      u((E) => xd(E, m, v, k, C, L, c.id, `${v}T${Ue(new Date())}:00`).data);
      const I = o.pupils.find((E) => E.id === m);
      (f(
        `Recorded for ${ae(I)}${R ? `: ${R} session${R === 1 ? "" : "s"}` : ""}`,
      ),
        i());
    };
  return r.jsxs(Qt, {
    title: "Record an absence in advance",
    onClose: i,
    footer: r.jsxs(r.Fragment, {
      children: [
        r.jsx("span", { className: "spacer" }),
        r.jsx("button", {
          type: "button",
          className: "btn ghost",
          onClick: i,
          children: "Cancel",
        }),
        r.jsx("button", {
          type: "button",
          className: "btn primary",
          onClick: B,
          children: "Record absence",
        }),
      ],
    }),
    children: [
      r.jsx("p", {
        className: "muted small-text",
        children:
          "For when home gets in touch before registration. The register shows it already filled in, and teachers cannot change it.",
      }),
      r.jsx(wl, { value: m, onChange: h }),
      r.jsxs("div", {
        className: "form-grid",
        children: [
          r.jsxs("label", {
            className: "field",
            children: [
              r.jsx("span", { className: "field-label", children: "From" }),
              r.jsx("input", {
                id: "adv-from",
                type: "date",
                value: v,
                onChange: (C) => w(C.target.value),
              }),
            ],
          }),
          r.jsxs("label", {
            className: "field",
            children: [
              r.jsx("span", { className: "field-label", children: "To" }),
              r.jsx("input", {
                id: "adv-to",
                type: "date",
                value: k,
                onChange: (C) => T(C.target.value),
              }),
            ],
          }),
          r.jsxs("label", {
            className: "field",
            children: [
              r.jsx("span", { className: "field-label", children: "Sessions" }),
              r.jsxs("select", {
                id: "adv-sessions",
                value: O,
                onChange: (C) => g(C.target.value),
                children: [
                  r.jsx("option", { value: "both", children: "Whole day" }),
                  r.jsx("option", { value: "am", children: "Morning only" }),
                  r.jsx("option", { value: "pm", children: "Afternoon only" }),
                ],
              }),
            ],
          }),
          r.jsxs("label", {
            className: "field",
            children: [
              r.jsx("span", { className: "field-label", children: "Reason" }),
              r.jsxs("select", {
                id: "adv-reason",
                value: L,
                onChange: (C) => N(C.target.value),
                children: [
                  r.jsx("option", { value: "", children: "Choose a reason" }),
                  o.reasons
                    .filter((C) => C.category !== "not-a-mark")
                    .map((C) =>
                      r.jsx("option", { value: C.id, children: C.label }, C.id),
                    ),
                ],
              }),
            ],
          }),
        ],
      }),
      b && r.jsx("p", { className: "error", role: "alert", children: b }),
    ],
  });
}
function _m({ date: i, onClose: o }) {
  const { data: u, update: c, user: f, toast: p } = ge(),
    [m, h] = W.useState(""),
    [v, w] = W.useState(() => Ue(new Date())),
    [k, T] = W.useState(""),
    O = () => {
      if (!m) {
        T("Choose a pupil.");
        return;
      }
      c((L) => dm(L, m, i, v, f.id, `${i}T${v}:00`));
      const g = u.pupils.find((L) => L.id === m);
      (p(`${ae(g)} signed in at ${v}`), o());
    };
  return r.jsxs(Qt, {
    title: "Sign in a late arrival",
    onClose: o,
    footer: r.jsxs(r.Fragment, {
      children: [
        r.jsx("span", { className: "spacer" }),
        r.jsx("button", {
          type: "button",
          className: "btn ghost",
          onClick: o,
          children: "Cancel",
        }),
        r.jsx("button", {
          type: "button",
          className: "btn primary",
          onClick: O,
          children: "Sign in",
        }),
      ],
    }),
    children: [
      r.jsx("p", {
        className: "muted small-text",
        children:
          "The pupil's mark becomes Late with this arrival time, replacing any absence on the register.",
      }),
      r.jsx(wl, { value: m, onChange: h }),
      r.jsxs("label", {
        className: "field",
        children: [
          r.jsx("span", { className: "field-label", children: "Arrived at" }),
          r.jsx("input", {
            id: "late-time",
            type: "time",
            value: v,
            onChange: (g) => w(g.target.value),
          }),
        ],
      }),
      k && r.jsx("p", { className: "error", role: "alert", children: k }),
    ],
  });
}
function $m(i, o) {
  return i.settings.holidays.some((u) => o >= u.from && o <= u.to);
}
function Id(i, o, u) {
  return vl(o, u).filter((c) => !$m(i, c));
}
function Pd(i) {
  return i.school.demo
    ? (i.simulatedDates.map((u) => u.slice(0, 10)).sort()[0] ?? null)
    : null;
}
function hl(i) {
  let o = 2166136261;
  for (let u = 0; u < i.length; u++)
    o = Math.imul(o ^ i.charCodeAt(u), 16777619) >>> 0;
  return o;
}
function bm(i) {
  const o = tr(hl(`profile-${i.id}`)).next();
  return o < 0.04
    ? { absence: 0.15, late: 0.03, longIllness: !0 }
    : o < 0.09
      ? { absence: 0.08, late: 0.04, longIllness: !1 }
      : o < 0.14
        ? { absence: 0.03, late: 0.2, longIllness: !1 }
        : { absence: 0.028, late: 0.015, longIllness: !1 };
}
const Tm = { mon: 1.45, tue: 0.9, wed: 0.85, thu: 0.9, fri: 1.2 };
function Dm(i, o, u) {
  const c = bm(i),
    f = tr(hl(`${i.id}|${o}`)),
    p = sr(o) ?? "wed",
    m = f.next() < c.absence * Tm[p],
    h = f.next() < 0.2,
    v = f.next();
  if (m && (!h || u === "am")) {
    let k;
    return (
      h
        ? (k = v < 0.7 ? "med-appt" : "appntmnt")
        : c.longIllness && v < 0.5
          ? (k = "illness-long")
          : v < 0.62
            ? (k = "illness-short")
            : v < 0.74
              ? (k = "family-reason")
              : v < 0.82
                ? (k = "unknown")
                : v < 0.88
                  ? (k = "holiday")
                  : v < 0.93
                    ? (k = "parent-request")
                    : (k = "bereavement"),
      { value: "absent", reasonId: k, reasonConfirmed: !0, arrival: "" }
    );
  }
  const w = tr(hl(`${i.id}|${o}|${u}`));
  return u === "am" && w.next() < c.late
    ? {
        value: "late",
        reasonId: null,
        reasonConfirmed: !0,
        arrival: Pn("08:45", 3 + Math.floor(w.next() * 25)),
      }
    : { value: "present", reasonId: null, reasonConfirmed: !0, arrival: "" };
}
function kl(i, o) {
  return i.pupils.filter(
    (u) => o.departmentId === "all" || u.departmentId === o.departmentId,
  );
}
function Sl(i, o, u, c, f) {
  const p = Pd(i),
    m = Ve(new Date());
  for (const h of Id(i, u, c)) {
    if (h > m) break;
    const v = p !== null && h < p;
    for (const w of o)
      for (const k of ["am", "pm"])
        if (v) f(w, h, k, Dm(w, h, k));
        else {
          const T = i.marks[Me(h, k, w.id)];
          T && f(w, h, k, T);
        }
  }
}
function Ka(i, o) {
  return xl(i, o);
}
const ct = (i, o) => (o ? (i / o) * 100 : 0);
function _d(i, o, u = kl(i, o)) {
  const c = new Map(
    u.map((f) => [
      f.id,
      {
        pupil: f,
        possible: 0,
        attended: 0,
        authorised: 0,
        unauthorised: 0,
        exclusion: 0,
        late: 0,
      },
    ]),
  );
  return (
    Sl(i, u, o.from, o.to, (f, p, m, h) => {
      const v = c.get(f.id),
        w = Ka(i, h);
      w === "not-counted" ||
        w === "not-a-mark" ||
        (v.possible++,
        h.value === "late" && v.late++,
        w === "attendance"
          ? v.attended++
          : w === "authorised"
            ? v.authorised++
            : w === "exclusion"
              ? v.exclusion++
              : v.unauthorised++);
    }),
    [...c.values()]
  );
}
function Lm(i, o) {
  const u = o.reduce(
    (c, f) => ({
      ...c,
      possible: c.possible + f.possible,
      attended: c.attended + f.attended,
      authorised: c.authorised + f.authorised,
      unauthorised: c.unauthorised + f.unauthorised,
      exclusion: c.exclusion + f.exclusion,
      late: c.late + f.late,
    }),
    {
      pupils: o.length,
      possible: 0,
      attended: 0,
      authorised: 0,
      unauthorised: 0,
      exclusion: 0,
      late: 0,
      attendancePct: 0,
      persistent: 0,
    },
  );
  return (
    (u.attendancePct = ct(u.attended, u.possible)),
    (u.persistent = $d(i, o).length),
    u
  );
}
function $d(i, o) {
  return o
    .filter(
      (u) =>
        u.possible >= 10 &&
        ct(u.attended, u.possible) < i.settings.persistentBelow,
    )
    .sort((u, c) => ct(u.attended, u.possible) - ct(c.attended, c.possible));
}
function Rm(i, o = 10) {
  return i
    .filter((u) => u.late > 0)
    .sort(
      (u, c) =>
        c.late - u.late || u.pupil.lastName.localeCompare(c.pupil.lastName),
    )
    .slice(0, o);
}
function La(i) {
  const o = new Date(`${i}T12:00:00`),
    u = o.getDay() || 7;
  return (o.setDate(o.getDate() - (u - 1)), Ve(o));
}
function Om(i, o) {
  const u = new Map();
  return (
    Sl(i, kl(i, o), o.from, o.to, (c, f, p, m) => {
      const h = Ka(i, m);
      if (h === "not-counted" || h === "not-a-mark") return;
      const v = La(f),
        w = u.get(v) ?? { possible: 0, attended: 0 };
      (w.possible++, h === "attendance" && w.attended++, u.set(v, w));
    }),
    [...u.entries()]
      .sort(([c], [f]) => c.localeCompare(f))
      .map(([c, f]) => ({
        week: c,
        possible: f.possible,
        attendancePct: ct(f.attended, f.possible),
      }))
  );
}
function Mm(i, o) {
  const u = new Map();
  return (
    Sl(i, kl(i, o), o.from, o.to, (c, f, p, m) => {
      const h = Ka(i, m);
      if (h === "not-counted" || h === "not-a-mark") return;
      const v = sr(f),
        w = u.get(v) ?? { possible: 0, absent: 0 };
      (w.possible++, h !== "attendance" && w.absent++, u.set(v, w));
    }),
    ["mon", "tue", "wed", "thu", "fri"].map((c) => {
      const f = u.get(c) ?? { possible: 0, absent: 0 };
      return {
        day: c,
        possible: f.possible,
        absencePct: ct(f.absent, f.possible),
      };
    })
  );
}
function Am(i, o) {
  return i.departments
    .flatMap((c) => c.years)
    .map((c) => {
      const f = o.filter((h) => h.pupil.year === c),
        p = f.reduce((h, v) => h + v.possible, 0),
        m = f.reduce((h, v) => h + v.attended, 0);
      return { year: c, pupils: f.length, attendancePct: ct(m, p) };
    })
    .filter((c) => c.pupils > 0);
}
function Fm(i, o) {
  const u = new Map();
  return (
    Sl(i, kl(i, o), o.from, o.to, (c, f, p, m) => {
      if (m.value !== "absent") return;
      const h = m.reasonId && m.reasonConfirmed ? m.reasonId : "pending";
      u.set(h, (u.get(h) ?? 0) + 1);
    }),
    [...u.entries()]
      .map(([c, f]) => {
        const p = i.reasons.find((m) => m.id === c);
        return {
          reasonId: c,
          label: (p == null ? void 0 : p.label) ?? "No reason yet",
          category: (p == null ? void 0 : p.category) ?? "pending",
          sessions: f,
        };
      })
      .sort((c, f) => f.sessions - c.sessions)
  );
}
function zm(i, o) {
  const u = Pd(i),
    c = Ve(new Date()),
    f = { total: 0, onTime: 0, late: [], missed: [] },
    p = jl(i).filter(
      (m) => o.departmentId === "all" || m.departmentId === o.departmentId,
    );
  for (const m of Id(i, o.from, o.to)) {
    if (m >= c) break;
    for (const h of p)
      for (const v of ["am", "pm"]) {
        f.total++;
        const w = lr(i, h, v);
        if (u !== null && m < u) {
          const T = tr(hl(`reg|${h.id}|${m}|${v}`)).next();
          T < 0.033
            ? f.late.push({
                date: m,
                session: v,
                group: h.name,
                deadline: w,
                at: Pn(w, Da + 2 + Math.floor(T * 400)),
              })
            : f.onTime++;
          continue;
        }
        const k = i.registers[Jr(m, v, h.id)];
        if (!k) f.missed.push({ date: m, session: v, group: h.name });
        else {
          const T = k.submittedAt.slice(11, 16);
          T > Pn(w, Da)
            ? f.late.push({
                date: m,
                session: v,
                group: h.name,
                deadline: w,
                at: T,
              })
            : f.onTime++;
        }
      }
  }
  return (
    f.late.sort((m, h) => h.date.localeCompare(m.date)),
    f.missed.sort((m, h) => h.date.localeCompare(m.date)),
    f
  );
}
function Bm(i, o) {
  const u = [
      [
        "last_name",
        "first_name",
        "year",
        "sessions_possible",
        "attended",
        "authorised_absence",
        "unauthorised_absence",
        "exclusion",
        "late",
        "attendance_percent",
      ],
    ],
    c = i.departments.flatMap((f) => f.years);
  for (const f of [...o].sort(
    (p, m) =>
      c.indexOf(p.pupil.year) - c.indexOf(m.pupil.year) ||
      p.pupil.lastName.localeCompare(m.pupil.lastName),
  ))
    u.push([
      f.pupil.lastName,
      f.pupil.firstName,
      f.pupil.year,
      ...[
        f.possible,
        f.attended,
        f.authorised,
        f.unauthorised,
        f.exclusion,
        f.late,
      ].map(String),
      ct(f.attended, f.possible).toFixed(1),
    ]);
  return u.map((f) =>
    f
      .map((p) => (/[",\n]/.test(p) ? `"${p.replace(/"/g, '""')}"` : p))
      .join(","),
  ).join(`
`);
}
const Zr = {
  mon: "Monday",
  tue: "Tuesday",
  wed: "Wednesday",
  thu: "Thursday",
  fri: "Friday",
};
function bd(i = new Date()) {
  const o = i.getDay();
  if (o === 0 || o === 6)
    return { day: "mon", label: "Monday (next school day)" };
  const u = vt[o - 1];
  return { day: u, label: `Today, ${Zr[u]}` };
}
function Um(i, o) {
  var u;
  return (
    ((u = i.transport.find((c) => c.id === o)) == null ? void 0 : u.label) ??
    "Not set"
  );
}
function td(i, o) {
  return o.tutorIds
    .map((u) => i.staff.find((c) => c.id === u))
    .filter(Boolean)
    .map((u) => `${u.title} ${u.lastName}`)
    .join(", ");
}
function Ea(i, o) {
  return [
    ...(o.kind === "registration"
      ? i.pupils.filter((c) => c.groupId === o.id)
      : i.pupils.filter((c) => o.pupilIds.includes(c.id))),
  ].sort(
    (c, f) =>
      c.lastName.localeCompare(f.lastName) ||
      c.firstName.localeCompare(f.firstName),
  );
}
function Vm() {
  const { data: i, user: o } = ge(),
    { day: u, label: c } = bd(),
    f = ir(),
    p = Je(f),
    m = i.pupils.filter((k) => k.boarding !== "none"),
    h = i.pupils.filter((k) => _t(i, k, p).id === "boarding"),
    v = (k) => m.filter((T) => T.boarding === k).length,
    w = W.useMemo(() => {
      var T;
      const k = new Map();
      for (const O of i.pupils) {
        const g =
          (T = i.transport.find((L) => L.id === _t(i, O, p).id)) == null
            ? void 0
            : T.kind;
        g && k.set(g, (k.get(g) ?? 0) + 1);
      }
      return k;
    }, [i, p]);
  return r.jsxs("div", {
    className: "stack",
    children: [
      r.jsx(jt, {
        title: `Good morning, ${o.title} ${o.lastName}`,
        summary: `${c}. ${i.pupils.length} pupils on the roll from P1 to S6.`,
      }),
      r.jsx("div", {
        className: "grid-2",
        children: i.departments.map((k) => {
          const T = i.pupils.filter((O) => O.departmentId === k.id);
          return r.jsxs(
            "section",
            {
              className: "card",
              children: [
                r.jsxs("div", {
                  className: "card-head",
                  children: [
                    r.jsx("h2", {
                      className: "section-title",
                      children: k.name,
                    }),
                    r.jsx("span", { className: "figure", children: T.length }),
                  ],
                }),
                r.jsxs("p", {
                  className: "muted small-text",
                  children: [
                    "Registers close at ",
                    r.jsx("span", {
                      className: "mono",
                      children: k.amDeadline,
                    }),
                    " and ",
                    r.jsx("span", {
                      className: "mono",
                      children: k.pmDeadline,
                    }),
                  ],
                }),
                r.jsx("div", {
                  className: "year-bars",
                  role: "list",
                  children: k.years.map((O) => {
                    const g = T.filter((N) => N.year === O).length,
                      L = Math.max(
                        1,
                        ...k.years.map(
                          (N) => T.filter((b) => b.year === N).length,
                        ),
                      );
                    return r.jsxs(
                      "div",
                      {
                        className: "year-bar",
                        role: "listitem",
                        children: [
                          r.jsx("span", {
                            className: "year-label mono",
                            children: O,
                          }),
                          r.jsx("span", {
                            className: "year-track",
                            children: r.jsx("span", {
                              className: "year-fill",
                              style: { width: `${(g / L) * 100}%` },
                            }),
                          }),
                          r.jsx("span", {
                            className: "year-count mono",
                            children: g,
                          }),
                        ],
                      },
                      O,
                    );
                  }),
                }),
              ],
            },
            k.id,
          );
        }),
      }),
      r.jsxs("div", {
        className: "grid-2",
        children: [
          r.jsxs("section", {
            className: "card",
            children: [
              r.jsxs("div", {
                className: "card-head",
                children: [
                  r.jsx("h2", {
                    className: "section-title",
                    children: "Castle",
                  }),
                  r.jsx("span", { className: "figure", children: m.length }),
                ],
              }),
              r.jsxs("dl", {
                className: "facts",
                children: [
                  r.jsxs("div", {
                    children: [
                      r.jsx("dt", { children: "Full-time" }),
                      r.jsx("dd", { children: v("full") }),
                    ],
                  }),
                  r.jsxs("div", {
                    children: [
                      r.jsx("dt", { children: "Weekly" }),
                      r.jsx("dd", { children: v("weekly") }),
                    ],
                  }),
                  r.jsxs("div", {
                    children: [
                      r.jsx("dt", { children: "Flexi" }),
                      r.jsx("dd", { children: v("flexi") }),
                    ],
                  }),
                  r.jsxs("div", {
                    children: [
                      r.jsx("dt", { children: "Boarding tonight" }),
                      r.jsx("dd", { children: h.length }),
                    ],
                  }),
                ],
              }),
              r.jsx("p", {
                className: "muted small-text",
                children:
                  "Evening roll call at about 18:00. Flexi boarders confirm each morning on the register.",
              }),
            ],
          }),
          r.jsxs("section", {
            className: "card",
            children: [
              r.jsxs("h2", {
                className: "section-title",
                children: ["Journeys home, ", Zr[u]],
              }),
              r.jsx("dl", {
                className: "facts",
                children: ["pickup", "bus", "dropoff", "boarding"].map((k) =>
                  r.jsxs(
                    "div",
                    {
                      children: [
                        r.jsx("dt", { children: In[k] }),
                        r.jsx("dd", { children: w.get(k) ?? 0 }),
                      ],
                    },
                    k,
                  ),
                ),
              }),
              r.jsx("p", {
                className: "muted small-text",
                children:
                  "Each pupil's usual week, plus any changes made on today's registers.",
              }),
            ],
          }),
        ],
      }),
      r.jsxs("section", {
        className: "card roadmap",
        children: [
          r.jsx("h2", {
            className: "section-title",
            children: "What this demo covers",
          }),
          r.jsxs("ol", {
            className: "phases",
            children: [
              r.jsxs("li", {
                className: "done",
                children: [
                  r.jsx("strong", { children: "Foundations" }),
                  r.jsx("span", {
                    children:
                      "Pupils, staff, groups, journeys home, codes and import from a spreadsheet",
                  }),
                ],
              }),
              r.jsxs("li", {
                className: "done",
                children: [
                  r.jsx("strong", { children: "Registers" }),
                  r.jsx("span", {
                    children:
                      "Morning and afternoon registers, missing registers and the unexplained absence list",
                  }),
                ],
              }),
              r.jsxs("li", {
                className: "done",
                children: [
                  r.jsx("strong", { children: "Day sheet" }),
                  r.jsx("span", {
                    children: "Events, one-day changes and home-time lists",
                  }),
                ],
              }),
              r.jsxs("li", {
                className: "done",
                children: [
                  r.jsx("strong", { children: "Boarding and safety" }),
                  r.jsx("span", {
                    children:
                      "Evening roll call, sign-outs and the fire roll call",
                  }),
                ],
              }),
              r.jsxs("li", {
                className: "done",
                children: [
                  r.jsx("strong", { children: "Reports" }),
                  r.jsx("span", {
                    children:
                      "Attendance percentages, exports and the change history",
                  }),
                ],
              }),
              r.jsxs("li", {
                className: "done",
                children: [
                  r.jsx("strong", { children: "People and sets" }),
                  r.jsx("span", {
                    children:
                      "Parents and carers, subject sets and teacher checks",
                  }),
                ],
              }),
              r.jsxs("li", {
                className: "done",
                children: [
                  r.jsx("strong", { children: "Joiners and leavers" }),
                  r.jsx("span", {
                    children:
                      "Start and leaving dates, group history, change log and the year-end rollover",
                  }),
                ],
              }),
              r.jsxs("li", {
                className: "done",
                children: [
                  r.jsx("strong", { children: "Access and portal" }),
                  r.jsx("span", {
                    children:
                      "Permissions by role, automatic sign-out, and a parent and pupil preview",
                  }),
                ],
              }),
              r.jsxs("li", {
                className: "done",
                children: [
                  r.jsx("strong", { children: "Staff management" }),
                  r.jsx("span", {
                    children:
                      "Add staff, change roles, registers and sets, and mark leavers",
                  }),
                ],
              }),
              r.jsxs("li", {
                className: "done",
                children: [
                  r.jsx("strong", { children: "Privacy" }),
                  r.jsx("span", {
                    children:
                      "Restricted medical and pastoral notes, retention rules and subject access downloads",
                  }),
                ],
              }),
              r.jsxs("li", {
                className: "done",
                children: [
                  r.jsx("strong", { children: "Lunches and reports" }),
                  r.jsx("span", {
                    children:
                      "Weekly lunch choices with kitchen numbers, and report writing with tutor proofreading",
                  }),
                ],
              }),
              r.jsxs("li", {
                className: "done",
                children: [
                  r.jsx("strong", { children: "Parents' evening" }),
                  r.jsx("span", {
                    children:
                      "Booking with a family planner, teacher schedules and office bookings",
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
function Wm() {
  const { data: i, can: o, openProfile: toProfile, user: __viewer } = ge(),
    { day: u } = bd(),
    [c, f] = W.useState(""),
    [p, m] = W.useState("all"),
    [h, v] = W.useState("all"),
    [w, k] = W.useState("all"),
    [T, O] = W.useState(null),
    [g, L] = W.useState(!1),
    N = p === "junior" ? Pt : p === "senior" ? Ht : [...Pt, ...Ht],
    b = [...Pt, ...Ht],
    x = W.useMemo(() => {
      const C = c.trim().toLowerCase();
      return i.pupils
        .filter((R) => (p === "all" ? !0 : R.departmentId === p))
        .filter((R) => (h === "all" ? !0 : R.year === h))
        .filter((R) =>
          w === "all"
            ? !0
            : w === "boarders"
              ? R.boarding !== "none"
              : R.boarding === w,
        )
        .filter(
          (R) =>
            !C ||
            ae(R).toLowerCase().includes(C) ||
            `${R.lastName} ${R.firstName}`.toLowerCase().includes(C),
        )
        .sort(
          (R, I) =>
            b.indexOf(R.year) - b.indexOf(I.year) ||
            R.lastName.localeCompare(I.lastName) ||
            R.firstName.localeCompare(I.firstName),
        );
    }, [i.pupils, c, p, h, w]),
    B = i.pupils.find((C) => C.id === T) ?? null;
  return r.jsxs("div", {
    className: "stack",
    children: [
      r.jsx(jt, {
        title: "Pupils",
        summary: `${x.length} of ${i.pupils.length} pupils shown.`,
        actions:
          o("editPupils") &&
          r.jsx("button", {
            type: "button",
            className: "btn primary",
            onClick: () => L(!0),
            children: "Add pupil",
          }),
      }),
      r.jsxs("div", {
        className: "filters",
        children: [
          r.jsxs("label", {
            className: "field grow",
            children: [
              r.jsx("span", { className: "field-label", children: "Search" }),
              r.jsx("input", {
                id: "pupil-search",
                type: "search",
                placeholder: "Name",
                value: c,
                onChange: (C) => f(C.target.value),
              }),
            ],
          }),
          r.jsxs("label", {
            className: "field",
            children: [
              r.jsx("span", { className: "field-label", children: "School" }),
              r.jsxs("select", {
                id: "pupil-dept",
                value: p,
                onChange: (C) => {
                  (m(C.target.value), v("all"));
                },
                children: [
                  r.jsx("option", { value: "all", children: "Whole school" }),
                  i.departments.map((C) =>
                    r.jsx("option", { value: C.id, children: C.name }, C.id),
                  ),
                ],
              }),
            ],
          }),
          r.jsxs("label", {
            className: "field",
            children: [
              r.jsx("span", { className: "field-label", children: "Year" }),
              r.jsxs("select", {
                id: "pupil-year",
                value: h,
                onChange: (C) => v(C.target.value),
                children: [
                  r.jsx("option", { value: "all", children: "All years" }),
                  N.map((C) => r.jsx("option", { children: C }, C)),
                ],
              }),
            ],
          }),
          r.jsxs("label", {
            className: "field",
            children: [
              r.jsx("span", { className: "field-label", children: "Boarding" }),
              r.jsxs("select", {
                id: "pupil-boarding",
                value: w,
                onChange: (C) => k(C.target.value),
                children: [
                  r.jsx("option", { value: "all", children: "Everyone" }),
                  r.jsx("option", {
                    value: "boarders",
                    children: "All boarders",
                  }),
                  r.jsx("option", { value: "full", children: "Full-time" }),
                  r.jsx("option", { value: "weekly", children: "Weekly" }),
                  r.jsx("option", { value: "flexi", children: "Flexi" }),
                  r.jsx("option", { value: "none", children: "Day pupils" }),
                ],
              }),
            ],
          }),
        ],
      }),
      r.jsx("div", {
        className: "table-wrap",
        children: r.jsxs("table", {
          className: "table",
          children: [
            r.jsx("thead", {
              children: r.jsxs("tr", {
                children: [
                  r.jsx("th", { scope: "col", children: "Name" }),
                  r.jsx("th", { scope: "col", children: "Year" }),
                  r.jsx("th", {
                    scope: "col",
                    className: "hide-sm",
                    children: "Boarding",
                  }),
                  r.jsxs("th", { scope: "col", children: ["Home on ", Zr[u]] }),
                ],
              }),
            }),
            r.jsxs("tbody", {
              children: [
                x.map((C) =>
                  r.jsxs(
                    "tr",
                    {
                      children: [
                        r.jsx("td", {
                          children: r.jsxs("button", {
                            type: "button",
                            className: "row-link",
                            onClick: () => (canProfile(__viewer) ? toProfile(C.id) : O(C.id)),
                            children: [
                              r.jsx(rt, { name: ae(C), small: !0 }),
                              r.jsxs("span", {
                                children: [
                                  r.jsx("span", {
                                    className: "strong",
                                    children: C.lastName,
                                  }),
                                  ", ",
                                  C.firstName,
                                ],
                              }),
                            ],
                          }),
                        }),
                        r.jsx("td", { className: "mono", children: C.year }),
                        r.jsx("td", {
                          className: "hide-sm",
                          children:
                            C.boarding === "none"
                              ? r.jsx("span", {
                                  className: "muted",
                                  children: "Day",
                                })
                              : r.jsx(Yr, { type: C.boarding }),
                        }),
                        r.jsx("td", {
                          children: r.jsx(Td, {
                            data: i,
                            id: _t(i, C, Je(new Date())).id,
                          }),
                        }),
                      ],
                    },
                    C.id,
                  ),
                ),
                x.length === 0 &&
                  r.jsx("tr", {
                    children: r.jsx("td", {
                      colSpan: 4,
                      className: "empty",
                      children:
                        "No pupils match. Clear the search or change the filters.",
                    }),
                  }),
              ],
            }),
          ],
        }),
      }),
      B && r.jsx(nd, { pupil: B, onClose: () => O(null) }),
      g && r.jsx(nd, { pupil: null, onClose: () => L(!1) }),
    ],
  });
}
function Td({ data: i, id: o }) {
  var c;
  const u =
    ((c = i.transport.find((f) => f.id === o)) == null ? void 0 : c.kind) ??
    "pickup";
  return r.jsx("span", {
    className: `journey journey-${u}`,
    children: Um(i, o),
  });
}
function Hm({ id: i, value: o, onChange: u }) {
  const { data: c } = ge(),
    f = ["pickup", "bus", "dropoff", "boarding"];
  return r.jsx("select", {
    id: i,
    value: o,
    onChange: (p) => u(p.target.value),
    children: f.map((p) =>
      r.jsx(
        "optgroup",
        {
          label: In[p],
          children: c.transport
            .filter((m) => m.kind === p)
            .map((m) =>
              r.jsx("option", { value: m.id, children: m.label }, m.id),
            ),
        },
        p,
      ),
    ),
  });
}
function Qm(i) {
  var o;
  return {
    id: "",
    firstName: "",
    lastName: "",
    year: "P1",
    departmentId: "junior",
    groupId:
      ((o = i.groups.find(
        (u) => u.kind === "registration" && u.name === "P1",
      )) == null
        ? void 0
        : o.id) ?? "",
    boarding: "none",
    journey: {
      mon: "pu-3-40pm",
      tue: "pu-3-40pm",
      wed: "pu-3-40pm",
      thu: "pu-3-40pm",
      fri: "pu-3-40pm",
    },
    notes: "",
  };
}
function nd({ pupil: i, onClose: o }) {
  var R;
  const { data: u, update: c, can: f, toast: p, user: __me } = ge(),
    m = f("editPupils"),
    [h, v] = W.useState(() =>
      i ? { ...i, journey: { ...i.journey } } : Qm(u),
    ),
    [w, k] = W.useState(""),
    T = !i,
    O = u.groups.filter(
      (I) => I.kind === "registration" && I.departmentId === h.departmentId,
    ),
    g = i
      ? u.groups.filter(
          (I) => I.kind === "activity" && I.pupilIds.includes(i.id),
        )
      : [],
    L = (I, E) => v((U) => ({ ...U, [I]: E })),
    N = (I) => {
      const E = id(I) ?? "junior",
        U = u.groups.find((se) => se.kind === "registration" && se.name === I);
      v((se) => ({
        ...se,
        year: I,
        departmentId: E,
        groupId: (U == null ? void 0 : U.id) ?? se.groupId,
      }));
    },
    b = (I) => {
      v((E) => {
        const U = { ...E.journey };
        if (I === "full" || I === "weekly")
          for (const se of vt) U[se] = "boarding";
        if (I === "none")
          for (const se of vt) U[se] === "boarding" && (U[se] = "pu-3-40pm");
        return { ...E, boarding: I, journey: U };
      });
    },
    x = () => {
      if (!h.firstName.trim() || !h.lastName.trim()) {
        k("Enter a first and last name.");
        return;
      }
      if (!h.groupId) {
        k("Choose a registration group.");
        return;
      }
      const I = {
        ...h,
        firstName: h.firstName.trim(),
        lastName: h.lastName.trim(),
      };
      (c((E) => savePupilRecord(E, I, T, __me)),
        p(T ? (I.startDate && I.startDate > todayStr() ? `Added ${ae(I)}, starting ${fmtDay(I.startDate)}` : `Added ${ae(I)}`) : `Saved ${ae(I)}`),
        o());
    },
    B = () => {
      i &&
        (c((I) => leavePupil(I, i.id, __me)),
        p(`${ae(i)} has left the roll. Their record is kept on the Roll page.`),
        o());
    },
    C = T ? "Add pupil" : ae(h);
  return !m && i
    ? r.jsxs(Qt, {
        title: C,
        onClose: o,
        children: [
          r.jsxs("div", {
            className: "profile",
            children: [
              r.jsx(rt, { name: ae(i), large: !0 }),
              r.jsxs("div", {
                children: [
                  r.jsx("div", { className: "profile-name", children: ae(i) }),
                  r.jsxs("div", {
                    className: "muted",
                    children: [
                      i.year,
                      " · ",
                      (R = u.departments.find(
                        (I) => I.id === i.departmentId,
                      )) == null
                        ? void 0
                        : R.name,
                    ],
                  }),
                  r.jsx(Yr, { type: i.boarding }),
                ],
              }),
            ],
          }),
          r.jsx(rd, { pupil: i }),
          r.jsx("h3", {
            className: "sub-title",
            children: "Usual journey home",
          }),
          r.jsx(Gm, { data: u, pupil: i }),
          r.jsx(PupilPeople, { pupil: i }),
          r.jsx(DietView, { pupil: i }),
          r.jsx(PupilHistory, { pupil: i }),
          r.jsx(WelfareView, { pupil: i }),
          r.jsx(SarButton, { kind: "pupil", subject: i }),
          g.length > 0 &&
            r.jsxs(r.Fragment, {
              children: [
                r.jsx("h3", {
                  className: "sub-title",
                  children: "Activity groups",
                }),
                r.jsx("p", { children: g.map((I) => I.name).join(", ") }),
              ],
            }),
          i.notes &&
            r.jsxs(r.Fragment, {
              children: [
                r.jsx("h3", { className: "sub-title", children: "Notes" }),
                r.jsx("p", { children: i.notes }),
              ],
            }),
          r.jsx("p", {
            className: "muted small-text",
            children:
              "Only the office and administrators can change pupil details.",
          }),
        ],
      })
    : r.jsxs(Qt, {
        title: C || "Pupil",
        onClose: o,
        footer: r.jsxs(r.Fragment, {
          children: [
            !T &&
              r.jsx(gl, {
                label: "Take off the roll now",
                confirmLabel: "Yes, they have left",
                onConfirm: B,
                danger: !0,
              }),
            r.jsx("span", { className: "spacer" }),
            r.jsx("button", {
              type: "button",
              className: "btn ghost",
              onClick: o,
              children: "Cancel",
            }),
            r.jsx("button", {
              type: "button",
              className: "btn primary",
              onClick: x,
              children: T ? "Add pupil" : "Save changes",
            }),
          ],
        }),
        children: [
          r.jsxs("div", {
            className: "form-grid",
            children: [
              r.jsxs("label", {
                className: "field",
                children: [
                  r.jsx("span", {
                    className: "field-label",
                    children: "First name",
                  }),
                  r.jsx("input", {
                    id: "pupil-first",
                    value: h.firstName,
                    onChange: (I) => L("firstName", I.target.value),
                  }),
                ],
              }),
              r.jsxs("label", {
                className: "field",
                children: [
                  r.jsx("span", {
                    className: "field-label",
                    children: "Last name",
                  }),
                  r.jsx("input", {
                    id: "pupil-last",
                    value: h.lastName,
                    onChange: (I) => L("lastName", I.target.value),
                  }),
                ],
              }),
              r.jsxs("label", {
                className: "field",
                children: [
                  r.jsx("span", { className: "field-label", children: "Year" }),
                  r.jsx("select", {
                    id: "pupil-year-edit",
                    value: h.year,
                    onChange: (I) => N(I.target.value),
                    children: [...Pt, ...Ht].map((I) =>
                      r.jsx("option", { children: I }, I),
                    ),
                  }),
                ],
              }),
              r.jsxs("label", {
                className: "field",
                children: [
                  r.jsx("span", {
                    className: "field-label",
                    children: "Registration group",
                  }),
                  r.jsx("select", {
                    id: "pupil-group",
                    value: h.groupId,
                    onChange: (I) => L("groupId", I.target.value),
                    children: O.map((I) =>
                      r.jsx("option", { value: I.id, children: I.name }, I.id),
                    ),
                  }),
                ],
              }),
              r.jsxs("label", {
                className: "field span-2",
                children: [
                  r.jsx("span", {
                    className: "field-label",
                    children: "Boarding",
                  }),
                  r.jsx("select", {
                    id: "pupil-boarding-edit",
                    value: h.boarding,
                    onChange: (I) => b(I.target.value),
                    children: Object.keys(_a).map((I) =>
                      r.jsx("option", { value: I, children: _a[I] }, I),
                    ),
                  }),
                ],
              }),
            ],
          }),
          r.jsx(RollFields, { value: h, set: L, isNew: T }),
          i && r.jsx(rd, { pupil: i }),
          r.jsx("h3", {
            className: "sub-title",
            children: "Usual journey home",
          }),
          h.boarding === "flexi" &&
            r.jsx("p", {
              className: "muted small-text",
              children:
                "Flexi boarders confirm each morning; set the nights they usually board.",
            }),
          r.jsx("div", {
            className: "week-edit",
            children: vt.map((I) =>
              r.jsxs(
                "label",
                {
                  className: "field",
                  children: [
                    r.jsx("span", {
                      className: "field-label",
                      children: Zr[I],
                    }),
                    r.jsx(Hm, {
                      id: `journey-${I}`,
                      value: h.journey[I],
                      onChange: (E) =>
                        v((U) => ({ ...U, journey: { ...U.journey, [I]: E } })),
                    }),
                  ],
                },
                I,
              ),
            ),
          }),
          r.jsxs("label", {
            className: "field",
            children: [
              r.jsx("span", {
                className: "field-label",
                children: "Notes for staff (nothing medical or pastoral)",
              }),
              r.jsx("textarea", {
                id: "pupil-notes",
                rows: 3,
                value: h.notes,
                onChange: (I) => L("notes", I.target.value),
              }),
            ],
          }),
          r.jsx(DietField, { value: h, set: L }),
          r.jsx(WelfareField, { value: h, set: L }),
          !T && r.jsx(PupilPeople, { pupil: i }),
          !T && r.jsx(DietView, { pupil: i }),
          !T && r.jsx(PupilHistory, { pupil: i }),
          !T && r.jsx(SarButton, { kind: "pupil", subject: i }),
          w && r.jsx("p", { className: "error", role: "alert", children: w }),
        ],
      });
}
function rd({ pupil: i }) {
  const { data: o } = ge(),
    u = Je(new Date());
  return r.jsxs(r.Fragment, {
    children: [
      r.jsx(Km, { pupil: i }),
      r.jsxs("h3", {
        className: "sub-title",
        children: [
          "Registers, ",
          u === Ve(new Date()) ? "today" : "last school day",
        ],
      }),
      r.jsx("dl", {
        className: "week",
        children: ["am", "pm"].map((c) =>
          r.jsxs(
            "div",
            {
              children: [
                r.jsx("dt", { children: xt[c] }),
                r.jsx("dd", {
                  children: r.jsx(Qa, {
                    data: o,
                    pupilId: i.id,
                    date: u,
                    session: c,
                  }),
                }),
              ],
            },
            c,
          ),
        ),
      }),
    ],
  });
}
function Km({ pupil: i }) {
  const { data: o } = ge(),
    u = W.useMemo(
      () =>
        _d(
          o,
          {
            from: o.settings.termStart,
            to: Je(new Date()),
            departmentId: "all",
          },
          [i],
        )[0],
      [o, i],
    );
  if (!u || !u.possible) return null;
  const c = ct(u.attended, u.possible),
    f = c < o.settings.persistentBelow;
  return r.jsxs("div", {
    className: `term-figure ${f ? "low" : ""}`,
    children: [
      r.jsxs("span", {
        className: "tile-figure",
        children: [c.toFixed(1), "%"],
      }),
      r.jsxs("span", {
        className: "muted small-text",
        children: [
          "attendance this term · ",
          u.authorised,
          " authorised and ",
          u.unauthorised,
          " unauthorised absent sessions · late ",
          u.late,
          " time",
          u.late === 1 ? "" : "s",
        ],
      }),
    ],
  });
}
function Gm({ data: i, pupil: o }) {
  return r.jsx("dl", {
    className: "week",
    children: vt.map((u) =>
      r.jsxs(
        "div",
        {
          children: [
            r.jsx("dt", { children: Zr[u] }),
            r.jsx("dd", { children: r.jsx(Td, { data: i, id: o.journey[u] }) }),
          ],
        },
        u,
      ),
    ),
  });
}
/* ===== Adding and editing activity groups (added December 2026) =====
   Registration groups follow the year groups and come from the rollover, so only activity
   groups (clubs, teams, ensembles) are added here. */
function canAddGroups(can, user) {
  return can("editPupils") || user.roles.includes("leader");
}
function canEditGroup(can, user, g) {
  return g.kind === "activity" && (canAddGroups(can, user) || g.tutorIds.includes(user.id));
}
function GroupEditor({ group: g, onClose: close }) {
  const { data: d, update, user, can, toast } = ge();
  const isNew = !g;
  const [name, setName] = W.useState(g?.name ?? "");
  const [leaders, setLeaders] = W.useState(g?.tutorIds ?? []);
  const [pupils, setPupils] = W.useState(g?.pupilIds ?? []);
  const [q, setQ] = W.useState("");
  const [err, setErr] = W.useState("");
  /* Year sections open when the group already has some of that year in it, and stay as the person leaves them */
  const [openYears, setOpenYears] = W.useState(() => {
    const has = new Set((g?.pupilIds ?? []).map((id) => d.pupils.find((p) => p.id === id)?.year).filter(Boolean));
    return new Set([...has]);
  });
  const toggleYear = (y) => setOpenYears((x) => {
    const n = new Set(x);
    n.has(y) ? n.delete(y) : n.add(y);
    return n;
  });
  const staff = activeStaff(d)
    .filter((s) => s.roles.some((rl) => ["teacher", "boarding", "leader"].includes(rl)))
    .sort((a, b) => a.lastName.localeCompare(b.lastName));
  const t = q.trim().toLowerCase();
  const matches = (p) => !t || ae(p).toLowerCase().includes(t) || `${p.lastName} ${p.firstName}`.toLowerCase().includes(t);
  const chosen = pupils.map((id) => d.pupils.find((p) => p.id === id)).filter(Boolean);
  const chosenSet = new Set(pupils);
  const flip = (id) => setPupils((x) => (x.includes(id) ? x.filter((y) => y !== id) : [...x, id]));
  const setYearTo = (ids, on) => setPupils((x) => (on ? [...new Set([...x, ...ids])] : x.filter((y) => !ids.includes(y))));
  const byYear = [...Pt, ...Ht].map((y) => [y, d.pupils.filter((p) => p.year === y).sort(byPupilName)]).filter(([, l]) => l.length);
  const save = () => {
    const clean = name.trim();
    if (!clean) return setErr("Give the group a name.");
    if (d.groups.some((x) => x.id !== g?.id && x.name.toLowerCase() === clean.toLowerCase())) return setErr("There's already a group with that name.");
    const years = [...new Set(chosen.map((p) => p.year))];
    const dept = years.length && years.every((y) => Pt.includes(y)) ? "junior" : years.length && years.every((y) => Ht.includes(y)) ? "senior" : null;
    const rec = { ...(g ?? { id: `grp-${Date.now().toString(36)}`, kind: "activity" }), name: clean, tutorIds: leaders, pupilIds: pupils, departmentId: dept };
    update((x) => ({
      ...x,
      groups: isNew ? [...x.groups, rec] : x.groups.map((y) => (y.id === rec.id ? rec : y)),
      peopleLog: [...(x.peopleLog ?? []), { at: new Date().toISOString().slice(0, 19), by: user.id, field: isNew ? "Group added" : "Group changed", from: "", to: clean }],
    }));
    toast(isNew ? `Added ${clean}` : `Saved ${clean}`);
    close();
  };
  const remove = () => {
    update((x) => ({
      ...x,
      groups: x.groups.filter((y) => y.id !== g.id),
      peopleLog: [...(x.peopleLog ?? []), { at: new Date().toISOString().slice(0, 19), by: user.id, field: "Group removed", from: g.name, to: "" }],
    }));
    toast(`Removed ${g.name}. Pupils stay on the roll.`);
    close();
  };
  return r.jsxs(Qt, {
    title: isNew ? "Add a group" : `Edit ${g.name}`,
    onClose: close,
    footer: r.jsxs(r.Fragment, {
      children: [
        !isNew && canAddGroups(can, user) && r.jsx(gl, { label: "Remove group", confirmLabel: "Yes, remove it", onConfirm: remove, danger: !0 }),
        r.jsx("span", { className: "spacer" }),
        r.jsx("button", { type: "button", className: "btn ghost", onClick: close, children: "Cancel" }),
        r.jsx("button", { type: "button", className: "btn primary", onClick: save, children: isNew ? "Add group" : "Save changes" }),
      ],
    }),
    children: [
      r.jsx("p", { className: "muted small-text", children: "For clubs, teams, ensembles and anything else that mixes pupils. Use a group to add pupils to an event in one go." }),
      r.jsxs("label", {
        className: "field",
        children: [r.jsx("span", { className: "field-label", children: "Name" }), r.jsx("input", { id: "group-name", value: name, placeholder: "For example U14 Rugby or Debating Society", onChange: (e) => setName(e.target.value) })],
      }),
      r.jsx("h3", { className: "sub-title", children: `Led by (${leaders.length})` }),
      r.jsx("div", {
        className: "check-grid",
        children: staff.map((s) =>
          r.jsxs(
            "label",
            {
              className: "check",
              children: [
                r.jsx("input", { type: "checkbox", checked: leaders.includes(s.id), onChange: () => setLeaders((x) => (x.includes(s.id) ? x.filter((y) => y !== s.id) : [...x, s.id])) }),
                r.jsx("span", { children: `${s.title} ${s.lastName}` }),
              ],
            },
            s.id,
          ),
        ),
      }),
      r.jsx("h3", { className: "sub-title", children: `Pupils (${pupils.length})` }),
      r.jsxs("label", {
        className: "field",
        children: [r.jsx("span", { className: "field-label", children: "Find a name" }), r.jsx("input", { id: "group-filter", type: "search", value: q, autoComplete: "off", placeholder: "Filters the lists below", onChange: (e) => setQ(e.target.value) })],
      }),
      r.jsx("div", {
        className: "year-picks",
        children: byYear.map(([y, list]) => {
          const shown = list.filter(matches);
          if (t && !shown.length) return null;
          const ids = list.map((p) => p.id);
          const n = ids.filter((id) => chosenSet.has(id)).length;
          const open = !!t || openYears.has(y);
          return r.jsxs(
            "div",
            {
              className: `year-pick ${open ? "open" : ""}`,
              children: [
                r.jsxs("button", {
                  type: "button",
                  className: "year-pick-head",
                  "aria-expanded": open,
                  onClick: () => toggleYear(y),
                  children: [
                    r.jsx("span", { className: "year-pick-name", children: y }),
                    r.jsx("span", { className: `year-pick-count ${n ? "some" : ""}`, children: n === ids.length ? `All ${n}` : `${n} of ${ids.length}` }),
                  ],
                }),
                open && r.jsxs(r.Fragment, { children: [
                !t && r.jsxs("div", {
                  className: "year-pick-tools",
                  children: [
                    r.jsx("button", { type: "button", className: "btn small", disabled: n === ids.length, onClick: () => setYearTo(ids, !0), children: `All of ${y}` }),
                    r.jsx("button", { type: "button", className: "btn small ghost", disabled: n === 0, onClick: () => setYearTo(ids, !1), children: "None" }),
                  ],
                }),
                r.jsx("div", {
                  className: "check-grid",
                  children: shown.map((p) =>
                    r.jsxs(
                      "label",
                      {
                        className: "check",
                        children: [r.jsx("input", { type: "checkbox", checked: chosenSet.has(p.id), onChange: () => flip(p.id) }), r.jsx("span", { children: `${p.firstName} ${p.lastName}` })],
                      },
                      p.id,
                    ),
                  ),
                }),
                ] }),
              ],
            },
            y,
          );
        }),
      }),
      chosen.length > 1 && r.jsx("span", { children: r.jsx("button", { type: "button", className: "btn small ghost", onClick: () => setPupils([]), children: "Remove all pupils" }) }),
      err && r.jsx("p", { className: "error", role: "alert", children: err }),
    ],
  });
}
function Ym() {
  const { data: i, can: __can, user: __user } = ge(),
    [o, u] = W.useState(null),
    [__editing, __setEditing] = W.useState(null),
    c = i.groups.find((m) => m.id === o) ?? null,
    f = [...Pt, ...Ht],
    p = (m) => {
      const h = Ea(i, m),
        v = h.filter((w) => w.boarding !== "none").length;
      return r.jsxs(
        "button",
        {
          type: "button",
          className: "group-card",
          onClick: () => u(m.id),
          children: [
            r.jsx("span", { className: "group-name", children: m.name }),
            r.jsx("span", {
              className: "group-count mono",
              children: h.length,
            }),
            m.kind === "activity" &&
              r.jsx("span", {
                className: "group-tutor muted",
                children: td(i, m) || "No leader set",
              }),
            r.jsx("span", {
              className: "group-meta",
              children:
                v > 0 ? `${v} boarder${v === 1 ? "" : "s"}` : "All day pupils",
            }),
          ],
        },
        m.id,
      );
    };
  return r.jsxs("div", {
    className: "stack",
    children: [
      r.jsx(jt, {
        title: "Groups",
        summary:
          "Registration groups take the morning and afternoon registers. Activity groups can mix pupils from both schools.",
        actions: canAddGroups(__can, __user) && r.jsx("button", { type: "button", className: "btn primary", onClick: () => __setEditing("new"), children: "Add a group" }),
      }),
      i.departments.map((m) =>
        r.jsxs(
          "section",
          {
            className: "stack-tight",
            children: [
              r.jsx("h2", { className: "section-title", children: m.name }),
              r.jsx("div", {
                className: "group-grid",
                children: i.groups
                  .filter(
                    (h) => h.kind === "registration" && h.departmentId === m.id,
                  )
                  .sort(
                    (h, v) =>
                      f.indexOf(h.name) - f.indexOf(v.name) ||
                      h.name.localeCompare(v.name),
                  )
                  .map(p),
              }),
            ],
          },
          m.id,
        ),
      ),
      r.jsxs("section", {
        className: "stack-tight",
        children: [
          r.jsx("h2", { className: "section-title", children: "Activities" }),
          r.jsx("div", {
            className: "group-grid",
            children: i.groups.filter((m) => m.kind === "activity").map(p),
          }),
          r.jsx("p", { className: "muted small-text", children: "Registration groups follow the year groups and move up at the end-of-year rollover, so they aren't added here." }),
        ],
      }),
      __editing && r.jsx(GroupEditor, { group: __editing === "new" ? null : __editing, onClose: () => __setEditing(null) }),
      c &&
        !__editing &&
        r.jsxs(Qt, {
          title: c.name,
          onClose: () => u(null),
          footer: canEditGroup(__can, __user, c) && r.jsxs(r.Fragment, { children: [r.jsx("span", { className: "spacer" }), r.jsx("button", { type: "button", className: "btn primary", onClick: () => (__setEditing(c), u(null)), children: "Edit group" })] }),
          children: [
            r.jsxs("p", {
              className: "muted",
              children: [
                c.kind === "activity" && `${td(i, c) || "No leader set"} · `,
                Ea(i, c).length,
                " pupils",
              ],
            }),
            r.jsx("ul", {
              className: "roster",
              children: Ea(i, c).map((m) =>
                r.jsxs(
                  "li",
                  {
                    children: [
                      r.jsx(rt, { name: ae(m), small: !0 }),
                      r.jsxs("span", {
                        className: "roster-name",
                        children: [m.firstName, " ", m.lastName],
                      }),
                      c.kind === "activity" &&
                        r.jsx("span", {
                          className: "mono muted",
                          children: m.year,
                        }),
                      r.jsx(Yr, { type: m.boarding }),
                    ],
                  },
                  m.id,
                ),
              ),
            }),
          ],
        }),
    ],
  });
}
function Jm() {
  const { data: i } = ge();
  return r.jsxs("div", {
    className: "stack",
    children: [
      r.jsx(jt, {
        title: "Staff",
        summary: "Each person's roles decide what they can see and change.",
      }),
      r.jsx("div", {
        className: "table-wrap",
        children: r.jsxs("table", {
          className: "table",
          children: [
            r.jsx("thead", {
              children: r.jsxs("tr", {
                children: [
                  r.jsx("th", { scope: "col", children: "Name" }),
                  r.jsx("th", {
                    scope: "col",
                    className: "hide-sm",
                    children: "Job",
                  }),
                  r.jsx("th", { scope: "col", children: "Roles" }),
                  r.jsx("th", {
                    scope: "col",
                    className: "hide-sm",
                    children: "Activities",
                  }),
                ],
              }),
            }),
            r.jsx("tbody", {
              children: i.staff.map((o) =>
                r.jsxs(
                  "tr",
                  {
                    children: [
                      r.jsx("td", {
                        children: r.jsxs("span", {
                          className: "row-static",
                          children: [
                            r.jsx(rt, {
                              name: `${o.firstName} ${o.lastName}`,
                              small: !0,
                            }),
                            r.jsxs("span", {
                              children: [
                                r.jsxs("span", {
                                  className: "strong",
                                  children: [
                                    o.title,
                                    " ",
                                    o.firstName,
                                    " ",
                                    o.lastName,
                                  ],
                                }),
                                r.jsx("span", {
                                  className: "block muted small-text",
                                  children: o.email,
                                }),
                              ],
                            }),
                          ],
                        }),
                      }),
                      r.jsx("td", {
                        className: "hide-sm",
                        children: o.jobTitle,
                      }),
                      r.jsx("td", {
                        children: r.jsx("span", {
                          className: "pills",
                          children: o.roles.map((u) =>
                            r.jsx(
                              "span",
                              { className: `pill role-${u}`, children: Ma[u] },
                              u,
                            ),
                          ),
                        }),
                      }),
                      r.jsx("td", {
                        className: "hide-sm",
                        children:
                          i.groups
                            .filter((u) => u.tutorIds.includes(o.id))
                            .map((u) => u.name)
                            .join(", ") ||
                          r.jsx("span", {
                            className: "muted",
                            children: "None",
                          }),
                      }),
                    ],
                  },
                  o.id,
                ),
              ),
            }),
          ],
        }),
      }),
      r.jsx("p", {
        className: "muted small-text",
        children:
          "In the finished system, staff accounts come from the school's Google Workspace, and the IT team approves the app.",
      }),
    ],
  });
}
function Xm() {
  const { data: i, update: o, toast: u } = ge(),
    [c, f] = W.useState(""),
    [p, m] = W.useState("pickup"),
    [h, v] = W.useState(""),
    w = (C) =>
      i.pupils.filter((R) => vt.some((I) => R.journey[I] === C)).length,
    k = (C, R, I) => {
      o((E) => ({
        ...E,
        departments: E.departments.map((U) =>
          U.id === C ? { ...U, [R]: I } : U,
        ),
      }));
    },
    T = () => {
      const C = c.trim();
      if (!C) return;
      const R = Rt(C);
      if (i.transport.some((I) => I.id === R)) {
        u(`"${C}" is already an option`);
        return;
      }
      (o((I) => ({
        ...I,
        transport: [...I.transport, { id: R, label: C, kind: p }],
      })),
        f(""),
        u(`Added ${C}`));
    },
    O = (C, R) =>
      o((I) => ({
        ...I,
        transport: I.transport.map((E) =>
          E.id === C ? { ...E, label: R } : E,
        ),
      })),
    g = (C) =>
      o((R) => ({ ...R, transport: R.transport.filter((I) => I.id !== C) })),
    L = (C, R) =>
      o((I) => ({
        ...I,
        reasons: I.reasons.map((E) => (E.id === C ? { ...E, ...R } : E)),
      })),
    N = () => {
      const C = h.trim();
      if (!C) return;
      const R = Rt(C);
      if (i.reasons.some((I) => I.id === R)) {
        u(`"${C}" is already a reason`);
        return;
      }
      (o((I) => ({
        ...I,
        reasons: [
          ...I.reasons,
          { id: R, label: C, category: "authorised", check: !0, note: "" },
        ],
      })),
        v(""),
        u(`Added ${C}`));
    },
    b = ["pickup", "bus", "dropoff", "boarding", "absent"],
    x = Object.keys(fl),
    B = i.reasons.filter((C) => C.check).length;
  return r.jsxs("div", {
    className: "stack",
    children: [
      r.jsx(jt, { title: "Setup", summary: "Changes save as you make them." }),
      r.jsxs("section", {
        className: "card",
        children: [
          r.jsx("h2", {
            className: "section-title",
            children: "Register deadlines and follow-up",
          }),
          r.jsx("div", {
            className: "deadline-grid",
            children: i.departments.map((C) =>
              r.jsxs(
                "fieldset",
                {
                  className: "deadline",
                  children: [
                    r.jsx("legend", { children: C.name }),
                    r.jsxs("label", {
                      className: "field",
                      children: [
                        r.jsx("span", {
                          className: "field-label",
                          children: "Morning closes",
                        }),
                        r.jsx("input", {
                          id: `am-${C.id}`,
                          type: "time",
                          value: C.amDeadline,
                          onChange: (R) =>
                            k(C.id, "amDeadline", R.target.value),
                        }),
                      ],
                    }),
                    r.jsxs("label", {
                      className: "field",
                      children: [
                        r.jsx("span", {
                          className: "field-label",
                          children: "Afternoon closes",
                        }),
                        r.jsx("input", {
                          id: `pm-${C.id}`,
                          type: "time",
                          value: C.pmDeadline,
                          onChange: (R) =>
                            k(C.id, "pmDeadline", R.target.value),
                        }),
                      ],
                    }),
                  ],
                },
                C.id,
              ),
            ),
          }),
          r.jsxs("label", {
            className: "field escalate-field",
            children: [
              r.jsx("span", {
                className: "field-label",
                children: "If home has not been reached by",
              }),
              r.jsx("input", {
                id: "escalate-at",
                type: "time",
                value: i.settings.escalateAt,
                onChange: (C) =>
                  o((R) => ({
                    ...R,
                    settings: { ...R.settings, escalateAt: C.target.value },
                  })),
              }),
              r.jsx("span", {
                className: "muted small-text",
                children:
                  "the absence is flagged to the head of the pupil's school.",
              }),
            ],
          }),
          r.jsxs("label", {
            className: "field escalate-field",
            children: [
              r.jsx("span", {
                className: "field-label",
                children: "This term started on",
              }),
              r.jsx("input", {
                id: "term-start",
                type: "date",
                value: i.settings.termStart,
                onChange: (C) =>
                  C.target.value &&
                  o((R) => ({
                    ...R,
                    settings: { ...R.settings, termStart: C.target.value },
                  })),
              }),
              r.jsxs("span", {
                className: "muted small-text",
                children: [
                  "Holidays left out of attendance: ",
                  i.settings.holidays.map((C) => C.name).join(", ") || "none",
                  ".",
                ],
              }),
            ],
          }),
          r.jsxs("label", {
            className: "field escalate-field",
            children: [
              r.jsx("span", {
                className: "field-label",
                children: "Persistent absence: attendance below (%)",
              }),
              r.jsx("input", {
                id: "persistent-below",
                type: "number",
                min: 50,
                max: 100,
                value: i.settings.persistentBelow,
                onChange: (C) =>
                  o((R) => ({
                    ...R,
                    settings: {
                      ...R.settings,
                      persistentBelow: Number(C.target.value) || 90,
                    },
                  })),
              }),
            ],
          }),
          r.jsxs("label", {
            className: "field escalate-field",
            children: [
              r.jsx("span", {
                className: "field-label",
                children: "Evening roll call in the castle, usually at",
              }),
              r.jsx("input", {
                id: "rollcall-at",
                type: "time",
                value: i.settings.rollCallAt,
                onChange: (C) =>
                  o((R) => ({
                    ...R,
                    settings: { ...R.settings, rollCallAt: C.target.value },
                  })),
              }),
            ],
          }),
        ],
      }),
      r.jsxs("section", {
        className: "card",
        children: [
          r.jsx("h2", {
            className: "section-title",
            children: "Journey home options",
          }),
          r.jsx("p", {
            className: "muted small-text",
            children:
              "Each option produces its own home-time list. An option in use can be renamed but not removed.",
          }),
          r.jsx("div", {
            className: "option-columns",
            children: b.map((C) =>
              r.jsxs(
                "div",
                {
                  className: "option-group",
                  children: [
                    r.jsx("h3", { className: "sub-title", children: In[C] }),
                    r.jsx("ul", {
                      className: "option-list",
                      children: i.transport
                        .filter((R) => R.kind === C)
                        .map((R) => {
                          const I = w(R.id),
                            E = C === "boarding" || C === "absent";
                          return r.jsxs(
                            "li",
                            {
                              children: [
                                r.jsx("input", {
                                  id: `opt-${R.id}`,
                                  "aria-label": `Name of ${R.label}`,
                                  value: R.label,
                                  disabled: E,
                                  onChange: (U) => O(R.id, U.target.value),
                                }),
                                r.jsx("span", {
                                  className: "muted small-text mono",
                                  title:
                                    "Pupils using this in their usual week",
                                  children: I,
                                }),
                                !E &&
                                  r.jsx("button", {
                                    type: "button",
                                    className: "btn ghost small",
                                    disabled: I > 0,
                                    onClick: () => g(R.id),
                                    title:
                                      I > 0 ? "In use by pupils" : "Remove",
                                    children: "Remove",
                                  }),
                              ],
                            },
                            R.id,
                          );
                        }),
                    }),
                  ],
                },
                C,
              ),
            ),
          }),
          r.jsxs("form", {
            className: "inline-form",
            onSubmit: (C) => {
              (C.preventDefault(), T());
            },
            children: [
              r.jsxs("label", {
                className: "field grow",
                children: [
                  r.jsx("span", {
                    className: "field-label",
                    children: "New option",
                  }),
                  r.jsx("input", {
                    id: "new-option",
                    value: c,
                    placeholder: "For example Bus - West",
                    onChange: (C) => f(C.target.value),
                  }),
                ],
              }),
              r.jsxs("label", {
                className: "field",
                children: [
                  r.jsx("span", { className: "field-label", children: "Type" }),
                  r.jsx("select", {
                    id: "new-option-kind",
                    value: p,
                    onChange: (C) => m(C.target.value),
                    children: ["pickup", "bus", "dropoff"].map((C) =>
                      r.jsx("option", { value: C, children: In[C] }, C),
                    ),
                  }),
                ],
              }),
              r.jsx("button", {
                type: "submit",
                className: "btn primary",
                children: "Add option",
              }),
            ],
          }),
        ],
      }),
      r.jsxs("section", {
        className: "card",
        children: [
          r.jsxs("div", {
            className: "card-head",
            children: [
              r.jsx("h2", {
                className: "section-title",
                children: "Absence reasons",
              }),
              B > 0 &&
                r.jsxs("span", {
                  className: "pill warn",
                  children: [B, " to confirm"],
                }),
            ],
          }),
          r.jsx("p", {
            className: "muted small-text",
            children:
              'Each reason counts in one Scottish attendance category. Untick "To confirm" once the office has agreed it.',
          }),
          r.jsx("div", {
            className: "table-wrap",
            children: r.jsxs("table", {
              className: "table compact",
              children: [
                r.jsx("thead", {
                  children: r.jsxs("tr", {
                    children: [
                      r.jsx("th", { scope: "col", children: "Reason" }),
                      r.jsx("th", { scope: "col", children: "Counts as" }),
                      r.jsx("th", { scope: "col", children: "To confirm" }),
                      r.jsx("th", {
                        scope: "col",
                        className: "hide-sm",
                        children: "Note",
                      }),
                    ],
                  }),
                }),
                r.jsx("tbody", {
                  children: i.reasons.map((C) =>
                    r.jsxs(
                      "tr",
                      {
                        className: C.check ? "flag-row" : void 0,
                        children: [
                          r.jsx("td", {
                            className: "strong",
                            children: C.label,
                          }),
                          r.jsx("td", {
                            children: r.jsx("select", {
                              id: `cat-${C.id}`,
                              "aria-label": `Category for ${C.label}`,
                              value: C.category,
                              onChange: (R) =>
                                L(C.id, { category: R.target.value }),
                              children: x.map((R) =>
                                r.jsx(
                                  "option",
                                  { value: R, children: fl[R] },
                                  R,
                                ),
                              ),
                            }),
                          }),
                          r.jsx("td", {
                            children: r.jsx("input", {
                              id: `check-${C.id}`,
                              type: "checkbox",
                              "aria-label": `${C.label} still to confirm`,
                              checked: C.check,
                              onChange: (R) =>
                                L(C.id, { check: R.target.checked }),
                            }),
                          }),
                          r.jsx("td", {
                            className: "hide-sm muted small-text",
                            children: C.note,
                          }),
                        ],
                      },
                      C.id,
                    ),
                  ),
                }),
              ],
            }),
          }),
          r.jsxs("form", {
            className: "inline-form",
            onSubmit: (C) => {
              (C.preventDefault(), N());
            },
            children: [
              r.jsxs("label", {
                className: "field grow",
                children: [
                  r.jsx("span", {
                    className: "field-label",
                    children: "New reason",
                  }),
                  r.jsx("input", {
                    id: "new-reason",
                    value: h,
                    placeholder: "For example Interview",
                    onChange: (C) => v(C.target.value),
                  }),
                ],
              }),
              r.jsx("button", {
                type: "submit",
                className: "btn primary",
                children: "Add reason",
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
const Zm = `first_name,last_name,year,group,boarding,mon,tue,wed,thu,fri,notes
Morven,Strachan,P4,P4,,Bus - North,Bus - North,PU 5pm,Bus - North,Bus - North,
Lachlan,Birnie,S2,S2,flexi,Boarding,Bus - Deeside,Boarding,Bus - Deeside,Bus - Deeside,Plays bagpipes`;
function qm() {
  const { data: i, update: o, replace: u, toast: c } = ge(),
    [f, p] = W.useState(""),
    [m, h] = W.useState(null),
    v = W.useMemo(() => em(i), [i]),
    w = (g) => {
      (p(g), h(g.trim() ? tm(g, i) : null));
    },
    k = (g) => {
      if (!g) return;
      const L = new FileReader();
      ((L.onload = () => w(String(L.result ?? ""))), L.readAsText(g));
    },
    T = () => {
      m &&
        (o((g) => ({
          ...g,
          pupils: m.pupils,
          groups: [...g.groups, ...m.newGroups],
        })),
        c(`Imported: ${m.added} added, ${m.updated} updated`),
        h(null),
        p(""));
    },
    O = async () => {
      try {
        (await navigator.clipboard.writeText(v), c("Copied the pupil list"));
      } catch {
        const g = document.getElementById("export-text");
        (g == null || g.focus(),
          g == null || g.select(),
          c("Press Ctrl+C or Cmd+C to copy the selected text"));
      }
    };
  return r.jsxs("div", {
    className: "stack",
    children: [
      r.jsx(jt, {
        title: "Import and export",
        summary:
          "Bring a pupil list in from a spreadsheet, or take it out to Google Sheets.",
      }),
      r.jsxs("section", {
        className: "card",
        children: [
          r.jsx("h2", {
            className: "section-title",
            children: "Import pupils",
          }),
          r.jsxs("p", {
            className: "muted small-text",
            children: [
              "Save the spreadsheet as CSV with these columns: ",
              r.jsx("span", {
                className: "mono",
                children:
                  "first_name, last_name, year, group, boarding, mon to fri, notes",
              }),
              ". Pupils already on the roll (same name and year) are updated; everyone else is added.",
            ],
          }),
          r.jsxs("div", {
            className: "import-row",
            children: [
              r.jsxs("label", {
                className: "btn",
                children: [
                  "Choose CSV file",
                  r.jsx("input", {
                    id: "import-file",
                    type: "file",
                    accept: ".csv,text/csv",
                    className: "visually-hidden",
                    onChange: (g) => {
                      var L;
                      return k((L = g.target.files) == null ? void 0 : L[0]);
                    },
                  }),
                ],
              }),
              r.jsx("button", {
                type: "button",
                className: "btn ghost",
                onClick: () => w(Zm),
                children: "Try a sample",
              }),
            ],
          }),
          r.jsxs("label", {
            className: "field",
            children: [
              r.jsx("span", {
                className: "field-label",
                children: "Or paste CSV",
              }),
              r.jsx("textarea", {
                id: "import-text",
                rows: 5,
                className: "mono",
                value: f,
                onChange: (g) => w(g.target.value),
              }),
            ],
          }),
          m &&
            r.jsxs("div", {
              className: "preview",
              "aria-live": "polite",
              children: [
                r.jsxs("p", {
                  children: [
                    r.jsx("strong", { children: m.added }),
                    " to add, ",
                    r.jsx("strong", { children: m.updated }),
                    " to update",
                    m.newGroups.length > 0 &&
                      r.jsxs(r.Fragment, {
                        children: [
                          ", and new groups: ",
                          m.newGroups.map((g) => g.name).join(", "),
                        ],
                      }),
                    ".",
                  ],
                }),
                m.errors.length > 0 &&
                  r.jsxs("div", {
                    className: "error-list",
                    children: [
                      r.jsx("p", {
                        className: "strong",
                        children: "These rows will be skipped:",
                      }),
                      r.jsx("ul", {
                        children: m.errors.map((g) =>
                          r.jsx("li", { children: g }, g),
                        ),
                      }),
                    ],
                  }),
                r.jsxs("button", {
                  type: "button",
                  className: "btn primary",
                  disabled: m.added + m.updated === 0,
                  onClick: T,
                  children: [
                    "Import ",
                    m.added + m.updated,
                    " pupil",
                    m.added + m.updated === 1 ? "" : "s",
                  ],
                }),
              ],
            }),
        ],
      }),
      r.jsxs("section", {
        className: "card",
        children: [
          r.jsxs("div", {
            className: "card-head",
            children: [
              r.jsx("h2", {
                className: "section-title",
                children: "Export pupils",
              }),
              r.jsx("button", {
                type: "button",
                className: "btn",
                onClick: O,
                children: "Copy CSV",
              }),
            ],
          }),
          r.jsx("p", {
            className: "muted small-text",
            children:
              "Copy and paste into Google Sheets; it splits into columns automatically.",
          }),
          r.jsx("textarea", {
            id: "export-text",
            rows: 8,
            className: "mono",
            readOnly: !0,
            value: v,
          }),
        ],
      }),
      r.jsxs("section", {
        className: "card",
        children: [
          r.jsx("h2", { className: "section-title", children: "Demo data" }),
          r.jsx("p", {
            className: "muted small-text",
            children:
              "Put the invented school back as it started, undoing every change made in this browser.",
          }),
          r.jsx(gl, {
            label: "Reset demo data",
            confirmLabel: "Yes, reset everything",
            danger: !0,
            onConfirm: () => {
              (u($a()), c("Demo data reset"));
            },
          }),
        ],
      }),
    ],
  });
}
function eh(i, o) {
  const u = i.staff.find((c) => c.id === o);
  return u ? `${u.title} ${u.lastName}` : "";
}
function th() {
  const { data: i, can: o } = ge(),
    [u, c] = W.useState(() => Je(new Date())),
    [f, p] = W.useState(null),
    [m, h] = W.useState(!1),
    v = o("office"),
    w = i.events
      .filter((N) => N.date === u)
      .sort((N, b) => N.start.localeCompare(b.start)),
    k = W.useMemo(() => vm(i, u), [i, u]),
    T = W.useMemo(() => xm(i, u), [i, u]),
    O = (N) => {
      var b;
      return (
        ((b = i.transport.find((x) => x.id === N)) == null
          ? void 0
          : b.label) ?? "Not set"
      );
    },
    g = ["pickup", "bus", "dropoff", "boarding", "absent"],
    L = g.map((N) => ({
      k: N,
      n: k.filter((b) => b.kind === N).reduce((b, x) => b + x.pupils.length, 0),
    }));
  return r.jsxs("div", {
    className: "stack",
    children: [
      r.jsx(jt, {
        title: "Day sheet",
        summary: `${Ot(u)}. What is on, and how everyone gets home.`,
        actions: r.jsxs("label", {
          className: "field date-field",
          children: [
            r.jsx("span", { className: "field-label", children: "Day" }),
            r.jsx("input", {
              id: "sheet-date",
              type: "date",
              value: u,
              onChange: (N) => N.target.value && c(N.target.value),
            }),
          ],
        }),
      }),
      r.jsxs("section", {
        className: "card",
        children: [
          r.jsxs("div", {
            className: "card-head",
            children: [
              r.jsx("h2", { className: "section-title", children: "Events" }),
              v &&
                r.jsx("button", {
                  type: "button",
                  className: "btn primary",
                  onClick: () => p("new"),
                  children: "Add event",
                }),
            ],
          }),
          w.length === 0
            ? r.jsx("p", {
                className: "empty-note",
                children: "Nothing on this day.",
              })
            : r.jsx("ul", {
                className: "event-list",
                children: w.map((N) => {
                  const b = Va(N);
                  return r.jsx(
                    "li",
                    {
                      children: r.jsxs("button", {
                        type: "button",
                        className: "event-row",
                        onClick: () => v && p(N),
                        disabled: !v,
                        children: [
                          r.jsxs("span", {
                            className: "event-time mono",
                            children: [
                              N.start,
                              N.end &&
                                r.jsxs("span", {
                                  className: "muted",
                                  children: ["–", N.end],
                                }),
                            ],
                          }),
                          r.jsxs("span", {
                            className: "event-main",
                            children: [
                              r.jsx("span", {
                                className: "strong",
                                children: N.title,
                              }),
                              r.jsxs("span", {
                                className: "muted small-text",
                                children: [
                                  dl[N.kind].label,
                                  " · ",
                                  N.pupilIds.length,
                                  " pupil",
                                  N.pupilIds.length === 1 ? "" : "s",
                                  N.offSite
                                    ? ` · off site, ${b.map((x) => xt[x].toLowerCase()).join(" and ")} register${b.length > 1 ? "s" : ""} filled in`
                                    : " · in school",
                                  N.collectedFromEvent &&
                                    " · collected from the event",
                                ],
                              }),
                            ],
                          }),
                          r.jsx("span", {
                            className: `pill ${N.offSite ? "event off-site" : "event"}`,
                            children: N.offSite ? "Off site" : "In school",
                          }),
                        ],
                      }),
                    },
                    N.id,
                  );
                }),
              }),
        ],
      }),
      r.jsxs("section", {
        className: "stack-tight",
        children: [
          r.jsxs("div", {
            className: "card-head",
            children: [
              r.jsx("h2", {
                className: "section-title",
                children: "Home time",
              }),
              v &&
                r.jsx("button", {
                  type: "button",
                  className: "btn",
                  onClick: () => h(!0),
                  children: "Change a journey",
                }),
            ],
          }),
          r.jsx("div", {
            className: "home-totals",
            children: L.map(({ k: N, n: b }) =>
              r.jsxs(
                "span",
                {
                  className: `journey journey-${N}`,
                  children: [In[N], " ", r.jsx("strong", { children: b })],
                },
                N,
              ),
            ),
          }),
          r.jsx("p", {
            className: "muted small-text",
            children:
              "Built from today's registers. Buses keep their own registration; these lists are for information.",
          }),
          g.map((N) => {
            const b = k.filter((x) => x.kind === N && x.pupils.length > 0);
            return b.length
              ? r.jsxs(
                  "div",
                  {
                    className: "stack-tight",
                    children: [
                      r.jsx("h3", { className: "sub-title", children: In[N] }),
                      r.jsx("div", {
                        className: "home-grid",
                        children: b.map((x) =>
                          r.jsx(
                            nh,
                            { title: x.label, kind: x.kind, entries: x.pupils },
                            x.optionId,
                          ),
                        ),
                      }),
                    ],
                  },
                  N,
                )
              : null;
          }),
        ],
      }),
      r.jsxs("section", {
        className: "card",
        children: [
          r.jsxs("div", {
            className: "card-head",
            children: [
              r.jsx("h2", {
                className: "section-title",
                children: "Changed from usual",
              }),
              r.jsx("span", { className: "muted", children: T.length }),
            ],
          }),
          T.length === 0
            ? r.jsx("p", {
                className: "empty-note",
                children: "Everyone is going home the usual way.",
              })
            : r.jsx("div", {
                className: "table-wrap",
                children: r.jsxs("table", {
                  className: "table compact",
                  children: [
                    r.jsx("thead", {
                      children: r.jsxs("tr", {
                        children: [
                          r.jsx("th", { scope: "col", children: "Pupil" }),
                          r.jsx("th", { scope: "col", children: "Usually" }),
                          r.jsx("th", { scope: "col", children: "Today" }),
                          r.jsx("th", {
                            scope: "col",
                            className: "hide-sm",
                            children: "Changed by",
                          }),
                        ],
                      }),
                    }),
                    r.jsx("tbody", {
                      children: T.map((N) =>
                        r.jsxs(
                          "tr",
                          {
                            children: [
                              r.jsxs("td", {
                                children: [
                                  r.jsx("span", {
                                    className: "strong",
                                    children: ae(N.pupil),
                                  }),
                                  " ",
                                  r.jsx("span", {
                                    className: "muted mono",
                                    children: N.pupil.year,
                                  }),
                                ],
                              }),
                              r.jsx("td", {
                                className: "muted",
                                children: O(N.from),
                              }),
                              r.jsx("td", {
                                className: "strong",
                                children: O(N.to),
                              }),
                              r.jsx("td", {
                                className: "hide-sm muted",
                                children: eh(i, N.by),
                              }),
                            ],
                          },
                          N.pupil.id,
                        ),
                      ),
                    }),
                  ],
                }),
              }),
        ],
      }),
      f &&
        r.jsx(lh, {
          event: f === "new" ? null : f,
          date: u,
          onClose: () => p(null),
        }),
      m && r.jsx(rh, { date: u, onClose: () => h(!1) }),
    ],
  });
}
function nh({ title: i, kind: o, entries: u }) {
  const { toast: c } = ge(),
    f = async () => {
      const p = [i, ...u.map((m) => `${ae(m.pupil)} (${m.pupil.year})`)].join(`
`);
      try {
        (await navigator.clipboard.writeText(p), c(`Copied the ${i} list`));
      } catch {
        c("Copying is not available here");
      }
    };
  return r.jsxs("section", {
    className: `home-card kind-${o}`,
    children: [
      r.jsxs("div", {
        className: "home-card-head",
        children: [
          r.jsx("span", {
            className: `journey journey-${o} strong`,
            children: i,
          }),
          r.jsx("span", { className: "home-count mono", children: u.length }),
        ],
      }),
      r.jsx("ul", {
        className: "home-names",
        children: u.map(({ pupil: p, changed: m }) =>
          r.jsxs(
            "li",
            {
              children: [
                r.jsxs("span", { children: [p.lastName, ", ", p.firstName] }),
                r.jsx("span", { className: "mono muted", children: p.year }),
                m &&
                  r.jsx("span", {
                    className: "pill warn tiny",
                    children: "Changed",
                  }),
              ],
            },
            p.id,
          ),
        ),
      }),
      r.jsx("button", {
        type: "button",
        className: "btn ghost small",
        onClick: f,
        children: "Copy list",
      }),
    ],
  });
}
function rh({ date: i, onClose: o }) {
  const { data: u, update: c, user: f, toast: p } = ge(),
    [m, h] = W.useState(""),
    v = u.pupils.find((g) => g.id === m),
    [w, k] = W.useState(""),
    T = v ? _t(u, v, i).id : "",
    O = () => {
      var g;
      !v ||
        !w ||
        (c((L) => ml(L, v.id, i, w, f.id, `${i}T${Ue(new Date())}:00`)),
        p(
          `${ae(v)}: ${(g = u.transport.find((L) => L.id === w)) == null ? void 0 : g.label} today`,
        ),
        o());
    };
  return r.jsxs(Qt, {
    title: "Change a journey home",
    onClose: o,
    footer: r.jsxs(r.Fragment, {
      children: [
        r.jsx("span", { className: "spacer" }),
        r.jsx("button", {
          type: "button",
          className: "btn ghost",
          onClick: o,
          children: "Cancel",
        }),
        r.jsxs("button", {
          type: "button",
          className: "btn primary",
          disabled: !v || !w,
          onClick: O,
          children: ["Save for ", Ot(i)],
        }),
      ],
    }),
    children: [
      r.jsx("p", {
        className: "muted small-text",
        children:
          "For when home gets in touch. The change applies to this day only.",
      }),
      r.jsx(wl, {
        value: m,
        onChange: (g) => {
          h(g);
          const L = u.pupils.find((N) => N.id === g);
          k(L ? _t(u, L, i).id : "");
        },
      }),
      v &&
        r.jsxs("label", {
          className: "field",
          children: [
            r.jsx("span", { className: "field-label", children: "Going home" }),
            r.jsx(Ed, {
              id: "change-journey",
              value: w || T,
              boarder: v.boarding !== "none",
              onChange: k,
            }),
          ],
        }),
    ],
  });
}
function sh(i, o) {
  return {
    id: "",
    title: "",
    kind: "fixture",
    date: i,
    start: "13:00",
    end: "16:00",
    offSite: !0,
    reasonId: "fixture",
    collectedFromEvent: !1,
    pupilIds: [],
    createdBy: o,
  };
}
function lh({ event: i, date: o, onClose: u }) {
  const { data: c, update: f, user: p, toast: m } = ge(),
    [h, v] = W.useState(() =>
      i ? { ...i, pupilIds: [...i.pupilIds] } : sh(o, p.id),
    ),
    [w, k] = W.useState(""),
    [T, O] = W.useState(""),
    g = (E, U) => v((se) => ({ ...se, [E]: U })),
    L = () => `${h.date}T${Ue(new Date())}:00`,
    N = (E) => {
      const U = dl[E];
      v((se) => ({
        ...se,
        kind: E,
        offSite: U.offSite,
        reasonId: U.reasonId,
        collectedFromEvent: U.offSite && se.collectedFromEvent,
      }));
    },
    b = (E) =>
      v((U) => ({ ...U, pupilIds: [...new Set([...U.pupilIds, ...E])] })),
    x = () => {
      const E = c.groups.find((U) => U.id === w);
      E &&
        (b(
          E.kind === "registration"
            ? c.pupils.filter((U) => U.groupId === E.id).map((U) => U.id)
            : E.pupilIds,
        ),
        k(""));
    },
    B = () => {
      if (!h.title.trim()) return O("Give the event a name.");
      if (!h.pupilIds.length) return O("Add at least one pupil.");
      if (h.end && h.end < h.start)
        return O("The end time must be after the start time.");
      const E = {
        ...h,
        title: h.title.trim(),
        id: h.id || `ev-${Date.now()}`,
        reasonId: h.offSite ? h.reasonId : null,
        collectedFromEvent: h.offSite && h.collectedFromEvent,
      };
      (f((U) => wd(U, E, p.id, L())),
        m(i ? `Saved ${E.title}` : `Added ${E.title}`),
        u());
    },
    C = () => {
      i && (f((E) => ym(E, i.id, p.id, L())), m(`Removed ${i.title}`), u());
    },
    R = Va(h),
    I = h.pupilIds
      .map((E) => c.pupils.find((U) => U.id === E))
      .filter((E) => !!E);
  return r.jsxs(Qt, {
    title: i ? i.title : "Add event",
    onClose: u,
    footer: r.jsxs(r.Fragment, {
      children: [
        i &&
          r.jsx(gl, {
            label: "Remove event",
            confirmLabel: "Yes, remove",
            onConfirm: C,
            danger: !0,
          }),
        r.jsx("span", { className: "spacer" }),
        r.jsx("button", {
          type: "button",
          className: "btn ghost",
          onClick: u,
          children: "Cancel",
        }),
        r.jsx("button", {
          type: "button",
          className: "btn primary",
          onClick: B,
          children: i ? "Save event" : "Add event",
        }),
      ],
    }),
    children: [
      r.jsxs("div", {
        className: "form-grid",
        children: [
          r.jsxs("label", {
            className: "field span-2",
            children: [
              r.jsx("span", { className: "field-label", children: "Name" }),
              r.jsx("input", {
                id: "event-title",
                value: h.title,
                placeholder: "For example Rugby v Kinloch (away)",
                onChange: (E) => g("title", E.target.value),
              }),
            ],
          }),
          r.jsxs("label", {
            className: "field",
            children: [
              r.jsx("span", { className: "field-label", children: "Type" }),
              r.jsx("select", {
                id: "event-kind",
                value: h.kind,
                onChange: (E) => N(E.target.value),
                children: Object.keys(dl).map((E) =>
                  r.jsx("option", { value: E, children: dl[E].label }, E),
                ),
              }),
            ],
          }),
          r.jsxs("label", {
            className: "field",
            children: [
              r.jsx("span", { className: "field-label", children: "Day" }),
              r.jsx("input", {
                id: "event-date",
                type: "date",
                value: h.date,
                onChange: (E) => E.target.value && g("date", E.target.value),
              }),
            ],
          }),
          r.jsxs("label", {
            className: "field",
            children: [
              r.jsx("span", {
                className: "field-label",
                children: h.offSite ? "Leaves at" : "Starts at",
              }),
              r.jsx("input", {
                id: "event-start",
                type: "time",
                value: h.start,
                onChange: (E) => g("start", E.target.value),
              }),
            ],
          }),
          r.jsxs("label", {
            className: "field",
            children: [
              r.jsx("span", {
                className: "field-label",
                children: h.offSite ? "Back at" : "Ends at",
              }),
              r.jsx("input", {
                id: "event-end",
                type: "time",
                value: h.end,
                onChange: (E) => g("end", E.target.value),
              }),
            ],
          }),
        ],
      }),
      r.jsxs("label", {
        className: "check",
        children: [
          r.jsx("input", {
            id: "event-offsite",
            type: "checkbox",
            checked: h.offSite,
            onChange: (E) => g("offSite", E.target.checked),
          }),
          r.jsx("span", { children: "Pupils leave school" }),
        ],
      }),
      h.offSite &&
        r.jsxs("div", {
          className: "call-form",
          children: [
            r.jsxs("label", {
              className: "field",
              children: [
                r.jsx("span", {
                  className: "field-label",
                  children: "Recorded on the register as",
                }),
                r.jsx("select", {
                  id: "event-reason",
                  value: h.reasonId ?? "",
                  onChange: (E) => g("reasonId", E.target.value || null),
                  children: c.reasons
                    .filter((E) => E.category === "attendance")
                    .map((E) =>
                      r.jsx("option", { value: E.id, children: E.label }, E.id),
                    ),
                }),
              ],
            }),
            r.jsx("p", {
              className: "muted small-text",
              children: R.length
                ? `Fills the ${R.map((E) => xt[E].toLowerCase()).join(" and ")} register${R.length > 1 ? "s" : ""} for these pupils, so teachers do not mark them absent.`
                : "Set the times to see which registers it fills.",
            }),
            r.jsxs("label", {
              className: "check",
              children: [
                r.jsx("input", {
                  id: "event-collected",
                  type: "checkbox",
                  checked: h.collectedFromEvent,
                  onChange: (E) => g("collectedFromEvent", E.target.checked),
                }),
                r.jsx("span", {
                  children:
                    "Pupils are collected from the event (journey home becomes PU Fixture/Event)",
                }),
              ],
            }),
          ],
        }),
      r.jsxs("h3", {
        className: "sub-title",
        children: ["Pupils (", I.length, ")"],
      }),
      r.jsxs("div", {
        className: "inline-form",
        children: [
          r.jsxs("label", {
            className: "field grow",
            children: [
              r.jsx("span", {
                className: "field-label",
                children: "Add a whole group",
              }),
              r.jsxs("select", {
                id: "event-group",
                value: w,
                onChange: (E) => k(E.target.value),
                children: [
                  r.jsx("option", { value: "", children: "Choose a group" }),
                  c.groups.map((E) =>
                    r.jsx("option", { value: E.id, children: E.name }, E.id),
                  ),
                ],
              }),
            ],
          }),
          r.jsx("button", {
            type: "button",
            className: "btn",
            disabled: !w,
            onClick: x,
            children: "Add group",
          }),
        ],
      }),
      r.jsx(wl, { value: "", onChange: (E) => E && b([E]) }),
      I.length > 0 &&
        r.jsx("ul", {
          className: "chip-list",
          children: I.map((E) =>
            r.jsxs(
              "li",
              {
                className: "chip",
                children: [
                  r.jsx(rt, { name: ae(E), small: !0 }),
                  r.jsxs("span", {
                    children: [
                      ae(E),
                      " ",
                      r.jsx("span", {
                        className: "muted mono",
                        children: E.year,
                      }),
                    ],
                  }),
                  r.jsx("button", {
                    type: "button",
                    className: "chip-remove",
                    "aria-label": `Remove ${ae(E)}`,
                    onClick: () =>
                      v((U) => ({
                        ...U,
                        pupilIds: U.pupilIds.filter((se) => se !== E.id),
                      })),
                    children: "×",
                  }),
                ],
              },
              E.id,
            ),
          ),
        }),
      T && r.jsx("p", { className: "error", role: "alert", children: T }),
    ],
  });
}
function Cl(i, o) {
  const u = i.staff.find((c) => c.id === o);
  return u ? `${u.title} ${u.lastName}` : "";
}
const ih = {
  in: "In the castle",
  "signed-out": "Signed out",
  "sick-bay": "Sick bay",
};
function ah() {
  const { data: i, update: o, user: u, toast: c } = ge(),
    f = ir(),
    p = Je(f),
    m = p === Ve(f),
    h = Ue(f),
    [v, w] = W.useState(null),
    [k, T] = W.useState(null),
    O = yl(i, p),
    g = am(i, "evening", p),
    L = g && !g.finishedAt ? g : null,
    N = i.rollCalls.find((I) => I.id === (k ?? (L == null ? void 0 : L.id)));
  if (N && !N.finishedAt) return r.jsx(Dd, { call: N, onDone: () => T(null) });
  const b = i.signOuts.filter((I) => I.date === p && !I.returned),
    x = i.signOuts.filter((I) => I.date === p && I.returned),
    B = O.filter((I) => nr(i, I.pupil.id, p) === "sick-bay"),
    C = (I) =>
      O.filter((E) =>
        I === "one-off" ? E.oneOff : !E.oneOff && E.pupil.boarding === I,
      ).length,
    R = () => {
      const I = `rc-evening-${p}-${Date.now()}`;
      (o((E) => Fa(E, "evening", p, h, u.id, I).data), T(I));
    };
  return r.jsxs("div", {
    className: "stack",
    children: [
      r.jsx(jt, {
        title: "Castle",
        summary: `${m ? "Tonight" : Ot(p)}: ${O.length} boarders. Evening roll call at about ${i.settings.rollCallAt}.`,
      }),
      r.jsxs("div", {
        className: "tiles",
        children: [
          r.jsxs("div", {
            className: "tile tone-none",
            children: [
              r.jsx("span", { className: "tile-figure", children: C("full") }),
              r.jsx("span", { className: "tile-label", children: "Full-time" }),
            ],
          }),
          r.jsxs("div", {
            className: "tile tone-none",
            children: [
              r.jsx("span", {
                className: "tile-figure",
                children: C("weekly"),
              }),
              r.jsx("span", { className: "tile-label", children: "Weekly" }),
            ],
          }),
          r.jsxs("div", {
            className: "tile tone-none",
            children: [
              r.jsx("span", { className: "tile-figure", children: C("flexi") }),
              r.jsx("span", {
                className: "tile-label",
                children: "Flexi, staying",
              }),
            ],
          }),
          r.jsxs("div", {
            className: "tile tone-none",
            children: [
              r.jsx("span", {
                className: "tile-figure",
                children: C("one-off"),
              }),
              r.jsx("span", {
                className: "tile-label",
                children: "One-off tonight",
              }),
            ],
          }),
          r.jsxs("div", {
            className: `tile tone-late ${b.some((I) => Zc(I, p, f)) ? "alert" : ""}`,
            children: [
              r.jsx("span", { className: "tile-figure", children: b.length }),
              r.jsx("span", {
                className: "tile-label",
                children: "Signed out now",
              }),
            ],
          }),
          r.jsxs("div", {
            className: "tile tone-authorised",
            children: [
              r.jsx("span", { className: "tile-figure", children: B.length }),
              r.jsx("span", { className: "tile-label", children: "Sick bay" }),
            ],
          }),
        ],
      }),
      r.jsxs("section", {
        className: "card",
        children: [
          r.jsxs("div", {
            className: "card-head",
            children: [
              r.jsx("h2", {
                className: "section-title",
                children: "Evening roll call",
              }),
              r.jsx("button", {
                type: "button",
                className: "btn primary",
                onClick: R,
                disabled: !O.length,
                children: g ? "Take it again" : "Start roll call",
              }),
            ],
          }),
          g != null && g.finishedAt
            ? r.jsx(uh, { call: g })
            : r.jsxs("p", {
                className: "muted",
                children: [
                  "Not taken yet tonight. ",
                  fd(i, p).length,
                  " boarders to check in.",
                ],
              }),
        ],
      }),
      b.length > 0 &&
        r.jsxs("section", {
          className: "card",
          children: [
            r.jsx("h2", { className: "section-title", children: "Signed out" }),
            r.jsx("ul", {
              className: "follow-list",
              children: b.map((I) => {
                const E = i.pupils.find((se) => se.id === I.pupilId),
                  U = Zc(I, p, f);
                return r.jsxs(
                  "li",
                  {
                    className: `signout-row ${U ? "escalate" : ""}`,
                    children: [
                      r.jsx(rt, { name: ae(E), small: !0 }),
                      r.jsxs("span", {
                        className: "follow-main",
                        children: [
                          r.jsxs("span", {
                            className: "strong",
                            children: [
                              ae(E),
                              " ",
                              r.jsx("span", {
                                className: "muted mono",
                                children: E.year,
                              }),
                            ],
                          }),
                          r.jsxs("span", {
                            className: "small-text muted",
                            children: [
                              I.destination,
                              " · out ",
                              I.out,
                              ", back by ",
                              r.jsx("span", {
                                className: "mono",
                                children: I.backBy,
                              }),
                              " · signed out by ",
                              Cl(i, I.by),
                            ],
                          }),
                        ],
                      }),
                      U &&
                        r.jsx("span", {
                          className: "pill bad",
                          children: "Overdue",
                        }),
                      r.jsx("button", {
                        type: "button",
                        className: "btn",
                        onClick: () => {
                          (o((se) => od(se, E.id, p, Ue(new Date()))),
                            c(`${E.firstName} is back`));
                        },
                        children: "Signed back in",
                      }),
                    ],
                  },
                  I.id,
                );
              }),
            }),
          ],
        }),
      r.jsxs("section", {
        className: "card",
        children: [
          r.jsx("h2", {
            className: "section-title",
            children: "Boarders tonight",
          }),
          O.length === 0
            ? r.jsx("p", {
                className: "empty-note",
                children: "Nobody is boarding tonight.",
              })
            : r.jsx("ul", {
                className: "boarder-list",
                children: O.map(({ pupil: I, oneOff: E }) => {
                  const U = nr(i, I.id, p);
                  return r.jsxs(
                    "li",
                    {
                      className: "boarder-row",
                      children: [
                        r.jsx(rt, { name: ae(I) }),
                        r.jsxs("span", {
                          className: "follow-main",
                          children: [
                            r.jsxs("span", {
                              className: "strong",
                              children: [
                                I.firstName,
                                " ",
                                I.lastName,
                                " ",
                                r.jsx("span", {
                                  className: "muted mono",
                                  children: I.year,
                                }),
                              ],
                            }),
                            r.jsxs("span", {
                              className: "pills",
                              children: [
                                r.jsx("span", {
                                  className: `pill ${E ? "warn" : `boarding-${I.boarding}`}`,
                                  children: E ? "One-off" : _a[I.boarding],
                                }),
                                r.jsx("span", {
                                  className: `pill place-${U}`,
                                  children: ih[U],
                                }),
                              ],
                            }),
                          ],
                        }),
                        r.jsxs("span", {
                          className: "boarder-actions",
                          children: [
                            U === "in" &&
                              r.jsx("button", {
                                type: "button",
                                className: "btn small",
                                onClick: () => w(I),
                                children: "Sign out",
                              }),
                            U !== "signed-out" &&
                              r.jsx("button", {
                                type: "button",
                                className: "btn small ghost",
                                onClick: () => {
                                  U === "sick-bay"
                                    ? (o((se) => lm(se, I.id, p)),
                                      c(`${I.firstName} has left the sick bay`))
                                    : (o((se) =>
                                        ud(se, I.id, p, Ue(new Date()), u.id),
                                      ),
                                      c(
                                        `${I.firstName} is in the sick bay; the next register shows With Matron`,
                                      ));
                                },
                                children:
                                  U === "sick-bay"
                                    ? "Leave sick bay"
                                    : "To sick bay",
                              }),
                          ],
                        }),
                      ],
                    },
                    I.id,
                  );
                }),
              }),
          r.jsx("p", {
            className: "muted small-text",
            children:
              "Comes from today's registers: regular boarders, flexi boarders who said yes, and anyone set to Boarding for tonight. Pupils off school are not included.",
          }),
        ],
      }),
      x.length > 0 &&
        r.jsxs("section", {
          className: "card",
          children: [
            r.jsx("h2", {
              className: "section-title",
              children: "Back from signing out today",
            }),
            r.jsx("ul", {
              className: "contact-log",
              children: x.map((I) => {
                const E = i.pupils.find((U) => U.id === I.pupilId);
                return r.jsxs(
                  "li",
                  {
                    children: [
                      r.jsx("span", {
                        className: "mono",
                        children: I.returned,
                      }),
                      r.jsxs("span", {
                        children: [
                          r.jsx("strong", { children: ae(E) }),
                          " · ",
                          I.destination,
                          " · out ",
                          I.out,
                          ", due ",
                          I.backBy,
                        ],
                      }),
                    ],
                  },
                  I.id,
                );
              }),
            }),
          ],
        }),
      v && r.jsx(oh, { pupil: v, date: p, onClose: () => w(null) }),
    ],
  });
}
function oh({ pupil: i, date: o, onClose: u }) {
  const { update: c, user: f, toast: p } = ge(),
    m = Ue(new Date()),
    [h, v] = W.useState(""),
    [w, k] = W.useState(m),
    [T, O] = W.useState(() => Pn(m, 90)),
    [g, L] = W.useState(""),
    N = () => {
      if (!h.trim()) return L("Say where they are going.");
      if (T <= w) return L("The return time must be after they leave.");
      (c((b) => ad(b, i.id, o, w, T, h.trim(), f.id)),
        p(`${i.firstName} signed out until ${T}`),
        u());
    };
  return r.jsxs(Qt, {
    title: `Sign out ${i.firstName}`,
    onClose: u,
    footer: r.jsxs(r.Fragment, {
      children: [
        r.jsx("span", { className: "spacer" }),
        r.jsx("button", {
          type: "button",
          className: "btn ghost",
          onClick: u,
          children: "Cancel",
        }),
        r.jsx("button", {
          type: "button",
          className: "btn primary",
          onClick: N,
          children: "Sign out",
        }),
      ],
    }),
    children: [
      r.jsxs("label", {
        className: "field",
        children: [
          r.jsx("span", {
            className: "field-label",
            children: "Where to, and with whom",
          }),
          r.jsx("input", {
            id: "signout-where",
            value: h,
            placeholder: "For example Walk into town with Isla",
            onChange: (b) => v(b.target.value),
          }),
        ],
      }),
      r.jsxs("div", {
        className: "form-grid",
        children: [
          r.jsxs("label", {
            className: "field",
            children: [
              r.jsx("span", {
                className: "field-label",
                children: "Leaving at",
              }),
              r.jsx("input", {
                id: "signout-out",
                type: "time",
                value: w,
                onChange: (b) => k(b.target.value),
              }),
            ],
          }),
          r.jsxs("label", {
            className: "field",
            children: [
              r.jsx("span", { className: "field-label", children: "Back by" }),
              r.jsx("input", {
                id: "signout-back",
                type: "time",
                value: T,
                onChange: (b) => O(b.target.value),
              }),
            ],
          }),
        ],
      }),
      r.jsx("p", {
        className: "muted small-text",
        children:
          "They are flagged as overdue if they are not signed back in by then.",
      }),
      g && r.jsx("p", { className: "error", role: "alert", children: g }),
    ],
  });
}
function uh({ call: i }) {
  const { data: o } = ge(),
    u = Ta(i);
  return r.jsxs("div", {
    className: "stack-tight",
    children: [
      r.jsxs("p", {
        children: [
          "Taken ",
          r.jsx("span", { className: "mono", children: i.startedAt }),
          " to ",
          r.jsx("span", { className: "mono", children: i.finishedAt }),
          " by ",
          Cl(o, i.by),
          ": ",
          r.jsx("strong", { children: i.found.length }),
          " of ",
          i.expected.length,
          " accounted for.",
        ],
      }),
      u.length > 0 &&
        r.jsxs("p", {
          className: "notice bad-notice",
          children: [
            "Not found:",
            " ",
            u
              .map((c) => o.pupils.find((f) => f.id === c))
              .filter(Boolean)
              .map((c) => ae(c))
              .join(", "),
          ],
        }),
    ],
  });
}
function Dd({ call: i, onDone: o }) {
  const { data: u, update: c, toast: f } = ge(),
    [p, m] = W.useState(""),
    h = u.departments.flatMap((x) => x.years),
    v = W.useMemo(
      () =>
        i.expected
          .map((x) => ({
            ...x,
            pupil: u.pupils.find((B) => B.id === x.pupilId),
          }))
          .filter((x) => !!x.pupil)
          .sort(
            (x, B) =>
              h.indexOf(x.pupil.year) - h.indexOf(B.pupil.year) ||
              x.pupil.lastName.localeCompare(B.pupil.lastName),
          ),
      [i.expected, u.pupils],
    ),
    w = p.trim().toLowerCase(),
    k = (x) =>
      !w || ae(x).toLowerCase().includes(w) || x.year.toLowerCase() === w,
    T = v.filter((x) => !i.found.includes(x.pupilId) && k(x.pupil)),
    O = v.filter((x) => i.found.includes(x.pupilId) && k(x.pupil)),
    g = i.expected.length - i.found.length,
    L = i.expected.length ? (i.found.length / i.expected.length) * 100 : 100,
    N =
      i.kind === "evening"
        ? u.signOuts.filter((x) => x.date === i.date && !x.returned)
        : [],
    b = () => {
      (c((x) => pd(x, i.id, Ue(new Date()))),
        f(
          g
            ? `Roll call finished with ${g} not found`
            : "Roll call finished: everyone accounted for",
        ),
        o());
    };
  return r.jsxs("div", {
    className: `stack rollcall ${i.kind === "fire" ? "is-fire" : ""}`,
    children: [
      r.jsxs("div", {
        className: "register-head",
        children: [
          r.jsx("h1", {
            children:
              i.kind === "fire" ? "Fire roll call" : "Evening roll call",
          }),
          r.jsxs("p", {
            className: "lede",
            children: [
              "Started at ",
              r.jsx("span", { className: "mono", children: i.startedAt }),
              " by ",
              Cl(u, i.by),
              ". Tap each pupil as you see them.",
            ],
          }),
        ],
      }),
      r.jsxs("div", {
        className: "progress-block",
        "aria-live": "polite",
        children: [
          r.jsxs("div", {
            className: "progress-numbers",
            children: [
              r.jsx("span", {
                className: "tile-figure",
                children: i.found.length,
              }),
              r.jsxs("span", {
                className: "muted",
                children: ["of ", i.expected.length, " accounted for"],
              }),
              g > 0
                ? r.jsxs("span", {
                    className: "pill bad",
                    children: [g, " still to find"],
                  })
                : r.jsx("span", {
                    className: "pill good",
                    children: "Everyone found",
                  }),
            ],
          }),
          r.jsx("div", {
            className: "progress-track",
            children: r.jsx("span", {
              className: "progress-fill",
              style: { width: `${L}%` },
            }),
          }),
        ],
      }),
      N.length > 0 &&
        r.jsxs("p", {
          className: "notice",
          children: [
            "Signed out, not expected:",
            " ",
            N.map(
              (x) =>
                `${ae(u.pupils.find((B) => B.id === x.pupilId))} (back by ${x.backBy})`,
            ).join(", "),
          ],
        }),
      r.jsxs("label", {
        className: "field",
        children: [
          r.jsx("span", { className: "field-label", children: "Find a pupil" }),
          r.jsx("input", {
            id: "rollcall-search",
            type: "search",
            placeholder: "Name, or a year such as S3",
            value: p,
            onChange: (x) => m(x.target.value),
          }),
        ],
      }),
      r.jsxs("section", {
        className: "stack-tight",
        children: [
          r.jsxs("h2", {
            className: "section-title",
            children: ["Not yet found (", T.length, ")"],
          }),
          r.jsxs("ul", {
            className: "rollcall-grid",
            children: [
              T.map((x) =>
                r.jsx(
                  "li",
                  {
                    children: r.jsxs("button", {
                      type: "button",
                      className: "rollcall-tile",
                      onClick: () => c((B) => ba(B, i.id, x.pupilId, !0)),
                      children: [
                        r.jsx(rt, { name: ae(x.pupil) }),
                        r.jsxs("span", {
                          className: "rollcall-name",
                          children: [
                            r.jsxs("span", {
                              className: "strong",
                              children: [
                                x.pupil.firstName,
                                " ",
                                x.pupil.lastName,
                              ],
                            }),
                            r.jsxs("span", {
                              className: "small-text muted",
                              children: [
                                x.pupil.year,
                                x.note && ` · ${x.note}`,
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                  },
                  x.pupilId,
                ),
              ),
              T.length === 0 &&
                r.jsx("li", {
                  className: "empty-note",
                  children: w ? "Nobody matches." : "Everyone has been found.",
                }),
            ],
          }),
        ],
      }),
      O.length > 0 &&
        r.jsxs("section", {
          className: "stack-tight",
          children: [
            r.jsxs("h2", {
              className: "section-title",
              children: ["Found (", O.length, ")"],
            }),
            r.jsx("ul", {
              className: "found-list",
              children: O.map((x) =>
                r.jsxs(
                  "li",
                  {
                    children: [
                      r.jsx("span", {
                        className: "mark-letter",
                        "aria-hidden": "true",
                        children: "/",
                      }),
                      r.jsxs("span", {
                        children: [
                          x.pupil.firstName,
                          " ",
                          x.pupil.lastName,
                          " ",
                          r.jsx("span", {
                            className: "muted mono",
                            children: x.pupil.year,
                          }),
                        ],
                      }),
                      r.jsx("button", {
                        type: "button",
                        className: "btn ghost small",
                        onClick: () => c((B) => ba(B, i.id, x.pupilId, !1)),
                        children: "Undo",
                      }),
                    ],
                  },
                  x.pupilId,
                ),
              ),
            }),
          ],
        }),
      r.jsx("div", {
        className: "submit-bar",
        children: r.jsxs("div", {
          className: "submit-inner",
          children: [
            r.jsx("span", {
              className: "submit-note",
              children: g ? `${g} still to find` : "Everyone accounted for",
            }),
            g > 0
              ? r.jsx(gl, {
                  label: "Finish roll call",
                  confirmLabel: `Finish with ${g} not found`,
                  onConfirm: b,
                  danger: !0,
                })
              : r.jsx("button", {
                  type: "button",
                  className: "btn primary big",
                  onClick: b,
                  children: "Finish roll call",
                }),
          ],
        }),
      }),
    ],
  });
}
function ch() {
  const { data: i, update: o, user: u } = ge(),
    c = ir(),
    f = Ve(c),
    p = Ue(c),
    [m, h] = W.useState(null),
    v = i.rollCalls.find(
      (g) => g.kind === "fire" && !g.finishedAt && (m ? g.id === m : !0),
    );
  if (v) return r.jsx(Dd, { call: v, onDone: () => h(null) });
  const w = dd(i, Je(c) === f ? f : Je(c), p),
    k = w.filter((g) => g.note === "Not registered yet").length,
    T = i.rollCalls.filter((g) => g.kind === "fire").reverse(),
    O = () => {
      const g = `rc-fire-${f}-${Date.now()}`;
      (o((L) => Fa(L, "fire", Je(c), p, u.id, g).data), h(g));
    };
  return r.jsxs("div", {
    className: "stack",
    children: [
      r.jsx(jt, {
        title: "Fire roll call",
        summary:
          p >= cd
            ? "After the school day, only boarders in the castle are expected."
            : "Everyone registered as in school right now, from the latest registers.",
      }),
      r.jsxs("section", {
        className: "card fire-card",
        children: [
          r.jsx("span", { className: "tile-figure", children: w.length }),
          r.jsx("span", {
            className: "muted",
            children: "pupils should be on site now",
          }),
          k > 0 &&
            r.jsxs("span", {
              className: "small-text muted",
              children: [
                "Includes ",
                k,
                " not registered yet, in case they are in school.",
              ],
            }),
          r.jsx("button", {
            type: "button",
            className: "btn danger big",
            onClick: O,
            children: "Start fire roll call",
          }),
          r.jsx("p", {
            className: "muted small-text",
            children:
              "Signed-out boarders, pupils off site and absent pupils are left out. Staff and visitors are not included in this demo.",
          }),
        ],
      }),
      T.length > 0 &&
        r.jsxs("section", {
          className: "card",
          children: [
            r.jsx("h2", {
              className: "section-title",
              children: "Previous roll calls",
            }),
            r.jsx("div", {
              className: "table-wrap",
              children: r.jsxs("table", {
                className: "table compact",
                children: [
                  r.jsx("thead", {
                    children: r.jsxs("tr", {
                      children: [
                        r.jsx("th", { scope: "col", children: "Day" }),
                        r.jsx("th", { scope: "col", children: "Time" }),
                        r.jsx("th", {
                          scope: "col",
                          children: "Accounted for",
                        }),
                        r.jsx("th", {
                          scope: "col",
                          className: "hide-sm",
                          children: "Taken by",
                        }),
                      ],
                    }),
                  }),
                  r.jsx("tbody", {
                    children: T.map((g) =>
                      r.jsxs(
                        "tr",
                        {
                          children: [
                            r.jsx("td", { children: Ot(g.date) }),
                            r.jsxs("td", {
                              className: "mono",
                              children: [g.startedAt, "–", g.finishedAt],
                            }),
                            r.jsxs("td", {
                              children: [
                                g.found.length,
                                " of ",
                                g.expected.length,
                                Ta(g).length > 0 &&
                                  r.jsxs("span", {
                                    className: "pill bad",
                                    children: [" ", Ta(g).length, " not found"],
                                  }),
                              ],
                            }),
                            r.jsx("td", {
                              className: "hide-sm",
                              children: Cl(i, g.by),
                            }),
                          ],
                        },
                        g.id,
                      ),
                    ),
                  }),
                ],
              }),
            }),
          ],
        }),
    ],
  });
}
const sd = {
    week: "This week",
    "four-weeks": "Last 4 weeks",
    term: "This term",
    custom: "Choose dates",
  },
  Ia = { mon: "Mon", tue: "Tue", wed: "Wed", thu: "Thu", fri: "Fri" },
  ut = (i) => `${i.toFixed(1)}%`,
  Gr = (i) =>
    new Date(`${i}T12:00:00`).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
    });
function dh(i, o) {
  const u = i.staff.find((c) => c.id === o);
  return u ? `${u.title} ${u.lastName}` : o ? "Unknown" : "";
}
function fh(i, o, u) {
  const c = Je(new Date());
  if (i === "week") return { from: La(c), to: c };
  if (i === "four-weeks") {
    const f = new Date(`${La(c)}T12:00:00`);
    return (f.setDate(f.getDate() - 21), { from: Ve(f), to: c });
  }
  return i === "term" ? { from: o.settings.termStart, to: c } : u;
}
function ph() {
  const { data: i, toast: o } = ge(),
    [u, c] = W.useState("term"),
    [f, p] = W.useState(() => ({
      from: i.settings.termStart,
      to: Je(new Date()),
    })),
    [m, h] = W.useState("all"),
    v = fh(u, i, f),
    w = { ...v, departmentId: m },
    k = W.useMemo(() => {
      const g = _d(i, w);
      return {
        stats: g,
        totals: Lm(i, g),
        persistent: $d(i, g),
        lates: Rm(g),
        weeks: Om(i, w),
        weekdays: Mm(i, w),
        years: Am(i, g),
        reasons: Fm(i, w),
        registers: zm(i, w),
      };
    }, [i, w.from, w.to, w.departmentId]),
    T = k.totals,
    O = async () => {
      try {
        (await navigator.clipboard.writeText(Bm(i, k.stats)),
          o("Copied: paste into Google Sheets"));
      } catch {
        o("Copying is not available here");
      }
    };
  return r.jsxs("div", {
    className: "stack",
    children: [
      r.jsx(jt, {
        title: "Reports",
        summary: `Attendance from ${Ot(v.from)} to ${Ot(v.to)}, counted in half-day sessions.`,
      }),
      r.jsxs("div", {
        className: "report-controls",
        children: [
          r.jsx("div", {
            className: "segmented",
            role: "group",
            "aria-label": "Period",
            children: Object.keys(sd).map((g) =>
              r.jsx(
                "button",
                {
                  type: "button",
                  className: g === u ? "seg active" : "seg",
                  "aria-pressed": g === u,
                  onClick: () => c(g),
                  children: sd[g],
                },
                g,
              ),
            ),
          }),
          u === "custom" &&
            r.jsxs(r.Fragment, {
              children: [
                r.jsxs("label", {
                  className: "field date-field",
                  children: [
                    r.jsx("span", {
                      className: "field-label",
                      children: "From",
                    }),
                    r.jsx("input", {
                      id: "report-from",
                      type: "date",
                      value: f.from,
                      onChange: (g) =>
                        g.target.value &&
                        p((L) => ({ ...L, from: g.target.value })),
                    }),
                  ],
                }),
                r.jsxs("label", {
                  className: "field date-field",
                  children: [
                    r.jsx("span", { className: "field-label", children: "To" }),
                    r.jsx("input", {
                      id: "report-to",
                      type: "date",
                      value: f.to,
                      onChange: (g) =>
                        g.target.value &&
                        p((L) => ({ ...L, to: g.target.value })),
                    }),
                  ],
                }),
              ],
            }),
          r.jsxs("label", {
            className: "field date-field",
            children: [
              r.jsx("span", { className: "field-label", children: "School" }),
              r.jsxs("select", {
                id: "report-dept",
                value: m,
                onChange: (g) => h(g.target.value),
                children: [
                  r.jsx("option", { value: "all", children: "Whole school" }),
                  i.departments.map((g) =>
                    r.jsx("option", { value: g.id, children: g.name }, g.id),
                  ),
                ],
              }),
            ],
          }),
          r.jsx("button", {
            type: "button",
            className: "btn",
            onClick: O,
            children: "Copy pupil figures (CSV)",
          }),
        ],
      }),
      r.jsxs("div", {
        className: "tiles",
        children: [
          r.jsxs("div", {
            className: "tile tone-present",
            children: [
              r.jsx("span", {
                className: "tile-figure",
                children: ut(T.attendancePct),
              }),
              r.jsx("span", {
                className: "tile-label",
                children: "Attendance",
              }),
            ],
          }),
          r.jsxs("div", {
            className: "tile tone-authorised",
            children: [
              r.jsx("span", {
                className: "tile-figure",
                children: ut(ct(T.authorised, T.possible)),
              }),
              r.jsx("span", {
                className: "tile-label",
                children: "Authorised absence",
              }),
            ],
          }),
          r.jsxs("div", {
            className: "tile tone-unexplained",
            children: [
              r.jsx("span", {
                className: "tile-figure",
                children: ut(ct(T.unauthorised, T.possible)),
              }),
              r.jsx("span", {
                className: "tile-label",
                children: "Unauthorised absence",
              }),
            ],
          }),
          r.jsxs("div", {
            className: "tile tone-late",
            children: [
              r.jsx("span", { className: "tile-figure", children: T.late }),
              r.jsx("span", {
                className: "tile-label",
                children: "Late arrivals",
              }),
            ],
          }),
          r.jsxs("div", {
            className: `tile tone-unexplained ${T.persistent ? "alert" : ""}`,
            children: [
              r.jsx("span", {
                className: "tile-figure",
                children: T.persistent,
              }),
              r.jsxs("span", {
                className: "tile-label",
                children: [
                  "Below ",
                  i.settings.persistentBelow,
                  "% attendance",
                ],
              }),
            ],
          }),
        ],
      }),
      T.possible === 0
        ? r.jsx("p", {
            className: "empty-note",
            children: "No registers have been taken in this period yet.",
          })
        : r.jsxs(r.Fragment, {
            children: [
              r.jsxs("div", {
                className: "grid-2",
                children: [
                  r.jsxs("section", {
                    className: "card",
                    children: [
                      r.jsx("h2", {
                        className: "section-title",
                        children: "Attendance by week",
                      }),
                      r.jsx(mh, { points: k.weeks }),
                    ],
                  }),
                  r.jsxs("section", {
                    className: "card",
                    children: [
                      r.jsx("h2", {
                        className: "section-title",
                        children: "Absence by day of the week",
                      }),
                      r.jsx(hh, { days: k.weekdays }),
                    ],
                  }),
                ],
              }),
              r.jsxs("div", {
                className: "grid-2",
                children: [
                  r.jsxs("section", {
                    className: "card",
                    children: [
                      r.jsxs("div", {
                        className: "card-head",
                        children: [
                          r.jsxs("h2", {
                            className: "section-title",
                            children: [
                              "Below ",
                              i.settings.persistentBelow,
                              "% attendance",
                            ],
                          }),
                          r.jsx("span", {
                            className: "muted",
                            children: k.persistent.length,
                          }),
                        ],
                      }),
                      k.persistent.length === 0
                        ? r.jsxs("p", {
                            className: "empty-note",
                            children: [
                              "No pupils below ",
                              i.settings.persistentBelow,
                              "% in this period.",
                            ],
                          })
                        : r.jsx("div", {
                            className: "table-wrap",
                            children: r.jsxs("table", {
                              className: "table compact",
                              children: [
                                r.jsx("thead", {
                                  children: r.jsxs("tr", {
                                    children: [
                                      r.jsx("th", {
                                        scope: "col",
                                        children: "Pupil",
                                      }),
                                      r.jsx("th", {
                                        scope: "col",
                                        className: "num",
                                        children: "Attendance",
                                      }),
                                      r.jsx("th", {
                                        scope: "col",
                                        className: "num hide-sm",
                                        children: "Authorised",
                                      }),
                                      r.jsx("th", {
                                        scope: "col",
                                        className: "num hide-sm",
                                        children: "Unauthorised",
                                      }),
                                    ],
                                  }),
                                }),
                                r.jsx("tbody", {
                                  children: k.persistent.map((g) =>
                                    r.jsxs(
                                      "tr",
                                      {
                                        children: [
                                          r.jsxs("td", {
                                            children: [
                                              r.jsx("span", {
                                                className: "strong",
                                                children: ae(g.pupil),
                                              }),
                                              " ",
                                              r.jsx("span", {
                                                className: "muted mono",
                                                children: g.pupil.year,
                                              }),
                                            ],
                                          }),
                                          r.jsx("td", {
                                            className: "num",
                                            children: r.jsx("span", {
                                              className: "pill bad",
                                              children: ut(
                                                ct(g.attended, g.possible),
                                              ),
                                            }),
                                          }),
                                          r.jsx("td", {
                                            className: "num hide-sm mono",
                                            children: g.authorised,
                                          }),
                                          r.jsx("td", {
                                            className: "num hide-sm mono",
                                            children: g.unauthorised,
                                          }),
                                        ],
                                      },
                                      g.pupil.id,
                                    ),
                                  ),
                                }),
                              ],
                            }),
                          }),
                      r.jsx("p", {
                        className: "muted small-text",
                        children:
                          "Absences counted in half-day sessions. Only pupils with at least a week of registers are included.",
                      }),
                    ],
                  }),
                  r.jsxs("section", {
                    className: "card",
                    children: [
                      r.jsx("h2", {
                        className: "section-title",
                        children: "Attendance by year",
                      }),
                      r.jsx("ul", {
                        className: "bar-list",
                        children: k.years.map((g) =>
                          r.jsxs(
                            "li",
                            {
                              children: [
                                r.jsx("span", {
                                  className: "mono",
                                  children: g.year,
                                }),
                                r.jsx("span", {
                                  className: "bar-track",
                                  title: `${g.year}: ${ut(g.attendancePct)}`,
                                  children: r.jsx("span", {
                                    className: "bar-fill",
                                    style: {
                                      width: `${Math.max(0, (g.attendancePct - 80) / 20) * 100}%`,
                                    },
                                  }),
                                }),
                                r.jsx("span", {
                                  className: "mono num",
                                  children: ut(g.attendancePct),
                                }),
                              ],
                            },
                            g.year,
                          ),
                        ),
                      }),
                      r.jsx("p", {
                        className: "muted small-text",
                        children:
                          "Bars start at 80% so the differences between years are visible.",
                      }),
                    ],
                  }),
                ],
              }),
              r.jsxs("div", {
                className: "grid-2",
                children: [
                  r.jsxs("section", {
                    className: "card",
                    children: [
                      r.jsx("h2", {
                        className: "section-title",
                        children: "Most late arrivals",
                      }),
                      k.lates.length === 0
                        ? r.jsx("p", {
                            className: "empty-note",
                            children: "Nobody was late in this period.",
                          })
                        : r.jsx("div", {
                            className: "table-wrap",
                            children: r.jsxs("table", {
                              className: "table compact",
                              children: [
                                r.jsx("thead", {
                                  children: r.jsxs("tr", {
                                    children: [
                                      r.jsx("th", {
                                        scope: "col",
                                        children: "Pupil",
                                      }),
                                      r.jsx("th", {
                                        scope: "col",
                                        className: "num",
                                        children: "Times late",
                                      }),
                                    ],
                                  }),
                                }),
                                r.jsx("tbody", {
                                  children: k.lates.map((g) =>
                                    r.jsxs(
                                      "tr",
                                      {
                                        children: [
                                          r.jsxs("td", {
                                            children: [
                                              r.jsx("span", {
                                                className: "strong",
                                                children: ae(g.pupil),
                                              }),
                                              " ",
                                              r.jsx("span", {
                                                className: "muted mono",
                                                children: g.pupil.year,
                                              }),
                                            ],
                                          }),
                                          r.jsx("td", {
                                            className: "num mono",
                                            children: g.late,
                                          }),
                                        ],
                                      },
                                      g.pupil.id,
                                    ),
                                  ),
                                }),
                              ],
                            }),
                          }),
                    ],
                  }),
                  r.jsxs("section", {
                    className: "card",
                    children: [
                      r.jsx("h2", {
                        className: "section-title",
                        children: "Absence by reason",
                      }),
                      r.jsx("ul", {
                        className: "bar-list reasons",
                        children: k.reasons.map((g) => {
                          var N;
                          const L =
                            ((N = k.reasons[0]) == null
                              ? void 0
                              : N.sessions) || 1;
                          return r.jsxs(
                            "li",
                            {
                              children: [
                                r.jsxs("span", {
                                  className: "reason-label",
                                  children: [
                                    r.jsx("span", {
                                      className: "strong",
                                      children: g.label,
                                    }),
                                    r.jsx("span", {
                                      className: "muted small-text",
                                      children:
                                        g.category === "pending"
                                          ? "Unauthorised until resolved"
                                          : fl[g.category],
                                    }),
                                  ],
                                }),
                                r.jsx("span", {
                                  className: "bar-track",
                                  title: `${g.label}: ${g.sessions} sessions`,
                                  children: r.jsx("span", {
                                    className: `bar-fill ${g.category === "pending" || g.category === "unauthorised" ? "is-bad" : ""}`,
                                    style: {
                                      width: `${(g.sessions / L) * 100}%`,
                                    },
                                  }),
                                }),
                                r.jsx("span", {
                                  className: "mono num",
                                  children: g.sessions,
                                }),
                              ],
                            },
                            g.reasonId,
                          );
                        }),
                      }),
                      r.jsx("p", {
                        className: "muted small-text",
                        children:
                          "Absent sessions in the period. Fixtures, trips and other school activities count as attendance.",
                      }),
                    ],
                  }),
                ],
              }),
              r.jsxs("section", {
                className: "card",
                children: [
                  r.jsxs("div", {
                    className: "card-head",
                    children: [
                      r.jsx("h2", {
                        className: "section-title",
                        children: "Registers taken on time",
                      }),
                      r.jsx("span", {
                        className: "figure",
                        children: ut(ct(k.registers.onTime, k.registers.total)),
                      }),
                    ],
                  }),
                  r.jsxs("p", {
                    className: "muted small-text",
                    children: [
                      k.registers.onTime,
                      " of ",
                      k.registers.total,
                      " registers before today were taken by the deadline (allowing 5 minutes). Today's are on the Attendance page.",
                    ],
                  }),
                  r.jsxs("div", {
                    className: "grid-2",
                    children: [
                      r.jsxs("div", {
                        children: [
                          r.jsxs("h3", {
                            className: "sub-title",
                            children: [
                              "Taken late (",
                              k.registers.late.length,
                              ")",
                            ],
                          }),
                          r.jsxs("ul", {
                            className: "mini-list",
                            children: [
                              k.registers.late
                                .slice(0, 8)
                                .map((g) =>
                                  r.jsxs(
                                    "li",
                                    {
                                      children: [
                                        r.jsxs("span", {
                                          children: [
                                            Gr(g.date),
                                            ", ",
                                            g.group,
                                            " ",
                                            xt[g.session].toLowerCase(),
                                          ],
                                        }),
                                        r.jsxs("span", {
                                          className: "mono muted",
                                          children: [
                                            g.at,
                                            " (due ",
                                            g.deadline,
                                            ")",
                                          ],
                                        }),
                                      ],
                                    },
                                    `${g.date}${g.session}${g.group}`,
                                  ),
                                ),
                              k.registers.late.length === 0 &&
                                r.jsx("li", {
                                  className: "muted",
                                  children: "None",
                                }),
                            ],
                          }),
                        ],
                      }),
                      r.jsxs("div", {
                        children: [
                          r.jsxs("h3", {
                            className: "sub-title",
                            children: [
                              "Never taken (",
                              k.registers.missed.length,
                              ")",
                            ],
                          }),
                          r.jsxs("ul", {
                            className: "mini-list",
                            children: [
                              k.registers.missed
                                .slice(0, 8)
                                .map((g) =>
                                  r.jsx(
                                    "li",
                                    {
                                      children: r.jsxs("span", {
                                        children: [
                                          Gr(g.date),
                                          ", ",
                                          g.group,
                                          " ",
                                          xt[g.session].toLowerCase(),
                                        ],
                                      }),
                                    },
                                    `${g.date}${g.session}${g.group}`,
                                  ),
                                ),
                              k.registers.missed.length === 0 &&
                                r.jsx("li", {
                                  className: "muted",
                                  children: "None",
                                }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
      r.jsx(gh, { from: v.from, to: v.to }),
    ],
  });
}
function Ld() {
  const i = W.useRef(null),
    [o, u] = W.useState(640);
  return (
    W.useEffect(() => {
      const c = i.current;
      if (!c) return;
      const f = () =>
        u(Math.max(280, Math.round(c.getBoundingClientRect().width)));
      f();
      const p = new ResizeObserver(f);
      return (p.observe(c), () => p.disconnect());
    }, []),
    [i, o]
  );
}
function mh({ points: i }) {
  const [o, u] = W.useState(null),
    [c, f] = Ld();
  if (i.length === 0)
    return r.jsx("p", {
      className: "empty-note",
      children: "No weeks to show.",
    });
  const p = 220,
    m = { l: 44, r: 56, t: 16, b: 30 },
    h = Math.min(
      90,
      Math.floor(Math.min(...i.map((B) => B.attendancePct)) / 2) * 2 - 2,
    ),
    v = 100,
    w = (B) =>
      i.length === 1
        ? (m.l + f - m.r) / 2
        : m.l + (B / (i.length - 1)) * (f - m.l - m.r),
    k = (B) => m.t + ((v - B) / (v - h)) * (p - m.t - m.b),
    T = [],
    O = v - h > 12 ? 5 : 2;
  for (let B = v; B >= h; B -= O) T.push(B);
  const g = i
      .map((B, C) => `${C ? "L" : "M"}${w(C)} ${k(B.attendancePct)}`)
      .join(" "),
    L = `${g} L${w(i.length - 1)} ${k(h)} L${w(0)} ${k(h)} Z`,
    N = i[i.length - 1],
    b = Math.ceil(i.length / Math.max(3, Math.floor(f / 80))),
    x = (B) => {
      const C = B.currentTarget.getBoundingClientRect(),
        R = ((B.clientX - C.left) / C.width) * f;
      let I = 0;
      (i.forEach((E, U) => {
        Math.abs(w(U) - R) < Math.abs(w(I) - R) && (I = U);
      }),
        u(I));
    };
  return r.jsxs("div", {
    className: "chart",
    ref: c,
    children: [
      r.jsxs("svg", {
        viewBox: `0 0 ${f} ${p}`,
        role: "img",
        "aria-label": `Weekly attendance, latest week ${ut(N.attendancePct)}`,
        children: [
          T.map((B) =>
            r.jsxs(
              "g",
              {
                children: [
                  r.jsx("line", {
                    x1: m.l,
                    x2: f - m.r,
                    y1: k(B),
                    y2: k(B),
                    className: "grid",
                  }),
                  r.jsxs("text", {
                    x: m.l - 8,
                    y: k(B) + 4,
                    className: "axis",
                    textAnchor: "end",
                    children: [B, "%"],
                  }),
                ],
              },
              B,
            ),
          ),
          i.map((B, C) =>
            (C % b === 0 && i.length - 1 - C >= Math.ceil(b / 2) + 1) ||
            C === i.length - 1
              ? r.jsx(
                  "text",
                  {
                    x: w(C),
                    y: p - 8,
                    className: "axis",
                    textAnchor: "middle",
                    children: Gr(B.week),
                  },
                  B.week,
                )
              : null,
          ),
          r.jsx("path", { d: L, className: "area" }),
          r.jsx("path", { d: g, className: "line" }),
          o !== null &&
            r.jsx("line", {
              x1: w(o),
              x2: w(o),
              y1: m.t,
              y2: p - m.b,
              className: "crosshair",
            }),
          o !== null &&
            r.jsx("circle", {
              cx: w(o),
              cy: k(i[o].attendancePct),
              r: 5,
              className: "dot",
            }),
          r.jsx("circle", {
            cx: w(i.length - 1),
            cy: k(N.attendancePct),
            r: 4.5,
            className: "dot",
          }),
          r.jsx("text", {
            x: w(i.length - 1) + 10,
            y: k(N.attendancePct) + 4,
            className: "end-label",
            children: ut(N.attendancePct),
          }),
          r.jsx("rect", {
            x: m.l,
            y: m.t,
            width: f - m.l - m.r,
            height: p - m.t - m.b,
            fill: "transparent",
            onPointerMove: x,
            onPointerLeave: () => u(null),
          }),
        ],
      }),
      o !== null &&
        r.jsxs("div", {
          className: "chart-tip",
          style: { left: `${(w(o) / f) * 100}%` },
          children: [
            r.jsxs("span", {
              className: "muted",
              children: ["Week of ", Gr(i[o].week)],
            }),
            r.jsx("strong", { children: ut(i[o].attendancePct) }),
          ],
        }),
    ],
  });
}
function hh({ days: i }) {
  const [o, u] = W.useState(null),
    [c, f] = Ld(),
    p = 220,
    m = { l: 44, r: 16, t: 24, b: 30 },
    h = Math.max(4, Math.ceil(Math.max(...i.map((L) => L.absencePct)) / 2) * 2),
    v = (f - m.l - m.r) / i.length,
    w = Math.min(24, v * 0.5),
    k = (L) => m.t + ((h - L) / h) * (p - m.t - m.b),
    T = k(0),
    O = [];
  for (let L = 0; L <= h; L += h > 8 ? 4 : 2) O.push(L);
  const g = i.reduce((L, N) => (N.absencePct > L.absencePct ? N : L), i[0]);
  return r.jsxs("div", {
    className: "chart",
    ref: c,
    children: [
      r.jsxs("svg", {
        viewBox: `0 0 ${f} ${p}`,
        role: "img",
        "aria-label": `Absence is highest on ${Ia[g.day]}day, ${ut(g.absencePct)} of sessions`,
        children: [
          O.map((L) =>
            r.jsxs(
              "g",
              {
                children: [
                  r.jsx("line", {
                    x1: m.l,
                    x2: f - m.r,
                    y1: k(L),
                    y2: k(L),
                    className: "grid",
                  }),
                  r.jsxs("text", {
                    x: m.l - 8,
                    y: k(L) + 4,
                    className: "axis",
                    textAnchor: "end",
                    children: [L, "%"],
                  }),
                ],
              },
              L,
            ),
          ),
          i.map((L, N) => {
            const b = m.l + v * N + v / 2,
              x = k(L.absencePct),
              B = Math.max(0, T - x),
              C = Math.min(4, B),
              R = `M${b - w / 2} ${T} V${x + C} Q${b - w / 2} ${x} ${b - w / 2 + C} ${x} H${b + w / 2 - C} Q${b + w / 2} ${x} ${b + w / 2} ${x + C} V${T} Z`;
            return r.jsxs(
              "g",
              {
                onPointerEnter: () => u(N),
                onPointerLeave: () => u(null),
                children: [
                  r.jsx("rect", {
                    x: b - v / 2,
                    y: m.t,
                    width: v,
                    height: p - m.t - m.b,
                    fill: "transparent",
                  }),
                  r.jsx("path", {
                    d: R,
                    className: o === N ? "bar hover" : "bar",
                  }),
                  r.jsx("text", {
                    x: b,
                    y: x - 8,
                    className: "cap-label",
                    textAnchor: "middle",
                    children: ut(L.absencePct),
                  }),
                  r.jsx("text", {
                    x: b,
                    y: p - 8,
                    className: "axis",
                    textAnchor: "middle",
                    children: Ia[L.day],
                  }),
                ],
              },
              L.day,
            );
          }),
        ],
      }),
      o !== null &&
        r.jsxs("div", {
          className: "chart-tip",
          style: { left: `${((m.l + v * o + v / 2) / f) * 100}%` },
          children: [
            r.jsxs("span", {
              className: "muted",
              children: [Ia[i[o].day], " sessions missed"],
            }),
            r.jsx("strong", { children: ut(i[o].absencePct) }),
          ],
        }),
    ],
  });
}
function gh({ from: i, to: o }) {
  const { data: u } = ge(),
    [c, f] = W.useState(""),
    [p, m] = W.useState(25),
    h = c.trim().toLowerCase(),
    v = (k) => {
      const T = u.pupils.find((O) => O.id === k);
      return T ? ae(T) : "Removed pupil";
    },
    w = W.useMemo(
      () =>
        u.changes
          .filter((k) => k.date >= i && k.date <= o)
          .filter((k) => !h || v(k.pupilId).toLowerCase().includes(h))
          .slice()
          .reverse(),
      [u.changes, i, o, h],
    );
  return r.jsxs("section", {
    className: "card",
    children: [
      r.jsxs("div", {
        className: "card-head",
        children: [
          r.jsx("h2", {
            className: "section-title",
            children: "Change history",
          }),
          r.jsxs("span", {
            className: "muted",
            children: [w.length, " changes"],
          }),
        ],
      }),
      r.jsx("p", {
        className: "muted small-text",
        children:
          "Every change to a mark: who made it, when, and what it was before. Nobody can edit or delete this list.",
      }),
      r.jsxs("label", {
        className: "field",
        children: [
          r.jsx("span", { className: "field-label", children: "Pupil" }),
          r.jsx("input", {
            id: "history-search",
            type: "search",
            placeholder: "Search by name",
            value: c,
            onChange: (k) => f(k.target.value),
          }),
        ],
      }),
      w.length === 0
        ? r.jsx("p", {
            className: "empty-note",
            children:
              "No changes in this period. Changes made in the demo appear here.",
          })
        : r.jsx("div", {
            className: "table-wrap",
            children: r.jsxs("table", {
              className: "table compact",
              children: [
                r.jsx("thead", {
                  children: r.jsxs("tr", {
                    children: [
                      r.jsx("th", { scope: "col", children: "When" }),
                      r.jsx("th", { scope: "col", children: "Pupil" }),
                      r.jsx("th", { scope: "col", children: "Change" }),
                      r.jsx("th", {
                        scope: "col",
                        className: "hide-sm",
                        children: "By",
                      }),
                    ],
                  }),
                }),
                r.jsx("tbody", {
                  children: w
                    .slice(0, p)
                    .map((k, T) =>
                      r.jsxs(
                        "tr",
                        {
                          children: [
                            r.jsxs("td", {
                              className: "mono small-text",
                              children: [Gr(k.date), " ", k.at.slice(11, 16)],
                            }),
                            r.jsxs("td", {
                              children: [
                                r.jsx("span", {
                                  className: "strong",
                                  children: v(k.pupilId),
                                }),
                                " ",
                                r.jsx("span", {
                                  className: "muted small-text",
                                  children: xt[k.session].toLowerCase(),
                                }),
                              ],
                            }),
                            r.jsxs("td", {
                              className: "small-text",
                              children: [
                                r.jsx("span", {
                                  className: "muted",
                                  children: k.from,
                                }),
                                " → ",
                                k.to,
                              ],
                            }),
                            r.jsx("td", {
                              className: "hide-sm small-text",
                              children: dh(u, k.by),
                            }),
                          ],
                        },
                        `${k.at}${k.pupilId}${k.session}${T}`,
                      ),
                    ),
                }),
              ],
            }),
          }),
      w.length > p &&
        r.jsx("button", {
          type: "button",
          className: "btn",
          onClick: () => m((k) => k + 50),
          children: "Show more",
        }),
    ],
  });
}
/* ===== People and sets: screens (added November 2026) ===== */
function setPupils(d, s) {
  return (
    s.source === "group"
      ? d.pupils.filter((p) => p.groupId === s.groupId)
      : d.pupils.filter((p) => s.pupilIds.includes(p.id))
  ).sort(byPupilName);
}
function staffShort(d, id) {
  const t = d.staff.find((x) => x.id === id);
  return t ? `${t.title} ${t.lastName}` : "";
}
function setTeachers(d, s) {
  return s.teacherIds.map((id) => staffShort(d, id)).filter(Boolean).join(", ");
}
function shortWhen(at) {
  if (!at) return "";
  const t = new Date(at);
  return `${t.toLocaleDateString("en-GB", { day: "numeric", month: "short" })} at ${t.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}`;
}
function setProblems(d) {
  const out = [];
  const sets = (d.sets ?? []).filter((s) => s.source === "choices");
  const ch = d.subjectChoices ?? {};
  for (const p of d.pupils) {
    const mine = ch[p.id];
    if (!mine) continue;
    for (const sid of mine) {
      const options = sets.filter((s) => s.year === p.year && s.subjectId === sid);
      if (!options.length) continue;
      const inSets = options.filter((s) => s.pupilIds.includes(p.id));
      if (inSets.length === 0)
        out.push({ kind: "missing", pupil: p, set: options[0] });
      if (inSets.length > 1)
        out.push({ kind: "double", pupil: p, set: inSets[1] });
    }
    for (const s of sets)
      s.year === p.year &&
        s.pupilIds.includes(p.id) &&
        !mine.includes(s.subjectId) &&
        out.push({ kind: "extra", pupil: p, set: s });
  }
  return out;
}
const SET_STATUS = {
  automatic: ["Automatic", "status-upcoming"],
  "to-check": ["Needs checking", "status-open"],
  confirmed: ["Confirmed", "status-submitted"],
};
function SetStatus({ set: s }) {
  const [label, cls] = SET_STATUS[s.status] ?? SET_STATUS["to-check"];
  return r.jsx("span", { className: `status ${cls}`, children: label });
}

function SetPanel({ set: s, onClose: close }) {
  const { data: d, update, user, can, toast } = ge();
  const [setupOpen, setSetupOpen] = W.useState(!1);
  const editable =
    s.source === "choices" && (s.teacherIds.includes(user.id) || can("office"));
  const [sel, setSel] = W.useState(() => new Set(s.pupilIds));
  const [q, setQ] = W.useState("");
  const ch = d.subjectChoices ?? {};
  const chose = (p) => (ch[p.id] ?? []).includes(s.subjectId);
  const yearPupils = d.pupils.filter((p) => p.year === s.year).sort(byPupilName);
  const inOtherSet = (p) =>
    d.sets.some(
      (o) =>
        o.id !== s.id &&
        o.source === "choices" &&
        o.year === s.year &&
        o.subjectId === s.subjectId &&
        o.pupilIds.includes(p.id),
    );
  const listed = yearPupils.filter((p) => sel.has(p.id));
  const suggested = yearPupils.filter((p) => !sel.has(p.id) && chose(p) && !inOtherSet(p));
  const term = q.trim().toLowerCase();
  const found = term
    ? yearPupils.filter(
        (p) => !sel.has(p.id) && !suggested.includes(p) && ae(p).toLowerCase().includes(term),
      )
    : [];
  const toggle = (id) =>
    setSel((prev) => {
      const n = new Set(prev);
      return (n.has(id) ? n.delete(id) : n.add(id), n);
    });
  const confirm = () => {
    update((x) => ({
      ...x,
      sets: x.sets.map((o) =>
        o.id === s.id
          ? {
              ...o,
              pupilIds: yearPupils.filter((p) => sel.has(p.id)).map((p) => p.id),
              status: "confirmed",
              confirmedBy: user.id,
              confirmedAt: new Date().toISOString(),
            }
          : o,
      ),
    }));
    toast(`Confirmed the ${s.name} list`);
    close();
  };
  const row = (p, checked, tag) =>
    r.jsx(
      "li",
      {
        className: "set-row",
        children: r.jsxs("label", {
          children: [
            r.jsx("input", {
              type: "checkbox",
              checked,
              onChange: () => toggle(p.id),
              "aria-label": `${ae(p)} is in ${s.name}`,
            }),
            r.jsx(rt, { name: ae(p), small: !0 }),
            r.jsxs("span", { className: "roster-name", children: [p.firstName, " ", p.lastName] }),
            tag,
          ],
        }),
      },
      p.id,
    );
  const sub = d.subjects.find((x) => x.id === s.subjectId);
  if (setupOpen) return r.jsx(SetEditor, { set: d.sets.find((x) => x.id === s.id) ?? s, onClose: () => setSetupOpen(!1) });
  return r.jsxs(Qt, {
    title: s.name,
    onClose: close,
    footer: editable
      ? r.jsxs(r.Fragment, {
          children: [
            r.jsx("span", { className: "spacer" }),
            r.jsx("button", { type: "button", className: "btn ghost", onClick: close, children: "Cancel" }),
            r.jsx("button", {
              type: "button",
              className: "btn primary",
              onClick: confirm,
              children: `Confirm this list (${sel.size})`,
            }),
          ],
        })
      : null,
    children: [
      can("sets") && r.jsx("span", { children: r.jsx("button", { type: "button", className: "btn small", onClick: () => setSetupOpen(!0), children: "Change name or teachers" }) }),
      r.jsxs("p", {
        className: "muted",
        children: [setTeachers(d, s) || "No teacher set", " · ", setPupils(d, s).length, " pupils · ", r.jsx(SetStatus, { set: s })],
      }),
      s.source === "group"
        ? r.jsxs("p", {
            className: "notice",
            children: [
              "This set follows the ",
              s.year,
              " registration group, so nobody needs to check it. When a pupil joins or leaves ",
              s.year,
              ", this list changes too.",
            ],
          })
        : r.jsxs("p", {
            className: "small-text muted",
            children: [
              "Drafted from pupils' subject choices. Untick anyone who isn't in your class, add anyone missing, then confirm.",
              s.status === "confirmed" && s.confirmedBy
                ? ` Last confirmed by ${staffShort(d, s.confirmedBy)} on ${shortWhen(s.confirmedAt)}.`
                : "",
            ],
          }),
      s.source === "group" || !editable
        ? r.jsx("ul", {
            className: "roster",
            children: setPupils(d, s).map((p) =>
              r.jsxs(
                "li",
                {
                  children: [
                    r.jsx(rt, { name: ae(p), small: !0 }),
                    r.jsxs("span", { className: "roster-name", children: [p.firstName, " ", p.lastName] }),
                    s.source === "choices" && !chose(p) && r.jsx("span", { className: "pill warn", children: "Not in their choices" }),
                    r.jsx(Yr, { type: p.boarding }),
                  ],
                },
                p.id,
              ),
            ),
          })
        : r.jsxs(r.Fragment, {
            children: [
              r.jsx("h3", { className: "sub-title", children: `In this set (${listed.length})` }),
              r.jsx("ul", {
                className: "roster",
                children: listed.map((p) =>
                  row(p, !0, !chose(p) && r.jsx("span", { className: "pill warn", children: `Didn't choose ${sub ? sub.name : "this"}` })),
                ),
              }),
              suggested.length > 0 &&
                r.jsxs(r.Fragment, {
                  children: [
                    r.jsx("h3", { className: "sub-title", children: "Chose this subject but not on the list" }),
                    r.jsx("ul", {
                      className: "roster",
                      children: suggested.map((p) => row(p, !1, r.jsx("span", { className: "pill good", children: "Chose this" }))),
                    }),
                  ],
                }),
              r.jsxs("label", {
                className: "field",
                children: [
                  r.jsx("span", { className: "field-label", children: `Add another ${s.year} pupil` }),
                  r.jsx("input", {
                    type: "search",
                    value: q,
                    placeholder: "Start typing a name",
                    onChange: (e) => setQ(e.target.value),
                  }),
                ],
              }),
              found.length > 0 &&
                r.jsx("ul", { className: "roster", children: found.slice(0, 8).map((p) => row(p, !1, null)) }),
            ],
          }),
    ],
  });
}

function SetCard({ set: s, onOpen }) {
  const { data: d } = ge();
  return r.jsxs(
    "button",
    {
      type: "button",
      className: "group-card",
      onClick: () => onOpen(s.id),
      children: [
        r.jsx("span", { className: "group-name", children: s.name }),
        r.jsx("span", { className: "group-count mono", children: setPupils(d, s).length }),
        r.jsx("span", { className: "group-meta", children: r.jsx(SetStatus, { set: s }) }),
      ],
    },
    s.id,
  );
}

/* ===== Setting up sets and subject choices (added December 2026) =====
   Senior leaders (the "sets" permission) add sets, choose their teachers, and enter or import
   pupils' subject choices. S1 and S2 sets, and English and Maths in S3 to S6, follow the
   registration group. Other sets start from subject choices and go to the teacher to check. */
const CHOICE_YEARS = ["S3", "S4", "S5", "S6"];
function followsGroup(d, year, subjectId) {
  const sub = (d.subjects ?? []).find((s) => s.id === subjectId);
  return !CHOICE_YEARS.includes(year) || !!sub?.core;
}
function draftFromChoices(d, year, subjectId, exceptSetId) {
  const ch = d.subjectChoices ?? {};
  const taken = new Set((d.sets ?? []).filter((o) => o.id !== exceptSetId && o.source === "choices" && o.year === year && o.subjectId === subjectId).flatMap((o) => o.pupilIds));
  return d.pupils.filter((p) => p.year === year && (ch[p.id] ?? []).includes(subjectId) && !taken.has(p.id)).map((p) => p.id);
}
function SetEditor({ set: s, onClose: close }) {
  const { data: d, update, user, toast } = ge();
  const isNew = !s;
  const subjects = [...(d.subjects ?? [])].sort((a, b) => subjectOrder(a.id) - subjectOrder(b.id) || a.name.localeCompare(b.name));
  const [subjectId, setSubjectId] = W.useState(s?.subjectId ?? "");
  const [year, setYear] = W.useState(s?.year ?? "S3");
  const [name, setName] = W.useState(s?.name ?? "");
  const [teachers, setTeachers] = W.useState(s?.teacherIds ?? []);
  const [err, setErr] = W.useState("");
  const subj = subjects.find((x) => x.id === subjectId);
  const group = followsGroup(d, year, subjectId);
  const regGroup = d.groups.find((g) => g.kind === "registration" && g.name === year);
  const siblings = (d.sets ?? []).filter((o) => o.id !== s?.id && o.year === year && o.subjectId === subjectId);
  const suggestedName = subj ? `${year} ${subj.name}${siblings.length ? ` ${String.fromCharCode(65 + siblings.length)}` : ""}` : "";
  const draft = isNew && subj && !group ? draftFromChoices(d, year, subjectId) : [];
  const staff = activeStaff(d)
    .filter((x) => x.roles.includes("teacher"))
    .sort((a, b) => a.lastName.localeCompare(b.lastName));
  const save = () => {
    if (!subjectId) return setErr("Choose a subject.");
    if (isNew && group && siblings.length) return setErr(`${siblings[0].name} already covers everyone in ${year}, because ${subj.name} in ${year} follows the registration group. Change its teachers instead.`);
    const clean = (name || suggestedName).trim();
    if ((d.sets ?? []).some((o) => o.id !== s?.id && o.name.toLowerCase() === clean.toLowerCase())) return setErr("There's already a set with that name.");
    const at = new Date().toISOString().slice(0, 19);
    if (isNew) {
      const rec = group
        ? { id: `set-${Date.now().toString(36)}`, name: clean, year, subjectId, teacherIds: teachers, source: "group", groupId: regGroup?.id ?? "", pupilIds: [], status: "automatic" }
        : { id: `set-${Date.now().toString(36)}`, name: clean, year, subjectId, teacherIds: teachers, source: "choices", pupilIds: draft, status: "to-check" };
      update((x) => ({ ...x, sets: [...(x.sets ?? []), rec], peopleLog: [...(x.peopleLog ?? []), { at, by: user.id, field: "Set added", from: "", to: clean }] }));
      toast(group ? `Added ${clean}. It follows ${year}'s registration group.` : `Added ${clean} with ${draft.length} pupils from their choices. ${teachers.length ? "It's waiting for the teacher to check." : "Choose a teacher so it can be checked."}`);
    } else {
      update((x) => ({ ...x, sets: x.sets.map((o) => (o.id === s.id ? { ...o, name: clean, teacherIds: teachers } : o)), peopleLog: [...(x.peopleLog ?? []), { at, by: user.id, field: "Set changed", from: s.name, to: clean }] }));
      toast(`Saved ${clean}`);
    }
    close();
  };
  const remove = () => {
    update((x) => ({ ...x, sets: x.sets.filter((o) => o.id !== s.id), peopleLog: [...(x.peopleLog ?? []), { at: new Date().toISOString().slice(0, 19), by: user.id, field: "Set removed", from: s.name, to: "" }] }));
    toast(`Removed ${s.name}`);
    close();
  };
  return r.jsxs(Qt, {
    title: isNew ? "Add a set" : `Edit ${s.name}`,
    onClose: close,
    footer: r.jsxs(r.Fragment, {
      children: [
        !isNew && r.jsx(gl, { label: "Remove set", confirmLabel: "Yes, remove it", onConfirm: remove, danger: !0 }),
        r.jsx("span", { className: "spacer" }),
        r.jsx("button", { type: "button", className: "btn ghost", onClick: close, children: "Cancel" }),
        r.jsx("button", { type: "button", className: "btn primary", onClick: save, children: isNew ? "Add set" : "Save changes" }),
      ],
    }),
    children: [
      r.jsxs("div", {
        className: "roll-fields",
        children: [
          r.jsxs("label", {
            className: "field",
            children: [
              r.jsx("span", { className: "field-label", children: "Subject" }),
              r.jsxs("select", { id: "set-subject", value: subjectId, disabled: !isNew, onChange: (e) => setSubjectId(e.target.value), children: [r.jsx("option", { value: "", children: "Choose a subject" }), ...subjects.map((x) => r.jsx("option", { value: x.id, children: x.name }, x.id))] }),
            ],
          }),
          r.jsxs("label", {
            className: "field",
            children: [r.jsx("span", { className: "field-label", children: "Year" }), r.jsx("select", { id: "set-year", value: year, disabled: !isNew, onChange: (e) => setYear(e.target.value), children: Ht.map((y) => r.jsx("option", { value: y, children: y }, y)) })],
          }),
        ],
      }),
      r.jsxs("label", {
        className: "field",
        children: [r.jsx("span", { className: "field-label", children: "Name" }), r.jsx("input", { id: "set-name", value: name, placeholder: suggestedName || "For example S4 Biology B", onChange: (e) => setName(e.target.value) })],
      }),
      subj &&
        r.jsx("p", {
          className: "notice",
          children: group
            ? `${subj.name} in ${year} follows the registration group, so everyone in ${year} is on this set automatically.`
            : isNew
              ? `${draft.length === 1 ? `1 ${year} pupil chose ${subj.name} and isn't` : `${draft.length} ${year} pupils chose ${subj.name} and aren't`} on another ${subj.name} set. They start on this list, and the teacher then checks it.${siblings.length ? " Splitting a subject into more sets? Move pupils between lists from each set's own page." : ""}`
              : "Change who is on the list from the set's own page.",
        }),
      r.jsx("h3", { className: "sub-title", children: `Taught by (${teachers.length})` }),
      r.jsx("div", {
        className: "check-grid",
        children: staff.map((x) =>
          r.jsxs(
            "label",
            {
              className: "check",
              children: [r.jsx("input", { type: "checkbox", checked: teachers.includes(x.id), onChange: () => setTeachers((t) => (t.includes(x.id) ? t.filter((y) => y !== x.id) : [...t, x.id])) }), r.jsx("span", { children: `${x.title} ${x.lastName}` })],
            },
            x.id,
          ),
        ),
      }),
      err && r.jsx("p", { className: "error", role: "alert", children: err }),
    ],
  });
}

/* Reads an options spreadsheet: first name, last name, year, then any columns of subject names */
function parseOptionsCsv(text) {
  const rows = [];
  for (const line of text.replace(/^﻿/, "").split(/\r?\n/)) {
    if (!line.trim()) continue;
    const cells = [];
    let cur = "",
      quoted = !1;
    for (let k = 0; k < line.length; k++) {
      const c = line[k];
      if (quoted) c === '"' ? (line[k + 1] === '"' ? ((cur += '"'), k++) : (quoted = !1)) : (cur += c);
      else if (c === '"') quoted = !0;
      else if (c === "," || c === "\t") cells.push(cur), (cur = "");
      else cur += c;
    }
    cells.push(cur);
    rows.push(cells.map((x) => x.trim()));
  }
  return rows;
}
function readChoices(d, text) {
  const rows = parseOptionsCsv(text);
  if (!rows.length) return { changes: [], errors: ["Paste the spreadsheet or choose a file first."] };
  const head = rows[0].map((h) => h.toLowerCase().replace(/[^a-z]/g, ""));
  const fi = head.findIndex((h) => h === "firstname" || h === "forename"),
    li = head.findIndex((h) => h === "lastname" || h === "surname"),
    yi = head.findIndex((h) => h === "year");
  if (fi < 0 || li < 0) return { changes: [], errors: ["The first row needs columns called first_name and last_name (year is optional). The other columns hold subject names."] };
  const subjectCols = head.map((_, k) => k).filter((k) => ![fi, li, yi].includes(k));
  const subjByName = new Map((d.subjects ?? []).flatMap((x) => [[x.name.toLowerCase(), x.id], [x.id, x.id]]));
  const changes = [],
    errors = [];
  rows.slice(1).forEach((cells, n) => {
    const line = n + 2;
    const first = (cells[fi] ?? "").toLowerCase(),
      last = (cells[li] ?? "").toLowerCase(),
      yr = (cells[yi] ?? "").toUpperCase();
    const p = d.pupils.find((x) => x.firstName.toLowerCase() === first && x.lastName.toLowerCase() === last && (yi < 0 || !yr || x.year === yr));
    if (!p) return errors.push(`Row ${line}: no pupil called ${cells[fi]} ${cells[li]}${yr ? ` in ${yr}` : ""}.`);
    const ids = [],
      unknown = [];
    for (const k of subjectCols) {
      const v = (cells[k] ?? "").trim();
      if (!v) continue;
      const id = subjByName.get(v.toLowerCase());
      id ? ids.includes(id) || ids.push(id) : unknown.push(v);
    }
    if (unknown.length) errors.push(`Row ${line}: ${unknown.map((u) => `"${u}"`).join(", ")} ${unknown.length === 1 ? "isn't a subject" : "aren't subjects"} here. Add ${unknown.length === 1 ? "it" : "them"} below, or fix the spelling.`);
    changes.push({ pupil: p, subjects: ids });
  });
  return { changes, errors };
}

function SubjectChoices({ onBack }) {
  const { data: d, update, user, toast } = ge();
  const [year, setYear] = W.useState("S4");
  const [text, setText] = W.useState("");
  const [preview, setPreview] = W.useState(null);
  const [newSubject, setNewSubject] = W.useState("");
  const ch = d.subjectChoices ?? {};
  const subjects = [...(d.subjects ?? [])].filter((x) => !x.core).sort((a, b) => subjectOrder(a.id) - subjectOrder(b.id) || a.name.localeCompare(b.name));
  const pupils = d.pupils.filter((p) => p.year === year).sort(byPupilName);
  const expected = ELECTIVES_BY_YEAR[year] ?? 0;
  const flip = (p, sid) => {
    const mine = ch[p.id] ?? [];
    const next = mine.includes(sid) ? mine.filter((x) => x !== sid) : [...mine, sid];
    update((x) => ({ ...x, subjectChoices: { ...(x.subjectChoices ?? {}), [p.id]: next } }));
  };
  const check = (t) => (setText(t), setPreview(t.trim() ? readChoices(d, t) : null));
  const onFile = (f) => {
    if (!f) return;
    const rd = new FileReader();
    rd.onload = () => check(String(rd.result ?? ""));
    rd.readAsText(f);
  };
  const apply = () => {
    update((x) => {
      const next = { ...(x.subjectChoices ?? {}) };
      for (const c of preview.changes) next[c.pupil.id] = c.subjects;
      return { ...x, subjectChoices: next, peopleLog: [...(x.peopleLog ?? []), { at: new Date().toISOString().slice(0, 19), by: user.id, field: "Subject choices imported", from: "", to: `${preview.changes.length} pupils` }] };
    });
    toast(`Choices updated for ${preview.changes.length} pupils. Check Pupils to sort out on the Sets page.`);
    setPreview(null);
    setText("");
  };
  const addSubject = () => {
    const nm = newSubject.trim();
    if (!nm) return;
    const id = nm.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    if ((d.subjects ?? []).some((x) => x.id === id || x.name.toLowerCase() === nm.toLowerCase())) return toast(`${nm} is already a subject`);
    update((x) => ({ ...x, subjects: [...(x.subjects ?? []), { id, name: nm, core: !1 }] }));
    setNewSubject("");
    toast(`Added ${nm}`);
  };
  return r.jsxs("div", {
    className: "stack",
    children: [
      r.jsx("button", { type: "button", className: "btn ghost small back", onClick: onBack, children: "← Sets" }),
      r.jsx(jt, { title: "Subject choices", summary: "What each S3 to S6 pupil has chosen, besides English and Maths. Sets are drafted from these, and the Sets page flags anyone whose list doesn't match." }),
      r.jsxs("section", {
        className: "card",
        children: [
          r.jsxs("div", {
            className: "card-head",
            children: [
              r.jsx("h2", { className: "section-title", children: "Choices by year" }),
              r.jsx("div", { className: "segmented", role: "group", "aria-label": "Year", children: CHOICE_YEARS.map((y) => r.jsx("button", { type: "button", className: y === year ? "seg active" : "seg", "aria-pressed": y === year, onClick: () => setYear(y), children: y }, y)) }),
            ],
          }),
          r.jsx("p", { className: "muted small-text", children: `${year} pupils choose ${expected} subjects. Counts that don't match are marked. Changes save as you tick.` }),
          r.jsx("div", {
            className: "table-wrap choice-wrap",
            children: r.jsxs("table", {
              className: "table compact choice-table",
              children: [
                r.jsx("thead", { children: r.jsxs("tr", { children: [r.jsx("th", { scope: "col", children: "Pupil" }), ...subjects.map((x) => r.jsx("th", { scope: "col", className: "choice-col", children: r.jsx("span", { children: x.name }) }, x.id)), r.jsx("th", { scope: "col", className: "num", children: "Total" })] }) }),
                r.jsxs("tbody", {
                  children: [
                    ...pupils.map((p) => {
                      const mine = ch[p.id] ?? [];
                      const n = subjects.filter((x) => mine.includes(x.id)).length;
                      return r.jsxs(
                        "tr",
                        {
                          children: [
                            r.jsx("th", { scope: "row", className: "choice-name", children: `${p.lastName}, ${p.firstName}` }),
                            ...subjects.map((x) => r.jsx("td", { className: "choice-col", children: r.jsx("input", { type: "checkbox", checked: mine.includes(x.id), "aria-label": `${ae(p)}: ${x.name}`, onChange: () => flip(p, x.id) }) }, x.id)),
                            r.jsx("td", { className: "num", children: r.jsx("span", { className: n === expected ? "mono" : "pill warn", children: n }) }),
                          ],
                        },
                        p.id,
                      );
                    }),
                    r.jsxs("tr", { className: "choice-totals", children: [r.jsx("th", { scope: "row", children: "Pupils" }), ...subjects.map((x) => r.jsx("td", { className: "choice-col mono", children: pupils.filter((p) => (ch[p.id] ?? []).includes(x.id)).length }, x.id)), r.jsx("td", {})] }),
                  ],
                }),
              ],
            }),
          }),
        ],
      }),
      r.jsxs("section", {
        className: "card",
        children: [
          r.jsx("h2", { className: "section-title", children: "Import from the options spreadsheet" }),
          r.jsxs("p", { className: "muted small-text", children: ["Save it as CSV with columns ", r.jsx("span", { className: "mono", children: "first_name, last_name, year" }), ", then one column per choice holding the subject's name (for example Biology). Each pupil in the file has their choices replaced; everyone else is left alone."] }),
          r.jsxs("div", {
            className: "import-row",
            children: [
              r.jsxs("label", { className: "btn", children: ["Choose CSV file", r.jsx("input", { type: "file", accept: ".csv,text/csv,text/plain", className: "visually-hidden", onChange: (e) => onFile(e.target.files?.[0]) })] }),
              r.jsx("button", { type: "button", className: "btn ghost", onClick: () => check(`first_name,last_name,year,choice_1,choice_2,choice_3,choice_4,choice_5\n${pupils.slice(0, 2).map((p) => `${p.firstName},${p.lastName},${p.year},Biology,Chemistry,History,Art and Design,Computing Science`).join("\n")}`), children: "Try a sample" }),
            ],
          }),
          r.jsxs("label", { className: "field", children: [r.jsx("span", { className: "field-label", children: "Or paste it here" }), r.jsx("textarea", { id: "choices-import", rows: 4, className: "mono", value: text, onChange: (e) => check(e.target.value) })] }),
          preview &&
            r.jsxs("div", {
              className: "preview",
              "aria-live": "polite",
              children: [
                r.jsx("p", { children: r.jsx("strong", { children: `${preview.changes.length} pupil${preview.changes.length === 1 ? "" : "s"} to update` }) }),
                preview.errors.length > 0 && r.jsxs("div", { className: "error-list", children: [r.jsx("p", { className: "strong", children: "Check these:" }), r.jsx("ul", { children: preview.errors.slice(0, 12).map((e) => r.jsx("li", { children: e }, e)) })] }),
                r.jsx("button", { type: "button", className: "btn primary", disabled: !preview.changes.length, onClick: apply, children: `Update ${preview.changes.length} pupil${preview.changes.length === 1 ? "" : "s"}` }),
              ],
            }),
        ],
      }),
      r.jsxs("section", {
        className: "card",
        children: [
          r.jsx("h2", { className: "section-title", children: "Subjects" }),
          r.jsx("p", { className: "muted small-text", children: (d.subjects ?? []).map((x) => x.name).join(", ") }),
          r.jsxs("div", {
            className: "inline-form",
            children: [
              r.jsxs("label", { className: "field grow", children: [r.jsx("span", { className: "field-label", children: "Add a subject" }), r.jsx("input", { id: "new-subject", value: newSubject, placeholder: "For example Graphic Communication", onChange: (e) => setNewSubject(e.target.value) })] }),
              r.jsx("button", { type: "button", className: "btn primary", disabled: !newSubject.trim(), onClick: addSubject, children: "Add subject" }),
            ],
          }),
        ],
      }),
    ],
  });
}

function SetsPage() {
  const { data: d, user, can } = ge();
  const [open, setOpen] = W.useState(null);
  const [setupEdit, setSetupEdit] = W.useState(null);
  const [choicesView, setChoicesView] = W.useState(!1);
  const canSetUp = can("sets");
  const [year, setYear] = W.useState("all");
  const [status, setStatus] = W.useState("all");
  const sets = [...(d.sets ?? [])].sort(setOrder);
  const mine = sets.filter((s) => s.teacherIds.includes(user.id));
  const myToCheck = mine.filter((s) => s.status === "to-check").length;
  const office = can("office");
  const problems = office ? setProblems(d) : [];
  const count = (st) => sets.filter((s) => s.status === st).length;
  const shown = sets.filter(
    (s) => (year === "all" || s.year === year) && (status === "all" || s.status === status),
  );
  const current = sets.find((s) => s.id === open) ?? null;
  if (choicesView) return r.jsx(SubjectChoices, { onBack: () => setChoicesView(!1) });
  const problemText = {
    missing: "chose this subject but isn't on the list",
    extra: "is on the list but didn't choose this subject",
    double: "is on two lists for the same subject",
  };
  return r.jsxs("div", {
    className: "stack",
    children: [
      r.jsx(jt, {
        title: "Sets",
        summary:
          "S1 and S2 sets follow the registration group, and so do English and Maths in S3 to S6. Other senior sets are drafted from pupils' subject choices, then each teacher checks their own lists.",
        actions:
          canSetUp &&
          r.jsxs("div", { className: "page-actions", children: [r.jsx("button", { type: "button", className: "btn", onClick: () => setChoicesView(!0), children: "Subject choices" }), r.jsx("button", { type: "button", className: "btn primary", onClick: () => setSetupEdit("new"), children: "Add a set" })] }),
      }),
      setupEdit && r.jsx(SetEditor, { set: setupEdit === "new" ? null : setupEdit, onClose: () => setSetupEdit(null) }),
      mine.length > 0 &&
        r.jsxs("section", {
          className: "stack-tight",
          children: [
            r.jsx("h2", { className: "section-title", children: "Your sets" }),
            myToCheck > 0
              ? r.jsx("p", {
                  className: "notice",
                  children: `You have ${myToCheck} list${myToCheck === 1 ? "" : "s"} to check. Open each one, untick anyone who isn't in your class, add anyone missing, then confirm.`,
                })
              : r.jsx("p", { className: "muted", children: "All your lists are confirmed or automatic. Thank you." }),
            r.jsx("div", {
              className: "group-grid",
              children: mine.map((s) => r.jsx(SetCard, { set: s, onOpen: setOpen }, s.id)),
            }),
          ],
        }),
      mine.length === 0 &&
        !office &&
        r.jsx("p", { className: "muted", children: "You don't teach any subject sets in this demo." }),
      office &&
        r.jsxs("section", {
          className: "stack-tight",
          children: [
            r.jsx("h2", { className: "section-title", children: "All sets" }),
            r.jsxs("div", {
              className: "tiles",
              children: [
                r.jsxs("div", { className: "tile tone-late", children: [r.jsx("span", { className: "tile-figure", children: count("to-check") }), r.jsx("span", { className: "tile-label", children: "Waiting for a teacher" })] }),
                r.jsxs("div", { className: "tile tone-present", children: [r.jsx("span", { className: "tile-figure", children: count("confirmed") }), r.jsx("span", { className: "tile-label", children: "Confirmed" })] }),
                r.jsxs("div", { className: "tile tone-none", children: [r.jsx("span", { className: "tile-figure", children: count("automatic") }), r.jsx("span", { className: "tile-label", children: "Automatic" })] }),
                r.jsxs("div", { className: `tile tone-unexplained ${problems.length ? "alert" : ""}`, children: [r.jsx("span", { className: "tile-figure", children: problems.length }), r.jsx("span", { className: "tile-label", children: "Pupils to sort out" })] }),
              ],
            }),
            problems.length > 0 &&
              r.jsxs("div", {
                className: "card",
                children: [
                  r.jsx("h3", { className: "sub-title", children: "Checks against subject choices" }),
                  r.jsx("ul", {
                    className: "roster",
                    children: problems.map((x, k) =>
                      r.jsxs(
                        "li",
                        {
                          children: [
                            r.jsx(rt, { name: ae(x.pupil), small: !0 }),
                            r.jsxs("span", {
                              className: "roster-name",
                              children: [r.jsx("strong", { children: ae(x.pupil) }), ` (${x.pupil.year}) ${problemText[x.kind]}: `, x.set.name.replace(`${x.set.year} `, "")],
                            }),
                            r.jsx("button", { type: "button", className: "btn small", onClick: () => setOpen(x.set.id), children: "Open list" }),
                          ],
                        },
                        k,
                      ),
                    ),
                  }),
                ],
              }),
            r.jsxs("div", {
              className: "filters",
              children: [
                r.jsxs("label", {
                  className: "field",
                  children: [
                    r.jsx("span", { className: "field-label", children: "Year" }),
                    r.jsxs("select", {
                      value: year,
                      onChange: (e) => setYear(e.target.value),
                      children: [r.jsx("option", { value: "all", children: "All years" }), ...Ht.map((y) => r.jsx("option", { value: y, children: y }, y))],
                    }),
                  ],
                }),
                r.jsxs("label", {
                  className: "field",
                  children: [
                    r.jsx("span", { className: "field-label", children: "Status" }),
                    r.jsxs("select", {
                      value: status,
                      onChange: (e) => setStatus(e.target.value),
                      children: [
                        r.jsx("option", { value: "all", children: "Any status" }),
                        r.jsx("option", { value: "to-check", children: "Needs checking" }),
                        r.jsx("option", { value: "confirmed", children: "Confirmed" }),
                        r.jsx("option", { value: "automatic", children: "Automatic" }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
            r.jsx("div", {
              className: "table-wrap",
              children: r.jsxs("table", {
                className: "table",
                children: [
                  r.jsx("thead", {
                    children: r.jsxs("tr", {
                      children: [
                        r.jsx("th", { scope: "col", children: "Set" }),
                        r.jsx("th", { scope: "col", className: "hide-sm", children: "Teacher" }),
                        r.jsx("th", { scope: "col", className: "num", children: "Pupils" }),
                        r.jsx("th", { scope: "col", children: "Status" }),
                        r.jsx("th", { scope: "col", className: "hide-sm", children: "Confirmed by" }),
                      ],
                    }),
                  }),
                  r.jsx("tbody", {
                    children: shown.map((s) =>
                      r.jsxs(
                        "tr",
                        {
                          children: [
                            r.jsx("td", {
                              children: r.jsx("button", {
                                type: "button",
                                className: "row-link",
                                onClick: () => setOpen(s.id),
                                children: r.jsx("span", { className: "strong", children: s.name }),
                              }),
                            }),
                            r.jsx("td", { className: "hide-sm", children: setTeachers(d, s) }),
                            r.jsx("td", { className: "num mono", children: setPupils(d, s).length }),
                            r.jsx("td", { children: r.jsx(SetStatus, { set: s }) }),
                            r.jsx("td", {
                              className: "hide-sm muted small-text",
                              children: s.status === "confirmed" ? `${staffShort(d, s.confirmedBy)}, ${shortWhen(s.confirmedAt)}` : "",
                            }),
                          ],
                        },
                        s.id,
                      ),
                    ),
                  }),
                ],
              }),
            }),
          ],
        }),
      r.jsxs("section", {
        className: "card",
        children: [
          r.jsx("h2", { className: "section-title", children: "How sets are made" }),
          r.jsxs("ol", {
            className: "how-list",
            children: [
              r.jsx("li", { children: "S1 and S2 sets copy the registration group automatically. Nobody has to do anything." }),
              r.jsx("li", { children: "English and Maths in S3 to S6 also copy the year group." }),
              r.jsx("li", { children: "Other senior sets are drafted from the subject choice form pupils already fill in." }),
              r.jsx("li", { children: "Each teacher checks their draft lists: untick, add, confirm. Checking takes a minute or two a list." }),
              r.jsx("li", { children: "The office sees anyone who chose a subject but isn't on a list, or is on a list they didn't choose." }),
            ],
          }),
        ],
      }),
      current && r.jsx(SetPanel, { set: current, onClose: () => setOpen(null) }, current.id),
    ],
  });
}

function contactPills(l) {
  return r.jsxs("span", {
    className: "pills",
    children: [
      l.livesWith && r.jsx("span", { className: "pill good", children: "Lives with" }),
      l.responsibility && r.jsx("span", { className: "pill role-office", children: "Parental responsibility" }),
      !l.responsibility && r.jsx("span", { className: "pill neutral", children: "Emergency contact" }),
    ],
  });
}
function receivesText(l) {
  const g = l.receives ?? {};
  const list = [g.reports && "reports", g.letters && "letters", g.portal && "portal access"].filter(Boolean);
  return list.length ? `Gets ${list.join(", ")}` : "Contacted in an emergency only";
}

function PupilPeople({ pupil: p }) {
  const { data: d, can } = ge();
  const full = can("contacts");
  const links = (d.parentLinks ?? []).filter((l) => l.pupilId === p.id).sort((a, b) => a.priority - b.priority);
  const sets = (d.sets ?? []).filter((s) => setPupils(d, s).some((x) => x.id === p.id)).sort(setOrder);
  return r.jsxs(r.Fragment, {
    children: [
      r.jsx("h3", { className: "sub-title", children: "Parents and carers" }),
      links.length === 0
        ? r.jsx("p", { className: "notice", children: "No contacts on file. The office should add at least one before the pupil's first day." })
        : r.jsx("ul", {
            className: "contact-list",
            children: links.map((l) => {
              const c = d.parents.find((x) => x.id === l.contactId);
              return c
                ? r.jsxs(
                    "li",
                    {
                      children: [
                        r.jsx("span", { className: "mono muted", children: l.priority }),
                        r.jsxs("span", {
                          className: "contact-main",
                          children: [
                            r.jsxs("span", { children: [r.jsxs("strong", { children: [c.title, " ", c.firstName, " ", c.lastName] }), " · ", l.relationship] }),
                            contactPills(l),
                            full
                              ? r.jsxs("span", { className: "small-text muted", children: [c.phone, " · ", c.email, " · ", c.town] })
                              : null,
                            full ? r.jsx("span", { className: "small-text muted", children: receivesText(l) }) : null,
                          ],
                        }),
                      ],
                    },
                    l.contactId,
                  )
                : null;
            }),
          }),
      !full && links.length > 0 && r.jsx("p", { className: "muted small-text", children: "Phone numbers and emails are visible to the office, boarding staff and senior leaders." }),
      sets.length > 0 &&
        r.jsxs(r.Fragment, {
          children: [
            r.jsx("h3", { className: "sub-title", children: "Classes" }),
            r.jsx("ul", {
              className: "mini-list",
              children: sets.map((s) =>
                r.jsxs(
                  "li",
                  {
                    children: [
                      r.jsx("span", { children: s.name.replace(`${s.year} `, "") }),
                      r.jsx("span", { className: "muted", children: setTeachers(d, s) }),
                    ],
                  },
                  s.id,
                ),
              ),
            }),
          ],
        }),
    ],
  });
}

function familiesOf(d) {
  const fams = new Map();
  for (const c of d.parents ?? []) {
    fams.has(c.familyId) || fams.set(c.familyId, { id: c.familyId, contacts: [], children: [] });
    fams.get(c.familyId).contacts.push(c);
  }
  for (const f of fams.values()) {
    const ids = new Set(f.contacts.map((c) => c.id));
    const kids = new Set((d.parentLinks ?? []).filter((l) => ids.has(l.contactId)).map((l) => l.pupilId));
    f.children = d.pupils.filter((p) => kids.has(p.id)).sort((a, b) => [...Pt, ...Ht].indexOf(b.year) - [...Pt, ...Ht].indexOf(a.year));
    f.households = new Set(f.contacts.filter((c) => c.household !== "C").map((c) => c.household)).size;
  }
  return [...fams.values()].filter((f) => f.children.length > 0);
}
function familyName(f) {
  const main = f.contacts.filter((c) => c.household !== "C");
  if (main.length === 2 && main[0].lastName === main[1].lastName && f.households === 1)
    return `${main[0].firstName} and ${main[1].firstName} ${main[0].lastName}`;
  return main.map((c) => `${c.firstName} ${c.lastName}`).join(" and ");
}

function FamiliesPage() {
  const { data: d } = ge();
  const [q, setQ] = W.useState("");
  const [open, setOpen] = W.useState(null);
  const [limit, setLimit] = W.useState(40);
  const fams = W.useMemo(() => familiesOf(d), [d]);
  const linked = new Set((d.parentLinks ?? []).map((l) => l.pupilId));
  const none = d.pupils.filter((p) => !linked.has(p.id)).sort(byPupilName);
  const term = q.trim().toLowerCase();
  const shown = fams
    .filter(
      (f) =>
        !term ||
        f.contacts.some((c) => `${c.firstName} ${c.lastName}`.toLowerCase().includes(term)) ||
        f.children.some((p) => ae(p).toLowerCase().includes(term)),
    )
    .sort((a, b) => a.children[0].lastName.localeCompare(b.children[0].lastName));
  const current = fams.find((f) => f.id === open) ?? null;
  const siblings = fams.filter((f) => f.children.length > 1).length;
  const twoHomes = fams.filter((f) => f.households > 1).length;
  const linkFor = (pid, cid) => (d.parentLinks ?? []).find((l) => l.pupilId === pid && l.contactId === cid);
  return r.jsxs("div", {
    className: "stack",
    children: [
      r.jsx(jt, {
        title: "Families",
        summary:
          "Parents, carers and emergency contacts, each linked to their children. One parent can have several children, and one child can have two households.",
      }),
      r.jsxs("div", {
        className: "tiles",
        children: [
          r.jsxs("div", { className: "tile tone-info", children: [r.jsx("span", { className: "tile-figure", children: fams.length }), r.jsx("span", { className: "tile-label", children: "Families" })] }),
          r.jsxs("div", { className: "tile tone-authorised", children: [r.jsx("span", { className: "tile-figure", children: (d.parents ?? []).length }), r.jsx("span", { className: "tile-label", children: "Contacts" })] }),
          r.jsxs("div", { className: "tile tone-present", children: [r.jsx("span", { className: "tile-figure", children: siblings }), r.jsx("span", { className: "tile-label", children: "Families with siblings here" })] }),
          r.jsxs("div", { className: "tile tone-none", children: [r.jsx("span", { className: "tile-figure", children: twoHomes }), r.jsx("span", { className: "tile-label", children: "Two households" })] }),
          r.jsxs("div", { className: `tile tone-unexplained ${none.length ? "alert" : ""}`, children: [r.jsx("span", { className: "tile-figure", children: none.length }), r.jsx("span", { className: "tile-label", children: "Pupils with no contact" })] }),
        ],
      }),
      none.length > 0 &&
        r.jsxs("p", {
          className: "notice",
          children: [r.jsx("strong", { children: "No contact on file: " }), none.map((p) => `${ae(p)} (${p.year})`).join(", ")],
        }),
      r.jsx("div", {
        className: "filters",
        children: r.jsxs("label", {
          className: "field grow",
          children: [
            r.jsx("span", { className: "field-label", children: "Find a family" }),
            r.jsx("input", { type: "search", value: q, placeholder: "Search by parent or pupil name", onChange: (e) => setQ(e.target.value) }),
          ],
        }),
      }),
      r.jsx("div", {
        className: "table-wrap",
        children: r.jsxs("table", {
          className: "table",
          children: [
            r.jsx("thead", {
              children: r.jsxs("tr", {
                children: [
                  r.jsx("th", { scope: "col", children: "Parents and carers" }),
                  r.jsx("th", { scope: "col", children: "Children" }),
                  r.jsx("th", { scope: "col", className: "hide-sm", children: "Notes" }),
                ],
              }),
            }),
            r.jsx("tbody", {
              children: shown.slice(0, limit).map((f) =>
                r.jsxs(
                  "tr",
                  {
                    children: [
                      r.jsx("td", {
                        children: r.jsx("button", {
                          type: "button",
                          className: "row-link",
                          onClick: () => setOpen(f.id),
                          children: r.jsx("span", { className: "strong", children: familyName(f) }),
                        }),
                      }),
                      r.jsx("td", { children: f.children.map((p) => `${p.firstName} (${p.year})`).join(", ") }),
                      r.jsx("td", {
                        className: "hide-sm",
                        children: r.jsxs("span", {
                          className: "pills",
                          children: [
                            f.households > 1 && r.jsx("span", { className: "pill warn", children: "Two households" }),
                            f.children.some((p) => p.boarding !== "none") && r.jsx("span", { className: "pill boarding-full", children: "Boarder" }),
                            f.contacts.some((c) => c.household === "C") && r.jsx("span", { className: "pill neutral", children: "Emergency contact" }),
                          ],
                        }),
                      }),
                    ],
                  },
                  f.id,
                ),
              ),
            }),
          ],
        }),
      }),
      shown.length > limit &&
        r.jsx("button", { type: "button", className: "btn", onClick: () => setLimit((n) => n + 40), children: "Show more" }),
      r.jsx("p", {
        className: "muted small-text",
        children:
          "Read-only in this demo. In the finished system the office keeps these up to date, and parents could check their own details through the portal.",
      }),
      current &&
        r.jsxs(Qt, {
          title: familyName(current),
          onClose: () => setOpen(null),
          children: [
            r.jsx("h3", { className: "sub-title", children: "Children" }),
            r.jsx("ul", {
              className: "roster",
              children: current.children.map((p) =>
                r.jsxs(
                  "li",
                  {
                    children: [
                      r.jsx(rt, { name: ae(p), small: !0 }),
                      r.jsxs("span", { className: "roster-name", children: [p.firstName, " ", p.lastName] }),
                      r.jsx("span", { className: "mono muted", children: p.year }),
                      r.jsx(Yr, { type: p.boarding }),
                    ],
                  },
                  p.id,
                ),
              ),
            }),
            r.jsx("h3", { className: "sub-title", children: "Contacts" }),
            r.jsx("ul", {
              className: "contact-list",
              children: current.contacts.map((c) => {
                const l = linkFor(current.children[0].id, c.id);
                return r.jsxs(
                  "li",
                  {
                    children: [
                      r.jsx(rt, { name: `${c.firstName} ${c.lastName}`, small: !0 }),
                      r.jsxs("span", {
                        className: "contact-main",
                        children: [
                          r.jsxs("span", { children: [r.jsxs("strong", { children: [c.title, " ", c.firstName, " ", c.lastName] }), l ? ` · ${l.relationship}` : ""] }),
                          l && contactPills(l),
                          r.jsxs("span", { className: "small-text muted", children: [c.phone, " · ", c.email] }),
                          r.jsxs("span", { className: "small-text muted", children: [c.town, c.household === "B" ? " (second household)" : "", l ? ` · ${receivesText(l)}` : ""] }),
                          r.jsx("span", { children: r.jsx(SarButton, { kind: "contact", subject: c }) }),
                        ],
                      }),
                    ],
                  },
                  c.id,
                );
              }),
            }),
          ],
        }),
    ],
  });
}

/* ===== Joiners, leavers and rollover: screens (added November 2026) ===== */
function fmtDay(s) {
  return s ? pl(s).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "";
}
function isShortStay(p) {
  if (!p.leaveDate || !p.startDate) return !1;
  return (pl(p.leaveDate) - pl(p.startDate)) / 864e5 < 300;
}

function RollFields({ value: h, set: L, isNew }) {
  return r.jsxs(r.Fragment, {
    children: [
      r.jsx("h3", { className: "sub-title", children: "Time at school" }),
      r.jsxs("div", {
        className: "roll-fields",
        children: [
          r.jsxs("label", {
            className: "field",
            children: [
              r.jsx("span", { className: "field-label", children: "Start date" }),
              r.jsx("input", { type: "date", value: h.startDate ?? "", onChange: (e) => L("startDate", e.target.value) }),
            ],
          }),
          r.jsxs("label", {
            className: "field",
            children: [
              r.jsx("span", { className: "field-label", children: "Leaving date (if known)" }),
              r.jsx("input", { type: "date", value: h.leaveDate ?? "", onChange: (e) => L("leaveDate", e.target.value) }),
            ],
          }),
          r.jsxs("label", {
            className: "field span-2",
            children: [
              r.jsx("span", { className: "field-label", children: "Scottish Candidate Number (optional)" }),
              r.jsx("input", {
                type: "text",
                inputMode: "numeric",
                value: h.scn ?? "",
                placeholder: "Leave blank if the pupil doesn't have one",
                onChange: (e) => L("scn", e.target.value.replace(/\s/g, "")),
              }),
            ],
          }),
        ],
      }),
      r.jsx("p", {
        className: "muted small-text",
        children: isNew
          ? "A pupil with a start date in the future goes on the starting-soon list and appears on registers from that day. For a pupil coming for a term or two, enter the leaving date now."
          : "Pupils come off the registers the day after their leaving date. Their record and attendance are kept.",
      }),
    ],
  });
}

function PupilHistory({ pupil: p }) {
  const { data: d, can } = ge();
  const gname = (gid) => (d.groups.find((g) => g.id === gid) ?? {}).name ?? gid;
  const ms = p.memberships ?? [];
  const log = (d.peopleLog ?? []).filter((x) => x.pupilId === p.id).slice(-6).reverse();
  return r.jsxs(r.Fragment, {
    children: [
      r.jsx("h3", { className: "sub-title", children: "At school" }),
      r.jsxs("p", {
        children: [
          p.startDate ? `Joined ${fmtDay(p.startDate)}` : "No start date recorded",
          p.leaveDate ? ` · leaving ${fmtDay(p.leaveDate)}` : "",
          isShortStay(p) ? " " : "",
          isShortStay(p) && r.jsx("span", { className: "pill warn", children: "Short stay" }),
          p.scn ? ` · SCN ${p.scn}` : "",
        ],
      }),
      ms.length > 0 &&
        r.jsx("ul", {
          className: "mini-list",
          children: ms.map((m, k) =>
            r.jsxs(
              "li",
              {
                children: [
                  r.jsx("span", { children: gname(m.groupId) }),
                  r.jsx("span", { className: "muted", children: `${fmtDay(m.from)} to ${m.to ? fmtDay(m.to) : "now"}` }),
                ],
              },
              k,
            ),
          ),
        }),
      can("office") &&
        log.length > 0 &&
        r.jsxs(r.Fragment, {
          children: [
            r.jsx("h3", { className: "sub-title", children: "Changes to this record" }),
            r.jsx("ul", {
              className: "mini-list",
              children: log.map((x, k) =>
                r.jsxs(
                  "li",
                  {
                    children: [
                      r.jsx("span", {
                        children: x.from || x.to ? `${x.field}: ${x.from ? `${x.from} → ` : ""}${x.to}` : x.field,
                      }),
                      r.jsx("span", { className: "muted", children: `${staffShort(d, x.by) || "Someone"}, ${shortWhen(x.at)}` }),
                    ],
                  },
                  k,
                ),
              ),
            }),
          ],
        }),
    ],
  });
}

function LeftPupilPanel({ pupil: p, onClose: close }) {
  const { update, user, can, toast } = ge();
  return r.jsxs(Qt, {
    title: ae(p),
    onClose: close,
    footer: can("editPupils")
      ? r.jsxs(r.Fragment, {
          children: [
            r.jsx("span", { className: "spacer" }),
            r.jsx(gl, {
              label: "Put back on the roll",
              confirmLabel: "Yes, put back",
              onConfirm: () => {
                update((E) => restorePupil(E, p.id, user));
                toast(`${ae(p)} is back on the roll`);
                close();
              },
            }),
          ],
        })
      : null,
    children: [
      r.jsxs("p", { className: "muted", children: [p.year, " · left ", fmtDay(p.leaveDate)] }),
      p.notes && r.jsx("p", { children: p.notes }),
      r.jsx(PupilHistory, { pupil: p }),
      r.jsx(WelfareView, { pupil: p }),
      r.jsx(SarButton, { kind: "pupil", subject: p }),
      r.jsx("p", {
        className: "muted small-text",
        children: "Kept for the school's records. Their registers and attendance stay in reports.",
      }),
    ],
  });
}

function RolloverPanel({ onClose: close }) {
  const { data: d, update, user, toast } = ge();
  const t = new Date();
  const defStart = `${t.getMonth() >= 7 ? t.getFullYear() + 1 : t.getFullYear()}-08-18`;
  const [start, setStart] = W.useState(defStart);
  const [plan, setPlan] = W.useState(() =>
    Object.fromEntries(
      d.pupils.map((p) => [
        p.id,
        !nextYearOf(p.year) || (p.leaveDate && p.leaveDate < defStart) ? "leave" : "up",
      ]),
    ),
  );
  const years = [...Pt, ...Ht].filter((y) => d.pupils.some((p) => p.year === y));
  const count = (a) => Object.values(plan).filter((x) => x === a).length;
  const set = (pid, a) => setPlan((x) => ({ ...x, [pid]: a }));
  const apply = () => {
    update((E) => runRollover(E, plan, start, user));
    toast("Rollover done. Senior set lists have gone back to teachers to check.");
    close();
  };
  return r.jsxs(Qt, {
    title: "Year-end rollover",
    onClose: close,
    footer: r.jsxs(r.Fragment, {
      children: [
        r.jsx("span", { className: "spacer" }),
        r.jsx("button", { type: "button", className: "btn ghost", onClick: close, children: "Cancel" }),
        r.jsx(gl, { label: "Run the rollover", confirmLabel: "Yes, run it", onConfirm: apply, danger: !0 }),
      ],
    }),
    children: [
      r.jsx("p", {
        className: "small-text muted",
        children:
          "Check the plan below. Everyone moves up a year unless you change it. Nothing happens until you press Run the rollover.",
      }),
      r.jsxs("label", {
        className: "field",
        children: [
          r.jsx("span", { className: "field-label", children: "First day of the new school year" }),
          r.jsx("input", { type: "date", value: start, onChange: (e) => setStart(e.target.value) }),
        ],
      }),
      r.jsxs("div", {
        className: "tiles",
        children: [
          r.jsxs("div", { className: "tile tone-present", children: [r.jsx("span", { className: "tile-figure", children: count("up") }), r.jsx("span", { className: "tile-label", children: "Move up a year" })] }),
          r.jsxs("div", { className: "tile tone-late", children: [r.jsx("span", { className: "tile-figure", children: count("repeat") }), r.jsx("span", { className: "tile-label", children: "Repeat the year" })] }),
          r.jsxs("div", { className: "tile tone-none", children: [r.jsx("span", { className: "tile-figure", children: count("leave") }), r.jsx("span", { className: "tile-label", children: "Leave" })] }),
        ],
      }),
      years.map((y) => {
        const ps = d.pupils.filter((p) => p.year === y).sort(byPupilName);
        const nxt = nextYearOf(y);
        const changed = ps.filter((p) => plan[p.id] !== (nxt ? "up" : "leave")).length;
        return r.jsxs(
          "details",
          {
            className: "roll-year",
            children: [
              r.jsxs("summary", {
                children: [
                  r.jsx("strong", { children: y }),
                  ` → ${nxt ?? "leave school"} · ${ps.length} pupils`,
                  changed ? ` · ${changed} different` : "",
                ],
              }),
              r.jsx("ul", {
                className: "roster",
                children: ps.map((p) =>
                  r.jsxs(
                    "li",
                    {
                      children: [
                        r.jsxs("span", {
                          className: "roster-name",
                          children: [p.firstName, " ", p.lastName, isShortStay(p) ? " (short stay)" : ""],
                        }),
                        r.jsxs("select", {
                          value: plan[p.id],
                          "aria-label": `Plan for ${ae(p)}`,
                          onChange: (e) => set(p.id, e.target.value),
                          children: [
                            nxt && r.jsx("option", { value: "up", children: `Moves to ${nxt}` }),
                            r.jsx("option", { value: "repeat", children: `Stays in ${y}` }),
                            r.jsx("option", { value: "leave", children: "Leaves" }),
                          ],
                        }),
                      ],
                    },
                    p.id,
                  ),
                ),
              }),
            ],
          },
          y,
        );
      }),
      r.jsx("h3", { className: "sub-title", children: "What happens" }),
      r.jsxs("ul", {
        className: "how-list",
        children: [
          r.jsx("li", { children: "Each pupil's year and registration group change, and their group history records the move." }),
          r.jsx("li", { children: "Leavers come off the roll. Their records, registers and attendance are kept." }),
          r.jsx("li", { children: "This year's registers stay as they are, so reports for this year still work." }),
          r.jsx("li", { children: "S1 and S2 sets follow the new groups. Senior sets are redrafted from next year's subject choices and go back to teachers to check." }),
          r.jsx("li", { children: "Families and contacts carry over. Pupils starting soon keep their start dates." }),
        ],
      }),
    ],
  });
}

function RollPage() {
  const { data: d, can } = ge();
  const [edit, setEdit] = W.useState(null);
  const [left, setLeft] = W.useState(null);
  const [roll, setRoll] = W.useState(!1);
  const upcoming = [...(d.pupilsUpcoming ?? [])].sort((a, b) => a.startDate.localeCompare(b.startDate) || byPupilName(a, b));
  const shortStays = d.pupils.filter((p) => p.leaveDate).sort((a, b) => a.leaveDate.localeCompare(b.leaveDate));
  const gone = [...(d.pupilsLeft ?? [])].sort((a, b) => b.leaveDate.localeCompare(a.leaveDate));
  const editor = can("editPupils");
  const last = (d.rollovers ?? []).slice(-1)[0];
  const table = (rows, cols) =>
    r.jsx("div", {
      className: "table-wrap",
      children: r.jsxs("table", {
        className: "table",
        children: [
          r.jsx("thead", { children: r.jsx("tr", { children: cols.map((c, k) => r.jsx("th", { scope: "col", className: c[2] ?? "", children: c[0] }, k)) }) }),
          r.jsx("tbody", { children: rows }),
        ],
      }),
    });
  const nameCell = (p, onClick) =>
    r.jsx("td", {
      children: r.jsx("button", {
        type: "button",
        className: "row-link",
        onClick,
        children: r.jsxs("span", { children: [r.jsx("strong", { children: p.lastName }), ", ", p.firstName] }),
      }),
    });
  return r.jsxs("div", {
    className: "stack",
    children: [
      r.jsx(jt, {
        title: "Joiners and leavers",
        summary:
          "Pupils starting soon, pupils here for a term or two, and pupils who have left. Nobody is deleted: leavers keep their records and attendance.",
      }),
      r.jsxs("div", {
        className: "tiles",
        children: [
          r.jsxs("div", { className: "tile tone-present", children: [r.jsx("span", { className: "tile-figure", children: d.pupils.length }), r.jsx("span", { className: "tile-label", children: "On the roll" })] }),
          r.jsxs("div", { className: "tile tone-info", children: [r.jsx("span", { className: "tile-figure", children: upcoming.length }), r.jsx("span", { className: "tile-label", children: "Starting soon" })] }),
          r.jsxs("div", { className: "tile tone-late", children: [r.jsx("span", { className: "tile-figure", children: shortStays.length }), r.jsx("span", { className: "tile-label", children: "With a leaving date" })] }),
          r.jsxs("div", { className: "tile tone-none", children: [r.jsx("span", { className: "tile-figure", children: gone.length }), r.jsx("span", { className: "tile-label", children: "Left" })] }),
        ],
      }),
      editor &&
        r.jsx("div", {
          className: "page-actions",
          children: r.jsx("button", { type: "button", className: "btn primary", onClick: () => setEdit("new"), children: "Add a new starter" }),
        }),
      r.jsxs("section", {
        className: "stack-tight",
        children: [
          r.jsx("h2", { className: "section-title", children: "Starting soon" }),
          upcoming.length
            ? table(
                upcoming.map((p) =>
                  r.jsxs(
                    "tr",
                    {
                      children: [
                        nameCell(p, () => editor && setEdit(p)),
                        r.jsx("td", { className: "mono", children: p.year }),
                        r.jsx("td", { children: fmtDay(p.startDate) }),
                        r.jsx("td", { className: "hide-sm", children: p.leaveDate ? fmtDay(p.leaveDate) : "" }),
                        r.jsx("td", { className: "hide-sm muted small-text", children: p.notes }),
                      ],
                    },
                    p.id,
                  ),
                ),
                [["Pupil"], ["Year"], ["Starts"], ["Leaves", "", "hide-sm"], ["Notes", "", "hide-sm"]],
              )
            : r.jsx("p", { className: "muted", children: "Nobody is due to start." }),
          r.jsx("p", {
            className: "muted small-text",
            children: "They appear on registers, sets and the fire roll call from their first day, with no extra steps.",
          }),
        ],
      }),
      r.jsxs("section", {
        className: "stack-tight",
        children: [
          r.jsx("h2", { className: "section-title", children: "On the roll with a leaving date" }),
          shortStays.length
            ? table(
                shortStays.map((p) =>
                  r.jsxs(
                    "tr",
                    {
                      children: [
                        nameCell(p, () => editor && setEdit(p)),
                        r.jsx("td", { className: "mono", children: p.year }),
                        r.jsx("td", { children: fmtDay(p.leaveDate) }),
                        r.jsx("td", { className: "hide-sm", children: isShortStay(p) ? r.jsx("span", { className: "pill warn", children: "Short stay" }) : "" }),
                      ],
                    },
                    p.id,
                  ),
                ),
                [["Pupil"], ["Year"], ["Last day"], ["", "", "hide-sm"]],
              )
            : r.jsx("p", { className: "muted", children: "No leaving dates set." }),
        ],
      }),
      r.jsxs("section", {
        className: "stack-tight",
        children: [
          r.jsx("h2", { className: "section-title", children: "Left" }),
          gone.length
            ? table(
                gone.map((p) =>
                  r.jsxs(
                    "tr",
                    {
                      children: [
                        nameCell(p, () => setLeft(p)),
                        r.jsx("td", { className: "mono", children: p.year }),
                        r.jsx("td", { children: fmtDay(p.leaveDate) }),
                        r.jsx("td", { className: "hide-sm muted small-text", children: p.notes }),
                      ],
                    },
                    p.id,
                  ),
                ),
                [["Pupil"], ["Year"], ["Left"], ["Notes", "", "hide-sm"]],
              )
            : r.jsx("p", { className: "muted", children: "Nobody has left yet." }),
        ],
      }),
      can("rollover") &&
        r.jsxs("section", {
          className: "card",
          children: [
            r.jsx("h2", { className: "section-title", children: "Year-end rollover" }),
            r.jsx("p", {
              children:
                "Once a year, usually in the summer holidays: everyone moves up, S6 leave, P7 move to S1. You see the whole plan first and can change it for any pupil, such as someone repeating a year.",
            }),
            last &&
              r.jsx("p", {
                className: "muted small-text",
                children: `Last run by ${staffShort(d, last.by) || "someone"} on ${shortWhen(last.at)}: ${last.movedUp} moved up, ${last.repeating} repeating, ${last.left} left. New year starts ${fmtDay(last.newStart)}.`,
              }),
            r.jsx("button", { type: "button", className: "btn", onClick: () => setRoll(!0), children: "Plan the rollover" }),
            r.jsx("p", { className: "muted small-text", children: "In this demo you can undo a rollover with Reset demo data on the Data page." }),
          ],
        }),
      edit && r.jsx(nd, { pupil: edit === "new" ? null : edit, onClose: () => setEdit(null) }),
      left && r.jsx(LeftPupilPanel, { pupil: left, onClose: () => setLeft(null) }),
      roll && r.jsx(RolloverPanel, { onClose: () => setRoll(!1) }),
    ],
  });
}

/* ===== Access, automatic sign-out and portal preview (added November 2026) ===== */
const PERMS = [
  ["browse", "See whole-school pages", "Overview, attendance, pupils, groups and staff, not just their own registers"],
  ["office", "Office work", "Office follow-up, reports, families, joiners and leavers, messages from parents"],
  ["boarding", "Boarding", "Castle, day sheet and sick bay"],
  ["contacts", "Parents' contact details", "Phone numbers and email addresses"],
  ["editPupils", "Edit pupils and groups", "Add pupils, change records, take pupils off the roll"],
  ["editStaff", "Add and edit staff", "Add staff, change their roles, activities and sets"],
  ["welfare", "Medical and pastoral notes", "Read and change the restricted notes on pupils' records"],
  ["sar", "Subject access requests", "Download everything held about a pupil, parent or member of staff"],
  ["kitchen", "Kitchen", "Set the weekly menu and see lunch numbers and dietary needs"],
  ["evenings", "Run parents' evenings", "Set up evenings, book for families and download schedules"],
  ["reportsAdmin", "Manage reports", "Open and close reports, choose proofreaders, publish to parents"],
  ["sets", "Set up sets and subject choices", "Add sets, choose their teachers, and enter or import subject choices"],
  ["branding", "Branding", "Set the crest, colours and contact details families see"],
  ["importData", "Import and export", "Bulk imports from spreadsheets and data exports"],
  ["rollover", "Year-end rollover", "Move everyone up a year"],
  ["setup", "Settings and access", "Change settings, codes and this table"],
];
/* Permissions administrators don't get automatically: welfare notes, and setting up sets (senior leaders) */
const ADMIN_OPT_IN = ["welfare", "sets"];
const PERM_ROLES = ["teacher", "boarding", "office", "leader", "welfare", "kitchen", "it", "admin"];
const DEFAULT_PERMS = {
  teacher: [],
  boarding: ["browse", "boarding", "contacts"],
  office: ["browse", "office", "boarding", "contacts", "editPupils", "editStaff", "kitchen", "reportsAdmin", "evenings", "branding", "importData", "rollover"],
  leader: ["browse", "office", "boarding", "contacts", "reportsAdmin", "evenings", "sets"],
  kitchen: ["kitchen"],
  welfare: ["browse", "welfare"],
  it: ["browse", "editStaff", "sar", "importData", "setup"],
  admin: PERMS.map((p) => p[0]).filter((k) => !ADMIN_OPT_IN.includes(k)),
};
function permKey(x) {
  if (x === "daySheet") return "boarding";
  return PERMS.some((p) => p[0] === x) ? x : "editPupils";
}
/* Saved permission tables from before a permission existed get its default */
function upgradePermissions(d) {
  if (!d.permissions) return d;
  const known = d.permissionsKeys ?? ["browse", "office", "boarding", "contacts", "editPupils", "importData", "rollover", "setup"];
  const fresh = PERMS.map((p) => p[0]).filter((k) => !known.includes(k));
  if (!fresh.length) return d;
  const t = { ...d.permissions };
  for (const rl of Object.keys(DEFAULT_PERMS))
    t[rl] = t[rl] ? [...t[rl], ...fresh.filter((k) => DEFAULT_PERMS[rl].includes(k))] : [...DEFAULT_PERMS[rl]];
  return { ...d, permissions: t, permissionsKeys: PERMS.map((p) => p[0]) };
}
function canDo(d, user, x) {
  if (x === "writing") return reportsVisible(d, user);
  if (x === "evening") return eveningVisible(d, user);
  const k = permKey(x);
  const table = d.permissions ?? DEFAULT_PERMS;
  return user.roles.some((rl) => (rl === "admin" && !ADMIN_OPT_IN.includes(k)) || (table[rl] ?? DEFAULT_PERMS[rl] ?? []).includes(k));
}

function IdleGuard({ minutes, onTimeout, warn }) {
  W.useEffect(() => {
    if (!minutes) return;
    let t1, t2;
    const arm = () => {
      clearTimeout(t1);
      clearTimeout(t2);
      minutes > 1 && (t1 = setTimeout(() => warn("No activity for a while. You'll be signed out in a minute."), (minutes - 1) * 6e4));
      t2 = setTimeout(onTimeout, minutes * 6e4);
    };
    const evs = ["pointerdown", "keydown", "scroll", "touchstart"];
    evs.forEach((e) => window.addEventListener(e, arm, { passive: !0 }));
    arm();
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      evs.forEach((e) => window.removeEventListener(e, arm));
    };
  }, [minutes]);
  return null;
}

function AccessPage() {
  const { data: d, update, toast } = ge();
  const table = d.permissions ?? DEFAULT_PERMS;
  const roleLabel = (rl) => Ma[rl] ?? rl;
  const people = (rl) => d.staff.filter((s) => s.roles.includes(rl)).length;
  const toggle = (rl, k) =>
    update((x) => {
      const t = x.permissions ?? DEFAULT_PERMS;
      const cur = t[rl] ?? [];
      return {
        ...x,
        permissions: { ...t, [rl]: cur.includes(k) ? cur.filter((y) => y !== k) : [...cur, k] },
        permissionsKeys: PERMS.map((p) => p[0]),
      };
    });
  return r.jsxs("div", {
    className: "stack",
    children: [
      r.jsx(jt, {
        title: "Who can do what",
        summary:
          "Each role has a set of permissions. Staff can hold more than one role, and they get everything their roles allow. Changes apply straight away.",
      }),
      r.jsx("div", {
        className: "table-wrap",
        children: r.jsxs("table", {
          className: "table perm-table",
          children: [
            r.jsx("thead", {
              children: r.jsxs("tr", {
                children: [
                  r.jsx("th", { scope: "col", children: "Permission" }),
                  ...PERM_ROLES.map((rl) =>
                    r.jsxs("th", { scope: "col", className: "perm-col", children: [roleLabel(rl), r.jsx("span", { className: "perm-count", children: `${people(rl)} staff` })] }, rl),
                  ),
                ],
              }),
            }),
            r.jsx("tbody", {
              children: PERMS.map(([k, label, hint]) =>
                r.jsxs(
                  "tr",
                  {
                    children: [
                      r.jsxs("th", { scope: "row", className: "perm-name", children: [r.jsx("strong", { children: label }), r.jsx("span", { className: "muted small-text", children: hint })] }),
                      ...PERM_ROLES.map((rl) => {
                        const locked = rl === "admin" && !ADMIN_OPT_IN.includes(k);
                        const on = locked || (table[rl] ?? []).includes(k);
                        return r.jsx(
                          "td",
                          {
                            className: "perm-col",
                            children: r.jsx("input", {
                              type: "checkbox",
                              checked: on,
                              disabled: locked,
                              "aria-label": `${roleLabel(rl)}: ${label}`,
                              onChange: () => toggle(rl, k),
                            }),
                          },
                          rl,
                        );
                      }),
                    ],
                  },
                  k,
                ),
              ),
            }),
          ],
        }),
      }),
      r.jsxs("p", {
        className: "muted small-text",
        children: [
          "Every member of staff can take their own registers, check their own sets and use the fire roll call. Administrators always have every permission except medical and pastoral notes, so nobody can lock the school out. ",
          r.jsx("button", {
            type: "button",
            className: "btn small",
            onClick: () => {
              update((x) => ({ ...x, permissions: DEFAULT_PERMS, permissionsKeys: PERMS.map((p) => p[0]) }));
              toast("Permissions reset to the defaults");
            },
            children: "Reset to defaults",
          }),
        ],
      }),
      r.jsxs("section", {
        className: "card stack-tight",
        children: [
          r.jsx("h2", { className: "section-title", children: "Signing in" }),
          r.jsx("p", {
            children:
              "Staff and pupils sign in with their school Google account, so there are no extra passwords. When IT closes an account, that person can no longer get in.",
          }),
          r.jsxs("label", {
            className: "field",
            children: [
              r.jsx("span", { className: "field-label", children: "Sign out automatically after" }),
              r.jsxs("select", {
                value: String(d.idleMinutes ?? 10),
                onChange: (e) => update((x) => ({ ...x, idleMinutes: Number(e.target.value) })),
                children: [
                  r.jsx("option", { value: "5", children: "5 minutes without use" }),
                  r.jsx("option", { value: "10", children: "10 minutes without use" }),
                  r.jsx("option", { value: "15", children: "15 minutes without use" }),
                  r.jsx("option", { value: "30", children: "30 minutes without use" }),
                  r.jsx("option", { value: "0", children: "Never (not recommended)" }),
                ],
              }),
            ],
          }),
          r.jsx("p", {
            className: "muted small-text",
            children:
              "This protects registers and medical notes on shared classroom computers. A warning appears a minute before.",
          }),
        ],
      }),
      r.jsx(RetentionCard, {}),
      r.jsxs("section", {
        className: "card stack-tight",
        children: [
          r.jsx("h2", { className: "section-title", children: "Parents and pupils" }),
          r.jsxs("ul", {
            className: "how-list",
            children: [
              r.jsx("li", { children: "Parents sign in with a one-time code sent to the email address the school holds for them. Only addresses on file work." }),
              r.jsx("li", { children: "A parent sees only the children they are linked to, and only where their contact record allows portal access. Both parents in two-household families get access." }),
              r.jsx("li", { children: "Emergency contacts and local guardians can't sign in." }),
              r.jsx("li", { children: "Pupils sign in with their school Google account and see only their own information, never contact details or staff notes." }),
              r.jsx("li", { children: "To begin with, parents can send information in (absences) but the office confirms it before it reaches the register." }),
            ],
          }),
        ],
      }),
    ],
  });
}

const PARENT_REASONS = [
  ["Illness (short)", "Illness"],
  ["Med Appt", "Medical or dental appointment"],
  ["Family Reason", "Family reason"],
  ["Other", "Something else"],
];
function reasonByLabel(d, label) {
  return d.reasons.find((x) => x.label === label) ?? d.reasons.find((x) => x.category === "authorised");
}
function todayMarks(d, p) {
  const day = Je(new Date());
  return ["am", "pm"].map((s) => [s, rr(d, d.marks[Me(day, s, p.id)])]);
}

function PortalAbsenceForm({ contact: c, kids, onDone }) {
  const { update } = ge();
  const day = Je(new Date());
  const [pid, setPid] = W.useState(kids[0]?.id ?? "");
  const [from, setFrom] = W.useState(day);
  const [to, setTo] = W.useState(day);
  const [sess, setSess] = W.useState("both");
  const [reason, setReason] = W.useState(PARENT_REASONS[0][0]);
  const [note, setNote] = W.useState("");
  const [err, setErr] = W.useState("");
  const send = () => {
    if (to < from) return setErr("The last day must be on or after the first day.");
    if (reason === "Other" && !note.trim()) return setErr("Please add a short note.");
    update((x) => ({
      ...x,
      parentReports: [
        ...(x.parentReports ?? []),
        {
          id: `pr${Date.now()}`,
          pupilId: pid,
          contactId: c.id,
          from,
          to,
          sessions: sess === "both" ? ["am", "pm"] : [sess],
          reasonLabel: reason,
          note: note.trim(),
          at: new Date().toISOString().slice(0, 19),
          status: "waiting",
        },
      ],
    }));
    onDone();
  };
  return r.jsxs("div", {
    className: "portal-form stack-tight",
    children: [
      kids.length > 1 &&
        r.jsxs("label", {
          className: "field",
          children: [
            r.jsx("span", { className: "field-label", children: "Which child?" }),
            r.jsx("select", { value: pid, onChange: (e) => setPid(e.target.value), children: kids.map((p) => r.jsx("option", { value: p.id, children: p.firstName }, p.id)) }),
          ],
        }),
      r.jsxs("div", {
        className: "roll-fields",
        children: [
          r.jsxs("label", { className: "field", children: [r.jsx("span", { className: "field-label", children: "From" }), r.jsx("input", { type: "date", value: from, onChange: (e) => setFrom(e.target.value) })] }),
          r.jsxs("label", { className: "field", children: [r.jsx("span", { className: "field-label", children: "To" }), r.jsx("input", { type: "date", value: to, onChange: (e) => setTo(e.target.value) })] }),
        ],
      }),
      r.jsxs("label", {
        className: "field",
        children: [
          r.jsx("span", { className: "field-label", children: "When" }),
          r.jsxs("select", {
            value: sess,
            onChange: (e) => setSess(e.target.value),
            children: [r.jsx("option", { value: "both", children: "All day" }), r.jsx("option", { value: "am", children: "Morning only" }), r.jsx("option", { value: "pm", children: "Afternoon only" })],
          }),
        ],
      }),
      r.jsxs("label", {
        className: "field",
        children: [
          r.jsx("span", { className: "field-label", children: "Reason" }),
          r.jsx("select", { value: reason, onChange: (e) => setReason(e.target.value), children: PARENT_REASONS.map(([v, l]) => r.jsx("option", { value: v, children: l }, v)) }),
        ],
      }),
      r.jsxs("label", {
        className: "field",
        children: [
          r.jsx("span", { className: "field-label", children: "Anything the school should know (optional)" }),
          r.jsx("textarea", { rows: 2, value: note, onChange: (e) => setNote(e.target.value) }),
        ],
      }),
      err && r.jsx("p", { className: "error", role: "alert", children: err }),
      r.jsx("button", { type: "button", className: "btn primary", onClick: send, children: "Send to the school office" }),
    ],
  });
}

function PortalChild({ pupil: p, showSets, pupilView }) {
  const { data: d } = ge();
  const sets = (d.sets ?? []).filter((s) => setPupils(d, s).some((x) => x.id === p.id)).sort(setOrder);
  const g = d.groups.find((x) => x.id === p.groupId);
  const tutors = g ? g.tutorIds.map((t) => staffShort(d, t)).filter(Boolean).join(", ") : "";
  return r.jsxs("div", {
    className: "portal-card",
    children: [
      r.jsxs("div", { className: "portal-card-head", children: [r.jsx(rt, { name: ae(p), small: !0 }), r.jsxs("strong", { children: [p.firstName, " ", p.lastName] }), r.jsx("span", { className: "mono muted", children: p.year })] }),
      r.jsx("ul", {
        className: "mini-list",
        children: todayMarks(d, p).map(([s, label]) =>
          r.jsxs("li", { children: [r.jsx("span", { children: s === "am" ? "This morning" : "This afternoon" }), r.jsx("span", { className: "muted", children: label })] }, s),
        ),
      }),
      tutors && r.jsx("p", { className: "small-text muted", children: `Registration: ${g.name} with ${tutors}` }),
      showSets &&
        sets.length > 0 &&
        r.jsx("ul", {
          className: "mini-list",
          children: sets.map((s) =>
            r.jsxs("li", { children: [r.jsx("span", { children: s.name.replace(`${s.year} `, "") }), r.jsx("span", { className: "muted", children: setTeachers(d, s) })] }, s.id),
          ),
        }),
      r.jsx(LunchChooser, { pupil: p, readOnly: !pupilView }),
      r.jsx(PortalReports, { pupil: p }),
    ],
  });
}

/* ===== Parent and pupil portal as a website (added December 2026) =====
   A branded home page of tiles, one per thing a family checks, each opening its own page. */
const PS_ICONS = {
  today: "M12 3v2M12 19v2M5 12H3M21 12h-2M6.3 6.3 4.9 4.9M19.1 19.1l-1.4-1.4M6.3 17.7l-1.4 1.4M19.1 4.9l-1.4 1.4M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z",
  attendance: "M4 20V10M10 20V4M16 20v-7M22 20H2",
  reports: "M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6",
  lunch: "M7 3v8a2 2 0 0 0 4 0V3M9 3v18M17 3c-2 2-2 6 0 8v10",
  evening: "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4M9 14h2M13 14h2M9 17h2",
  classes: "M4 5h7a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H4zM20 5h-7a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h7z",
  absence: "M4 6h16v12H4zM4 7l8 6 8-6",
  contact: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z",
};
function PsIcon({ name }) {
  return r.jsx("svg", {
    className: "ps-icon",
    viewBox: "0 0 24 24",
    "aria-hidden": "true",
    children: r.jsx("path", { d: PS_ICONS[name], fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round" }),
  });
}
function PsTile({ icon, label, value, detail, action, onClick, tone }) {
  return r.jsxs("button", {
    type: "button",
    className: `ps-tile${tone ? ` ps-${tone}` : ""}`,
    onClick,
    children: [
      r.jsxs("span", { className: "ps-tile-top", children: [r.jsx(PsIcon, { name: icon }), r.jsx("span", { className: "ps-tile-label", children: label })] }),
      value != null && r.jsx("span", { className: "ps-tile-value", children: value }),
      detail && r.jsx("span", { className: "ps-tile-detail", children: detail }),
      action && r.jsxs("span", { className: "ps-tile-action", children: [action, r.jsx("span", { "aria-hidden": "true", children: " →" })] }),
    ],
  });
}
/* Published reports a parent may read for a pupil: approved sections only, as in the report itself */
function pupilReports(d, p) {
  return (d.reportCycles ?? [])
    .filter((c) => c.status === "published" && c.years.includes(p.year))
    .filter((c) => cycleSets(d, c).some((s) => setPupils(d, s).some((x) => x.id === p.id) && repStatus(getRep(d, c.id, s.subjectId, p.id)) === "approved"))
    .sort((a, b) => (b.publishedAt ?? "").localeCompare(a.publishedAt ?? ""));
}
function nextReport(d, p) {
  return (d.reportCycles ?? []).filter((c) => c.status !== "published" && c.status !== "draft" && c.years.includes(p.year)).sort((a, b) => (a.due ?? "").localeCompare(b.due ?? ""))[0];
}
function lunchWeek(d, p) {
  const mon = thisMonday(),
    next = nextMonday(mon);
  const week = d.menus?.[next]?.status === "open" ? next : mon;
  const menu = d.menus?.[week];
  const mine = d.lunchChoices?.[`${week}|${p.id}`] ?? {};
  const days = weekDays(week);
  const made = days.filter((x) => mine[x]).length;
  const today = Je(new Date());
  const todays = menu && mine[today] ? menu.days[today]?.options.find((o) => o.id === mine[today])?.name : null;
  return { week, menu, made, todays };
}
function eveningFor(d, p) {
  const ev = openEvening(d);
  if (!ev || !ev.years.includes(p.year)) return null;
  const booked = Object.entries(d.peBookings ?? {}).filter(([k, v]) => k.startsWith(`${ev.id}|`) && v.pupilId === p.id).length;
  return { ev, booked };
}
/* The report as the school prints it: crest, scores, comments and sign-off. Approved sections only. */
function PortalPaperReport({ cy, pupil: p }) {
  const { data: d, toast } = ge();
  W.useEffect(() => {
    if (document.getElementById("rp-css")) return;
    const el = document.createElement("style");
    el.id = "rp-css";
    el.textContent = PRINT_CSS;
    document.head.appendChild(el);
  }, []);
  const save = async () => {
    try {
      await downloadHtml(`${safeName(cy.name)}-${safeName(ae(p))}.html`, reportHtml(d, cy, p));
      toast("Saved. Open it and print, or save as PDF.");
    } catch (e) {
      toast(e && e.code === "declined" ? "Download cancelled" : "Downloads aren't available in this view");
    }
  };
  return r.jsxs("div", {
    className: "ps-paper",
    children: [
      r.jsx("div", { className: "paper-wrap", children: r.jsx("div", { className: "paper", dangerouslySetInnerHTML: { __html: reportBody(d, cy, p, !1) } }) }),
      r.jsx("button", { type: "button", className: "ps-btn", onClick: save, children: "Download as a printable page" }),
    ],
  });
}
const PS_PAGES = { today: "Today", reports: "Reports", lunch: "Lunch", evening: "Parents' evening", classes: "Classes and teachers", absence: "Report an absence", contact: "Contact the school" };
function PortalSite({ kind, who, sub, contact, kids }) {
  const { data: d } = ge();
  const b = brandOf(d);
  const parent = kind === "parent";
  const [pid, setPid] = W.useState(() => (kids.find((k) => pupilReports(d, k).length) ?? kids[0])?.id ?? "");
  const [page, setPage] = W.useState("home");
  const [sent, setSent] = W.useState(!1);
  const [openReport, setOpenReport] = W.useState(null);
  const p = kids.find((x) => x.id === pid) ?? kids[0];
  if (!p) return null;
  const go = (x) => (setPage(x), setOpenReport(null), setSent(!1));
  const marks = todayMarks(d, p);
  const am = marks[0][1],
    pm = marks[1][1];
  const notYet = (t) => /not marked/i.test(t);
  const att = attendancePct(d, p.id);
  const reps = pupilReports(d, p);
  const upcoming = nextReport(d, p);
  const lunch = lunchWeek(d, p);
  const evening = eveningFor(d, p);
  const g = d.groups.find((x) => x.id === p.groupId);
  const tutors = g ? g.tutorIds.map((t) => staffShort(d, t)).filter(Boolean).join(", ") : "";
  const sets = (d.sets ?? []).filter((s) => setPupils(d, s).some((x) => x.id === p.id)).sort(setOrder);
  const navItems = ["home", "reports", "lunch", ...(parent && openEvening(d) ? ["evening"] : []), ...(parent ? ["absence"] : [])];
  const navLabel = (x) => (x === "home" ? "Home" : x === "absence" ? "Absence" : PS_PAGES[x]);
  const tiles = [
    r.jsx(PsTile, { icon: "today", label: "Today", value: notYet(am) ? "Not registered yet" : am, detail: `This afternoon: ${pm}`, action: "Details", onClick: () => go("today") }, "today"),
    r.jsx(PsTile, { icon: "attendance", label: "Attendance this term", value: att != null ? `${att}%` : "No figures yet", detail: att != null ? (att >= 95 ? "Excellent" : att >= 90 ? "Good" : "Below 90%: the school may be in touch") : "", action: "Details", onClick: () => go("today") }, "att"),
    r.jsx(
      PsTile,
      {
        icon: "reports",
        label: "Reports",
        value: reps.length ? reps[0].name : "No reports yet",
        detail: reps.length ? `${reps.length} report${reps.length === 1 ? "" : "s"} to read` : upcoming ? `${upcoming.name} is being written` : "Reports appear here when the school publishes them",
        action: reps.length ? "Read report" : "Open",
        onClick: () => go("reports"),
        tone: reps.length ? "feature" : "",
      },
      "reports",
    ),
    r.jsx(PsTile, { icon: "lunch", label: `Lunch, week of ${fmtDay(lunch.week)}`, value: lunch.menu && lunch.menu.status !== "draft" ? `${lunch.made} of 5 chosen` : "Menu not up yet", detail: lunch.todays ? `Today: ${lunch.todays}` : parent ? "Pupils choose for themselves" : "Choose before the kitchen closes", action: parent ? "See choices" : "Choose lunches", onClick: () => go("lunch") }, "lunch"),
    parent && evening && r.jsx(PsTile, { icon: "evening", label: "Parents' evening", value: evDate(evening.ev), detail: evening.booked ? `${evening.booked} appointment${evening.booked === 1 ? "" : "s"} booked` : "Appointments open to book", action: evening.booked ? "View bookings" : "Book appointments", onClick: () => go("evening") }, "evening"),
    r.jsx(PsTile, { icon: "classes", label: "Classes and teachers", value: g ? `${g.name}${tutors ? ` with ${tutors}` : ""}` : p.year, detail: sets.length ? `${sets.length} classes` : "Registration group", action: "See teachers", onClick: () => go("classes") }, "classes"),
    parent && r.jsx(PsTile, { icon: "absence", label: "Report an absence", value: "Off school?", detail: "Tell the office in a minute. They add it to the register.", action: "Report an absence", onClick: () => go("absence"), tone: "accent" }, "absence"),
    r.jsx(PsTile, { icon: "contact", label: "Contact the school", value: b.phone || d.school.name, detail: b.email, action: "Details", onClick: () => go("contact") }, "contact"),
  ].filter(Boolean);
  const card = (children, cls = "") => r.jsx("div", { className: `ps-card ${cls}`, children });
  const sectionBody = () => {
    if (page === "today")
      return card(
        r.jsxs(r.Fragment, {
          children: [
            r.jsx("ul", { className: "ps-list", children: marks.map(([x, label]) => r.jsxs("li", { children: [r.jsx("span", { children: x === "am" ? "This morning" : "This afternoon" }), r.jsx("strong", { children: label })] }, x)) }),
            att != null &&
              r.jsxs("div", {
                className: "ps-meter-block",
                children: [
                  r.jsxs("div", { className: "ps-meter-head", children: [r.jsx("span", { children: "Attendance since the start of term" }), r.jsx("strong", { children: `${att}%` })] }),
                  r.jsx("div", { className: "ps-meter", children: r.jsx("span", { style: { width: `${Math.max(0, Math.min(100, att))}%` } }) }),
                  r.jsx("p", { className: "ps-note", children: "Counted in half days, as Scottish schools count it. Fixtures, trips and other school activities count as attending." }),
                ],
              }),
          ],
        }),
      );
    if (page === "reports") {
      const cy = reps.find((c) => c.id === openReport);
      if (cy)
        return r.jsxs(r.Fragment, {
          children: [r.jsx("button", { type: "button", className: "ps-back", onClick: () => setOpenReport(null), children: "← All reports" }), r.jsx(PortalPaperReport, { cy, pupil: p })],
        });
      return r.jsxs("div", {
        className: "ps-reports",
        children: [
          reps.map((c) =>
            r.jsxs(
              "button",
              {
                type: "button",
                className: "ps-report-card",
                onClick: () => setOpenReport(c.id),
                children: [
                  r.jsx(PsIcon, { name: "reports" }),
                  r.jsxs("span", { className: "ps-report-text", children: [r.jsx("strong", { children: c.name }), r.jsx("span", { children: c.publishedAt ? `Published ${fmtDay(c.publishedAt.slice(0, 10))}` : "Published" })] }),
                  r.jsx("span", { className: "ps-tile-action", children: "Read →" }),
                ],
              },
              c.id,
            ),
          ),
          !reps.length && card(r.jsx("p", { children: `There are no reports for ${p.firstName} yet. They appear here as soon as the school publishes them.` })),
          upcoming && r.jsx("p", { className: "ps-note", children: `${upcoming.name} is being written${upcoming.due ? `, due ${fmtDay(upcoming.due)}` : ""}. You'll see it here once it's published.` }),
        ],
      });
    }
    if (page === "lunch") return card(r.jsx(LunchChooser, { pupil: p, readOnly: parent }));
    if (page === "evening") return contact ? r.jsx(PortalEvening, { contact, kids }) : null;
    if (page === "classes")
      return card(
        r.jsxs(r.Fragment, {
          children: [
            g && r.jsxs("p", { children: [r.jsx("strong", { children: "Registration: " }), `${g.name}${tutors ? ` with ${tutors}` : ""}`] }),
            sets.length
              ? r.jsx("ul", { className: "ps-list", children: sets.map((x) => r.jsxs("li", { children: [r.jsx("span", { children: x.name.replace(`${x.year} `, "") }), r.jsx("strong", { children: setTeachers(d, x) })] }, x.id)) })
              : r.jsx("p", { className: "ps-note", children: "Junior School classes are taught by the class teacher, with specialist teachers for some subjects." }),
          ],
        }),
      );
    if (page === "absence")
      return card(
        sent
          ? r.jsxs("div", { className: "ps-done", children: [r.jsx("strong", { children: "Thank you." }), r.jsx("p", { children: "The school office will check this and add it to the register. There's no need to phone as well." }), r.jsx("button", { type: "button", className: "ps-btn", onClick: () => go("home"), children: "Back to home" })] })
          : r.jsx(PortalAbsenceForm, { contact, kids, onDone: () => setSent(!0) }),
      );
    if (page === "contact")
      return card(
        r.jsx("ul", {
          className: "ps-list",
          children: [
            ["Address", b.address],
            ["Phone", b.phone],
            ["Email", b.email],
            ["Website", b.website],
          ]
            .filter(([, v]) => v)
            .map(([k, v]) => r.jsxs("li", { children: [r.jsx("span", { children: k }), r.jsx("strong", { className: "ps-select", children: v })] }, k)),
        }),
      );
    return null;
  };
  return r.jsxs("div", {
    className: "portal-site",
    style: brandVars(b),
    children: [
      r.jsxs("header", {
        className: "ps-header",
        children: [
          r.jsxs("button", {
            type: "button",
            className: "ps-brand",
            onClick: () => go("home"),
            children: [
              r.jsx(Crest, { size: 40 }),
              r.jsxs("span", { className: "pb-name", children: [r.jsx("span", { className: "pb-school", children: d.school.name.replace(/ School$/, "") }), r.jsx("span", { className: "pb-motto", children: [b.established ? `Est. ${b.established}` : "", b.motto].filter(Boolean).join(" · ") })] }),
            ],
          }),
          r.jsx("nav", {
            className: "ps-nav",
            "aria-label": "Portal",
            children: navItems.map((x) => r.jsx("button", { type: "button", className: page === x ? "on" : "", "aria-current": page === x ? "page" : void 0, onClick: () => go(x), children: navLabel(x) }, x)),
          }),
        ],
      }),
      r.jsxs("div", {
        className: "ps-hero",
        children: [
          r.jsxs("div", { className: "ps-hero-text", children: [r.jsx("h3", { children: page === "home" ? `${greeting()}, ${who}` : PS_PAGES[page] }), r.jsx("p", { children: page === "home" ? sub : `${p.firstName} ${p.lastName} · ${p.year}` })] }),
          kids.length > 1 &&
            r.jsx("div", {
              className: "ps-kids",
              role: "group",
              "aria-label": "Choose a child",
              children: kids.map((k) =>
                r.jsxs("button", { type: "button", className: k.id === p.id ? "on" : "", "aria-pressed": k.id === p.id, onClick: () => (setPid(k.id), setOpenReport(null)), children: [r.jsx(rt, { name: ae(k), small: !0 }), r.jsxs("span", { children: [r.jsx("strong", { children: k.firstName }), r.jsx("span", { children: k.year })] })] }, k.id),
              ),
            }),
        ],
      }),
      r.jsx("div", {
        className: "ps-main",
        children:
          page === "home"
            ? r.jsx("div", { className: "ps-tiles", children: tiles })
            : r.jsxs("div", { className: "ps-section", children: [!(page === "reports" && openReport) && r.jsx("button", { type: "button", className: "ps-back", onClick: () => go("home"), children: "← Home" }), sectionBody()] }),
      }),
      r.jsxs("footer", {
        className: "ps-foot",
        children: [r.jsx("span", { children: [b.address, b.phone, b.email].filter(Boolean).join(" · ") }), !parent && r.jsx("span", { children: "Pupils never see contact details, staff notes or other pupils' information." })],
      }),
    ],
  });
}

function PortalPage() {
  const { data: d, update, user, toast } = ge();
  const [mode, setMode] = W.useState("parent");
  const links = d.parentLinks ?? [];
  const portalContacts = (d.parents ?? [])
    .filter((c) => links.some((l) => l.contactId === c.id && l.receives?.portal && d.pupils.some((p) => p.id === l.pupilId)))
    .sort((a, b) => a.lastName.localeCompare(b.lastName) || a.firstName.localeCompare(b.firstName));
  const kidsOf = (c) => links.filter((l) => l.contactId === c.id && l.receives?.portal).map((l) => d.pupils.find((p) => p.id === l.pupilId)).filter(Boolean);
  const firstMulti =
    portalContacts.find((c) => kidsOf(c).length > 1 && kidsOf(c).some((p) => pupilReports(d, p).length)) ??
    portalContacts.find((c) => kidsOf(c).length > 1) ??
    portalContacts[0];
  const [cid, setCid] = W.useState(firstMulti?.id ?? "");
  const [pid, setPid] = W.useState(() => (d.pupils.find((p) => p.year === "S4") ?? d.pupils[0])?.id ?? "");
  const [form, setForm] = W.useState(!1);
  const [sent, setSent] = W.useState(!1);
  const c = portalContacts.find((x) => x.id === cid);
  const kids = c
    ? links
        .filter((l) => l.contactId === c.id && l.receives?.portal)
        .map((l) => d.pupils.find((p) => p.id === l.pupilId))
        .filter(Boolean)
    : [];
  const me = d.pupils.find((p) => p.id === pid);
  const reports = [...(d.parentReports ?? [])].reverse();
  const waiting = reports.filter((x) => x.status === "waiting");
  const done = reports.filter((x) => x.status !== "waiting").slice(0, 5);
  const contactName = (id) => {
    const x = (d.parents ?? []).find((y) => y.id === id);
    return x ? `${x.title} ${x.firstName} ${x.lastName}` : "A parent";
  };
  const pupilOf = (id) => allPupilsOf(d).find((p) => p.id === id);
  const reasonText = (lab) => (PARENT_REASONS.find((x) => x[0] === lab) ?? [lab, lab])[1];
  const confirm = (rep) => {
    const rs = reasonByLabel(d, rep.reasonLabel);
    update((x) => {
      const res = xd(x, rep.pupilId, rep.from, rep.to, rep.sessions, rs.id, user.id, `${rep.from}T${Ue(new Date())}:00`).data;
      return { ...res, parentReports: (res.parentReports ?? []).map((y) => (y.id === rep.id ? { ...y, status: "confirmed", by: user.id } : y)) };
    });
    toast(`Added to the register for ${ae(pupilOf(rep.pupilId))}`);
  };
  const decline = (rep) => {
    update((x) => ({ ...x, parentReports: (x.parentReports ?? []).map((y) => (y.id === rep.id ? { ...y, status: "declined", by: user.id } : y)) }));
    toast("Marked as not needed");
  };
  const [full, setFull] = W.useState(!1);
  const parentEl = c && r.jsx(PortalSite, { kind: "parent", who: `${c.title} ${c.lastName}`, sub: `Signed in as ${c.email}`, contact: c, kids }, c.id);
  const pupilEl = me && r.jsx(PortalSite, { kind: "pupil", who: me.firstName, sub: "Signed in with your school Google account", kids: [me] }, me.id);
  const when = (rep) =>
    `${fmtDay(rep.from)}${rep.to !== rep.from ? ` to ${fmtDay(rep.to)}` : ""}${rep.sessions.length === 1 ? (rep.sessions[0] === "am" ? ", morning" : ", afternoon") : ""}`;
  return r.jsxs("div", {
    className: "stack",
    children: [
      r.jsx(jt, {
        title: "Portal preview",
        summary:
          "What parents and pupils would see after signing in. Use it to show the school how the portal would work. Anything a parent sends comes back here for the office to confirm.",
      }),
      r.jsxs("div", {
        className: "seg-row",
        role: "group",
        "aria-label": "Preview as",
        children: [
          r.jsx("button", { type: "button", className: `btn ${mode === "parent" ? "primary" : ""}`, onClick: () => setMode("parent"), children: "As a parent" }),
          r.jsx("button", { type: "button", className: `btn ${mode === "pupil" ? "primary" : ""}`, onClick: () => setMode("pupil"), children: "As a pupil" }),
          r.jsx("button", { type: "button", className: "btn ghost", onClick: () => setFull(!0), children: "View full screen" }),
        ],
      }),
      full && r.jsx(PortalFullScreen, { onClose: () => setFull(!1), children: mode === "parent" ? parentEl : pupilEl }),
      mode === "parent"
        ? r.jsxs(r.Fragment, {
            children: [
              r.jsxs("label", {
                className: "field",
                children: [
                  r.jsx("span", { className: "field-label", children: "Preview as" }),
                  r.jsx("select", {
                    value: cid,
                    onChange: (e) => (setCid(e.target.value), setForm(!1), setSent(!1)),
                    children: portalContacts.map((x) => r.jsx("option", { value: x.id, children: `${x.lastName}, ${x.title} ${x.firstName}` }, x.id)),
                  }),
                ],
              }),
              parentEl,
            ],
          })
        : r.jsxs(r.Fragment, {
            children: [
              r.jsxs("label", {
                className: "field",
                children: [
                  r.jsx("span", { className: "field-label", children: "Preview as" }),
                  r.jsx("select", {
                    value: pid,
                    onChange: (e) => setPid(e.target.value),
                    children: [...Pt, ...Ht].map((y) =>
                      r.jsx("optgroup", { label: y, children: d.pupils.filter((p) => p.year === y).sort(byPupilName).map((p) => r.jsx("option", { value: p.id, children: `${p.lastName}, ${p.firstName}` }, p.id)) }, y),
                    ),
                  }),
                ],
              }),
              pupilEl,
            ],
          }),
      r.jsxs("section", {
        className: "card stack-tight",
        children: [
          r.jsx("h2", { className: "section-title", children: `Waiting for the office (${waiting.length})` }),
          waiting.length === 0
            ? r.jsx("p", { className: "muted", children: "Nothing from parents yet. Try sending an absence from the parent preview above." })
            : r.jsx("ul", {
                className: "contact-list",
                children: waiting.map((rep) =>
                  r.jsxs(
                    "li",
                    {
                      children: [
                        r.jsxs("span", {
                          className: "contact-main",
                          children: [
                            r.jsxs("span", { children: [r.jsx("strong", { children: ae(pupilOf(rep.pupilId)) }), ` · ${when(rep)} · ${reasonText(rep.reasonLabel)}`] }),
                            rep.note && r.jsx("span", { className: "small-text", children: `"${rep.note}"` }),
                            r.jsx("span", { className: "small-text muted", children: `From ${contactName(rep.contactId)}, ${shortWhen(rep.at)}` }),
                          ],
                        }),
                        r.jsxs("span", {
                          className: "pills",
                          children: [
                            r.jsx("button", { type: "button", className: "btn small primary", onClick: () => confirm(rep), children: "Add to register" }),
                            r.jsx("button", { type: "button", className: "btn small ghost", onClick: () => decline(rep), children: "Not needed" }),
                          ],
                        }),
                      ],
                    },
                    rep.id,
                  ),
                ),
              }),
          done.length > 0 &&
            r.jsx("p", {
              className: "muted small-text",
              children: `Recently dealt with: ${done.map((x) => `${ae(pupilOf(x.pupilId))} (${x.status === "confirmed" ? "added" : "not needed"})`).join(", ")}`,
            }),
        ],
      }),
    ],
  });
}

function ParentReportsBanner() {
  const { data: d } = ge();
  const n = (d.parentReports ?? []).filter((x) => x.status === "waiting").length;
  return n
    ? r.jsxs("p", {
        className: "notice",
        children: [
          r.jsx("strong", { children: `${n} absence${n === 1 ? "" : "s"} reported by parents` }),
          " waiting to be confirmed. ",
          r.jsx("a", { href: "#portal", children: "Open the list" }),
        ],
      })
    : null;
}

/* ===== Staff management (added November 2026) ===== */
const STAFF_ROLES = ["teacher", "boarding", "office", "leader", "welfare", "kitchen", "it", "admin"];
function nextStaffId(d) {
  const n = d.staff.reduce((m, s) => (/^st\d+$/.test(s.id) ? Math.max(m, Number(s.id.slice(2))) : m), 0) + 1;
  return `st${String(n).padStart(3, "0")}`;
}
function activeStaff(d) {
  return d.staff.filter((s) => s.status !== "left");
}
function schoolDomain(d) {
  const s = d.staff.find((x) => x.email && x.email.includes("@"));
  return s ? s.email.split("@")[1] : "school.example";
}

function StaffPanel({ member: m, onClose: close }) {
  const { data: d, update, user, can, toast } = ge();
  const isNew = !m;
  const editable = can("editStaff");
  const [h, setH] = W.useState(() =>
    m
      ? {
          title: m.title,
          firstName: m.firstName,
          lastName: m.lastName,
          email: m.email,
          jobTitle: m.jobTitle ?? "",
          roles: [...m.roles],
          departmentIds: [...(m.departmentIds ?? [])],
          groupIds: d.groups.filter((g) => g.tutorIds.includes(m.id)).map((g) => g.id),
          setIds: (d.sets ?? []).filter((s) => s.teacherIds.includes(m.id)).map((s) => s.id),
        }
      : { title: "Mrs", firstName: "", lastName: "", email: "", jobTitle: "", roles: ["teacher"], departmentIds: [], groupIds: [], setIds: [] },
  );
  const [err, setErr] = W.useState("");
  const set = (k, v) => setH((x) => ({ ...x, [k]: v }));
  const flip = (k, v) => setH((x) => ({ ...x, [k]: x[k].includes(v) ? x[k].filter((y) => y !== v) : [...x[k], v] }));
  const otherAdmins = activeStaff(d).filter((s) => s.roles.includes("admin") && (!m || s.id !== m.id)).length;
  const save = () => {
    const email = h.email.trim().toLowerCase();
    if (!h.firstName.trim() || !h.lastName.trim()) return setErr("Enter a first name and surname.");
    if (!/^[^@\s]+@[^@\s]+$/.test(email)) return setErr("Enter their school Google email address.");
    if (d.staff.some((s) => s.email.toLowerCase() === email && (!m || s.id !== m.id))) return setErr("Someone else already has that email address.");
    if (!h.roles.length) return setErr("Choose at least one role.");
    if (!h.roles.includes("admin") && otherAdmins === 0) return setErr("The school needs at least one administrator. Give someone else the role first.");
    const now = new Date().toISOString().slice(0, 19);
    update((x) => {
      const id = m ? m.id : nextStaffId(x);
      const rec = {
        ...(m ?? {}),
        id,
        title: h.title,
        firstName: h.firstName.trim(),
        lastName: h.lastName.trim(),
        email,
        jobTitle: h.jobTitle.trim(),
        roles: STAFF_ROLES.filter((rl) => h.roles.includes(rl)),
        departmentIds: h.departmentIds,
        status: "active",
      };
      const log = [...(x.peopleLog ?? [])];
      if (!m) log.push({ at: now, by: user.id, staffId: id, field: "Record", from: "", to: "Added" });
      else {
        const name = (s) => `${s.title} ${s.firstName} ${s.lastName}`;
        name(m) !== name(rec) && log.push({ at: now, by: user.id, staffId: id, field: "Name", from: name(m), to: name(rec) });
        m.email !== rec.email && log.push({ at: now, by: user.id, staffId: id, field: "Email", from: m.email, to: rec.email });
        (m.jobTitle ?? "") !== rec.jobTitle && log.push({ at: now, by: user.id, staffId: id, field: "Job", from: m.jobTitle ?? "", to: rec.jobTitle });
        m.roles.join() !== rec.roles.join() &&
          log.push({ at: now, by: user.id, staffId: id, field: "Roles", from: m.roles.map((q) => Ma[q]).join(", "), to: rec.roles.map((q) => Ma[q]).join(", ") });
      }
      return {
        ...x,
        peopleLog: log,
        staff: m ? x.staff.map((s) => (s.id === id ? rec : s)) : [...x.staff, rec],
        groups: x.groups.map((g) => {
          const want = h.groupIds.includes(g.id),
            has = g.tutorIds.includes(id);
          return want === has ? g : { ...g, tutorIds: want ? [...g.tutorIds, id] : g.tutorIds.filter((t) => t !== id) };
        }),
        sets: (x.sets ?? []).map((s) => {
          const want = h.setIds.includes(s.id),
            has = s.teacherIds.includes(id);
          return want === has ? s : { ...s, teacherIds: want ? [...s.teacherIds, id] : s.teacherIds.filter((t) => t !== id) };
        }),
      };
    });
    toast(isNew ? `Added ${h.firstName} ${h.lastName}` : `Saved ${h.firstName} ${h.lastName}`);
    close();
  };
  const leave = () => {
    if (m.id === user.id) return setErr("You can't mark yourself as left. Ask another administrator.");
    if (m.roles.includes("admin") && otherAdmins === 0) return setErr("They're the only administrator. Give someone else the role first.");
    const today = Ve(new Date());
    update((x) => ({
      ...x,
      staff: x.staff.map((s) => (s.id === m.id ? { ...s, status: "left", leftOn: today } : s)),
      groups: x.groups.map((g) => ({ ...g, tutorIds: g.tutorIds.filter((t) => t !== m.id) })),
      sets: (x.sets ?? []).map((s) => ({ ...s, teacherIds: s.teacherIds.filter((t) => t !== m.id) })),
      peopleLog: [...(x.peopleLog ?? []), { at: new Date().toISOString().slice(0, 19), by: user.id, staffId: m.id, field: "Left", from: "", to: today }],
    }));
    toast(`${m.firstName} ${m.lastName} can no longer sign in. Their registers and sets need a new teacher.`);
    close();
  };
  const restore = () => {
    update((x) => ({
      ...x,
      staff: x.staff.map((s) => (s.id === m.id ? { ...s, status: "active", leftOn: "" } : s)),
      peopleLog: [...(x.peopleLog ?? []), { at: new Date().toISOString().slice(0, 19), by: user.id, staffId: m.id, field: "Returned", from: "", to: Ve(new Date()) }],
    }));
    toast(`${m.firstName} ${m.lastName} can sign in again`);
    close();
  };
  const left = m && m.status === "left";
  const log = m ? (d.peopleLog ?? []).filter((x) => x.staffId === m.id).slice(-6).reverse() : [];
  const actGroups = d.groups.filter((g) => g.kind !== "registration");
  const setsByYear = Ht.map((y) => [y, (d.sets ?? []).filter((s) => s.year === y).sort(setOrder)]).filter(([, l]) => l.length);
  const box = (k, v, label) =>
    r.jsxs(
      "label",
      {
        className: "check",
        children: [r.jsx("input", { type: "checkbox", checked: h[k].includes(v), disabled: !editable || left, onChange: () => flip(k, v) }), r.jsx("span", { children: label })],
      },
      v,
    );
  const field = (k, label, type = "text", extra = {}) =>
    r.jsxs("label", {
      className: "field",
      children: [
        r.jsx("span", { className: "field-label", children: label }),
        r.jsx("input", { type, value: h[k], disabled: !editable || left, onChange: (e) => set(k, e.target.value), ...extra }),
      ],
    });
  return r.jsxs(Qt, {
    title: isNew ? "Add a member of staff" : `${m.title} ${m.firstName} ${m.lastName}`,
    onClose: close,
    footer:
      editable &&
      r.jsxs(r.Fragment, {
        children: [
          !isNew && !left && r.jsx(gl, { label: "Mark as left", confirmLabel: "Yes, they have left", onConfirm: leave, danger: !0 }),
          left && r.jsx("button", { type: "button", className: "btn", onClick: restore, children: "They've come back" }),
          r.jsx("span", { className: "spacer" }),
          r.jsx("button", { type: "button", className: "btn ghost", onClick: close, children: "Cancel" }),
          !left && r.jsx("button", { type: "button", className: "btn primary", onClick: save, children: isNew ? "Add" : "Save changes" }),
        ],
      }),
    children: [
      m && r.jsx(SarButton, { kind: "staff", subject: m }),
      left && r.jsx("p", { className: "notice", children: `Left on ${fmtDay(m.leftOn)}. They can't sign in, but their name stays on the registers they took.` }),
      r.jsxs("div", {
        className: "roll-fields",
        children: [
          r.jsxs("label", {
            className: "field",
            children: [
              r.jsx("span", { className: "field-label", children: "Title" }),
              r.jsx("select", {
                value: h.title,
                disabled: !editable || left,
                onChange: (e) => set("title", e.target.value),
                children: ["Mr", "Mrs", "Ms", "Miss", "Mx", "Dr"].map((t) => r.jsx("option", { value: t, children: t }, t)),
              }),
            ],
          }),
          field("jobTitle", "Job title"),
          field("firstName", "First name"),
          field("lastName", "Surname"),
          r.jsx("div", { className: "span-2", children: field("email", "School Google email", "email", { placeholder: `name@${schoolDomain(d)}` }) }),
        ],
      }),
      r.jsx("p", { className: "muted small-text", children: "They sign in with this Google account. When IT closes the account, they can no longer get in, even before you mark them as left." }),
      r.jsx("h3", { className: "sub-title", children: "Roles" }),
      r.jsx("div", { className: "check-grid", children: STAFF_ROLES.map((rl) => box("roles", rl, Ma[rl])) }),
      r.jsxs("p", { className: "muted small-text", children: ["What each role can do is set on the ", r.jsx("a", { href: "#access", onClick: close, children: "Access" }), " page."] }),
      r.jsx("h3", { className: "sub-title", children: "Part of the school" }),
      r.jsx("div", { className: "check-grid", children: d.departments.map((dep) => box("departmentIds", dep.id, dep.name)) }),
      actGroups.length > 0 && r.jsx("h3", { className: "sub-title", children: "Activities they run" }),
      actGroups.length > 0 && r.jsx("div", { className: "check-grid", children: actGroups.map((g) => box("groupIds", g.id, g.name)) }),
      r.jsx("p", { className: "muted small-text", children: "Any teacher can take any registration group's register, so there's nothing to set for registers." }),
      setsByYear.length > 0 && r.jsx("h3", { className: "sub-title", children: `Sets they teach (${h.setIds.length})` }),
      setsByYear.map(([y, l]) =>
        r.jsxs(
          "details",
          {
            className: "roll-year",
            open: l.some((s) => h.setIds.includes(s.id)),
            children: [
              r.jsx("summary", { children: `${y} (${l.filter((s) => h.setIds.includes(s.id)).length})` }),
              r.jsx("div", { className: "check-grid", children: l.map((s) => box("setIds", s.id, s.name.replace(`${y} `, ""))) }),
            ],
          },
          y,
        ),
      ),
      log.length > 0 &&
        r.jsxs(r.Fragment, {
          children: [
            r.jsx("h3", { className: "sub-title", children: "Changes to this record" }),
            r.jsx("ul", {
              className: "mini-list",
              children: log.map((x, k) =>
                r.jsxs("li", { children: [r.jsx("span", { children: x.from ? `${x.field}: ${x.from} → ${x.to}` : `${x.field}${x.to ? `: ${x.to}` : ""}` }), r.jsx("span", { className: "muted", children: `${staffShort(d, x.by) || "Someone"}, ${shortWhen(x.at)}` })] }, k),
              ),
            }),
          ],
        }),
      err && r.jsx("p", { className: "error", role: "alert", children: err }),
    ],
  });
}

function StaffPage() {
  const { data: d, can } = ge();
  const [open, setOpen] = W.useState(null);
  const [q, setQ] = W.useState("");
  const term = q.trim().toLowerCase();
  const match = (s) => !term || `${s.firstName} ${s.lastName} ${s.jobTitle ?? ""}`.toLowerCase().includes(term);
  const active = activeStaff(d).filter(match).sort((a, b) => a.lastName.localeCompare(b.lastName));
  const gone = d.staff.filter((s) => s.status === "left").sort((a, b) => (b.leftOn ?? "").localeCompare(a.leftOn ?? ""));
  const noTeacher = [
    ...d.groups.filter((g) => g.kind !== "registration" && g.tutorIds.length === 0).map((g) => g.name),
    ...(d.sets ?? []).filter((s) => s.teacherIds.length === 0).map((s) => s.name),
  ];
  const editor = can("editStaff");
  const current = open === "new" ? null : d.staff.find((s) => s.id === open);
  const row = (o) =>
    r.jsxs(
      "tr",
      {
        children: [
          r.jsx("td", {
            children: r.jsxs("button", {
              type: "button",
              className: "row-link staff-link",
              onClick: () => setOpen(o.id),
              children: [
                r.jsx(rt, { name: `${o.firstName} ${o.lastName}`, small: !0 }),
                r.jsxs("span", {
                  children: [
                    r.jsxs("span", { className: "strong", children: [o.title, " ", o.firstName, " ", o.lastName] }),
                    r.jsx("span", { className: "block muted small-text", children: o.email }),
                  ],
                }),
              ],
            }),
          }),
          r.jsx("td", { className: "hide-sm", children: o.jobTitle }),
          r.jsx("td", { children: r.jsx("span", { className: "pills", children: o.roles.map((u) => r.jsx("span", { className: `pill role-${u}`, children: Ma[u] }, u)) }) }),
          r.jsx("td", {
            className: "hide-sm",
            children:
              d.groups.filter((u) => u.tutorIds.includes(o.id)).map((u) => u.name).join(", ") ||
              r.jsx("span", { className: "muted", children: "None" }),
          }),
        ],
      },
      o.id,
    );
  const head = r.jsx("thead", {
    children: r.jsxs("tr", {
      children: [
        r.jsx("th", { scope: "col", children: "Name" }),
        r.jsx("th", { scope: "col", className: "hide-sm", children: "Job" }),
        r.jsx("th", { scope: "col", children: "Roles" }),
        r.jsx("th", { scope: "col", className: "hide-sm", children: "Activities" }),
      ],
    }),
  });
  return r.jsxs("div", {
    className: "stack",
    children: [
      r.jsx(jt, { title: "Staff", summary: "Each person's roles decide what they can see and change. Open anyone to change their roles, activities or sets." }),
      noTeacher.length > 0 &&
        r.jsxs("p", { className: "notice", children: [r.jsx("strong", { children: "No teacher yet: " }), noTeacher.join(", ")] }),
      r.jsxs("div", {
        className: "filters",
        children: [
          r.jsxs("label", {
            className: "field grow",
            children: [r.jsx("span", { className: "field-label", children: "Find someone" }), r.jsx("input", { type: "search", value: q, placeholder: "Name or job", onChange: (e) => setQ(e.target.value) })],
          }),
          editor && r.jsx("button", { type: "button", className: "btn primary", onClick: () => setOpen("new"), children: "Add a member of staff" }),
        ],
      }),
      r.jsx("div", { className: "table-wrap", children: r.jsxs("table", { className: "table", children: [head, r.jsx("tbody", { children: active.map(row) })] }) }),
      gone.length > 0 &&
        r.jsxs("section", {
          className: "stack-tight",
          children: [
            r.jsx("h2", { className: "section-title", children: "Left" }),
            r.jsx("ul", {
              className: "mini-list",
              children: gone.map((s) =>
                r.jsxs("li", {
                  children: [
                    r.jsx("button", { type: "button", className: "row-link", onClick: () => setOpen(s.id), children: `${s.title} ${s.firstName} ${s.lastName}` }),
                    r.jsx("span", { className: "muted", children: `left ${fmtDay(s.leftOn)}` }),
                  ],
                }, s.id),
              ),
            }),
          ],
        }),
      r.jsx("p", { className: "muted small-text", children: "In the finished system, staff sign in with their school Google account, and IT approves the app for the school." }),
      open && r.jsx(StaffPanel, { member: current, onClose: () => setOpen(null) }, open),
    ],
  });
}

/* ===== Privacy: restricted welfare notes, retention and subject access (added November 2026) ===== */
/* Best-guess retention periods. The school's data lead can change them on the Access page. */
const DEFAULT_RETENTION = {
  pupilAge: 25,
  contactsYears: 1,
  attendanceYears: 3,
  logYears: 6,
  staffYears: 6,
};
const YEAR_AGE = Object.fromEntries([...Pt, ...Ht].map((y, k) => [y, 5 + k]));
function addYears(s, n) {
  const t = pl(s);
  return (t.setFullYear(t.getFullYear() + n), Ve(t));
}
function schoolYearEnd(s) {
  const t = pl(s);
  return `${t.getMonth() >= 7 ? t.getFullYear() + 1 : t.getFullYear()}-07-31`;
}

const SAMPLE_WELFARE = [
  "Asthma: inhaler in bag, spare in the medical room.",
  "Nut allergy: adrenaline pen with pupil and in the medical room. Care plan held by Matron.",
  "Type 1 diabetes: care plan with Matron. May need to eat in lessons.",
  "Pastoral: family going through a separation. Weekly check-in with Mrs Guthrie.",
  "Hay fever: antihistamine kept by Matron, parents' consent on file.",
  "Pastoral: bereavement in October. Speak to Mrs Guthrie before raising it.",
  "Epilepsy: seizure plan in the medical room. Staff on trips must be told.",
  "Coeliac disease: kitchen informed.",
];

function addPrivacy(d) {
  if (d.privacySeeded) return { ...d, retention: { ...DEFAULT_RETENTION, ...(d.retention ?? {}) } };
  let out = { ...d, privacySeeded: !0, retention: { ...DEFAULT_RETENTION, ...(d.retention ?? {}) } };
  /* Welfare-trained staff: Matron and one teacher */
  out.staff = out.staff.map((s) =>
    (s.id === "gillian-carnegie" || s.id === "sarah-guthrie") && !s.roles.includes("welfare")
      ? { ...s, roles: [...s.roles, "welfare"] }
      : s,
  );
  /* Restricted notes for a few pupils */
  const pick = [...out.pupils].sort((a, b) => a.id.localeCompare(b.id)).filter((_, k) => k % 23 === 4);
  out.pupils = out.pupils.map((p) => {
    const k = pick.findIndex((x) => x.id === p.id);
    return { ...p, welfareNotes: p.welfareNotes ?? (k >= 0 ? SAMPLE_WELFARE[k % SAMPLE_WELFARE.length] : "") };
  });
  /* Old records so the retention check has something to show */
  const base = { departmentId: "senior", boarding: "none", journey: {}, notes: "", scn: "", startDate: "2012-08-20" };
  const callum = {
    ...base,
    id: nextPupilId(out),
    firstName: "Callum",
    lastName: "Ogilvie",
    year: "S6",
    groupId: "s6",
    leaveDate: "2018-06-29",
    welfareNotes: "Pastoral support in S4. Full file held by the welfare lead.",
    memberships: [{ groupId: "s6", from: "2017-08-21", to: "2018-06-29" }],
  };
  out.pupilsLeft = [...(out.pupilsLeft ?? []), callum];
  const erin = {
    ...base,
    id: nextPupilId(out),
    firstName: "Erin",
    lastName: "Mackie",
    year: "P7",
    departmentId: "junior",
    groupId: "p7",
    startDate: "2019-08-19",
    leaveDate: "2025-06-27",
    welfareNotes: "",
    memberships: [{ groupId: "p7", from: "2024-08-19", to: "2025-06-27" }],
  };
  out.pupilsLeft = [...out.pupilsLeft, erin];
  const n = (out.parents ?? []).length;
  const mk = (k, title, first) => ({
    id: `c${String(n + k).padStart(3, "0")}`,
    familyId: `fold${erin.id}`,
    title,
    firstName: first,
    lastName: "Mackie",
    email: `${first.toLowerCase()}.mackie@example.com`,
    phone: `07700 900${String(900 + k).padStart(3, "0")}`,
    town: "Laurencekirk",
    household: "A",
  });
  const mum = mk(1, "Mrs", "Lynne"),
    dad = mk(2, "Mr", "Grant");
  out.parents = [...(out.parents ?? []), mum, dad];
  out.parentLinks = [
    ...(out.parentLinks ?? []),
    ...[mum, dad].map((c, i) => ({
      pupilId: erin.id,
      contactId: c.id,
      relationship: i ? "Father" : "Mother",
      priority: i + 1,
      livesWith: !0,
      responsibility: !0,
      receives: { reports: !0, letters: !0, portal: !0 },
    })),
  ];
  out.staff = [
    ...out.staff,
    {
      id: nextStaffId(out),
      title: "Mr",
      firstName: "Brian",
      lastName: "Hay",
      email: "b.hay@ballinstrath.example",
      roles: ["teacher"],
      departmentIds: ["senior"],
      jobTitle: "Teacher of Physics",
      status: "left",
      leftOn: "2019-06-28",
    },
  ];
  return out;
}

/* What is due under the retention rules today */
function retentionDue(d) {
  const ret = { ...DEFAULT_RETENTION, ...(d.retention ?? {}) };
  const today = todayStr();
  const left = d.pupilsLeft ?? [];
  const records = left.filter((p) => {
    if (p.anonymised || !p.leaveDate) return !1;
    const keep = Math.max(1, ret.pupilAge - (YEAR_AGE[p.year] ?? 17));
    return addYears(p.leaveDate, keep) < today;
  });
  const contacts = left.filter(
    (p) => p.leaveDate && addYears(p.leaveDate, ret.contactsYears) < today && (d.parentLinks ?? []).some((l) => l.pupilId === p.id),
  );
  const marks = Object.keys(d.marks ?? {}).filter((k) => addYears(schoolYearEnd(k.split("|")[0]), ret.attendanceYears) < today);
  const logCut = addYears(today, -ret.logYears);
  const logs = (d.peopleLog ?? []).filter((x) => (x.at ?? "").slice(0, 10) < logCut).length + (d.changes ?? []).filter((x) => (x.at ?? "").slice(0, 10) < logCut).length;
  const staff = d.staff.filter((s) => s.status === "left" && !s.anonymised && s.leftOn && addYears(s.leftOn, ret.staffYears) < today);
  const review = [...d.pupils, ...left].filter((p) => p.welfareNotes && records.some((x) => x.id === p.id));
  return { records, contacts, marks, logs, staff, review, ret };
}
function applyRetention(d, me) {
  const due = retentionDue(d);
  const recIds = new Set(due.records.map((p) => p.id));
  const conIds = new Set(due.contacts.map((p) => p.id));
  const staffIds = new Set(due.staff.map((s) => s.id));
  const logCut = addYears(todayStr(), -due.ret.logYears);
  const links = (d.parentLinks ?? []).filter((l) => !conIds.has(l.pupilId));
  const stillLinked = new Set(links.map((l) => l.contactId));
  const marks = { ...(d.marks ?? {}) };
  for (const k of due.marks) delete marks[k];
  const anonymise = (p) =>
    recIds.has(p.id)
      ? {
          ...p,
          firstName: "Former",
          lastName: `pupil ${p.id}`,
          scn: "",
          notes: "",
          journey: {},
          anonymised: !0,
          /* Welfare notes are never deleted automatically: they are sealed for the welfare lead */
          welfareSealed: p.welfareNotes ? { name: `${p.firstName} ${p.lastName}`, notes: p.welfareNotes } : void 0,
          welfareNotes: "",
        }
      : p;
  return {
    ...d,
    pupilsLeft: (d.pupilsLeft ?? []).map(anonymise),
    parentLinks: links,
    parents: (d.parents ?? []).filter((c) => stillLinked.has(c.id) || !(d.parentLinks ?? []).some((l) => l.contactId === c.id && conIds.has(l.pupilId))),
    marks,
    peopleLog: [
      ...(d.peopleLog ?? []).filter((x) => (x.at ?? "").slice(0, 10) >= logCut),
      { at: new Date().toISOString().slice(0, 19), by: me ? me.id : "", field: "Retention check", from: "", to: `${due.records.length} records anonymised, ${due.contacts.length} families' contacts deleted, ${due.marks.length} register entries deleted, ${due.staff.length} staff records anonymised` },
    ],
    changes: (d.changes ?? []).filter((x) => (x.at ?? "").slice(0, 10) >= logCut),
    staff: d.staff.map((s) =>
      staffIds.has(s.id) ? { ...s, firstName: "Former", lastName: `staff member ${s.id}`, email: `former-${s.id}@invalid`, anonymised: !0 } : s,
    ),
    retentionRuns: [...(d.retentionRuns ?? []), { at: new Date().toISOString().slice(0, 19), by: me ? me.id : "" }],
  };
}

function RetentionCard() {
  const { data: d, update, user, can, toast } = ge();
  const due = retentionDue(d);
  const ret = due.ret;
  const setRet = (k, v) => update((x) => ({ ...x, retention: { ...DEFAULT_RETENTION, ...(x.retention ?? {}), [k]: Math.max(1, Number(v) || 1) } }));
  const num = (k, label, hint) =>
    r.jsxs("label", {
      className: "field",
      children: [
        r.jsx("span", { className: "field-label", children: label }),
        r.jsx("input", { type: "number", min: 1, max: 100, value: ret[k], onChange: (e) => setRet(k, e.target.value) }),
        r.jsx("span", { className: "muted small-text", children: hint }),
      ],
    });
  const total = due.records.length + due.contacts.length + due.marks.length + due.logs + due.staff.length;
  const last = (d.retentionRuns ?? []).slice(-1)[0];
  return r.jsxs("section", {
    className: "card stack-tight",
    children: [
      r.jsx("h2", { className: "section-title", children: "Keeping and deleting data" }),
      r.jsx("p", {
        className: "muted small-text",
        children:
          "Best-guess starting points based on common UK school guidance. Check them against the school's retention schedule and change them here.",
      }),
      r.jsxs("div", {
        className: "roll-fields",
        children: [
          num("pupilAge", "Leavers' records: keep until they would be", "Years old. Worked out from their year when they left."),
          num("contactsYears", "Leavers' parent contacts: years", "Deleted this long after the pupil leaves."),
          num("attendanceYears", "Register entries: years", "After the end of the school year."),
          num("logYears", "Change history: years", "For registers, pupils and staff."),
          num("staffYears", "Staff who have left: years", "Then their record is anonymised."),
        ],
      }),
      r.jsx("p", {
        className: "small-text",
        children:
          "Medical and pastoral notes are never deleted automatically. Inquiries into historical abuse have asked schools to keep this kind of record, so when a leaver's record is anonymised, their notes are sealed for the welfare lead to review.",
      }),
      r.jsx("h3", { className: "sub-title", children: "Due today" }),
      r.jsxs("ul", {
        className: "mini-list",
        children: [
          r.jsxs("li", { children: [r.jsx("span", { children: "Leavers' records to anonymise" }), r.jsx("span", { className: "mono", children: due.records.length ? due.records.map((p) => `${p.firstName} ${p.lastName} (left ${fmtDay(p.leaveDate)})`).join(", ") : "0" })] }),
          r.jsxs("li", { children: [r.jsx("span", { children: "Families' contact details to delete" }), r.jsx("span", { className: "mono", children: due.contacts.length ? due.contacts.map((p) => `${p.firstName} ${p.lastName}'s parents`).join(", ") : "0" })] }),
          r.jsxs("li", { children: [r.jsx("span", { children: "Old register entries" }), r.jsx("span", { className: "mono", children: due.marks.length })] }),
          r.jsxs("li", { children: [r.jsx("span", { children: "Old change history entries" }), r.jsx("span", { className: "mono", children: due.logs })] }),
          r.jsxs("li", { children: [r.jsx("span", { children: "Former staff to anonymise" }), r.jsx("span", { className: "mono", children: due.staff.length ? due.staff.map((s) => `${s.title} ${s.firstName} ${s.lastName}`).join(", ") : "0" })] }),
          due.review.length > 0 && r.jsxs("li", { children: [r.jsx("span", { children: "Welfare notes to seal for review" }), r.jsx("span", { className: "mono", children: due.review.length })] }),
        ],
      }),
      can("setup") &&
        (total > 0
          ? r.jsx(gl, {
              label: `Apply the retention rules (${total})`,
              confirmLabel: "Yes, delete and anonymise",
              danger: !0,
              onConfirm: () => {
                update((x) => applyRetention(x, user));
                toast("Retention rules applied");
              },
            })
          : r.jsx("p", { className: "muted", children: "Nothing is due." })),
      last && r.jsx("p", { className: "muted small-text", children: `Last applied by ${staffShort(d, last.by) || "someone"} on ${shortWhen(last.at)}. In the finished system this check runs every night and IT gets a summary.` }),
    ],
  });
}

function WelfareView({ pupil: p }) {
  const { data: d, update, user, can, toast } = ge();
  const [editing, setEditing] = W.useState(!1);
  const [text, setText] = W.useState("");
  if (!can("welfare")) return null;
  const live = allPupilsOf(d).find((x) => x.id === p.id) ?? p;
  const save = () => {
    update((x) => {
      const fix = (q) => (q.id === p.id ? { ...q, welfareNotes: text.trim() } : q);
      return {
        ...x,
        pupils: x.pupils.map(fix),
        pupilsUpcoming: (x.pupilsUpcoming ?? []).map(fix),
        pupilsLeft: (x.pupilsLeft ?? []).map(fix),
        peopleLog: [...(x.peopleLog ?? []), { at: new Date().toISOString().slice(0, 19), by: user.id, pupilId: p.id, field: "Medical and pastoral notes", from: "", to: "Changed" }],
      };
    });
    setEditing(!1);
    toast("Notes saved");
  };
  return r.jsxs("div", {
    className: "welfare-box",
    children: [
      r.jsx("h3", { className: "sub-title", children: "Medical and pastoral notes (restricted)" }),
      editing
        ? r.jsxs(r.Fragment, {
            children: [
              r.jsx("textarea", { rows: 4, value: text, "aria-label": "Medical and pastoral notes", onChange: (e) => setText(e.target.value) }),
              r.jsxs("span", {
                className: "pills",
                children: [
                  r.jsx("button", { type: "button", className: "btn small primary", onClick: save, children: "Save notes" }),
                  r.jsx("button", { type: "button", className: "btn small ghost", onClick: () => setEditing(!1), children: "Cancel" }),
                ],
              }),
            ],
          })
        : r.jsxs(r.Fragment, {
            children: [
              live.welfareNotes ? r.jsx("p", { children: live.welfareNotes }) : r.jsx("p", { className: "muted", children: "None recorded." }),
              r.jsx("span", { children: r.jsx("button", { type: "button", className: "btn small", onClick: () => (setText(live.welfareNotes ?? ""), setEditing(!0)), children: "Edit notes" }) }),
            ],
          }),
      live.welfareSealed && r.jsx("p", { className: "small-text", children: `Sealed record for ${live.welfareSealed.name}: ${live.welfareSealed.notes}` }),
      r.jsx("p", { className: "muted small-text", children: "Only Matron and welfare-trained staff can see this." }),
    ],
  });
}
function WelfareField({ value: h, set: L }) {
  const { can } = ge();
  if (!can("welfare")) return null;
  return r.jsxs("label", {
    className: "field welfare-box",
    children: [
      r.jsx("span", { className: "field-label", children: "Medical and pastoral notes (restricted)" }),
      r.jsx("textarea", { rows: 3, value: h.welfareNotes ?? "", onChange: (e) => L("welfareNotes", e.target.value) }),
      r.jsx("span", { className: "muted small-text", children: "Only Matron and welfare-trained staff can see this. Changes are logged without the content." }),
    ],
  });
}

/* ----- Subject access: one readable file with everything held about a person ----- */
function esc(s) {
  return String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
}
function sarTable(head, rows) {
  if (!rows.length) return "<p><em>None held.</em></p>";
  return `<table><thead><tr>${head.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${rows
    .map((row) => `<tr>${row.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`)
    .join("")}</tbody></table>`;
}
function sarDoc(d, me, title, sections, note) {
  const when = new Date().toLocaleString("en-GB");
  return `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><title>${esc(title)}</title><style>body{font:14px/1.5 system-ui,sans-serif;max-width:900px;margin:32px auto;padding:0 16px;color:#1b1b1b}h1{font-size:22px}h2{font-size:16px;margin-top:28px;border-bottom:1px solid #ccc;padding-bottom:4px}table{border-collapse:collapse;width:100%;margin:8px 0}th,td{border:1px solid #ddd;padding:6px 8px;text-align:left;vertical-align:top}th{background:#f3f3f3}.note{background:#fff7e0;border:1px solid #e6c97a;padding:10px 12px;border-radius:6px}</style></head><body><h1>${esc(title)}</h1><p>Produced by ${esc(me ? `${me.title} ${me.firstName} ${me.lastName}` : "")} on ${esc(when)} from the ${esc(d.school.name)} registers system.</p><p class="note">${esc(note)}</p>${sections
    .map(([h, html]) => `<h2>${esc(h)}</h2>${html}`)
    .join("")}</body></html>`;
}
/* Inside Claude the page asks the viewer to confirm the save. Opened as a
   plain file, it falls back to an ordinary browser download. */
async function downloadHtml(name, html) {
  if (window.claude && typeof window.claude.use === "function") {
    const downloads = await window.claude.use("downloads");
    if (!downloads) throw { code: "unavailable" };
    return downloads.save({ filename: name, data: html });
  }
  const blob = new Blob([html], { type: "text/html" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => (URL.revokeObjectURL(a.href), a.remove()), 1e3);
}
function safeName(s) {
  return s.replace(/[^A-Za-z0-9 -]/g, "").trim().replace(/\s+/g, "-");
}
function pupilSar(d, me, p, withWelfare) {
  const gname = (gid) => (d.groups.find((g) => g.id === gid) ?? {}).name ?? gid;
  const marks = Object.entries(d.marks ?? {})
    .filter(([k]) => k.split("|")[2] === p.id)
    .map(([k, v]) => [k.split("|")[0], k.split("|")[1] === "am" ? "Morning" : "Afternoon", rr(d, v), staffShort(d, v.by) || "", v.at ? shortWhen(v.at) : ""])
    .sort((a, b) => a[0].localeCompare(b[0]) || a[1].localeCompare(b[1]));
  const links = (d.parentLinks ?? []).filter((l) => l.pupilId === p.id);
  const sets = (d.sets ?? []).filter((s) => setPupils(d, s).some((x) => x.id === p.id));
  const log = (d.peopleLog ?? []).filter((x) => x.pupilId === p.id);
  const reports = (d.parentReports ?? []).filter((x) => x.pupilId === p.id);
  const sections = [
    [
      "Pupil record",
      sarTable(["Field", "Value"], [
        ["Name", `${p.firstName} ${p.lastName}`],
        ["Year", p.year],
        ["Registration group", gname(p.groupId)],
        ["Boarding", _a[p.boarding] ?? p.boarding],
        ["Start date", fmtDay(p.startDate)],
        ["Leaving date", fmtDay(p.leaveDate)],
        ["Scottish Candidate Number", p.scn],
        ["Notes for staff", p.notes],
        ["Internal ID", p.id],
      ]),
    ],
    ["Registration group history", sarTable(["Group", "From", "To"], (p.memberships ?? []).map((m) => [gname(m.groupId), fmtDay(m.from), m.to ? fmtDay(m.to) : "Now"]))],
    ["Classes", sarTable(["Set", "Teacher"], sets.map((s) => [s.name, setTeachers(d, s)]))],
    ["Subject choices", sarTable(["Subject"], (d.subjectChoices?.[p.id] ?? []).map((sid) => [(d.subjects.find((s) => s.id === sid) ?? {}).name ?? sid]))],
    [
      "Parents and carers held on file",
      sarTable(["Name", "Relationship", "Order", "Lives with", "Parental responsibility"], links.map((l) => {
        const c = (d.parents ?? []).find((x) => x.id === l.contactId) ?? {};
        return [`${c.title ?? ""} ${c.firstName ?? ""} ${c.lastName ?? ""}`.trim(), l.relationship, l.priority, l.livesWith ? "Yes" : "No", l.responsibility ? "Yes" : "No"];
      })),
    ],
    ["Attendance", sarTable(["Date", "Session", "Mark", "Recorded by", "When"], marks)],
    ["Absences reported by parents", sarTable(["From", "To", "Reason", "Note", "Status"], reports.map((x) => [fmtDay(x.from), fmtDay(x.to), x.reasonLabel, x.note, x.status]))],
    ["Changes to the record", sarTable(["When", "By", "What", "From", "To"], log.map((x) => [shortWhen(x.at), staffShort(d, x.by), x.field, x.from, x.to]))],
    [
      "Medical and pastoral notes",
      withWelfare
        ? p.welfareNotes || p.welfareSealed
          ? `<p>${esc(p.welfareNotes || p.welfareSealed?.notes)}</p>`
          : "<p><em>None held.</em></p>"
        : "<p><em>Held separately. The welfare lead must review and add these before the file is sent.</em></p>",
    ],
  ];
  return sarDoc(
    d,
    me,
    `Information held about ${p.firstName} ${p.lastName}`,
    sections,
    "Check this file before sending it. Remove anything about other people, and anything an exemption allows you to withhold, such as information that could harm a child's welfare. Ask the data lead if unsure.",
  );
}
function contactSar(d, me, c) {
  const links = (d.parentLinks ?? []).filter((l) => l.contactId === c.id);
  const reports = (d.parentReports ?? []).filter((x) => x.contactId === c.id);
  return sarDoc(
    d,
    me,
    `Information held about ${c.title} ${c.firstName} ${c.lastName}`,
    [
      ["Contact record", sarTable(["Field", "Value"], [["Name", `${c.title} ${c.firstName} ${c.lastName}`], ["Email", c.email], ["Phone", c.phone], ["Town", c.town], ["Internal ID", c.id]])],
      [
        "Children linked to this contact",
        sarTable(["Child", "Relationship", "Order", "Lives with", "Parental responsibility", "Gets"], links.map((l) => {
          const p = allPupilsOf(d).find((x) => x.id === l.pupilId);
          return [p ? ae(p) : "", l.relationship, l.priority, l.livesWith ? "Yes" : "No", l.responsibility ? "Yes" : "No", receivesText(l)];
        })),
      ],
      ["Messages sent through the portal", sarTable(["Sent", "About", "From", "To", "Reason", "Note", "Status"], reports.map((x) => [shortWhen(x.at), ae(allPupilsOf(d).find((p) => p.id === x.pupilId)), fmtDay(x.from), fmtDay(x.to), x.reasonLabel, x.note, x.status]))],
    ],
    "Check this file before sending it. Remove anything about other people that you aren't allowed to share. Ask the data lead if unsure.",
  );
}
function staffSar(d, me, s) {
  const log = (d.peopleLog ?? []).filter((x) => x.staffId === s.id);
  const taken = Object.entries(d.marks ?? {}).filter(([, v]) => v.by === s.id).length;
  return sarDoc(
    d,
    me,
    `Information held about ${s.title} ${s.firstName} ${s.lastName}`,
    [
      ["Staff record", sarTable(["Field", "Value"], [["Name", `${s.title} ${s.firstName} ${s.lastName}`], ["Email", s.email], ["Job", s.jobTitle ?? ""], ["Roles", s.roles.map((x) => Ma[x] ?? x).join(", ")], ["Status", s.status === "left" ? `Left ${fmtDay(s.leftOn)}` : "Active"], ["Internal ID", s.id]])],
      ["Activities and sets", sarTable(["Group or set"], [...d.groups.filter((g) => g.tutorIds.includes(s.id)).map((g) => [g.name]), ...(d.sets ?? []).filter((x) => x.teacherIds.includes(s.id)).map((x) => [x.name])])],
      ["Register entries they recorded", `<p>${taken} entries. The full list can be provided on request.</p>`],
      ["Changes to the record", sarTable(["When", "By", "What", "From", "To"], log.map((x) => [shortWhen(x.at), staffShort(d, x.by), x.field, x.from, x.to]))],
    ],
    "Check this file before sending it. Ask the data lead if unsure.",
  );
}
function SarButton({ kind, subject: x }) {
  const { data: d, user, can, toast } = ge();
  if (!can("sar")) return null;
  const go = async () => {
    const html =
      kind === "pupil" ? pupilSar(d, user, x, can("welfare")) : kind === "contact" ? contactSar(d, user, x) : staffSar(d, user, x);
    try {
      await downloadHtml(`Subject-access-${safeName(`${x.firstName} ${x.lastName}`)}-${todayStr()}.html`, html);
      toast("Saved. Check it before sending.");
    } catch (e) {
      const code = e && e.code;
      code === "declined"
        ? toast("Download cancelled")
        : code === "rate_limited"
          ? toast("Another download is waiting for you to confirm it")
          : toast("Downloads aren't available in this view. Open the page in Claude to save the file.");
    }
  };
  return r.jsx("button", { type: "button", className: "btn small", onClick: go, children: "Download everything held (subject access)" });
}

/* ===== Lunches and the kitchen (added November 2026) ===== */
function mondayOf(s) {
  const t = pl(s);
  const k = (t.getDay() + 6) % 7;
  return (t.setDate(t.getDate() - k), Ve(t));
}
function weekDays(mon) {
  return [0, 1, 2, 3, 4].map((k) => {
    const t = pl(mon);
    return (t.setDate(t.getDate() + k), Ve(t));
  });
}
function dayName(s) {
  return pl(s).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "short" });
}
function shortDay(s) {
  return pl(s).toLocaleDateString("en-GB", { weekday: "short" });
}
function thisMonday() {
  const t = new Date();
  const wd = t.getDay();
  /* At the weekend, "this week" means the coming week */
  wd === 0 ? t.setDate(t.getDate() + 1) : wd === 6 && t.setDate(t.getDate() + 2);
  return mondayOf(Ve(t));
}
function nextMonday(mon) {
  const t = pl(mon);
  return (t.setDate(t.getDate() + 7), Ve(t));
}

const LUNCH_SAMPLES = [
  [["Chicken curry with rice", "Vegetable korma with rice", "Jacket potato and beans"], "Shepherd's pie and greens"],
  [["Fish and chips", "Macaroni cheese", "Soup and a roll"], "Chicken stir fry"],
  [["Roast pork with apple sauce", "Lentil and vegetable pie", "Tuna salad"], "Spaghetti bolognese"],
  [["Beef lasagne", "Vegetable lasagne", "Jacket potato and cheese"], "Sausages, mash and gravy"],
  [["Steak pie and potatoes", "Vegetable pie and potatoes", "Soup and a sandwich"], "Pizza and salad"],
];
const LUNCH_NEXT = [
  [["Mince and tatties", "Vegetable chilli with rice", "Jacket potato and coleslaw"], "Chicken pasta bake"],
  [["Battered haddock and chips", "Cheese and onion pasty", "Soup and a roll"], "Beef burgers and wedges"],
  [["Chicken fajitas", "Bean fajitas", "Chicken Caesar salad"], "Fish pie"],
  [["Roast chicken dinner", "Nut roast dinner", "Soup and a sandwich"], "Lamb hotpot"],
  [["Cottage pie", "Vegetable cottage pie", "Jacket potato and tuna"], "Fish fingers and chips"],
];
const SAMPLE_DIETS = ["Vegetarian", "Nut allergy: no nuts or nut traces", "No pork", "Coeliac: gluten free", "Dairy free", "Halal", "Vegan", "No fish"];

function buildMenu(mon, plan) {
  const days = {};
  weekDays(mon).forEach((day, k) => {
    const [opts, evening] = plan[k];
    days[day] = { options: opts.map((name, j) => ({ id: `${day}-${j + 1}`, name })), evening };
  });
  return { weekStart: mon, days, status: "open" };
}
function addLunches(d) {
  if (d.lunchSeeded) return d;
  const out = { ...d, lunchSeeded: !0 };
  const mon = thisMonday(),
    next = nextMonday(mon);
  out.menus = { [mon]: { ...buildMenu(mon, LUNCH_SAMPLES), status: "closed" }, [next]: buildMenu(next, LUNCH_NEXT) };
  const rnd = tr(20261109);
  const sorted = [...out.pupils].sort((a, b) => a.id.localeCompare(b.id));
  const diets = {};
  sorted.forEach((p, k) => {
    k % 13 === 6 && (diets[p.id] = SAMPLE_DIETS[Math.floor(k / 13) % SAMPLE_DIETS.length]);
  });
  out.pupils = out.pupils.map((p) => ({ ...p, diet: p.diet ?? diets[p.id] ?? "" }));
  const choices = {};
  for (const p of sorted) {
    const veg = /Vegetarian|Vegan/.test(diets[p.id] ?? "");
    const pickWeek = (w, chance) => {
      if (rnd.next() > chance) return;
      const days = {};
      for (const day of weekDays(w)) {
        const opts = out.menus[w].days[day].options;
        days[day] = veg ? opts[1].id : opts[Math.floor(rnd.next() * opts.length)].id;
      }
      choices[`${w}|${p.id}`] = days;
    };
    pickWeek(mon, 0.97);
    pickWeek(next, 0.62);
  }
  out.lunchChoices = choices;
  const n = nextStaffId(out);
  out.staff = [
    ...out.staff,
    {
      id: n,
      title: "Mrs",
      firstName: "Elaine",
      lastName: "Moir",
      email: "e.moir@ballinstrath.example",
      roles: ["kitchen"],
      departmentIds: [],
      jobTitle: "Catering Manager",
      status: "active",
    },
  ];
  return out;
}

/* Who is in school for a day: anyone not marked away in the morning register */
function awayOn(d, day, p) {
  const m = (d.marks ?? {})[Me(day, "am", p.id)];
  return !!m && m.value !== "present" && m.value !== "late";
}
function lunchCounts(d, mon, day) {
  const menu = d.menus?.[mon];
  const opts = menu?.days[day]?.options ?? [];
  const counts = Object.fromEntries(opts.map((o) => [o.id, 0]));
  const none = [],
    away = [];
  for (const p of d.pupils) {
    if (p.startDate && p.startDate > day) continue;
    if (awayOn(d, day, p)) {
      away.push(p);
      continue;
    }
    const c = d.lunchChoices?.[`${mon}|${p.id}`]?.[day];
    c && c in counts ? counts[c]++ : none.push(p);
  }
  const boarders = d.pupils.filter((p) => (p.boarding === "full" || p.boarding === "weekly") && !awayOn(d, day, p)).length;
  return { opts, counts, none, away, boarders };
}

function MenuEditor({ mon }) {
  const { data: d, update, toast } = ge();
  const menu = d.menus?.[mon];
  const blank = () => buildMenu(mon, weekDays(mon).map(() => [["", "", ""], ""]));
  const setDay = (day, fn) =>
    update((x) => {
      const m = x.menus?.[mon] ?? blank();
      return { ...x, menus: { ...(x.menus ?? {}), [mon]: { ...m, days: { ...m.days, [day]: fn(m.days[day]) } } } };
    });
  if (!menu)
    return r.jsxs("div", {
      className: "card stack-tight",
      children: [
        r.jsx("p", { children: "No menu for this week yet." }),
        r.jsx("span", {
          children: r.jsx("button", {
            type: "button",
            className: "btn primary",
            onClick: () => update((x) => ({ ...x, menus: { ...(x.menus ?? {}), [mon]: { ...blank(), status: "draft" } } })),
            children: "Start this week's menu",
          }),
        }),
      ],
    });
  const status = menu.status ?? "open";
  const setStatus = (s, msg) => (update((x) => ({ ...x, menus: { ...x.menus, [mon]: { ...x.menus[mon], status: s } } })), toast(msg));
  return r.jsxs("div", {
    className: "stack-tight",
    children: [
      r.jsxs("div", {
        className: "pills",
        children: [
          r.jsx("span", {
            className: `status ${status === "open" ? "status-open" : status === "closed" ? "status-submitted" : "status-upcoming"}`,
            children: status === "open" ? "Open for choices" : status === "closed" ? "Choices closed" : "Draft, pupils can't see it",
          }),
          status !== "open" && r.jsx("button", { type: "button", className: "btn small primary", onClick: () => setStatus("open", "Pupils can now choose"), children: "Open for choices" }),
          status === "open" && r.jsx("button", { type: "button", className: "btn small", onClick: () => setStatus("closed", "Choices closed for this week"), children: "Close choices" }),
        ],
      }),
      r.jsx("div", {
        className: "menu-grid",
        children: weekDays(mon).map((day) => {
          const dm = menu.days[day] ?? { options: [], evening: "" };
          return r.jsxs(
            "div",
            {
              className: "menu-day",
              children: [
                r.jsx("strong", { children: dayName(day) }),
                dm.options.map((o, j) =>
                  r.jsx(
                    "input",
                    {
                      type: "text",
                      value: o.name,
                      "aria-label": `${dayName(day)} lunch option ${j + 1}`,
                      placeholder: `Option ${j + 1}`,
                      onChange: (e) => setDay(day, (x) => ({ ...x, options: x.options.map((y) => (y.id === o.id ? { ...y, name: e.target.value } : y)) })),
                    },
                    o.id,
                  ),
                ),
                dm.options.length < 5 &&
                  r.jsx("button", {
                    type: "button",
                    className: "btn small ghost",
                    onClick: () => setDay(day, (x) => ({ ...x, options: [...x.options, { id: `${day}-${Date.now()}`, name: "" }] })),
                    children: "Add an option",
                  }),
                r.jsxs("label", {
                  className: "field",
                  children: [
                    r.jsx("span", { className: "field-label", children: "Boarders' evening meal" }),
                    r.jsx("input", { type: "text", value: dm.evening ?? "", onChange: (e) => setDay(day, (x) => ({ ...x, evening: e.target.value })) }),
                  ],
                }),
              ],
            },
            day,
          );
        }),
      }),
      r.jsx("p", { className: "muted small-text", children: "Changes save as you type. Renaming an option keeps the choices pupils have already made." }),
    ],
  });
}

function KitchenPage() {
  const { data: d, can } = ge();
  const mon = thisMonday(),
    next = nextMonday(mon);
  const [week, setWeek] = W.useState(mon);
  const [tab, setTab] = W.useState("today");
  const days = weekDays(week);
  const today = todayStr();
  const [day, setDay] = W.useState(days.includes(today) ? today : days[0]);
  const shownDay = days.includes(day) ? day : days[0];
  const c = lunchCounts(d, week, shownDay);
  const total = Object.values(c.counts).reduce((a, b) => a + b, 0);
  const menu = d.menus?.[week];
  const dietary = d.pupils
    .filter((p) => p.diet && !awayOn(d, shownDay, p))
    .sort(byPupilName)
    .map((p) => {
      const cid = d.lunchChoices?.[`${week}|${p.id}`]?.[shownDay];
      return [p, c.opts.find((o) => o.id === cid)?.name ?? "Not chosen"];
    });
  const weekBtn = (w, label) => r.jsx("button", { type: "button", className: `btn ${week === w ? "primary" : ""}`, onClick: () => (setWeek(w), setDay(weekDays(w)[0])), children: label });
  return r.jsxs("div", {
    className: "stack",
    children: [
      r.jsx(jt, {
        title: "Kitchen",
        summary: "Lunch numbers come from pupils' choices, and anyone marked away in the morning register drops out automatically. The menu goes up on Monday and pupils choose for the week.",
      }),
      r.jsxs("div", { className: "seg-row", role: "group", "aria-label": "Week", children: [weekBtn(mon, `This week (${fmtDay(mon)})`), weekBtn(next, `Next week (${fmtDay(next)})`)] }),
      r.jsxs("div", {
        className: "seg-row",
        role: "group",
        "aria-label": "View",
        children: [
          r.jsx("button", { type: "button", className: `btn small ${tab === "today" ? "primary" : "ghost"}`, onClick: () => setTab("today"), children: "Numbers" }),
          can("kitchen") && r.jsx("button", { type: "button", className: `btn small ${tab === "menu" ? "primary" : "ghost"}`, onClick: () => setTab("menu"), children: "Menu" }),
        ],
      }),
      tab === "menu"
        ? r.jsx(MenuEditor, { mon: week })
        : !menu
          ? r.jsx("p", { className: "notice", children: "No menu for this week yet. The kitchen adds it under Menu." })
          : r.jsxs(r.Fragment, {
              children: [
                r.jsx("div", {
                  className: "seg-row",
                  role: "group",
                  "aria-label": "Day",
                  children: days.map((x) =>
                    r.jsx("button", { type: "button", className: `btn small ${x === shownDay ? "primary" : "ghost"}`, onClick: () => setDay(x), children: x === today ? `${shortDay(x)} (today)` : shortDay(x) }, x),
                  ),
                }),
                r.jsxs("div", {
                  className: "tiles",
                  children: [
                    r.jsxs("div", { className: "tile tone-present", children: [r.jsx("span", { className: "tile-figure", children: total }), r.jsx("span", { className: "tile-label", children: "Lunches" })] }),
                    r.jsxs("div", { className: `tile tone-late ${c.none.length ? "alert" : ""}`, children: [r.jsx("span", { className: "tile-figure", children: c.none.length }), r.jsx("span", { className: "tile-label", children: "In school, not chosen" })] }),
                    r.jsxs("div", { className: "tile tone-none", children: [r.jsx("span", { className: "tile-figure", children: c.away.length }), r.jsx("span", { className: "tile-label", children: "Marked away" })] }),
                    r.jsxs("div", { className: "tile tone-info", children: [r.jsx("span", { className: "tile-figure", children: c.boarders }), r.jsx("span", { className: "tile-label", children: "Boarders for dinner" })] }),
                  ],
                }),
                r.jsx("div", {
                  className: "table-wrap",
                  children: r.jsxs("table", {
                    className: "table",
                    children: [
                      r.jsx("thead", { children: r.jsxs("tr", { children: [r.jsx("th", { scope: "col", children: `Lunch, ${dayName(shownDay)}` }), r.jsx("th", { scope: "col", className: "num", children: "Portions" })] }) }),
                      r.jsxs("tbody", {
                        children: [
                          ...c.opts.map((o) => r.jsxs("tr", { children: [r.jsx("td", { children: o.name || r.jsx("span", { className: "muted", children: "Unnamed option" }) }), r.jsx("td", { className: "num mono", children: c.counts[o.id] })] }, o.id)),
                          r.jsxs("tr", { children: [r.jsx("td", { children: r.jsx("span", { className: "muted", children: `Boarders' evening meal: ${menu.days[shownDay]?.evening || "not set"}` }) }), r.jsx("td", { className: "num mono", children: c.boarders })] }, "eve"),
                        ],
                      }),
                    ],
                  }),
                }),
                r.jsx("p", { className: "muted small-text", children: "Boarders' dinner counts full and weekly boarders not marked away. Flexi boarders are added on the day sheet." }),
                r.jsxs("section", {
                  className: "card stack-tight",
                  children: [
                    r.jsx("h2", { className: "section-title", children: `Dietary requirements (${dietary.length})` }),
                    dietary.length
                      ? r.jsx("ul", {
                          className: "contact-list",
                          children: dietary.map(([p, choice]) =>
                            r.jsxs(
                              "li",
                              {
                                children: [
                                  r.jsx(rt, { name: ae(p), small: !0 }),
                                  r.jsxs("span", {
                                    className: "contact-main",
                                    children: [r.jsxs("span", { children: [r.jsx("strong", { children: ae(p) }), ` · ${p.year}`] }), r.jsx("span", { className: "pill warn", children: p.diet }), r.jsx("span", { className: "small-text muted", children: `Chose: ${choice}` })],
                                  }),
                                ],
                              },
                              p.id,
                            ),
                          ),
                        })
                      : r.jsx("p", { className: "muted", children: "No dietary requirements among pupils in today." }),
                  ],
                }),
                c.none.length > 0 &&
                  r.jsxs("details", {
                    className: "roll-year",
                    children: [
                      r.jsx("summary", { children: `In school but no choice made (${c.none.length})` }),
                      r.jsx("p", { className: "small-text", children: c.none.sort(byPupilName).map((p) => `${ae(p)} (${p.year})`).join(", ") }),
                    ],
                  }),
              ],
            }),
    ],
  });
}

/* The pupil's own weekly choice, used in the portal preview */
function LunchChooser({ pupil: p, readOnly }) {
  const { data: d, update } = ge();
  const mon = thisMonday(),
    next = nextMonday(mon);
  const openWeek = d.menus?.[next]?.status === "open" ? next : d.menus?.[mon]?.status === "open" ? mon : null;
  const showWeek = openWeek ?? mon;
  const menu = d.menus?.[showWeek];
  const mine = d.lunchChoices?.[`${showWeek}|${p.id}`] ?? {};
  const pick = (day, oid) => {
    update((x) => ({ ...x, lunchChoices: { ...(x.lunchChoices ?? {}), [`${showWeek}|${p.id}`]: { ...((x.lunchChoices ?? {})[`${showWeek}|${p.id}`] ?? {}), [day]: oid } } }));
  };
  if (!menu || menu.status === "draft") return r.jsx("p", { className: "muted small-text", children: "The kitchen hasn't put this week's menu up yet." });
  const editable = !readOnly && openWeek === showWeek;
  const made = weekDays(showWeek).filter((day) => mine[day]).length;
  return r.jsxs("div", {
    className: "portal-card",
    children: [
      r.jsxs("div", { className: "portal-card-head", children: [r.jsx("strong", { children: `Lunch, week of ${fmtDay(showWeek)}` }), r.jsx("span", { className: "mono muted", children: `${made}/5` })] }),
      p.diet && r.jsx("span", { className: "pill warn", children: `Kitchen knows: ${p.diet}` }),
      weekDays(showWeek).map((day) => {
        const opts = menu.days[day]?.options.filter((o) => o.name) ?? [];
        return r.jsxs(
          "div",
          {
            className: "lunch-day",
            children: [
              r.jsx("span", { className: "small-text strong", children: shortDay(day) }),
              editable
                ? r.jsx("div", {
                    className: "lunch-opts",
                    role: "radiogroup",
                    "aria-label": `${dayName(day)} lunch`,
                    children: opts.map((o) =>
                      r.jsx(
                        "button",
                        { type: "button", role: "radio", "aria-checked": mine[day] === o.id, className: `lunch-opt ${mine[day] === o.id ? "on" : ""}`, onClick: () => pick(day, o.id), children: o.name },
                        o.id,
                      ),
                    ),
                  })
                : r.jsx("span", { className: "small-text", children: opts.find((o) => o.id === mine[day])?.name ?? r.jsx("span", { className: "muted", children: "Not chosen" }) }),
            ],
          },
          day,
        );
      }),
      editable && made === 5 && r.jsx("p", { className: "small-text muted", children: "All five days chosen. You can change them until the kitchen closes choices." }),
      !editable && r.jsx("p", { className: "small-text muted", children: readOnly ? "Pupils choose for themselves." : "Choices are closed for this week." }),
    ],
  });
}

function DietView({ pupil: p }) {
  return p.diet ? r.jsxs("p", { children: [r.jsx("strong", { children: "Dietary requirements: " }), p.diet] }) : null;
}
function DietField({ value: h, set: L }) {
  return r.jsxs("label", {
    className: "field",
    children: [
      r.jsx("span", { className: "field-label", children: "Dietary requirements (seen by all staff and the kitchen)" }),
      r.jsx("input", { type: "text", value: h.diet ?? "", placeholder: "For example: vegetarian, nut allergy, no pork", onChange: (e) => L("diet", e.target.value) }),
    ],
  });
}

/* ===== Report writing (added November 2026) ===== */
const SCORE_AREAS = [
  ["effort", "Effort"],
  ["attainment", "Attainment"],
  ["behaviour", "Behaviour"],
];
/* 1 is the best score and 5 the lowest, as Lathallan uses it */
const SCORE_LABELS = ["", "Excellent", "Above expectations", "Meeting expectations", "Below expectations", "Cause for concern"];
const REPORT_STATUS = {
  empty: ["Not started", "status-upcoming"],
  draft: ["Draft", "status-upcoming"],
  submitted: ["With tutor", "status-open"],
  returned: ["Sent back", "status-late"],
  approved: ["Approved", "status-submitted"],
};
function repKey(cy, sid, pid) {
  return `${cy}|${sid}|${pid}`;
}
function getRep(d, cy, sid, pid) {
  return (d.reports ?? {})[repKey(cy, sid, pid)];
}
function repStatus(rep) {
  return rep ? rep.status ?? "draft" : "empty";
}
function repReady(rep) {
  return !!rep && SCORE_AREAS.every(([k]) => rep[k] >= 1) && (rep.comment ?? "").trim().length > 0;
}
function cycleSets(d, cy) {
  return (d.sets ?? []).filter((s) => cy.years.includes(s.year)).sort(setOrder);
}
function openCycle(d) {
  return (d.reportCycles ?? []).find((c) => c.status === "open") ?? null;
}
function subjName(d, sid) {
  return (d.subjects ?? []).find((s) => s.id === sid)?.name ?? sid;
}
function myProofGroups(d, user, cy) {
  const t = d.reportTutors ?? {};
  return d.groups.filter((g) => g.kind === "registration" && t[g.id] === user.id && cy.years.includes(g.name));
}
function reportsVisible(d, user) {
  if (canDo(d, user, "reportsAdmin")) return !0;
  const cy = openCycle(d);
  if (!cy) return !1;
  return cycleSets(d, cy).some((s) => s.teacherIds.includes(user.id)) || myProofGroups(d, user, cy).length > 0;
}
function words(s) {
  return (s ?? "").trim().split(/\s+/).filter(Boolean).length;
}
/* Attendance as schools count it: sessions possible since the start of
   term (two a weekday, holidays left out), minus sessions recorded as missed. */
function attendancePct(d, pid) {
  const p = allPupilsOf(d).find((x) => x.id === pid);
  const termStart = d.settings?.termStart || "2026-08-18";
  const from = p?.startDate && p.startDate > termStart ? p.startDate : termStart;
  const today = todayStr();
  const to = p?.leaveDate && p.leaveDate < today ? p.leaveDate : today;
  if (from > to) return null;
  let possible = 0;
  const hol = d.settings?.holidays ?? [];
  const off = (day) => hol.some((h) => h.from <= day && day <= h.to);
  for (const t = pl(from); Ve(t) <= to; t.setDate(t.getDate() + 1)) t.getDay() % 6 !== 0 && !off(Ve(t)) && (possible += 2);
  let missed = 0;
  for (const [k, v] of Object.entries(d.marks ?? {})) {
    const [day, , who] = k.split("|");
    who === pid && day >= from && day <= to && v.value !== "present" && v.value !== "late" && missed++;
  }
  return possible ? Math.round((1000 * (possible - missed)) / possible) / 10 : null;
}

/* ----- Sample data ----- */
const OPENERS = [
  "{n} has settled well into {s} this term and approaches lessons with real enthusiasm.",
  "{n} works steadily in {s} and is building a secure understanding of the course.",
  "{n} has made good progress in {s}, particularly in recent practical work.",
  "{n} is a thoughtful member of the {s} class who contributes well to discussion.",
  "{n} has found parts of the {s} course challenging but keeps going when work gets harder.",
];
/* Sample comments avoid he and she: the demo data doesn't record pronouns */
const MIDDLES = [
  "Written work is careful and well presented, and homework is handed in on time.",
  "Recent assessment results show a clear improvement on last term.",
  "Good questions in class show real curiosity, and explanations are becoming clearer.",
  "Classwork is usually completed, though answers could be checked more carefully.",
  "Group tasks go well, and {n} is a positive influence on others.",
];
const TARGETS = [
  "Next step: practise extended answers under timed conditions.",
  "Next step: use the revision booklet each week to consolidate key ideas.",
  "Next step: show every stage of working, even when the answer seems obvious.",
  "Next step: read feedback closely and act on one point in each piece of work.",
  "Next step: speak up more in class, because {n}'s ideas are worth hearing.",
];
function sampleComment(rnd, p, subject) {
  const pick = (a) => a[Math.floor(rnd.next() * a.length)];
  rnd.next();
  const fill = (t) => t.replaceAll("{n}", p.firstName).replace("{s}", subject);
  return [fill(pick(OPENERS)), fill(pick(MIDDLES)), fill(pick(TARGETS))].join(" ");
}
/* Saved demo comments from before: swap the he/she sentences for the new ones */
const OLD_PRONOUN_SENTENCES = [
  [/(He|She) asks good questions and is starting to explain (his|her) reasoning clearly\./, () => MIDDLES[2]],
  [/Classwork is usually completed, though (he|she) could check answers more carefully\./, () => MIDDLES[3]],
  [/(He|She) works well with others and is a positive influence in group tasks\./, (n) => MIDDLES[4].replace("{n}", n)],
  [/Next step: speak up more in class; (his|her) ideas are worth hearing\./, (n) => TARGETS[4].replace("{n}", n)],
];
function fixSampleText(d) {
  if (d.reportTextV2) return d;
  const reps = {};
  for (const [k, v] of Object.entries(d.reports ?? {})) {
    const p = allPupilsOf(d).find((x) => x.id === k.split("|")[2]);
    let c = v.comment ?? "";
    for (const [re, fn] of OLD_PRONOUN_SENTENCES) c = c.replace(re, fn(p?.firstName ?? ""));
    reps[k] = c === v.comment ? v : { ...v, comment: c };
  }
  return { ...d, reports: reps, reportTextV2: !0 };
}
/* Saved demo data from before the scale was turned round */
function flipReportScale(d) {
  if (d.reportScale1Best) return d;
  const reps = {};
  for (const [k, v] of Object.entries(d.reports ?? {})) {
    const x = { ...v };
    for (const [a] of SCORE_AREAS) x[a] >= 1 && (x[a] = 6 - x[a]);
    reps[k] = x;
  }
  return { ...d, reports: reps, reportScale1Best: !0, reportCycles: (d.reportCycles ?? []).map((c) => (c.status === "open" && c.aiSuggest == null ? { ...c, aiSuggest: !0 } : c)) };
}
function addReports(d) {
  if (d.reportsSeeded) return fixSampleText(flipReportScale(d));
  const out = { ...d, reportsSeeded: !0, reportScale1Best: !0, reportTextV2: !0 };
  const senior = ["S1", "S2", "S3", "S4", "S5", "S6"];
  const now = "2026-11-05T15:30:00";
  out.reportCycles = [
    { id: "summer-2026", name: "Summer report 2026", years: senior, due: "2026-06-05", status: "published", wordGuide: 0, publishedAt: "2026-06-19T09:00:00" },
    { id: "winter-2026", name: "Winter report 2026", years: senior, due: "2026-11-27", status: "open", wordGuide: 100, aiSuggest: !0, openedAt: "2026-11-02T08:30:00" },
  ];
  const tutorFor = { S1: "kirsty-lowson", S2: "craig-milne", S3: "morag-sturrock", S4: "sarah-guthrie", S5: "peter-ritchie", S6: "anna-baxter" };
  out.reportTutors = {};
  for (const g of out.groups) g.kind === "registration" && tutorFor[g.name] && out.staff.some((s) => s.id === tutorFor[g.name]) && (out.reportTutors[g.id] = tutorFor[g.name]);
  const rnd = tr(20261110);
  const reps = {};
  const score = () => Math.min(5, Math.max(1, Math.round(2.6 + (rnd.next() - 0.55) * 2.6)));
  const write = (cy, s, p, status, extra = {}) => {
    reps[repKey(cy, s.subjectId, p.id)] = {
      setId: s.id,
      effort: score(),
      attainment: score(),
      behaviour: score(),
      comment: sampleComment(rnd, p, subjName(out, s.subjectId)),
      status,
      by: s.teacherIds[0] ?? "",
      at: now,
      ...extra,
    };
  };
  const sets = cycleSets(out, out.reportCycles[1]);
  for (const s of sets) {
    const ps = setPupils(out, s);
    const mine = s.teacherIds.includes("peter-ritchie");
    if (mine) {
      ps.forEach((p, k) => k < Math.ceil(ps.length * 0.45) && write("winter-2026", s, p, "draft"));
      const first = ps[0];
      first &&
        write("winter-2026", s, first, "returned", {
          comment: `${first.firstName} has definately improved in ${subjName(out, s.subjectId)} this term and works hard in practical lessons. Next step: revise the key definitions each week.`,
          note: "Small typo: 'definitely'. Otherwise fine to resubmit.",
          checkedBy: tutorFor[first.year] ?? "",
          checkedAt: "2026-11-05T16:10:00",
        });
      /* Last term's report, so "Show last report" has something to show */
      for (const p of ps) write("summer-2026", s, p, "approved", { checkedBy: tutorFor[p.year] ?? "", checkedAt: "2026-06-12T12:00:00", at: "2026-06-03T16:00:00" });
      continue;
    }
    const roll = rnd.next();
    const st = roll < 0.45 ? "approved" : roll < 0.8 ? "submitted" : "part";
    ps.forEach((p, k) =>
      st === "part"
        ? k < ps.length / 2 && write("winter-2026", s, p, "draft")
        : write("winter-2026", s, p, st, st === "approved" ? { checkedBy: tutorFor[p.year] ?? "", checkedAt: "2026-11-05T12:00:00" } : {}),
    );
  }
  out.reports = reps;
  return out;
}

/* ----- Shared bits ----- */
function RepStatus({ rep }) {
  const [label, cls] = REPORT_STATUS[repStatus(rep)];
  return r.jsx("span", { className: `status ${cls}`, children: label });
}
function ScorePicker({ area, label, value, disabled, onPick }) {
  return r.jsxs("div", {
    className: "score-row",
    children: [
      r.jsx("span", { className: "score-label", children: label }),
      r.jsx("div", {
        className: "score-btns",
        role: "radiogroup",
        "aria-label": label,
        children: [1, 2, 3, 4, 5].map((n) =>
          r.jsx(
            "button",
            {
              type: "button",
              role: "radio",
              "aria-checked": value === n,
              title: SCORE_LABELS[n],
              disabled,
              className: `score-btn ${value === n ? "on" : ""}`,
              onClick: () => onPick(area, n),
              children: n,
            },
            n,
          ),
        ),
      }),
      r.jsx("span", { className: "score-word muted small-text", children: value ? SCORE_LABELS[value] : "" }),
    ],
  });
}

/* ----- AI-suggested comments ----- */
let samplePromise = null;
function getSample() {
  if (!(window.claude && typeof window.claude.use === "function")) return Promise.resolve(null);
  return (samplePromise ??= window.claude.use("sample").catch(() => null));
}
function useSample() {
  const [fn, setFn] = W.useState(null);
  W.useEffect(() => {
    let live = !0;
    getSample().then((x) => live && x && setFn(() => x));
    return () => {
      live = !1;
    };
  }, []);
  return fn;
}
let sampleBlocked = !1;
function suggestionPrompt(d, cy, s, p, rep, notes) {
  const sc = SCORE_AREAS.map(([k, l]) => `${l}: ${rep[k]} (${SCORE_LABELS[rep[k]]})`).join("\n");
  return [
    "You are helping a teacher at a Scottish independent school draft one comment for a pupil's written school report to parents.",
    `Subject: ${subjName(d, s.subjectId)}`,
    `Year group: ${p.year}`,
    "Scores, where 1 is excellent and 5 is cause for concern:",
    sc,
    notes.trim() ? `The teacher's notes (use these facts; do not add others):\n${notes.trim()}` : "The teacher gave no notes, so stay general and do not invent specific work, topics, results or events.",
    "",
    "Write the comment:",
    "- Refer to the pupil only as NAME (it will be replaced with their first name). Avoid he, she or they where you can; repeat NAME or rephrase instead.",
    `- About ${cy.wordGuide || 80} words, in one paragraph, warm, honest and specific to the scores.`,
    "- End with one clear next step for the pupil.",
    "- UK English spelling. Plain, natural sentences a parent would read easily; no jargon, clichés or exaggerated praise.",
    "- Reply with the comment only: no heading, no quotation marks, no notes to the teacher.",
  ].join("\n");
}
function AiSuggest({ cy, set: s, pupil: p, rep, hasText, onUse }) {
  const { data: d } = ge();
  const sample = useSample();
  const [open, setOpen] = W.useState(!1);
  const [notes, setNotes] = W.useState("");
  const [out, setOut] = W.useState("");
  const [busy, setBusy] = W.useState(!1);
  const [msg, setMsg] = W.useState("");
  const [hidden, setHidden] = W.useState(sampleBlocked);
  const ctl = W.useRef(null);
  W.useEffect(() => () => ctl.current?.abort(), []);
  if (cy.aiSuggest === !1 || !sample || hidden) return null;
  const scored = SCORE_AREAS.every(([k]) => rep?.[k] >= 1);
  const name = (t) => t.replace(/\bNAME\b/g, p.firstName).replace(/\bNAME's\b/g, `${p.firstName}'s`);
  const ask = async (again) => {
    ctl.current?.abort();
    const c = (ctl.current = new AbortController());
    setBusy(!0);
    setMsg("");
    setOut("");
    try {
      const res = await sample(suggestionPrompt(d, cy, s, p, rep, notes), { signal: c.signal, modelTier: "quick", cache: again ? !1 : void 0, onText: ({ text }) => setOut(name(text)) });
      setOut(name(res.text.trim()));
      res.truncated && setMsg("The suggestion was cut short. Try again with fewer notes.");
    } catch (e) {
      const code = e && e.code;
      if (code === "cancelled") setOut(e.text ? name(e.text) : "");
      else if (["not_granted", "sampling_disabled", "not_declared", "capability_disabled", "capability_removed"].includes(code)) ((sampleBlocked = !0), setHidden(!0));
      else (setOut(""), setMsg(code === "rate_limited" ? "Too many suggestions at once. Wait a moment, then try again." : code === "refused" ? "No suggestion for this one. Try different notes or write it yourself." : "The suggestion didn't come through. Try again, or write it yourself."));
    } finally {
      ctl.current === c && setBusy(!1);
    }
  };
  if (!open)
    return r.jsx("span", {
      children: r.jsx("button", {
        type: "button",
        className: "btn small ai-btn",
        disabled: !scored,
        title: scored ? "" : "Add the three scores first",
        onClick: () => setOpen(!0),
        children: scored ? "Suggest a comment (AI)" : "Suggest a comment (AI): add the scores first",
      }),
    });
  return r.jsxs("div", {
    className: "ai-box",
    children: [
      r.jsx("p", { className: "ai-label", children: "AI suggestion: a starting point only" }),
      r.jsx("p", { className: "small-text muted", children: "It sees the subject, year, scores and any notes you add, never the pupil's name. Check every word before you use it. You can edit it, or ignore it and write your own." }),
      r.jsx("input", {
        type: "text",
        value: notes,
        placeholder: "Optional notes, e.g. strong practical work, needs to learn formulae",
        "aria-label": "Notes for the suggestion",
        onChange: (e) => setNotes(e.target.value),
      }),
      (out || busy) && r.jsx("p", { className: "ai-text", "aria-live": "polite", children: out || "Thinking…" }),
      msg && r.jsx("p", { className: "small-text warn-text", children: msg }),
      r.jsxs("span", {
        className: "pills",
        children: [
          busy
            ? r.jsx("button", { type: "button", className: "btn small ghost", onClick: () => ctl.current?.abort(), children: "Stop" })
            : r.jsx("button", { type: "button", className: "btn small", onClick: () => ask(!!out), children: out ? "Try another" : "Suggest" }),
          out && !busy && r.jsx("button", { type: "button", className: "btn small primary", onClick: () => (onUse(out), setOpen(!1), setOut("")), children: hasText ? "Replace my comment with this" : "Use as my draft" }),
          r.jsx("button", { type: "button", className: "btn small ghost", onClick: () => (ctl.current?.abort(), setOpen(!1), setOut(""), setMsg("")), children: "Close" }),
        ],
      }),
    ],
  });
}

function ReportCard({ cy, set: s, pupil: p }) {
  const { data: d, update, user } = ge();
  const rep = getRep(d, cy.id, s.subjectId, p.id);
  const st = repStatus(rep);
  const locked = st === "submitted" || st === "approved";
  const [text, setText] = W.useState(rep?.comment ?? "");
  const [showPrev, setShowPrev] = W.useState(!1);
  const timer = W.useRef(null);
  W.useEffect(() => {
    setText(rep?.comment ?? "");
  }, [rep?.status]);
  const patch = (fields) =>
    update((x) => {
      const k = repKey(cy.id, s.subjectId, p.id);
      const old = (x.reports ?? {})[k] ?? { setId: s.id, status: "draft" };
      return { ...x, reports: { ...(x.reports ?? {}), [k]: { ...old, ...fields, setId: s.id, by: user.id, at: new Date().toISOString().slice(0, 19) } } };
    });
  const saveText = (v) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => patch({ comment: v }), 600);
  };
  W.useEffect(() => () => clearTimeout(timer.current), []);
  const prior = (d.reportCycles ?? [])
    .filter((c) => c.id !== cy.id && c.status === "published")
    .map((c) => [c, getRep(d, c.id, s.subjectId, p.id)])
    .filter(([, x]) => x)
    .at(-1);
  const wc = words(text);
  return r.jsxs("article", {
    className: `report-card ${st}`,
    children: [
      r.jsxs("header", {
        className: "report-head",
        children: [r.jsx(rt, { name: ae(p), small: !0 }), r.jsx("strong", { children: ae(p) }), r.jsx(RepStatus, { rep })],
      }),
      st === "returned" && rep.note && r.jsx("p", { className: "notice small-text", children: `From ${staffShort(d, rep.checkedBy) || "the tutor"}: ${rep.note}` }),
      SCORE_AREAS.map(([k, label]) => r.jsx(ScorePicker, { area: k, label, value: rep?.[k], disabled: locked, onPick: (a, n) => patch({ [a]: n }) }, k)),
      r.jsx("textarea", {
        rows: 4,
        className: "report-text",
        value: text,
        disabled: locked,
        "aria-label": `Comment for ${ae(p)}`,
        placeholder: `What should ${p.firstName}'s parents know about ${subjName(d, s.subjectId)}?`,
        onChange: (e) => (setText(e.target.value), saveText(e.target.value)),
        onBlur: () => (clearTimeout(timer.current), text !== (rep?.comment ?? "") && patch({ comment: text })),
      }),
      !locked && r.jsx(AiSuggest, { cy, set: s, pupil: p, rep, hasText: !!text.trim(), onUse: (t) => (clearTimeout(timer.current), setText(t), patch({ comment: t, aiAssisted: !0 })) }),
      rep?.aiAssisted && r.jsx("span", { className: "small-text muted", children: "Started from an AI suggestion" }),
      r.jsxs("div", {
        className: "report-foot",
        children: [
          r.jsx("span", { className: `small-text ${cy.wordGuide && wc > cy.wordGuide * 1.5 ? "warn-text" : "muted"}`, children: cy.wordGuide ? `${wc} words (guide: about ${cy.wordGuide})` : `${wc} words` }),
          prior && r.jsx("button", { type: "button", className: "btn small ghost", onClick: () => setShowPrev((v) => !v), children: showPrev ? "Hide last report" : "Show last report" }),
        ],
      }),
      showPrev &&
        prior &&
        r.jsxs("div", {
          className: "prev-report small-text",
          children: [
            r.jsx("strong", { children: `${prior[0].name}: ` }),
            SCORE_AREAS.map(([k, l]) => `${l} ${prior[1][k]}`).join(", "),
            r.jsx("p", { children: prior[1].comment }),
          ],
        }),
    ],
  });
}

function WriteView({ cy }) {
  const { data: d, update, user, toast } = ge();
  const mine = cycleSets(d, cy).filter((s) => s.teacherIds.includes(user.id));
  const [sid, setSid] = W.useState(mine[0]?.id ?? "");
  const s = mine.find((x) => x.id === sid) ?? mine[0];
  if (!s) return r.jsx("p", { className: "muted", children: "You don't teach any classes in this report." });
  const prog = (set) => {
    const ps = setPupils(d, set);
    const reps = ps.map((p) => getRep(d, cy.id, set.subjectId, p.id));
    return { n: ps.length, done: reps.filter((x) => ["submitted", "approved"].includes(repStatus(x))).length };
  };
  const ps = setPupils(d, s);
  const ready = ps.filter((p) => {
    const rep = getRep(d, cy.id, s.subjectId, p.id);
    return repReady(rep) && ["draft", "returned"].includes(repStatus(rep));
  });
  const submit = () => {
    update((x) => {
      const reps = { ...(x.reports ?? {}) };
      for (const p of ready) {
        const k = repKey(cy.id, s.subjectId, p.id);
        reps[k] = { ...reps[k], status: "submitted", submittedAt: new Date().toISOString().slice(0, 19), note: "" };
      }
      return { ...x, reports: reps };
    });
    toast(`Sent ${ready.length} report${ready.length === 1 ? "" : "s"} to tutors`);
  };
  return r.jsxs("div", {
    className: "stack",
    children: [
      r.jsx("div", {
        className: "group-grid",
        children: mine.map((x) => {
          const g = prog(x);
          return r.jsxs(
            "button",
            {
              type: "button",
              className: `group-card ${x.id === s.id ? "selected" : ""}`,
              "aria-pressed": x.id === s.id,
              onClick: () => setSid(x.id),
              children: [r.jsx("span", { className: "group-name", children: x.name }), r.jsx("span", { className: "group-count mono", children: `${g.done}/${g.n}` }), r.jsx("span", { className: "group-meta small-text muted", children: "sent to tutors" })],
            },
            x.id,
          );
        }),
      }),
      r.jsxs("div", {
        className: "report-toolbar",
        children: [
          r.jsxs("span", { children: [r.jsx("strong", { children: s.name }), ` · ${ready.length} ready to send`] }),
          r.jsx("button", { type: "button", className: "btn primary", disabled: !ready.length, onClick: submit, children: ready.length ? `Send ${ready.length} to tutors` : "Nothing ready to send" }),
        ],
      }),
      r.jsx("p", { className: "muted small-text", children: "Everything saves as you go. A report is ready once it has all three scores and a comment. There's no line limit." }),
      r.jsx("div", { className: "report-list", children: ps.map((p) => r.jsx(ReportCard, { cy, set: s, pupil: p }, `${s.id}-${p.id}`)) }),
    ],
  });
}

function ProofPanel({ cy, pupil: p, onClose: close, onPrev, onNext, pos }) {
  const { data: d, update, user, toast } = ge();
  const [notes, setNotes] = W.useState({});
  const [edits, setEdits] = W.useState({});
  const [view, setView] = W.useState("check");
  const subs = cycleSets(d, cy)
    .filter((s) => setPupils(d, s).some((x) => x.id === p.id))
    .map((s) => [s, getRep(d, cy.id, s.subjectId, p.id)]);
  const act = (s, status) => {
    const k = repKey(cy.id, s.subjectId, p.id);
    if (status === "returned" && !(notes[k] ?? "").trim()) return toast("Add a note so the teacher knows what to change");
    update((x) => {
      const old = x.reports[k];
      const changed = edits[k] != null && edits[k] !== old.comment;
      return {
        ...x,
        reports: {
          ...x.reports,
          [k]: { ...old, status, comment: changed ? edits[k] : old.comment, tutorEdited: changed || old.tutorEdited, note: status === "returned" ? notes[k].trim() : "", checkedBy: user.id, checkedAt: new Date().toISOString().slice(0, 19) },
        },
      };
    });
    toast(status === "approved" ? `Approved ${subjName(d, s.subjectId)}` : `Sent ${subjName(d, s.subjectId)} back to ${staffShort(d, s.teacherIds[0]) || "the teacher"}`);
  };
  const waitingSubs = subs.filter(([, x]) => repStatus(x) === "submitted");
  const approveAll = () => {
    const now = new Date().toISOString().slice(0, 19);
    update((x) => {
      const reps = { ...x.reports };
      for (const [s] of waitingSubs) {
        const k = repKey(cy.id, s.subjectId, p.id);
        const old = reps[k];
        const changed = edits[k] != null && edits[k] !== old.comment;
        reps[k] = { ...old, status: "approved", comment: changed ? edits[k] : old.comment, tutorEdited: changed || old.tutorEdited, note: "", checkedBy: user.id, checkedAt: now };
      }
      return { ...x, reports: reps };
    });
    toast(`Approved ${waitingSubs.length} report${waitingSubs.length === 1 ? "" : "s"} for ${p.firstName}`);
  };
  return r.jsxs(Qt, {
    title: `${ae(p)}: ${cy.name}`,
    onClose: close,
    footer: r.jsxs(r.Fragment, {
      children: [
        r.jsx("button", { type: "button", className: "btn ghost", disabled: !onPrev, onClick: onPrev, children: "Previous pupil" }),
        r.jsx("span", { className: "spacer muted small-text", children: pos }),
        r.jsx("button", { type: "button", className: "btn", disabled: !onNext, onClick: onNext, children: "Next pupil" }),
      ],
    }),
    children: [
      r.jsxs("div", {
        className: "seg-row",
        role: "group",
        "aria-label": "View",
        children: [
          r.jsx("button", { type: "button", className: `btn small ${view === "check" ? "primary" : "ghost"}`, onClick: () => setView("check"), children: `Check reports${waitingSubs.length ? ` (${waitingSubs.length} waiting)` : ""}` }),
          r.jsx("button", { type: "button", className: `btn small ${view === "paper" ? "primary" : "ghost"}`, onClick: () => setView("paper"), children: "Preview the printout" }),
        ],
      }),
      view === "paper" && r.jsx(PrintPreview, { cy, pupil: p }),
      view === "check" && r.jsx("p", { className: "muted small-text", children: "Fix small slips in place, then approve. For anything bigger, send it back with a note." }),
      view === "check" && waitingSubs.length > 1 && r.jsx("span", { children: r.jsx("button", { type: "button", className: "btn small primary", onClick: approveAll, children: `Approve all ${waitingSubs.length} waiting` }) }),
      view === "check" && subs.map(([s, rep]) => {
        const k = repKey(cy.id, s.subjectId, p.id);
        const st = repStatus(rep);
        return r.jsxs(
          "section",
          {
            className: "proof-item",
            children: [
              r.jsxs("div", { className: "report-head", children: [r.jsx("strong", { children: subjName(d, s.subjectId) }), r.jsx("span", { className: "muted small-text", children: setTeachers(d, s) }), r.jsx(RepStatus, { rep })] }),
              rep && r.jsx("p", { className: "small-text", children: SCORE_AREAS.map(([a, l]) => `${l}: ${rep[a] ?? "–"}`).join(" · ") }),
              rep?.aiAssisted && r.jsx("span", { className: "pill neutral", children: "Started from an AI suggestion" }),
              st === "submitted"
                ? r.jsxs(r.Fragment, {
                    children: [
                      r.jsx("textarea", { rows: 4, className: "report-text", value: edits[k] ?? rep.comment, "aria-label": `${subjName(d, s.subjectId)} comment`, onChange: (e) => setEdits((x) => ({ ...x, [k]: e.target.value })) }),
                      r.jsx("input", { type: "text", placeholder: "Note to the teacher (only if sending back)", value: notes[k] ?? "", onChange: (e) => setNotes((x) => ({ ...x, [k]: e.target.value })) }),
                      r.jsxs("span", {
                        className: "pills",
                        children: [
                          r.jsx("button", { type: "button", className: "btn small primary", onClick: () => act(s, "approved"), children: "Approve" }),
                          r.jsx("button", { type: "button", className: "btn small ghost", onClick: () => act(s, "returned"), children: "Send back" }),
                        ],
                      }),
                    ],
                  })
                : rep?.comment
                  ? r.jsx("p", { className: "small-text", children: rep.comment })
                  : r.jsx("p", { className: "muted small-text", children: "Not written yet." }),
            ],
          },
          s.id,
        );
      }),
    ],
  });
}

function ProofView({ cy }) {
  const { data: d, user } = ge();
  const [open, setOpen] = W.useState(null);
  const groups = myProofGroups(d, user, cy);
  const sets = cycleSets(d, cy);
  const rows = groups.flatMap((g) =>
    d.pupils
      .filter((p) => p.groupId === g.id)
      .sort(byPupilName)
      .map((p) => {
        const reps = sets.filter((s) => setPupils(d, s).some((x) => x.id === p.id)).map((s) => getRep(d, cy.id, s.subjectId, p.id));
        const c = (st) => reps.filter((x) => repStatus(x) === st).length;
        return { p, total: reps.length, waiting: c("submitted"), approved: c("approved") };
      }),
  );
  const waiting = rows.reduce((a, x) => a + x.waiting, 0);
  const [onlyWaiting, setOnlyWaiting] = W.useState(waiting > 0);
  const shown = onlyWaiting ? rows.filter((x) => x.waiting || x.p.id === open) : rows;
  const idx = shown.findIndex((x) => x.p.id === open);
  const current = idx >= 0 ? shown[idx].p : null;
  return r.jsxs("div", {
    className: "stack-tight",
    children: [
      r.jsx("p", { children: `You proofread ${groups.map((g) => g.name).join(", ")}. ${waiting} report${waiting === 1 ? " is" : "s are"} waiting for you.` }),
      r.jsx("p", { className: "muted small-text", children: "Open a pupil to see every subject together, then approve or send back. Approved reports stay here, marked Approved. Once the office closes writing and publishes, parents see them in the portal, and the office can download or print them." }),
      r.jsxs("label", { className: "check", children: [r.jsx("input", { type: "checkbox", checked: onlyWaiting, onChange: () => setOnlyWaiting(!onlyWaiting) }), r.jsx("span", { children: "Only pupils with reports waiting" })] }),
      r.jsx("div", {
        className: "table-wrap",
        children: r.jsxs("table", {
          className: "table",
          children: [
            r.jsx("thead", { children: r.jsxs("tr", { children: [r.jsx("th", { scope: "col", children: "Pupil" }), r.jsx("th", { scope: "col", className: "num", children: "Waiting" }), r.jsx("th", { scope: "col", className: "num", children: "Approved" }), r.jsx("th", { scope: "col", className: "num hide-sm", children: "Subjects" })] }) }),
            r.jsx("tbody", {
              children: shown.map((x) =>
                r.jsxs(
                  "tr",
                  {
                    children: [
                      r.jsx("td", { children: r.jsx("button", { type: "button", className: "row-link", onClick: () => setOpen(x.p.id), children: r.jsx("span", { className: x.waiting ? "strong" : "", children: ae(x.p) }) }) }),
                      r.jsx("td", { className: "num mono", children: x.waiting || "" }),
                      r.jsx("td", { className: "num mono", children: x.approved }),
                      r.jsx("td", { className: "num mono hide-sm", children: x.total }),
                    ],
                  },
                  x.p.id,
                ),
              ),
            }),
          ],
        }),
      }),
      current &&
        r.jsx(
          ProofPanel,
          {
            cy,
            pupil: current,
            onClose: () => setOpen(null),
            onPrev: idx > 0 ? () => setOpen(shown[idx - 1].p.id) : null,
            onNext: idx < shown.length - 1 ? () => setOpen(shown[idx + 1].p.id) : null,
            pos: `${idx + 1} of ${shown.length}`,
          },
          current.id,
        ),
    ],
  });
}

const PRINT_CSS = `.rp{--pb:#030327;--pa:#bc0000;font:15px/1.55 Georgia,serif;color:#1b1b1b}.rp .rp-head{display:grid;grid-template-columns:auto 1fr auto;gap:14px;align-items:center;border-bottom:3px solid var(--pb);padding-bottom:10px;margin-bottom:4px}.rp .rp-head+*{border-top:1px solid var(--pa);padding-top:14px}.rp .rp-school{font:600 22px/1.1 "Cormorant Garamond",Georgia,serif;letter-spacing:.06em;text-transform:uppercase;color:var(--pb)}.rp .rp-motto{font:italic 14px "Cormorant Garamond",Georgia,serif;color:#555}.rp .rp-cycle{font:600 12px system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:var(--pb);text-align:right}.rp h1{font:600 28px/1.15 "Cormorant Garamond",Georgia,serif;color:var(--pb);margin:0 0 2px}.rp h2{font:600 19px "Cormorant Garamond",Georgia,serif;color:var(--pb);margin:22px 0 4px;border-bottom:1px solid #d8d4cc;padding-bottom:4px;break-after:avoid}.rp h2 small{font:400 13px system-ui,sans-serif;color:#666}.rp section{break-inside:avoid}.rp .scores span{display:inline-block;margin-right:16px;font:13px system-ui,sans-serif}.rp .meta{color:#555;font:14px system-ui,sans-serif;margin:2px 0}.rp .rp-flag{display:inline-block;font:600 11px system-ui,sans-serif;color:#8a4b00;background:#fff1d6;border:1px solid #e6b860;border-radius:4px;padding:1px 6px;margin-left:8px;vertical-align:middle}.rp .rp-banner{font:600 13px system-ui,sans-serif;color:#8a4b00;background:#fff7e6;border:1px dashed #e6b860;border-radius:6px;padding:8px 10px;margin-bottom:12px}.rp .rp-missing{color:#888;font-style:italic}.rp .rp-headnote{margin-top:24px;font-style:italic}.rp .rp-signoff{display:flex;gap:40px;flex-wrap:wrap;margin-top:28px;font:13px system-ui,sans-serif;color:#333;break-inside:avoid}.rp .rp-sig{width:180px;border-bottom:1px solid #999;height:28px;margin-bottom:4px}.rp .rp-foot{margin-top:28px;border-top:2px solid var(--pb);padding-top:8px;font:12px system-ui,sans-serif;color:#555;text-align:center}.rp .brand-crest,.rp .rp-crest{display:block}`;
function reportBody(d, cy, p, preview) {
  const sets = cycleSets(d, cy).filter((s) => setPupils(d, s).some((x) => x.id === p.id));
  const att = attendancePct(d, p.id);
  const items = sets.map((s) => [s, getRep(d, cy.id, s.subjectId, p.id)]).filter(([, x]) => preview || (x && x.status === "approved"));
  const notFinal = preview && items.some(([, x]) => repStatus(x) !== "approved");
  const rows = items
    .map(([s, x]) => {
      const flag = preview && repStatus(x) !== "approved" ? `<span class="rp-flag">${esc(REPORT_STATUS[repStatus(x)][0])}</span>` : "";
      const head = `<h2>${esc(subjName(d, s.subjectId))} <small>${esc(setTeachers(d, s))}</small>${flag}</h2>`;
      if (!x || !(x.comment || x.effort)) return `<section>${head}<p class="rp-missing">Not written yet.</p></section>`;
      const sc = SCORE_AREAS.map(([k, l]) => `<span>${esc(l)}: <b>${x[k] ?? "–"}</b>${x[k] ? ` (${esc(SCORE_LABELS[x[k]])})` : ""}</span>`).join("");
      return `<section>${head}<p class="scores">${sc}</p><p>${esc(x.comment ?? "")}</p></section>`;
    })
    .join("");
  const brand = brandOf(d);
  return `<style>${reportBrandCss(brand)}</style><div class="rp">${notFinal ? `<div class="rp-banner">Preview only. Sections marked in orange aren't approved yet and won't appear on the final report until they are.</div>` : ""}${reportHead(d, brand, cy)}<div><h1>${esc(ae(p))}</h1><p class="meta">${esc(p.year)}${att != null ? ` · Attendance since the start of term ${att}%` : ""}</p><p class="meta">Scores run from 1 (excellent) to 5 (cause for concern).</p>${rows || "<p>No approved reports yet.</p>"}</div>${reportSignoff(d, brand, p)}</div>`;
}
function reportHtml(d, cy, p) {
  return `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><title>${esc(cy.name)}: ${esc(ae(p))}</title><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&display=swap"><style>@page{size:A4;margin:16mm 16mm 20mm;@bottom-center{content:"Page " counter(page) " of " counter(pages);font:11px system-ui,sans-serif;color:#777}}body{max-width:760px;margin:32px auto;padding:0 20px}@media print{body{margin:0;max-width:none;padding:0}}${PRINT_CSS}</style></head><body>${reportBody(d, cy, p, !1)}</body></html>`;
}
/* What the printed report will look like, drawn as an A4 sheet */
function PrintPreview({ cy, pupil: p }) {
  const { data: d, toast } = ge();
  W.useEffect(() => {
    if (document.getElementById("rp-css")) return;
    const el = document.createElement("style");
    el.id = "rp-css";
    el.textContent = PRINT_CSS;
    document.head.appendChild(el);
  }, []);
  const [all, setAll] = W.useState(!0);
  const save = async () => {
    try {
      await downloadHtml(`${safeName(cy.name)}-${safeName(ae(p))}.html`, reportHtml(d, cy, p));
      toast("Saved. Open it and print, or save as PDF.");
    } catch (e) {
      toast(e && e.code === "declined" ? "Download cancelled" : "Downloads aren't available in this view");
    }
  };
  return r.jsxs("div", {
    className: "stack-tight",
    children: [
      r.jsxs("div", {
        className: "report-foot",
        children: [
          r.jsxs("label", { className: "check", children: [r.jsx("input", { type: "checkbox", checked: all, onChange: () => setAll(!all) }), r.jsx("span", { children: "Include sections not approved yet" })] }),
          r.jsx("button", { type: "button", className: "btn small", onClick: save, children: "Download the final version" }),
        ],
      }),
      r.jsx("div", { className: "paper-wrap", children: r.jsx("div", { className: "paper", dangerouslySetInnerHTML: { __html: reportBody(d, cy, p, all) } }) }),
      r.jsx("p", { className: "muted small-text", children: "The download contains approved sections only: exactly what parents receive." }),
    ],
  });
}
function CombinedReport({ cy, pupil: p, parentView }) {
  const { data: d, toast } = ge();
  const [paper, setPaper] = W.useState(!1);
  const sets = cycleSets(d, cy).filter((s) => setPupils(d, s).some((x) => x.id === p.id) && (!parentView || repStatus(getRep(d, cy.id, s.subjectId, p.id)) === "approved"));
  const att = attendancePct(d, p.id);
  const save = async () => {
    try {
      await downloadHtml(`${safeName(cy.name)}-${safeName(ae(p))}.html`, reportHtml(d, cy, p));
      toast("Saved");
    } catch (e) {
      toast(e && e.code === "declined" ? "Download cancelled" : "Downloads aren't available in this view");
    }
  };
  return r.jsxs("div", {
    className: "stack-tight",
    children: [
      r.jsxs("p", { className: "muted small-text", children: [`${p.year} · ${cy.name}`, att != null ? ` · Attendance since the start of term ${att}%` : ""] }),
      sets.map((s) => {
        const x = getRep(d, cy.id, s.subjectId, p.id);
        return r.jsxs(
          "section",
          {
            className: "proof-item",
            children: [
              r.jsxs("div", { className: "report-head", children: [r.jsx("strong", { children: subjName(d, s.subjectId) }), r.jsx("span", { className: "muted small-text", children: setTeachers(d, s) }), !parentView && r.jsx(RepStatus, { rep: x })] }),
              x && x.effort && r.jsx("p", { className: "small-text", children: SCORE_AREAS.map(([k, l]) => `${l}: ${x[k] ?? "–"}`).join(" · ") }),
              x?.comment && r.jsx("p", { className: "small-text", children: x.comment }),
            ],
          },
          s.id,
        );
      }),
      parentView && !sets.length && r.jsx("p", { className: "muted small-text", children: "No report for this term." }),
      r.jsxs("span", { className: "pills", children: [
        r.jsx("button", { type: "button", className: "btn small", onClick: save, children: "Download as a printable page" }),
        !parentView && r.jsx("button", { type: "button", className: "btn small", onClick: () => setPaper(!paper), children: paper ? "Hide the printout" : "Preview the printout" }),
      ] }),
      paper && r.jsx(PrintPreview, { cy, pupil: p }),
    ],
  });
}

function ManageView() {
  const { data: d, update, user, toast } = ge();
  const cycles = d.reportCycles ?? [];
  const [cid, setCid] = W.useState((openCycle(d) ?? cycles.at(-1))?.id ?? "");
  const cy = cycles.find((c) => c.id === cid) ?? cycles.at(-1);
  const [form, setForm] = W.useState(null);
  const [look, setLook] = W.useState("");
  const setCycle = (id, fields) => update((x) => ({ ...x, reportCycles: x.reportCycles.map((c) => (c.id === id ? { ...c, ...fields } : c)) }));
  const statusText = { draft: "Set up, not open", open: "Open for writing", closed: "Writing closed", published: "Published to parents" };
  const teachers = activeStaff(d).filter((s) => s.roles.includes("teacher")).sort((a, b) => a.lastName.localeCompare(b.lastName));
  const regGroups = d.groups.filter((g) => g.kind === "registration" && (!cy || cy.years.includes(g.name)));
  const today = todayStr();
  const prog = cy
    ? cycleSets(d, cy).map((s) => {
        const reps = setPupils(d, s).map((p) => getRep(d, cy.id, s.subjectId, p.id));
        const c = (f) => reps.filter(f).length;
        return { s, n: reps.length, written: c((x) => repReady(x)), withTutor: c((x) => repStatus(x) === "submitted"), approved: c((x) => repStatus(x) === "approved"), back: c((x) => repStatus(x) === "returned") };
      })
    : [];
  const total = prog.reduce((a, x) => a + x.n, 0),
    approved = prog.reduce((a, x) => a + x.approved, 0);
  const late = cy && cy.status === "open" && cy.due < today;
  const lookPupils = cy ? d.pupils.filter((p) => cy.years.includes(p.year)).sort(byPupilName) : [];
  const lookP = lookPupils.find((p) => p.id === look);
  const create = () => {
    if (!form.name.trim() || !form.years.length || !form.due) return toast("Give it a name, at least one year and a due date");
    const id = `${safeName(form.name).toLowerCase()}-${Date.now().toString(36)}`;
    update((x) => ({ ...x, reportCycles: [...(x.reportCycles ?? []), { id, name: form.name.trim(), years: form.years, due: form.due, wordGuide: Number(form.wordGuide) || 0, aiSuggest: !!form.aiSuggest, status: "draft", createdBy: user.id }] }));
    setCid(id);
    setForm(null);
    toast("Report set up. Open it when teachers should start writing.");
  };
  return r.jsxs("div", {
    className: "stack",
    children: [
      r.jsxs("div", {
        className: "filters",
        children: [
          r.jsxs("label", {
            className: "field grow",
            children: [
              r.jsx("span", { className: "field-label", children: "Report" }),
              r.jsx("select", { value: cy?.id ?? "", onChange: (e) => setCid(e.target.value), children: cycles.map((c) => r.jsx("option", { value: c.id, children: `${c.name} (${statusText[c.status]})` }, c.id)) }),
            ],
          }),
          r.jsx("button", { type: "button", className: "btn", onClick: () => setForm({ name: "", years: ["S1", "S2", "S3", "S4", "S5", "S6"], due: "", wordGuide: 100, aiSuggest: !0 }), children: "Set up a new report" }),
        ],
      }),
      form &&
        r.jsxs("section", {
          className: "card stack-tight",
          children: [
            r.jsx("h2", { className: "section-title", children: "New report" }),
            r.jsxs("div", {
              className: "roll-fields",
              children: [
                r.jsxs("label", { className: "field", children: [r.jsx("span", { className: "field-label", children: "Name" }), r.jsx("input", { type: "text", value: form.name, placeholder: "Summer report 2027", onChange: (e) => setForm({ ...form, name: e.target.value }) })] }),
                r.jsxs("label", { className: "field", children: [r.jsx("span", { className: "field-label", children: "Teachers finish by" }), r.jsx("input", { type: "date", value: form.due, onChange: (e) => setForm({ ...form, due: e.target.value }) })] }),
                r.jsxs("label", { className: "field", children: [r.jsx("span", { className: "field-label", children: "Comment length guide (words, 0 for none)" }), r.jsx("input", { type: "number", min: 0, value: form.wordGuide, onChange: (e) => setForm({ ...form, wordGuide: e.target.value }) })] }),
              ],
            }),
            r.jsx("div", {
              className: "check-grid",
              children: Ht.map((y) =>
                r.jsxs(
                  "label",
                  {
                    className: "check",
                    children: [
                      r.jsx("input", { type: "checkbox", checked: form.years.includes(y), onChange: () => setForm({ ...form, years: form.years.includes(y) ? form.years.filter((z) => z !== y) : [...form.years, y] }) }),
                      r.jsx("span", { children: y }),
                    ],
                  },
                  y,
                ),
              ),
            }),
            r.jsxs("label", { className: "check", children: [r.jsx("input", { type: "checkbox", checked: !!form.aiSuggest, onChange: () => setForm({ ...form, aiSuggest: !form.aiSuggest }) }), r.jsx("span", { children: "Let teachers ask for AI-suggested comments" })] }),
            r.jsx("p", { className: "muted small-text", children: "The guide is a suggestion shown to teachers, never a limit. AI suggestions are optional for teachers and always need checking." }),
            r.jsxs("span", { className: "pills", children: [r.jsx("button", { type: "button", className: "btn primary", onClick: create, children: "Set up" }), r.jsx("button", { type: "button", className: "btn ghost", onClick: () => setForm(null), children: "Cancel" })] }),
          ],
        }),
      cy &&
        r.jsxs(r.Fragment, {
          children: [
            r.jsxs("p", { children: [r.jsx("strong", { children: cy.name }), ` · ${cy.years.join(", ")} · teachers finish by ${fmtDay(cy.due)}`, late ? " " : "", late && r.jsx("span", { className: "pill warn", children: "Past the deadline" })] }),
            r.jsxs("span", {
              className: "pills",
              children: [
                cy.status === "draft" && r.jsx("button", { type: "button", className: "btn primary", onClick: () => (d.reportCycles.some((c) => c.status === "open") ? toast("Close the report that's already open first") : (setCycle(cy.id, { status: "open", openedAt: new Date().toISOString().slice(0, 19) }), toast("Open. Teachers now see Report writing."))), children: "Open for writing" }),
                cy.status === "open" && r.jsx(gl, { label: "Close writing", confirmLabel: "Yes, close it", onConfirm: () => (setCycle(cy.id, { status: "closed" }), toast("Closed. The Report writing tab is hidden from teachers.")) }),
                cy.status === "closed" && r.jsx("button", { type: "button", className: "btn", onClick: () => (setCycle(cy.id, { status: "open" }), toast("Reopened for writing")), children: "Reopen" }),
                cy.status === "closed" &&
                  r.jsx(gl, {
                    label: approved < total ? `Publish to parents (${total - approved} not approved)` : "Publish to parents",
                    confirmLabel: "Yes, publish",
                    onConfirm: () => (setCycle(cy.id, { status: "published", publishedAt: new Date().toISOString().slice(0, 19) }), toast("Published. Parents see approved reports in the portal.")),
                  }),
              ],
            }),
            r.jsxs("label", {
              className: "check",
              children: [
                r.jsx("input", { type: "checkbox", checked: cy.aiSuggest !== !1, onChange: () => setCycle(cy.id, { aiSuggest: cy.aiSuggest === !1 }) }),
                r.jsx("span", { children: "Teachers can ask for AI-suggested comments" }),
              ],
            }),
            r.jsxs("div", {
              className: "tiles",
              children: [
                r.jsxs("div", { className: "tile tone-present", children: [r.jsx("span", { className: "tile-figure", children: approved }), r.jsx("span", { className: "tile-label", children: "Approved" })] }),
                r.jsxs("div", { className: "tile tone-info", children: [r.jsx("span", { className: "tile-figure", children: prog.reduce((a, x) => a + x.withTutor, 0) }), r.jsx("span", { className: "tile-label", children: "With tutors" })] }),
                r.jsxs("div", { className: "tile tone-late", children: [r.jsx("span", { className: "tile-figure", children: prog.reduce((a, x) => a + x.back, 0) }), r.jsx("span", { className: "tile-label", children: "Sent back" })] }),
                r.jsxs("div", { className: "tile tone-none", children: [r.jsx("span", { className: "tile-figure", children: total - approved }), r.jsx("span", { className: "tile-label", children: `Of ${total} still to finish` })] }),
              ],
            }),
            r.jsx("div", {
              className: "table-wrap",
              children: r.jsxs("table", {
                className: "table",
                children: [
                  r.jsx("thead", { children: r.jsxs("tr", { children: [r.jsx("th", { scope: "col", children: "Class" }), r.jsx("th", { scope: "col", className: "hide-sm", children: "Teacher" }), r.jsx("th", { scope: "col", className: "num", children: "Written" }), r.jsx("th", { scope: "col", className: "num", children: "With tutor" }), r.jsx("th", { scope: "col", className: "num", children: "Approved" })] }) }),
                  r.jsx("tbody", {
                    children: prog.map((x) =>
                      r.jsxs(
                        "tr",
                        {
                          children: [
                            r.jsx("td", { children: x.s.name }),
                            r.jsx("td", { className: "hide-sm", children: setTeachers(d, x.s) || r.jsx("span", { className: "pill warn", children: "No teacher" }) }),
                            r.jsx("td", { className: `num mono ${x.written < x.n && late ? "warn-text" : ""}`, children: `${x.written}/${x.n}` }),
                            r.jsx("td", { className: "num mono", children: x.withTutor || "" }),
                            r.jsx("td", { className: "num mono", children: `${x.approved}/${x.n}` }),
                          ],
                        },
                        x.s.id,
                      ),
                    ),
                  }),
                ],
              }),
            }),
            r.jsxs("section", {
              className: "card stack-tight",
              children: [
                r.jsx("h2", { className: "section-title", children: "Proofreaders" }),
                r.jsx("p", { className: "muted small-text", children: "Each registration group's tutor proofreads every report for the pupils in it." }),
                r.jsx("div", {
                  className: "roll-fields",
                  children: regGroups.map((g) =>
                    r.jsxs(
                      "label",
                      {
                        className: "field",
                        children: [
                          r.jsx("span", { className: "field-label", children: g.name }),
                          r.jsxs("select", {
                            value: (d.reportTutors ?? {})[g.id] ?? "",
                            onChange: (e) => update((x) => ({ ...x, reportTutors: { ...(x.reportTutors ?? {}), [g.id]: e.target.value } })),
                            children: [r.jsx("option", { value: "", children: "Nobody yet" }), ...teachers.map((t) => r.jsx("option", { value: t.id, children: `${t.title} ${t.firstName} ${t.lastName}` }, t.id))],
                          }),
                        ],
                      },
                      g.id,
                    ),
                  ),
                }),
              ],
            }),
            r.jsxs("section", {
              className: "card stack-tight",
              children: [
                r.jsx("h2", { className: "section-title", children: "Look at a pupil's report" }),
                r.jsxs("select", {
                  value: look,
                  "aria-label": "Pupil",
                  onChange: (e) => setLook(e.target.value),
                  children: [r.jsx("option", { value: "", children: "Choose a pupil" }), ...lookPupils.map((p) => r.jsx("option", { value: p.id, children: `${p.lastName}, ${p.firstName} (${p.year})` }, p.id))],
                }),
                lookP && r.jsx(CombinedReport, { cy, pupil: lookP }),
              ],
            }),
          ],
        }),
    ],
  });
}

function WritingPage() {
  const { data: d, user, can } = ge();
  const cy = openCycle(d);
  const writes = cy && cycleSets(d, cy).some((s) => s.teacherIds.includes(user.id));
  const proofs = cy && myProofGroups(d, user, cy).length > 0;
  const admin = can("reportsAdmin");
  const tabs = [writes && ["write", "My classes"], proofs && ["proof", "Proofreading"], admin && ["manage", "Manage reports"]].filter(Boolean);
  const [tab, setTab] = W.useState(tabs[0]?.[0] ?? "manage");
  const cur = tabs.some((t) => t[0] === tab) ? tab : tabs[0]?.[0];
  return r.jsxs("div", {
    className: "stack",
    children: [
      r.jsx(jt, {
        title: "Report writing",
        summary: cy
          ? `${cy.name} is open. Teachers finish by ${fmtDay(cy.due)}. Score effort, attainment and behaviour from 1 (excellent) to 5 (cause for concern), write a comment, then send it to the pupil's tutor to proofread.`
          : "No report is open. The office opens one when reports are due, and this tab appears for teachers then.",
      }),
      tabs.length > 1 && r.jsx("div", { className: "seg-row", role: "group", "aria-label": "Report writing", children: tabs.map(([id, label]) => r.jsx("button", { type: "button", className: `btn ${cur === id ? "primary" : ""}`, onClick: () => setTab(id), children: label }, id)) }),
      cur === "write" && r.jsx(WriteView, { cy }),
      cur === "proof" && r.jsx(ProofView, { cy }),
      cur === "manage" && r.jsx(ManageView, {}),
    ],
  });
}

function PortalReports({ pupil: p }) {
  const { data: d } = ge();
  const pub = (d.reportCycles ?? []).filter((c) => c.status === "published" && c.years.includes(p.year));
  const [open, setOpen] = W.useState(null);
  if (!pub.length) return null;
  const cy = pub.find((c) => c.id === open);
  return r.jsxs("div", {
    className: "stack-tight",
    children: [
      r.jsx("span", { className: "small-text strong", children: "Reports" }),
      r.jsx("span", { className: "pills", children: pub.map((c) => r.jsx("button", { type: "button", className: `btn small ${open === c.id ? "primary" : ""}`, onClick: () => setOpen(open === c.id ? null : c.id), children: c.name }, c.id)) }),
      cy && r.jsx(CombinedReport, { cy, pupil: p, parentView: !0 }),
    ],
  });
}

/* ===== Parents' evening (added November 2026) ===== */
const toMin = (t) => {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
};
const fromMin = (n) => `${String(Math.floor(n / 60)).padStart(2, "0")}:${String(n % 60).padStart(2, "0")}`;
function clock(t) {
  const n = toMin(t),
    h = Math.floor(n / 60),
    m = n % 60;
  return `${((h + 11) % 12) + 1}${m ? `:${String(m).padStart(2, "0")}` : ""}${h >= 12 ? "pm" : "am"}`;
}
function evSlots(ev) {
  const out = [];
  for (let t = toMin(ev.start); t + ev.slotMins <= toMin(ev.end); t += ev.slotMins) out.push(fromMin(t));
  return out;
}
function evKey(ev, sid, t) {
  return `${ev.id}|${sid}|${t}`;
}
function openEvening(d) {
  return (d.evenings ?? []).find((e) => e.status === "open") ?? null;
}
function evDate(ev) {
  return pl(ev.date).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
}
/* Teachers a pupil should see: one appointment per teacher, covering every subject they teach the pupil */
function evTeachersFor(d, ev, p) {
  if (!ev.years.includes(p.year)) return [];
  const map = new Map();
  for (const s of (d.sets ?? []).filter((s) => s.year === p.year).sort(setOrder)) {
    if (!setPupils(d, s).some((x) => x.id === p.id)) continue;
    const t = s.teacherIds[0];
    if (!t || !d.staff.some((x) => x.id === t && x.status !== "left")) continue;
    map.has(t) || map.set(t, { teacherId: t, subjects: [] });
    map.get(t).subjects.push(subjName(d, s.subjectId));
  }
  return [...map.values()];
}
function evBookings(d, ev) {
  return Object.entries(d.peBookings ?? {})
    .filter(([k]) => k.startsWith(`${ev.id}|`))
    .map(([k, v]) => {
      const [, sid, t] = k.split("|");
      return { key: k, teacherId: sid, time: t, ...v };
    });
}
function slotTaken(d, ev, sid, t) {
  const k = evKey(ev, sid, t);
  return !!(d.peBookings ?? {})[k] || !!(d.peBlocks ?? {})[k];
}
function familyOfPupil(d, pid) {
  const l = (d.parentLinks ?? []).find((x) => x.pupilId === pid);
  return l ? (d.parents ?? []).find((c) => c.id === l.contactId)?.familyId ?? `pupil-${pid}` : `pupil-${pid}`;
}
function familyTimes(d, ev, fam) {
  return new Set(evBookings(d, ev).filter((b) => familyOfPupil(d, b.pupilId) === fam).map((b) => b.time));
}
function bookingFor(d, ev, pid, sid) {
  return evBookings(d, ev).find((b) => b.pupilId === pid && b.teacherId === sid);
}
/* Earliest free times that don't clash, leaving a slot between appointments to move rooms */
function planEvening(d, ev, items, fam, fromTime) {
  const slots = evSlots(ev).filter((t) => toMin(t) >= toMin(fromTime || ev.start));
  const used = [...familyTimes(d, ev, fam)].map(toMin);
  const gap = ev.moveGap ? ev.slotMins * 2 : ev.slotMins;
  const order = [...items].sort((a, b) => slots.filter((t) => !slotTaken(d, ev, a.teacherId, t)).length - slots.filter((t) => !slotTaken(d, ev, b.teacherId, t)).length);
  const plan = [];
  for (const it of order) {
    const t = slots.find((x) => !slotTaken(d, ev, it.teacherId, x) && used.every((u) => Math.abs(u - toMin(x)) >= gap));
    if (!t) {
      plan.push({ ...it, time: null });
      continue;
    }
    used.push(toMin(t));
    plan.push({ ...it, time: t });
  }
  return plan.sort((a, b) => (a.time ?? "99").localeCompare(b.time ?? "99"));
}
function bookAll(x, ev, plan, who, mode) {
  const b = { ...(x.peBookings ?? {}) };
  for (const it of plan) {
    if (!it.time) continue;
    const k = evKey(ev, it.teacherId, it.time);
    if (b[k] || (x.peBlocks ?? {})[k]) continue;
    b[k] = { pupilId: it.pupilId, contactId: who.contactId ?? "", by: who.by, mode, at: new Date().toISOString().slice(0, 19) };
  }
  return { ...x, peBookings: b };
}
async function saveText(name, data, type) {
  if (window.claude && typeof window.claude.use === "function") {
    const downloads = await window.claude.use("downloads");
    if (!downloads) throw { code: "unavailable" };
    return downloads.save({ filename: name, data });
  }
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([data], { type }));
  a.download = name;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => (URL.revokeObjectURL(a.href), a.remove()), 1e3);
}

function addEvening(d) {
  if (d.eveningSeeded) return d;
  const out = { ...d, eveningSeeded: !0 };
  const ev = { id: "pe-autumn-2026", name: "S3 to S6 parents' evening", date: "2026-11-19", start: "17:30", end: "20:00", slotMins: 5, years: ["S3", "S4", "S5", "S6"], status: "open", mode: "either", moveGap: !0 };
  out.evenings = [ev];
  out.peBlocks = {};
  for (const t of ["18:40", "18:45", "18:50"]) out.peBlocks[evKey(ev, "kirsty-lowson", t)] = !0;
  out.peBookings = {};
  const rnd = tr(20261119);
  const fams = new Map();
  for (const l of out.parentLinks ?? []) {
    const p = out.pupils.find((x) => x.id === l.pupilId);
    if (!p || !ev.years.includes(p.year) || !l.receives?.portal) continue;
    const c = (out.parents ?? []).find((x) => x.id === l.contactId);
    if (!c) continue;
    fams.has(c.familyId) || fams.set(c.familyId, { contactId: c.id, pupils: new Set() });
    fams.get(c.familyId).pupils.add(p);
  }
  for (const [fam, f] of fams) {
    if (rnd.next() > 0.45) continue;
    const items = [...f.pupils].flatMap((p) => evTeachersFor(out, ev, p).map((t) => ({ ...t, pupilId: p.id })));
    const pickSome = items.filter(() => rnd.next() < 0.75);
    const from = evSlots(ev)[Math.floor(rnd.next() * 14)];
    const plan = planEvening(out, ev, pickSome, fam, from);
    Object.assign(out, bookAll(out, ev, plan, { by: "parent", contactId: f.contactId }, rnd.next() < 0.2 ? "online" : "in person"));
  }
  return out;
}

/* ----- Booking widget, shared by the parent portal and the office ----- */
function EveningBooker({ ev, kids, contactId, by, compact }) {
  const { data: d, update, toast } = ge();
  const fam = kids.length ? familyOfPupil(d, kids[0].id) : "";
  const [mode, setMode] = W.useState(ev.mode === "online" ? "online" : "in person");
  const [from, setFrom] = W.useState(ev.start);
  const [plan, setPlan] = W.useState(null);
  const famTimes = familyTimes(d, ev, fam);
  const rows = kids.flatMap((p) => evTeachersFor(d, ev, p).map((t) => ({ ...t, pupilId: p.id, pupil: p, booking: bookingFor(d, ev, p.id, t.teacherId) })));
  const todo = rows.filter((x) => !x.booking);
  if (!rows.length) return r.jsx("p", { className: "muted small-text", children: "No teachers to see at this evening." });
  const who = { by, contactId };
  const book = (it, t) => {
    if (!t) return;
    if (slotTaken(d, ev, it.teacherId, t)) return toast("That time has just gone. Pick another.");
    if (famTimes.has(t)) return toast("You already have an appointment at that time.");
    update((x) => bookAll(x, ev, [{ ...it, time: t }], who, mode));
    toast(`Booked ${staffShort(d, it.teacherId)} at ${clock(t)}`);
  };
  const cancel = (b) => (update((x) => {
    const n = { ...(x.peBookings ?? {}) };
    delete n[b.key];
    return { ...x, peBookings: n };
  }), toast("Appointment cancelled"));
  const free = (it) => evSlots(ev).filter((t) => !slotTaken(d, ev, it.teacherId, t) && !famTimes.has(t));
  const timeline = rows.filter((x) => x.booking).sort((a, b) => a.booking.time.localeCompare(b.booking.time));
  return r.jsxs("div", {
    className: "stack-tight",
    children: [
      ev.mode === "either" &&
        r.jsxs("label", {
          className: "field",
          children: [
            r.jsx("span", { className: "field-label", children: "How will you attend new appointments?" }),
            r.jsxs("select", { value: mode, onChange: (e) => setMode(e.target.value), children: [r.jsx("option", { value: "in person", children: "In person" }), r.jsx("option", { value: "online", children: "Online (video call)" })] }),
          ],
        }),
      todo.length > 1 &&
        r.jsxs("div", {
          className: "pe-plan",
          children: [
            r.jsx("strong", { children: "Book them all at once" }),
            r.jsx("span", { className: "small-text muted", children: `We'll find the earliest free times${kids.length > 1 ? " for all your children" : ""}, ${ev.moveGap ? "with five minutes between each to move rooms" : "back to back"}.` }),
            r.jsxs("span", {
              className: "pills",
              children: [
                r.jsxs("label", {
                  className: "field inline",
                  children: [
                    r.jsx("span", { className: "field-label", children: "Not before" }),
                    r.jsx("select", { value: from, onChange: (e) => (setFrom(e.target.value), setPlan(null)), children: evSlots(ev).filter((_, k) => k % 6 === 0).map((t) => r.jsx("option", { value: t, children: clock(t) }, t)) }),
                  ],
                }),
                r.jsx("button", { type: "button", className: "btn small", onClick: () => setPlan(planEvening(d, ev, todo, fam, from)), children: "Plan my evening" }),
              ],
            }),
            plan &&
              r.jsxs(r.Fragment, {
                children: [
                  r.jsx("ul", {
                    className: "mini-list",
                    children: plan.map((it) =>
                      r.jsxs("li", { children: [r.jsx("span", { children: `${it.time ? clock(it.time) : "No time free"} · ${staffShort(d, it.teacherId)}` }), r.jsx("span", { className: "muted", children: `${it.pupil.firstName}: ${it.subjects.join(", ")}` })] }, `${it.pupilId}-${it.teacherId}`),
                    ),
                  }),
                  r.jsxs("span", {
                    className: "pills",
                    children: [
                      r.jsx("button", {
                        type: "button",
                        className: "btn small primary",
                        disabled: !plan.some((x) => x.time),
                        onClick: () => (update((x) => bookAll(x, ev, plan, who, mode)), setPlan(null), toast(`Booked ${plan.filter((x) => x.time).length} appointments`)),
                        children: `Book these ${plan.filter((x) => x.time).length}`,
                      }),
                      r.jsx("button", { type: "button", className: "btn small ghost", onClick: () => setPlan(null), children: "Cancel" }),
                    ],
                  }),
                ],
              }),
          ],
        }),
      r.jsx("ul", {
        className: "contact-list",
        children: rows.map((it) =>
          r.jsxs(
            "li",
            {
              children: [
                r.jsxs("span", {
                  className: "contact-main",
                  children: [
                    r.jsxs("span", { children: [r.jsx("strong", { children: staffShort(d, it.teacherId) }), ` · ${it.subjects.join(", ")}`, kids.length > 1 ? ` · ${it.pupil.firstName}` : ""] }),
                    it.booking
                      ? r.jsxs("span", { className: "small-text", children: [r.jsx("strong", { children: clock(it.booking.time) }), ` · ${it.booking.mode === "online" ? "online" : "in person"}`, it.booking.by !== "parent" ? " · booked by the school" : ""] })
                      : null,
                  ],
                }),
                it.booking
                  ? r.jsx("button", { type: "button", className: "btn small ghost", onClick: () => cancel(it.booking), children: "Cancel" })
                  : r.jsxs("select", {
                      className: "pe-pick",
                      disabled: !free(it).length,
                      value: "",
                      "aria-label": `Choose a time with ${staffShort(d, it.teacherId)}`,
                      onChange: (e) => book(it, e.target.value),
                      children: [r.jsx("option", { value: "", children: free(it).length ? "Choose a time" : "Fully booked: ask the office" }), ...free(it).map((t) => r.jsx("option", { value: t, children: clock(t) }, t))],
                    }),
              ],
            },
            `${it.pupilId}-${it.teacherId}`,
          ),
        ),
      }),
      !compact &&
        timeline.length > 0 &&
        r.jsx("p", { className: "small-text muted", children: `Your evening: ${timeline.map((x) => `${clock(x.booking.time)} ${staffShort(d, x.teacherId)}`).join(", ")}` }),
    ],
  });
}

function PortalEvening({ contact: c, kids }) {
  const { data: d } = ge();
  const ev = openEvening(d);
  const mine = ev ? kids.filter((p) => ev.years.includes(p.year)) : [];
  if (!ev || !mine.length) return null;
  return r.jsxs("div", {
    className: "portal-card",
    children: [
      r.jsxs("div", { className: "portal-card-head", children: [r.jsx("strong", { children: `Parents' evening, ${evDate(ev)}` }), r.jsx("span", { className: "muted small-text", children: `${clock(ev.start)} to ${clock(ev.end)}` })] }),
      r.jsx("span", { className: "small-text muted", children: `${ev.slotMins}-minute appointments with each teacher.` }),
      r.jsx(EveningBooker, { ev, kids: mine, contactId: c.id, by: "parent" }),
    ],
  });
}

/* ----- Staff screens ----- */
function evScheduleHtml(d, ev, sid) {
  const rows = evSlots(ev)
    .map((t) => {
      const k = evKey(ev, sid, t);
      const b = (d.peBookings ?? {})[k];
      const p = b && allPupilsOf(d).find((x) => x.id === b.pupilId);
      const c = b && (d.parents ?? []).find((x) => x.id === b.contactId);
      return `<tr><td>${esc(clock(t))}</td><td>${(d.peBlocks ?? {})[k] ? "<em>Break</em>" : p ? `${esc(ae(p))} (${esc(p.year)})` : ""}</td><td>${c ? esc(`${c.title} ${c.firstName} ${c.lastName}`) : ""}</td><td>${b ? esc(b.mode) : ""}</td></tr>`;
    })
    .join("");
  return `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><title>${esc(ev.name)}: ${esc(staffShort(d, sid))}</title><style>body{font:14px/1.5 system-ui,sans-serif;max-width:760px;margin:32px auto;padding:0 16px}table{border-collapse:collapse;width:100%}th,td{border:1px solid #ccc;padding:6px 8px;text-align:left}th{background:#f2f2f2}</style></head><body><h1>${esc(staffShort(d, sid))}</h1><p>${esc(ev.name)} · ${esc(evDate(ev))}</p><table><thead><tr><th>Time</th><th>Pupil</th><th>Parent</th><th>How</th></tr></thead><tbody>${rows}</tbody></table></body></html>`;
}
function MySchedule({ ev }) {
  const { data: d, update, user, toast } = ge();
  const slots = evSlots(ev);
  const n = slots.filter((t) => (d.peBookings ?? {})[evKey(ev, user.id, t)]).length;
  const toggle = (t) =>
    update((x) => {
      const k = evKey(ev, user.id, t);
      const b = { ...(x.peBlocks ?? {}) };
      b[k] ? delete b[k] : (b[k] = !0);
      return { ...x, peBlocks: b };
    });
  const dl = async () => {
    try {
      await saveText(`${safeName(ev.name)}-${safeName(staffShort(d, user.id))}.html`, evScheduleHtml(d, ev, user.id), "text/html");
      toast("Saved");
    } catch (e) {
      toast(e && e.code === "declined" ? "Download cancelled" : "Downloads aren't available in this view");
    }
  };
  return r.jsxs("div", {
    className: "stack-tight",
    children: [
      r.jsxs("p", { children: [`${n} appointment${n === 1 ? "" : "s"} booked. `, r.jsx("span", { className: "muted small-text", children: "Mark any free slot as a break so parents can't book it." })] }),
      r.jsx("span", { children: r.jsx("button", { type: "button", className: "btn small", onClick: dl, children: "Download my schedule" }) }),
      r.jsx("ul", {
        className: "pe-schedule",
        children: slots.map((t) => {
          const k = evKey(ev, user.id, t);
          const b = (d.peBookings ?? {})[k];
          const blocked = (d.peBlocks ?? {})[k];
          const p = b && allPupilsOf(d).find((x) => x.id === b.pupilId);
          const c = b && (d.parents ?? []).find((x) => x.id === b.contactId);
          return r.jsxs(
            "li",
            {
              className: b ? "booked" : blocked ? "break" : "",
              children: [
                r.jsx("span", { className: "mono", children: clock(t) }),
                b
                  ? r.jsxs("span", { children: [r.jsx("strong", { children: p ? ae(p) : "A pupil" }), ` (${p?.year ?? ""})${c ? ` · ${c.title} ${c.lastName}` : ""}`, b.mode === "online" ? r.jsx("span", { className: "pill neutral", children: "Online" }) : null] })
                  : r.jsx("span", { className: "muted small-text", children: blocked ? "Break" : "Free" }),
                !b && r.jsx("button", { type: "button", className: "btn small ghost", onClick: () => toggle(t), children: blocked ? "Remove break" : "Make a break" }),
              ],
            },
            t,
          );
        }),
      }),
    ],
  });
}

function ManageEvenings() {
  const { data: d, update, user, toast } = ge();
  const evs = d.evenings ?? [];
  const [eid, setEid] = W.useState((openEvening(d) ?? evs.at(-1))?.id ?? "");
  const ev = evs.find((e) => e.id === eid) ?? evs.at(-1);
  const [form, setForm] = W.useState(null);
  const [pid, setPid] = W.useState("");
  const setEv = (id, f) => update((x) => ({ ...x, evenings: x.evenings.map((e) => (e.id === id ? { ...e, ...f } : e)) }));
  const statusText = { draft: "Set up, not open", open: "Open for booking", closed: "Booking closed" };
  const create = () => {
    const f = form;
    if (!f.name.trim() || !f.date || !f.years.length || toMin(f.end) <= toMin(f.start)) return toast("Add a name, a date, at least one year and an end time after the start");
    const id = `pe-${Date.now().toString(36)}`;
    update((x) => ({ ...x, evenings: [...(x.evenings ?? []), { id, name: f.name.trim(), date: f.date, start: f.start, end: f.end, slotMins: Number(f.slotMins) || 5, years: f.years, status: "draft", mode: f.mode, moveGap: f.moveGap, createdBy: user.id }] }));
    setEid(id);
    setForm(null);
    toast("Evening set up. Open it when parents can book.");
  };
  const bookings = ev ? evBookings(d, ev) : [];
  const teachers = ev
    ? [...new Set((d.sets ?? []).filter((s) => ev.years.includes(s.year)).map((s) => s.teacherIds[0]).filter(Boolean))]
        .map((id) => d.staff.find((s) => s.id === id))
        .filter((s) => s && s.status !== "left")
        .sort((a, b) => a.lastName.localeCompare(b.lastName))
    : [];
  const fams = new Set(bookings.map((b) => familyOfPupil(d, b.pupilId)));
  const eligible = ev ? d.pupils.filter((p) => ev.years.includes(p.year)).sort(byPupilName) : [];
  const famsAll = new Set(eligible.map((p) => familyOfPupil(d, p.id)));
  const pick = eligible.find((p) => p.id === pid);
  const siblings = pick ? eligible.filter((p) => familyOfPupil(d, p.id) === familyOfPupil(d, pick.id)) : [];
  const csv = async () => {
    const q = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const lines = [["Teacher", "Time", "Pupil", "Year", "Parent", "How", "Booked by"].map(q).join(",")];
    for (const b of bookings.sort((a, c) => staffShort(d, a.teacherId).localeCompare(staffShort(d, c.teacherId)) || a.time.localeCompare(c.time))) {
      const p = allPupilsOf(d).find((x) => x.id === b.pupilId);
      const c = (d.parents ?? []).find((x) => x.id === b.contactId);
      lines.push([staffShort(d, b.teacherId), clock(b.time), p ? ae(p) : "", p?.year ?? "", c ? `${c.title} ${c.firstName} ${c.lastName}` : "", b.mode, b.by === "parent" ? "Parent" : staffShort(d, b.by) || "School"].map(q).join(","));
    }
    try {
      await saveText(`${safeName(ev.name)}.csv`, lines.join("\n"), "text/csv");
      toast("Saved. It opens in Google Sheets or Excel.");
    } catch (e) {
      toast(e && e.code === "declined" ? "Download cancelled" : "Downloads aren't available in this view");
    }
  };
  const field = (k, label, type = "text", extra = {}) =>
    r.jsxs("label", { className: "field", children: [r.jsx("span", { className: "field-label", children: label }), r.jsx("input", { type, value: form[k], onChange: (e) => setForm({ ...form, [k]: e.target.value }), ...extra })] });
  return r.jsxs("div", {
    className: "stack",
    children: [
      r.jsxs("div", {
        className: "filters",
        children: [
          r.jsxs("label", {
            className: "field grow",
            children: [r.jsx("span", { className: "field-label", children: "Evening" }), r.jsx("select", { value: ev?.id ?? "", onChange: (e) => setEid(e.target.value), children: evs.map((e) => r.jsx("option", { value: e.id, children: `${e.name}, ${fmtDay(e.date)} (${statusText[e.status]})` }, e.id)) })],
          }),
          r.jsx("button", { type: "button", className: "btn", onClick: () => setForm({ name: "", date: "", start: "17:30", end: "20:00", slotMins: 5, years: ["S3", "S4", "S5", "S6"], mode: "either", moveGap: !0 }), children: "Set up an evening" }),
        ],
      }),
      form &&
        r.jsxs("section", {
          className: "card stack-tight",
          children: [
            r.jsx("h2", { className: "section-title", children: "New parents' evening" }),
            r.jsxs("div", { className: "roll-fields", children: [field("name", "Name", "text", { placeholder: "S1 and S2 parents' evening" }), field("date", "Date", "date"), field("start", "Starts", "time"), field("end", "Ends", "time"), field("slotMins", "Appointment length (minutes)", "number", { min: 3, max: 30 })] }),
            r.jsxs("label", {
              className: "field",
              children: [
                r.jsx("span", { className: "field-label", children: "Appointments" }),
                r.jsxs("select", { value: form.mode, onChange: (e) => setForm({ ...form, mode: e.target.value }), children: [r.jsx("option", { value: "either", children: "In person or online, parents choose" }), r.jsx("option", { value: "in person", children: "In person only" }), r.jsx("option", { value: "online", children: "Online only" })] }),
              ],
            }),
            r.jsx("div", { className: "check-grid", children: Ht.map((y) => r.jsxs("label", { className: "check", children: [r.jsx("input", { type: "checkbox", checked: form.years.includes(y), onChange: () => setForm({ ...form, years: form.years.includes(y) ? form.years.filter((z) => z !== y) : [...form.years, y] }) }), r.jsx("span", { children: y })] }, y)) }),
            r.jsxs("label", { className: "check", children: [r.jsx("input", { type: "checkbox", checked: form.moveGap, onChange: () => setForm({ ...form, moveGap: !form.moveGap }) }), r.jsx("span", { children: "Leave a slot between a family's appointments to move rooms" })] }),
            r.jsxs("span", { className: "pills", children: [r.jsx("button", { type: "button", className: "btn primary", onClick: create, children: "Set up" }), r.jsx("button", { type: "button", className: "btn ghost", onClick: () => setForm(null), children: "Cancel" })] }),
          ],
        }),
      ev &&
        r.jsxs(r.Fragment, {
          children: [
            r.jsxs("p", { children: [r.jsx("strong", { children: ev.name }), ` · ${evDate(ev)}, ${clock(ev.start)} to ${clock(ev.end)} · ${ev.slotMins}-minute slots · ${ev.years.join(", ")}`] }),
            r.jsxs("span", {
              className: "pills",
              children: [
                ev.status !== "open" && r.jsx("button", { type: "button", className: "btn primary", onClick: () => (evs.some((e) => e.status === "open" && e.id !== ev.id) ? toast("Close the evening that's already open first") : (setEv(ev.id, { status: "open" }), toast("Open. Parents can book in the portal."))), children: ev.status === "closed" ? "Reopen booking" : "Open for booking" }),
                ev.status === "open" && r.jsx(gl, { label: "Close booking", confirmLabel: "Yes, close it", onConfirm: () => (setEv(ev.id, { status: "closed" }), toast("Booking closed")) }),
                r.jsx("button", { type: "button", className: "btn", onClick: csv, children: "Download all appointments (CSV)" }),
              ],
            }),
            r.jsxs("div", {
              className: "tiles",
              children: [
                r.jsxs("div", { className: "tile tone-present", children: [r.jsx("span", { className: "tile-figure", children: bookings.length }), r.jsx("span", { className: "tile-label", children: "Appointments" })] }),
                r.jsxs("div", { className: "tile tone-info", children: [r.jsx("span", { className: "tile-figure", children: fams.size }), r.jsx("span", { className: "tile-label", children: `Of ${famsAll.size} families booked` })] }),
                r.jsxs("div", { className: "tile tone-none", children: [r.jsx("span", { className: "tile-figure", children: bookings.filter((b) => b.mode === "online").length }), r.jsx("span", { className: "tile-label", children: "Online" })] }),
              ],
            }),
            r.jsx("div", {
              className: "table-wrap",
              children: r.jsxs("table", {
                className: "table",
                children: [
                  r.jsx("thead", { children: r.jsxs("tr", { children: [r.jsx("th", { scope: "col", children: "Teacher" }), r.jsx("th", { scope: "col", className: "num", children: "Booked" }), r.jsx("th", { scope: "col", className: "num", children: "Free" }), r.jsx("th", { scope: "col", className: "hide-sm", children: "First and last" })] }) }),
                  r.jsx("tbody", {
                    children: teachers.map((t) => {
                      const mine = bookings.filter((b) => b.teacherId === t.id).sort((a, b) => a.time.localeCompare(b.time));
                      const free = evSlots(ev).filter((x) => !slotTaken(d, ev, t.id, x)).length;
                      return r.jsxs(
                        "tr",
                        {
                          children: [
                            r.jsx("td", { children: `${t.title} ${t.firstName} ${t.lastName}` }),
                            r.jsx("td", { className: "num mono", children: mine.length }),
                            r.jsx("td", { className: `num mono ${free === 0 ? "warn-text" : ""}`, children: free }),
                            r.jsx("td", { className: "hide-sm muted small-text", children: mine.length ? `${clock(mine[0].time)} to ${clock(mine.at(-1).time)}` : "" }),
                          ],
                        },
                        t.id,
                      );
                    }),
                  }),
                ],
              }),
            }),
            r.jsxs("section", {
              className: "card stack-tight",
              children: [
                r.jsx("h2", { className: "section-title", children: "Book for a family" }),
                r.jsx("p", { className: "muted small-text", children: "For parents who phone the office or can't use the portal. Choose any of their children." }),
                r.jsxs("select", {
                  value: pid,
                  "aria-label": "Pupil",
                  onChange: (e) => setPid(e.target.value),
                  children: [r.jsx("option", { value: "", children: "Choose a pupil" }), ...eligible.map((p) => r.jsx("option", { value: p.id, children: `${p.lastName}, ${p.firstName} (${p.year})` }, p.id))],
                }),
                pick && r.jsx(EveningBooker, { ev, kids: siblings, contactId: (d.parentLinks ?? []).find((l) => l.pupilId === pick.id)?.contactId ?? "", by: user.id }, pick.id),
              ],
            }),
          ],
        }),
    ],
  });
}

function eveningVisible(d, user) {
  if (canDo(d, user, "evenings")) return !0;
  const ev = openEvening(d);
  return !!ev && (d.sets ?? []).some((s) => ev.years.includes(s.year) && s.teacherIds[0] === user.id);
}
function EveningPage() {
  const { data: d, user, can } = ge();
  const ev = openEvening(d);
  const teaches = ev && (d.sets ?? []).some((s) => ev.years.includes(s.year) && s.teacherIds[0] === user.id);
  const admin = can("evenings");
  const tabs = [teaches && ["mine", "My schedule"], admin && ["manage", "Manage evenings"]].filter(Boolean);
  const [tab, setTab] = W.useState(tabs[0]?.[0] ?? "manage");
  const cur = tabs.some((t) => t[0] === tab) ? tab : tabs[0]?.[0];
  return r.jsxs("div", {
    className: "stack",
    children: [
      r.jsx(jt, {
        title: "Parents' evening",
        summary: ev
          ? `${ev.name}: ${evDate(ev)}, ${clock(ev.start)} to ${clock(ev.end)}. Parents book ${ev.slotMins}-minute appointments in the portal with the teachers who teach their child.`
          : "No evening is open for booking. The office sets one up and opens it.",
      }),
      tabs.length > 1 && r.jsx("div", { className: "seg-row", role: "group", "aria-label": "Parents' evening", children: tabs.map(([id, label]) => r.jsx("button", { type: "button", className: `btn ${cur === id ? "primary" : ""}`, onClick: () => setTab(id), children: label }, id)) }),
      cur === "mine" && r.jsx(MySchedule, { ev }),
      cur === "manage" && r.jsx(ManageEvenings, {}),
    ],
  });
}

/* ===== Guided tour (added November 2026) ===== */
const byName = (first, last) => (d) => d.staff.find((s) => s.firstName === first && s.lastName === last && s.status !== "left")?.id;
const TOUR = [
  { who: byName("Lorna", "Petrie"), role: "Ms Petrie, Office Manager", page: "overview", title: "One system for the school day", text: "This is the owner's view. Registers, families, lunches, reports and parents' evening all share one set of pupils, parents and staff, entered once." },
  { who: byName("Peter", "Ritchie"), role: "Mr Ritchie, teacher", page: "registers", title: "Taking a register", text: "Teachers see only what they need. Open a group, mark each pupil present, late or away, then save. Unexplained absences go straight to the office." },
  { who: byName("Peter", "Ritchie"), role: "Mr Ritchie, teacher", page: "writing", title: "Writing reports", text: "A whole class on one page. Scores are one tap each (1 is excellent), comments save as you type, and there's no line limit. Try Suggest a comment (AI): a starting point he can edit or ignore." },
  { who: byName("Peter", "Ritchie"), role: "Mr Ritchie, teacher", page: "evening", title: "His parents' evening", text: "Parents book with him through the portal, so his schedule fills itself. He can turn any free slot into a break." },
  { who: byName("Karen", "Mathieson"), role: "Mrs Mathieson, office", page: "portal", title: "What parents and pupils see", text: "Choose As a parent: today's attendance, lunch choices, reports, reporting an absence and booking parents' evening. Try Plan my evening for a family with more than one child." },
  { who: byName("Karen", "Mathieson"), role: "Mrs Mathieson, office", page: "office", title: "The office's day", text: "Unexplained absences to chase, and anything parents report through the portal waiting to be confirmed before it reaches the register." },
  { who: byName("Elaine", "Moir"), role: "Mrs Moir, Catering Manager", page: "kitchen", title: "The kitchen", text: "Kitchen staff see only this page. Portions per dish come from pupils' weekly choices, anyone marked away drops out, and dietary needs are listed for the day." },
  { who: byName("Gillian", "Carnegie"), role: "Matron", page: "pupils", title: "Restricted notes", text: "Open any pupil. Only Matron and welfare-trained staff see medical and pastoral notes. The office manager and IT can't, and changes are logged without the content." },
  { who: byName("Gary", "Low"), role: "Mr Low, IT", page: "access", title: "Who can do what", text: "IT keeps the permissions table, automatic sign-out and the retention rules. New staff sign in with their school Google account." },
  { who: byName("Lorna", "Petrie"), role: "Ms Petrie, Office Manager", page: "roll", title: "The school year", text: "Joiners, short stays and leavers, and the year-end rollover with a full preview. Nobody is deleted by accident. That's the tour." },
];
function TourPanel({ step: k, go, end, reset }) {
  const st = TOUR[k];
  const last = k === TOUR.length - 1;
  return r.jsxs("aside", {
    className: "tour",
    role: "dialog",
    "aria-label": "Guided tour",
    children: [
      r.jsxs("div", { className: "tour-top", children: [r.jsx("span", { className: "small-text muted", children: `Step ${k + 1} of ${TOUR.length} · signed in as ${st.role}` }), r.jsx("button", { type: "button", className: "btn small ghost", onClick: end, "aria-label": "End the tour", children: "End tour" })] }),
      r.jsx("strong", { className: "tour-title", children: st.title }),
      r.jsx("p", { className: "small-text", children: st.text }),
      r.jsx("div", { className: "tour-dots", "aria-hidden": "true", children: TOUR.map((_, j) => r.jsx("span", { className: j === k ? "on" : "" }, j)) }),
      r.jsxs("div", {
        className: "pills",
        children: [
          k > 0 && r.jsx("button", { type: "button", className: "btn small", onClick: () => go(k - 1), children: "Back" }),
          !last && r.jsx("button", { type: "button", className: "btn small primary", onClick: () => go(k + 1), children: "Next" }),
          last && r.jsx("button", { type: "button", className: "btn small primary", onClick: () => (reset(), end()), children: "Finish and reset the demo" }),
          last && r.jsx("button", { type: "button", className: "btn small", onClick: end, children: "Finish, keep changes" }),
        ],
      }),
    ],
  });
}

/* ===== Branding for printouts and the parent and pupil portal (added November 2026) ===== */
const DEFAULT_BRAND = {
  primary: "#030327",
  accent: "#bc0000",
  motto: "Steadfast and true",
  established: "1930",
  address: "Ballinstrath, Aberdeenshire",
  phone: "01632 960000",
  email: "office@ballinstrath.example",
  website: "ballinstrath.example",
  headName: "Mrs Fiona Lennox",
  headTitle: "Head",
  headNote: "",
  showHead: !0,
  crestData: "",
};
function brandOf(d) {
  return { ...DEFAULT_BRAND, ...(d.branding ?? {}) };
}
function addBranding(d) {
  return d.branding ? d : { ...d, branding: { ...DEFAULT_BRAND } };
}
const HEX = /^#[0-9a-f]{6}$/i;
function safeColour(c, fallback) {
  return HEX.test(c ?? "") ? c : fallback;
}
/* An invented crest: a shield with a chevron and three stars. Replaced by the school's own when uploaded. */
function crestSvg(b, size) {
  const p = safeColour(b.primary, DEFAULT_BRAND.primary),
    a = safeColour(b.accent, DEFAULT_BRAND.accent);
  const star = (x, y) => `<path d="M${x} ${y - 6}l1.8 3.9 4.2.4-3.2 2.8.9 4.2-3.7-2.2-3.7 2.2.9-4.2-3.2-2.8 4.2-.4z" fill="${a}"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 96" width="${size}" height="${Math.round(size * 1.2)}" role="img" aria-label="School crest"><path d="M6 6h68v42c0 24-17 38-34 44C23 86 6 72 6 48z" fill="#fff" stroke="${p}" stroke-width="4"/><path d="M12 64l28-24 28 24" fill="none" stroke="${p}" stroke-width="8" stroke-linejoin="round"/>${star(24, 24)}${star(56, 24)}${star(40, 76)}</svg>`;
}
function crestHtml(b, size) {
  return b.crestData && /^data:image\/(png|jpeg|webp);base64,/.test(b.crestData)
    ? `<img src="${b.crestData}" alt="School crest" style="width:${size}px;height:auto;display:block">`
    : crestSvg(b, size);
}
function Crest({ size = 40 }) {
  const { data: d } = ge();
  return r.jsx("span", { className: "brand-crest", dangerouslySetInnerHTML: { __html: crestHtml(brandOf(d), size) } });
}
function brandVars(b) {
  return { "--pb": safeColour(b.primary, DEFAULT_BRAND.primary), "--pa": safeColour(b.accent, DEFAULT_BRAND.accent) };
}
function greeting() {
  const h = new Date().getHours();
  return h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
}

/* The branded frame around the parent and pupil portal */
function PortalShell({ who, sub, children }) {
  const { data: d } = ge();
  const b = brandOf(d);
  return r.jsxs("div", {
    className: "portal-frame portal-brand",
    style: brandVars(b),
    children: [
      r.jsxs("header", {
        className: "pb-band",
        children: [
          r.jsx(Crest, { size: 40 }),
          r.jsxs("span", {
            className: "pb-name",
            children: [r.jsx("span", { className: "pb-school", children: d.school.name.replace(/ School$/, "") }), r.jsx("span", { className: "pb-motto", children: [b.established ? `Est. ${b.established}` : "", b.motto].filter(Boolean).join(" · ") })],
          }),
        ],
      }),
      r.jsxs("div", {
        className: "pb-body",
        children: [
          r.jsx("h3", { className: "pb-hello", children: `${greeting()}, ${who}` }),
          r.jsx("div", { className: "pb-rule", "aria-hidden": "true" }),
          sub && r.jsx("p", { className: "pb-sub", children: sub }),
          children,
        ],
      }),
      r.jsx("footer", { className: "pb-foot", children: [b.address, b.phone, b.email].filter(Boolean).join(" · ") }),
    ],
  });
}

/* Branded report pages: shared by the preview and the download */
function reportBrandCss(b) {
  const p = safeColour(b.primary, DEFAULT_BRAND.primary),
    a = safeColour(b.accent, DEFAULT_BRAND.accent);
  return `.rp{--pb:${p};--pa:${a}}`;
}
function reportHead(d, b, cy) {
  return `<header class="rp-head"><div class="rp-crest">${crestHtml(b, 54)}</div><div class="rp-id"><div class="rp-school">${esc(d.school.name)}</div><div class="rp-motto">${esc([b.established ? `Est. ${b.established}` : "", b.motto].filter(Boolean).join(" · "))}</div></div><div class="rp-cycle">${esc(cy.name)}</div></header>`;
}
function reportSignoff(d, b, p) {
  const tutor = staffShort(d, (d.reportTutors ?? {})[p.groupId]);
  const cols = [tutor && `<div><div class="rp-sig"></div><b>${esc(tutor)}</b><br>Registration tutor</div>`, b.showHead && b.headName && `<div><div class="rp-sig"></div><b>${esc(b.headName)}</b><br>${esc(b.headTitle || "Head")}</div>`].filter(Boolean).join("");
  return `${b.showHead && b.headNote ? `<p class="rp-headnote">${esc(b.headNote)}</p>` : ""}${cols ? `<div class="rp-signoff">${cols}</div>` : ""}<footer class="rp-foot">${esc([b.address, b.phone, b.email, b.website].filter(Boolean).join(" · "))}</footer>`;
}

function BrandingPage() {
  const { data: d, update, toast } = ge();
  W.useEffect(() => {
    if (document.getElementById("rp-css")) return;
    const el = document.createElement("style");
    el.id = "rp-css";
    el.textContent = PRINT_CSS;
    document.head.appendChild(el);
  }, []);
  const b = brandOf(d);
  const set = (k, v) => update((x) => ({ ...x, branding: { ...brandOf(x), [k]: v } }));
  const upload = (e) => {
    const f = e.target.files?.[0];
    e.target.value = "";
    if (!f) return;
    if (!/^image\/(png|jpeg|webp)$/.test(f.type)) return toast("Use a PNG, JPG or WebP image of the crest");
    if (f.size > 300 * 1024) return toast("That image is over 300 KB. Use a smaller version of the crest.");
    const rd = new FileReader();
    rd.onload = () => (set("crestData", String(rd.result)), toast("Crest updated"));
    rd.readAsDataURL(f);
  };
  const text = (k, label, ph) =>
    r.jsxs("label", { className: "field", children: [r.jsx("span", { className: "field-label", children: label }), r.jsx("input", { type: "text", value: b[k] ?? "", placeholder: ph ?? "", onChange: (e) => set(k, e.target.value) })] });
  const colour = (k, label) =>
    r.jsxs("label", {
      className: "field",
      children: [
        r.jsx("span", { className: "field-label", children: label }),
        r.jsxs("span", { className: "pills", children: [r.jsx("input", { type: "color", value: safeColour(b[k], DEFAULT_BRAND[k]), onChange: (e) => set(k, e.target.value), "aria-label": label }), r.jsx("input", { type: "text", className: "mono hex-input", value: b[k], onChange: (e) => set(k, e.target.value) })] }),
      ],
    });
  return r.jsxs("div", {
    className: "stack",
    children: [
      r.jsx(jt, { title: "Branding", summary: "How the school looks to families: the parent and pupil portal and printed reports. Staff screens stay as they are. Changes show straight away." }),
      r.jsxs("div", {
        className: "brand-layout",
        children: [
          r.jsxs("section", {
            className: "card stack-tight",
            children: [
              r.jsx("h2", { className: "section-title", children: "Crest and colours" }),
              r.jsxs("div", {
                className: "pills",
                children: [
                  r.jsx(Crest, { size: 56 }),
                  r.jsxs("label", { className: "btn small", children: ["Upload the school crest", r.jsx("input", { type: "file", accept: "image/png,image/jpeg,image/webp", onChange: upload, hidden: !0 })] }),
                  b.crestData && r.jsx("button", { type: "button", className: "btn small ghost", onClick: () => set("crestData", ""), children: "Use the sample crest" }),
                ],
              }),
              r.jsx("p", { className: "muted small-text", children: "PNG, JPG or WebP, under 300 KB. A version on a transparent or white background works best." }),
              r.jsxs("div", { className: "roll-fields", children: [colour("primary", "Main colour"), colour("accent", "Accent colour")] }),
              r.jsxs("div", { className: "roll-fields", children: [text("motto", "Motto"), text("established", "Founded", "1930")] }),
              r.jsx("h2", { className: "section-title", children: "Contact details" }),
              r.jsx("p", { className: "muted small-text", children: "Shown at the foot of the portal and every printed report." }),
              r.jsxs("div", { className: "roll-fields", children: [text("address", "Address"), text("phone", "Phone"), text("email", "Email"), text("website", "Website")] }),
              r.jsx("h2", { className: "section-title", children: "Reports" }),
              r.jsxs("label", { className: "check", children: [r.jsx("input", { type: "checkbox", checked: !!b.showHead, onChange: () => set("showHead", !b.showHead) }), r.jsx("span", { children: "Add the head's name at the end of every report" })] }),
              r.jsxs("div", { className: "roll-fields", children: [text("headName", "Head's name"), text("headTitle", "Title", "Head")] }),
              r.jsxs("label", {
                className: "field",
                children: [
                  r.jsx("span", { className: "field-label", children: "A short message from the head on every report (optional)" }),
                  r.jsx("textarea", { rows: 3, value: b.headNote ?? "", onChange: (e) => set("headNote", e.target.value) }),
                ],
              }),
              r.jsx("span", { children: r.jsx(gl, { label: "Reset branding", confirmLabel: "Yes, reset", onConfirm: () => (update((x) => ({ ...x, branding: { ...DEFAULT_BRAND } })), toast("Branding reset")) }) }),
            ],
          }),
          r.jsxs("div", {
            className: "stack-tight",
            children: [
              r.jsx("h2", { className: "section-title", children: "Portal" }),
              r.jsx(PortalShell, { who: "Mrs Fraser", sub: "This is how the top of the portal looks to parents.", children: r.jsx("div", { className: "portal-card", children: r.jsx("span", { className: "small-text", children: "Isla · S4 · Present today" }) }) }),
              r.jsx("h2", { className: "section-title", children: "Printed report" }),
              r.jsx("div", {
                className: "paper-wrap",
                children: r.jsx("div", {
                  className: "paper",
                  dangerouslySetInnerHTML: {
                    __html: `<style>${reportBrandCss(b)}</style><div class="rp">${reportHead(d, b, { name: "Winter report 2026" })}<h1>Isla Fraser</h1><p class="meta">S4 · Attendance since the start of term 98.6%</p><section><h2>English <small>Ms Lowson</small></h2><p class="scores"><span>Effort: <b>1</b> (Excellent)</span><span>Attainment: <b>2</b> (Above expectations)</span><span>Behaviour: <b>1</b> (Excellent)</span></p><p>Isla writes with real flair and has grown in confidence this term.</p></section>${reportSignoff(d, b, { groupId: "" })}</div>`,
                  },
                }),
              }),
            ],
          }),
        ],
      }),
    ],
  });
}

/* Shows the portal on its own, as a parent would see it */
function PortalFullScreen({ onClose: close, children }) {
  W.useEffect(() => {
    const k = (e) => e.key === "Escape" && close();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);
  return r.jsxs("div", {
    className: "portal-full",
    role: "dialog",
    "aria-label": "Portal, full screen",
    children: [r.jsx("button", { type: "button", className: "btn small portal-full-close", onClick: close, children: "Back to staff view" }), r.jsx("div", { className: "portal-full-inner", children })],
  });
}

/* ===== Pupil profiles and concerns (added December 2026) =====
   Every teacher can open a pupil's profile. Welfare-trained staff and Matron also see a
   restricted chronology of concerns and notes, and can share a single note with a tutor.
   Anyone who can open a profile can raise a welfare, behaviour or attendance concern; all
   concerns go to the welfare team. People who raise concerns see only their own. */
const PROFILE_ROLES = ["teacher", "office", "leader", "boarding", "welfare", "admin"];
function canProfile(user) {
  return !!user && user.roles.some((rl) => PROFILE_ROLES.includes(rl));
}
const CONCERN_KINDS = [
  ["welfare", "Welfare"],
  ["behaviour", "Behaviour"],
  ["attendance", "Attendance"],
];
const CONCERN_STATUS = { open: ["New", "bad"], acknowledged: ["Being looked at", "warn"], closed: ["Closed", "neutral"] };
const nowStamp = () => new Date().toISOString().slice(0, 19);
function tutorOf(d, p) {
  return (d.reportTutors ?? {})[p.groupId] || "";
}
function whenText(at) {
  return at ? `${fmtDay(at.slice(0, 10))} at ${at.slice(11, 16)}` : "";
}
/* Sample concerns, notes and staff information so the demo has something to show */
function addConcerns(d) {
  if (d.concernsSeeded) return d;
  const daysAgo = (n, t) => {
    const x = new Date();
    x.setDate(x.getDate() - n);
    return `${Ve(x)}T${t}:00`;
  };
  const has = (id) => d.staff.some((s) => s.id === id);
  const who = (id, fallback) => (has(id) ? id : fallback);
  const senior = [...d.pupils].filter((p) => Ht.includes(p.year)).sort((a, b) => a.id.localeCompare(b.id));
  const pick = (k) => senior[k % Math.max(1, senior.length)];
  const welfareLead = who("gillian-carnegie", d.staff[0]?.id);
  const entries = [];
  const add = (e) => entries.push({ id: `wc${entries.length + 1}`, sharedWith: [], history: [], ...e });
  const a = pick(7),
    b = pick(19),
    c = pick(33),
    e = pick(51);
  if (a) {
    add({ pupilId: a.id, kind: "concern", category: "welfare", urgent: !1, status: "open", at: daysAgo(1, "11:20"), by: who("craig-milne", welfareLead), text: `${a.firstName} seemed withdrawn in Maths and said they hadn't had breakfast for a few days. Didn't want to talk about why.`, action: "Gave a snack from the department cupboard and said they could come and talk to me any time." });
  }
  if (b) {
    add({ pupilId: b.id, kind: "concern", category: "behaviour", urgent: !1, status: "acknowledged", at: daysAgo(6, "14:05"), by: who("kirsty-lowson", welfareLead), text: `Repeated disruption in English this week. ${b.firstName} refused to move seat when asked and left the room without permission.`, action: "Spoke to them after the lesson.", history: [{ at: daysAgo(5, "09:10"), by: welfareLead, what: "Marked as being looked at" }] });
  }
  if (c) {
    add({ pupilId: c.id, kind: "concern", category: "attendance", urgent: !1, status: "open", at: daysAgo(2, "09:40"), by: who("karen-mathieson", welfareLead), text: `Third Monday absence this half term, each reported as illness by phone.`, action: "" });
  }
  if (e) {
    const tutor = tutorOf(d, e);
    add({
      pupilId: e.id,
      kind: "note",
      category: "welfare",
      urgent: !1,
      status: "closed",
      at: daysAgo(5, "16:30"),
      by: welfareLead,
      text: `Met ${e.firstName} after a concern was raised. The family is going through a difficult time at home. Weekly check-ins with Matron agreed; ${e.firstName} knows where to come.`,
      action: "",
      sharedWith: tutor ? [{ staffId: tutor, at: daysAgo(5, "16:45"), by: welfareLead }] : [],
    });
  }
  const ALERTS = [
    "Asthma: blue inhaler in blazer pocket, spare in the medical room.",
    "Nut allergy: EpiPen in bag and in the medical room. Check food in cookery and on trips.",
    "Dyslexia: give printed copies of board notes. 25% extra time in tests.",
    "Hearing loss in left ear: seat near the front, and face the class when speaking.",
    "Type 1 diabetes: may need to test blood sugar or eat in lessons. Never send out alone if unwell.",
    "ADHD: short instructions one at a time. A movement break helps.",
  ];
  const sorted = [...d.pupils].sort((x, y) => x.id.localeCompare(y.id));
  const alertFor = {};
  sorted.forEach((p, k) => {
    if (k % 17 === 3) alertFor[p.id] = ALERTS[(k / 17) % ALERTS.length | 0];
  });
  return {
    ...d,
    concernsSeeded: !0,
    welfareEntries: [...(d.welfareEntries ?? []), ...entries],
    pupils: d.pupils.map((p) => (alertFor[p.id] && !p.staffAlerts ? { ...p, staffAlerts: alertFor[p.id] } : p)),
  };
}
function changeEntry(update, id, fn) {
  update((x) => ({ ...x, welfareEntries: (x.welfareEntries ?? []).map((e) => (e.id === id ? fn(e) : e)) }));
}

function ConcernForm({ pupil: p, onClose: close }) {
  const { update, user, toast } = ge();
  const [kind, setKind] = W.useState("welfare");
  const [text, setText] = W.useState("");
  const [action, setAction] = W.useState("");
  const [urgent, setUrgent] = W.useState(!1);
  const [err, setErr] = W.useState("");
  const send = () => {
    if (!text.trim()) return setErr("Describe what you saw or heard.");
    update((x) => ({
      ...x,
      welfareEntries: [
        ...(x.welfareEntries ?? []),
        { id: `wc${Date.now()}`, pupilId: p.id, kind: "concern", category: kind, urgent, status: "open", at: nowStamp(), by: user.id, text: text.trim(), action: action.trim(), sharedWith: [], history: [] },
      ],
    }));
    toast(urgent ? "Sent to the welfare team as urgent. Now tell the Child Protection Coordinator in person." : "Sent to the welfare team");
    close();
  };
  return r.jsxs(Qt, {
    title: `Raise a concern: ${ae(p)}`,
    onClose: close,
    footer: r.jsxs(r.Fragment, {
      children: [
        r.jsx("span", { className: "spacer" }),
        r.jsx("button", { type: "button", className: "btn ghost", onClick: close, children: "Cancel" }),
        r.jsx("button", { type: "button", className: urgent ? "btn danger" : "btn primary", onClick: send, children: "Send to the welfare team" }),
      ],
    }),
    children: [
      r.jsx("p", { className: "muted small-text", children: "This goes to the welfare-trained staff. Only they can read it. You can't change it once it's sent, so add anything new as a fresh concern." }),
      r.jsxs("div", {
        className: "field",
        children: [
          r.jsx("span", { className: "field-label", children: "What kind of concern?" }),
          r.jsx("div", {
            className: "segmented concern-kinds",
            role: "group",
            "aria-label": "Kind of concern",
            children: CONCERN_KINDS.map(([k, l]) => r.jsx("button", { type: "button", className: kind === k ? "seg active" : "seg", "aria-pressed": kind === k, onClick: () => setKind(k), children: l }, k)),
          }),
        ],
      }),
      r.jsxs("label", {
        className: "field",
        children: [
          r.jsx("span", { className: "field-label", children: "What did you see or hear?" }),
          r.jsx("textarea", { id: "concern-text", rows: 5, value: text, placeholder: "Facts, in your own words. If the pupil told you something, write down what they said.", onChange: (e) => setText(e.target.value) }),
        ],
      }),
      r.jsxs("label", {
        className: "field",
        children: [
          r.jsx("span", { className: "field-label", children: "What have you done so far? (optional)" }),
          r.jsx("textarea", { id: "concern-action", rows: 2, value: action, onChange: (e) => setAction(e.target.value) }),
        ],
      }),
      r.jsxs("label", {
        className: "check urgent-check",
        children: [
          r.jsx("input", { id: "concern-urgent", type: "checkbox", checked: urgent, onChange: (e) => setUrgent(e.target.checked) }),
          r.jsxs("span", { children: [r.jsx("strong", { children: "Urgent: " }), "a child may be at risk of harm. Send this, then tell the Child Protection Coordinator in person straight away."] }),
        ],
      }),
      err && r.jsx("p", { className: "error", role: "alert", children: err }),
    ],
  });
}

function EntryCard({ e, pupil: p, restricted }) {
  const { data: d, update, user, toast } = ge();
  const [sharing, setSharing] = W.useState(!1);
  const [to, setTo] = W.useState(() => tutorOf(d, p));
  const [closing, setClosing] = W.useState(!1);
  const [outcome, setOutcome] = W.useState("");
  const teachers = activeStaff(d)
    .filter((s) => s.id !== user.id && s.roles.some((rl) => ["teacher", "boarding", "leader"].includes(rl)))
    .sort((a, b) => a.lastName.localeCompare(b.lastName));
  const kindLabel = (CONCERN_KINDS.find((k) => k[0] === e.category) ?? ["", "Welfare"])[1];
  const [statusText, tone] = e.kind === "concern" ? CONCERN_STATUS[e.status] ?? CONCERN_STATUS.open : ["Note", "neutral"];
  const share = () => {
    if (!to) return;
    if (e.sharedWith.some((x) => x.staffId === to)) return toast(`Already shared with ${staffShort(d, to)}`);
    changeEntry(update, e.id, (x) => ({ ...x, sharedWith: [...x.sharedWith, { staffId: to, at: nowStamp(), by: user.id }], history: [...(x.history ?? []), { at: nowStamp(), by: user.id, what: `Shared with ${staffShort(d, to)}` }] }));
    toast(`Shared with ${staffShort(d, to)}. Only this note, nothing else.`);
    setSharing(!1);
  };
  const setStatus = (status, what, extra = {}) => changeEntry(update, e.id, (x) => ({ ...x, status, ...extra, history: [...(x.history ?? []), { at: nowStamp(), by: user.id, what }] }));
  return r.jsxs("li", {
    className: `entry ${e.urgent ? "urgent" : ""} ${e.kind}`,
    children: [
      r.jsxs("div", {
        className: "entry-head",
        children: [
          r.jsx("span", { className: `pill ${e.kind === "note" ? "neutral" : "event"}`, children: e.kind === "note" ? `${kindLabel} note` : `${kindLabel} concern` }),
          e.urgent && r.jsx("span", { className: "pill bad", children: "Urgent" }),
          e.kind === "concern" && r.jsx("span", { className: `pill ${tone}`, children: statusText }),
          r.jsx("span", { className: "muted small-text entry-when", children: `${staffShort(d, e.by) || "Unknown"} · ${whenText(e.at)}` }),
        ],
      }),
      r.jsx("p", { className: "entry-text", children: e.text }),
      e.action && r.jsxs("p", { className: "small-text", children: [r.jsx("strong", { children: "Done so far: " }), e.action] }),
      e.outcome && r.jsxs("p", { className: "small-text", children: [r.jsx("strong", { children: "Outcome: " }), e.outcome] }),
      restricted &&
        (e.sharedWith.length > 0 || (e.history ?? []).length > 0) &&
        r.jsx("ul", {
          className: "entry-log",
          children: [
            ...e.sharedWith.map((x) => r.jsx("li", { children: `Shared with ${staffShort(d, x.staffId)} by ${staffShort(d, x.by)}, ${whenText(x.at)}` }, `s${x.staffId}`)),
            ...(e.history ?? []).filter((h) => !/^Shared with/.test(h.what)).map((h, k) => r.jsx("li", { children: `${h.what} by ${staffShort(d, h.by)}, ${whenText(h.at)}` }, `h${k}`)),
          ],
        }),
      restricted &&
        r.jsxs("div", {
          className: "entry-actions",
          children: [
            e.kind === "concern" && e.status === "open" && r.jsx("button", { type: "button", className: "btn small", onClick: () => (setStatus("acknowledged", "Marked as being looked at"), toast("Marked as being looked at")), children: "Mark as being looked at" }),
            e.kind === "concern" && e.status !== "closed" && !closing && r.jsx("button", { type: "button", className: "btn small", onClick: () => setClosing(!0), children: "Close with an outcome" }),
            !sharing && r.jsx("button", { type: "button", className: "btn small ghost", onClick: () => setSharing(!0), children: "Share with a teacher" }),
          ],
        }),
      closing &&
        r.jsxs("div", {
          className: "call-form",
          children: [
            r.jsxs("label", { className: "field", children: [r.jsx("span", { className: "field-label", children: "Outcome" }), r.jsx("textarea", { rows: 2, value: outcome, placeholder: "What was decided or done", onChange: (ev) => setOutcome(ev.target.value) })] }),
            r.jsxs("span", {
              className: "pills",
              children: [
                r.jsx("button", { type: "button", className: "btn small primary", disabled: !outcome.trim(), onClick: () => (setStatus("closed", "Closed", { outcome: outcome.trim() }), setClosing(!1), toast("Concern closed")), children: "Close concern" }),
                r.jsx("button", { type: "button", className: "btn small ghost", onClick: () => setClosing(!1), children: "Cancel" }),
              ],
            }),
          ],
        }),
      sharing &&
        r.jsxs("div", {
          className: "call-form",
          children: [
            r.jsxs("label", {
              className: "field",
              children: [
                r.jsx("span", { className: "field-label", children: "Share this note with" }),
                r.jsxs("select", {
                  value: to,
                  onChange: (ev) => setTo(ev.target.value),
                  children: [r.jsx("option", { value: "", children: "Choose a teacher" }), ...teachers.map((s) => r.jsx("option", { value: s.id, children: `${s.title} ${s.firstName} ${s.lastName}${s.id === tutorOf(d, p) ? " (tutor)" : ""}` }, s.id))],
                }),
              ],
            }),
            r.jsx("p", { className: "muted small-text", children: "They see this one note on the pupil's profile, and nothing else from the restricted section. The share is recorded." }),
            r.jsxs("span", {
              className: "pills",
              children: [
                r.jsx("button", { type: "button", className: "btn small primary", disabled: !to, onClick: share, children: "Share" }),
                r.jsx("button", { type: "button", className: "btn small ghost", onClick: () => setSharing(!1), children: "Cancel" }),
              ],
            }),
          ],
        }),
    ],
  });
}

function NoteForm({ pupil: p }) {
  const { update, user, toast } = ge();
  const [text, setText] = W.useState("");
  const [cat, setCat] = W.useState("welfare");
  const add = () => {
    if (!text.trim()) return;
    update((x) => ({
      ...x,
      welfareEntries: [...(x.welfareEntries ?? []), { id: `wn${Date.now()}`, pupilId: p.id, kind: "note", category: cat, urgent: !1, status: "closed", at: nowStamp(), by: user.id, text: text.trim(), action: "", sharedWith: [], history: [] }],
    }));
    setText("");
    toast("Note added to the chronology");
  };
  return r.jsxs("div", {
    className: "call-form",
    children: [
      r.jsxs("label", {
        className: "field",
        children: [r.jsx("span", { className: "field-label", children: "Add a note to the chronology" }), r.jsx("textarea", { id: "welfare-note", rows: 3, value: text, placeholder: "For example: spoke to mum by phone; agreed weekly check-ins", onChange: (e) => setText(e.target.value) })],
      }),
      r.jsxs("span", {
        className: "pills",
        children: [
          r.jsx("select", { "aria-label": "Kind of note", value: cat, onChange: (e) => setCat(e.target.value), className: "note-kind", children: CONCERN_KINDS.map(([k, l]) => r.jsx("option", { value: k, children: l }, k)) }),
          r.jsx("button", { type: "button", className: "btn small primary", disabled: !text.trim(), onClick: add, children: "Add note" }),
        ],
      }),
    ],
  });
}

function StaffAlerts({ pupil: p }) {
  const { data: d, update, can, user, toast } = ge();
  const [editing, setEditing] = W.useState(!1);
  const [text, setText] = W.useState("");
  const live = d.pupils.find((x) => x.id === p.id) ?? p;
  const editable = can("editPupils") || can("welfare");
  const save = () => {
    update((x) => ({
      ...x,
      pupils: x.pupils.map((q) => (q.id === p.id ? { ...q, staffAlerts: text.trim() } : q)),
      peopleLog: [...(x.peopleLog ?? []), { at: nowStamp(), by: user.id, pupilId: p.id, field: "Information for all staff", from: "", to: "Changed" }],
    }));
    setEditing(!1);
    toast("Saved. Every teacher now sees this.");
  };
  if (!live.staffAlerts && !live.diet && !editable) return null;
  return r.jsxs("section", {
    className: `card staff-alerts ${live.staffAlerts ? "has-alert" : ""}`,
    children: [
      r.jsxs("div", {
        className: "card-head",
        children: [
          r.jsx("h2", { className: "section-title", children: "Information for all staff" }),
          editable && !editing && r.jsx("button", { type: "button", className: "btn small ghost", onClick: () => (setText(live.staffAlerts ?? ""), setEditing(!0)), children: live.staffAlerts ? "Edit" : "Add" }),
        ],
      }),
      editing
        ? r.jsxs(r.Fragment, {
            children: [
              r.jsx("textarea", { rows: 3, value: text, "aria-label": "Information for all staff", placeholder: "Medical needs, allergies and classroom strategies every teacher should know. Keep private matters in the restricted notes.", onChange: (e) => setText(e.target.value) }),
              r.jsxs("span", {
                className: "pills",
                children: [
                  r.jsx("button", { type: "button", className: "btn small primary", onClick: save, children: "Save" }),
                  r.jsx("button", { type: "button", className: "btn small ghost", onClick: () => setEditing(!1), children: "Cancel" }),
                ],
              }),
            ],
          })
        : r.jsxs(r.Fragment, {
            children: [
              live.staffAlerts ? r.jsx("p", { className: "alert-text", children: live.staffAlerts }) : r.jsx("p", { className: "muted", children: "Nothing recorded." }),
              live.diet && r.jsxs("p", { className: "small-text", children: [r.jsx("strong", { children: "Dietary requirements: " }), live.diet] }),
            ],
          }),
    ],
  });
}

function PupilProfile({ pupilId, onBack }) {
  const { data: d, user, can } = ge();
  const [raising, setRaising] = W.useState(!1);
  const [editing, setEditing] = W.useState(!1);
  const p = allPupilsOf(d).find((x) => x.id === pupilId);
  if (!p) return r.jsxs("div", { className: "stack", children: [r.jsx("button", { type: "button", className: "btn ghost small back", onClick: onBack, children: "← Back" }), r.jsx("p", { className: "empty-note", children: "That pupil is no longer on the roll." })] });
  const restricted = can("welfare");
  const day = Je(new Date());
  const g = d.groups.find((x) => x.id === p.groupId);
  const tutor = tutorOf(d, p);
  const marks = todayMarks(d, p);
  const events = hm(d, p.id, day);
  const journeyId = _t(d, p, day).id;
  const journey = d.transport.find((t) => t.id === journeyId)?.label ?? "Not set";
  const att = attendancePct(d, p.id);
  const recent = Object.values(d.marks ?? {})
    .filter((m) => m.pupilId === p.id && m.value !== "present")
    .sort((a, b) => (b.date + b.session).localeCompare(a.date + a.session))
    .slice(0, 6);
  const sets = (d.sets ?? []).filter((s) => setPupils(d, s).some((x) => x.id === p.id)).sort(setOrder);
  const entries = (d.welfareEntries ?? []).filter((e) => e.pupilId === p.id).sort((a, b) => b.at.localeCompare(a.at));
  const sharedWithMe = entries.filter((e) => e.sharedWith.some((x) => x.staffId === user.id));
  const mine = entries.filter((e) => e.kind === "concern" && e.by === user.id);
  const openCount = entries.filter((e) => e.kind === "concern" && e.status !== "closed").length;
  const boarding = p.boarding && p.boarding !== "none" ? { full: "Full-time boarder", weekly: "Weekly boarder", flexi: "Flexi boarder" }[p.boarding] : "Day pupil";
  return r.jsxs("div", {
    className: "stack profile-page",
    children: [
      r.jsx("button", { type: "button", className: "btn ghost small back", onClick: onBack, children: "← Back" }),
      r.jsxs("div", {
        className: "profile-hero",
        children: [
          r.jsx(rt, { name: ae(p), large: !0 }),
          r.jsxs("div", {
            className: "profile-hero-text",
            children: [
              r.jsx("h1", { children: ae(p) }),
              r.jsx("p", { className: "lede", children: [p.year, g && g.name !== p.year ? g.name : null, tutor ? `Tutor: ${staffShort(d, tutor)}` : null, boarding].filter(Boolean).join(" · ") }),
            ],
          }),
          r.jsxs("div", {
            className: "profile-actions",
            children: [
              r.jsx("button", { type: "button", className: "btn primary", onClick: () => setRaising(!0), children: "Raise a concern" }),
              can("editPupils") && r.jsx("button", { type: "button", className: "btn", onClick: () => setEditing(!0), children: "Edit details" }),
            ],
          }),
        ],
      }),
      r.jsx(StaffAlerts, { pupil: p }),
      sharedWithMe.length > 0 &&
        r.jsxs("section", {
          className: "card shared-card",
          children: [
            r.jsx("h2", { className: "section-title", children: "Shared with you by the welfare team" }),
            r.jsx("p", { className: "muted small-text", children: "Shared because you need to know. Please don't pass it on." }),
            r.jsx("ul", { className: "entry-list", children: sharedWithMe.map((e) => r.jsx(EntryCard, { e, pupil: p, restricted: !1 }, e.id)) }),
          ],
        }),
      r.jsxs("div", {
        className: "grid-2",
        children: [
          r.jsxs("section", {
            className: "card",
            children: [
              r.jsx("h2", { className: "section-title", children: "Today" }),
              r.jsx("dl", { className: "week", children: marks.map(([s, label]) => r.jsxs("div", { children: [r.jsx("dt", { children: s === "am" ? "Morning" : "Afternoon" }), r.jsx("dd", { children: label })] }, s)) }),
              events.length > 0 && r.jsx("span", { className: "pills", children: events.map((ev) => r.jsx("span", { className: `pill event ${ev.offSite ? "off-site" : ""}`, children: gm(ev) }, ev.id)) }),
              r.jsxs("p", { className: "small-text", children: [r.jsx("strong", { children: "Home today: " }), journey] }),
            ],
          }),
          r.jsxs("section", {
            className: "card",
            children: [
              r.jsxs("div", { className: "card-head", children: [r.jsx("h2", { className: "section-title", children: "Attendance this term" }), r.jsx("span", { className: `figure ${att != null && att < 90 ? "low-figure" : ""}`, children: att != null ? `${att}%` : "–" })] }),
              recent.length
                ? r.jsx("ul", { className: "mini-list", children: recent.map((m) => r.jsxs("li", { children: [r.jsx("span", { children: `${fmtDay(m.date)}, ${m.session === "am" ? "morning" : "afternoon"}` }), r.jsx("span", { className: "muted", children: rr(d, m) })] }, `${m.date}${m.session}`)) })
                : r.jsx("p", { className: "muted small-text", children: "No absences or lates recorded recently." }),
            ],
          }),
        ],
      }),
      r.jsxs("div", {
        className: "grid-2",
        children: [
          r.jsxs("section", {
            className: "card",
            children: [
              r.jsx("h2", { className: "section-title", children: "Classes and teachers" }),
              sets.length
                ? r.jsx("ul", { className: "mini-list", children: sets.map((s) => r.jsxs("li", { children: [r.jsx("span", { children: s.name.replace(`${s.year} `, "") }), r.jsx("span", { className: "muted", children: setTeachers(d, s) })] }, s.id)) })
                : r.jsx("p", { className: "muted small-text", children: "Taught by the class teacher." }),
            ],
          }),
          r.jsx("section", { className: "card", children: r.jsx(PupilPeople, { pupil: p }) }),
        ],
      }),
      !restricted &&
        mine.length > 0 &&
        r.jsxs("section", {
          className: "card",
          children: [
            r.jsx("h2", { className: "section-title", children: "Concerns you've raised" }),
            r.jsx("ul", { className: "mini-list", children: mine.map((e) => r.jsxs("li", { children: [r.jsx("span", { children: `${(CONCERN_KINDS.find((k) => k[0] === e.category) ?? ["", ""])[1]}, ${whenText(e.at)}` }), r.jsx("span", { className: "muted", children: CONCERN_STATUS[e.status]?.[0] })] }, e.id)) }),
            r.jsx("p", { className: "muted small-text", children: "The welfare team has these. You see only the ones you raised." }),
          ],
        }),
      restricted &&
        r.jsxs("section", {
          className: "card restricted-card",
          children: [
            r.jsxs("div", {
              className: "card-head",
              children: [r.jsx("h2", { className: "section-title", children: "Welfare (restricted)" }), openCount > 0 && r.jsx("span", { className: "pill bad", children: `${openCount} open concern${openCount === 1 ? "" : "s"}` })],
            }),
            r.jsx("p", { className: "muted small-text", children: "Only welfare-trained staff and Matron see this section. Every share and change is recorded." }),
            r.jsx(WelfareView, { pupil: p }),
            r.jsx("h3", { className: "sub-title", children: "Chronology" }),
            entries.length ? r.jsx("ul", { className: "entry-list", children: entries.map((e) => r.jsx(EntryCard, { e, pupil: p, restricted: !0 }, e.id)) }) : r.jsx("p", { className: "muted", children: "No concerns or notes yet." }),
            r.jsx(NoteForm, { pupil: p }),
          ],
        }),
      raising && r.jsx(ConcernForm, { pupil: p, onClose: () => setRaising(!1) }),
      editing && r.jsx(nd, { pupil: p, onClose: () => setEditing(!1) }),
    ],
  });
}

function ConcernsPage() {
  const { data: d, openProfile } = ge();
  const [showClosed, setShowClosed] = W.useState(!1);
  const all = (d.welfareEntries ?? []).filter((e) => e.kind === "concern");
  const pupil = (id) => allPupilsOf(d).find((p) => p.id === id);
  const live = all
    .filter((e) => e.status !== "closed")
    .sort((a, b) => Number(b.urgent) - Number(a.urgent) || (a.status === "open" ? -1 : 1) - (b.status === "open" ? -1 : 1) || b.at.localeCompare(a.at));
  const closed = all.filter((e) => e.status === "closed").sort((a, b) => b.at.localeCompare(a.at));
  const count = (f) => live.filter(f).length;
  const row = (e) => {
    const p = pupil(e.pupilId);
    return r.jsx(
      "li",
      {
        children: r.jsxs("button", {
          type: "button",
          className: `follow-row ${e.urgent && e.status !== "closed" ? "escalate" : ""}`,
          onClick: () => p && openProfile(p.id),
          children: [
            r.jsx(rt, { name: p ? ae(p) : "?", small: !0 }),
            r.jsxs("span", {
              className: "follow-main",
              children: [
                r.jsxs("span", { className: "strong", children: [p ? ae(p) : "Removed pupil", " ", r.jsx("span", { className: "muted mono", children: p?.year })] }),
                r.jsx("span", { className: "small-text muted concern-snippet", children: e.text }),
                r.jsx("span", { className: "small-text muted", children: `${(CONCERN_KINDS.find((k) => k[0] === e.category) ?? ["", ""])[1]} · raised by ${staffShort(d, e.by)} · ${whenText(e.at)}` }),
              ],
            }),
            e.urgent && e.status !== "closed" && r.jsx("span", { className: "pill bad", children: "Urgent" }),
            r.jsx("span", { className: `pill ${CONCERN_STATUS[e.status][1]}`, children: CONCERN_STATUS[e.status][0] }),
          ],
        }),
      },
      e.id,
    );
  };
  return r.jsxs("div", {
    className: "stack",
    children: [
      r.jsx(jt, { title: "Concerns", summary: "Welfare, behaviour and attendance concerns raised by staff. Open one to read the pupil's chronology, share a note or close it with an outcome." }),
      r.jsxs("div", {
        className: "tiles",
        children: [
          r.jsxs("div", { className: `tile tone-unexplained ${count((e) => e.urgent) ? "alert" : ""}`, children: [r.jsx("span", { className: "tile-figure", children: count((e) => e.urgent) }), r.jsx("span", { className: "tile-label", children: "Urgent" })] }),
          r.jsxs("div", { className: "tile tone-late", children: [r.jsx("span", { className: "tile-figure", children: count((e) => e.status === "open") }), r.jsx("span", { className: "tile-label", children: "New" })] }),
          r.jsxs("div", { className: "tile tone-authorised", children: [r.jsx("span", { className: "tile-figure", children: count((e) => e.status === "acknowledged") }), r.jsx("span", { className: "tile-label", children: "Being looked at" })] }),
          ...CONCERN_KINDS.map(([k, l]) => r.jsxs("div", { className: "tile tone-none", children: [r.jsx("span", { className: "tile-figure", children: count((e) => e.category === k) }), r.jsx("span", { className: "tile-label", children: `${l}, still open` })] }, k)),
        ],
      }),
      r.jsxs("section", {
        className: "card",
        children: [
          r.jsx("h2", { className: "section-title", children: `Still open (${live.length})` }),
          live.length ? r.jsx("ul", { className: "follow-list", children: live.map(row) }) : r.jsx("p", { className: "empty-note", children: "Nothing open. Every concern has an outcome." }),
        ],
      }),
      closed.length > 0 &&
        r.jsxs("section", {
          className: "card",
          children: [
            r.jsxs("div", { className: "card-head", children: [r.jsx("h2", { className: "section-title", children: `Closed (${closed.length})` }), r.jsx("button", { type: "button", className: "btn small ghost", onClick: () => setShowClosed(!showClosed), children: showClosed ? "Hide" : "Show" })] }),
            showClosed && r.jsx("ul", { className: "follow-list", children: closed.slice(0, 30).map(row) }),
          ],
        }),
    ],
  });
}

/* A pupil's name that opens their profile, for anyone who may see profiles */
function ProfileName({ pupil: p, className, children }) {
  const { user, openProfile } = ge();
  return canProfile(user)
    ? r.jsx("button", { type: "button", className: `${className} profile-link`, title: `Open ${ae(p)}'s profile`, onClick: () => openProfile(p.id), children })
    : r.jsx("span", { className, children });
}
/* "Find a pupil" in the side menu: opens their profile */
function PupilFinder() {
  const { data: d, openProfile } = ge();
  const [q, setQ] = W.useState("");
  const t = q.trim().toLowerCase();
  const hits = t ? d.pupils.filter((p) => ae(p).toLowerCase().includes(t) || `${p.lastName} ${p.firstName}`.toLowerCase().includes(t)).sort(byPupilName).slice(0, 6) : [];
  return r.jsxs("div", {
    className: "finder",
    children: [
      r.jsx("input", { type: "search", id: "find-pupil", "aria-label": "Find a pupil", placeholder: "Find a pupil", value: q, autoComplete: "off", onChange: (e) => setQ(e.target.value) }),
      hits.length > 0 &&
        r.jsx("ul", {
          className: "finder-list",
          children: hits.map((p) => r.jsx("li", { children: r.jsxs("button", { type: "button", onClick: () => (openProfile(p.id), setQ("")), children: [r.jsx("span", { children: ae(p) }), r.jsx("span", { className: "muted mono", children: p.year })] }) }, p.id)),
        }),
      t && !hits.length && r.jsx("p", { className: "muted small-text finder-none", children: "No pupil by that name." }),
    ],
  });
}

const Rd = W.createContext(null);
function ge() {
  const i = W.useContext(Rd);
  if (!i) throw new Error("useApp must be used inside the app");
  return i;
}
const Pa = "school-register-poc:user",
  Ra = [
    { id: "overview", label: "Overview", needs: null },
    { id: "registers", label: "Registers", needs: null },
    { id: "writing", label: "Report writing", needs: "writing" },
    { id: "evening", label: "Parents' evening", needs: "evening" },
    { id: "office", label: "Attendance", needs: "office" },
    { id: "day-sheet", label: "Day sheet", needs: "daySheet" },
    { id: "castle", label: "Castle", needs: "boarding" },
    { id: "kitchen", label: "Kitchen", needs: "kitchen" },
    { id: "fire", label: "Fire roll call", needs: null },
    { id: "reports", label: "Reports", needs: "office" },
    { id: "pupils", label: "Pupils", needs: null },
    { id: "families", label: "Families", needs: "office" },
    { id: "roll", label: "Roll", needs: "office" },
    { id: "groups", label: "Groups", needs: null },
    { id: "sets", label: "Sets", needs: null },
    { id: "staff", label: "Staff", needs: null },
    { id: "school-setup", label: "Setup", needs: "setup" },
    { id: "data", label: "Data", needs: "importData" },
    { id: "portal", label: "Portal", needs: "office" },
    { id: "access", label: "Access", needs: "setup" },
    { id: "branding", label: "Branding", needs: "branding" },
    { id: "concerns", label: "Concerns", needs: "welfare" },
  ];
/* ===== Side menu (added December 2026) =====
   Pages grouped by what people are doing. A group with nothing the person can use is hidden. */
const MENU_GROUPS = [
  { heading: null, items: ["overview"] },
  { heading: "Today", items: ["registers", "office", "day-sheet", "kitchen"] },
  { heading: "Teaching", items: ["writing", "evening", "sets"] },
  { heading: "Boarding and safety", items: ["castle", "fire"] },
  { heading: null, items: ["reports"] },
  { heading: "People", items: ["concerns", "pupils", "families", "roll", "groups", "staff"] },
  { heading: "School settings", items: ["school-setup", "access", "branding", "portal", "data"] },
];
function SideBrand({ name }) {
  return r.jsxs("a", {
    className: "side-brand",
    href: "#overview",
    children: [
      r.jsx("span", { className: "crest", "aria-hidden": "true", children: name[0] }),
      r.jsxs("span", {
        className: "brand-text",
        children: [
          r.jsx("span", { className: "brand-name", children: name }),
          r.jsx("span", { className: "brand-sub", children: "Registers" }),
        ],
      }),
    ],
  });
}
/* Which menu groups are open, remembered on this device. A group not yet set opens
   only when it holds the current page. */
const MENU_OPEN_KEY = "ballinstrath:menu-groups";
function readMenuOpen() {
  try {
    return JSON.parse(localStorage.getItem(MENU_OPEN_KEY) || "{}") || {};
  } catch {
    return {};
  }
}
function SideNav({ pages, current, user, onSwitchUser, openGroups, setOpenGroups }) {
  const { data: navData } = ge();
  const openConcerns = (navData.welfareEntries ?? []).filter((e) => e.kind === "concern" && e.status === "open").length;
  const allowed = new Set(pages.map((x) => x.id));
  const label = (id) => pages.find((x) => x.id === id).label;
  const groups = MENU_GROUPS.map((g) => ({ ...g, items: g.items.filter((id) => allowed.has(id)) })).filter((g) => g.items.length);
  /* Anything not placed in a group still appears, at the end */
  const placed = new Set(MENU_GROUPS.flatMap((g) => g.items));
  const rest = pages.filter((x) => !placed.has(x.id)).map((x) => x.id);
  if (rest.length) groups.push({ heading: "More", items: rest });
  const isOpen = (g) => !g.heading || (openGroups[g.heading] ?? g.items.includes(current));
  const toggle = (g) => {
    const next = { ...openGroups, [g.heading]: !isOpen(g) };
    setOpenGroups(next);
    try {
      localStorage.setItem(MENU_OPEN_KEY, JSON.stringify(next));
    } catch {}
  };
  return r.jsxs(r.Fragment, {
    children: [
      canProfile(user) && r.jsx(PupilFinder, {}),
      r.jsx("nav", {
        className: "side-nav",
        "aria-label": "Main",
        children: groups.map((g, gi) =>
          r.jsxs(
            "div",
            {
              className: isOpen(g) ? "nav-section" : "nav-section closed",
              children: [
                g.heading &&
                  r.jsxs("button", {
                    type: "button",
                    className: "nav-heading",
                    "aria-expanded": isOpen(g),
                    "aria-controls": `menu-${gi}`,
                    onClick: () => toggle(g),
                    children: [
                      r.jsx("span", { children: g.heading }),
                      !isOpen(g) && g.items.includes(current) && r.jsx("span", { className: "nav-here", "aria-label": "contains this page" }),
                      !isOpen(g) && g.items.includes("concerns") && openConcerns > 0 && r.jsx("span", { className: "nav-badge", "aria-label": `${openConcerns} new concerns`, children: openConcerns }),
                      r.jsx("span", { className: "nav-chevron", "aria-hidden": "true" }),
                    ],
                  }),
                isOpen(g) && r.jsx("ul", {
                  id: `menu-${gi}`,
                  children: g.items.map((id) =>
                    r.jsx(
                      "li",
                      {
                        children: r.jsxs("a", {
                          href: `#${id}`,
                          className: id === current ? "nav-item active" : "nav-item",
                          "aria-current": id === current ? "page" : void 0,
                          children: [
                            r.jsx("span", { children: label(id) }),
                            id === "concerns" && openConcerns > 0 && r.jsx("span", { className: "nav-badge", "aria-label": `${openConcerns} new`, children: openConcerns }),
                          ],
                        }),
                      },
                      id,
                    ),
                  ),
                }),
              ],
            },
            g.heading ?? `single-${gi}`,
          ),
        ),
      }),
      r.jsxs("div", {
        className: "side-who",
        children: [
          r.jsx(rt, { name: `${user.firstName} ${user.lastName}`, small: !0 }),
          r.jsxs("div", {
            className: "side-who-text",
            children: [
              r.jsxs("div", { className: "who-name", children: [user.title, " ", user.lastName] }),
              r.jsx("div", { className: "who-role", children: user.roles.map((x) => Ma[x]).join(", ") }),
            ],
          }),
          r.jsx("button", { type: "button", className: "btn ghost small", onClick: onSwitchUser, children: "Switch user" }),
        ],
      }),
    ],
  });
}
function ld() {
  var o;
  const i = location.hash.replace("#", "");
  return (
    ((o = Ra.find((u) => u.id === i)) == null ? void 0 : o.id) ?? "overview"
  );
}
function cl(i, ...o) {
  return i.roles.some((u) => o.includes(u));
}
function yh() {
  const [i, o] = W.useState(() => Ca.load()),
    [u, c] = W.useState(() => {
      try {
        return localStorage.getItem(Pa);
      } catch {
        return null;
      }
    }),
    [f, p] = W.useState(ld),
    [m, h] = W.useState(null),
    [tour, setTour] = W.useState(null),
    [menuOpen, setMenuOpen] = W.useState(!1),
    [openGroups, setOpenGroups] = W.useState(readMenuOpen),
    [profileId, setProfileId] = W.useState(null);
  (W.useEffect(() => {
    const x = () => (p(ld()), setMenuOpen(!1), setProfileId(null));
    return (
      window.addEventListener("hashchange", x),
      () => window.removeEventListener("hashchange", x)
    );
  }, []),
    W.useEffect(() => {
      if (!m) return;
      const x = setTimeout(() => h(null), 3200);
      return () => clearTimeout(x);
    }, [m]));
  const v = W.useCallback((x) => {
      o((B) => {
        const C = x(B);
        return (Ca.save(C), C);
      });
    }, []),
    w = W.useCallback((x) => {
      (Ca.save(x), o(x));
    }, []),
    k = i.simulatedDates.length;
  W.useEffect(() => {
    const x = () => v((C) => mm(C, Je(new Date()), new Date()));
    x();
    const B = setInterval(x, 6e4);
    return () => clearInterval(B);
  }, [v, k === 0]);
  const T = (x) => {
      c(x);
      try {
        x ? localStorage.setItem(Pa, x) : localStorage.removeItem(Pa);
      } catch {}
    },
    O = i.staff.find((x) => x.id === u && x.status !== "left") ?? null,
    g = W.useMemo(
      () =>
        O
          ? {
              data: i,
              update: v,
              replace: w,
              user: O,
              can: (x) => canDo(i, O, x),
              toast: h,
              openProfile: (id) => (canProfile(O) ? (setProfileId(id), setMenuOpen(!1), window.scrollTo(0, 0)) : void 0),
            }
          : null,
      [i, v, w, O],
    );
  const tourGo = (k) => {
    const st = TOUR[k];
    const id = st.who(i);
    id && T(id);
    location.hash = st.page;
    setTour(k);
  };
  const tourEl = tour != null ? r.jsx(TourPanel, { step: tour, go: tourGo, end: () => setTour(null), reset: () => (w($a()), T(null), (location.hash = ""), h("Demo data reset")) }) : null;
  if (!g || !O)
    return r.jsxs(r.Fragment, { children: [r.jsx(vh, {
      staff: i.staff,
      schoolName: i.school.name,
      onSignIn: T,
      onTour: () => tourGo(0),
    }), tourEl, m && r.jsx("div", { className: "toast", role: "status", children: m })] });
  const N = !g.can("browse")
      ? Ra.filter((x) => (x.id === "fire" || (["registers", "sets"].includes(x.id) && O.roles.some((q) => q !== "kitchen"))) || (x.needs && g.can(x.needs)))
      : Ra.filter((x) => !x.needs || g.can(x.needs)),
    b = N.some((x) => x.id === f) ? f : N[0].id;
  const bb = profileId ? "profile" : b;
  const sideNav = r.jsx(SideNav, { pages: N, current: b, user: O, onSwitchUser: () => T(null), openGroups, setOpenGroups });
  return r.jsx(Rd.Provider, {
    value: g,
    children: r.jsxs("div", {
      className: "layout",
      children: [
        r.jsx(IdleGuard, { minutes: tour != null ? 0 : i.idleMinutes ?? 10, onTimeout: () => T(null), warn: h }),
        tourEl,
        r.jsxs("aside", {
          className: "sidebar",
          "aria-label": "Main menu",
          children: [r.jsx(SideBrand, { name: i.school.name }), sideNav],
        }),
        r.jsxs("div", {
          className: "content",
          children: [
        r.jsxs("header", {
          className: "mobilebar",
          children: [
            r.jsx(SideBrand, { name: i.school.name }),
            r.jsxs("button", {
              type: "button",
              className: "btn menu-button",
              "aria-expanded": menuOpen,
              "aria-controls": "mobile-menu",
              onClick: () => setMenuOpen(!0),
              children: [r.jsx("span", { className: "menu-icon", "aria-hidden": "true" }), "Menu"],
            }),
          ],
        }),
        i.school.demo &&
          r.jsx("div", {
            className: "demo-band",
            children: r.jsx("div", {
              className: "demo-inner",
              children:
                "Proof of concept. The school, pupils and staff are invented, and changes are saved in this browser only.",
            }),
          }),
        r.jsxs("main", {
          className: "main",
          children: [
            bb === "profile" && r.jsx(PupilProfile, { pupilId: profileId, onBack: () => setProfileId(null) }, profileId),
            bb === "overview" && r.jsx(Vm, {}),
            bb === "registers" && r.jsx(wm, {}),
            bb === "writing" && r.jsx(WritingPage, {}),
            bb === "evening" && r.jsx(EveningPage, {}),
            bb === "kitchen" && r.jsx(KitchenPage, {}),
            bb === "office" && r.jsx(ParentReportsBanner, {}),
            bb === "office" && r.jsx(Cm, {}),
            bb === "day-sheet" && r.jsx(th, {}),
            bb === "castle" && r.jsx(ah, {}),
            bb === "fire" && r.jsx(ch, {}),
            bb === "reports" && r.jsx(ph, {}),
            bb === "pupils" && r.jsx(Wm, {}),
            bb === "groups" && r.jsx(Ym, {}),
            bb === "sets" && r.jsx(SetsPage, {}),
            bb === "families" && r.jsx(FamiliesPage, {}),
            bb === "roll" && r.jsx(RollPage, {}),
            bb === "staff" && r.jsx(StaffPage, {}),
            bb === "school-setup" && r.jsx(Xm, {}),
            bb === "data" && r.jsx(qm, {}),
            bb === "portal" && r.jsx(PortalPage, {}),
            bb === "access" && r.jsx(AccessPage, {}),
            bb === "branding" && r.jsx(BrandingPage, {}),
            bb === "concerns" && r.jsx(ConcernsPage, {}),
          ],
        }),
          ],
        }),
        menuOpen &&
          r.jsx("div", {
            className: "drawer-backdrop",
            onClick: () => setMenuOpen(!1),
            children: r.jsxs("div", {
              id: "mobile-menu",
              className: "drawer",
              role: "dialog",
              "aria-modal": "true",
              "aria-label": "Main menu",
              onClick: (e) => e.stopPropagation(),
              children: [
                r.jsxs("div", {
                  className: "drawer-head",
                  children: [
                    r.jsx(SideBrand, { name: i.school.name }),
                    r.jsx("button", { type: "button", className: "btn ghost small", onClick: () => setMenuOpen(!1), children: "Close" }),
                  ],
                }),
                sideNav,
              ],
            }),
          }),
        m && r.jsx("div", { className: "toast", role: "status", children: m }),
      ],
    }),
  });
}
function vh({ staff: i, schoolName: o, onSignIn: u, onTour }) {
  const f = [
    "karen-mathieson",
    "lorna-petrie",
    "hannah-brodie",
    "craig-milne",
    "peter-ritchie",
    "neil-carnegie",
    "gary-low",
    "gillian-carnegie",
    "sarah-guthrie",
    "fiona-lennox",
    ...i.filter((m) => /^st\d+$/.test(m.id)).map((m) => m.id),
  ]
    .map((p) => i.find((m) => m.id === p))
    .filter((p) => !!p && p.status !== "left");
  return r.jsx("div", {
    className: "signin",
    children: r.jsxs("div", {
      className: "signin-card",
      children: [
        r.jsx("span", {
          className: "crest large",
          "aria-hidden": "true",
          children: o[0],
        }),
        r.jsx("h1", { children: o }),
        r.jsx("p", {
          className: "lede",
          children: "Registers and the school day, in one place.",
        }),
        onTour && r.jsxs("div", { className: "tour-start", children: [r.jsx("button", { type: "button", className: "btn primary", onClick: onTour, children: "Take the guided tour" }), r.jsx("span", { className: "small-text muted", children: "Ten short steps, about five minutes. It signs you in as each person in turn." })] }),
        r.jsx("p", {
          className: "muted small-text",
          children:
            "In the finished system staff sign in with their school Google account. For this demo, choose who you are to see what each role can do.",
        }),
        r.jsx("ul", {
          className: "signin-list",
          children: f.map((p) =>
            r.jsx(
              "li",
              {
                children: r.jsxs("button", {
                  type: "button",
                  className: "signin-person",
                  onClick: () => u(p.id),
                  children: [
                    r.jsx(rt, { name: `${p.firstName} ${p.lastName}` }),
                    r.jsxs("span", {
                      className: "signin-text",
                      children: [
                        r.jsxs("span", {
                          className: "signin-name",
                          children: [
                            p.title,
                            " ",
                            p.firstName,
                            " ",
                            p.lastName,
                          ],
                        }),
                        r.jsxs("span", {
                          className: "signin-job",
                          children: [
                            p.jobTitle,
                            " · ",
                            p.roles.map((m) => Ma[m]).join(", "),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              },
              p.id,
            ),
          ),
        }),
        r.jsx("p", {
          className: "muted small-text",
          children: "Invented school and people, for demonstration only.",
        }),
      ],
    }),
  });
}
Bp.createRoot(document.getElementById("root")).render(
  r.jsx(W.StrictMode, { children: r.jsx(yh, {}) }),
);
