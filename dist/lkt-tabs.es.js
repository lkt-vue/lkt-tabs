import { defineComponent as b, createElementBlock as u, openBlock as a, renderSlot as _, Fragment as p, renderList as g, createBlock as B, resolveDynamicComponent as $, mergeProps as m, mergeDefaults as w, ref as E, watch as h, computed as v, onMounted as C, resolveComponent as L, unref as x, normalizeClass as M, createVNode as D, createElementVNode as K, createCommentVNode as N, withCtx as A } from "vue";
import { getSessionStorage as F } from "lkt-session";
import { MenuEntryType as d, ButtonType as P, MenuType as j, getDefaultValues as q, Tabs as z } from "lkt-vue-kernel";
import { generateRandomString as R } from "lkt-string-tools";
const Y = {
  class: "lkt-tab--content",
  role: "tabpanel"
}, G = /* @__PURE__ */ b({
  __name: "LktTab",
  props: {
    tab: {},
    isActive: { type: Boolean }
  },
  setup(n) {
    return (i, o) => (a(), u("section", Y, [
      (a(!0), u(p, null, g(n.tab.content, (l) => (a(), B($(l.tag), m({
        class: l.class
      }, { ref_for: !0 }, l.props), null, 16, ["class"]))), 256)),
      _(i.$slots, "default")
    ]));
  }
}), H = (n) => `lkt-tabs.${window.location.host}${window.location.pathname}.${n}`, I = (n) => F(H(n)), J = ["id"], O = { class: "lkt-tabs--content" }, Q = /* @__PURE__ */ b({
  __name: "LktTabs",
  props: /* @__PURE__ */ w({
    modelValue: {},
    id: {},
    class: {},
    useSession: { type: Boolean },
    cacheLifetime: {},
    tabs: {},
    navStartButtons: {},
    navEndButtons: {},
    titles: {}
  }, q(z)),
  emits: [
    "update:modelValue"
  ],
  setup(n, { emit: i }) {
    const o = n, l = i, f = R(8), s = E("");
    if (o.useSession) {
      o.id || console.warn("[LKT Tabs] You're trying to use session provided tabs without the required id. Please, add id attr");
      let t = I(o.id);
      t && (s.value = t);
    }
    h(() => o.modelValue, (t, r) => {
      typeof t == "string" && (s.value = t);
    }), h(s, (t, r) => {
      l("update:modelValue");
    });
    const V = v(() => {
      let t = [];
      return o.class && t.push(o.class), t.join(" ");
    }), T = v(() => {
      var r, c;
      let t = [];
      return (r = o.navStartButtons) == null || r.forEach((e) => {
        t.push({
          type: d.Button,
          button: e
        });
      }), o.tabs.map((e) => ({
        key: e.key,
        type: d.Button,
        button: {
          ...e.button,
          type: P.Tab,
          text: e.button.text ?? e.key,
          anchor: {
            to: e.hash ? `#${e.hash}` : void 0
          },
          aria: {
            controls: `lkt-tabs-${f}`,
            selected: s.value === e.key
          },
          events: {
            click: (S) => {
              var k, y;
              typeof ((k = e.button.events) == null ? void 0 : k.click) == "function" && ((y = e.button.events) == null || y.click(S)), s.value = e.key;
            }
          }
        }
      })).forEach((e) => t.push(e)), (c = o.navEndButtons) == null || c.forEach((e) => {
        t.push({
          type: d.Button,
          button: e
        });
      }), {
        menuKey: `tabs-menu-${o.id}`,
        type: j.TabList,
        modelValue: t
      };
    });
    return C(() => {
      !s.value && o.tabs.length > 0 && (s.value = o.tabs[0].key);
    }), (t, r) => {
      const c = L("lkt-menu");
      return a(), u("div", {
        class: M(["lkt-tabs", V.value]),
        role: "tabpanel",
        id: `lkt-tabs-${x(f)}`
      }, [
        D(c, m(T.value, { class: "lkt-tabs--list" }), null, 16),
        K("div", O, [
          (a(!0), u(p, null, g(n.tabs, (e) => (a(), u(p, null, [
            s.value === e.key ? (a(), B(G, m({
              key: 0,
              ref_for: !0
            }, {
              tab: e,
              isActive: s.value === e.key
            }), {
              default: A(() => [
                _(t.$slots, "tab-" + e.key)
              ]),
              _: 2
            }, 1040)) : N("", !0)
          ], 64))), 256))
        ])
      ], 10, J);
    };
  }
}), ee = {
  install: (n, i) => {
    n.component("lkt-tabs", Q);
  }
};
export {
  ee as default
};
