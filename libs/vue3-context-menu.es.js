import { defineComponent as oe, toRefs as fe, ref as O, computed as Re, reactive as Ne, onMounted as ye, nextTick as ie, onBeforeUnmount as ke, openBlock as g, createElementBlock as $, normalizeClass as le, normalizeStyle as Me, createElementVNode as N, renderSlot as j, unref as a, createCommentVNode as K, inject as D, provide as q, createBlock as L, mergeProps as Be, createVNode as ce, toDisplayString as Te, resolveComponent as et, watch as $e, Teleport as tt, Transition as ft, withCtx as ge, withDirectives as ht, Fragment as Pe, renderList as _e, createSlots as nt, vShow as vt, useSlots as ot, h as Se, normalizeProps as mt, guardReactiveProps as pt, render as Ke } from "vue";
let se = null;
function gt() {
  return se !== null;
}
function bt(e) {
  se && lt(), se = e;
}
function Ye(e) {
  e === se && (se = null);
}
function lt() {
  se && (se.closeMenu(), se = null);
}
const ee = {
  defaultDirection: "br",
  defaultMinWidth: 100,
  defaultMaxWidth: 600,
  defaultZindex: 100,
  defaultZoom: 1,
  defaultAdjustPadding: {
    x: 0,
    y: 10
  }
};
function ue(e, n) {
  let u = e.offsetTop;
  return e.offsetParent != null && e.offsetParent != n && (u -= e.offsetParent.scrollTop, u += ue(e.offsetParent, n)), u;
}
function ae(e, n) {
  let u = e.offsetLeft;
  return e.offsetParent != null && e.offsetParent != n && (u -= e.offsetParent.scrollLeft, u += ae(e.offsetParent, n)), u;
}
function yt(e, n, u, s) {
  return {
    x: ae(e, s) + n,
    y: ue(e, s) + u
  };
}
const He = "mx-menu-default-container", Ct = "mx-menu-container-";
let xt = 0;
function st(e) {
  const { getContainer: n, zIndex: u } = e;
  if (n) {
    const f = typeof n == "function" ? n() : n;
    if (f) {
      let t = f.getAttribute("id");
      return t || (t = Ct + xt++, f.setAttribute("id", t)), {
        eleId: t,
        container: f,
        isNew: !1
      };
    }
  }
  let s = document.getElementById(He);
  return s || (s = document.createElement("div"), s.setAttribute("id", He), s.setAttribute("class", "mx-menu-ghost-host fullscreen"), document.body.appendChild(s)), s.style.zIndex = (u == null ? void 0 : u.toString()) || ee.defaultZindex.toString(), {
    eleId: He,
    container: s,
    isNew: !0
  };
}
function Mt(e) {
  let n = 0;
  for (let u = 0; u < e.length; u++) {
    const s = e.charCodeAt(u);
    n = (n << 5) - n + s, n |= 0;
  }
  return n;
}
function Ve(e) {
  return typeof e == "number" ? `${e}px` : e;
}
const J = oe({
  props: {
    /**
     * Can be VNode or (data: unknown) => VNode
     */
    vnode: {
      type: null
    },
    /**
     * If vnode is a callback, this data will be passed to the callback first parameter.
     * @default null
     */
    data: {
      type: null,
      default: null
    }
  },
  setup(e) {
    const { vnode: n, data: u } = fe(e);
    return () => typeof n.value == "function" ? n.value(u.value) : n.value;
  }
});
function St(e, n) {
  const u = { ...e };
  return delete u[n], u;
}
var kt = Object.defineProperty, wt = (e, n, u) => n in e ? kt(e, n, { enumerable: !0, configurable: !0, writable: !0, value: u }) : e[n] = u, Ue = (e, n, u) => wt(e, typeof n != "symbol" ? n + "" : n, u);
class Xe {
  constructor(n, u) {
    Ue(this, "x", 0), Ue(this, "y", 0), this.x = n || 0, this.y = u || 0;
  }
  set(n, u) {
    this.x = n, this.y = u;
  }
  substract(n) {
    this.x -= n.x, this.y -= n.y;
  }
}
function Ze(e) {
  const { onDown: n, onMove: u, onUp: s } = e, f = new Xe(), t = new Xe();
  let w;
  function d(m) {
    m.stopPropagation(), t.set(m.x, m.y), t.substract(f), u(f, t, m, w);
  }
  function p(m) {
    s(m, w), f.set(0, 0), document.removeEventListener("mousemove", d), document.removeEventListener("mouseup", p);
  }
  return (m, x) => n(m, x) ? (w = x, f.set(m.x, m.y), document.addEventListener("mousemove", d), document.addEventListener("mouseup", p), m.stopPropagation(), !0) : !1;
}
function It(e, n) {
  let u = 0;
  return {
    start() {
      u > 0 && clearInterval(u), u = setInterval(() => {
        u = 0, n();
      }, e);
    },
    stop() {
      u > 0 && (clearInterval(u), u = 0);
    }
  };
}
function Ge(e, n) {
  let u = null, s = 0;
  return function(...f) {
    const t = Date.now(), w = t - s, d = n - w;
    d <= 0 ? (s = t, e.apply(this, f)) : (u !== null && window.clearTimeout(u), u = window.setTimeout(() => {
      s = Date.now(), u = null, e.apply(this, f);
    }, d));
  };
}
const pe = [], Qe = It(100, () => {
  for (const e of pe)
    e();
});
function Wt(e, n, u, s) {
  let f = 0, t = 0;
  function w() {
    e.value && (n && f !== e.value.offsetWidth && n(e.value.offsetWidth), u && t !== e.value.offsetHeight && u(e.value.offsetHeight), s && (f !== e.value.offsetWidth || t !== e.value.offsetHeight) && s(e.value.offsetWidth, e.value.offsetHeight), f = e.value.offsetWidth, t = e.value.offsetHeight);
  }
  return {
    startResizeChecker() {
      Qe.start(), pe.push(w);
    },
    stopResizeChecker() {
      const d = pe.indexOf(w);
      d >= 0 && pe.splice(d, 1), pe.length === 0 && Qe.stop();
    }
  };
}
const Ot = 140, Ht = 120, Rt = /* @__PURE__ */ oe({
  __name: "ScrollRect",
  props: {
    /**
     * Scroll direction
     * 
     * * both : Scroll in both directions
     * * vertical : Scroll only in vertical direction
     * * horizontal : Scroll only in horizontal direction
     * * none : Disable scroll
     * 
     * @default both
     */
    scroll: {
      type: String,
      default: "both"
    },
    /**
     * Show scroll bar always, otherwise show scroll bar when mouse over
     * @default false
     */
    scrollBarAlwaysShow: {
      type: Boolean,
      default: !1
    },
    /**
     * Is able to click scroll bar background to set scroll position? (When `scrollBarAlwaysShow` is true)
     * @default true
     */
    scrollBarBackgroundClickable: {
      type: Boolean,
      default: !1
    },
    /**
     * Height of scroll rect
     */
    height: {
      type: Number,
      default: void 0
    },
    /**
     * Width of scroll rect
     */
    width: {
      type: Number,
      default: void 0
    },
    /**
     * Max height of inner container
     */
    maxHeight: {
      type: Number,
      default: void 0
    },
    /**
     * Max width of inner container
     */
    maxWidth: {
      type: Number,
      default: void 0
    },
    /**
     * CSS class of inner container
     */
    containerClass: {
      type: String,
      default: ""
    },
    /**
     * Container style
     */
    containerStyle: {
      type: null
    },
    /**
     * Specify how many pixels of scroll distance trigger `scrollToStart` event.
     * @default 50
     */
    scrollToStartThreshold: {
      type: Number,
      default: 50
    },
    /**
     * Specify how many pixels of scroll distance trigger `scrollToEnd` event.
     * @default 50
     */
    scrollToEndThreshold: {
      type: Number,
      default: 50
    }
  },
  emits: ["scroll", "resized", "scrollToStart", "scrollToEnd"],
  setup(e, { expose: n, emit: u }) {
    const s = e, f = u, t = O(), w = O(), d = O(), p = O(), m = O(), x = O(), H = O(!1), F = Re(() => s.scroll === "horizontal" || s.scroll === "both"), P = Re(() => s.scroll === "vertical" || s.scroll === "both"), v = Ne({
      show: !1,
      size: 0,
      sizeRaw: 0,
      pos: 0
    }), M = Ne({
      show: !1,
      size: 0,
      sizeRaw: 0,
      pos: 0
    });
    let R = 0, h = 0, i = 0, y = 0, C = null;
    const S = { attributes: !0, childList: !0 };
    function k() {
      if (t.value) {
        if (v.show) {
          const o = t.value.offsetWidth / t.value.scrollWidth;
          v.sizeRaw = o * t.value.offsetWidth, v.size = o * 100, v.pos = t.value.scrollLeft / (t.value.scrollWidth - t.value.offsetWidth) * (100 - v.size), o >= 1 && (v.show = !1);
        }
        if (M.show) {
          const o = t.value.offsetHeight / t.value.scrollHeight;
          M.sizeRaw = o * t.value.offsetHeight, M.size = o * 100, M.pos = t.value.scrollTop / (t.value.scrollHeight - t.value.offsetHeight) * (100 - M.size), o >= 1 && (M.show = !1);
        }
        s.scroll === "vertical" ? (s.scrollToStartThreshold && t.value.scrollTop <= s.scrollToStartThreshold && f("scrollToStart"), s.scrollToEndThreshold && t.value.scrollTop >= t.value.scrollHeight - s.scrollToEndThreshold - t.value.offsetHeight && f("scrollToEnd")) : s.scroll === "horizontal" && (s.scrollToStartThreshold && t.value.scrollLeft <= s.scrollToStartThreshold && f("scrollToStart"), s.scrollToEndThreshold && t.value.scrollLeft >= t.value.scrollWidth - s.scrollToEndThreshold - t.value.offsetWidth && f("scrollToEnd")), f("scroll", t.value.scrollLeft, t.value.scrollTop);
      }
    }
    function c(o = !1) {
      if (!t.value)
        return;
      let l = F.value, T = P.value;
      const Q = l && (R !== t.value.scrollWidth || i !== t.value.offsetWidth), Z = P && (h !== t.value.scrollHeight || y !== t.value.offsetHeight);
      if (!o && !Q && !Z)
        return;
      const ne = window.getComputedStyle(t.value);
      (ne.overflow === "hidden" || ne.overflowX === "hidden") && (l = !1), (ne.overflow === "hidden" || ne.overflowY === "hidden") && (T = !1), v.show = l, M.show = T, k(), i = t.value.offsetWidth, y = t.value.offsetHeight, R = t.value.scrollWidth, h = t.value.scrollHeight, f("resized", R, h);
    }
    const _ = Ge((o) => {
      var l;
      (l = t.value) == null || l.scrollTo({
        left: t.value.scrollLeft + (o ? Ot : -140),
        behavior: "smooth"
      });
    }, 120), B = Ge((o) => {
      var l;
      (l = t.value) == null || l.scrollTo({
        top: t.value.scrollTop + (o ? Ht : -120),
        behavior: "smooth"
      });
    }, 20);
    function z(o) {
      s.scroll == "horizontal" && (o.deltaMode == 0 && _(o.deltaY > 0), o.preventDefault(), o.stopPropagation());
    }
    function V(o) {
      o.deltaMode == 0 && (_(o.deltaY > 0), o.preventDefault(), o.stopPropagation());
    }
    function U(o) {
      o.deltaMode == 0 && (B(o.deltaY > 0), o.preventDefault(), o.stopPropagation());
    }
    let E = 0, I = 0, A = 0, G = 0;
    const Y = Ze({
      onDown(o) {
        return !d.value || !m.value ? !1 : (E = o.offsetX, I = o.x - o.offsetX - m.value.offsetLeft, o.preventDefault(), H.value = !0, !0);
      },
      onMove(o, l, T) {
        t.value && d.value && (W(T.x - E - I), T.preventDefault(), T.stopPropagation());
      },
      onUp() {
        H.value = !1;
      }
    }), X = Ze({
      onDown(o) {
        return !p.value || !x.value ? !1 : (A = o.offsetY, G = o.y - o.offsetY - x.value.offsetTop, o.preventDefault(), H.value = !0, !0);
      },
      onMove(o, l, T) {
        t.value && p.value && (de(T.y - A - G), T.preventDefault(), T.stopPropagation());
      },
      onUp() {
        H.value = !1;
      }
    });
    function te(o) {
      t.value && (t.value.scrollLeft = o / 100 * (t.value.scrollWidth - t.value.offsetWidth));
    }
    function re(o) {
      t.value && (t.value.scrollLeft = o / 100 * (t.value.scrollHeight - t.value.offsetHeight));
    }
    function W(o) {
      t.value && (t.value.scrollLeft = o / (t.value.offsetWidth - v.sizeRaw) * (t.value.scrollWidth - t.value.offsetWidth));
    }
    function de(o) {
      t.value && (t.value.scrollTop = o / (t.value.offsetHeight - M.sizeRaw) * (t.value.scrollHeight - t.value.offsetHeight));
    }
    function Le(o) {
      s.scrollBarBackgroundClickable && W(o.offsetX - v.sizeRaw / 2);
    }
    function Ce(o) {
      s.scrollBarBackgroundClickable && de(o.offsetY - M.sizeRaw / 2);
    }
    const {
      startResizeChecker: r,
      stopResizeChecker: b
    } = Wt(
      t,
      () => c(),
      () => c()
    );
    return ye(() => {
      ie(() => {
        setTimeout(() => c(!0), 200), c(!0), r(), C = new MutationObserver(() => c()), C.observe(t.value, S);
      });
    }), ke(() => {
      b(), C && (C.disconnect(), C = null);
    }), n({
      refreshScrollState() {
        c(!0);
      },
      getScrollContainer() {
        return t.value;
      },
      scrollTo(o, l) {
        var T;
        (T = t.value) == null || T.scrollTo(o, l);
      },
      scrollToTop() {
        var o;
        (o = t.value) == null || o.scrollTo(0, 0);
      },
      scrollToBottom() {
        var o;
        (o = t.value) == null || o.scrollTo(t.value.scrollWidth, t.value.scrollHeight);
      }
    }), (o, l) => (g(), $("div", {
      ref_key: "scrollrect",
      ref: w,
      class: le([
        "vue-scroll-rect",
        e.scrollBarAlwaysShow ? "always-show-scrollbar" : "",
        e.scrollBarBackgroundClickable ? "background-clickable" : "",
        H.value ? "dragging" : ""
      ]),
      style: Me({
        width: e.width ? `${e.width}px` : void 0,
        height: e.height ? `${e.height}px` : void 0
      }),
      onWheel: z
    }, [
      N("div", {
        ref_key: "container",
        ref: t,
        class: le(["scroll-content", e.scroll, e.containerClass]),
        style: Me({
          maxWidth: e.maxWidth ? `${e.maxWidth}px` : void 0,
          maxHeight: e.maxHeight ? `${e.maxHeight}px` : void 0,
          ...e.containerStyle
        }),
        onScroll: k
      }, [
        j(o.$slots, "default")
      ], 38),
      v.show ? j(o.$slots, "scrollBarX", {
        key: 0,
        scrollBarValue: v,
        onScroll: te
      }, () => [
        N("div", {
          ref_key: "scrollBarRefX",
          ref: d,
          class: "scrollbar horizontal",
          onClick: Le,
          onWheel: V
        }, [
          N("div", {
            class: "thumb",
            ref_key: "scrollBarThumbRefX",
            ref: m,
            style: Me({ left: `${v.pos}%`, width: `${v.size}%` }),
            onMousedown: l[0] || (l[0] = //@ts-ignore
            (...T) => a(Y) && a(Y)(...T)),
            onWheel: V
          }, null, 36)
        ], 544)
      ]) : K("", !0),
      M.show ? j(o.$slots, "scrollBarY", {
        key: 1,
        scrollBarValue: M,
        onScroll: re
      }, () => [
        M.show ? (g(), $("div", {
          key: 0,
          ref_key: "scrollBarRefY",
          ref: p,
          class: "scrollbar vertical",
          onClick: Ce,
          onWheel: U
        }, [
          N("div", {
            class: "thumb",
            ref_key: "scrollBarThumbRefY",
            ref: x,
            style: Me({ top: `${M.pos}%`, height: `${M.size}%` }),
            onMousedown: l[1] || (l[1] = //@ts-ignore
            (...T) => a(X) && a(X)(...T)),
            onWheel: U
          }, null, 36)
        ], 544)) : K("", !0)
      ]) : K("", !0)
    ], 38));
  }
}), we = (e, n) => {
  const u = e.__vccOpts || e;
  for (const [s, f] of n)
    u[s] = f;
  return u;
}, Bt = {}, Tt = {
  class: "mx-checked-mark",
  "aria-hidden": "true",
  viewBox: "0 0 1024 1024"
};
function Pt(e, n) {
  return g(), $("svg", Tt, [...n[0] || (n[0] = [
    N("path", { d: "M129.3,428.6L52,512l345,372.5l575-620.8l-69.5-75L400.4,718.2L129.3,428.6z" }, null, -1)
  ])]);
}
const $t = /* @__PURE__ */ we(Bt, [["render", Pt]]), _t = {}, At = {
  class: "mx-right-arrow",
  "aria-hidden": "true",
  viewBox: "0 0 1024 1024"
};
function Et(e, n) {
  return g(), $("svg", At, [...n[0] || (n[0] = [
    N("path", { d: "M307.018 49.445c11.517 0 23.032 4.394 31.819 13.18L756.404 480.18c8.439 8.438 13.181 19.885 13.181 31.82s-4.741 23.38-13.181 31.82L338.838 961.376c-17.574 17.573-46.065 17.573-63.64-0.001-17.573-17.573-17.573-46.065 0.001-63.64L660.944 512 275.198 126.265c-17.574-17.573-17.574-46.066-0.001-63.64C283.985 53.839 295.501 49.445 307.018 49.445z" }, null, -1)
  ])]);
}
const Lt = /* @__PURE__ */ we(_t, [["render", Et]]), Ft = { class: "mx-item-row" }, zt = ["xlink:href"], Dt = {
  key: 1,
  class: "label"
}, jt = { class: "mx-item-row" }, Nt = { class: "mx-shortcut" }, Ae = /* @__PURE__ */ oe({
  __name: "ContextMenuItem",
  props: {
    /**
     * Is this menu disabled? 
     */
    disabled: {
      type: Boolean,
      default: !1
    },
    /**
     * Is this menu hidden? 
     */
    hidden: {
      type: Boolean,
      default: !1
    },
    customRender: {
      type: Function,
      default: null
    },
    /**
     * Custom css class for submenu
     */
    customClass: {
      type: String,
      default: ""
    },
    clickHandler: {
      type: Function,
      default: null
    },
    /**
     * Menu label
     */
    label: {
      type: [String, Object, Function],
      default: ""
    },
    /**
     * Menu icon (for icon class)
     */
    icon: {
      type: [String, Object, Function],
      default: ""
    },
    /**
     * Custom icon library font class name.
     * 
     * Only for css font icon, If you use the svg icon, you do not need to use this.
     */
    iconFontClass: {
      type: String,
      default: "iconfont"
    },
    /**
     * Is this menu item checked?
     * 
     * The check mark are displayed on the left side of the icon, so it is not recommended to display the icon at the same time.
     */
    checked: {
      type: Boolean,
      default: !1
    },
    /**
     * Shortcut key text display on the right.
     * 
     * The shortcut keys here are only for display. You need to handle the key events by yourself.
     */
    shortcut: {
      type: String,
      default: ""
    },
    /**
     * Display icons use svg symbol (`<use xlink:href="#icon-symbol-name">`) ， only valid when icon attribute is empty.
     */
    svgIcon: {
      type: String,
      default: ""
    },
    /**
     * The user-defined attribute of the svg tag, which is valid when using `svgIcon`.
     */
    svgProps: {
      type: Object,
      default: null
    },
    /**
     * Should a fixed-width icon area be reserved for menu items without icon. (this item)
     * 
     * Default is true .
     * 
     * The width of icon area can be override with css var `--mx-menu-placeholder-width`.
     */
    preserveIconWidth: {
      type: Boolean,
      default: !0
    },
    /**
     * Show right arrow on this menu?
     */
    showRightArrow: {
      type: Boolean,
      default: !1
    },
    hasChildren: {
      type: Boolean,
      default: !1
    },
    /**
     * Should close menu when Click this menu item ?
     */
    clickClose: {
      type: Boolean,
      default: !0
    },
    /**
     * When there are subitems in this item, is it allowed to trigger its own click event? Default is false
     */
    clickableWhenHasChildren: {
      type: Boolean,
      default: !1
    },
    rawMenuItem: {
      type: Object,
      default: void 0
    }
  },
  emits: [
    "click",
    "subMenuOpen",
    "subMenuClose"
  ],
  setup(e, { expose: n, emit: u }) {
    const s = e, f = u, {
      clickHandler: t,
      clickClose: w,
      clickableWhenHasChildren: d,
      disabled: p,
      hidden: m,
      label: x,
      icon: H,
      iconFontClass: F,
      showRightArrow: P,
      shortcut: v,
      hasChildren: M
    } = fe(s), R = O(!1), h = O(!1), i = O(), y = D("globalOptions"), C = D("globalHasSlot"), S = D("globalRenderSlot"), k = D("globalCloseMenu"), c = D("menuContext"), _ = Re(() => typeof x.value == "string" ? x.value : typeof x.value == "function" ? Mt(x.value.toString()) : "MenuItem[unknow]");
    q("MenuItemName", _);
    const B = {
      getSubMenuInstance: () => {
      },
      showSubMenu: () => R.value ? (c.markActiveMenuItem(B, !0), !0) : M.value ? (V(), !0) : !1,
      hideSubMenu: () => {
        c.closeOtherSubMenu();
      },
      isDisabledOrHidden: () => p.value || m.value,
      getElement: () => i.value,
      focus: () => h.value = !0,
      blur: () => h.value = !1,
      click: z
    };
    q("menuItemInstance", B), ye(() => {
      c.isMenuItemDataCollectedFlag() ? ie(() => {
        let I = 0;
        const A = c.getElement();
        if (A) {
          let G = 0;
          for (let Y = 0; Y < A.children.length; Y++) {
            const X = A.children[Y];
            if (X.getAttribute("data-type") === "ContextMenuItem") {
              if (X === i.value) {
                I = G;
                break;
              }
              G++;
            }
          }
        }
        c.addChildMenuItem(B, I);
      }) : c.addChildMenuItem(B);
    }), ke(() => {
      c.removeChildMenuItem(B);
    });
    function z(I) {
      if (!p.value) {
        if (I) {
          const A = I.target;
          if (A.classList.contains("mx-context-no-clickable") || y.value.ignoreClickClassName && A.classList.contains(y.value.ignoreClickClassName))
            return;
          if (y.value.clickCloseClassName && A.classList.contains(y.value.clickCloseClassName)) {
            I.stopPropagation(), k(s.rawMenuItem);
            return;
          }
        }
        M.value ? d.value ? (typeof t.value == "function" && t.value(I), f("click", I)) : R.value || V() : (typeof t.value == "function" && t.value(I), f("click", I), w.value && k(s.rawMenuItem));
      }
    }
    function V(I) {
      h.value = !1, c.checkCloseOtherSubMenuTimeOut() || c.closeOtherSubMenu(), p.value || (c.markActiveMenuItem(B), M.value && (I || c.markThisOpenedByKeyBoard(), c.addOpenedSubMenu(U), R.value = !0, ie(() => f("subMenuOpen", B))));
    }
    function U() {
      h.value = !1, R.value = !1, f("subMenuClose", B);
    }
    function E() {
      return {
        disabled: p.value,
        label: x.value,
        icon: H.value,
        iconFontClass: F.value,
        showRightArrow: P.value,
        clickClose: w.value,
        clickableWhenHasChildren: d.value,
        shortcut: v.value,
        theme: y.value.theme,
        isOpen: R,
        hasChildren: M,
        onClick: z,
        onMouseEnter: V,
        closeMenu: k
      };
    }
    return n(B), (I, A) => a(m) ? K("", !0) : (g(), $("div", {
      key: 0,
      class: "mx-context-menu-item-wrapper",
      ref_key: "menuItemRef",
      ref: i,
      "data-type": "ContextMenuItem"
    }, [
      a(C)("itemRender") ? (g(), L(a(J), {
        key: 0,
        vnode: () => a(S)("itemRender", E())
      }, null, 8, ["vnode"])) : e.customRender ? (g(), L(a(J), {
        key: 1,
        vnode: e.customRender,
        data: E()
      }, null, 8, ["vnode", "data"])) : (g(), $("div", {
        key: 2,
        class: le([
          "mx-context-menu-item",
          a(p) ? "disabled" : "",
          h.value ? "keyboard-focus" : "",
          e.customClass ? " " + e.customClass : "",
          R.value ? "open" : ""
        ]),
        onClick: z,
        onMouseenter: V
      }, [
        j(I.$slots, "default", {}, () => [
          N("div", Ft, [
            N("div", {
              class: le([
                "mx-icon-placeholder",
                e.preserveIconWidth ? "preserve-width" : ""
              ])
            }, [
              j(I.$slots, "icon", {}, () => [
                a(C)("itemIconRender") ? (g(), L(a(J), {
                  key: 0,
                  vnode: () => a(S)("itemIconRender", E())
                }, null, 8, ["vnode"])) : typeof e.svgIcon == "string" && e.svgIcon ? (g(), $("svg", Be({
                  key: 1,
                  class: "icon svg"
                }, e.svgProps), [
                  N("use", { "xlink:href": e.svgIcon }, null, 8, zt)
                ], 16)) : typeof a(H) != "string" ? (g(), L(a(J), {
                  key: 2,
                  vnode: a(H),
                  data: a(H)
                }, null, 8, ["vnode", "data"])) : typeof a(H) == "string" && a(H) !== "" ? (g(), $("i", {
                  key: 3,
                  class: le(a(H) + " icon " + a(F) + " " + a(y).iconFontClass)
                }, null, 2)) : K("", !0)
              ]),
              e.checked ? j(I.$slots, "check", { key: 0 }, () => [
                a(C)("itemCheckRender") ? (g(), L(a(J), {
                  key: 0,
                  vnode: () => a(S)("itemCheckRender", E())
                }, null, 8, ["vnode"])) : K("", !0),
                ce($t)
              ]) : K("", !0)
            ], 2),
            j(I.$slots, "label", {}, () => [
              a(C)("itemLabelRender") ? (g(), L(a(J), {
                key: 0,
                vnode: () => a(S)("itemLabelRender", E())
              }, null, 8, ["vnode"])) : typeof a(x) == "string" ? (g(), $("span", Dt, Te(a(x)), 1)) : (g(), L(a(J), {
                key: 2,
                vnode: a(x),
                data: a(x)
              }, null, 8, ["vnode", "data"]))
            ])
          ]),
          N("div", jt, [
            a(v) || I.$slots.shortcut ? j(I.$slots, "shortcut", { key: 0 }, () => [
              a(C)("itemShortcutRender") ? (g(), L(a(J), {
                key: 0,
                vnode: () => a(S)("itemShortcutRender", E())
              }, null, 8, ["vnode"])) : K("", !0),
              N("span", Nt, Te(a(v)), 1)
            ]) : K("", !0),
            a(P) ? j(I.$slots, "rightArrow", { key: 1 }, () => [
              a(C)("itemRightArrowRender") ? (g(), L(a(J), {
                key: 0,
                vnode: () => a(S)("itemRightArrowRender", E())
              }, null, 8, ["vnode"])) : K("", !0),
              ce(Lt)
            ]) : K("", !0)
          ])
        ])
      ], 34)),
      j(I.$slots, "submenu", {
        context: B,
        show: R.value
      })
    ], 512));
  }
}), Kt = oe({
  name: "ContextMenuSperator",
  components: {
    VNodeRender: J
  },
  setup() {
    const e = D("globalHasSlot"), n = D("globalRenderSlot");
    return {
      globalHasSlot: e,
      globalRenderSlot: n
    };
  }
}), Yt = {
  key: 1,
  class: "mx-context-menu-item-sperator mx-context-no-clickable"
};
function Vt(e, n, u, s, f, t) {
  const w = et("VNodeRender");
  return e.globalHasSlot("separatorRender") ? (g(), L(w, {
    key: 0,
    vnode: () => e.globalRenderSlot("separatorRender", {})
  }, null, 8, ["vnode"])) : (g(), $("div", Yt));
}
const be = /* @__PURE__ */ we(Kt, [["render", Vt]]), Ee = /* @__PURE__ */ oe({
  __name: "ContextSubMenu",
  props: {
    /**
     * Items from options
     */
    items: {
      type: Object,
      default: null
    },
    /**
     * Show
     */
    show: {
      type: Boolean,
      default: !1
    },
    /**
     * Should the menu be destroyed when it is closed?
     */
    destroyOnClose: {
      type: Boolean,
      default: !0
    },
    /**
     * Max height for this submenu
     */
    maxHeight: {
      type: Number,
      default: 0
    },
    /**
     * Max width for this submenu
     */
    maxWidth: {
      type: [String, Number],
      default: 0
    },
    /**
     * Min width for this submenu
     */
    minWidth: {
      type: [String, Number],
      default: 0
    },
    /**
     * Specifies should submenu adjust it position
     * when the menu exceeds the screen. The default is true
     */
    adjustPosition: {
      type: Boolean,
      default: !0
    },
    /**
     * Menu direction
     */
    direction: {
      type: String,
      default: "br"
    },
    parentMenuItemContext: {
      type: Object,
      default: null
    }
  },
  emits: ["closeAnimFinished"],
  setup(e, { expose: n, emit: u }) {
    const s = e, f = u, t = O(!1), w = D("globalGetMenuHostId", ""), d = D("menuContext"), p = D("globalOptions");
    D("globalHasSlot"), D("globalRenderSlot");
    const m = O("UnknowOrRoot"), x = D("MenuItemName", m), { zIndex: H, getParentWidth: F, getParentHeight: P, getZoom: v } = d, { adjustPosition: M } = fe(s), R = O(), h = O(), i = O(), y = [], C = D("globalSetCurrentSubMenu"), S = [];
    let k = null, c = 0;
    function _() {
      k && k.blur();
    }
    function B(r, b) {
      if (r) {
        for (let o = b !== void 0 ? b : 0; o < S.length; o++)
          if (!S[o].isDisabledOrHidden()) {
            z(o);
            break;
          }
      } else
        for (let o = b !== void 0 ? b : S.length - 1; o >= 0; o--)
          if (!S[o].isDisabledOrHidden()) {
            z(o);
            break;
          }
    }
    function z(r) {
      if (k && _(), r !== void 0 && (k = S[Math.max(0, Math.min(r, S.length - 1))]), !k)
        return;
      k.focus();
      const b = k.getElement();
      b && b.scrollIntoView({
        behavior: "auto",
        block: "nearest",
        inline: "nearest"
      });
    }
    function V() {
      C(U);
    }
    const U = {
      el: i,
      name: x,
      isTopLevel: () => d.getParentContext() === null,
      closeSelfAndActiveParent: () => {
        const r = A.getParentContext();
        if (r) {
          r.closeOtherSubMenu();
          const b = r.getSubMenuInstanceContext();
          if (b)
            return b.focusCurrentItem(), !0;
        }
        return !1;
      },
      closeCurrentSubMenu: () => {
        var r;
        return (r = A.getParentContext()) == null ? void 0 : r.closeOtherSubMenu();
      },
      moveCurrentItemFirst: () => B(!0),
      moveCurrentItemLast: () => B(!1),
      moveCurrentItemDown: () => B(!0, k ? S.indexOf(k) + 1 : 0),
      moveCurrentItemUp: () => B(!1, k ? S.indexOf(k) - 1 : 0),
      focusCurrentItem: () => z(),
      openCurrentItemSubMenu: () => k ? k == null ? void 0 : k.showSubMenu() : !1,
      triggerCurrentItemClick: (r) => k == null ? void 0 : k.click(r)
    };
    let E = !1, I = !1;
    const A = {
      zIndex: H + 1,
      container: d.container,
      adjustPadding: p.value.adjustPadding || ee.defaultAdjustPadding,
      getParentWidth: () => {
        var r;
        return ((r = i.value) == null ? void 0 : r.offsetWidth) || 0;
      },
      getParentHeight: () => {
        var r;
        return ((r = i.value) == null ? void 0 : r.offsetHeight) || 0;
      },
      getPositon: () => [W.value.x, W.value.y],
      getZoom: () => p.value.zoom || ee.defaultZoom,
      addOpenedSubMenu(r) {
        y.push(r);
      },
      closeOtherSubMenu() {
        y.forEach((r) => r()), y.splice(0, y.length), C(U);
      },
      checkCloseOtherSubMenuTimeOut() {
        return c ? (clearTimeout(c), c = 0, !0) : !1;
      },
      closeOtherSubMenuWithTimeOut() {
        c = setTimeout(() => {
          c = 0, this.closeOtherSubMenu();
        }, 200);
      },
      addChildMenuItem: (r, b) => {
        b === void 0 ? S.push(r) : S.splice(b, 0, r);
      },
      removeChildMenuItem: (r) => {
        S.splice(S.indexOf(r), 1), r.getSubMenuInstance = () => {
        };
      },
      markActiveMenuItem: (r, b = !1) => {
        _(), k = r, b && z();
      },
      markThisOpenedByKeyBoard: () => {
        E = !0;
      },
      isOpenedByKeyBoardFlag: () => E ? (E = !1, !0) : !1,
      isMenuItemDataCollectedFlag: () => I,
      getElement: () => i.value || null,
      getParentContext: () => d,
      getSubMenuInstanceContext: () => U
    };
    q("menuContext", A);
    const G = {
      getChildItem: (r) => S[r],
      getMenuDimensions: () => h.value ? {
        width: h.value.offsetWidth,
        height: h.value.offsetHeight
      } : { width: 0, height: 0 },
      getSubmenuRoot: () => h.value,
      getMenu: () => i.value,
      getScrollValue: () => {
        var r, b;
        return ((b = (r = R.value) == null ? void 0 : r.getScrollContainer()) == null ? void 0 : b.scrollTop) || 0;
      },
      setScrollValue: (r) => {
        var b;
        return (b = R.value) == null ? void 0 : b.scrollTo(0, r);
      },
      getScrollHeight: () => X.value,
      adjustPosition: () => {
        de();
      },
      getMaxHeight: () => te.value,
      getPosition: () => W.value,
      setPosition: (r, b) => {
        W.value.x = r, W.value.y = b;
      }
    }, Y = D("menuItemInstance", void 0);
    Y && (Y.getSubMenuInstance = () => G);
    const X = O(0), te = O(0), re = O(!1), W = O({ x: 0, y: 0 });
    function de() {
      ie(() => {
        var o;
        const r = i.value, b = h.value;
        if (r && b && R.value) {
          const { container: l } = d, T = (F == null ? void 0 : F()) ?? 0, Q = (P == null ? void 0 : P()) ?? 0, Z = getComputedStyle(b), ne = parseFloat(Z.paddingLeft), xe = parseFloat(Z.paddingTop), Ie = Q > 0 ? xe : 0, at = document.documentElement.scrollHeight / v(), rt = document.documentElement.scrollWidth / v(), it = Math.min(rt, l.offsetWidth), Fe = Math.min(at, l.offsetHeight);
          let We = ae(r, l), Oe = ue(r, l);
          if (s.direction.includes("l") ? W.value.x -= r.offsetWidth + ne : s.direction.includes("r") ? W.value.x += T + ne : (W.value.x += T / 2, W.value.x -= (r.offsetWidth + ne) / 2), s.direction.includes("t")) {
            const he = (o = s.parentMenuItemContext) == null ? void 0 : o.getElement();
            he && (W.value.y += he.offsetHeight), W.value.y -= (r.offsetHeight + xe) / v();
          } else
            s.direction.includes("b") ? W.value.y -= xe / v() : W.value.y -= r.offsetHeight / 2 / v();
          ie(() => {
            var De, je;
            We = ae(r, l), Oe = ue(r, l);
            const he = ((je = (De = R.value) == null ? void 0 : De.getScrollContainer()) == null ? void 0 : je.scrollHeight) || 0, ct = s.maxHeight;
            X.value = s.maxHeight ? Math.min(he, s.maxHeight) : he;
            const dt = We + r.offsetWidth - it, ze = Oe + X.value + Ie * 2 - Fe;
            if (re.value = ze > 0, M.value && dt > 0) {
              const ve = T + r.offsetWidth - ne, me = We;
              ve > me ? W.value.x -= me : W.value.x -= ve;
            }
            if (re.value) {
              if (M.value) {
                const ve = ze, me = Oe;
                ve > me ? W.value.y -= me - Ie : W.value.y -= ve - Ie;
              }
              te.value = Fe - (W.value.y + xe);
            } else
              te.value = ct || 0;
          });
        }
      });
    }
    function Le() {
    }
    function Ce() {
      var b;
      const r = (b = s.parentMenuItemContext) == null ? void 0 : b.getElement();
      if (r) {
        const o = ae(r, d.container), l = ue(r, d.container);
        W.value.x = o, W.value.y = l;
      } else {
        const [o, l] = d.getPositon();
        W.value.x = o, W.value.y = l;
      }
      ie(() => {
        var o;
        C(U), (o = i.value) == null || o.focus({ preventScroll: !0 }), d.isOpenedByKeyBoardFlag() && ie(() => B(!0)), I = !0;
      }), de();
    }
    return $e(() => s.show, (r) => {
      r ? Ce() : void 0;
    }), ye(() => {
      t.value = !0, s.show ? Ce() : de();
    }), ke(() => {
      t.value = !1, Y && (Y.getSubMenuInstance = () => {
      });
    }), n(G), (r, b) => {
      const o = et("ContextSubMenu", !0);
      return t.value ? (g(), L(tt, {
        key: 0,
        to: `#${a(w)}`
      }, [
        ce(ft, Be({ appear: "" }, a(p).menuTransitionProps || {
          duration: 10
        }, {
          onAfterLeave: b[0] || (b[0] = (l) => f("closeAnimFinished"))
        }), {
          default: ge(() => [
            !e.destroyOnClose || e.show ? ht((g(), $("div", Be({
              key: 0,
              ref_key: "submenuRoot",
              ref: h
            }, r.$attrs, {
              class: [
                "mx-context-menu",
                a(p).customClass ? a(p).customClass : "",
                a(p).theme ?? ""
              ],
              style: {
                maxWidth: e.maxWidth ? a(Ve)(e.maxWidth) : `${a(ee).defaultMaxWidth}px`,
                minWidth: e.minWidth ? a(Ve)(e.minWidth) : `${a(ee).defaultMinWidth}px`,
                zIndex: a(H),
                left: `${W.value.x}px`,
                top: `${W.value.y}px`
              },
              "data-type": "ContextSubMenu",
              onClick: V
            }), [
              ce(a(Rt), {
                ref_key: "scrollRectRef",
                ref: R,
                scroll: "vertical",
                maxHeight: te.value,
                containerClass: "mx-context-menu-scroll"
              }, {
                default: ge(() => [
                  N("div", {
                    class: le(["mx-context-menu-items"]),
                    ref_key: "menu",
                    ref: i
                  }, [
                    j(r.$slots, "default", {}, () => [
                      (g(!0), $(Pe, null, _e(e.items, (l, T) => (g(), $(Pe, { key: T }, [
                        l.hidden !== !0 && l.divided === "up" ? (g(), L(be, { key: 0 })) : K("", !0),
                        l.hidden !== !0 && l.divided === "self" ? (g(), L(be, { key: 1 })) : (g(), L(Ae, {
                          key: 2,
                          clickHandler: l.onClick ? (Q) => l.onClick(Q) : void 0,
                          disabled: typeof l.disabled == "object" ? l.disabled.value : l.disabled,
                          hidden: typeof l.hidden == "object" ? l.hidden.value : l.hidden,
                          icon: l.icon,
                          iconFontClass: l.iconFontClass,
                          svgIcon: l.svgIcon,
                          svgProps: l.svgProps,
                          label: l.label,
                          customRender: l.customRender,
                          customClass: l.customClass,
                          checked: typeof l.checked == "object" ? l.checked.value : l.checked,
                          shortcut: l.shortcut,
                          clickClose: l.clickClose,
                          clickableWhenHasChildren: l.clickableWhenHasChildren,
                          preserveIconWidth: l.preserveIconWidth !== void 0 ? l.preserveIconWidth : a(p).preserveIconWidth,
                          showRightArrow: l.children && l.children.length > 0,
                          hasChildren: l.children && l.children.length > 0,
                          rawMenuItem: l,
                          onSubMenuOpen: (Q) => {
                            var Z;
                            return (Z = l.onSubMenuOpen) == null ? void 0 : Z.call(l, Q);
                          },
                          onSubMenuClose: (Q) => {
                            var Z;
                            return (Z = l.onSubMenuClose) == null ? void 0 : Z.call(l, Q);
                          }
                        }, nt({ _: 2 }, [
                          l.children && l.children.length > 0 ? {
                            name: "submenu",
                            fn: ge(({ context: Q, show: Z }) => [
                              ce(o, {
                                show: Z,
                                destroyOnClose: e.destroyOnClose,
                                parentMenuItemContext: Q,
                                items: l.children,
                                maxWidth: l.maxWidth,
                                minWidth: l.minWidth,
                                maxHeight: l.maxHeight,
                                adjustPosition: l.adjustSubMenuPosition !== void 0 ? l.adjustSubMenuPosition : a(p).adjustPosition,
                                direction: l.direction !== void 0 ? l.direction : a(p).direction
                              }, null, 8, ["show", "destroyOnClose", "parentMenuItemContext", "items", "maxWidth", "minWidth", "maxHeight", "adjustPosition", "direction"])
                            ]),
                            key: "0"
                          } : void 0
                        ]), 1032, ["clickHandler", "disabled", "hidden", "icon", "iconFontClass", "svgIcon", "svgProps", "label", "customRender", "customClass", "checked", "shortcut", "clickClose", "clickableWhenHasChildren", "preserveIconWidth", "showRightArrow", "hasChildren", "rawMenuItem", "onSubMenuOpen", "onSubMenuClose"])),
                        l.hidden !== !0 && (l.divided === "down" || l.divided === !0) ? (g(), L(be, { key: 3 })) : K("", !0)
                      ], 64))), 128))
                    ])
                  ], 512)
                ]),
                _: 3
              }, 8, ["maxHeight"])
            ], 16)), [
              [vt, e.show]
            ]) : K("", !0)
          ]),
          _: 3
        }, 16)
      ], 8, ["to"])) : K("", !0);
    };
  }
});
const ut = /* @__PURE__ */ oe({
  __name: "ContextSubMenuWrapper",
  props: {
    /**
     * Menu options
     */
    options: {
      type: Object,
      default: null
    },
    /**
     * Show menu?
     */
    show: {
      type: null,
      default: null
    },
    /**
     * Should the menu be destroyed when it is closed?
     */
    destroyOnClose: {
      type: Boolean,
      default: !0
    },
    /**
     * Current container, For calculation only
     */
    container: {
      type: Object,
      default: null
    },
    /**
     * Make sure is user set the custom container.
     */
    isFullScreenContainer: {
      type: Boolean,
      default: !0
    }
  },
  emits: ["close", "closeAnimFinished"],
  setup(e, { expose: n, emit: u }) {
    const s = e, f = u, t = ot(), w = O(), {
      options: d,
      show: p,
      destroyOnClose: m,
      container: x
    } = fe(s);
    ye(() => {
      p.value && P();
    }), ke(() => {
      h();
    }), $e(p, (c) => {
      c ? P() : (Ye(H), h());
    });
    const H = {
      closeMenu: v,
      isClosed: M,
      getMenuRef: () => w.value,
      getMenuDimensions: () => {
        var c;
        return ((c = w.value) == null ? void 0 : c.getMenuDimensions()) ?? { width: 0, height: 0 };
      }
    };
    let F = !1;
    function P() {
      R(), bt(H);
    }
    function v(c) {
      F = !0, f("close", c), d.value.menuTransitionProps || f("closeAnimFinished"), Ye(H);
    }
    function M() {
      return F;
    }
    function R() {
      setTimeout(() => {
        document.addEventListener("click", S, !0), document.addEventListener("contextmenu", S, !0), document.addEventListener("scroll", C, !0), !s.isFullScreenContainer && x.value && x.value.addEventListener("scroll", C, !0), d.value.keyboardControl !== !1 && document.addEventListener("keydown", y, !0);
      }, 50);
    }
    function h() {
      document.removeEventListener("contextmenu", S, !0), document.removeEventListener("click", S, !0), document.removeEventListener("scroll", C, !0), !s.isFullScreenContainer && x.value && x.value.removeEventListener("scroll", C, !0), d.value.keyboardControl !== !1 && document.removeEventListener("keydown", y, !0);
    }
    const i = O();
    q("globalSetCurrentSubMenu", (c) => i.value = c), q("globalGetMenuHostId", x.value.id);
    function y(c) {
      var B, z, V, U, E, I, A, G, Y, X, te, re, W;
      let _ = !0;
      switch (c.key) {
        case "Escape": {
          ((B = i.value) == null ? void 0 : B.isTopLevel()) === !1 ? (z = i.value) == null || z.closeCurrentSubMenu() : v();
          break;
        }
        case "ArrowDown":
          (V = i.value) == null || V.moveCurrentItemDown();
          break;
        case "ArrowUp":
          (U = i.value) == null || U.moveCurrentItemUp();
          break;
        case "Home":
          (E = i.value) == null || E.moveCurrentItemFirst();
          break;
        case "End":
          (I = i.value) == null || I.moveCurrentItemLast();
          break;
        case "ArrowLeft": {
          (A = i.value) != null && A.closeSelfAndActiveParent() || (Y = (G = d.value).onKeyFocusMoveLeft) == null || Y.call(G);
          break;
        }
        case "ArrowRight":
          (X = i.value) != null && X.openCurrentItemSubMenu() || (re = (te = d.value).onKeyFocusMoveRight) == null || re.call(te);
          break;
        case "Enter":
          (W = i.value) == null || W.triggerCurrentItemClick(c);
          break;
        default:
          _ = !1;
          break;
      }
      _ && i.value && (c.stopPropagation(), c.preventDefault());
    }
    function C(c) {
      d.value.closeWhenScroll !== !1 && k(c.target, null);
    }
    function S(c) {
      k(c.target, c);
    }
    function k(c, _) {
      var B, z;
      for (; c; ) {
        if (c.classList && c.classList.contains("mx-context-menu"))
          return;
        c = c.parentNode;
      }
      _ ? d.value.clickCloseOnOutside !== !1 ? (h(), v()) : (z = (B = d.value).onClickOnOutside) == null || z.call(B, _) : (h(), v());
    }
    return q("globalOptions", d), q("globalCloseMenu", v), q("globalIsFullScreenContainer", s.isFullScreenContainer), q("globalHasSlot", (c) => t[c] !== void 0), q("globalRenderSlot", (c, _) => j(t, c, { ..._ }, () => [Se("span", "Render slot failed")], !1)), q("menuContext", {
      zIndex: d.value.zIndex || ee.defaultZindex,
      container: x.value,
      adjustPadding: { x: 0, y: 0 },
      getZoom: () => d.value.zoom || ee.defaultZoom,
      getParentWidth: () => 0,
      getParentHeight: () => 0,
      getPositon: () => [d.value.x, d.value.y],
      closeOtherSubMenuWithTimeOut: () => {
      },
      checkCloseOtherSubMenuTimeOut: () => !1,
      addOpenedSubMenu: () => {
      },
      closeOtherSubMenu: () => {
      },
      getParentContext: () => null,
      getSubMenuInstanceContext: () => null,
      getElement: () => null,
      addChildMenuItem: () => {
      },
      removeChildMenuItem: () => {
      },
      markActiveMenuItem: () => {
      },
      markThisOpenedByKeyBoard: () => {
      },
      isOpenedByKeyBoardFlag: () => !1,
      isMenuItemDataCollectedFlag: () => !1
    }), n(H), (c, _) => (g(), L(Ee, {
      ref_key: "submenuInstance",
      ref: w,
      show: a(p),
      destroyOnClose: a(m),
      items: a(d).items,
      adjustPosition: a(d).adjustPosition,
      maxWidth: a(d).maxWidth || a(ee).defaultMaxWidth,
      minWidth: a(d).minWidth || a(ee).defaultMinWidth,
      maxHeight: a(d).maxHeight,
      direction: a(d).direction || a(ee).defaultDirection,
      onCloseAnimFinished: _[0] || (_[0] = (B) => f("closeAnimFinished"))
    }, {
      default: ge(() => [
        j(c.$slots, "default")
      ]),
      _: 3
    }, 8, ["show", "destroyOnClose", "items", "adjustPosition", "maxWidth", "minWidth", "maxHeight", "direction"]));
  }
});
const Ut = /* @__PURE__ */ oe({
  __name: "ContextMenu",
  props: {
    /**
     * Menu options
     */
    options: {
      type: Object,
      default: null
    },
    /**
     * Show menu?
     */
    show: {
      type: Boolean,
      default: !1
    },
    /**
     * Should the menu be destroyed when it is closed?
     */
    destroyOnClose: {
      type: Boolean,
      default: !0
    }
  },
  emits: ["update:show", "close"],
  setup(e, { expose: n, emit: u }) {
    const s = u, f = e, { options: t, show: w, destroyOnClose: d } = fe(f), { isNew: p, container: m, eleId: x } = st(t.value), H = O(null), F = ot();
    function P(v) {
      var M, R;
      s("update:show", !1), s("close"), (R = (M = t.value).onClose) == null || R.call(M, v);
    }
    return n({
      closeMenu: () => s("update:show", !1),
      isClosed: () => !w.value,
      getMenuRef: () => {
        var v;
        return (v = H.value) == null ? void 0 : v.getMenuRef();
      },
      getMenuDimensions: () => {
        var v;
        return ((v = H.value) == null ? void 0 : v.getMenuDimensions()) ?? { width: 0, height: 0 };
      }
    }), (v, M) => (g(), L(tt, {
      to: `#${a(x)}`
    }, [
      ce(ut, {
        ref_key: "menuRef",
        ref: H,
        options: a(t),
        show: a(w),
        destroyOnClose: a(d),
        container: a(m),
        isFullScreenContainer: !a(p),
        onClose: P
      }, nt({ _: 2 }, [
        _e(a(F), (R, h) => ({
          name: h,
          fn: ge((i) => [
            j(v.$slots, h, mt(pt(i)))
          ])
        }))
      ]), 1032, ["options", "show", "destroyOnClose", "container", "isFullScreenContainer"])
    ], 8, ["to"]));
  }
}), Xt = oe({
  name: "ContextMenuGroup",
  props: {
    /**
    * Is this menu disabled? 
    */
    disabled: {
      type: Boolean,
      default: !1
    },
    /**
    * Is this menu hidden? 
    */
    hidden: {
      type: Boolean,
      default: !1
    },
    /**
     * Is this menu disabled? 
     */
    clickHandler: {
      type: Function,
      default: null
    },
    /**
     * Menu label
     */
    label: {
      type: String,
      default: ""
    },
    /**
     * Menu icon (for icon class)
     */
    icon: {
      type: String,
      default: ""
    },
    /**
     * Custom icon library font class name.
     * 
     * Only for css font icon, If you use the svg icon, you do not need to use this.
     */
    iconFontClass: {
      type: String,
      default: "iconfont"
    },
    /**
     * Is this menu item checked?
     * 
     * The check mark are displayed on the left side of the icon, so it is not recommended to display the icon at the same time.
     */
    checked: {
      type: Boolean,
      default: !1
    },
    /**
     * Shortcut key text display on the right.
     * 
     * The shortcut keys here are only for display. You need to handle the key events by yourself.
     */
    shortcut: {
      type: String,
      default: ""
    },
    /**
     * Display icons use svg symbol (`<use xlink:href="#icon-symbol-name">`) ， only valid when icon attribute is empty.
     */
    svgIcon: {
      type: String,
      default: ""
    },
    /**
     * The user-defined attribute of the svg tag, which is valid when using `svgIcon`.
     */
    svgProps: {
      type: Object,
      default: null
    },
    /**
     * Should a fixed-width icon area be reserved for menu items without icon. (this item)
     * 
     * Default is true .
     * 
     * The width of icon area can be override with css var `--mx-menu-placeholder-width`.
     */
    preserveIconWidth: {
      type: Boolean,
      default: !0
    },
    /**
     * Show right arrow on this menu?
     */
    showRightArrow: {
      type: Boolean,
      default: !1
    },
    /**
     * Should close menu when Click this menu item ?
     */
    clickClose: {
      type: Boolean,
      default: !0
    },
    /**
     * By default, the submenu will automatically adjust its position to prevent it overflow the container.
     * 
     * If you allow menu overflow containers, you can set this to false.
     * 
     * Default is inherit from `MenuOptions.adjustPosition`  .
     */
    adjustSubMenuPosition: {
      type: Boolean,
      default: void 0
    },
    /**
     * Max height of submenu
     */
    maxHeight: {
      type: [String, Number],
      default: 0
    },
    /**
     * Max width of submenu
     */
    maxWidth: {
      type: [String, Number],
      default: 0
    },
    /**
     * Min width of submenu
     */
    minWidth: {
      type: [String, Number],
      default: 0
    }
  },
  setup(e, n) {
    const u = D("globalOptions"), { adjustSubMenuPosition: s, maxWidth: f, minWidth: t, maxHeight: w } = fe(e), d = typeof s.value < "u" ? s.value : u.value.adjustPosition, p = O(), m = O();
    return n.expose({
      getSubMenuRef: () => p.value,
      getMenuItemRef: () => m.value
    }), () => Se(Ae, {
      ...e,
      ref: m,
      showRightArrow: !0,
      maxWidth: void 0,
      minWidth: void 0,
      maxHeight: void 0,
      adjustSubMenuPosition: void 0,
      hasChildren: typeof n.slots.default !== void 0
    }, n.slots.default ? {
      //Create SubMenu
      submenu: (x) => Se(Ee, {
        ref: p,
        show: x.show,
        maxWidth: f.value,
        minWidth: t.value,
        maxHeight: w.value,
        adjustPosition: d,
        parentMenuItemContext: x.context
      }, {
        default: n.slots.default
      }),
      //Add other slots
      ...St(n.slots, "default")
    } : n.slots);
  }
});
function Zt(e, n, u, s) {
  const f = O(!0), t = Se(ut, {
    options: e,
    show: f,
    container: n,
    isFullScreenContainer: !u,
    onCloseAnimFinished: () => {
      Ke(null, n);
    },
    onClose: (w) => {
      var d;
      (d = e.onClose) == null || d.call(e, w), f.value = !1;
    }
  }, s);
  return Ke(t, n), t.component;
}
function qe(e, n) {
  const u = st(e);
  return Zt(e, u.container, u.isNew, n).exposed;
}
const Je = {
  /**
   * For Vue install
   * @param app 
   */
  install(e) {
    e.config.globalProperties.$contextmenu = qe, e.component("ContextMenu", Ut), e.component("ContextMenuItem", Ae), e.component("ContextMenuGroup", Xt), e.component("ContextMenuSperator", be), e.component("ContextMenuSeparator", be), e.component("ContextSubMenu", Ee);
  },
  /**
   * Show a ContextMenu in page, same as `this.$contextmenu`
   * 
   * For example:
   * 
   * ```ts
   * onContextMenu(e : MouseEvent) {
   *   //prevent the browser's default menu
   *   e.preventDefault();
   *   //show your menu
   *   ContextMenu.showContextMenu({
   *     x: e.x,
   *     y: e.y,
   *     items: [
   *       { 
   *         label: "A menu item", 
   *         onClick: () => {
   *           alert("You click a menu item");
   *         }
   *       },
   *       { 
   *         label: "A submenu", 
   *         children: [
   *           { label: "Item1" },
   *           { label: "Item2" },
   *           { label: "Item3" },
   *         ]
   *       },
   *     ]
   *   }); 
   * }
   * ```
   * 
   * You can pass customSlots to custom rendering this menu.
   * 
   * For example, custom rendering #itemRender and #separatorRender:
   * ```ts
   *   ContextMenu.showContextMenu({
   *     ...
   *   } as MenuOptions, {
   *     //Use slot in function mode
   *     itemRender: ({ disabled, label, icon, showRightArrow, onClick, onMouseEnter }) => [  h('div', { 
   *       class: 'my-menu-item'+(disabled?' disabled':''),
   *       onMouseenter: onMouseEnter,
   *       onClick: onClick,
   *     }, [
   *       icon ? h('img', { src: icon }) : h('div', { class: 'icon-place-holder' }),
   *       h('span', label),
   *       showRightArrow ? h('span', { class: 'right-arraw' }, '>>') : h('div'),
   *     ]) ],
   *     separatorRender: () => [ h('div', { class: 'my-menu-sperator' }) ]
   *   })
   * ```
   * 
   * @param options The options of ContextMenu
   * @param customSlots You can provide some custom slots to customize the rendering style of the menu. These slots are the same as the slots of component ContextMenu.
   * @returns Menu instance 
   */
  showContextMenu(e, n) {
    return qe(e, n);
  },
  /**
   * Get if there is a menu open now.
   */
  isAnyContextMenuOpen() {
    return gt();
  },
  /**
   * Close the currently open menu
   */
  closeContextMenu: lt,
  //Tools
  transformMenuPosition: yt
}, Gt = {}, Qt = {
  class: "mx-menu-bar-icon-menu",
  viewBox: "0 0 1024 1024",
  version: "1.1",
  xmlns: "http://www.w3.org/2000/svg",
  width: "200",
  height: "200"
};
function qt(e, n) {
  return g(), $("svg", Qt, [...n[0] || (n[0] = [
    N("path", { d: "M133.310936 296.552327l757.206115 0c19.781623 0 35.950949-16.169326 35.950949-35.950949 0-19.781623-15.997312-35.950949-35.950949-35.950949L133.310936 224.650428c-19.781623 0-35.950949 16.169326-35.950949 35.950949C97.359987 280.383 113.529313 296.552327 133.310936 296.552327z" }, null, -1),
    N("path", { d: "M890.51705 476.135058 133.310936 476.135058c-19.781623 0-35.950949 16.169326-35.950949 35.950949 0 19.781623 16.169326 35.950949 35.950949 35.950949l757.206115 0c19.781623 0 35.950949-16.169326 35.950949-35.950949C926.467999 492.304384 910.298673 476.135058 890.51705 476.135058z" }, null, -1),
    N("path", { d: "M890.51705 727.447673 133.310936 727.447673c-19.781623 0-35.950949 15.997312-35.950949 35.950949s16.169326 35.950949 35.950949 35.950949l757.206115 0c19.781623 0 35.950949-15.997312 35.950949-35.950949S910.298673 727.447673 890.51705 727.447673z" }, null, -1)
  ])]);
}
const Jt = /* @__PURE__ */ we(Gt, [["render", qt]]), en = ["onClick", "onMouseenter"], nn = /* @__PURE__ */ oe({
  __name: "MenuBar",
  props: {
    /**
     * Menu options
     */
    options: {
      type: Object,
      default: null
    }
  },
  setup(e) {
    const n = e, u = O(), s = O(!1), f = O([]), t = O(null);
    function w() {
      s.value = !0;
    }
    function d() {
      s.value = !1;
    }
    ye(() => {
      f.value = n.options.items || [];
    }), $e(() => n.options, () => {
      f.value = n.options.items || [];
    });
    let p = null, m = -1;
    function x() {
      m < f.value.length - 1 ? m++ : m = 0, P(m, f.value[m]);
    }
    function H() {
      m > 0 ? m-- : m = f.value.length - 1, P(m, f.value[m]);
    }
    function F(h) {
      const i = n.options.barPopDirection ?? "bl";
      let y = 0, C = 0;
      return i.startsWith("b") ? C = ue(h) + h.offsetHeight : i.startsWith("t") ? C = ue(h) : C = ue(h) + h.offsetHeight / 2, i.endsWith("l") ? y = ae(h) : i.startsWith("r") ? y = ae(h) + h.offsetWidth : y = ae(h) + h.offsetWidth / 2, { x: y, y: C + 5 };
    }
    function P(h, i) {
      var C;
      if (m = h, !i.children)
        return;
      p && (p.closeMenu(), p = null, s.value = !0), t.value = i;
      const y = (C = u.value) == null ? void 0 : C.children[h];
      if (y) {
        const { x: S, y: k } = F(y);
        p = Je.showContextMenu({
          ...n.options,
          items: i.children,
          x: S,
          y: k,
          onKeyFocusMoveLeft() {
            H();
          },
          onKeyFocusMoveRight() {
            x();
          },
          onClose() {
            t.value == i && (s.value = !1, t.value = null), typeof i.onSubMenuClose == "function" && i.onSubMenuClose(void 0);
          }
        }), p && typeof i.onSubMenuOpen == "function" && i.onSubMenuOpen(void 0);
      }
    }
    function v() {
      m = 0;
      const h = u.value;
      if (h) {
        const { x: i, y } = F(h);
        p = Je.showContextMenu({
          ...n.options,
          x: i,
          y
        });
      }
    }
    function M(h, i) {
      i ? (s.value = !0, P(h, i), i.onClick && (i.clickableWhenHasChildren === !0 && i.children && i.children.length > 0 || !i.children || i.children.length === 0) && i.onClick()) : v();
    }
    function R(h, i) {
      s.value && P(h, i);
    }
    return (h, i) => (g(), $("div", {
      class: le([
        "mx-menu-bar",
        e.options.theme ?? "",
        e.options.mini ? "mini" : ""
      ]),
      onFocus: w,
      onBlur: d
    }, [
      j(h.$slots, "prefix"),
      e.options.mini ? (g(), $("div", {
        key: 0,
        ref_key: "menuBarContent",
        ref: u,
        class: "mx-menu-bar-content"
      }, [
        N("div", {
          class: "mx-menu-bar-item",
          onClick: i[0] || (i[0] = (y) => M(0, null))
        }, [
          ce(Jt)
        ])
      ], 512)) : (g(), $("div", {
        key: 1,
        ref_key: "menuBarContent",
        ref: u,
        class: "mx-menu-bar-content"
      }, [
        (g(!0), $(Pe, null, _e(f.value, (y, C) => (g(), $("div", {
          key: C,
          class: le([
            "mx-menu-bar-item",
            y == t.value ? "active" : ""
          ]),
          onClick: (S) => M(C, y),
          onMouseenter: (S) => R(C, y)
        }, Te(y.label), 43, en))), 128))
      ], 512)),
      j(h.$slots, "suffix")
    ], 34));
  }
});
export {
  Ut as ContextMenu,
  Xt as ContextMenuGroup,
  Ae as ContextMenuItem,
  be as ContextMenuSeparator,
  nn as MenuBar,
  Je as default
};
//# sourceMappingURL=vue3-context-menu.es.js.map
