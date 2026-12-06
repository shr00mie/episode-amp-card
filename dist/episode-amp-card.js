var Re = (i) => {
  throw TypeError(i);
};
var ge = (i, e, t) => e.has(i) || Re("Cannot " + t);
var z = (i, e, t) => (ge(i, e, "read from private field"), t ? t.call(i) : e.get(i)), Ae = (i, e, t) => e.has(i) ? Re("Cannot add the same private member more than once") : e instanceof WeakSet ? e.add(i) : e.set(i, t), Oe = (i, e, t, r) => (ge(i, e, "write to private field"), r ? r.call(i, t) : e.set(i, t), t), ve = (i, e, t) => (ge(i, e, "access private method"), t);
/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ie = globalThis, Se = ie.ShadowRoot && (ie.ShadyCSS === void 0 || ie.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, De = Symbol(), Ue = /* @__PURE__ */ new WeakMap();
let Je = class {
  constructor(e, t, r) {
    if (this._$cssResult$ = !0, r !== De) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = t;
  }
  get styleSheet() {
    let e = this.o;
    const t = this.t;
    if (Se && e === void 0) {
      const r = t !== void 0 && t.length === 1;
      r && (e = Ue.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), r && Ue.set(t, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const yt = (i) => new Je(typeof i == "string" ? i : i + "", void 0, De), et = (i, ...e) => {
  const t = i.length === 1 ? i[0] : e.reduce((r, s, n) => r + ((o) => {
    if (o._$cssResult$ === !0) return o.cssText;
    if (typeof o == "number") return o;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + o + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s) + i[n + 1], i[0]);
  return new Je(t, i, De);
}, _t = (i, e) => {
  if (Se) i.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const r = document.createElement("style"), s = ie.litNonce;
    s !== void 0 && r.setAttribute("nonce", s), r.textContent = t.cssText, i.appendChild(r);
  }
}, Ie = Se ? (i) => i : (i) => i instanceof CSSStyleSheet ? ((e) => {
  let t = "";
  for (const r of e.cssRules) t += r.cssText;
  return yt(t);
})(i) : i;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: Et, defineProperty: Mt, getOwnPropertyDescriptor: Ct, getOwnPropertyNames: $t, getOwnPropertySymbols: St, getPrototypeOf: Dt } = Object, _ = globalThis, Ne = _.trustedTypes, zt = Ne ? Ne.emptyScript : "", be = _.reactiveElementPolyfillSupport, V = (i, e) => i, oe = { toAttribute(i, e) {
  switch (e) {
    case Boolean:
      i = i ? zt : null;
      break;
    case Object:
    case Array:
      i = i == null ? i : JSON.stringify(i);
  }
  return i;
}, fromAttribute(i, e) {
  let t = i;
  switch (e) {
    case Boolean:
      t = i !== null;
      break;
    case Number:
      t = i === null ? null : Number(i);
      break;
    case Object:
    case Array:
      try {
        t = JSON.parse(i);
      } catch {
        t = null;
      }
  }
  return t;
} }, ze = (i, e) => !Et(i, e), Ge = { attribute: !0, type: String, converter: oe, reflect: !1, useDefault: !1, hasChanged: ze };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), _.litPropertyMetadata ?? (_.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let H = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ?? (this.l = [])).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, t = Ge) {
    if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
      const r = Symbol(), s = this.getPropertyDescriptor(e, r, t);
      s !== void 0 && Mt(this.prototype, e, s);
    }
  }
  static getPropertyDescriptor(e, t, r) {
    const { get: s, set: n } = Ct(this.prototype, e) ?? { get() {
      return this[t];
    }, set(o) {
      this[t] = o;
    } };
    return { get: s, set(o) {
      const l = s == null ? void 0 : s.call(this);
      n == null || n.call(this, o), this.requestUpdate(e, l, r);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? Ge;
  }
  static _$Ei() {
    if (this.hasOwnProperty(V("elementProperties"))) return;
    const e = Dt(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(V("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(V("properties"))) {
      const t = this.properties, r = [...$t(t), ...St(t)];
      for (const s of r) this.createProperty(s, t[s]);
    }
    const e = this[Symbol.metadata];
    if (e !== null) {
      const t = litPropertyMetadata.get(e);
      if (t !== void 0) for (const [r, s] of t) this.elementProperties.set(r, s);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [t, r] of this.elementProperties) {
      const s = this._$Eu(t, r);
      s !== void 0 && this._$Eh.set(s, t);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(e) {
    const t = [];
    if (Array.isArray(e)) {
      const r = new Set(e.flat(1 / 0).reverse());
      for (const s of r) t.unshift(Ie(s));
    } else e !== void 0 && t.push(Ie(e));
    return t;
  }
  static _$Eu(e, t) {
    const r = t.attribute;
    return r === !1 ? void 0 : typeof r == "string" ? r : typeof e == "string" ? e.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    var e;
    this._$ES = new Promise((t) => this.enableUpdating = t), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), (e = this.constructor.l) == null || e.forEach((t) => t(this));
  }
  addController(e) {
    var t;
    (this._$EO ?? (this._$EO = /* @__PURE__ */ new Set())).add(e), this.renderRoot !== void 0 && this.isConnected && ((t = e.hostConnected) == null || t.call(e));
  }
  removeController(e) {
    var t;
    (t = this._$EO) == null || t.delete(e);
  }
  _$E_() {
    const e = /* @__PURE__ */ new Map(), t = this.constructor.elementProperties;
    for (const r of t.keys()) this.hasOwnProperty(r) && (e.set(r, this[r]), delete this[r]);
    e.size > 0 && (this._$Ep = e);
  }
  createRenderRoot() {
    const e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return _t(e, this.constructor.elementStyles), e;
  }
  connectedCallback() {
    var e;
    this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this.enableUpdating(!0), (e = this._$EO) == null || e.forEach((t) => {
      var r;
      return (r = t.hostConnected) == null ? void 0 : r.call(t);
    });
  }
  enableUpdating(e) {
  }
  disconnectedCallback() {
    var e;
    (e = this._$EO) == null || e.forEach((t) => {
      var r;
      return (r = t.hostDisconnected) == null ? void 0 : r.call(t);
    });
  }
  attributeChangedCallback(e, t, r) {
    this._$AK(e, r);
  }
  _$ET(e, t) {
    var n;
    const r = this.constructor.elementProperties.get(e), s = this.constructor._$Eu(e, r);
    if (s !== void 0 && r.reflect === !0) {
      const o = (((n = r.converter) == null ? void 0 : n.toAttribute) !== void 0 ? r.converter : oe).toAttribute(t, r.type);
      this._$Em = e, o == null ? this.removeAttribute(s) : this.setAttribute(s, o), this._$Em = null;
    }
  }
  _$AK(e, t) {
    var n, o;
    const r = this.constructor, s = r._$Eh.get(e);
    if (s !== void 0 && this._$Em !== s) {
      const l = r.getPropertyOptions(s), a = typeof l.converter == "function" ? { fromAttribute: l.converter } : ((n = l.converter) == null ? void 0 : n.fromAttribute) !== void 0 ? l.converter : oe;
      this._$Em = s;
      const c = a.fromAttribute(t, l.type);
      this[s] = c ?? ((o = this._$Ej) == null ? void 0 : o.get(s)) ?? c, this._$Em = null;
    }
  }
  requestUpdate(e, t, r, s = !1, n) {
    var o;
    if (e !== void 0) {
      const l = this.constructor;
      if (s === !1 && (n = this[e]), r ?? (r = l.getPropertyOptions(e)), !((r.hasChanged ?? ze)(n, t) || r.useDefault && r.reflect && n === ((o = this._$Ej) == null ? void 0 : o.get(e)) && !this.hasAttribute(l._$Eu(e, r)))) return;
      this.C(e, t, r);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, t, { useDefault: r, reflect: s, wrapped: n }, o) {
    r && !(this._$Ej ?? (this._$Ej = /* @__PURE__ */ new Map())).has(e) && (this._$Ej.set(e, o ?? t ?? this[e]), n !== !0 || o !== void 0) || (this._$AL.has(e) || (this.hasUpdated || r || (t = void 0), this._$AL.set(e, t)), s === !0 && this._$Em !== e && (this._$Eq ?? (this._$Eq = /* @__PURE__ */ new Set())).add(e));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (t) {
      Promise.reject(t);
    }
    const e = this.scheduleUpdate();
    return e != null && await e, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    var r;
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this._$Ep) {
        for (const [n, o] of this._$Ep) this[n] = o;
        this._$Ep = void 0;
      }
      const s = this.constructor.elementProperties;
      if (s.size > 0) for (const [n, o] of s) {
        const { wrapped: l } = o, a = this[n];
        l !== !0 || this._$AL.has(n) || a === void 0 || this.C(n, void 0, o, a);
      }
    }
    let e = !1;
    const t = this._$AL;
    try {
      e = this.shouldUpdate(t), e ? (this.willUpdate(t), (r = this._$EO) == null || r.forEach((s) => {
        var n;
        return (n = s.hostUpdate) == null ? void 0 : n.call(s);
      }), this.update(t)) : this._$EM();
    } catch (s) {
      throw e = !1, this._$EM(), s;
    }
    e && this._$AE(t);
  }
  willUpdate(e) {
  }
  _$AE(e) {
    var t;
    (t = this._$EO) == null || t.forEach((r) => {
      var s;
      return (s = r.hostUpdated) == null ? void 0 : s.call(r);
    }), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(e)), this.updated(e);
  }
  _$EM() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(e) {
    return !0;
  }
  update(e) {
    this._$Eq && (this._$Eq = this._$Eq.forEach((t) => this._$ET(t, this[t]))), this._$EM();
  }
  updated(e) {
  }
  firstUpdated(e) {
  }
};
H.elementStyles = [], H.shadowRootOptions = { mode: "open" }, H[V("elementProperties")] = /* @__PURE__ */ new Map(), H[V("finalized")] = /* @__PURE__ */ new Map(), be == null || be({ ReactiveElement: H }), (_.reactiveElementVersions ?? (_.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const W = globalThis, je = (i) => i, ae = W.trustedTypes, Le = ae ? ae.createPolicy("lit-html", { createHTML: (i) => i }) : void 0, tt = "$lit$", y = `lit$${Math.random().toFixed(9).slice(2)}$`, it = "?" + y, Ht = `<${it}>`, D = document, Z = () => D.createComment(""), q = (i) => i === null || typeof i != "object" && typeof i != "function", He = Array.isArray, Pt = (i) => He(i) || typeof (i == null ? void 0 : i[Symbol.iterator]) == "function", we = `[ 	
\f\r]`, G = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Ve = /-->/g, We = />/g, M = RegExp(`>|${we}(?:([^\\s"'>=/]+)(${we}*=${we}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Ye = /'/g, Fe = /"/g, rt = /^(?:script|style|textarea|title)$/i, Tt = (i) => (e, ...t) => ({ _$litType$: i, strings: e, values: t }), E = Tt(1), B = Symbol.for("lit-noChange"), h = Symbol.for("lit-nothing"), Ze = /* @__PURE__ */ new WeakMap(), $ = D.createTreeWalker(D, 129);
function st(i, e) {
  if (!He(i) || !i.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Le !== void 0 ? Le.createHTML(e) : e;
}
const kt = (i, e) => {
  const t = i.length - 1, r = [];
  let s, n = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", o = G;
  for (let l = 0; l < t; l++) {
    const a = i[l];
    let c, u, d = -1, b = 0;
    for (; b < a.length && (o.lastIndex = b, u = o.exec(a), u !== null); ) b = o.lastIndex, o === G ? u[1] === "!--" ? o = Ve : u[1] !== void 0 ? o = We : u[2] !== void 0 ? (rt.test(u[2]) && (s = RegExp("</" + u[2], "g")), o = M) : u[3] !== void 0 && (o = M) : o === M ? u[0] === ">" ? (o = s ?? G, d = -1) : u[1] === void 0 ? d = -2 : (d = o.lastIndex - u[2].length, c = u[1], o = u[3] === void 0 ? M : u[3] === '"' ? Fe : Ye) : o === Fe || o === Ye ? o = M : o === Ve || o === We ? o = G : (o = M, s = void 0);
    const x = o === M && i[l + 1].startsWith("/>") ? " " : "";
    n += o === G ? a + Ht : d >= 0 ? (r.push(c), a.slice(0, d) + tt + a.slice(d) + y + x) : a + y + (d === -2 ? l : x);
  }
  return [st(i, n + (i[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), r];
};
class Q {
  constructor({ strings: e, _$litType$: t }, r) {
    let s;
    this.parts = [];
    let n = 0, o = 0;
    const l = e.length - 1, a = this.parts, [c, u] = kt(e, t);
    if (this.el = Q.createElement(c, r), $.currentNode = this.el.content, t === 2 || t === 3) {
      const d = this.el.content.firstChild;
      d.replaceWith(...d.childNodes);
    }
    for (; (s = $.nextNode()) !== null && a.length < l; ) {
      if (s.nodeType === 1) {
        if (s.hasAttributes()) for (const d of s.getAttributeNames()) if (d.endsWith(tt)) {
          const b = u[o++], x = s.getAttribute(d).split(y), ee = /([.?@])?(.*)/.exec(b);
          a.push({ type: 1, index: n, name: ee[2], strings: x, ctor: ee[1] === "." ? Rt : ee[1] === "?" ? Ot : ee[1] === "@" ? Ut : de }), s.removeAttribute(d);
        } else d.startsWith(y) && (a.push({ type: 6, index: n }), s.removeAttribute(d));
        if (rt.test(s.tagName)) {
          const d = s.textContent.split(y), b = d.length - 1;
          if (b > 0) {
            s.textContent = ae ? ae.emptyScript : "";
            for (let x = 0; x < b; x++) s.append(d[x], Z()), $.nextNode(), a.push({ type: 2, index: ++n });
            s.append(d[b], Z());
          }
        }
      } else if (s.nodeType === 8) if (s.data === it) a.push({ type: 2, index: n });
      else {
        let d = -1;
        for (; (d = s.data.indexOf(y, d + 1)) !== -1; ) a.push({ type: 7, index: n }), d += y.length - 1;
      }
      n++;
    }
  }
  static createElement(e, t) {
    const r = D.createElement("template");
    return r.innerHTML = e, r;
  }
}
function R(i, e, t = i, r) {
  var o, l;
  if (e === B) return e;
  let s = r !== void 0 ? (o = t._$Co) == null ? void 0 : o[r] : t._$Cl;
  const n = q(e) ? void 0 : e._$litDirective$;
  return (s == null ? void 0 : s.constructor) !== n && ((l = s == null ? void 0 : s._$AO) == null || l.call(s, !1), n === void 0 ? s = void 0 : (s = new n(i), s._$AT(i, t, r)), r !== void 0 ? (t._$Co ?? (t._$Co = []))[r] = s : t._$Cl = s), s !== void 0 && (e = R(i, s._$AS(i, e.values), s, r)), e;
}
class Bt {
  constructor(e, t) {
    this._$AV = [], this._$AN = void 0, this._$AD = e, this._$AM = t;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(e) {
    const { el: { content: t }, parts: r } = this._$AD, s = ((e == null ? void 0 : e.creationScope) ?? D).importNode(t, !0);
    $.currentNode = s;
    let n = $.nextNode(), o = 0, l = 0, a = r[0];
    for (; a !== void 0; ) {
      if (o === a.index) {
        let c;
        a.type === 2 ? c = new X(n, n.nextSibling, this, e) : a.type === 1 ? c = new a.ctor(n, a.name, a.strings, this, e) : a.type === 6 && (c = new It(n, this, e)), this._$AV.push(c), a = r[++l];
      }
      o !== (a == null ? void 0 : a.index) && (n = $.nextNode(), o++);
    }
    return $.currentNode = D, s;
  }
  p(e) {
    let t = 0;
    for (const r of this._$AV) r !== void 0 && (r.strings !== void 0 ? (r._$AI(e, r, t), t += r.strings.length - 2) : r._$AI(e[t])), t++;
  }
}
class X {
  get _$AU() {
    var e;
    return ((e = this._$AM) == null ? void 0 : e._$AU) ?? this._$Cv;
  }
  constructor(e, t, r, s) {
    this.type = 2, this._$AH = h, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = r, this.options = s, this._$Cv = (s == null ? void 0 : s.isConnected) ?? !0;
  }
  get parentNode() {
    let e = this._$AA.parentNode;
    const t = this._$AM;
    return t !== void 0 && (e == null ? void 0 : e.nodeType) === 11 && (e = t.parentNode), e;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(e, t = this) {
    e = R(this, e, t), q(e) ? e === h || e == null || e === "" ? (this._$AH !== h && this._$AR(), this._$AH = h) : e !== this._$AH && e !== B && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : Pt(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== h && q(this._$AH) ? this._$AA.nextSibling.data = e : this.T(D.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    var n;
    const { values: t, _$litType$: r } = e, s = typeof r == "number" ? this._$AC(e) : (r.el === void 0 && (r.el = Q.createElement(st(r.h, r.h[0]), this.options)), r);
    if (((n = this._$AH) == null ? void 0 : n._$AD) === s) this._$AH.p(t);
    else {
      const o = new Bt(s, this), l = o.u(this.options);
      o.p(t), this.T(l), this._$AH = o;
    }
  }
  _$AC(e) {
    let t = Ze.get(e.strings);
    return t === void 0 && Ze.set(e.strings, t = new Q(e)), t;
  }
  k(e) {
    He(this._$AH) || (this._$AH = [], this._$AR());
    const t = this._$AH;
    let r, s = 0;
    for (const n of e) s === t.length ? t.push(r = new X(this.O(Z()), this.O(Z()), this, this.options)) : r = t[s], r._$AI(n), s++;
    s < t.length && (this._$AR(r && r._$AB.nextSibling, s), t.length = s);
  }
  _$AR(e = this._$AA.nextSibling, t) {
    var r;
    for ((r = this._$AP) == null ? void 0 : r.call(this, !1, !0, t); e !== this._$AB; ) {
      const s = je(e).nextSibling;
      je(e).remove(), e = s;
    }
  }
  setConnected(e) {
    var t;
    this._$AM === void 0 && (this._$Cv = e, (t = this._$AP) == null || t.call(this, e));
  }
}
class de {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, t, r, s, n) {
    this.type = 1, this._$AH = h, this._$AN = void 0, this.element = e, this.name = t, this._$AM = s, this.options = n, r.length > 2 || r[0] !== "" || r[1] !== "" ? (this._$AH = Array(r.length - 1).fill(new String()), this.strings = r) : this._$AH = h;
  }
  _$AI(e, t = this, r, s) {
    const n = this.strings;
    let o = !1;
    if (n === void 0) e = R(this, e, t, 0), o = !q(e) || e !== this._$AH && e !== B, o && (this._$AH = e);
    else {
      const l = e;
      let a, c;
      for (e = n[0], a = 0; a < n.length - 1; a++) c = R(this, l[r + a], t, a), c === B && (c = this._$AH[a]), o || (o = !q(c) || c !== this._$AH[a]), c === h ? e = h : e !== h && (e += (c ?? "") + n[a + 1]), this._$AH[a] = c;
    }
    o && !s && this.j(e);
  }
  j(e) {
    e === h ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class Rt extends de {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === h ? void 0 : e;
  }
}
class Ot extends de {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== h);
  }
}
class Ut extends de {
  constructor(e, t, r, s, n) {
    super(e, t, r, s, n), this.type = 5;
  }
  _$AI(e, t = this) {
    if ((e = R(this, e, t, 0) ?? h) === B) return;
    const r = this._$AH, s = e === h && r !== h || e.capture !== r.capture || e.once !== r.once || e.passive !== r.passive, n = e !== h && (r === h || s);
    s && this.element.removeEventListener(this.name, this, r), n && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    var t;
    typeof this._$AH == "function" ? this._$AH.call(((t = this.options) == null ? void 0 : t.host) ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class It {
  constructor(e, t, r) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = r;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    R(this, e);
  }
}
const xe = W.litHtmlPolyfillSupport;
xe == null || xe(Q, X), (W.litHtmlVersions ?? (W.litHtmlVersions = [])).push("3.3.3");
const Nt = (i, e, t) => {
  const r = (t == null ? void 0 : t.renderBefore) ?? e;
  let s = r._$litPart$;
  if (s === void 0) {
    const n = (t == null ? void 0 : t.renderBefore) ?? null;
    r._$litPart$ = s = new X(e.insertBefore(Z(), n), n, void 0, t ?? {});
  }
  return s._$AI(i), s;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const S = globalThis;
class T extends H {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    var t;
    const e = super.createRenderRoot();
    return (t = this.renderOptions).renderBefore ?? (t.renderBefore = e.firstChild), e;
  }
  update(e) {
    const t = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = Nt(t, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    var e;
    super.connectedCallback(), (e = this._$Do) == null || e.setConnected(!0);
  }
  disconnectedCallback() {
    var e;
    super.disconnectedCallback(), (e = this._$Do) == null || e.setConnected(!1);
  }
  render() {
    return B;
  }
}
var Xe;
T._$litElement$ = !0, T.finalized = !0, (Xe = S.litElementHydrateSupport) == null || Xe.call(S, { LitElement: T });
const ye = S.litElementPolyfillSupport;
ye == null || ye({ LitElement: T });
(S.litElementVersions ?? (S.litElementVersions = [])).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const nt = (i) => (e, t) => {
  t !== void 0 ? t.addInitializer(() => {
    customElements.define(i, e);
  }) : customElements.define(i, e);
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Gt = { attribute: !0, type: String, converter: oe, reflect: !1, hasChanged: ze }, jt = (i = Gt, e, t) => {
  const { kind: r, metadata: s } = t;
  let n = globalThis.litPropertyMetadata.get(s);
  if (n === void 0 && globalThis.litPropertyMetadata.set(s, n = /* @__PURE__ */ new Map()), r === "setter" && ((i = Object.create(i)).wrapped = !0), n.set(t.name, i), r === "accessor") {
    const { name: o } = t;
    return { set(l) {
      const a = e.get.call(this);
      e.set.call(this, l), this.requestUpdate(o, a, i, !0, l);
    }, init(l) {
      return l !== void 0 && this.C(o, void 0, i, l), l;
    } };
  }
  if (r === "setter") {
    const { name: o } = t;
    return function(l) {
      const a = this[o];
      e.call(this, l), this.requestUpdate(o, a, i, !0, l);
    };
  }
  throw Error("Unsupported decorator location: " + r);
};
function he(i) {
  return (e, t) => typeof t == "object" ? jt(i, e, t) : ((r, s, n) => {
    const o = s.hasOwnProperty(n);
    return s.constructor.createProperty(n, r), o ? Object.getOwnPropertyDescriptor(s, n) : void 0;
  })(i, e, t);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function Pe(i) {
  return he({ ...i, state: !0, attribute: !1 });
}
const Lt = "data:image/png;base64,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", qe = 0, Vt = 100;
function ot(i) {
  return Number.isNaN(i) ? qe : Math.min(Vt, Math.max(qe, i));
}
function Wt(i, e, t) {
  if (e < 0 || e >= i.length || t === 0)
    return i.map((s) => ({ ...s }));
  const r = i[e].group;
  return i.map((s) => s.group !== r ? { ...s } : {
    ...s,
    volume: ot(s.volume + t)
  });
}
function Yt(i, e, t) {
  if (e < 0 || e >= i.length)
    return i.map((o) => ({ ...o }));
  const r = i[e].volume, n = ot(t) - r;
  return Wt(i, e, n);
}
function Ft(i, e, t) {
  if (e < 0 || e >= i.length)
    return i.map((s) => ({ ...s }));
  const r = i.find(
    (s, n) => n !== e && s.group === t
  );
  return i.map((s, n) => n !== e ? { ...s } : {
    ...s,
    group: t,
    source: (r == null ? void 0 : r.source) ?? s.source
  });
}
var w, K, _e;
class Zt extends HTMLElement {
  constructor() {
    super(...arguments);
    Ae(this, K);
    Ae(this, w, null);
  }
  static get observedAttributes() {
    return ["header"];
  }
  get header() {
    return this.getAttribute("header");
  }
  set header(t) {
    if (t == null || t === "") {
      this.removeAttribute("header");
      return;
    }
    this.setAttribute("header", t);
  }
  connectedCallback() {
    if (this.shadowRoot)
      return;
    const t = this.attachShadow({ mode: "open" });
    t.innerHTML = `
      <style>
        :host {
          display: block;
          background: var(
            --ha-card-background,
            var(--card-background-color, #1a1c1e)
          );
          border-radius: var(--ha-card-border-radius, 12px);
          border: var(--ha-card-border-width, 1px) solid
            var(--ha-card-border-color, var(--divider-color, #3a3d42));
          box-shadow: var(--ha-card-box-shadow, none);
          color: var(--primary-text-color, #f0f0f0);
          overflow: visible;
        }
        .header {
          display: none;
          margin: 0;
          padding: 16px 16px 0;
          font-size: var(--ha-card-header-font-size, 1.2em);
          color: var(--ha-card-header-color, var(--primary-text-color, #f0f0f0));
          font-weight: 500;
        }
        .header[data-visible] {
          display: block;
        }
        .content {
          display: block;
        }
      </style>
      <h1 class="header" part="header"></h1>
      <div class="content"><slot></slot></div>
    `, Oe(this, w, t.querySelector(".header")), ve(this, K, _e).call(this);
  }
  attributeChangedCallback() {
    ve(this, K, _e).call(this);
  }
}
w = new WeakMap(), K = new WeakSet(), _e = function() {
  if (!z(this, w))
    return;
  const t = this.getAttribute("header");
  t ? (z(this, w).textContent = t, z(this, w).setAttribute("data-visible", "")) : (z(this, w).textContent = "", z(this, w).removeAttribute("data-visible"));
};
function qt() {
  customElements.get("ha-card") || customElements.define("ha-card", Zt);
}
const re = [
  "a",
  "b",
  "c",
  "d",
  "e",
  "f"
], at = "episode_rsp", te = ["None", "Sonos"], Qt = {
  A: "a",
  B: "b",
  C: "c",
  D: "d",
  E: "e",
  F: "f"
};
function se() {
  return [
    {
      id: "zone-1",
      name: "Zone 1",
      power: !0,
      source: "Sonos",
      volume: 70,
      group: "a",
      sources: [...te]
    },
    {
      id: "zone-2",
      name: "Zone 2",
      power: !0,
      source: "Sonos",
      volume: 55,
      group: "b",
      sources: [...te]
    },
    {
      id: "zone-3",
      name: "Zone 3",
      power: !0,
      source: "Sonos",
      volume: 40,
      group: "c",
      sources: [...te]
    },
    {
      id: "zone-4",
      name: "Zone 4",
      power: !0,
      source: "Sonos",
      volume: 40,
      group: "c",
      sources: [...te]
    }
  ];
}
function Ee(i) {
  return i.map((e) => ({
    ...e,
    sources: [...e.sources]
  }));
}
function Kt(i) {
  if (typeof i == "string") {
    const e = i.toLowerCase();
    if (re.includes(e))
      return e;
    const t = Qt[i.toUpperCase()];
    if (t)
      return t;
  }
  return typeof i == "number" && i >= 0 && i < re.length ? re[i] : "a";
}
function Xt(i) {
  return i.toUpperCase();
}
function Jt(i, e) {
  var n, o, l;
  if ((n = e.entities) != null && n.length)
    return [...e.entities];
  const t = e.entity;
  if (!t || !(i != null && i.states[t]))
    return [];
  const r = (l = (o = i.entities) == null ? void 0 : o[t]) == null ? void 0 : l.device_id;
  if (!r || !i.entities)
    return [t];
  const s = Object.values(i.entities).filter((a) => {
    var c;
    return !((c = a == null ? void 0 : a.entity_id) != null && c.startsWith("media_player.")) || a.device_id !== r || a.disabled_by || a.hidden_by || a.platform && a.platform !== at ? !1 : !!i.states[a.entity_id];
  }).map((a) => a.entity_id);
  return s.length ? s : [t];
}
function ei(i) {
  const e = i.attributes.volume_level;
  return typeof e != "number" || Number.isNaN(e) ? 0 : Math.round(Math.min(1, Math.max(0, e)) * 100);
}
function ti(i) {
  const e = i.attributes.source_list;
  if (Array.isArray(e) && e.length)
    return e.map(String);
  const t = i.attributes.source;
  return t ? [String(t)] : ["None"];
}
function ii(i) {
  var s;
  const e = i.attributes.episode_output_group_label ?? i.attributes.episode_output_group, t = i.attributes.source, r = ti(i);
  return {
    id: i.entity_id,
    entityId: i.entity_id,
    name: ((s = i.attributes.friendly_name) == null ? void 0 : s.replace(/^Episode\s+/u, "")) ?? i.entity_id,
    power: i.state !== "off" && i.state !== "unavailable",
    source: t ? String(t) : "None",
    volume: ei(i),
    group: Kt(e),
    sources: r.includes("None") ? r : ["None", ...r]
  };
}
function Qe(i) {
  const e = i.attributes.episode_zone_index;
  return typeof e == "number" ? e : Number.MAX_SAFE_INTEGER;
}
function ri(i, e) {
  if (!i)
    return null;
  const t = Jt(i, e);
  if (!t.length)
    return null;
  const r = t.map((s) => i.states[s]).filter((s) => !!s);
  return r.length ? (r.sort((s, n) => {
    const o = Qe(s) - Qe(n);
    return o !== 0 ? o : s.entity_id.localeCompare(n.entity_id);
  }), r.map(ii)) : null;
}
function Y(i) {
  var e;
  return !!(i != null && i.entity || (e = i == null ? void 0 : i.entities) != null && e.length);
}
const lt = et`
  :host {
    display: block;
    --ea-chassis: var(--card-background-color, #1a1c1e);
    --ea-chassis-raised: #24272b;
    --ea-chassis-inset: #121416;
    --ea-divider: var(--divider-color, #3a3d42);
    --ea-text: var(--primary-text-color, #f0f0f0);
    --ea-text-muted: var(--secondary-text-color, #9a9a9a);
    --ea-accent: var(--primary-color, #f5a623);
    --ea-meter: #3ec6ff;
    --ea-metal: #c5c8ce;
    --ea-metal-dark: #8a8e96;
    /* Integer px avoids subpixel shimmer. */
    --power-size: 38px;
    --brand-mark-height: var(--power-size);
    color: var(--ea-text);
    font-family: var(
      --ha-font-family-body,
      "Segoe UI",
      system-ui,
      sans-serif
    );
  }

  ha-card {
    width: max-content;
    max-width: 100%;
    margin-inline: auto;
    background:
      linear-gradient(
        180deg,
        rgba(255, 255, 255, 0.04) 0%,
        transparent 28%,
        rgba(0, 0, 0, 0.25) 100%
      ),
      repeating-linear-gradient(
        90deg,
        transparent,
        transparent 2px,
        rgba(255, 255, 255, 0.015) 2px,
        rgba(255, 255, 255, 0.015) 3px
      ),
      var(--ea-chassis);
  }

  .brand-header {
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 0.65rem 1rem 0.2rem;
  }

  /* 3× raster of cropped icon, shown at power button height. */
  .brand-mark {
    display: block;
    height: var(--brand-mark-height);
    width: auto;
  }

  .card-status {
    margin: 0 1.25rem 0.5rem;
    font-size: 0.85rem;
    color: var(--ea-text-muted);
    text-align: center;
  }

  .card-status code {
    font-size: 0.9em;
    color: var(--ea-text);
  }

  .mixer {
    display: grid;
    grid-template-columns: repeat(var(--zone-count, 4), max-content);
    justify-content: center;
    gap: 0;
    width: max-content;
    max-width: 100%;
    margin-inline: auto;
    padding: 0.75rem 0 1rem;
  }

  episode-zone-strip {
    display: flex;
    flex-direction: column;
    box-sizing: border-box;
    min-width: 0;
    min-height: 0;
    height: 100%;
    /* 10px from source edge to inter-zone divider. */
    padding-inline: 10px;
    border-inline-end: 1px solid
      color-mix(in srgb, var(--ea-divider) 70%, transparent);
  }

  episode-zone-strip:first-child {
    /* 20px from zone 1 source edge to card left border. */
    padding-inline-start: 20px;
  }

  episode-zone-strip:last-child {
    /* 20px from zone 4 source edge to card right border. */
    padding-inline-end: 20px;
    border-inline-end: none;
  }

  .strip {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.65rem;
    padding: 0.5rem 0 0.35rem;
    min-width: 0;
    height: 100%;
  }

  .zone-label {
    margin: 0;
    font-size: 0.78rem;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--ea-text);
    text-align: center;
  }

  .power {
    width: var(--power-size);
    height: var(--power-size);
    border-radius: 50%;
    border: none;
    padding: 0;
    cursor: pointer;
    background:
      radial-gradient(circle at 35% 30%, #3a3d42 0%, #1c1e22 62%, #0d0e10 100%);
    box-shadow:
      inset 0 2px 4px rgba(255, 255, 255, 0.08),
      inset 0 -3px 6px rgba(0, 0, 0, 0.65),
      0 0 0 3px #15171a,
      0 0 0 4px #2e3238;
    color: #4a4e55;
    display: grid;
    place-items: center;
    transition:
      color 160ms ease,
      box-shadow 160ms ease;
  }

  .power svg {
    width: 1.05rem;
    height: 1.05rem;
    display: block;
  }

  .power[aria-pressed="true"] {
    color: var(--ea-accent);
    box-shadow:
      inset 0 2px 4px rgba(255, 255, 255, 0.1),
      inset 0 -3px 6px rgba(0, 0, 0, 0.55),
      0 0 0 3px #15171a,
      0 0 0 4px color-mix(in srgb, var(--ea-accent) 55%, #2e3238),
      0 0 12px color-mix(in srgb, var(--ea-accent) 55%, transparent),
      0 0 22px color-mix(in srgb, var(--ea-accent) 28%, transparent);
  }

  .power:focus-visible,
  .fader-well:focus-visible {
    outline: 2px solid var(--ea-accent);
    outline-offset: 2px;
  }

  .menu-trigger:focus,
  .menu-option:focus {
    outline: none;
  }

  .menu-trigger:focus-visible,
  .menu-option:focus-visible {
    outline: 2px solid var(--ea-accent);
    outline-offset: 1px;
  }

  .field {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 0.5rem;
    min-width: 0;
  }

  .field:has(.menu[data-kind="source"]) {
    width: 6.5rem;
  }

  .field:has(.menu[data-kind="group"]) {
    width: 3.1rem;
  }

  .field-label {
    font-size: 0.65rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--ea-text-muted);
    text-align: center;
  }

  .menu {
    position: relative;
    width: 100%;
  }

  .menu-trigger {
    appearance: none;
    width: 100%;
    border-radius: 0.4rem;
    border: 1px solid #101214;
    color: var(--ea-text);
    font-size: 0.75rem;
    line-height: 1.2;
    padding: 0.35rem 1.15rem;
    text-align: center;
    cursor: pointer;
    background-color: #1a1c20;
    background-image:
      linear-gradient(45deg, transparent 50%, var(--ea-text-muted) 50%),
      linear-gradient(135deg, var(--ea-text-muted) 50%, transparent 50%),
      linear-gradient(180deg, #2c3036 0%, #1a1c20 100%);
    background-position:
      calc(100% - 10px) calc(50% - 2px),
      calc(100% - 6px) calc(50% - 2px),
      0 0;
    background-size:
      4px 4px,
      4px 4px,
      100% 100%;
    background-repeat: no-repeat;
    box-shadow:
      inset 0 1px 0 rgba(255, 255, 255, 0.06),
      0 1px 2px rgba(0, 0, 0, 0.35);
  }

  .menu[data-kind="group"] .menu-trigger {
    padding: 0.35rem 0.85rem;
    letter-spacing: 0.04em;
  }

  .menu-list {
    position: absolute;
    z-index: 5;
    inset-inline: 0;
    top: calc(100% + 0.25rem);
    margin: 0;
    padding: 0.25rem;
    list-style: none;
    border-radius: 0.4rem;
    border: 1px solid #101214;
    background: #1a1c20;
    box-shadow:
      0 8px 18px rgba(0, 0, 0, 0.45),
      inset 0 1px 0 rgba(255, 255, 255, 0.05);
  }

  .menu-option {
    appearance: none;
    width: 100%;
    border: none;
    border-radius: 0.3rem;
    background: #1a1c20;
    color: #f0f0f0;
    font-size: 0.75rem;
    text-align: center;
    padding: 0.4rem 0.45rem;
    cursor: pointer;
  }

  .menu-option:hover,
  .menu-option:focus-visible {
    background: #2a2f36;
    color: #f0f0f0;
  }

  .menu-option[data-selected="true"] {
    background: color-mix(in srgb, var(--ea-accent) 22%, #1a1c20);
    color: #f0f0f0;
  }

  .fader-block {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-start;
    gap: 0.45rem;
    width: 100%;
  }

  .fader-row {
    --fader-travel: 14.5rem;
    --fader-well-width: 2.1rem;
    --fader-thumb-across: 1.55rem;
    --fader-thumb-along: 0.85rem;
    --meter-width: 0.55rem;
    --meter-gap: 0.45rem;
    position: relative;
    width: 100%;
    height: var(--fader-travel);
  }

  .meter {
    position: absolute;
    top: 0;
    /* Sit just left of the centered well without shifting the well. */
    right: calc(50% + var(--fader-well-width) / 2 + var(--meter-gap));
    width: var(--meter-width);
    height: var(--fader-travel);
    box-sizing: border-box;
    display: flex;
    flex-direction: column-reverse;
    gap: 1px;
    /* Match thumb travel inset so LED fill aligns with thumb center. */
    padding: calc(var(--fader-thumb-along) / 2) 0;
  }

  .meter-seg {
    flex: 1 1 0;
    border-radius: 0.5px;
    background: #1b1e22;
    box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.45);
  }

  .meter-seg[data-on] {
    background: linear-gradient(
      180deg,
      color-mix(in srgb, var(--ea-meter) 85%, white),
      var(--ea-meter)
    );
    box-shadow:
      0 0 4px color-mix(in srgb, var(--ea-meter) 70%, transparent),
      inset 0 0 0 1px color-mix(in srgb, var(--ea-meter) 40%, white);
  }

  .fader-well {
    --fader-volume: 0;
    position: absolute;
    top: 0;
    left: 50%;
    transform: translateX(-50%);
    width: var(--fader-well-width);
    height: var(--fader-travel);
    border-radius: 0.55rem;
    background:
      linear-gradient(90deg, #0c0d0f 0%, #1a1c20 45%, #0c0d0f 100%);
    box-shadow:
      inset 0 0 0 1px #050607,
      inset 3px 0 6px rgba(0, 0, 0, 0.55),
      inset -2px 0 4px rgba(255, 255, 255, 0.03),
      0 1px 0 rgba(255, 255, 255, 0.04);
    cursor: pointer;
    touch-action: none;
    user-select: none;
  }

  .fader-groove {
    position: absolute;
    top: calc(var(--fader-thumb-along) / 2);
    bottom: calc(var(--fader-thumb-along) / 2);
    left: 50%;
    width: 0.28rem;
    transform: translateX(-50%);
    border-radius: 999px;
    background: #050607;
    box-shadow:
      inset 0 0 3px rgba(0, 0, 0, 0.9),
      0 0 0 1px rgba(255, 255, 255, 0.04);
    pointer-events: none;
  }

  .fader-thumb {
    position: absolute;
    left: 50%;
    bottom: calc(
      var(--fader-volume) * (100% - var(--fader-thumb-along)) / 100
    );
    width: var(--fader-thumb-across);
    height: var(--fader-thumb-along);
    transform: translateX(-50%);
    border-radius: 0.18rem;
    border: 1px solid #6f737c;
    background:
      repeating-linear-gradient(
        90deg,
        #9a9ea6 0 1px,
        #d0d3d9 1px 2px
      ),
      linear-gradient(180deg, #e8eaee 0%, #a0a4ac 48%, #6e727a 100%);
    box-shadow:
      0 2px 4px rgba(0, 0, 0, 0.55),
      inset 0 1px 0 rgba(255, 255, 255, 0.55),
      inset 0 -1px 0 rgba(0, 0, 0, 0.35);
    pointer-events: none;
  }

  .volume-readout {
    font-variant-numeric: tabular-nums;
    font-size: 0.75rem;
    color: var(--ea-text-muted);
    letter-spacing: 0.04em;
  }

  .volume-readout strong {
    color: var(--ea-text);
    font-weight: 600;
  }

  /* Dim without opacity on the fader (opacity changed painted thumb size). */
  .strip[data-powered="false"] .menu-trigger {
    opacity: 0.45;
  }

  .strip[data-powered="false"] .fader-well {
    filter: brightness(0.55);
  }

  .strip[data-powered="false"] .meter-seg[data-on] {
    background: #3a3d42;
    box-shadow: none;
  }

  .strip[data-powered="false"] .volume-readout {
    opacity: 0.45;
  }

  @media (prefers-reduced-motion: reduce) {
    .power {
      transition: none;
    }
  }

  @media (max-width: 640px) {
    .mixer {
      grid-template-columns: repeat(2, max-content);
      min-height: unset;
    }

    episode-zone-strip {
      padding-inline: 10px;
    }

    episode-zone-strip:nth-child(2n-1) {
      padding-inline-start: 20px;
    }

    episode-zone-strip:nth-child(2n) {
      padding-inline-end: 20px;
      border-inline-end: none;
    }

    episode-zone-strip:nth-child(-n + 2) {
      border-block-end: 1px solid
        color-mix(in srgb, var(--ea-divider) 70%, transparent);
      margin-block-end: 0.35rem;
      padding-block-end: 0.35rem;
    }

    .fader-row {
      --fader-travel: 12rem;
      height: var(--fader-travel);
    }
  }
`;
var si = Object.defineProperty, ni = Object.getOwnPropertyDescriptor, ct = (i) => {
  throw TypeError(i);
}, ue = (i, e, t, r) => {
  for (var s = r > 1 ? void 0 : r ? ni(e, t) : e, n = i.length - 1, o; n >= 0; n--)
    (o = i[n]) && (s = (r ? o(e, t, s) : o(s)) || s);
  return r && s && si(e, t, s), s;
}, Te = (i, e, t) => e.has(i) || ct("Cannot " + t), f = (i, e, t) => (Te(i, e, "read from private field"), e.get(i)), j = (i, e, t) => e.has(i) ? ct("Cannot add the same private member more than once") : e instanceof WeakSet ? e.add(i) : e.set(i, t), dt = (i, e, t, r) => (Te(i, e, "write to private field"), e.set(i, t), t), g = (i, e, t) => (Te(i, e, "access private method"), t), v, p, Me, ht, ut, ne, pe, ke, pt, fe, O, Ce, ft, mt;
const Ke = 32;
let U = class extends T {
  constructor() {
    super(...arguments), j(this, p), this.index = 0, this._openMenu = null, j(this, v, null), j(this, ne, (i) => {
      if (!this._openMenu)
        return;
      const e = i.composedPath();
      e.includes(this) && e.some(
        (r) => r instanceof HTMLElement && r.classList.contains("menu")
      ) || (this._openMenu = null);
    }), j(this, fe, (i) => {
      f(this, v) && g(this, p, pe).call(this, g(this, p, ke).call(this, f(this, v), i.clientY));
    }), j(this, O, (i) => {
      if (f(this, v))
        try {
          f(this, v).releasePointerCapture(i.pointerId);
        } catch {
        }
      g(this, p, Ce).call(this);
    });
  }
  connectedCallback() {
    super.connectedCallback(), window.addEventListener("pointerdown", f(this, ne), !0);
  }
  disconnectedCallback() {
    g(this, p, Ce).call(this), window.removeEventListener("pointerdown", f(this, ne), !0), super.disconnectedCallback();
  }
  render() {
    const i = this.zone;
    if (!i)
      return h;
    const e = Math.round(i.volume), t = Math.round(i.volume / 100 * Ke);
    return E`
      <div
        class="strip"
        data-powered=${i.power ? "true" : "false"}
        data-group=${i.group}
      >
        <p class="zone-label">${i.name}</p>

        <button
          class="power"
          type="button"
          aria-label="${i.name} power"
          aria-pressed=${i.power ? "true" : "false"}
          title=${i.power ? "Power on" : "Power off"}
          @click=${g(this, p, mt)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path
              fill="currentColor"
              d="M13 3h-2v10h2V3zm4.83 2.17-1.42 1.42A6.92 6.92 0 0 1 19 12a7 7 0 1 1-14 0c0-2.16.98-4.1 2.53-5.41L6.11 5.17A8.96 8.96 0 0 0 3 12a9 9 0 1 0 18 0c0-2.74-1.23-5.2-3.17-6.83z"
            />
          </svg>
        </button>

        <div class="field">
          <span class="field-label" id="source-label-${i.id}">Source</span>
          ${g(this, p, Me).call(this, {
      kind: "source",
      labelId: `source-label-${i.id}`,
      ariaLabel: `${i.name} source`,
      display: i.source,
      options: i.sources.map((r) => ({
        value: r,
        label: r,
        selected: i.source === r
      }))
    })}
        </div>

        <div class="fader-block">
          <div class="fader-row">
            <div
              class="meter"
              role="img"
              aria-label="${i.name} level ${e} percent"
            >
              ${Array.from({ length: Ke }, (r, s) => {
      const n = s < t;
      return E`<span
                  class="meter-seg"
                  ?data-on=${n}
                ></span>`;
    })}
            </div>

            <div
              class="fader-well"
              role="slider"
              tabindex="0"
              aria-label="${i.name} volume"
              aria-valuemin="0"
              aria-valuemax="100"
              aria-valuenow=${e}
              aria-valuetext="${e} percent"
              style=${`--fader-volume: ${e}`}
              @pointerdown=${g(this, p, pt)}
              @keydown=${g(this, p, ft)}
            >
              <div class="fader-groove" aria-hidden="true"></div>
              <div class="fader-thumb" aria-hidden="true"></div>
            </div>
          </div>

          <div class="volume-readout">
            <strong>${e}</strong>%
          </div>
        </div>

        <div class="field">
          <span class="field-label" id="group-label-${i.id}">Group</span>
          ${g(this, p, Me).call(this, {
      kind: "group",
      labelId: `group-label-${i.id}`,
      ariaLabel: `${i.name} zone group`,
      display: i.group.toUpperCase(),
      options: re.map((r) => ({
        value: r,
        label: r.toUpperCase(),
        selected: i.group === r
      }))
    })}
        </div>
      </div>
    `;
  }
};
v = /* @__PURE__ */ new WeakMap();
p = /* @__PURE__ */ new WeakSet();
Me = function(i) {
  const e = this._openMenu === i.kind;
  return E`
      <div class="menu" data-kind=${i.kind}>
        <button
          class="menu-trigger"
          type="button"
          aria-labelledby=${i.labelId}
          aria-label="${i.ariaLabel}, ${i.display}"
          aria-haspopup="listbox"
          aria-expanded=${e ? "true" : "false"}
          @click=${(t) => g(this, p, ht).call(this, i.kind, t)}
        >
          <span>${i.display}</span>
        </button>
        ${e ? E`
              <ul
                class="menu-list"
                role="listbox"
                aria-label=${i.ariaLabel}
              >
                ${i.options.map(
    (t) => E`
                    <li role="presentation">
                      <button
                        class="menu-option"
                        type="button"
                        role="option"
                        aria-selected=${t.selected ? "true" : "false"}
                        data-selected=${t.selected ? "true" : "false"}
                        @click=${(r) => g(this, p, ut).call(this, i.kind, t.value, r)}
                      >
                        ${t.label}
                      </button>
                    </li>
                  `
  )}
              </ul>
            ` : h}
      </div>
    `;
};
ht = function(i, e) {
  e.stopPropagation(), this._openMenu = this._openMenu === i ? null : i;
};
ut = function(i, e, t) {
  if (t.stopPropagation(), this._openMenu = null, i === "source") {
    this.dispatchEvent(
      new CustomEvent("zone-source", {
        detail: { index: this.index, source: e },
        bubbles: !0,
        composed: !0
      })
    );
    return;
  }
  this.dispatchEvent(
    new CustomEvent("zone-group", {
      detail: { index: this.index, group: e },
      bubbles: !0,
      composed: !0
    })
  );
};
ne = /* @__PURE__ */ new WeakMap();
pe = function(i) {
  this.dispatchEvent(
    new CustomEvent("zone-volume", {
      detail: { index: this.index, volume: i },
      bubbles: !0,
      composed: !0
    })
  );
};
ke = function(i, e) {
  const t = i.getBoundingClientRect(), r = i.querySelector(".fader-thumb"), s = r ? r.getBoundingClientRect().height : t.height * 0.06, n = Math.max(t.height - s, 1), o = e - t.top - s / 2, l = Math.min(Math.max(o, 0), n);
  return Math.round(100 - l / n * 100);
};
pt = function(i) {
  i.preventDefault(), i.stopPropagation(), this._openMenu = null;
  const e = i.currentTarget;
  dt(this, v, e), e.setPointerCapture(i.pointerId), g(this, p, pe).call(this, g(this, p, ke).call(this, e, i.clientY)), e.addEventListener("pointermove", f(this, fe)), e.addEventListener("pointerup", f(this, O)), e.addEventListener("pointercancel", f(this, O));
};
fe = /* @__PURE__ */ new WeakMap();
O = /* @__PURE__ */ new WeakMap();
Ce = function() {
  f(this, v) && (f(this, v).removeEventListener("pointermove", f(this, fe)), f(this, v).removeEventListener("pointerup", f(this, O)), f(this, v).removeEventListener("pointercancel", f(this, O)), dt(this, v, null));
};
ft = function(i) {
  const e = i.shiftKey ? 10 : 1;
  let t;
  switch (i.key) {
    case "ArrowUp":
    case "ArrowRight":
      t = Math.min(100, this.zone.volume + e);
      break;
    case "ArrowDown":
    case "ArrowLeft":
      t = Math.max(0, this.zone.volume - e);
      break;
    case "Home":
      t = 0;
      break;
    case "End":
      t = 100;
      break;
    case "PageUp":
      t = Math.min(100, this.zone.volume + 10);
      break;
    case "PageDown":
      t = Math.max(0, this.zone.volume - 10);
      break;
    default:
      return;
  }
  i.preventDefault(), i.stopPropagation(), g(this, p, pe).call(this, t);
};
mt = function(i) {
  i.stopPropagation(), this._openMenu = null, this.dispatchEvent(
    new CustomEvent("zone-power", {
      detail: { index: this.index, power: !this.zone.power },
      bubbles: !0,
      composed: !0
    })
  );
};
U.styles = [
  lt,
  et`
      :host {
        display: flex;
        flex-direction: column;
        width: 100%;
        height: 100%;
      }
    `
];
ue([
  he({ attribute: !1 })
], U.prototype, "zone", 2);
ue([
  he({ type: Number })
], U.prototype, "index", 2);
ue([
  Pe()
], U.prototype, "_openMenu", 2);
U = ue([
  nt("episode-zone-strip")
], U);
var oi = Object.defineProperty, ai = Object.getOwnPropertyDescriptor, gt = (i) => {
  throw TypeError(i);
}, me = (i, e, t, r) => {
  for (var s = r > 1 ? void 0 : r ? ai(e, t) : e, n = i.length - 1, o; n >= 0; n--)
    (o = i[n]) && (s = (r ? o(e, t, s) : o(s)) || s);
  return r && s && oi(e, t, s), s;
}, Be = (i, e, t) => e.has(i) || gt("Cannot " + t), P = (i, e, t) => (Be(i, e, "read from private field"), e.get(i)), L = (i, e, t) => e.has(i) ? gt("Cannot add the same private member more than once") : e instanceof WeakSet ? e.add(i) : e.set(i, t), C = (i, e, t, r) => (Be(i, e, "write to private field"), e.set(i, t), t), A = (i, e, t) => (Be(i, e, "access private method"), t), k, F, le, I, m, ce, J, At, vt, $e, bt, wt;
const xt = "episode-amp-card", li = "Episode Amplifier", ci = "Multi-zone volume, power, source, and group controls for Episode EA-RSP amplifiers.";
let N = class extends T {
  constructor() {
    super(...arguments), L(this, m), this._zones = se(), L(this, k, !1), L(this, F, 0), L(this, le, 0), L(this, I, null);
  }
  static getStubConfig() {
    return {
      entity: "media_player.episode_zone_1"
    };
  }
  setConfig(i) {
    var e;
    if (!i || typeof i != "object")
      throw new Error("Invalid configuration for episode-amp-card");
    this._config = {
      ...i,
      entities: i.entities ? [...i.entities] : void 0,
      zones: i.zones ? Ee(i.zones) : void 0
    }, Y(this._config) ? A(this, m, ce).call(this) : this._zones = Ee(
      (e = this._config.zones) != null && e.length ? this._config.zones : se()
    );
  }
  getCardSize() {
    return Math.max(3, 2 + Math.ceil(this._zones.length / 2));
  }
  getGridOptions() {
    return {
      columns: 12,
      rows: "auto",
      min_columns: 6
    };
  }
  willUpdate(i) {
    i.has("hass") && Y(this._config) && A(this, m, ce).call(this);
  }
  firstUpdated() {
    qt(), this._config || this.setConfig({ zones: se() });
  }
  render() {
    const e = Y(this._config) && this.hass && this._zones.every((t) => !t.entityId);
    return E`
      <ha-card>
        <div class="brand-header">
          <img
            class="brand-mark"
            src=${Lt}
            alt="Episode"
            draggable="false"
          />
        </div>
        ${e ? E`<p class="card-status">
              Zone media players not found. Check
              <code>entity</code> / <code>entities</code> in the card config.
            </p>` : h}
        <div
          class="mixer"
          role="group"
          aria-label="Amplifier zones"
          style=${`--zone-count: ${Math.max(this._zones.length, 1)}`}
        >
          ${this._zones.map(
      (t, r) => E`
              <episode-zone-strip
                .zone=${t}
                .index=${r}
                @zone-power=${A(this, m, At)}
                @zone-source=${A(this, m, vt)}
                @zone-volume=${A(this, m, bt)}
                @zone-group=${A(this, m, wt)}
              ></episode-zone-strip>
            `
    )}
        </div>
      </ha-card>
    `;
  }
};
k = /* @__PURE__ */ new WeakMap();
F = /* @__PURE__ */ new WeakMap();
le = /* @__PURE__ */ new WeakMap();
I = /* @__PURE__ */ new WeakMap();
m = /* @__PURE__ */ new WeakSet();
ce = function() {
  var e, t;
  if (P(this, k))
    return;
  const i = ri(this.hass, this._config ?? {});
  if (i != null && i.length) {
    this._zones = i;
    return;
  }
  if (Y(this._config)) {
    this._zones = [];
    return;
  }
  this._zones = Ee(
    (t = (e = this._config) == null ? void 0 : e.zones) != null && t.length ? this._config.zones : se()
  );
};
J = function(i, e, t, r) {
  const s = this.hass;
  !(s != null && s.callService) || !r || s.callService(i, e, t, { entity_id: r });
};
At = function(i) {
  const { index: e, power: t } = i.detail, r = this._zones[e];
  r && (this._zones = this._zones.map(
    (s, n) => n === e ? { ...s, power: t } : s
  ), A(this, m, J).call(this, "media_player", t ? "turn_on" : "turn_off", void 0, r.entityId));
};
vt = function(i) {
  const { index: e, source: t } = i.detail, r = this._zones[e];
  r && (this._zones = this._zones.map(
    (s, n) => n === e ? { ...s, source: t } : s
  ), A(this, m, J).call(this, "media_player", "select_source", { source: t }, r.entityId));
};
$e = function() {
  const i = P(this, I);
  this._zones.forEach((e, t) => {
    e.entityId && (i && e.volume === i[t] || A(this, m, J).call(this, "media_player", "volume_set", { volume_level: e.volume / 100 }, e.entityId));
  }), C(this, I, this._zones.map((e) => e.volume));
};
bt = function(i) {
  const { index: e, volume: t } = i.detail;
  P(this, k) || C(this, I, this._zones.map((r) => r.volume)), C(this, k, !0), this._zones = Yt(this._zones, e, t), window.clearTimeout(P(this, F)), C(this, F, window.setTimeout(() => {
    A(this, m, $e).call(this);
  }, 120)), window.clearTimeout(P(this, le)), C(this, le, window.setTimeout(() => {
    window.clearTimeout(P(this, F)), A(this, m, $e).call(this), C(this, k, !1), C(this, I, null), Y(this._config) && A(this, m, ce).call(this);
  }, 400));
};
wt = function(i) {
  const { index: e, group: t } = i.detail, r = this._zones[e];
  r && (this._zones = Ft(this._zones, e, t), A(this, m, J).call(this, at, "set_output_group", { group: Xt(t) }, r.entityId));
};
N.styles = lt;
me([
  he({ attribute: !1 })
], N.prototype, "hass", 2);
me([
  Pe()
], N.prototype, "_config", 2);
me([
  Pe()
], N.prototype, "_zones", 2);
N = me([
  nt(xt)
], N);
window.customCards = window.customCards || [];
window.customCards.push({
  type: xt,
  name: li,
  description: ci,
  preview: !0
});
export {
  ci as CARD_DESCRIPTION,
  li as CARD_NAME,
  xt as CARD_TYPE,
  N as EpisodeAmpCard,
  se as createDraftZones
};
