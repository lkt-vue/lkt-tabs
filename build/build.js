import { defineComponent as T, createElementBlock as f, openBlock as l, renderSlot as w, Fragment as k, renderList as E, createBlock as O, resolveDynamicComponent as $, mergeProps as h, mergeDefaults as L, ref as x, watch as g, computed as v, onMounted as A, resolveComponent as V, unref as D, normalizeClass as P, createVNode as K, createElementVNode as R, createCommentVNode as I, withCtx as N } from "vue";
import { secondsToMilliseconds as F } from "lkt-date-tools";
import { trim as y, generateRandomString as M } from "lkt-string-tools";
import { MenuEntryType as S, ButtonType as U, MenuType as G, getDefaultValues as j, Tabs as q } from "lkt-vue-kernel";
const z = {
  class: "lkt-tab--content",
  role: "tabpanel"
}, H = /* @__PURE__ */ T({
  __name: "LktTab",
  props: {
    tab: {},
    isActive: { type: Boolean }
  },
  setup(e) {
    return (o, s) => (l(), f("section", z, [
      (l(!0), f(k, null, E(e.tab.content, (r) => (l(), O($(r.tag), h({
        class: r.class
      }, { ref_for: !0 }, r.props), null, 16, ["class"]))), 256)),
      w(o.$slots, "default")
    ]));
  }
});
class J {
  constructor(o) {
    o || (o = !0), this.value = o;
  }
  enabled() {
    return this.value;
  }
}
class c {
}
c.SUPPORTS_LOCAL_STORAGE = !1;
c.SUPPORTS_SESSION_STORAGE = !1;
c.COOKIE_FALLBACK = new J();
const Y = (e, o, s) => {
  const r = /* @__PURE__ */ new Date(), i = r.getTime() + F(s);
  r.setTime(i);
  const a = `expires=${r.toUTCString()}`;
  document.cookie = `${e}=${o}, ${a}`;
}, Q = (e) => {
  const o = `${e}=`, s = document.cookie.split(","), r = document.cookie.split("expires="), i = y(r[1]);
  let a = new Date(i);
  if (i && (a = new Date(i)) && a < /* @__PURE__ */ new Date()) {
    C(e);
    return;
  }
  for (let u = 0; u < s.length; u++) {
    const d = y(s[u]);
    if (d.indexOf(o) == 0)
      return d.substring(o.length, d.length);
  }
  return "";
}, C = (e) => {
  Y(e, "", -1);
}, W = (e) => {
  if (!c.SUPPORTS_SESSION_STORAGE) {
    if (!c.COOKIE_FALLBACK.enabled())
      throw new Error("Browser doesn't support sessionStorage and cookies fallback is disabled");
    return Q(e);
  }
  const o = JSON.parse(sessionStorage.getItem(e));
  if (!o)
    return;
  const s = typeof o.expires == "string" && o.expires.length > 0;
  let r;
  if (s && (r = new Date(o.expires)) && r < /* @__PURE__ */ new Date()) {
    X(e);
    return;
  }
  return o.value;
}, X = (e) => {
  if (!c.SUPPORTS_SESSION_STORAGE) {
    if (!c.COOKIE_FALLBACK.enabled())
      throw new Error("Browser doesn't support sessionStorage and cookies fallback is disabled");
    return C(e);
  }
  return sessionStorage.removeItem(e);
}, Z = (e) => `lkt-tabs.${window.location.host}${window.location.pathname}.${e}`, ee = (e) => W(Z(e)), te = ["id"], se = { class: "lkt-tabs--content" }, oe = /* @__PURE__ */ T({
  __name: "LktTabs",
  props: /* @__PURE__ */ L({
    modelValue: {},
    id: {},
    class: {},
    useSession: { type: Boolean },
    cacheLifetime: {},
    tabs: {},
    navStartButtons: {},
    navEndButtons: {}
  }, j(q)),
  emits: [
    "update:modelValue"
  ],
  setup(e, { emit: o }) {
    const s = e, r = o, i = M(8), a = x("");
    if (s.useSession) {
      s.id || console.warn("[LKT Tabs] You're trying to use session provided tabs without the required id. Please, add id attr");
      let n = ee(s.id);
      n && (a.value = n);
    }
    g(() => s.modelValue, (n, p) => {
      typeof n == "string" && (a.value = n);
    }), g(a, (n, p) => {
      r("update:modelValue");
    });
    const u = v(() => {
      let n = [];
      return s.class && n.push(s.class), n.join(" ");
    }), d = v(() => {
      var p, m;
      let n = [];
      return (p = s.navStartButtons) == null || p.forEach((t) => {
        n.push({
          type: S.Button,
          button: t
        });
      }), s.tabs.map((t) => ({
        key: t.key,
        type: S.Button,
        button: {
          ...t.button,
          type: U.Tab,
          text: t.button.text ?? t.key,
          anchor: {
            to: t.hash ? `#${t.hash}` : void 0
          },
          aria: {
            controls: `lkt-tabs-${i}`,
            selected: a.value === t.key
          },
          events: {
            click: (B) => {
              var _, b;
              typeof ((_ = t.button.events) == null ? void 0 : _.click) == "function" && ((b = t.button.events) == null || b.click(B)), a.value = t.key;
            }
          }
        }
      })).forEach((t) => n.push(t)), (m = s.navEndButtons) == null || m.forEach((t) => {
        n.push({
          type: S.Button,
          button: t
        });
      }), {
        menuKey: `tabs-menu-${s.id}`,
        type: G.TabList,
        modelValue: n
      };
    });
    return A(() => {
      !a.value && s.tabs.length > 0 && (a.value = s.tabs[0].key);
    }), (n, p) => {
      const m = V("lkt-menu");
      return l(), f("div", {
        class: P(["lkt-tabs", u.value]),
        role: "tabpanel",
        id: `lkt-tabs-${D(i)}`
      }, [
        K(m, h(d.value, { class: "lkt-tabs--list" }), null, 16),
        R("div", se, [
          (l(!0), f(k, null, E(e.tabs, (t) => (l(), f(k, null, [
            a.value === t.key ? (l(), O(H, h({
              key: 0,
              ref_for: !0
            }, {
              tab: t,
              isActive: a.value === t.key
            }), {
              default: N(() => [
                w(n.$slots, "tab-" + t.key)
              ]),
              _: 2
            }, 1040)) : I("", !0)
          ], 64))), 256))
        ])
      ], 10, te);
    };
  }
}), le = {
  install: (e, o) => {
    e.component("lkt-tabs", oe);
  }
};
export {
  le as default
};
