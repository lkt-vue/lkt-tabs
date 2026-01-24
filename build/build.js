import { defineComponent as B, ref as _, computed as h, watch as y, createElementBlock as S, createCommentVNode as V, openBlock as u, unref as A, normalizeClass as b, renderSlot as $, Fragment as L, renderList as x, createBlock as g, resolveDynamicComponent as R, mergeProps as T, mergeDefaults as K, onMounted as I, resolveComponent as M, createElementVNode as N, withDirectives as U, withCtx as F, vShow as G } from "vue";
import { TabType as E, MenuEntryType as v, ButtonType as z, MenuType as j, getDefaultValues as q, Tabs as H } from "lkt-vue-kernel";
import { generateRandomString as D, trim as O } from "lkt-string-tools";
import { secondsToMilliseconds as J } from "lkt-date-tools";
const Y = ["id"], Q = /* @__PURE__ */ B({
  __name: "LktTab",
  props: {
    tab: {},
    isActive: { type: Boolean },
    identifier: {}
  },
  setup(e) {
    const t = e, s = D(8), r = _(t.isActive), l = h(() => t.tab.type === E.Always ? !0 : t.tab.type === E.Lazy ? r.value : t.isActive);
    return y(() => t.isActive, (a) => {
      a && (r.value = !0);
    }), (a, d) => l.value ? (u(), S("section", {
      key: 0,
      class: b(["lkt-tab--content", e.tab.containerClass]),
      role: "tabpanel",
      id: `lkt-tabs-${A(s)}-${e.tab.key}`
    }, [
      (u(!0), S(L, null, x(e.tab.content, (i) => (u(), g(R(i.tag), T({
        class: i.class
      }, { ref_for: !0 }, i.props, {
        modelValue: i.vModels.modelValue,
        "onUpdate:modelValue": (n) => i.vModels.modelValue = n
      }), null, 16, ["class", "modelValue", "onUpdate:modelValue"]))), 256)),
      $(a.$slots, "default")
    ], 10, Y)) : V("", !0);
  }
});
class W {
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
c.COOKIE_FALLBACK = new W();
const X = (e, t, s) => {
  const r = /* @__PURE__ */ new Date(), l = r.getTime() + J(s);
  r.setTime(l);
  const a = `expires=${r.toUTCString()}`;
  document.cookie = `${e}=${t}, ${a}`;
}, Z = (e) => {
  const t = `${e}=`, s = document.cookie.split(","), r = document.cookie.split("expires="), l = O(r[1]);
  let a = new Date(l);
  if (l && (a = new Date(l)) && a < /* @__PURE__ */ new Date()) {
    P(e);
    return;
  }
  for (let d = 0; d < s.length; d++) {
    const i = O(s[d]);
    if (i.indexOf(t) == 0)
      return i.substring(t.length, i.length);
  }
  return "";
}, P = (e) => {
  X(e, "", -1);
}, ee = (e) => {
  if (!c.SUPPORTS_SESSION_STORAGE) {
    if (!c.COOKIE_FALLBACK.enabled())
      throw new Error("Browser doesn't support sessionStorage and cookies fallback is disabled");
    return Z(e);
  }
  const t = JSON.parse(sessionStorage.getItem(e));
  if (!t)
    return;
  const s = typeof t.expires == "string" && t.expires.length > 0;
  let r;
  if (s && (r = new Date(t.expires)) && r < /* @__PURE__ */ new Date()) {
    te(e);
    return;
  }
  return t.value;
}, te = (e) => {
  if (!c.SUPPORTS_SESSION_STORAGE) {
    if (!c.COOKIE_FALLBACK.enabled())
      throw new Error("Browser doesn't support sessionStorage and cookies fallback is disabled");
    return P(e);
  }
  return sessionStorage.removeItem(e);
}, se = (e) => `lkt-tabs.${window.location.host}${window.location.pathname}.${e}`, oe = (e) => ee(se(e)), ne = /* @__PURE__ */ B({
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
  }, q(H)),
  emits: [
    "update:modelValue"
  ],
  setup(e, { emit: t }) {
    const s = e, r = t, l = D(8), a = _("");
    if (s.useSession) {
      s.id || console.warn("[LKT Tabs] You're trying to use session provided tabs without the required id. Please, add id attr");
      let n = oe(s.id);
      n && (a.value = n);
    }
    y(() => s.modelValue, (n, f) => {
      typeof n == "string" && (a.value = n);
    }), y(a, (n, f) => {
      r("update:modelValue", n);
    });
    const d = h(() => {
      let n = [];
      return s.class && n.push(s.class), n.join(" ");
    }), i = h(() => {
      var f, k;
      let n = [];
      return (f = s.navStartButtons) == null || f.forEach((o) => {
        n.push({
          type: v.Button,
          button: o
        });
      }), s.tabs.length > 1 && s.tabs.map((o) => {
        const m = a.value === o.key;
        return {
          key: o.key,
          type: v.Button,
          button: {
            ...o.button,
            type: z.Tab,
            text: o.button.text ?? o.key,
            class: m ? "is-active-tab" : "",
            anchor: {
              to: o.hash ? `#${o.hash}` : void 0
            },
            aria: {
              controls: `lkt-tabs-${l}-${o.key}`,
              selected: m
            },
            events: {
              click: (p) => {
                var w, C;
                typeof ((w = o.button.events) == null ? void 0 : w.click) == "function" && ((C = o.button.events) == null || C.click(p)), a.value = o.key;
              }
            }
          }
        };
      }).forEach((o) => n.push(o)), (k = s.navEndButtons) == null || k.forEach((o) => {
        n.push({
          type: v.Button,
          button: o
        });
      }), {
        menuKey: `tabs-menu-${s.id}`,
        type: j.TabList,
        modelValue: n,
        renderOutside: !1
      };
    });
    return I(() => {
      !a.value && s.tabs.length > 0 && (a.value = s.tabs[0].key);
    }), (n, f) => {
      var o, m;
      const k = M("lkt-menu");
      return u(), S("div", {
        class: b(["lkt-tabs", d.value])
      }, [
        ((m = (o = i.value) == null ? void 0 : o.modelValue) == null ? void 0 : m.length) > 0 ? (u(), g(k, T({ key: 0 }, i.value, { class: "lkt-tabs--list" }), null, 16)) : V("", !0),
        N("div", {
          class: b(["lkt-tabs--content", e.contentClass])
        }, [
          (u(!0), S(L, null, x(e.tabs, (p) => U((u(), g(Q, T({ ref_for: !0 }, {
            tab: p,
            isActive: a.value === p.key,
            identifier: A(l)
          }), {
            default: F(() => [
              $(n.$slots, "tab-" + p.key)
            ]),
            _: 2
          }, 1040)), [
            [G, a.value === p.key]
          ])), 256))
        ], 2)
      ], 2);
    };
  }
}), ue = {
  install: (e, t) => {
    e.component("lkt-tabs", ne);
  }
};
export {
  ue as default
};
