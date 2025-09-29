import { defineComponent as T, createElementBlock as f, openBlock as l, unref as w, renderSlot as E, Fragment as S, renderList as O, createBlock as C, resolveDynamicComponent as x, mergeProps as h, mergeDefaults as A, ref as V, watch as b, computed as v, onMounted as D, resolveComponent as P, normalizeClass as K, createVNode as R, createElementVNode as I, createCommentVNode as N, withCtx as F } from "vue";
import { generateRandomString as B, trim as _ } from "lkt-string-tools";
import { secondsToMilliseconds as M } from "lkt-date-tools";
import { MenuEntryType as k, ButtonType as U, MenuType as G, getDefaultValues as j, Tabs as q } from "lkt-vue-kernel";
const z = ["id"], H = /* @__PURE__ */ T({
  __name: "LktTab",
  props: {
    tab: {},
    isActive: { type: Boolean },
    identifier: {}
  },
  setup(e) {
    const o = B(8);
    return (s, i) => (l(), f("section", {
      class: "lkt-tab--content",
      role: "tabpanel",
      id: `lkt-tabs-${w(o)}-${e.tab.key}`
    }, [
      (l(!0), f(S, null, O(e.tab.content, (a) => (l(), C(x(a.tag), h({
        class: a.class
      }, { ref_for: !0 }, a.props), null, 16, ["class"]))), 256)),
      E(s.$slots, "default")
    ], 8, z));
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
  const i = /* @__PURE__ */ new Date(), a = i.getTime() + M(s);
  i.setTime(a);
  const r = `expires=${i.toUTCString()}`;
  document.cookie = `${e}=${o}, ${r}`;
}, Q = (e) => {
  const o = `${e}=`, s = document.cookie.split(","), i = document.cookie.split("expires="), a = _(i[1]);
  let r = new Date(a);
  if (a && (r = new Date(a)) && r < /* @__PURE__ */ new Date()) {
    $(e);
    return;
  }
  for (let u = 0; u < s.length; u++) {
    const d = _(s[u]);
    if (d.indexOf(o) == 0)
      return d.substring(o.length, d.length);
  }
  return "";
}, $ = (e) => {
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
  let i;
  if (s && (i = new Date(o.expires)) && i < /* @__PURE__ */ new Date()) {
    X(e);
    return;
  }
  return o.value;
}, X = (e) => {
  if (!c.SUPPORTS_SESSION_STORAGE) {
    if (!c.COOKIE_FALLBACK.enabled())
      throw new Error("Browser doesn't support sessionStorage and cookies fallback is disabled");
    return $(e);
  }
  return sessionStorage.removeItem(e);
}, Z = (e) => `lkt-tabs.${window.location.host}${window.location.pathname}.${e}`, ee = (e) => W(Z(e)), te = { class: "lkt-tabs--content" }, se = /* @__PURE__ */ T({
  __name: "LktTabs",
  props: /* @__PURE__ */ A({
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
    const s = e, i = o, a = B(8), r = V("");
    if (s.useSession) {
      s.id || console.warn("[LKT Tabs] You're trying to use session provided tabs without the required id. Please, add id attr");
      let n = ee(s.id);
      n && (r.value = n);
    }
    b(() => s.modelValue, (n, p) => {
      typeof n == "string" && (r.value = n);
    }), b(r, (n, p) => {
      i("update:modelValue");
    });
    const u = v(() => {
      let n = [];
      return s.class && n.push(s.class), n.join(" ");
    }), d = v(() => {
      var p, m;
      let n = [];
      return (p = s.navStartButtons) == null || p.forEach((t) => {
        n.push({
          type: k.Button,
          button: t
        });
      }), s.tabs.map((t) => ({
        key: t.key,
        type: k.Button,
        button: {
          ...t.button,
          type: U.Tab,
          text: t.button.text ?? t.key,
          anchor: {
            to: t.hash ? `#${t.hash}` : void 0
          },
          aria: {
            controls: `lkt-tabs-${a}-${t.key}`,
            selected: r.value === t.key
          },
          events: {
            click: (L) => {
              var g, y;
              typeof ((g = t.button.events) == null ? void 0 : g.click) == "function" && ((y = t.button.events) == null || y.click(L)), r.value = t.key;
            }
          }
        }
      })).forEach((t) => n.push(t)), (m = s.navEndButtons) == null || m.forEach((t) => {
        n.push({
          type: k.Button,
          button: t
        });
      }), {
        menuKey: `tabs-menu-${s.id}`,
        type: G.TabList,
        modelValue: n
      };
    });
    return D(() => {
      !r.value && s.tabs.length > 0 && (r.value = s.tabs[0].key);
    }), (n, p) => {
      const m = P("lkt-menu");
      return l(), f("div", {
        class: K(["lkt-tabs", u.value])
      }, [
        R(m, h(d.value, { class: "lkt-tabs--list" }), null, 16),
        I("div", te, [
          (l(!0), f(S, null, O(e.tabs, (t) => (l(), f(S, null, [
            r.value === t.key ? (l(), C(H, h({
              key: 0,
              ref_for: !0
            }, {
              tab: t,
              isActive: r.value === t.key,
              identifier: w(a)
            }), {
              default: F(() => [
                E(n.$slots, "tab-" + t.key)
              ]),
              _: 2
            }, 1040)) : N("", !0)
          ], 64))), 256))
        ])
      ], 2);
    };
  }
}), ie = {
  install: (e, o) => {
    e.component("lkt-tabs", se);
  }
};
export {
  ie as default
};
