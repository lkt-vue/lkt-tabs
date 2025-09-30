import { defineComponent as E, ref as O, computed as k, watch as v, createElementBlock as m, createCommentVNode as P, openBlock as d, unref as B, normalizeClass as y, renderSlot as V, Fragment as _, renderList as A, createBlock as $, resolveDynamicComponent as R, mergeProps as h, mergeDefaults as K, onMounted as I, resolveComponent as N, createVNode as M, createElementVNode as U, withDirectives as F, withCtx as G, vShow as z } from "vue";
import { TabType as w, MenuEntryType as S, ButtonType as j, MenuType as q, getDefaultValues as H, Tabs as J } from "lkt-vue-kernel";
import { generateRandomString as L, trim as C } from "lkt-string-tools";
import { secondsToMilliseconds as Y } from "lkt-date-tools";
const Q = ["id"], W = /* @__PURE__ */ E({
  __name: "LktTab",
  props: {
    tab: {},
    isActive: { type: Boolean },
    identifier: {}
  },
  setup(e) {
    const t = e, o = L(8), r = O(t.isActive), l = k(() => t.tab.type === w.Always ? !0 : t.tab.type === w.Lazy ? r.value : t.isActive);
    return v(() => t.isActive, (n) => {
      n && (r.value = !0);
    }), (n, u) => l.value ? (d(), m("section", {
      key: 0,
      class: y(["lkt-tab--content", e.tab.containerClass]),
      role: "tabpanel",
      id: `lkt-tabs-${B(o)}-${e.tab.key}`
    }, [
      (d(!0), m(_, null, A(e.tab.content, (i) => (d(), $(R(i.tag), h({
        class: i.class
      }, { ref_for: !0 }, i.props, {
        modelValue: i.vModels.modelValue,
        "onUpdate:modelValue": (a) => i.vModels.modelValue = a
      }), null, 16, ["class", "modelValue", "onUpdate:modelValue"]))), 256)),
      V(n.$slots, "default")
    ], 10, Q)) : P("", !0);
  }
});
class X {
  constructor(t) {
    t || (t = !0), this.value = t;
  }
  enabled() {
    return this.value;
  }
}
class c {
}
c.SUPPORTS_LOCAL_STORAGE = !1;
c.SUPPORTS_SESSION_STORAGE = !1;
c.COOKIE_FALLBACK = new X();
const Z = (e, t, o) => {
  const r = /* @__PURE__ */ new Date(), l = r.getTime() + Y(o);
  r.setTime(l);
  const n = `expires=${r.toUTCString()}`;
  document.cookie = `${e}=${t}, ${n}`;
}, ee = (e) => {
  const t = `${e}=`, o = document.cookie.split(","), r = document.cookie.split("expires="), l = C(r[1]);
  let n = new Date(l);
  if (l && (n = new Date(l)) && n < /* @__PURE__ */ new Date()) {
    x(e);
    return;
  }
  for (let u = 0; u < o.length; u++) {
    const i = C(o[u]);
    if (i.indexOf(t) == 0)
      return i.substring(t.length, i.length);
  }
  return "";
}, x = (e) => {
  Z(e, "", -1);
}, te = (e) => {
  if (!c.SUPPORTS_SESSION_STORAGE) {
    if (!c.COOKIE_FALLBACK.enabled())
      throw new Error("Browser doesn't support sessionStorage and cookies fallback is disabled");
    return ee(e);
  }
  const t = JSON.parse(sessionStorage.getItem(e));
  if (!t)
    return;
  const o = typeof t.expires == "string" && t.expires.length > 0;
  let r;
  if (o && (r = new Date(t.expires)) && r < /* @__PURE__ */ new Date()) {
    se(e);
    return;
  }
  return t.value;
}, se = (e) => {
  if (!c.SUPPORTS_SESSION_STORAGE) {
    if (!c.COOKIE_FALLBACK.enabled())
      throw new Error("Browser doesn't support sessionStorage and cookies fallback is disabled");
    return x(e);
  }
  return sessionStorage.removeItem(e);
}, oe = (e) => `lkt-tabs.${window.location.host}${window.location.pathname}.${e}`, ne = (e) => te(oe(e)), ae = /* @__PURE__ */ E({
  __name: "LktTabs",
  props: /* @__PURE__ */ K({
    modelValue: {},
    id: {},
    class: {},
    contentClass: {},
    useSession: { type: Boolean },
    cacheLifetime: {},
    tabs: {},
    navStartButtons: {},
    navEndButtons: {},
    navPostEndButtonsElements: {}
  }, H(J)),
  emits: [
    "update:modelValue"
  ],
  setup(e, { emit: t }) {
    const o = e, r = t, l = L(8), n = O("");
    if (o.useSession) {
      o.id || console.warn("[LKT Tabs] You're trying to use session provided tabs without the required id. Please, add id attr");
      let a = ne(o.id);
      a && (n.value = a);
    }
    v(() => o.modelValue, (a, p) => {
      typeof a == "string" && (n.value = a);
    }), v(n, (a, p) => {
      r("update:modelValue");
    });
    const u = k(() => {
      let a = [];
      return o.class && a.push(o.class), a.join(" ");
    }), i = k(() => {
      var p, f;
      let a = [];
      return (p = o.navStartButtons) == null || p.forEach((s) => {
        a.push({
          type: S.Button,
          button: s
        });
      }), o.tabs.map((s) => {
        const b = n.value === s.key;
        return {
          key: s.key,
          type: S.Button,
          button: {
            ...s.button,
            type: j.Tab,
            text: s.button.text ?? s.key,
            class: b ? "is-active-tab" : "",
            anchor: {
              to: s.hash ? `#${s.hash}` : void 0
            },
            aria: {
              controls: `lkt-tabs-${l}-${s.key}`,
              selected: b
            },
            events: {
              click: (D) => {
                var g, T;
                typeof ((g = s.button.events) == null ? void 0 : g.click) == "function" && ((T = s.button.events) == null || T.click(D)), n.value = s.key;
              }
            }
          }
        };
      }).forEach((s) => a.push(s)), (f = o.navEndButtons) == null || f.forEach((s) => {
        a.push({
          type: S.Button,
          button: s
        });
      }), {
        menuKey: `tabs-menu-${o.id}`,
        type: q.TabList,
        modelValue: a
      };
    });
    return I(() => {
      !n.value && o.tabs.length > 0 && (n.value = o.tabs[0].key);
    }), (a, p) => {
      const f = N("lkt-menu");
      return d(), m("div", {
        class: y(["lkt-tabs", u.value])
      }, [
        M(f, h(i.value, { class: "lkt-tabs--list" }), null, 16),
        U("div", {
          class: y(["lkt-tabs--content", e.contentClass])
        }, [
          (d(!0), m(_, null, A(e.tabs, (s) => F((d(), $(W, h({ ref_for: !0 }, {
            tab: s,
            isActive: n.value === s.key,
            identifier: B(l)
          }), {
            default: G(() => [
              V(a.$slots, "tab-" + s.key)
            ]),
            _: 2
          }, 1040)), [
            [z, n.value === s.key]
          ])), 256))
        ], 2)
      ], 2);
    };
  }
}), ue = {
  install: (e, t) => {
    e.component("lkt-tabs", ae);
  }
};
export {
  ue as default
};
