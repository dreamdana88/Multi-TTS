// @__NO_SIDE_EFFECTS__
function ii(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const pe = {}, Xt = [], Ft = () => {
}, _o = () => !1, as = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), ls = (e) => e.startsWith("onUpdate:"), Ze = Object.assign, vo = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, Zr = Object.prototype.hasOwnProperty, ue = (e, t) => Zr.call(e, t), X = Array.isArray, Yt = (e) => Vn(e) === "[object Map]", on = (e) => Vn(e) === "[object Set]", wi = (e) => Vn(e) === "[object Date]", le = (e) => typeof e == "function", be = (e) => typeof e == "string", it = (e) => typeof e == "symbol", me = (e) => e !== null && typeof e == "object", yo = (e) => (me(e) || le(e)) && le(e.then) && le(e.catch), bo = Object.prototype.toString, Vn = (e) => bo.call(e), Qr = (e) => Vn(e).slice(8, -1), xo = (e) => Vn(e) === "[object Object]", oi = (e) => be(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, gn = /* @__PURE__ */ ii(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), cs = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return ((n) => t[n] || (t[n] = e(n)));
}, qr = /-\w/g, Je = cs(
  (e) => e.replace(qr, (t) => t.slice(1).toUpperCase())
), ea = /\B([A-Z])/g, Ht = cs(
  (e) => e.replace(ea, "-$1").toLowerCase()
), To = cs((e) => e.charAt(0).toUpperCase() + e.slice(1)), xs = cs(
  (e) => e ? `on${To(e)}` : ""
), st = (e, t) => !Object.is(e, t), Wn = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, wo = (e, t, n, s = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: s,
    value: n
  });
}, us = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let Si;
const ds = () => Si || (Si = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function ri(e) {
  if (X(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const s = e[n], i = be(s) ? ia(s) : ri(s);
      if (i)
        for (const o in i)
          t[o] = i[o];
    }
    return t;
  } else if (be(e) || me(e))
    return e;
}
const ta = /;(?![^(]*\))/g, na = /:([^]+)/, sa = /\/\*[^]*?\*\//g;
function ia(e) {
  const t = {};
  return e.replace(sa, "").split(ta).forEach((n) => {
    if (n) {
      const s = n.split(na);
      s.length > 1 && (t[s[0].trim()] = s[1].trim());
    }
  }), t;
}
function et(e) {
  let t = "";
  if (be(e))
    t = e;
  else if (X(e))
    for (let n = 0; n < e.length; n++) {
      const s = et(e[n]);
      s && (t += s + " ");
    }
  else if (me(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
const oa = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", ra = /* @__PURE__ */ ii(oa);
function So(e) {
  return !!e || e === "";
}
function aa(e, t) {
  if (e.length !== t.length) return !1;
  let n = !0;
  for (let s = 0; n && s < e.length; s++)
    n = Rt(e[s], t[s]);
  return n;
}
function Rt(e, t) {
  if (e === t) return !0;
  let n = wi(e), s = wi(t);
  if (n || s)
    return n && s ? e.getTime() === t.getTime() : !1;
  if (n = it(e), s = it(t), n || s)
    return e === t;
  if (n = X(e), s = X(t), n || s)
    return n && s ? aa(e, t) : !1;
  if (n = me(e), s = me(t), n || s) {
    if (!n || !s)
      return !1;
    const i = Object.keys(e).length, o = Object.keys(t).length;
    if (i !== o)
      return !1;
    for (const r in e) {
      const a = e.hasOwnProperty(r), l = t.hasOwnProperty(r);
      if (a && !l || !a && l || !Rt(e[r], t[r]))
        return !1;
    }
  }
  return String(e) === String(t);
}
function ai(e, t) {
  return e.findIndex((n) => Rt(n, t));
}
const Eo = (e) => !!(e && e.__v_isRef === !0), U = (e) => be(e) ? e : e == null ? "" : X(e) || me(e) && (e.toString === bo || !le(e.toString)) ? Eo(e) ? U(e.value) : JSON.stringify(e, Ao, 2) : String(e), Ao = (e, t) => Eo(t) ? Ao(e, t.value) : Yt(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [s, i], o) => (n[Ts(s, o) + " =>"] = i, n),
    {}
  )
} : on(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => Ts(n))
} : it(t) ? Ts(t) : me(t) && !X(t) && !xo(t) ? String(t) : t, Ts = (e, t = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    it(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e
  );
};
let Se;
class la {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !t && Se && (Se.active ? (this.parent = Se, this.index = (Se.scopes || (Se.scopes = [])).push(
      this
    ) - 1) : (this._active = !1, this._warnOnRun = !1));
  }
  get active() {
    return this._active;
  }
  pause() {
    if (this._active) {
      this._isPaused = !0;
      let t, n;
      if (this.scopes) {
        const s = this.scopes.slice();
        for (t = 0, n = s.length; t < n; t++)
          s[t].pause();
      }
      for (t = 0, n = this.effects.length; t < n; t++)
        this.effects[t].pause();
    }
  }
  /**
   * Resumes the effect scope, including all child scopes and effects.
   */
  resume() {
    if (this._active && this._isPaused) {
      this._isPaused = !1;
      let t, n;
      if (this.scopes) {
        const i = this.scopes.slice();
        for (t = 0, n = i.length; t < n; t++)
          i[t].resume();
      }
      const s = this.effects.slice();
      for (t = 0, n = s.length; t < n; t++)
        s[t].resume();
    }
  }
  run(t) {
    if (this._active) {
      const n = Se;
      try {
        return Se = this, t();
      } finally {
        Se = n;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = Se, Se = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    if (this._on > 0 && --this._on === 0) {
      if (Se === this)
        Se = this.prevScope;
      else {
        let t = Se;
        for (; t; ) {
          if (t.prevScope === this) {
            t.prevScope = this.prevScope;
            break;
          }
          t = t.prevScope;
        }
      }
      this.prevScope = void 0;
    }
  }
  stop(t) {
    if (this._active) {
      this._active = !1;
      let n, s;
      for (n = 0, s = this.effects.length; n < s; n++)
        this.effects[n].stop();
      for (this.effects.length = 0, n = 0, s = this.cleanups.length; n < s; n++)
        this.cleanups[n]();
      if (this.cleanups.length = 0, this.scopes) {
        const i = this.scopes.slice();
        for (n = 0, s = i.length; n < s; n++)
          i[n].stop(!0);
        this.scopes.length = 0;
      }
      if (!this.detached && this.parent && !t) {
        const i = this.parent.scopes.pop();
        i && i !== this && (this.parent.scopes[this.index] = i, i.index = this.index);
      }
      this.parent = void 0;
    }
  }
}
function ca() {
  return Se;
}
let fe;
const ws = /* @__PURE__ */ new WeakSet();
class Io {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, Se && (Se.active ? Se.effects.push(this) : this.flags &= -2);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, ws.has(this) && (ws.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Co(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, Ei(this), Po(this);
    const t = fe, n = Xe;
    fe = this, Xe = !0;
    try {
      return this.fn();
    } finally {
      Ro(this), fe = t, Xe = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        ui(t);
      this.deps = this.depsTail = void 0, Ei(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? ws.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    js(this) && this.run();
  }
  get dirty() {
    return js(this);
  }
}
let Mo = 0, _n, vn;
function Co(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = vn, vn = e;
    return;
  }
  e.next = _n, _n = e;
}
function li() {
  Mo++;
}
function ci() {
  if (--Mo > 0)
    return;
  if (vn) {
    let t = vn;
    for (vn = void 0; t; ) {
      const n = t.next;
      t.next = void 0, t.flags &= -9, t = n;
    }
  }
  let e;
  for (; _n; ) {
    let t = _n;
    for (_n = void 0; t; ) {
      const n = t.next;
      if (t.next = void 0, t.flags &= -9, t.flags & 1)
        try {
          t.trigger();
        } catch (s) {
          e || (e = s);
        }
      t = n;
    }
  }
  if (e) throw e;
}
function Po(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Ro(e) {
  let t, n = e.depsTail, s = n;
  for (; s; ) {
    const i = s.prevDep;
    s.version === -1 ? (s === n && (n = i), ui(s), ua(s)) : t = s, s.dep.activeLink = s.prevActiveLink, s.prevActiveLink = void 0, s = i;
  }
  e.deps = t, e.depsTail = n;
}
function js(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (Vo(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function Vo(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === wn) || (e.globalVersion = wn, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !js(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = fe, s = Xe;
  fe = e, Xe = !0;
  try {
    Po(e);
    const i = e.fn(e._value);
    (t.version === 0 || st(i, e._value)) && (e.flags |= 128, e._value = i, t.version++);
  } catch (i) {
    throw t.version++, i;
  } finally {
    fe = n, Xe = s, Ro(e), e.flags &= -3;
  }
}
function ui(e, t = !1) {
  const { dep: n, prevSub: s, nextSub: i } = e;
  if (s && (s.nextSub = i, e.prevSub = void 0), i && (i.prevSub = s, e.nextSub = void 0), n.subs === e && (n.subs = s, !s && n.computed)) {
    n.computed.flags &= -5;
    for (let o = n.computed.deps; o; o = o.nextDep)
      ui(o, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function ua(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let Xe = !0;
const No = [];
function Vt() {
  No.push(Xe), Xe = !1;
}
function Nt() {
  const e = No.pop();
  Xe = e === void 0 ? !0 : e;
}
function Ei(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const n = fe;
    fe = void 0;
    try {
      t();
    } finally {
      fe = n;
    }
  }
}
let wn = 0;
class da {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class di {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!fe || !Xe || fe === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== fe)
      n = this.activeLink = new da(fe, this), fe.deps ? (n.prevDep = fe.depsTail, fe.depsTail.nextDep = n, fe.depsTail = n) : fe.deps = fe.depsTail = n, ko(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const s = n.nextDep;
      s.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = s), n.prevDep = fe.depsTail, n.nextDep = void 0, fe.depsTail.nextDep = n, fe.depsTail = n, fe.deps === n && (fe.deps = s);
    }
    return n;
  }
  trigger(t) {
    this.version++, wn++, this.notify(t);
  }
  notify(t) {
    li();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      ci();
    }
  }
}
function ko(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let s = t.deps; s; s = s.nextDep)
        ko(s);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const Bs = /* @__PURE__ */ new WeakMap(), Ut = /* @__PURE__ */ Symbol(
  ""
), Hs = /* @__PURE__ */ Symbol(
  ""
), Sn = /* @__PURE__ */ Symbol(
  ""
);
function Ee(e, t, n) {
  if (Xe && fe) {
    let s = Bs.get(e);
    s || Bs.set(e, s = /* @__PURE__ */ new Map());
    let i = s.get(n);
    i || (s.set(n, i = new di()), i.map = s, i.key = n), i.track();
  }
}
function mt(e, t, n, s, i, o) {
  const r = Bs.get(e);
  if (!r) {
    wn++;
    return;
  }
  const a = (l) => {
    l && l.trigger();
  };
  if (li(), t === "clear")
    r.forEach(a);
  else {
    const l = X(e), m = l && oi(n);
    if (l && n === "length") {
      const d = Number(s);
      r.forEach((g, x) => {
        (x === "length" || x === Sn || !it(x) && x >= d) && a(g);
      });
    } else
      switch ((n !== void 0 || r.has(void 0)) && a(r.get(n)), m && a(r.get(Sn)), t) {
        case "add":
          l ? m && a(r.get("length")) : (a(r.get(Ut)), Yt(e) && a(r.get(Hs)));
          break;
        case "delete":
          l || (a(r.get(Ut)), Yt(e) && a(r.get(Hs)));
          break;
        case "set":
          Yt(e) && a(r.get(Ut));
          break;
      }
  }
  ci();
}
function Kt(e) {
  const t = /* @__PURE__ */ oe(e);
  return t === e ? t : (Ee(t, "iterate", Sn), /* @__PURE__ */ Be(e) ? t : t.map(Ye));
}
function fs(e) {
  return Ee(e = /* @__PURE__ */ oe(e), "iterate", Sn), e;
}
function tt(e, t) {
  return /* @__PURE__ */ yt(e) ? tn(/* @__PURE__ */ jt(e) ? Ye(t) : t) : Ye(t);
}
const fa = {
  __proto__: null,
  [Symbol.iterator]() {
    return Ss(this, Symbol.iterator, (e) => tt(this, e));
  },
  concat(...e) {
    return Kt(this).concat(
      ...e.map((t) => X(t) ? Kt(t) : t)
    );
  },
  entries() {
    return Ss(this, "entries", (e) => (e[1] = tt(this, e[1]), e));
  },
  every(e, t) {
    return at(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return at(
      this,
      "filter",
      e,
      t,
      (n) => n.map((s) => tt(this, s)),
      arguments
    );
  },
  find(e, t) {
    return at(
      this,
      "find",
      e,
      t,
      (n) => tt(this, n),
      arguments
    );
  },
  findIndex(e, t) {
    return at(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return at(
      this,
      "findLast",
      e,
      t,
      (n) => tt(this, n),
      arguments
    );
  },
  findLastIndex(e, t) {
    return at(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return at(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return Es(this, "includes", e);
  },
  indexOf(...e) {
    return Es(this, "indexOf", e);
  },
  join(e) {
    return Kt(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return Es(this, "lastIndexOf", e);
  },
  map(e, t) {
    return at(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return cn(this, "pop");
  },
  push(...e) {
    return cn(this, "push", e);
  },
  reduce(e, ...t) {
    return Ai(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return Ai(this, "reduceRight", e, t);
  },
  shift() {
    return cn(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return at(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return cn(this, "splice", e);
  },
  toReversed() {
    return Kt(this).toReversed();
  },
  toSorted(e) {
    return Kt(this).toSorted(e);
  },
  toSpliced(...e) {
    return Kt(this).toSpliced(...e);
  },
  unshift(...e) {
    return cn(this, "unshift", e);
  },
  values() {
    return Ss(this, "values", (e) => tt(this, e));
  }
};
function Ss(e, t, n) {
  const s = fs(e), i = s[t]();
  return s !== e && !/* @__PURE__ */ Be(e) && (i._next = i.next, i.next = () => {
    const o = i._next();
    return o.done || (o.value = n(o.value)), o;
  }), i;
}
const pa = Array.prototype;
function at(e, t, n, s, i, o) {
  const r = fs(e), a = r !== e && !/* @__PURE__ */ Be(e), l = r[t];
  if (l !== pa[t]) {
    const g = l.apply(e, o);
    return a ? Ye(g) : g;
  }
  let m = n;
  r !== e && (a ? m = function(g, x) {
    return n.call(this, tt(e, g), x, e);
  } : n.length > 2 && (m = function(g, x) {
    return n.call(this, g, x, e);
  }));
  const d = l.call(r, m, s);
  return a && i ? i(d) : d;
}
function Ai(e, t, n, s) {
  const i = fs(e), o = i !== e && !/* @__PURE__ */ Be(e);
  let r = n, a = !1;
  i !== e && (o ? (a = s.length === 0, r = function(m, d, g) {
    return a && (a = !1, m = tt(e, m)), n.call(this, m, tt(e, d), g, e);
  }) : n.length > 3 && (r = function(m, d, g) {
    return n.call(this, m, d, g, e);
  }));
  const l = i[t](r, ...s);
  return a ? tt(e, l) : l;
}
function Es(e, t, n) {
  const s = /* @__PURE__ */ oe(e);
  Ee(s, "iterate", Sn);
  const i = s[t](...n);
  return (i === -1 || i === !1) && /* @__PURE__ */ mi(n[0]) ? (n[0] = /* @__PURE__ */ oe(n[0]), s[t](...n)) : i;
}
function cn(e, t, n = []) {
  Vt(), li();
  const s = (/* @__PURE__ */ oe(e))[t].apply(e, n);
  return ci(), Nt(), s;
}
const ma = /* @__PURE__ */ ii("__proto__,__v_isRef,__isVue"), Lo = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(it)
);
function ha(e) {
  it(e) || (e = String(e));
  const t = /* @__PURE__ */ oe(this);
  return Ee(t, "has", e), t.hasOwnProperty(e);
}
class Oo {
  constructor(t = !1, n = !1) {
    this._isReadonly = t, this._isShallow = n;
  }
  get(t, n, s) {
    if (n === "__v_skip") return t.__v_skip;
    const i = this._isReadonly, o = this._isShallow;
    if (n === "__v_isReactive")
      return !i;
    if (n === "__v_isReadonly")
      return i;
    if (n === "__v_isShallow")
      return o;
    if (n === "__v_raw")
      return s === (i ? o ? Ea : Fo : o ? Go : $o).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(s) ? t : void 0;
    const r = X(t);
    if (!i) {
      let l;
      if (r && (l = fa[n]))
        return l;
      if (n === "hasOwnProperty")
        return ha;
    }
    const a = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      /* @__PURE__ */ Ce(t) ? t : s
    );
    if ((it(n) ? Lo.has(n) : ma(n)) || (i || Ee(t, "get", n), o))
      return a;
    if (/* @__PURE__ */ Ce(a)) {
      const l = r && oi(n) ? a : a.value;
      return i && me(l) ? /* @__PURE__ */ zs(l) : l;
    }
    return me(a) ? i ? /* @__PURE__ */ zs(a) : /* @__PURE__ */ Jt(a) : a;
  }
}
class Do extends Oo {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, s, i) {
    let o = t[n];
    const r = X(t) && oi(n);
    if (!this._isShallow) {
      const m = /* @__PURE__ */ yt(o);
      if (!/* @__PURE__ */ Be(s) && !/* @__PURE__ */ yt(s) && (o = /* @__PURE__ */ oe(o), s = /* @__PURE__ */ oe(s)), !r && /* @__PURE__ */ Ce(o) && !/* @__PURE__ */ Ce(s))
        return m || (o.value = s), !0;
    }
    const a = r ? Number(n) < t.length : ue(t, n), l = Reflect.set(
      t,
      n,
      s,
      /* @__PURE__ */ Ce(t) ? t : i
    );
    return t === /* @__PURE__ */ oe(i) && l && (a ? st(s, o) && mt(t, "set", n, s) : mt(t, "add", n, s)), l;
  }
  deleteProperty(t, n) {
    const s = ue(t, n);
    t[n];
    const i = Reflect.deleteProperty(t, n);
    return i && s && mt(t, "delete", n, void 0), i;
  }
  has(t, n) {
    const s = Reflect.has(t, n);
    return (!it(n) || !Lo.has(n)) && Ee(t, "has", n), s;
  }
  ownKeys(t) {
    return Ee(
      t,
      "iterate",
      X(t) ? "length" : Ut
    ), Reflect.ownKeys(t);
  }
}
class ga extends Oo {
  constructor(t = !1) {
    super(!0, t);
  }
  set(t, n) {
    return !0;
  }
  deleteProperty(t, n) {
    return !0;
  }
}
const _a = /* @__PURE__ */ new Do(), va = /* @__PURE__ */ new ga(), ya = /* @__PURE__ */ new Do(!0);
const Ks = (e) => e, Ln = (e) => Reflect.getPrototypeOf(e);
function ba(e, t, n) {
  return function(...s) {
    const i = this.__v_raw, o = /* @__PURE__ */ oe(i), r = Yt(o), a = e === "entries" || e === Symbol.iterator && r, l = e === "keys" && r, m = i[e](...s), d = n ? Ks : t ? tn : Ye;
    return !t && Ee(
      o,
      "iterate",
      l ? Hs : Ut
    ), Ze(
      // inheriting all iterator properties
      Object.create(m),
      {
        // iterator protocol
        next() {
          const { value: g, done: x } = m.next();
          return x ? { value: g, done: x } : {
            value: a ? [d(g[0]), d(g[1])] : d(g),
            done: x
          };
        }
      }
    );
  };
}
function On(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function xa(e, t) {
  const n = {
    get(i) {
      const o = this.__v_raw, r = /* @__PURE__ */ oe(o), a = /* @__PURE__ */ oe(i);
      e || (st(i, a) && Ee(r, "get", i), Ee(r, "get", a));
      const { has: l } = Ln(r), m = t ? Ks : e ? tn : Ye;
      if (l.call(r, i))
        return m(o.get(i));
      if (l.call(r, a))
        return m(o.get(a));
      o !== r && o.get(i);
    },
    get size() {
      const i = this.__v_raw;
      return !e && Ee(/* @__PURE__ */ oe(i), "iterate", Ut), i.size;
    },
    has(i) {
      const o = this.__v_raw, r = /* @__PURE__ */ oe(o), a = /* @__PURE__ */ oe(i);
      return e || (st(i, a) && Ee(r, "has", i), Ee(r, "has", a)), i === a ? o.has(i) : o.has(i) || o.has(a);
    },
    forEach(i, o) {
      const r = this, a = r.__v_raw, l = /* @__PURE__ */ oe(a), m = t ? Ks : e ? tn : Ye;
      return !e && Ee(l, "iterate", Ut), a.forEach((d, g) => i.call(o, m(d), m(g), r));
    }
  };
  return Ze(
    n,
    e ? {
      add: On("add"),
      set: On("set"),
      delete: On("delete"),
      clear: On("clear")
    } : {
      add(i) {
        const o = /* @__PURE__ */ oe(this), r = Ln(o), a = /* @__PURE__ */ oe(i), l = !t && !/* @__PURE__ */ Be(i) && !/* @__PURE__ */ yt(i) ? a : i;
        return r.has.call(o, l) || st(i, l) && r.has.call(o, i) || st(a, l) && r.has.call(o, a) || (o.add(l), mt(o, "add", l, l)), this;
      },
      set(i, o) {
        !t && !/* @__PURE__ */ Be(o) && !/* @__PURE__ */ yt(o) && (o = /* @__PURE__ */ oe(o));
        const r = /* @__PURE__ */ oe(this), { has: a, get: l } = Ln(r);
        let m = a.call(r, i);
        m || (i = /* @__PURE__ */ oe(i), m = a.call(r, i));
        const d = l.call(r, i);
        return r.set(i, o), m ? st(o, d) && mt(r, "set", i, o) : mt(r, "add", i, o), this;
      },
      delete(i) {
        const o = /* @__PURE__ */ oe(this), { has: r, get: a } = Ln(o);
        let l = r.call(o, i);
        l || (i = /* @__PURE__ */ oe(i), l = r.call(o, i)), a && a.call(o, i);
        const m = o.delete(i);
        return l && mt(o, "delete", i, void 0), m;
      },
      clear() {
        const i = /* @__PURE__ */ oe(this), o = i.size !== 0, r = i.clear();
        return o && mt(
          i,
          "clear",
          void 0,
          void 0
        ), r;
      }
    }
  ), [
    "keys",
    "values",
    "entries",
    Symbol.iterator
  ].forEach((i) => {
    n[i] = ba(i, e, t);
  }), n;
}
function fi(e, t) {
  const n = xa(e, t);
  return (s, i, o) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_raw" ? s : Reflect.get(
    ue(n, i) && i in s ? n : s,
    i,
    o
  );
}
const Ta = {
  get: /* @__PURE__ */ fi(!1, !1)
}, wa = {
  get: /* @__PURE__ */ fi(!1, !0)
}, Sa = {
  get: /* @__PURE__ */ fi(!0, !1)
};
const $o = /* @__PURE__ */ new WeakMap(), Go = /* @__PURE__ */ new WeakMap(), Fo = /* @__PURE__ */ new WeakMap(), Ea = /* @__PURE__ */ new WeakMap();
function Aa(e) {
  switch (e) {
    case "Object":
    case "Array":
      return 1;
    case "Map":
    case "Set":
    case "WeakMap":
    case "WeakSet":
      return 2;
    default:
      return 0;
  }
}
// @__NO_SIDE_EFFECTS__
function Jt(e) {
  return /* @__PURE__ */ yt(e) ? e : pi(
    e,
    !1,
    _a,
    Ta,
    $o
  );
}
// @__NO_SIDE_EFFECTS__
function Ia(e) {
  return pi(
    e,
    !1,
    ya,
    wa,
    Go
  );
}
// @__NO_SIDE_EFFECTS__
function zs(e) {
  return pi(
    e,
    !0,
    va,
    Sa,
    Fo
  );
}
function pi(e, t, n, s, i) {
  if (!me(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e))
    return e;
  const o = i.get(e);
  if (o)
    return o;
  const r = Aa(Qr(e));
  if (r === 0)
    return e;
  const a = new Proxy(
    e,
    r === 2 ? s : n
  );
  return i.set(e, a), a;
}
// @__NO_SIDE_EFFECTS__
function jt(e) {
  return /* @__PURE__ */ yt(e) ? /* @__PURE__ */ jt(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function yt(e) {
  return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function Be(e) {
  return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function mi(e) {
  return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function oe(e) {
  const t = e && e.__v_raw;
  return t ? /* @__PURE__ */ oe(t) : e;
}
function Ma(e) {
  return !ue(e, "__v_skip") && Object.isExtensible(e) && wo(e, "__v_skip", !0), e;
}
const Ye = (e) => me(e) ? /* @__PURE__ */ Jt(e) : e, tn = (e) => me(e) ? /* @__PURE__ */ zs(e) : e;
// @__NO_SIDE_EFFECTS__
function Ce(e) {
  return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function lt(e) {
  return Ca(e, !1);
}
function Ca(e, t) {
  return /* @__PURE__ */ Ce(e) ? e : new Pa(e, t);
}
class Pa {
  constructor(t, n) {
    this.dep = new di(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : /* @__PURE__ */ oe(t), this._value = n ? t : Ye(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, s = this.__v_isShallow || /* @__PURE__ */ Be(t) || /* @__PURE__ */ yt(t);
    t = s ? t : /* @__PURE__ */ oe(t), st(t, n) && (this._rawValue = t, this._value = s ? t : Ye(t), this.dep.trigger());
  }
}
function ut(e) {
  return /* @__PURE__ */ Ce(e) ? e.value : e;
}
const Ra = {
  get: (e, t, n) => t === "__v_raw" ? e : ut(Reflect.get(e, t, n)),
  set: (e, t, n, s) => {
    const i = e[t];
    return /* @__PURE__ */ Ce(i) && !/* @__PURE__ */ Ce(n) ? (i.value = n, !0) : Reflect.set(e, t, n, s);
  }
};
function Uo(e) {
  return /* @__PURE__ */ jt(e) ? e : new Proxy(e, Ra);
}
class Va {
  constructor(t, n, s) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new di(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = wn - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = s;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    fe !== this)
      return Co(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return Vo(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
// @__NO_SIDE_EFFECTS__
function Na(e, t, n = !1) {
  let s, i;
  return le(e) ? s = e : (s = e.get, i = e.set), new Va(s, i, n);
}
const Dn = {}, Yn = /* @__PURE__ */ new WeakMap();
let Gt;
function ka(e, t = !1, n = Gt) {
  if (n) {
    let s = Yn.get(n);
    s || Yn.set(n, s = []), s.push(e);
  }
}
function La(e, t, n = pe) {
  const { immediate: s, deep: i, once: o, scheduler: r, augmentJob: a, call: l } = n, m = (E) => i ? E : /* @__PURE__ */ Be(E) || i === !1 || i === 0 ? ht(E, 1) : ht(E);
  let d, g, x, w, O = !1, C = !1;
  if (/* @__PURE__ */ Ce(e) ? (g = () => e.value, O = /* @__PURE__ */ Be(e)) : /* @__PURE__ */ jt(e) ? (g = () => m(e), O = !0) : X(e) ? (C = !0, O = e.some((E) => /* @__PURE__ */ jt(E) || /* @__PURE__ */ Be(E)), g = () => e.map((E) => {
    if (/* @__PURE__ */ Ce(E))
      return E.value;
    if (/* @__PURE__ */ jt(E))
      return m(E);
    if (le(E))
      return l ? l(E, 2) : E();
  })) : le(e) ? t ? g = l ? () => l(e, 2) : e : g = () => {
    if (x) {
      Vt();
      try {
        x();
      } finally {
        Nt();
      }
    }
    const E = Gt;
    Gt = d;
    try {
      return l ? l(e, 3, [w]) : e(w);
    } finally {
      Gt = E;
    }
  } : g = Ft, t && i) {
    const E = g, K = i === !0 ? 1 / 0 : i;
    g = () => ht(E(), K);
  }
  const P = ca(), H = () => {
    d.stop(), P && P.active && vo(P.effects, d);
  };
  if (o && t) {
    const E = t;
    t = (...K) => {
      const ne = E(...K);
      return H(), ne;
    };
  }
  let J = C ? new Array(e.length).fill(Dn) : Dn;
  const z = (E) => {
    if (!(!(d.flags & 1) || !d.dirty && !E))
      if (t) {
        const K = d.run();
        if (E || i || O || (C ? K.some((ne, Ve) => st(ne, J[Ve])) : st(K, J))) {
          x && x();
          const ne = Gt;
          Gt = d;
          try {
            const Ve = [
              K,
              // pass undefined as the old value when it's changed for the first time
              J === Dn ? void 0 : C && J[0] === Dn ? [] : J,
              w
            ];
            J = K, l ? l(t, 3, Ve) : (
              // @ts-expect-error
              t(...Ve)
            );
          } finally {
            Gt = ne;
          }
        }
      } else
        d.run();
  };
  return a && a(z), d = new Io(g), d.scheduler = r ? () => r(z, !1) : z, w = (E) => ka(E, !1, d), x = d.onStop = () => {
    const E = Yn.get(d);
    if (E) {
      if (l)
        l(E, 4);
      else
        for (const K of E) K();
      Yn.delete(d);
    }
  }, t ? s ? z(!0) : J = d.run() : r ? r(z.bind(null, !0), !0) : d.run(), H.pause = d.pause.bind(d), H.resume = d.resume.bind(d), H.stop = H, H;
}
function ht(e, t = 1 / 0, n) {
  if (t <= 0 || !me(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, /* @__PURE__ */ Ce(e))
    ht(e.value, t, n);
  else if (X(e))
    for (let s = 0; s < e.length; s++)
      ht(e[s], t, n);
  else if (on(e) || Yt(e))
    e.forEach((s) => {
      ht(s, t, n);
    });
  else if (xo(e)) {
    for (const s in e)
      ht(e[s], t, n);
    for (const s of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, s) && ht(e[s], t, n);
  }
  return e;
}
function Nn(e, t, n, s) {
  try {
    return s ? e(...s) : e();
  } catch (i) {
    ps(i, t, n);
  }
}
function ot(e, t, n, s) {
  if (le(e)) {
    const i = Nn(e, t, n, s);
    return i && yo(i) && i.catch((o) => {
      ps(o, t, n);
    }), i;
  }
  if (X(e)) {
    const i = [];
    for (let o = 0; o < e.length; o++)
      i.push(ot(e[o], t, n, s));
    return i;
  }
}
function ps(e, t, n, s = !0) {
  const i = t ? t.vnode : null, { errorHandler: o, throwUnhandledErrorInProduction: r } = t && t.appContext.config || pe;
  if (t) {
    let a = t.parent;
    const l = t.proxy, m = `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; a; ) {
      const d = a.ec;
      if (d) {
        for (let g = 0; g < d.length; g++)
          if (d[g](e, l, m) === !1)
            return;
      }
      a = a.parent;
    }
    if (o) {
      Vt(), Nn(o, null, 10, [
        e,
        l,
        m
      ]), Nt();
      return;
    }
  }
  Oa(e, n, i, s, r);
}
function Oa(e, t, n, s = !0, i = !1) {
  if (i)
    throw e;
  console.error(e);
}
const Me = [];
let qe = -1;
const Zt = [];
let At = null, zt = 0;
const jo = /* @__PURE__ */ Promise.resolve();
let Zn = null;
function Bo(e) {
  const t = Zn || jo;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function Da(e) {
  let t = qe + 1, n = Me.length;
  for (; t < n; ) {
    const s = t + n >>> 1, i = Me[s], o = En(i);
    o < e || o === e && i.flags & 2 ? t = s + 1 : n = s;
  }
  return t;
}
function hi(e) {
  if (!(e.flags & 1)) {
    const t = En(e), n = Me[Me.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= En(n) ? Me.push(e) : Me.splice(Da(t), 0, e), e.flags |= 1, Ho();
  }
}
function Ho() {
  Zn || (Zn = jo.then(zo));
}
function $a(e) {
  if (!X(e))
    At && e.id === -1 ? At.splice(zt + 1, 0, e) : e.flags & 1 || (Zt.push(e), e.flags |= 1);
  else
    for (let t = 0; t < e.length; t++)
      Zt.push(e[t]);
  Ho();
}
function Ii(e, t, n = qe + 1) {
  for (; n < Me.length; n++) {
    const s = Me[n];
    if (s && s.flags & 2) {
      if (e && s.id !== e.uid)
        continue;
      Me.splice(n, 1), n--, s.flags & 4 && (s.flags &= -2), s(), s.flags & 4 || (s.flags &= -2);
    }
  }
}
function Ko(e) {
  if (Zt.length) {
    const t = [...new Set(Zt)].sort(
      (n, s) => En(n) - En(s)
    );
    if (Zt.length = 0, At) {
      for (let n = 0; n < t.length; n++)
        At.push(t[n]);
      return;
    }
    for (At = t, zt = 0; zt < At.length; zt++) {
      const n = At[zt];
      n.flags & 4 && (n.flags &= -2), n.flags & 8 || n(), n.flags &= -2;
    }
    At = null, zt = 0;
  }
}
const En = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function zo(e) {
  try {
    for (qe = 0; qe < Me.length; qe++) {
      const t = Me[qe];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), Nn(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; qe < Me.length; qe++) {
      const t = Me[qe];
      t && (t.flags &= -2);
    }
    qe = -1, Me.length = 0, Ko(), Zn = null, (Me.length || Zt.length) && zo();
  }
}
let je = null, Wo = null;
function Qn(e) {
  const t = je;
  return je = e, Wo = e && e.type.__scopeId || null, t;
}
function Ga(e, t = je, n) {
  if (!t || e._n)
    return e;
  const s = (...i) => {
    s._d && ki(-1);
    const o = Qn(t), r = Bt.length;
    let a;
    try {
      a = e(...i);
    } finally {
      for (let l = Bt.length; l > r; l--) ur();
      Qn(o), s._d && ki(1);
    }
    return a;
  };
  return s._n = !0, s._c = !0, s._d = !0, s;
}
function G(e, t) {
  if (je === null)
    return e;
  const n = _s(je), s = e.dirs || (e.dirs = []);
  for (let i = 0; i < t.length; i++) {
    let [o, r, a, l = pe] = t[i];
    o && (le(o) && (o = {
      mounted: o,
      updated: o
    }), o.deep && ht(r), s.push({
      dir: o,
      instance: n,
      value: r,
      oldValue: void 0,
      arg: a,
      modifiers: l
    }));
  }
  return e;
}
function Dt(e, t, n, s) {
  const i = e.dirs, o = t && t.dirs;
  for (let r = 0; r < i.length; r++) {
    const a = i[r];
    o && (a.oldValue = o[r].value);
    let l = a.dir[s];
    l && (Vt(), ot(l, n, 8, [
      e.el,
      a,
      e,
      t
    ]), Nt());
  }
}
function Fa(e, t, n = !1) {
  const s = Il();
  if (s || Qt) {
    let i = Qt ? Qt._context.provides : s ? s.parent == null || s.ce ? s.vnode.appContext && s.vnode.appContext.provides : s.parent.provides : void 0;
    if (i && e in i)
      return i[e];
    if (arguments.length > 1)
      return n && le(t) ? t.call(s && s.proxy) : t;
  }
}
const Ua = /* @__PURE__ */ Symbol.for("v-scx"), ja = () => Fa(Ua);
function Ba(e, t, n) {
  return Ha(e, t, n);
}
function Ha(e, t, n = pe) {
  const { immediate: s, deep: i, flush: o, once: r } = n, a = Ze({}, n), l = t && s || !t && o !== "post";
  let m;
  if (Mn) {
    if (o === "sync") {
      const w = ja();
      m = w.__watcherHandles || (w.__watcherHandles = []);
    } else if (!l) {
      const w = () => {
      };
      return w.stop = Ft, w.resume = Ft, w.pause = Ft, w;
    }
  }
  const d = kt;
  a.call = (w, O, C) => ot(w, d, O, C);
  let g = !1;
  o === "post" ? a.scheduler = (w) => {
    Pe(w, d && d.suspense);
  } : o !== "sync" && (g = !0, a.scheduler = (w, O) => {
    O ? w() : hi(w);
  }), a.augmentJob = (w) => {
    t && (w.flags |= 4), g && (w.flags |= 2, d && (w.id = d.uid, w.i = d));
  };
  const x = La(e, t, a);
  return Mn && (m ? m.push(x) : l && x()), x;
}
const Ka = /* @__PURE__ */ Symbol("_vte"), ms = (e) => e.__isTeleport, As = /* @__PURE__ */ Symbol("_leaveCb");
function za(e) {
  let t = e[0];
  if (e.length > 1) {
    for (const n of e)
      if (n.type !== bt) {
        t = n;
        break;
      }
  }
  return t;
}
function Jo(e) {
  if (!Xo(e))
    return ms(e.type) && e.children ? za(e.children) : e;
  if (e.component)
    return e.component.subTree;
  const { shapeFlag: t, children: n } = e;
  if (n) {
    if (t & 16)
      return n[0];
    if (t & 32 && le(n.default))
      return n.default();
  }
}
function gi(e, t) {
  if (e.shapeFlag & 6 && e.component) {
    e.transition = t;
    const n = e.component.subTree;
    gi(
      ms(n.type) && Jo(n) || n,
      t
    );
  } else e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
// @__NO_SIDE_EFFECTS__
function Wa(e, t) {
  return le(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    Ze({ name: e.name }, t, { setup: e })
  ) : e;
}
function Ja(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
function Mi(e, t) {
  let n;
  return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
const qn = /* @__PURE__ */ new WeakMap();
function yn(e, t, n, s, i = !1) {
  if (X(e)) {
    e.forEach(
      (C, P) => yn(
        C,
        t && (X(t) ? t[P] : t),
        n,
        s,
        i
      )
    );
    return;
  }
  if (bn(s) && !i) {
    s.shapeFlag & 512 && s.type.__asyncResolved && s.component.subTree.component && yn(e, t, n, s.component.subTree);
    return;
  }
  const o = s.shapeFlag & 4 ? _s(s.component) : s.el, r = i ? null : o, { i: a, r: l } = e, m = t && t.r, d = a.refs === pe ? a.refs = {} : a.refs, g = a.setupState, x = /* @__PURE__ */ oe(g), w = g === pe ? _o : (C) => Mi(d, C) ? !1 : ue(x, C), O = (C, P) => !(P && Mi(d, P));
  if (m != null && m !== l) {
    if (Ci(t), be(m))
      d[m] = null, w(m) && (g[m] = null);
    else if (/* @__PURE__ */ Ce(m)) {
      const C = t;
      O(m, C.k) && (m.value = null), C.k && (d[C.k] = null);
    }
  }
  if (le(l))
    Nn(l, a, 12, [r, d]);
  else {
    const C = be(l), P = /* @__PURE__ */ Ce(l);
    if (C || P) {
      const H = () => {
        if (e.f) {
          const J = C ? w(l) ? g[l] : d[l] : O() || !e.k ? l.value : d[e.k];
          if (i)
            X(J) && vo(J, o);
          else if (X(J))
            J.includes(o) || J.push(o);
          else if (C)
            d[l] = [o], w(l) && (g[l] = d[l]);
          else {
            const z = [o];
            O(l, e.k) && (l.value = z), e.k && (d[e.k] = z);
          }
        } else C ? (d[l] = r, w(l) && (g[l] = r)) : P && (O(l, e.k) && (l.value = r), e.k && (d[e.k] = r));
      };
      if (r) {
        const J = () => {
          H(), qn.delete(e);
        };
        J.id = -1, qn.set(e, J), Pe(J, n);
      } else
        Ci(e), H();
    }
  }
}
function Ci(e) {
  const t = qn.get(e);
  t && (t.flags |= 8, qn.delete(e));
}
ds().requestIdleCallback;
ds().cancelIdleCallback;
const bn = (e) => !!e.type.__asyncLoader, Xo = (e) => e.type.__isKeepAlive;
function Xa(e, t, n = kt, s = !1) {
  if (n) {
    const i = n[e] || (n[e] = []), o = t.__weh || (t.__weh = (...r) => {
      Vt();
      const a = yi(n), l = ot(t, n, e, r);
      return a(), Nt(), l;
    });
    return s ? i.unshift(o) : i.push(o), o;
  }
}
const Yo = (e) => (t, n = kt) => {
  (!Mn || e === "sp") && Xa(e, (...s) => t(...s), n);
}, Ya = Yo("m"), Za = Yo("um"), Qa = /* @__PURE__ */ Symbol.for("v-ndc");
function he(e, t, n, s) {
  let i;
  const o = n, r = X(e);
  if (r || be(e)) {
    const a = r && /* @__PURE__ */ jt(e);
    let l = !1, m = !1;
    a && (l = !/* @__PURE__ */ Be(e), m = /* @__PURE__ */ yt(e), e = fs(e)), i = new Array(e.length);
    for (let d = 0, g = e.length; d < g; d++)
      i[d] = t(
        l ? m ? tn(Ye(e[d])) : Ye(e[d]) : e[d],
        d,
        void 0,
        o
      );
  } else if (typeof e == "number") {
    i = new Array(e);
    for (let a = 0; a < e; a++)
      i[a] = t(a + 1, a, void 0, o);
  } else if (me(e))
    if (e[Symbol.iterator])
      i = Array.from(
        e,
        (a, l) => t(a, l, void 0, o)
      );
    else {
      const a = Object.keys(e);
      i = new Array(a.length);
      for (let l = 0, m = a.length; l < m; l++) {
        const d = a[l];
        i[l] = t(e[d], d, l, o);
      }
    }
  else
    i = [];
  return i;
}
const Ws = (e) => e ? mr(e) ? _s(e) : Ws(e.parent) : null, xn = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ Ze(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => Ws(e.parent),
    $root: (e) => Ws(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => e.type,
    $forceUpdate: (e) => e.f || (e.f = () => {
      hi(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = Bo.bind(e.proxy)),
    $watch: (e) => Ft
  })
), Is = (e, t) => e !== pe && !e.__isScriptSetup && ue(e, t), qa = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: s, data: i, props: o, accessCache: r, type: a, appContext: l } = e;
    if (t[0] !== "$") {
      const x = r[t];
      if (x !== void 0)
        switch (x) {
          case 1:
            return s[t];
          case 2:
            return i[t];
          case 4:
            return n[t];
          case 3:
            return o[t];
        }
      else {
        if (Is(s, t))
          return r[t] = 1, s[t];
        if (ue(o, t))
          return r[t] = 3, o[t];
        if (n !== pe && ue(n, t))
          return r[t] = 4, n[t];
        r[t] = 0;
      }
    }
    const m = xn[t];
    let d, g;
    if (m)
      return t === "$attrs" && Ee(e.attrs, "get", ""), m(e);
    if (
      // css module (injected by vue-loader)
      (d = a.__cssModules) && (d = d[t])
    )
      return d;
    if (n !== pe && ue(n, t))
      return r[t] = 4, n[t];
    if (
      // global properties
      g = l.config.globalProperties, ue(g, t)
    )
      return g[t];
  },
  set({ _: e }, t, n) {
    const { data: s, setupState: i, ctx: o } = e;
    return Is(i, t) ? (i[t] = n, !0) : ue(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (o[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: s, appContext: i, props: o, type: r }
  }, a) {
    let l;
    return !!(n[a] || Is(t, a) || ue(o, a) || ue(s, a) || ue(xn, a) || ue(i.config.globalProperties, a) || (l = r.__cssModules) && l[a]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : ue(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function Zo() {
  return {
    app: null,
    config: {
      isNativeTag: _o,
      performance: !1,
      globalProperties: {},
      optionMergeStrategies: {},
      errorHandler: void 0,
      warnHandler: void 0,
      compilerOptions: {}
    },
    mixins: [],
    components: {},
    directives: {},
    provides: /* @__PURE__ */ Object.create(null),
    optionsCache: /* @__PURE__ */ new WeakMap(),
    propsCache: /* @__PURE__ */ new WeakMap(),
    emitsCache: /* @__PURE__ */ new WeakMap()
  };
}
let el = 0;
function tl(e, t) {
  return function(s, i = null) {
    le(s) || (s = Ze({}, s)), i != null && !me(i) && (i = null);
    const o = Zo(), r = /* @__PURE__ */ new WeakSet(), a = [];
    let l = !1;
    const m = o.app = {
      _uid: el++,
      _component: s,
      _props: i,
      _container: null,
      _context: o,
      _instance: null,
      version: Nl,
      get config() {
        return o.config;
      },
      set config(d) {
      },
      use(d, ...g) {
        return r.has(d) || (d && le(d.install) ? (r.add(d), d.install(m, ...g)) : le(d) && (r.add(d), d(m, ...g))), m;
      },
      mixin(d) {
        return m;
      },
      component(d, g) {
        return g ? (o.components[d] = g, m) : o.components[d];
      },
      directive(d, g) {
        return g ? (o.directives[d] = g, m) : o.directives[d];
      },
      mount(d, g, x) {
        if (!l) {
          const w = m._ceVNode || _t(s, i);
          return w.appContext = o, x === !0 ? x = "svg" : x === !1 && (x = void 0), e(w, d, x), l = !0, m._container = d, d.__vue_app__ = m, _s(w.component);
        }
      },
      onUnmount(d) {
        a.push(d);
      },
      unmount() {
        l && (ot(
          a,
          m._instance,
          16
        ), e(null, m._container), delete m._container.__vue_app__);
      },
      provide(d, g) {
        return o.provides[d] = g, m;
      },
      runWithContext(d) {
        const g = Qt;
        Qt = m;
        try {
          return d();
        } finally {
          Qt = g;
        }
      }
    };
    return m;
  };
}
let Qt = null;
const nl = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${Je(t)}Modifiers`] || e[`${Ht(t)}Modifiers`];
function sl(e, t, ...n) {
  if (e.isUnmounted) return;
  const s = e.vnode.props || pe;
  let i = n;
  const o = t.startsWith("update:"), r = o && nl(s, t.slice(7));
  r && (r.trim && (i = n.map((d) => be(d) ? d.trim() : d)), r.number && (i = n.map(us)));
  let a, l = s[a = xs(t)] || // also try camelCase event handler (#2249)
  s[a = xs(Je(t))];
  !l && o && (l = s[a = xs(Ht(t))]), l && ot(
    l,
    e,
    6,
    i
  );
  const m = s[a + "Once"];
  if (m) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[a])
      return;
    e.emitted[a] = !0, ot(
      m,
      e,
      6,
      i
    );
  }
}
function il(e, t, n = !1) {
  const s = t.emitsCache, i = s.get(e);
  if (i !== void 0)
    return i;
  const o = e.emits;
  let r = {};
  return o ? (X(o) ? o.forEach((a) => r[a] = null) : Ze(r, o), me(e) && s.set(e, r), r) : (me(e) && s.set(e, null), null);
}
function hs(e, t) {
  return !e || !as(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), ue(e, t[0].toLowerCase() + t.slice(1)) || ue(e, Ht(t)) || ue(e, t));
}
function Pi(e) {
  const {
    type: t,
    vnode: n,
    proxy: s,
    withProxy: i,
    propsOptions: [o],
    slots: r,
    attrs: a,
    emit: l,
    render: m,
    renderCache: d,
    props: g,
    data: x,
    setupState: w,
    ctx: O,
    inheritAttrs: C
  } = e, P = Qn(e);
  let H, J;
  try {
    if (n.shapeFlag & 4) {
      const E = i || s, K = E;
      H = nt(
        m.call(
          K,
          E,
          d,
          g,
          w,
          x,
          O
        )
      ), J = a;
    } else {
      const E = t;
      H = nt(
        E.length > 1 ? E(
          g,
          { attrs: a, slots: r, emit: l }
        ) : E(
          g,
          null
        )
      ), J = t.props ? a : ol(a);
    }
  } catch (E) {
    Bt.length = 0, ps(E, e, 1), H = _t(bt);
  }
  let z = H;
  if (J && C !== !1) {
    const E = Object.keys(J), { shapeFlag: K } = z;
    E.length && K & 7 && (o && E.some(ls) && (J = rl(
      J,
      o
    )), z = nn(z, J, !1, !0));
  }
  if (n.dirs && (z = nn(z, null, !1, !0), z.dirs = z.dirs ? z.dirs.concat(n.dirs) : n.dirs), n.transition) {
    const E = ms(z.type) && Jo(z) || z;
    gi(E, n.transition);
  }
  return H = z, Qn(P), H;
}
const ol = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || as(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, rl = (e, t) => {
  const n = {};
  for (const s in e)
    (!ls(s) || !(s.slice(9) in t)) && (n[s] = e[s]);
  return n;
};
function al(e, t, n) {
  const { props: s, children: i, component: o } = e, { props: r, children: a, patchFlag: l } = t, m = o.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && l >= 0) {
    if (l & 1024)
      return !0;
    if (l & 16)
      return s ? Ri(s, r, m) : !!r;
    if (l & 8) {
      const d = t.dynamicProps;
      for (let g = 0; g < d.length; g++) {
        const x = d[g];
        if (Qo(r, s, x) && !hs(m, x))
          return !0;
      }
    }
  } else
    return (i || a) && (!a || !a.$stable) ? !0 : s === r ? !1 : s ? r ? Ri(s, r, m) : !0 : !!r;
  return !1;
}
function Ri(e, t, n) {
  const s = Object.keys(t);
  if (s.length !== Object.keys(e).length)
    return !0;
  for (let i = 0; i < s.length; i++) {
    const o = s[i];
    if (Qo(t, e, o) && !hs(n, o))
      return !0;
  }
  return !1;
}
function Qo(e, t, n) {
  const s = e[n], i = t[n];
  return n === "style" && me(s) && me(i) ? !Rt(s, i) : s !== i;
}
function ll({ vnode: e, parent: t, suspense: n }, s) {
  for (; t; ) {
    const i = t.subTree;
    if (i.suspense && i.suspense.activeBranch === e && (i.suspense.vnode.el = i.el = s, e = i), i === e)
      (e = t.vnode).el = s, t = t.parent;
    else
      break;
  }
  n && n.activeBranch === e && (n.vnode.el = s);
}
const qo = {}, er = () => Object.create(qo), tr = (e) => Object.getPrototypeOf(e) === qo;
function cl(e, t, n, s = !1) {
  const i = {}, o = er();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), nr(e, t, i, o);
  for (const r in e.propsOptions[0])
    r in i || (i[r] = void 0);
  n ? e.props = s ? i : /* @__PURE__ */ Ia(i) : e.type.props ? e.props = i : e.props = o, e.attrs = o;
}
function ul(e, t, n, s) {
  const {
    props: i,
    attrs: o,
    vnode: { patchFlag: r }
  } = e, a = /* @__PURE__ */ oe(i), [l] = e.propsOptions;
  let m = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (s || r > 0) && !(r & 16)
  ) {
    if (r & 8) {
      const d = e.vnode.dynamicProps;
      for (let g = 0; g < d.length; g++) {
        let x = d[g];
        if (hs(e.emitsOptions, x))
          continue;
        const w = t[x];
        if (l)
          if (ue(o, x))
            w !== o[x] && (o[x] = w, m = !0);
          else {
            const O = Je(x);
            i[O] = Js(
              l,
              a,
              O,
              w,
              e,
              !1
            );
          }
        else
          w !== o[x] && (o[x] = w, m = !0);
      }
    }
  } else {
    nr(e, t, i, o) && (m = !0);
    let d;
    for (const g in a)
      (!t || // for camelCase
      !ue(t, g) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((d = Ht(g)) === g || !ue(t, d))) && (l ? n && // for camelCase
      (n[g] !== void 0 || // for kebab-case
      n[d] !== void 0) && (i[g] = Js(
        l,
        a,
        g,
        void 0,
        e,
        !0
      )) : delete i[g]);
    if (o !== a)
      for (const g in o)
        (!t || !ue(t, g)) && (delete o[g], m = !0);
  }
  m && mt(e.attrs, "set", "");
}
function nr(e, t, n, s) {
  const [i, o] = e.propsOptions;
  let r = !1, a;
  if (t)
    for (let l in t) {
      if (gn(l))
        continue;
      const m = t[l];
      let d;
      i && ue(i, d = Je(l)) ? !o || !o.includes(d) ? n[d] = m : (a || (a = {}))[d] = m : hs(e.emitsOptions, l) || (!(l in s) || m !== s[l]) && (s[l] = m, r = !0);
    }
  if (o) {
    const l = /* @__PURE__ */ oe(n), m = a || pe;
    for (let d = 0; d < o.length; d++) {
      const g = o[d];
      n[g] = Js(
        i,
        l,
        g,
        m[g],
        e,
        !ue(m, g)
      );
    }
  }
  return r;
}
function Js(e, t, n, s, i, o) {
  const r = e[n];
  if (r != null) {
    const a = ue(r, "default");
    if (a && s === void 0) {
      const l = r.default;
      if (r.type !== Function && !r.skipFactory && le(l)) {
        const { propsDefaults: m } = i;
        if (n in m)
          s = m[n];
        else {
          const d = yi(i);
          s = m[n] = l.call(
            null,
            t
          ), d();
        }
      } else
        s = l;
      i.ce && i.ce._setProp(n, s);
    }
    r[
      0
      /* shouldCast */
    ] && (o && !a ? s = !1 : r[
      1
      /* shouldCastTrue */
    ] && (s === "" || s === Ht(n)) && (s = !0));
  }
  return s;
}
function dl(e, t, n = !1) {
  const s = t.propsCache, i = s.get(e);
  if (i)
    return i;
  const o = e.props, r = {}, a = [];
  if (!o)
    return me(e) && s.set(e, Xt), Xt;
  if (X(o))
    for (let m = 0; m < o.length; m++) {
      const d = Je(o[m]);
      Vi(d) && (r[d] = pe);
    }
  else if (o)
    for (const m in o) {
      const d = Je(m);
      if (Vi(d)) {
        const g = o[m], x = r[d] = X(g) || le(g) ? { type: g } : Ze({}, g), w = x.type;
        let O = !1, C = !0;
        if (X(w))
          for (let P = 0; P < w.length; ++P) {
            const H = w[P], J = le(H) && H.name;
            if (J === "Boolean") {
              O = !0;
              break;
            } else J === "String" && (C = !1);
          }
        else
          O = le(w) && w.name === "Boolean";
        x[
          0
          /* shouldCast */
        ] = O, x[
          1
          /* shouldCastTrue */
        ] = C, (O || ue(x, "default")) && a.push(d);
      }
    }
  const l = [r, a];
  return me(e) && s.set(e, l), l;
}
function Vi(e) {
  return e[0] !== "$" && !gn(e);
}
const _i = (e) => e === "_" || e === "_ctx" || e === "$stable", vi = (e) => X(e) ? e.map(nt) : [nt(e)], fl = (e, t, n) => {
  if (t._n)
    return t;
  const s = Ga((...i) => vi(t(...i)), n);
  return s._c = !1, s;
}, sr = (e, t, n) => {
  const s = e._ctx;
  for (const i in e) {
    if (_i(i)) continue;
    const o = e[i];
    if (le(o))
      t[i] = fl(i, o, s);
    else if (o != null) {
      const r = vi(o);
      t[i] = () => r;
    }
  }
}, ir = (e, t) => {
  const n = vi(t);
  e.slots.default = () => n;
}, or = (e, t, n) => {
  for (const s in t)
    (n || !_i(s)) && (e[s] = t[s]);
}, pl = (e, t, n) => {
  const s = e.slots = er();
  if (e.vnode.shapeFlag & 32) {
    const i = t._;
    i ? (or(s, t, n), n && wo(s, "_", i, !0)) : sr(t, s);
  } else t && ir(e, t);
}, ml = (e, t, n) => {
  const { vnode: s, slots: i } = e;
  let o = !0, r = pe;
  if (s.shapeFlag & 32) {
    const a = t._;
    a ? n && a === 1 ? o = !1 : or(i, t, n) : (o = !t.$stable, sr(t, i)), r = t;
  } else t && (ir(e, t), r = { default: 1 });
  if (o)
    for (const a in i)
      !_i(a) && r[a] == null && delete i[a];
}, Pe = yl;
function hl(e) {
  return gl(e);
}
function gl(e, t) {
  const n = ds();
  n.__VUE__ = !0;
  const {
    insert: s,
    remove: i,
    patchProp: o,
    createElement: r,
    createText: a,
    createComment: l,
    setText: m,
    setElementText: d,
    parentNode: g,
    nextSibling: x,
    setScopeId: w = Ft,
    insertStaticContent: O
  } = e, C = (p, h, _, S = null, T = null, y = null, M = void 0, I = null, A = !!h.dynamicChildren) => {
    if (p === h)
      return;
    p && !un(p, h) && (S = ze(p), xe(p, T, y, !0), p = null), h.patchFlag === -2 && (A = !1, h.dynamicChildren = null);
    const { type: b, ref: D, shapeFlag: R } = h;
    switch (b) {
      case gs:
        P(p, h, _, S);
        break;
      case bt:
        H(p, h, _, S);
        break;
      case Cs:
        p == null && J(h, _, S, M);
        break;
      case W:
        F(
          p,
          h,
          _,
          S,
          T,
          y,
          M,
          I,
          A
        );
        break;
      default:
        R & 1 ? K(
          p,
          h,
          _,
          S,
          T,
          y,
          M,
          I,
          A
        ) : R & 6 ? B(
          p,
          h,
          _,
          S,
          T,
          y,
          M,
          I,
          A
        ) : (R & 64 || R & 128) && b.process(
          p,
          h,
          _,
          S,
          T,
          y,
          M,
          I,
          A,
          Et
        );
    }
    D != null && T ? yn(D, p && p.ref, y, h || p, !h) : D == null && p && p.ref != null && yn(p.ref, null, y, p, !0);
  }, P = (p, h, _, S) => {
    if (p == null)
      s(
        h.el = a(h.children),
        _,
        S
      );
    else {
      const T = h.el = p.el;
      h.children !== p.children && m(T, h.children);
    }
  }, H = (p, h, _, S) => {
    p == null ? s(
      h.el = l(h.children || ""),
      _,
      S
    ) : h.el = p.el;
  }, J = (p, h, _, S) => {
    [p.el, p.anchor] = O(
      p.children,
      h,
      _,
      S,
      p.el,
      p.anchor
    );
  }, z = ({ el: p, anchor: h }, _, S) => {
    let T;
    for (; p && p !== h; )
      T = x(p), s(p, _, S), p = T;
    s(h, _, S);
  }, E = ({ el: p, anchor: h }) => {
    let _;
    for (; p && p !== h; )
      _ = x(p), i(p), p = _;
    i(h);
  }, K = (p, h, _, S, T, y, M, I, A) => {
    if (h.type === "svg" ? M = "svg" : h.type === "math" && (M = "mathml"), p == null)
      ne(
        h,
        _,
        S,
        T,
        y,
        M,
        I,
        A
      );
    else {
      const b = p.el && p.el._isVueCE ? p.el : null;
      try {
        b && b._beginPatch(), He(
          p,
          h,
          T,
          y,
          M,
          I,
          A
        );
      } finally {
        b && b._endPatch();
      }
    }
  }, ne = (p, h, _, S, T, y, M, I) => {
    let A, b;
    const { props: D, shapeFlag: R, transition: $, dirs: j } = p;
    if (A = p.el = r(
      p.type,
      y,
      D && D.is,
      D
    ), R & 8 ? d(A, p.children) : R & 16 && Ie(
      p.children,
      A,
      null,
      S,
      T,
      Ms(p, y),
      M,
      I
    ), j && Dt(p, null, S, "created"), Ve(A, p, p.scopeId, M, S), D) {
      for (const ee in D)
        ee !== "value" && !gn(ee) && o(A, ee, null, D[ee], y, S);
      "value" in D && o(A, "value", null, D.value, y), (b = D.onVnodeBeforeMount) && Qe(b, S, p);
    }
    j && Dt(p, null, S, "beforeMount");
    const Y = _l(T, $);
    Y && $.beforeEnter(A), s(A, h, _), ((b = D && D.onVnodeMounted) || Y || j) && Pe(() => {
      b && Qe(b, S, p), Y && $.enter(A), j && Dt(p, null, S, "mounted");
    }, T);
  }, Ve = (p, h, _, S, T) => {
    if (_ && w(p, _), S)
      for (let y = 0; y < S.length; y++)
        w(p, S[y]);
    if (T) {
      let y = T.subTree;
      if (h === y || cr(y.type) && (y.ssContent === h || y.ssFallback === h)) {
        const M = T.vnode;
        Ve(
          p,
          M,
          M.scopeId,
          M.slotScopeIds,
          T.parent
        );
      }
    }
  }, Ie = (p, h, _, S, T, y, M, I, A = 0) => {
    for (let b = A; b < p.length; b++) {
      const D = p[b] = I ? pt(p[b]) : nt(p[b]);
      C(
        null,
        D,
        h,
        _,
        S,
        T,
        y,
        M,
        I
      );
    }
  }, He = (p, h, _, S, T, y, M) => {
    const I = h.el = p.el;
    let { patchFlag: A, dynamicChildren: b, dirs: D } = h;
    A |= p.patchFlag & 16;
    const R = p.props || pe, $ = h.props || pe;
    let j;
    if (_ && $t(_, !1), (j = $.onVnodeBeforeUpdate) && Qe(j, _, h, p), D && Dt(h, p, _, "beforeUpdate"), _ && $t(_, !0), // #6385 the old vnode may be a user-wrapped non-isomorphic block
    // Force full diff when block metadata is unstable.
    b && (!p.dynamicChildren || p.dynamicChildren.length !== b.length) && (A = 0, M = !1, b = null), (R.innerHTML && $.innerHTML == null || R.textContent && $.textContent == null) && d(I, ""), b ? wt(
      p.dynamicChildren,
      b,
      I,
      _,
      S,
      Ms(h, T),
      y
    ) : M || Oe(
      p,
      h,
      I,
      null,
      _,
      S,
      Ms(h, T),
      y,
      !1
    ), A > 0) {
      if (A & 16)
        St(I, R, $, _, T);
      else if (A & 2 && R.class !== $.class && o(I, "class", null, $.class, T), A & 4 && o(I, "style", R.style, $.style, T), A & 8) {
        const Y = h.dynamicProps;
        for (let ee = 0; ee < Y.length; ee++) {
          const ie = Y[ee], _e = R[ie], Te = $[ie];
          (Te !== _e || ie === "value") && o(I, ie, _e, Te, T, _);
        }
      }
      A & 1 && p.children !== h.children && d(I, h.children);
    } else !M && b == null && St(I, R, $, _, T);
    ((j = $.onVnodeUpdated) || D) && Pe(() => {
      j && Qe(j, _, h, p), D && Dt(h, p, _, "updated");
    }, S);
  }, wt = (p, h, _, S, T, y, M) => {
    for (let I = 0; I < h.length; I++) {
      const A = p[I], b = h[I], D = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        A.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (A.type === W || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !un(A, b) || // - In the case of a component, it could contain anything.
        A.shapeFlag & 198) ? g(A.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          _
        )
      );
      C(
        A,
        b,
        D,
        null,
        S,
        T,
        y,
        M,
        !0
      );
    }
  }, St = (p, h, _, S, T) => {
    if (h !== _) {
      if (h !== pe)
        for (const y in h)
          !gn(y) && !(y in _) && o(
            p,
            y,
            h[y],
            null,
            T,
            S
          );
      for (const y in _) {
        if (gn(y)) continue;
        const M = _[y], I = h[y];
        M !== I && y !== "value" && o(p, y, I, M, T, S);
      }
      "value" in _ && o(p, "value", h.value, _.value, T);
    }
  }, F = (p, h, _, S, T, y, M, I, A) => {
    const b = h.el = p ? p.el : a(""), D = h.anchor = p ? p.anchor : a("");
    let { patchFlag: R, dynamicChildren: $, slotScopeIds: j } = h;
    j && (I = I ? I.concat(j) : j), p == null ? (s(b, _, S), s(D, _, S), Ie(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      h.children || [],
      _,
      D,
      T,
      y,
      M,
      I,
      A
    )) : R > 0 && R & 64 && $ && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    p.dynamicChildren && p.dynamicChildren.length === $.length ? (wt(
      p.dynamicChildren,
      $,
      _,
      T,
      y,
      M,
      I
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (h.key != null || T && h === T.subTree) && rr(
      p,
      h,
      !0
      /* shallow */
    )) : Oe(
      p,
      h,
      _,
      D,
      T,
      y,
      M,
      I,
      A
    );
  }, B = (p, h, _, S, T, y, M, I, A) => {
    h.slotScopeIds = I, p == null ? h.shapeFlag & 512 ? T.ctx.activate(
      h,
      _,
      S,
      M,
      A
    ) : Z(
      h,
      _,
      S,
      T,
      y,
      M,
      A
    ) : se(p, h, A);
  }, Z = (p, h, _, S, T, y, M) => {
    const I = p.component = Al(
      p,
      S,
      T
    );
    if (Xo(p) && (I.ctx.renderer = Et), Ml(I, !1, M), I.asyncDep) {
      if (T && T.registerDep(I, de, M), !p.el) {
        const A = I.subTree = _t(bt);
        H(null, A, h, _), p.placeholder = A.el;
      }
    } else
      de(
        I,
        p,
        h,
        _,
        T,
        y,
        M
      );
  }, se = (p, h, _) => {
    const S = h.component = p.component;
    if (al(p, h, _))
      if (S.asyncDep && !S.asyncResolved) {
        Ke(S, h, _);
        return;
      } else
        S.next = h, S.update();
    else
      h.el = p.el, S.vnode = h;
  }, de = (p, h, _, S, T, y, M) => {
    const I = () => {
      if (p.isMounted) {
        let { next: R, bu: $, u: j, parent: Y, vnode: ee } = p;
        {
          const Fe = ar(p);
          if (Fe) {
            R && (R.el = ee.el, Ke(p, R, M)), Fe.asyncDep.then(() => {
              Pe(() => {
                p.isUnmounted || b();
              }, T);
            });
            return;
          }
        }
        let ie = R, _e;
        $t(p, !1), R ? (R.el = ee.el, Ke(p, R, M)) : R = ee, $ && Wn($), (_e = R.props && R.props.onVnodeBeforeUpdate) && Qe(_e, Y, R, ee), $t(p, !0);
        const Te = Pi(p), Ge = p.subTree;
        p.subTree = Te, C(
          Ge,
          Te,
          // parent may have changed if it's in a teleport
          g(Ge.el),
          // anchor may have changed if it's in a fragment
          ze(Ge),
          p,
          T,
          y
        ), R.el = Te.el, ie === null && ll(p, Te.el), j && Pe(j, T), (_e = R.props && R.props.onVnodeUpdated) && Pe(
          () => Qe(_e, Y, R, ee),
          T
        );
      } else {
        let R;
        const { el: $, props: j } = h, { bm: Y, m: ee, parent: ie, root: _e, type: Te } = p, Ge = bn(h);
        $t(p, !1), Y && Wn(Y), !Ge && (R = j && j.onVnodeBeforeMount) && Qe(R, ie, h), $t(p, !0);
        {
          _e.ce && _e.ce._hasShadowRoot() && _e.ce._injectChildStyle(
            Te,
            p.parent ? p.parent.type : void 0
          );
          const Fe = p.subTree = Pi(p);
          C(
            null,
            Fe,
            _,
            S,
            p,
            T,
            y
          ), h.el = Fe.el;
        }
        if (ee && Pe(ee, T), !Ge && (R = j && j.onVnodeMounted)) {
          const Fe = h;
          Pe(
            () => Qe(R, ie, Fe),
            T
          );
        }
        (h.shapeFlag & 256 || ie && bn(ie.vnode) && ie.vnode.shapeFlag & 256) && p.a && Pe(p.a, T), p.isMounted = !0, h = _ = S = null;
      }
    };
    p.scope.on();
    const A = p.effect = new Io(I);
    p.scope.off();
    const b = p.update = A.run.bind(A), D = p.job = A.runIfDirty.bind(A);
    D.i = p, D.id = p.uid, A.scheduler = () => hi(D), $t(p, !0), b();
  }, Ke = (p, h, _) => {
    h.component = p;
    const S = p.vnode.props;
    p.vnode = h, p.next = null, ul(p, h.props, S, _), ml(p, h.children, _), Vt(), Ii(p), Nt();
  }, Oe = (p, h, _, S, T, y, M, I, A = !1) => {
    const b = p && p.children, D = p ? p.shapeFlag : 0, R = h.children, { patchFlag: $, shapeFlag: j } = h;
    if ($ > 0) {
      if ($ & 128) {
        we(
          b,
          R,
          _,
          S,
          T,
          y,
          M,
          I,
          A
        );
        return;
      } else if ($ & 256) {
        ye(
          b,
          R,
          _,
          S,
          T,
          y,
          M,
          I,
          A
        );
        return;
      }
    }
    j & 8 ? (D & 16 && ce(b, T, y), R !== b && d(_, R)) : D & 16 ? j & 16 ? we(
      b,
      R,
      _,
      S,
      T,
      y,
      M,
      I,
      A
    ) : ce(b, T, y, !0) : (D & 8 && d(_, ""), j & 16 && Ie(
      R,
      _,
      S,
      T,
      y,
      M,
      I,
      A
    ));
  }, ye = (p, h, _, S, T, y, M, I, A) => {
    p = p || Xt, h = h || Xt;
    const b = p.length, D = h.length, R = Math.min(b, D);
    let $;
    for ($ = 0; $ < R; $++) {
      const j = h[$] = A ? pt(h[$]) : nt(h[$]);
      C(
        p[$],
        j,
        _,
        null,
        T,
        y,
        M,
        I,
        A
      );
    }
    b > D ? ce(
      p,
      T,
      y,
      !0,
      !1,
      R
    ) : Ie(
      h,
      _,
      S,
      T,
      y,
      M,
      I,
      A,
      R
    );
  }, we = (p, h, _, S, T, y, M, I, A) => {
    let b = 0;
    const D = h.length;
    let R = p.length - 1, $ = D - 1;
    for (; b <= R && b <= $; ) {
      const j = p[b], Y = h[b] = A ? pt(h[b]) : nt(h[b]);
      if (un(j, Y))
        C(
          j,
          Y,
          _,
          null,
          T,
          y,
          M,
          I,
          A
        );
      else
        break;
      b++;
    }
    for (; b <= R && b <= $; ) {
      const j = p[R], Y = h[$] = A ? pt(h[$]) : nt(h[$]);
      if (un(j, Y))
        C(
          j,
          Y,
          _,
          null,
          T,
          y,
          M,
          I,
          A
        );
      else
        break;
      R--, $--;
    }
    if (b > R) {
      if (b <= $) {
        const j = $ + 1, Y = j < D ? h[j].el : S;
        for (; b <= $; )
          C(
            null,
            h[b] = A ? pt(h[b]) : nt(h[b]),
            _,
            Y,
            T,
            y,
            M,
            I,
            A
          ), b++;
      }
    } else if (b > $)
      for (; b <= R; )
        xe(p[b], T, y, !0), b++;
    else {
      const j = b, Y = b, ee = /* @__PURE__ */ new Map();
      for (b = Y; b <= $; b++) {
        const c = h[b] = A ? pt(h[b]) : nt(h[b]);
        c.key != null && ee.set(c.key, b);
      }
      let ie, _e = 0;
      const Te = $ - Y + 1;
      let Ge = !1, Fe = 0;
      const Ot = new Array(Te);
      for (b = 0; b < Te; b++) Ot[b] = 0;
      for (b = j; b <= R; b++) {
        const c = p[b];
        if (_e >= Te) {
          xe(c, T, y, !0);
          continue;
        }
        let f;
        if (c.key != null)
          f = ee.get(c.key);
        else
          for (ie = Y; ie <= $; ie++)
            if (Ot[ie - Y] === 0 && un(c, h[ie])) {
              f = ie;
              break;
            }
        f === void 0 ? xe(c, T, y, !0) : (Ot[f - Y] = b + 1, f >= Fe ? Fe = f : Ge = !0, C(
          c,
          h[f],
          _,
          null,
          T,
          y,
          M,
          I,
          A
        ), _e++);
      }
      const v = Ge ? vl(Ot) : Xt;
      for (ie = v.length - 1, b = Te - 1; b >= 0; b--) {
        const c = Y + b, f = h[c], Q = h[c + 1], L = c + 1 < D ? (
          // #13559, #14173 fallback to el placeholder for unresolved async component
          Q.el || lr(Q)
        ) : S;
        Ot[b] === 0 ? C(
          null,
          f,
          _,
          L,
          T,
          y,
          M,
          I,
          A
        ) : Ge && (ie < 0 || b !== v[ie] ? De(f, _, L, 2) : ie--);
      }
    }
  }, De = (p, h, _, S, T = null) => {
    const { el: y, type: M, transition: I, children: A, shapeFlag: b } = p;
    if (b & 6) {
      De(p.component.subTree, h, _, S);
      return;
    }
    if (b & 128) {
      p.suspense.move(h, _, S);
      return;
    }
    if (b & 64) {
      M.move(p, h, _, Et);
      return;
    }
    if (M === W) {
      s(y, h, _);
      for (let R = 0; R < A.length; R++)
        De(A[R], h, _, S);
      s(p.anchor, h, _);
      return;
    }
    if (M === Cs) {
      z(p, h, _);
      return;
    }
    if (S !== 2 && b & 1 && I)
      if (S === 0)
        I.persisted && !y[As] ? s(y, h, _) : (I.beforeEnter(y), s(y, h, _), Pe(() => I.enter(y), T));
      else {
        const { leave: R, delayLeave: $, afterLeave: j } = I, Y = () => {
          p.ctx.isUnmounted ? i(y) : s(y, h, _);
        }, ee = () => {
          const ie = y._isLeaving || !!y[As];
          y._isLeaving && y[As](
            !0
            /* cancelled */
          ), I.persisted && !ie ? Y() : R(y, () => {
            Y(), j && j();
          });
        };
        $ ? $(y, Y, ee) : ee();
      }
    else
      s(y, h, _);
  }, xe = (p, h, _, S = !1, T = !1) => {
    const {
      type: y,
      props: M,
      ref: I,
      children: A,
      dynamicChildren: b,
      shapeFlag: D,
      patchFlag: R,
      dirs: $,
      cacheIndex: j,
      memo: Y
    } = p;
    if (R === -2 && (T = !1), I != null && (Vt(), yn(I, null, _, p, !0), Nt()), j != null && (h.renderCache[j] = void 0), D & 256) {
      h.ctx.deactivate(p);
      return;
    }
    const ee = D & 1 && $, ie = !bn(p);
    let _e;
    if (ie && (_e = M && M.onVnodeBeforeUnmount) && Qe(_e, h, p), D & 6)
      ae(p.component, _, S);
    else {
      if (D & 128) {
        p.suspense.unmount(_, S);
        return;
      }
      ee && Dt(p, null, h, "beforeUnmount"), D & 64 ? p.type.remove(
        p,
        h,
        _,
        Et,
        S
      ) : b && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !b.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (y !== W || R > 0 && R & 64) ? ce(
        b,
        h,
        _,
        !1,
        !0
      ) : (y === W && R & 384 || !T && D & 16) && ce(A, h, _), S && q(p);
    }
    const Te = Y != null && j == null;
    (ie && (_e = M && M.onVnodeUnmounted) || ee || Te) && Pe(() => {
      _e && Qe(_e, h, p), ee && Dt(p, null, h, "unmounted"), Te && (p.el = null);
    }, _);
  }, q = (p) => {
    const { type: h, el: _, anchor: S, transition: T } = p;
    if (h === W) {
      $e(_, S);
      return;
    }
    if (h === Cs) {
      E(p);
      return;
    }
    const y = () => {
      i(_), T && !T.persisted && T.afterLeave && T.afterLeave();
    };
    if (p.shapeFlag & 1 && T && !T.persisted) {
      const { leave: M, delayLeave: I } = T, A = () => M(_, y);
      I ? I(p.el, y, A) : A();
    } else
      y();
  }, $e = (p, h) => {
    let _;
    for (; p !== h; )
      _ = x(p), i(p), p = _;
    i(h);
  }, ae = (p, h, _) => {
    const { bum: S, scope: T, job: y, subTree: M, um: I, m: A, a: b } = p;
    Ni(A), Ni(b), S && Wn(S), T.stop(), y && (y.flags |= 8, xe(M, p, h, _)), I && Pe(I, h), Pe(() => {
      p.isUnmounted = !0;
    }, h);
  }, ce = (p, h, _, S = !1, T = !1, y = 0) => {
    for (let M = y; M < p.length; M++)
      xe(p[M], h, _, S, T);
  }, ze = (p) => {
    if (p.shapeFlag & 6)
      return ze(p.component.subTree);
    if (p.shapeFlag & 128)
      return p.suspense.next();
    const h = x(p.anchor || p.el), _ = h && h[Ka];
    return _ ? x(_) : h;
  };
  let rt = !1;
  const ln = (p, h, _) => {
    let S;
    p == null ? h._vnode && (xe(h._vnode, null, null, !0), S = h._vnode.component) : C(
      h._vnode || null,
      p,
      h,
      null,
      null,
      null,
      _
    ), h._vnode = p, rt || (rt = !0, Ii(S), Ko(), rt = !1);
  }, Et = {
    p: C,
    um: xe,
    m: De,
    r: q,
    mt: Z,
    mc: Ie,
    pc: Oe,
    pbc: wt,
    n: ze,
    o: e
  };
  return {
    render: ln,
    hydrate: void 0,
    createApp: tl(ln)
  };
}
function Ms({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function $t({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function _l(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function rr(e, t, n = !1) {
  const s = e.children, i = t.children;
  if (X(s) && X(i))
    for (let o = 0; o < s.length; o++) {
      const r = s[o];
      let a = i[o];
      a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[o] = pt(i[o]), a.el = r.el), !n && a.patchFlag !== -2 && rr(r, a)), a.type === gs && (a.patchFlag === -1 && (a = i[o] = pt(a)), a.el = r.el), a.type === bt && !a.el && (a.el = r.el);
    }
}
function vl(e) {
  const t = e.slice(), n = [0];
  let s, i, o, r, a;
  const l = e.length;
  for (s = 0; s < l; s++) {
    const m = e[s];
    if (m !== 0) {
      if (i = n[n.length - 1], e[i] < m) {
        t[s] = i, n.push(s);
        continue;
      }
      for (o = 0, r = n.length - 1; o < r; )
        a = o + r >> 1, e[n[a]] < m ? o = a + 1 : r = a;
      m < e[n[o]] && (o > 0 && (t[s] = n[o - 1]), n[o] = s);
    }
  }
  for (o = n.length, r = n[o - 1]; o-- > 0; )
    n[o] = r, r = t[r];
  return n;
}
function ar(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : ar(t);
}
function Ni(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
function lr(e) {
  if (e.placeholder)
    return e.placeholder;
  const t = e.component;
  return t ? lr(t.subTree) : null;
}
const cr = (e) => e.__isSuspense;
function yl(e, t) {
  t && t.pendingBranch ? X(e) ? t.effects.push(...e) : t.effects.push(e) : $a(e);
}
const W = /* @__PURE__ */ Symbol.for("v-fgt"), gs = /* @__PURE__ */ Symbol.for("v-txt"), bt = /* @__PURE__ */ Symbol.for("v-cmt"), Cs = /* @__PURE__ */ Symbol.for("v-stc"), Bt = [];
let ke = null;
function V(e = !1) {
  Bt.push(ke = e ? null : []);
}
function ur() {
  Bt.pop(), ke = Bt[Bt.length - 1] || null;
}
let An = 1;
function ki(e, t = !1) {
  An += e, e < 0 && ke && t && (ke.hasOnce = !0);
}
function dr(e) {
  return e.dynamicChildren = An > 0 ? ke || Xt : null, ur(), An > 0 && ke && ke.push(e), e;
}
function N(e, t, n, s, i, o) {
  return dr(
    u(
      e,
      t,
      n,
      s,
      i,
      o,
      !0
    )
  );
}
function bl(e, t, n, s, i) {
  return dr(
    _t(
      e,
      t,
      n,
      s,
      i,
      !0
    )
  );
}
function fr(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function un(e, t) {
  return e.type === t.type && e.key === t.key;
}
const pr = ({ key: e }) => e ?? null, Jn = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? be(e) || /* @__PURE__ */ Ce(e) || le(e) ? { i: je, r: e, k: t, f: !!n } : e : null);
function u(e, t = null, n = null, s = 0, i = null, o = e === W ? 0 : 1, r = !1, a = !1) {
  const l = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && pr(t),
    ref: t && Jn(t),
    scopeId: Wo,
    slotScopeIds: null,
    children: n,
    component: null,
    suspense: null,
    ssContent: null,
    ssFallback: null,
    dirs: null,
    transition: null,
    el: null,
    anchor: null,
    target: null,
    targetStart: null,
    targetAnchor: null,
    staticCount: 0,
    shapeFlag: o,
    patchFlag: s,
    dynamicProps: i,
    dynamicChildren: null,
    appContext: null,
    ctx: je
  };
  return a ? (es(l, n), o & 128 && e.normalize(l)) : n && (l.shapeFlag |= be(n) ? 8 : 16), An > 0 && // avoid a block node from tracking itself
  !r && // has current parent block
  ke && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (l.patchFlag > 0 || o & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  l.patchFlag !== 32 && ke.push(l), l;
}
const _t = xl;
function xl(e, t = null, n = null, s = 0, i = null, o = !1) {
  if ((!e || e === Qa) && (e = bt), fr(e)) {
    const a = nn(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && es(a, n), An > 0 && !o && ke && (a.shapeFlag & 6 ? ke[ke.indexOf(e)] = a : ke.push(a)), a.patchFlag = -2, a;
  }
  if (Vl(e) && (e = e.__vccOpts), t) {
    t = Tl(t);
    let { class: a, style: l } = t;
    a && !be(a) && (t.class = et(a)), me(l) && (/* @__PURE__ */ mi(l) && !X(l) && (l = Ze({}, l)), t.style = ri(l));
  }
  const r = be(e) ? 1 : cr(e) ? 128 : ms(e) ? 64 : me(e) ? 4 : le(e) ? 2 : 0;
  return u(
    e,
    t,
    n,
    s,
    i,
    r,
    o,
    !0
  );
}
function Tl(e) {
  return e ? /* @__PURE__ */ mi(e) || tr(e) ? Ze({}, e) : e : null;
}
function nn(e, t, n = !1, s = !1) {
  const { props: i, ref: o, patchFlag: r, children: a, transition: l } = e, m = t ? wl(i || {}, t) : i, d = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: m,
    key: m && pr(m),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && o ? X(o) ? o.concat(Jn(t)) : [o, Jn(t)] : Jn(t)
    ) : o,
    scopeId: e.scopeId,
    slotScopeIds: e.slotScopeIds,
    children: a,
    target: e.target,
    targetStart: e.targetStart,
    targetAnchor: e.targetAnchor,
    staticCount: e.staticCount,
    shapeFlag: e.shapeFlag,
    // if the vnode is cloned with extra props, we can no longer assume its
    // existing patch flag to be reliable and need to add the FULL_PROPS flag.
    // note: preserve flag for fragments since they use the flag for children
    // fast paths only.
    patchFlag: t && e.type !== W ? r === -1 ? 16 : r | 16 : r,
    dynamicProps: e.dynamicProps,
    dynamicChildren: e.dynamicChildren,
    appContext: e.appContext,
    dirs: e.dirs,
    transition: l,
    // These should technically only be non-null on mounted VNodes. However,
    // they *should* be copied for kept-alive vnodes. So we just always copy
    // them since them being non-null during a mount doesn't affect the logic as
    // they will simply be overwritten.
    component: e.component,
    suspense: e.suspense,
    ssContent: e.ssContent && nn(e.ssContent),
    ssFallback: e.ssFallback && nn(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce
  };
  return l && s && gi(
    d,
    l.clone(d)
  ), d;
}
function dt(e = " ", t = 0) {
  return _t(gs, null, e, t);
}
function We(e = "", t = !1) {
  return t ? (V(), bl(bt, null, e)) : _t(bt, null, e);
}
function nt(e) {
  return e == null || typeof e == "boolean" ? _t(bt) : X(e) ? _t(
    W,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : fr(e) ? pt(e) : _t(gs, null, String(e));
}
function pt(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : nn(e);
}
function es(e, t) {
  let n = 0;
  const { shapeFlag: s } = e;
  if (t == null)
    t = null;
  else if (X(t))
    n = 16;
  else if (typeof t == "object")
    if (s & 65) {
      const i = t.default;
      i && (i._c && (i._d = !1), es(e, i()), i._c && (i._d = !0));
      return;
    } else {
      n = 32;
      const i = t._;
      !i && !tr(t) ? t._ctx = je : i === 3 && je && (je.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else if (le(t)) {
    if (s & 65) {
      es(e, { default: t });
      return;
    }
    t = { default: t, _ctx: je }, n = 32;
  } else
    t = String(t), s & 64 ? (n = 16, t = [dt(t)]) : n = 8;
  e.children = t, e.shapeFlag |= n;
}
function wl(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const s = e[n];
    for (const i in s)
      if (i === "class")
        t.class !== s.class && (t.class = et([t.class, s.class]));
      else if (i === "style")
        t.style = ri([t.style, s.style]);
      else if (as(i)) {
        const o = t[i], r = s[i];
        r && o !== r && !(X(o) && o.includes(r)) ? t[i] = o ? [].concat(o, r) : r : r == null && o == null && // mergeProps({ 'onUpdate:modelValue': undefined }) should not retain
        // the model listener.
        !ls(i) && (t[i] = r);
      } else i !== "" && (t[i] = s[i]);
  }
  return t;
}
function Qe(e, t, n, s = null) {
  ot(e, t, 7, [
    n,
    s
  ]);
}
const Sl = Zo();
let El = 0;
function Al(e, t, n) {
  const s = e.type, i = (t ? t.appContext : e.appContext) || Sl, o = {
    uid: El++,
    vnode: e,
    type: s,
    parent: t,
    appContext: i,
    root: null,
    // to be immediately set
    next: null,
    subTree: null,
    // will be set synchronously right after creation
    effect: null,
    update: null,
    // will be set synchronously right after creation
    job: null,
    scope: new la(
      !0
      /* detached */
    ),
    render: null,
    proxy: null,
    exposed: null,
    exposeProxy: null,
    withProxy: null,
    provides: t ? t.provides : Object.create(i.provides),
    ids: t ? t.ids : ["", 0, 0],
    accessCache: null,
    renderCache: [],
    // local resolved assets
    components: null,
    directives: null,
    // resolved props and emits options
    propsOptions: dl(s, i),
    emitsOptions: il(s, i),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: pe,
    // inheritAttrs
    inheritAttrs: s.inheritAttrs,
    // state
    ctx: pe,
    data: pe,
    props: pe,
    attrs: pe,
    slots: pe,
    refs: pe,
    setupState: pe,
    setupContext: null,
    // suspense related
    suspense: n,
    suspenseId: n ? n.pendingId : 0,
    asyncDep: null,
    asyncResolved: !1,
    // lifecycle hooks
    // not using enums here because it results in computed properties
    isMounted: !1,
    isUnmounted: !1,
    isDeactivated: !1,
    bc: null,
    c: null,
    bm: null,
    m: null,
    bu: null,
    u: null,
    um: null,
    bum: null,
    da: null,
    a: null,
    rtg: null,
    rtc: null,
    ec: null,
    sp: null
  };
  return o.ctx = { _: o }, o.root = t ? t.root : o, o.emit = sl.bind(null, o), e.ce && e.ce(o), o;
}
let kt = null;
const Il = () => kt || je;
let ts, In;
{
  const e = ds(), t = (n, s) => {
    let i;
    return (i = e[n]) || (i = e[n] = []), i.push(s), (o) => {
      i.length > 1 ? i.forEach((r) => r(o)) : i[0](o);
    };
  };
  ts = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => kt = n
  ), In = t(
    "__VUE_SSR_SETTERS__",
    (n) => Mn = n
  );
}
const yi = (e) => {
  const t = kt;
  return ts(e), e.scope.on(), () => {
    e.scope.off(), ts(t);
  };
}, Li = () => {
  kt && kt.scope.off(), ts(null);
};
function mr(e) {
  return e.vnode.shapeFlag & 4;
}
let Mn = !1;
function Ml(e, t = !1, n = !1) {
  t && In(t);
  const { props: s, children: i } = e.vnode, o = mr(e);
  cl(e, s, o, t), pl(e, i, n || t);
  const r = o ? Cl(e, t) : void 0;
  return t && In(!1), r;
}
function Cl(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, qa);
  const { setup: s } = n;
  if (s) {
    Vt();
    const i = e.setupContext = s.length > 1 ? Rl(e) : null, o = yi(e), r = Nn(
      s,
      e,
      0,
      [
        e.props,
        i
      ]
    ), a = yo(r);
    if (Nt(), o(), (a || e.sp) && !bn(e) && Ja(e), a) {
      if (r.then(Li, Li), t)
        return r.then((l) => {
          In(!0);
          try {
            Oi(e, l, t);
          } finally {
            In(!1);
          }
        }).catch((l) => {
          ps(l, e, 0);
        });
      e.asyncDep = r;
    } else
      Oi(e, r);
  } else
    hr(e);
}
function Oi(e, t, n) {
  le(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : me(t) && (e.setupState = Uo(t)), hr(e);
}
function hr(e, t, n) {
  const s = e.type;
  e.render || (e.render = s.render || Ft);
}
const Pl = {
  get(e, t) {
    return Ee(e, "get", ""), e[t];
  }
};
function Rl(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, Pl),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function _s(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(Uo(Ma(e.exposed)), {
    get(t, n) {
      if (n in t)
        return t[n];
      if (n in xn)
        return xn[n](e);
    },
    has(t, n) {
      return n in t || n in xn;
    }
  })) : e.proxy;
}
function Vl(e) {
  return le(e) && "__vccOpts" in e;
}
const ve = (e, t) => /* @__PURE__ */ Na(e, t, Mn), Nl = "3.5.41";
let Xs;
const Di = typeof window < "u" && window.trustedTypes;
if (Di)
  try {
    Xs = /* @__PURE__ */ Di.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const gr = Xs ? (e) => Xs.createHTML(e) : (e) => e, kl = "http://www.w3.org/2000/svg", Ll = "http://www.w3.org/1998/Math/MathML", ft = typeof document < "u" ? document : null, $i = ft && /* @__PURE__ */ ft.createElement("template"), Ol = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, s) => {
    const i = t === "svg" ? ft.createElementNS(kl, e) : t === "mathml" ? ft.createElementNS(Ll, e) : n ? ft.createElement(e, { is: n }) : ft.createElement(e);
    return e === "select" && s && s.multiple != null && i.setAttribute("multiple", s.multiple), i;
  },
  createText: (e) => ft.createTextNode(e),
  createComment: (e) => ft.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => ft.querySelector(e),
  setScopeId(e, t) {
    e.setAttribute(t, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(e, t, n, s, i, o) {
    const r = n ? n.previousSibling : t.lastChild;
    if (i && (i === o || i.nextSibling))
      for (; t.insertBefore(i.cloneNode(!0), n), !(i === o || !(i = i.nextSibling)); )
        ;
    else {
      $i.innerHTML = gr(
        s === "svg" ? `<svg>${e}</svg>` : s === "mathml" ? `<math>${e}</math>` : e
      );
      const a = $i.content;
      if (s === "svg" || s === "mathml") {
        const l = a.firstChild;
        for (; l.firstChild; )
          a.appendChild(l.firstChild);
        a.removeChild(l);
      }
      t.insertBefore(a, n);
    }
    return [
      // first
      r ? r.nextSibling : t.firstChild,
      // last
      n ? n.previousSibling : t.lastChild
    ];
  }
}, Dl = /* @__PURE__ */ Symbol("_vtc");
function $l(e, t, n) {
  const s = e[Dl];
  s && (t = (t ? [t, ...s] : [...s]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const Gi = /* @__PURE__ */ Symbol("_vod"), Gl = /* @__PURE__ */ Symbol("_vsh"), Fl = /* @__PURE__ */ Symbol(""), Ul = /(?:^|;)\s*display\s*:/;
function jl(e, t, n) {
  const s = e.style, i = be(n);
  let o = !1;
  if (n && !i) {
    if (t)
      if (be(t))
        for (const r of t.split(";")) {
          const a = r.slice(0, r.indexOf(":")).trim();
          n[a] == null && mn(s, a, "");
        }
      else
        for (const r in t)
          n[r] == null && mn(s, r, "");
    for (const r in n) {
      r === "display" && (o = !0);
      const a = n[r];
      a != null ? Hl(
        e,
        r,
        !be(t) && t ? t[r] : void 0,
        a
      ) || mn(s, r, a) : mn(s, r, "");
    }
  } else if (i) {
    if (t !== n) {
      const r = s[Fl];
      r && (n += ";" + r), s.cssText = n, o = Ul.test(n);
    }
  } else t && e.removeAttribute("style");
  Gi in e && (e[Gi] = o ? s.display : "", e[Gl] && (s.display = "none"));
}
const Fi = /\s*!important$/;
function mn(e, t, n) {
  if (X(n))
    n.forEach((s) => mn(e, t, s));
  else if (n == null && (n = ""), t.startsWith("--"))
    e.setProperty(t, n);
  else {
    const s = Bl(e, t);
    Fi.test(n) ? e.setProperty(
      Ht(s),
      n.replace(Fi, ""),
      "important"
    ) : e[s] = n;
  }
}
const Ui = ["Webkit", "Moz", "ms"], Ps = {};
function Bl(e, t) {
  const n = Ps[t];
  if (n)
    return n;
  let s = Je(t);
  if (s !== "filter" && s in e)
    return Ps[t] = s;
  s = To(s);
  for (let i = 0; i < Ui.length; i++) {
    const o = Ui[i] + s;
    if (o in e)
      return Ps[t] = o;
  }
  return t;
}
function Hl(e, t, n, s) {
  return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && be(s) && n === s;
}
const ji = "http://www.w3.org/1999/xlink";
function Bi(e, t, n, s, i, o = ra(t)) {
  s && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(ji, t.slice(6, t.length)) : e.setAttributeNS(ji, t, n) : n == null || o && !So(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    o ? "" : it(n) ? String(n) : n
  );
}
function Hi(e, t, n, s, i) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? gr(n) : n);
    return;
  }
  const o = e.tagName;
  if (t === "value" && o !== "PROGRESS" && // custom elements may use _value internally
  !o.includes("-")) {
    const a = o === "OPTION" ? e.getAttribute("value") || "" : e.value, l = n == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(n);
    (a !== l || !("_value" in e)) && (e.value = l), n == null && e.removeAttribute(t), e._value = n;
    return;
  }
  let r = !1;
  if (n === "" || n == null) {
    const a = typeof e[t];
    a === "boolean" ? n = So(n) : n == null && a === "string" ? (n = "", r = !0) : a === "number" && (n = 0, r = !0);
  }
  try {
    e[t] = n;
  } catch {
  }
  r && e.removeAttribute(i || t);
}
function gt(e, t, n, s) {
  e.addEventListener(t, n, s);
}
function Kl(e, t, n, s) {
  e.removeEventListener(t, n, s);
}
const Ki = /* @__PURE__ */ Symbol("_vei");
function zl(e, t, n, s, i = null) {
  const o = e[Ki] || (e[Ki] = {}), r = o[t];
  if (s && r)
    r.value = s;
  else {
    const [a, l] = Xl(t);
    if (s) {
      const m = o[t] = Ql(
        s,
        i
      );
      gt(e, a, m, l);
    } else r && (Kl(e, a, r, l), o[t] = void 0);
  }
}
const Wl = /(Once|Passive|Capture)$/, Jl = /^on:?(?:Once|Passive|Capture)$/;
function Xl(e) {
  let t, n;
  for (; (n = e.match(Wl)) && !Jl.test(e); )
    t || (t = {}), e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
  return [e[2] === ":" ? e.slice(3) : Ht(e.slice(2)), t];
}
let Rs = 0;
const Yl = /* @__PURE__ */ Promise.resolve(), Zl = () => Rs || (Yl.then(() => Rs = 0), Rs = Date.now());
function Ql(e, t) {
  const n = (s) => {
    if (!s._vts)
      s._vts = Date.now();
    else if (s._vts <= n.attached)
      return;
    const i = n.value;
    if (X(i)) {
      const o = s.stopImmediatePropagation;
      s.stopImmediatePropagation = () => {
        o.call(s), s._stopped = !0;
      };
      const r = i.slice(), a = [s];
      for (let l = 0; l < r.length && !s._stopped; l++) {
        const m = r[l];
        m && ot(
          m,
          t,
          5,
          a
        );
      }
    } else
      ot(
        i,
        t,
        5,
        [s]
      );
  };
  return n.value = e, n.attached = Zl(), n;
}
const zi = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, ql = (e, t, n, s, i, o) => {
  const r = i === "svg";
  t === "class" ? $l(e, s, r) : t === "style" ? jl(e, n, s) : as(t) ? ls(t) || zl(e, t, n, s, o) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : ec(e, t, s, r)) ? (Hi(e, t, s), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Bi(e, t, s, r, o, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && // #12408 check if it's declared prop or it's async custom element
  (tc(e, t) || // @ts-expect-error _def is private
  e._def.__asyncLoader && (/[A-Z]/.test(t) || !be(s))) ? Hi(e, Je(t), s, o, t) : (t === "true-value" ? e._trueValue = s : t === "false-value" && (e._falseValue = s), Bi(e, t, s, r));
};
function ec(e, t, n, s) {
  if (s)
    return !!(t === "innerHTML" || t === "textContent" || t in e && zi(t) && le(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const i = e.tagName;
    if (i === "IMG" || i === "VIDEO" || i === "CANVAS" || i === "SOURCE")
      return !1;
  }
  return zi(t) && be(n) ? !1 : t in e;
}
function tc(e, t) {
  const n = (
    // @ts-expect-error _def is private
    e._def.props
  );
  if (!n)
    return !1;
  const s = Je(t);
  return Array.isArray(n) ? n.some((i) => Je(i) === s) : Object.keys(n).some((i) => Je(i) === s);
}
const Lt = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return X(t) ? (n) => Wn(t, n) : t;
};
function nc(e) {
  e.target.composing = !0;
}
function Wi(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const Le = /* @__PURE__ */ Symbol("_assign"), $n = /* @__PURE__ */ Symbol("_initialValue");
function Vs(e, t, n) {
  return t && (e = e.trim()), n && (e = us(e)), e;
}
const re = {
  created(e, { modifiers: { lazy: t, trim: n, number: s } }, i) {
    e.parentNode && (e.type === "text" ? e[$n] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[$n] = e.defaultValue.replace(/\r\n?/g, `
`))), e[Le] = Lt(i);
    const o = s || i.props && i.props.type === "number";
    gt(e, t ? "change" : "input", (r) => {
      r.target.composing || e[Le](Vs(e.value, n, o));
    }), (n || o) && gt(e, "change", () => {
      e.value = Vs(e.value, n, o);
    }), t || (gt(e, "compositionstart", nc), gt(e, "compositionend", Wi), gt(e, "change", Wi));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t, modifiers: { trim: n, number: s } }) {
    const i = t ?? "", o = e[$n];
    delete e[$n], o !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== o ? e[Le](Vs(e.value, n, s)) : e.value = i;
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: s, trim: i, number: o } }, r) {
    if (e[Le] = Lt(r), e.composing) return;
    const a = (o || e.type === "number") && !/^0\d/.test(e.value) ? us(e.value) : e.value, l = t ?? "";
    if (a === l)
      return;
    const m = e.getRootNode();
    (m instanceof Document || m instanceof ShadowRoot) && m.activeElement === e && e.type !== "range" && (s && t === n || i && e.value.trim() === l) || (e.value = l);
  }
}, Ys = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, n) {
    e[Le] = Lt(n), gt(e, "change", () => {
      const s = e._modelValue, i = sn(e), o = e.checked, r = e[Le];
      if (X(s)) {
        const a = ai(s, i), l = a !== -1;
        if (o && !l)
          r(s.concat(i));
        else if (!o && l) {
          const m = [...s];
          m.splice(a, 1), r(m);
        }
      } else if (on(s)) {
        const a = new Set(s);
        o ? a.add(i) : a.delete(i), r(a);
      } else
        r(_r(e, o));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: Ji,
  beforeUpdate(e, t, n) {
    e[Le] = Lt(n), Ji(e, t, n);
  }
};
function Ji(e, { value: t, oldValue: n }, s) {
  e._modelValue = t;
  let i;
  if (X(t))
    i = ai(t, s.props.value) > -1;
  else if (on(t))
    i = t.has(s.props.value);
  else {
    if (t === n) return;
    i = Rt(t, _r(e, !0));
  }
  e.checked !== i && (e.checked = i);
}
const sc = {
  created(e, { value: t }, n) {
    e.checked = Rt(t, n.props.value), e[Le] = Lt(n), gt(e, "change", () => {
      e[Le](sn(e));
    });
  },
  beforeUpdate(e, { value: t, oldValue: n }, s) {
    e[Le] = Lt(s), t !== n && (e.checked = Rt(t, s.props.value));
  }
}, ge = {
  // <select multiple> value need to be deep traversed
  deep: !0,
  created(e, { value: t, modifiers: { number: n } }, s) {
    e._modelValue = t, gt(e, "change", () => {
      const i = Array.prototype.filter.call(e.options, (o) => o.selected).map(
        (o) => n ? us(sn(o)) : sn(o)
      );
      e[Le](
        e.multiple ? on(e._modelValue) ? new Set(i) : i : i[0]
      ), e._assigning = !0, Bo(() => {
        e._assigning = !1;
      });
    }), e[Le] = Lt(s);
  },
  // set value in mounted & updated because <select> relies on its children
  // <option>s.
  mounted(e, { value: t }) {
    Xi(e, t);
  },
  beforeUpdate(e, { value: t }, n) {
    e._modelValue = t, e[Le] = Lt(n);
  },
  updated(e, { value: t }) {
    e._assigning || Xi(e, t);
  }
};
function Xi(e, t) {
  const n = e.multiple, s = X(t);
  if (!(n && !s && !on(t))) {
    for (let i = 0, o = e.options.length; i < o; i++) {
      const r = e.options[i], a = sn(r);
      if (n)
        if (s) {
          const l = typeof a;
          l === "string" || l === "number" ? r.selected = t.some((m) => String(m) === String(a)) : r.selected = ai(t, a) > -1;
        } else
          r.selected = t.has(a);
      else if (Rt(sn(r), t)) {
        e.selectedIndex !== i && (e.selectedIndex = i);
        return;
      }
    }
    !n && e.selectedIndex !== -1 && (e.selectedIndex = -1);
  }
}
function sn(e) {
  return "_value" in e ? e._value : e.value;
}
function _r(e, t) {
  const n = t ? "_trueValue" : "_falseValue";
  return n in e ? e[n] : t;
}
const Ns = {
  created(e, t, n) {
    Gn(e, t, n, null, "created");
  },
  mounted(e, t, n) {
    Gn(e, t, n, null, "mounted");
  },
  beforeUpdate(e, t, n, s) {
    Gn(e, t, n, s, "beforeUpdate");
  },
  updated(e, t, n, s) {
    Gn(e, t, n, s, "updated");
  }
};
function ic(e, t) {
  switch (e) {
    case "SELECT":
      return ge;
    case "TEXTAREA":
      return re;
    default:
      switch (t) {
        case "checkbox":
          return Ys;
        case "radio":
          return sc;
        default:
          return re;
      }
  }
}
function Gn(e, t, n, s, i) {
  const r = ic(
    e.tagName,
    n.props && n.props.type
  )[i];
  r && r(e, t, n, s);
}
const oc = /* @__PURE__ */ Ze({ patchProp: ql }, Ol);
let Yi;
function rc() {
  return Yi || (Yi = hl(oc));
}
const ac = ((...e) => {
  const t = rc().createApp(...e), { mount: n } = t;
  return t.mount = (s) => {
    const i = cc(s);
    if (!i) return;
    const o = t._component;
    !le(o) && !o.render && !o.template && (o.template = i.innerHTML), i.nodeType === 1 && (i.textContent = "");
    const r = n(i, !1, lc(i));
    return i instanceof Element && (i.removeAttribute("v-cloak"), i.setAttribute("data-v-app", "")), r;
  }, t;
});
function lc(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function cc(e) {
  return be(e) ? document.querySelector(e) : e;
}
const uc = "tavern_multi_tts_cache", Ue = "audio_cache", dc = 1, Zi = 100, Qi = 50 * 1024 * 1024;
function qi(e) {
  const t = e.trim();
  try {
    return new URL(t.includes("://") ? t : `http://${t}`).origin;
  } catch {
    return t.replace(/\/+$/, "");
  }
}
function fc(e) {
  return e.engine === "minimax" ? {
    text: e.text,
    engine: e.engine,
    region: e.minimax?.region ?? "",
    groupId: e.minimax?.groupId ?? "",
    model: e.minimax?.model ?? "",
    voiceId: e.minimax?.voiceId ?? "",
    speed: e.minimax?.speed,
    vol: e.minimax?.vol,
    format: e.minimax?.format ?? "mp3"
  } : e.engine === "local_gsvi" ? {
    text: e.text,
    engine: e.engine,
    origin: e.localGsvi?.origin ?? "",
    model: e.localGsvi?.model ?? "",
    format: e.localGsvi?.format ?? "mp3",
    useReferenceAudio: e.localGsvi?.useReferenceAudio ?? !1,
    character: e.localGsvi?.character ?? "",
    language: e.localGsvi?.language ?? "",
    emotion: e.localGsvi?.emotion ?? "",
    referenceText: e.localGsvi?.referenceText ?? "",
    speed: e.localGsvi?.speed,
    topK: e.localGsvi?.topK,
    topP: e.localGsvi?.topP,
    temperature: e.localGsvi?.temperature,
    textLang: e.localGsvi?.textLang ?? "",
    textSplitMethod: e.localGsvi?.textSplitMethod ?? "",
    batchSize: e.localGsvi?.batchSize
  } : e.engine === "fish_audio" ? {
    text: e.text,
    engine: e.engine,
    origin: e.fishAudio?.origin ?? "",
    model: e.fishAudio?.model ?? "",
    referenceId: e.fishAudio?.referenceId ?? "",
    speed: e.fishAudio?.speed,
    volume: e.fishAudio?.volume,
    format: e.fishAudio?.format ?? "mp3"
  } : {
    text: e.text,
    engine: "index_tts",
    origin: e.indexTts?.origin ?? "",
    model: e.indexTts?.model ?? "",
    voiceId: e.indexTts?.voiceId ?? "",
    language: e.indexTts?.language ?? "",
    format: e.indexTts?.format ?? "wav",
    durationFactor: e.indexTts?.durationFactor,
    emoWeight: e.indexTts?.emoWeight,
    emotion: e.indexTts?.emotion ?? ""
  };
}
async function pc(e) {
  const t = fc(e), n = JSON.stringify(t);
  if (Object.keys(t).some((i) => /api[_-]?key|authorization|token|secret|password/i.test(i)))
    throw new Error("音频缓存键不得包含密钥字段");
  const s = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(n));
  return [...new Uint8Array(s)].map((i) => i.toString(16).padStart(2, "0")).join("");
}
function mc() {
  const e = /* @__PURE__ */ new Map();
  return {
    async get(t) {
      return e.get(t);
    },
    async put(t) {
      e.set(t.key, t);
    },
    async delete(t) {
      e.delete(t);
    },
    async clear() {
      e.clear();
    },
    async getAll() {
      return [...e.values()];
    }
  };
}
function hc(e, t) {
  let n = null, s = null, i = 0;
  function o(a) {
    n = a, a.onversionchange = () => {
      a.close(), n === a && (n = null);
    };
    const l = a.onclose;
    return a.onclose = (m) => {
      n === a && (n = null), typeof l == "function" && l.call(a, m);
    }, a;
  }
  async function r() {
    return n || (s ? await s : (s = new Promise((a, l) => {
      const m = e.open(t, dc);
      i += 1, m.onupgradeneeded = () => {
        const d = m.result;
        d.objectStoreNames.contains(Ue) || d.createObjectStore(Ue, { keyPath: "key" });
      }, m.onsuccess = () => a(o(m.result)), m.onerror = () => l(m.error ?? Error("IndexedDB 打开失败"));
    }).finally(() => {
      s = null;
    }), await s));
  }
  return {
    getDb: r,
    close() {
      n?.close(), n = null;
    },
    getOpenCount() {
      return i;
    }
  };
}
function gc(e, t) {
  const n = hc(e, t);
  async function s() {
    return await n.getDb();
  }
  return {
    async get(i) {
      const o = await s();
      return await new Promise((r, a) => {
        const m = o.transaction(Ue, "readonly").objectStore(Ue).get(i);
        m.onsuccess = () => r(m.result), m.onerror = () => a(m.error ?? Error("读取缓存失败"));
      });
    },
    async put(i) {
      const o = await s();
      await new Promise((r, a) => {
        const l = o.transaction(Ue, "readwrite");
        l.objectStore(Ue).put(i), l.oncomplete = () => r(), l.onerror = () => a(l.error ?? Error("写入缓存失败"));
      });
    },
    async delete(i) {
      const o = await s();
      await new Promise((r, a) => {
        const l = o.transaction(Ue, "readwrite");
        l.objectStore(Ue).delete(i), l.oncomplete = () => r(), l.onerror = () => a(l.error ?? Error("删除缓存失败"));
      });
    },
    async clear() {
      const i = await s();
      await new Promise((o, r) => {
        const a = i.transaction(Ue, "readwrite");
        a.objectStore(Ue).clear(), a.oncomplete = () => o(), a.onerror = () => r(a.error ?? Error("清空缓存失败"));
      });
    },
    async getAll() {
      const i = await s();
      return await new Promise((o, r) => {
        const l = i.transaction(Ue, "readonly").objectStore(Ue).openCursor(), m = [];
        l.onsuccess = () => {
          const d = l.result;
          if (!d) {
            o(m);
            return;
          }
          m.push(d.value), d.continue();
        }, l.onerror = () => r(l.error ?? Error("读取缓存记录失败"));
      });
    }
  };
}
async function _c(e) {
  const t = await e.getAll();
  let n = t.reduce((o, r) => o + (r.blob?.size ?? 0), 0);
  if (t.length <= Zi && n <= Qi)
    return;
  const s = [...t].sort((o, r) => o.created_at - r.created_at);
  let i = t.length;
  for (const o of s) {
    if (i <= Zi && n <= Qi)
      break;
    await e.delete(o.key), i -= 1, n -= o.blob?.size ?? 0;
  }
}
function vc(e) {
  const t = e?.backend === "memory" ? mc() : gc(
    e?.indexedDB ?? indexedDB,
    e?.dbName ?? uc
  );
  return {
    async get(n) {
      return (await t.get(n))?.blob ?? null;
    },
    async set(n, s, i = Date.now()) {
      await t.put({
        key: n,
        blob: s,
        created_at: i
      }), await _c(t);
    },
    async delete(n) {
      await t.delete(n);
    },
    async clear() {
      await t.clear();
    },
    async stats() {
      const n = await t.getAll();
      return {
        count: n.length,
        totalBytes: n.reduce((s, i) => s + (i.blob?.size ?? 0), 0)
      };
    },
    async list(n, s) {
      const o = (await t.getAll()).sort((a, l) => l.created_at - a.created_at), r = Math.max(0, (n - 1) * s);
      return {
        items: o.slice(r, r + s).map((a) => ({
          key: a.key,
          size: a.blob?.size ?? 0,
          createdAt: a.created_at
        })),
        total: o.length,
        totalBytes: o.reduce((a, l) => a + (l.blob?.size ?? 0), 0)
      };
    }
  };
}
const vs = vc({
  backend: typeof indexedDB > "u" ? "memory" : "indexeddb"
});
function yc(e) {
  return vs.get(e);
}
function bc(e, t) {
  return vs.set(e, t);
}
function vr() {
  return vs.clear();
}
function xc() {
  return vs.stats();
}
let It = null, Xn = null;
function yr() {
  It && (It.pause(), Xn?.());
}
function br(e, t, n, s, i) {
  const o = URL.createObjectURL(e), r = new Audio(o);
  let a = "paused";
  const l = () => {
    URL.revokeObjectURL(o), It === r && (It = null, Xn = null);
  }, m = () => {
    It && It !== r && (It.pause(), Xn?.()), It = r, Xn = l;
  };
  r.onplay = () => {
    a = "playing", t?.();
  }, r.onpause = () => {
    a === "ended" || a === "error" || (a = "paused", i?.());
  }, r.onended = () => {
    a = "ended", l(), n?.();
  }, r.onerror = (g) => {
    a = "error", l(), s?.(g);
  };
  const d = async () => {
    m();
    try {
      await r.play();
    } catch (g) {
      throw a = "error", l(), s?.(g), g;
    }
  };
  return d().catch(() => {
  }), {
    stop: () => {
      a = "ended", r.pause(), l();
    },
    pause: () => {
      a === "playing" && r.pause();
    },
    resume: d,
    restart: async () => {
      r.currentTime = 0, await d();
    },
    getState: () => a
  };
}
function xr(e) {
  return [...e].map((n) => n.charCodeAt(0) < 32 || '<>:"/\\|?*'.includes(n) ? "_" : n).join("").trim() || "audio.mp3";
}
function Tc(e, t, n = "mp3") {
  return xr(`tavern_multi_tts_${e}_${t}.${n}`);
}
function wc(e, t) {
  const n = xr(t), s = URL.createObjectURL(e), i = URL.revokeObjectURL.bind(URL), o = document.createElement("a");
  o.href = s, o.download = n, document.body.appendChild(o), o.click(), o.remove(), window.setTimeout(() => i(s), 0);
}
const Sc = "Tavern Multi-TTS", ks = "tavern_multi_tts", Ec = "1.0.0", Ls = "tavern-multi-tts-root", Ae = "[Tavern Multi-TTS]", ns = ["ZH", "EN", "JA", "AR", "ES"], bi = ["s3-pro-free", "s3-pro", "drama-3"], Tr = 3, wr = [
  "speech-02-hd",
  "speech-02-turbo",
  "speech-2.8-hd",
  "speech-2.8-turbo",
  "speech-2.6-hd",
  "speech-2.6-turbo"
], Sr = [
  "<VOICE_RULE>",
  '仅对映射名单内角色（${mapped_characters}）的直接台词添加 <say char="角色名">...</say> 标签。',
  "char 必须与名单中的角色名完全一致，禁止用别名、称呼或 <user>。",
  "不要给旁白、动作描写、心理活动、双语翻译加 <say>；禁止空标签或嵌套标签。",
  "可在台词内自然穿插以下英文圆括号语气词（克制使用，禁止使用表外括号词）：",
  "(laughs), (chuckle), (coughs), (clear-throat), (groans), (breath), (pant), (inhale), (exhale), (gasps), (sniffs), (sighs), (snorts), (burps), (lip-smacking), (humming), (hissing), (emm), (sneezes)",
  '示例：<say char="角色名">(laughs)你好呀！</say>',
  "</VOICE_RULE>"
].join(`
`), Er = [
  "<VOICE_RULE>",
  "总则：",
  '仅对映射名单内角色（${mapped_characters}）的直接台词添加 <say char="角色名">...</say> 标签。',
  "char 必须与名单中的角色名完全一致，禁止用别名、称呼或 <user>。",
  "不要给旁白、动作描写、心理活动、双语翻译加 <say>；禁止空标签、嵌套标签和括号语气词（如 (laughs)、(sighs)）。",
  "",
  "情绪规则：",
  '仅当台词有明显情绪变化时加 emo="名称:数值"；日常、闲聊、平静叙述省略 emo，不要补“平静”。',
  "合法名称仅限：喜、怒、哀、惧、厌恶、低落、惊喜、平静。",
  "每句独立判断，不沿用上一句；优先 1 项，复合情绪最多 3 项，半角逗号分隔（char 与 emo 顺序不限）。",
  "数值范围 (0, 1.0]，尽量克制：轻微 0.10–0.35，明显 0.35–0.60，仅重大爆发用 0.80 以上。",
  "禁止：八位数组、英文情绪名、零值、重复名称或无意义堆叠。",
  "示例：",
  '<say char="角色名">今天要去哪里？</say>',
  '<say char="角色名" emo="怒:0.35">别骗我。</say>',
  '<say char="角色名" emo="哀:0.30,低落:0.15">我不想再等了。</say>',
  "</VOICE_RULE>"
].join(`
`), Ar = [
  "<VOICE_RULE>",
  '仅对映射名单内角色（${mapped_characters}）的直接台词添加 <say char="角色名">...</say> 标签。',
  "char 必须与名单中的角色名完全一致，禁止用别名、称呼或 <user>。",
  "不要给旁白、动作描写、心理活动、双语翻译加 <say>；禁止空标签或嵌套标签。",
  "",
  "语气提示（英文方括号）：",
  "日常、平静闲聊不加标签；仅在有明确情绪、语气或发声表现时，在对应发声位置加简短英文方括号提示（1–4 个英文词，如 [sigh]、[whispers softly]）。",
  "每句通常 0–1 项，最多 2 项；禁止冗长句子、中文括号、圆括号语气词及尖括号标签（如 <whisper>、<emphasis>）。",
  "常用示例词/短语：[laugh]、[chuckle]、[sigh]、[gasp]、[pause]、[inhale]、[whisper]、[whispers softly]、[teasing]、[choked up]、[voice drops, cold]、[through gritted teeth]",
  "示例：",
  '<say char="角色名">今天要去哪里？</say>',
  '<say char="角色名">[chuckle]你居然真的来了。</say>',
  '<say char="角色名">[whispers softly]小声一点，别让他们听见。</say>',
  '<say char="角色名">[voice drops, cold]我只问最后一遍。[pause]你到底是谁？</say>',
  "</VOICE_RULE>"
].join(`
`), Ac = [
  [
    "<VOICE_RULE>",
    "请仅对角色：${mapped_characters} 的“直接台词”添加 <say char=“角色名”>...</say> 标签。",
    "角色映射名单：${mapped_characters}",
    "若说话者在映射名单中，char 必须与映射角色名完全一致。",
    "若说话者不在映射名单中，也必须填写真实说话角色名，char 不可省略。",
    " <say char=“角色名”>不要填<user>。",
    "不要给旁白、动作描写、心理活动添、双语的中文翻译内容加 <say> 标签。",
    "可在 <say> </say> 之间自然加入语气词标签，但不要滥用。",
    "仅可使用以下语气词标签：",
    "(laughs), (chuckle), (coughs), (clear-throat), (groans), (breath), (pant), (inhale), (exhale), (gasps), (sniffs), (sighs), (snorts), (burps), (lip-smacking), (humming), (hissing), (emm), (sneezes)",
    "除上述外，禁止输出其它括号语气词（如 (softly)、(gently)）。",
    "不要输出空的 <say></say>，不要嵌套 <say> 标签。",
    "示例:",
    " <say char=“角色名”>“(laughs)你好呀！” </say>",
    "</VOICE_RULE>"
  ].join(`
`),
  [
    "<VOICE_RULE>",
    '请仅对角色：${mapped_characters} 的“直接台词”添加 <say char="角色名">...</say> 标签。',
    "角色映射名单：${mapped_characters}",
    "char 必须与映射角色名完全一致，不要使用其他称呼。",
    '<say char="角色名">禁止填<user>。',
    "不要给旁白、动作描写、心理活动、双语的中文翻译内容加 <say> 标签。",
    "可在 <say> </say> 之间自然加入语气词标签，但不要滥用。",
    "仅可使用以下语气词标签：",
    "(laughs), (chuckle), (coughs), (clear-throat), (groans), (breath), (pant), (inhale), (exhale), (gasps), (sniffs), (sighs), (snorts), (burps), (lip-smacking), (humming), (hissing), (emm), (sneezes)",
    "除上述外，禁止输出其它括号语气词（如 (softly)、(gently)）。",
    "不要输出空的 <say></say>，不要嵌套 <say> 标签。",
    "示例:",
    " <say char=“角色名”>“(laughs)你好呀！” </say>",
    "</VOICE_RULE>"
  ].join(`
`)
], Ic = [
  [
    "<VOICE_RULE>",
    "总则：",
    '请仅对角色：${mapped_characters} 的“直接台词”添加 <say char="角色名">...</say> 标签。',
    "角色映射名单：${mapped_characters}",
    "char 必须与映射角色名完全一致，不要使用其他称呼。",
    '<say char="角色名">禁止填<user>。',
    "不要给旁白、动作描写、心理活动、双语的中文翻译内容加 <say> 标签。",
    "不要输出空的 <say></say>，不要嵌套 <say> 标签。",
    "禁止括号语气词（如 (laughs)、(sighs)、(softly)）。",
    "",
    "情绪规则：",
    '当对话内容有明显情绪变化时应为角色添加情绪向量 emo="名称:数值"。',
    "合法情绪向量仅限：喜、怒、哀、惧、厌恶、低落、惊喜、平静。",
    "每句独立判断；不要沿用上一句，也不要给日常句补“平静”",
    '日常、闲聊、平静叙述省略 emo，只写：<say char="角色名">台词</say>',
    "允许使用1 至 3 项不同情绪；优先用一项，确有复合情绪时最多三项。多项用半角逗号分隔。char 与 emo 属性顺序不限。",
    "每个数值必须是大于 0、不超过 1.0 的有限数字。轻微 0.10–0.35，明显 0.35–0.60，0.80 以上只用于重大爆发，数值使用尽量克制不要滥用。",
    "禁止：八位数组、英文情绪名、零值占位、重复名称、无意义堆叠。",
    "示例:",
    '<say char="角色名">今天要去哪里？</say>',
    '<say char="角色名" emo="怒:0.35">别骗我。</say>',
    '<say char="角色名" emo="哀:0.30,低落:0.15">我不想再等了。</say>',
    "</VOICE_RULE>"
  ].join(`
`)
], Mc = [
  [
    "<VOICE_RULE>",
    '请仅对角色：${mapped_characters} 的直接台词添加 <say char="角色名">...</say> 标签。',
    "角色映射名单：${mapped_characters}",
    "char 必须与映射角色名完全一致，不要使用其他称呼。",
    '<say char="角色名">禁止填<user>。',
    "不要给旁白、动作描写、心理活动、双语的中文翻译内容加 <say> 标签。",
    "不要输出空的 <say></say>，不要嵌套 <say> 标签。",
    "",
    "支持方括号标签进行自然语言情绪语气提示，如[happy]。",
    "日常、平静、普通闲聊不要添加提示标签。",
    "只有出现明确语气、情绪或声音表现需求时，才在台词中使用英文方括号提示。",
    "每句通常不超过 1 项，确有必要最多 2 项。",
    "标签必须短小、自然、符合上下文，不要堆叠或使用互相冲突的标签。",
    "标签应放在它实际影响的发声位置附近。",
    "",
    "可用写法示例：",
    '<say char="角色名">今天要去哪里？</say>',
    '<say char="角色名">[laughing]你居然真的来了。</say>',
    '<say char="角色名">我只是有点累。[sigh]</say>',
    '<say char="角色名">[whispers softly]小声一点，别让他们听见。</say>',
    '<say char="角色名">[inhale]好，我准备好了。</say>',
    "",
    "常见提示包括：",
    "[laugh]、[laughing]、[chuckle]、[sigh]、[gasp]、",
    "[pause]、[inhale]、[exhale]、[whisper]、",
    "[angry]、[excited]、[sad]、[surprised]",
    "",
    "方括号内容属于自然语言描述，并非固定标签表；但禁止输出冗长句子、中文括号提示、圆括号语气词。",
    "</VOICE_RULE>"
  ].join(`
`)
], xt = {
  schemaVersion: Tr,
  enabled: !0,
  ttsEngine: "minimax",
  apiKey: "",
  groupId: "",
  voiceId: "",
  voiceCatalogSelectedId: "",
  minimaxRegion: "international",
  testLanguage: "ja",
  model: "speech-2.8-hd",
  speed: 1,
  vol: 1,
  requestTimeoutMs: 15e3,
  maxConcurrency: 3,
  prefetchMode: "auto_all",
  prefetchFirstCount: 2,
  localGsviBaseUrl: "",
  localGsviAuthToken: "",
  localGsviModel: "",
  localGsviFormat: "mp3",
  localGsviUseReferenceAudio: !1,
  localGsviCharacter: "",
  localGsviLanguage: "ja",
  localGsviEmotion: "",
  localGsviReferenceText: "",
  localGsviTopK: 20,
  localGsviTopP: 0.7,
  localGsviTemperature: 0.7,
  localGsviTextLang: "多语种混合",
  localGsviTextSplitMethod: "按标点符号切",
  localGsviBatchSize: 1,
  characterMappings: [],
  characterMappingPresets: [],
  gsviCharacterMappings: [],
  gsviCharacterMappingPresets: [],
  indexTtsBaseUrl: "http://127.0.0.1:7860",
  indexTtsVoiceId: "",
  indexTtsLanguage: "ZH",
  indexTtsCharacterMappings: [],
  indexTtsCharacterMappingPresets: [],
  indexTtsDurationFactor: 1,
  indexTtsEmoWeight: 0.8,
  fishAudioApiKey: "",
  fishAudioModel: "s3-pro-free",
  fishAudioReferenceId: "",
  fishAudioSpeed: 1,
  fishAudioVolume: 0,
  fishAudioCharacterMappings: [],
  fishAudioCharacterMappingPresets: [],
  injectEnabled: !0,
  injectDepth: 1,
  injectRole: "system",
  injectTemplate: Sr,
  indexTtsInjectTemplate: Er,
  fishAudioInjectTemplate: Ar
};
function Tt(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
function te(e, t) {
  return typeof e == "string" ? e : t;
}
function Os(e, t, n) {
  const s = te(e, t) || t;
  return n.includes(s) ? t : s;
}
function Ds(e, t) {
  return typeof e == "boolean" ? e : t;
}
function Ne(e, t, n, s, i = !1) {
  const o = typeof e == "number" ? e : Number(e);
  if (!Number.isFinite(o))
    return s;
  const r = i ? Math.round(o) : o;
  return Math.min(n, Math.max(t, r));
}
function Cc(e) {
  return e === "minimax" || e === "local_gsvi" || e === "index_tts" || e === "fish_audio" ? e : "minimax";
}
function Ir(e) {
  return ns.includes(String(e)) ? e : xt.indexTtsLanguage;
}
function Pc(e) {
  return e === "s2.1-pro-free" ? "s3-pro-free" : e === "s2.1-pro" ? "s3-pro" : bi.find((t) => t === e) ?? xt.fishAudioModel;
}
function Rc(e) {
  return e === "beijing" ? "beijing" : "international";
}
function Vc(e) {
  return wr.includes(String(e)) ? e : xt.model;
}
function Nc(e) {
  return e === "manual" || e === "auto_first_n" || e === "auto_all" ? e : xt.prefetchMode;
}
function kc(e) {
  return e === "user" || e === "assistant" || e === "system" ? e : xt.injectRole;
}
function Lc(e) {
  return e === "zh" || e === "en" || e === "ja" ? e : xt.testLanguage;
}
function Oc(e) {
  return e === "wav" ? "wav" : "mp3";
}
function Mr(e) {
  return Array.isArray(e) ? e.filter(Tt).map((t) => ({
    characterName: te(t.characterName, "").trim(),
    minimaxVoiceId: te(t.minimaxVoiceId, "").trim()
  })).filter((t) => t.characterName || t.minimaxVoiceId) : [];
}
function Dc(e) {
  return Array.isArray(e) ? e.filter(Tt).map((t) => ({
    name: te(t.name, "").trim(),
    mappings: Mr(t.mappings)
  })).filter((t) => t.name) : [];
}
function Cr(e) {
  return Array.isArray(e) ? e.filter(Tt).map((t) => ({
    characterName: te(t.characterName, "").trim(),
    gsviVoiceId: te(t.gsviVoiceId, "").trim(),
    gsviLanguage: te(t.gsviLanguage, "").trim(),
    gsviEmotion: te(t.gsviEmotion, "").trim()
  })).filter((t) => t.characterName || t.gsviVoiceId) : [];
}
function $c(e) {
  return Array.isArray(e) ? e.filter(Tt).map((t) => ({
    name: te(t.name, "").trim(),
    mappings: Cr(t.mappings)
  })).filter((t) => t.name) : [];
}
function Pr(e) {
  return Array.isArray(e) ? e.filter(Tt).map((t) => ({
    characterName: te(t.characterName, "").trim(),
    indexTtsVoiceId: te(t.indexTtsVoiceId, "").trim(),
    indexTtsLanguage: Ir(t.indexTtsLanguage)
  })).filter((t) => t.characterName || t.indexTtsVoiceId) : [];
}
function Gc(e) {
  return Array.isArray(e) ? e.filter(Tt).map((t) => ({
    name: te(t.name, "").trim(),
    mappings: Pr(t.mappings)
  })).filter((t) => t.name) : [];
}
function Rr(e) {
  return Array.isArray(e) ? e.filter(Tt).map((t) => ({
    characterName: te(t.characterName, "").trim(),
    fishAudioReferenceId: te(t.fishAudioReferenceId, "").trim()
  })).filter((t) => t.characterName || t.fishAudioReferenceId) : [];
}
function Fc(e) {
  return Array.isArray(e) ? e.filter(Tt).map((t) => ({
    name: te(t.name, "").trim(),
    mappings: Rr(t.mappings)
  })).filter((t) => t.name) : [];
}
function Uc(e, t) {
  const n = typeof e == "number" ? e : Number(e);
  return Number.isFinite(n) ? n : t;
}
function qt(e) {
  const t = Tt(e) ? e : {};
  return {
    schemaVersion: Tr,
    enabled: Ds(t.enabled, xt.enabled),
    ttsEngine: Cc(t.ttsEngine),
    apiKey: te(t.apiKey, ""),
    groupId: te(t.groupId, ""),
    voiceId: te(t.voiceId, ""),
    voiceCatalogSelectedId: te(t.voiceCatalogSelectedId, ""),
    minimaxRegion: Rc(t.minimaxRegion),
    testLanguage: Lc(t.testLanguage),
    model: Vc(t.model),
    speed: Ne(t.speed, 0.5, 2, 1),
    vol: Ne(t.vol, 0, 10, 1),
    requestTimeoutMs: Ne(t.requestTimeoutMs, 1e3, 3e4, 15e3, !0),
    maxConcurrency: Ne(t.maxConcurrency, 1, 10, 3, !0),
    prefetchMode: Nc(t.prefetchMode),
    prefetchFirstCount: Ne(t.prefetchFirstCount, 1, 10, 2, !0),
    localGsviBaseUrl: te(t.localGsviBaseUrl, ""),
    localGsviAuthToken: te(t.localGsviAuthToken, ""),
    localGsviModel: te(t.localGsviModel, ""),
    localGsviFormat: Oc(t.localGsviFormat),
    localGsviUseReferenceAudio: Ds(t.localGsviUseReferenceAudio, !1),
    localGsviCharacter: te(t.localGsviCharacter, ""),
    localGsviLanguage: te(t.localGsviLanguage, "ja"),
    localGsviEmotion: te(t.localGsviEmotion, ""),
    localGsviReferenceText: te(t.localGsviReferenceText, ""),
    localGsviTopK: Ne(t.localGsviTopK, 1, 200, 20, !0),
    localGsviTopP: Ne(t.localGsviTopP, 0, 1, 0.7),
    localGsviTemperature: Ne(t.localGsviTemperature, 0, 2, 0.7),
    localGsviTextLang: te(t.localGsviTextLang, "多语种混合"),
    localGsviTextSplitMethod: te(t.localGsviTextSplitMethod, "按标点符号切"),
    localGsviBatchSize: Ne(t.localGsviBatchSize, 1, 8, 1, !0),
    characterMappings: Mr(t.characterMappings),
    characterMappingPresets: Dc(t.characterMappingPresets),
    gsviCharacterMappings: Cr(t.gsviCharacterMappings),
    gsviCharacterMappingPresets: $c(t.gsviCharacterMappingPresets),
    indexTtsBaseUrl: te(t.indexTtsBaseUrl, xt.indexTtsBaseUrl),
    indexTtsVoiceId: te(t.indexTtsVoiceId, ""),
    indexTtsLanguage: Ir(t.indexTtsLanguage),
    indexTtsCharacterMappings: Pr(t.indexTtsCharacterMappings),
    indexTtsCharacterMappingPresets: Gc(t.indexTtsCharacterMappingPresets),
    indexTtsDurationFactor: Ne(t.indexTtsDurationFactor, 0.5, 2, 1),
    indexTtsEmoWeight: Ne(t.indexTtsEmoWeight, 0, 1, 0.8),
    fishAudioApiKey: te(t.fishAudioApiKey, ""),
    fishAudioModel: Pc(t.fishAudioModel),
    fishAudioReferenceId: te(t.fishAudioReferenceId, ""),
    fishAudioSpeed: Ne(t.fishAudioSpeed, 0.5, 2, 1),
    fishAudioVolume: Uc(t.fishAudioVolume, 0),
    fishAudioCharacterMappings: Rr(t.fishAudioCharacterMappings),
    fishAudioCharacterMappingPresets: Fc(
      t.fishAudioCharacterMappingPresets
    ),
    injectEnabled: Ds(t.injectEnabled, !0),
    injectDepth: Ne(t.injectDepth, 0, 50, 1, !0),
    injectRole: kc(t.injectRole),
    injectTemplate: Os(
      t.injectTemplate,
      Sr,
      Ac
    ),
    indexTtsInjectTemplate: Os(
      t.indexTtsInjectTemplate,
      Er,
      Ic
    ),
    fishAudioInjectTemplate: Os(
      t.fishAudioInjectTemplate,
      Ar,
      Mc
    )
  };
}
function Ct(e, t) {
  return JSON.stringify(e) === JSON.stringify(t);
}
function jc(e, t) {
  return e.enabled !== t.enabled || e.injectEnabled !== t.injectEnabled || e.injectDepth !== t.injectDepth || e.injectRole !== t.injectRole || e.injectTemplate !== t.injectTemplate || e.indexTtsInjectTemplate !== t.indexTtsInjectTemplate || e.fishAudioInjectTemplate !== t.fishAudioInjectTemplate || e.ttsEngine !== t.ttsEngine || !Ct(e.characterMappings, t.characterMappings) || !Ct(e.gsviCharacterMappings, t.gsviCharacterMappings) || !Ct(e.indexTtsCharacterMappings, t.indexTtsCharacterMappings) || !Ct(e.fishAudioCharacterMappings, t.fishAudioCharacterMappings);
}
function Bc(e, t) {
  return e.enabled !== t.enabled || e.ttsEngine !== t.ttsEngine || !Ct(e.characterMappings, t.characterMappings) || !Ct(e.gsviCharacterMappings, t.gsviCharacterMappings) || !Ct(e.indexTtsCharacterMappings, t.indexTtsCharacterMappings) || !Ct(e.fishAudioCharacterMappings, t.fishAudioCharacterMappings);
}
function Hc(e, t) {
  return {
    syncInjection: jc(e, t),
    refreshDecorations: Bc(e, t)
  };
}
function Kc(e, t, n = {}) {
  let s = !1, i = !1, o = null, r = null, a = null;
  function l() {
    return qt(e.readRawSettings());
  }
  function m() {
    const C = l();
    return e.writeSettings(C), C;
  }
  function d() {
    if (s)
      return !0;
    const C = document.getElementById(Ls);
    C && C.remove();
    const P = e.findSettingsRoot();
    return P ? (a = document.createElement("div"), a.id = Ls, a.dataset.tavernMultiTts = "settings", P.appendChild(a), t.mount(a, l()), r = e.onPageHide(() => {
      g({ removeSettings: !1 });
    }), s = !0, n.startRuntime?.(), console.info(`${Ae} settings panel mounted`), !0) : !1;
  }
  function g(C) {
    n.stopRuntime?.(), n.stopPlayback?.(), o?.(), o = null, i = !1, r?.(), r = null, t.unmount(), (a ?? document.getElementById(Ls))?.remove(), a = null, s = !1, C.removeSettings && e.removeSettings();
  }
  function x() {
    s || i || (m(), !d() && (i = !0, o = e.onAppReady(() => {
      const C = i;
      i = !1;
      const P = o;
      o = null, P?.(), C && (d() || console.error(
        `${Ae} 未找到扩展设置容器 (#extensions_settings2 / #extensions_settings)，无法挂载设置面板`
      ));
    })));
  }
  function w(C) {
    const P = l();
    P.enabled = C, e.writeSettings(P), n.syncInjection?.(), n.refreshDecorations?.();
  }
  function O(C) {
    const P = l();
    P.injectEnabled = C, e.writeSettings(P), n.syncInjection?.();
  }
  return {
    activate: x,
    disable() {
      g({ removeSettings: !1 }), console.info(`${Ae} disabled`);
    },
    destroy() {
      g({ removeSettings: !1 });
    },
    install() {
      m();
    },
    clean() {
      return g({ removeSettings: !0 }), console.info(`${Ae} settings cleaned`), n.clearCache?.();
    },
    delete() {
      return g({ removeSettings: !0 }), console.info(`${Ae} deleted`), n.clearCache?.();
    },
    updateSettings(C) {
      const P = l();
      e.writeSettings(qt(C));
      const H = Hc(P, l());
      H.syncInjection && n.syncInjection?.(), H.refreshDecorations && n.refreshDecorations?.();
    },
    setEnabled: w,
    setInjectEnabled: O,
    isActive() {
      return s;
    }
  };
}
function zc() {
  return document.querySelector("#extensions_settings2") ?? document.querySelector("#extensions_settings");
}
class k extends Error {
  code;
  status;
  constructor(t, n, s) {
    super(t), this.name = "TtsRequestError", this.code = n, this.status = s;
  }
}
function Vr(e) {
  return e instanceof k;
}
function Wc(e) {
  return new k(`请求超时（${e}ms），请检查网络或增大超时时间`, "timeout");
}
function Jc() {
  return new k("请求已取消", "cancelled");
}
async function vt(e, t, n, s) {
  const i = new AbortController();
  let o = !1, r = !1, a = null;
  const l = () => {
    r || (r = !0, clearTimeout(d), g?.removeEventListener("abort", x));
  }, m = () => o && !g?.aborted ? Wc(s) : Jc(), d = setTimeout(() => {
    o = !0, i.abort("timeout");
  }, s), g = n.signal, x = () => {
    i.abort(g?.reason ?? "cancelled");
  };
  g && (g.aborted ? i.abort(g.reason ?? "cancelled") : g.addEventListener("abort", x, { once: !0 }));
  const w = () => {
    a?.(m());
  };
  i.signal.addEventListener("abort", w);
  const O = () => new Promise((P, H) => {
    if (i.signal.aborted) {
      H(m());
      return;
    }
    a = H;
  }), C = async (P) => {
    try {
      return await Promise.race([P, O()]);
    } catch (H) {
      throw H instanceof k ? H : i.signal.aborted ? m() : H;
    } finally {
      l(), i.signal.removeEventListener("abort", w);
    }
  };
  try {
    const P = await Promise.race([
      e(t, {
        ...n,
        signal: i.signal
      }),
      O()
    ]);
    return {
      ok: P.ok,
      status: P.status,
      statusText: P.statusText,
      headers: P.headers,
      text: () => C(P.text()),
      async json() {
        const H = await C(P.text());
        try {
          return JSON.parse(H);
        } catch {
          throw new k(
            "服务返回的不是合法 JSON，请检查地址或稍后重试",
            "invalid_json"
          );
        }
      },
      blob: () => C(P.blob()),
      close: l
    };
  } catch (P) {
    throw l(), i.signal.removeEventListener("abort", w), P instanceof k ? P : i.signal.aborted ? m() : P;
  }
}
function en(e, t) {
  return `${e.replace(/\/+$/, "")}${t.startsWith("/") ? "" : "/"}${t}`;
}
function Xc(e) {
  const t = e.trim();
  try {
    return new URL(t.includes("://") ? t : `http://${t}`).origin;
  } catch {
    return t.replace(/\/+$/, "");
  }
}
function Yc(e) {
  return new Promise((t) => {
    setTimeout(t, e);
  });
}
const Zc = /api[_-]?key|authorization|token|secret|cookie|password/i;
function ss(e) {
  if (typeof e == "string")
    return e.length > 80 ? `${e.slice(0, 80)}…(len=${e.length})` : e;
  if (Array.isArray(e))
    return e.map((n) => ss(n));
  if (!e || typeof e != "object")
    return e;
  const t = {};
  for (const [n, s] of Object.entries(e)) {
    if (Zc.test(n)) {
      t[n] = "[redacted]";
      continue;
    }
    if (n === "text" || n === "input" || n === "referenceText" || n === "reference_text") {
      t[n] = typeof s == "string" ? `[text len=${s.length}]` : "[text]";
      continue;
    }
    t[n] = ss(s);
  }
  return t;
}
function ys(e, t, n) {
  if (n === void 0) {
    console.info(`${Ae} [${e}] ${t}`);
    return;
  }
  console.info(`${Ae} [${e}] ${t}`, ss(n));
}
function is(e, t, n) {
  if (n === void 0) {
    console.warn(`${Ae} [${e}] ${t}`);
    return;
  }
  console.warn(`${Ae} [${e}] ${t}`, ss(n));
}
const Nr = "IndexTTS-2.5", Zs = "indextts", Qs = "1", qs = "2.5";
function Cn(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
function Qc(e) {
  return ns.includes(String(e));
}
function qc(e) {
  const t = {
    model: Nr,
    input: e.text,
    voice: e.voiceId.trim(),
    response_format: "wav",
    language: e.language,
    duration_factor: e.durationFactor,
    emo_weight: e.emoWeight
  };
  return e.emotion && Object.keys(e.emotion).length > 0 && (t.emotion = e.emotion), t;
}
function eu(e) {
  if (!e.baseUrl.trim())
    throw new k("请先填写 IndexTTS 服务地址", "config");
  if (!e.voiceId.trim())
    throw new k("请先选择 IndexTTS 音色预设", "config");
  if (!Qc(e.language))
    throw new k("IndexTTS 语言必须是 ZH、EN、JA、AR 或 ES", "config");
  if (!e.text.trim())
    throw new k("IndexTTS 合成文本为空", "config");
}
function tu(e) {
  return (e ?? "").split(";")[0]?.trim().toLowerCase() === "audio/wav";
}
function nu(e, t) {
  if (Cn(e) && Cn(e.error)) {
    const n = typeof e.error.code == "string" ? e.error.code.trim() : "", s = typeof e.error.message == "string" ? e.error.message.trim() : "";
    if (n || s)
      return new k(
        `IndexTTS 请求失败：code=${n || "unknown"}, message=${s || "（无消息）"}`,
        "http",
        t
      );
  }
  return new k(`IndexTTS 请求失败：HTTP ${t}`, "http", t);
}
async function $s(e) {
  try {
    const t = await e.text();
    try {
      return nu(JSON.parse(t), e.status);
    } catch {
      return new k(
        `IndexTTS 请求失败：HTTP ${e.status}`,
        "http",
        e.status
      );
    }
  } catch (t) {
    return t instanceof k ? new k(
      `IndexTTS 请求失败：HTTP ${e.status}`,
      "http",
      e.status
    ) : new k(
      `IndexTTS 请求失败：HTTP ${e.status}`,
      "http",
      e.status
    );
  }
}
function su(e) {
  return e.service !== Zs ? `IndexTTS 健康检查失败：服务名无效（期望 ${Zs}）` : e.api_version !== Qs ? `IndexTTS 健康检查失败：API 版本不匹配（期望 ${Qs}）` : e.model_version !== qs ? `IndexTTS 健康检查失败：模型版本不匹配（期望 ${qs}）` : e.model_loaded !== !0 ? "IndexTTS 服务在线，但模型尚未加载。请先在服务端加载模型后再试。" : e.ok !== !0 ? "IndexTTS 服务报告未就绪" : "IndexTTS 健康检查响应结构无效";
}
function iu(e) {
  return Cn(e) ? e.ok === !0 && e.service === Zs && e.api_version === Qs && e.model_version === qs && e.model_loaded === !0 ? { ok: !0, message: "IndexTTS 服务在线，模型已加载（IndexTTS-2.5）" } : { ok: !1, message: su(e) } : { ok: !1, message: "IndexTTS 健康检查响应结构无效" };
}
function ou(e) {
  if (!Cn(e) || !Array.isArray(e.voices))
    throw new k("IndexTTS 音色列表结构无效：缺少 voices 数组", "invalid_json");
  return e.voices.map((t, n) => {
    if (!Cn(t) || typeof t.id != "string" || !t.id.trim())
      throw new k(
        `IndexTTS 音色列表结构无效：voices[${n}] 缺少有效 id`,
        "invalid_json"
      );
    const s = typeof t.name == "string" && t.name.trim() ? t.name.trim() : t.id.trim();
    return {
      id: t.id.trim(),
      name: s
    };
  });
}
function ru(e) {
  return e instanceof k ? { ok: !1, message: e.message } : {
    ok: !1,
    message: "无法连接 IndexTTS 服务。请确认服务已启动，并检查地址是否正确。"
  };
}
function au(e) {
  const t = fetch;
  return {
    id: "index_tts",
    async checkHealth(n) {
      if (n.engine !== "index_tts")
        throw new k("IndexTTS 适配器收到了错误的引擎请求", "config");
      const s = n.baseUrl.trim();
      if (!s)
        return { ok: !1, message: "请先填写 IndexTTS 服务地址" };
      try {
        const i = await vt(
          t,
          en(s, "/v1/health"),
          { method: "GET", signal: n.signal },
          n.timeoutMs
        );
        if (!i.ok)
          throw await $s(i);
        const o = await i.json();
        return iu(o);
      } catch (i) {
        return ru(i);
      }
    },
    async listVoices(n) {
      if (n.engine !== "index_tts")
        throw new k("IndexTTS 适配器收到了错误的引擎请求", "config");
      const s = n.baseUrl.trim();
      if (!s)
        throw new k("请先填写 IndexTTS 服务地址", "config");
      const i = await vt(
        t,
        en(s, "/v1/voices"),
        { method: "GET", signal: n.signal },
        n.timeoutMs
      );
      if (!i.ok)
        throw await $s(i);
      return ou(await i.json());
    },
    async synthesize(n) {
      if (n.engine !== "index_tts")
        throw new k("IndexTTS 适配器收到了错误的引擎请求", "config");
      eu(n);
      const s = qc(n), i = en(n.baseUrl.trim(), "/v1/audio/speech");
      ys("index_tts", "synthesize", {
        url: i,
        voiceId: s.voice,
        language: s.language,
        model: s.model,
        durationFactor: s.duration_factor,
        emoWeight: s.emo_weight,
        emotion: s.emotion ? Object.keys(s.emotion) : void 0,
        text: n.text
      });
      const o = await vt(
        t,
        i,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(s),
          signal: n.signal
        },
        n.timeoutMs
      );
      if (!o.ok)
        throw await $s(o);
      const r = o.headers.get("content-type");
      if (!tu(r))
        throw o.close(), new k(
          `IndexTTS 合成失败：响应类型不是 audio/wav（当前：${r || "缺失"}）`,
          "missing_audio",
          o.status
        );
      const a = await o.blob();
      if (!a || a.size <= 0)
        throw new k("IndexTTS 合成失败：返回的音频为空", "missing_audio");
      return a;
    }
  };
}
const kr = "https://api.fish.audio", lu = `${kr}/model`, Lr = `${kr}/v1/tts`, eo = "无法连接 Fish Audio 服务，请检查网络或代理", cu = /* @__PURE__ */ new Set([
  "audio/mpeg",
  "audio/mp3",
  "audio/mpeg3",
  "audio/x-mpeg",
  "audio/x-mpeg-3"
]), uu = /* @__PURE__ */ new Set([
  "training",
  "failed",
  "deleted",
  "disabled",
  "unavailable"
]);
function du(e) {
  return bi.some((t) => t === e);
}
function ei(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
function xi(e) {
  return e.trim().replace(/^Bearer\s+/i, "").trim();
}
function fu(e) {
  return {
    text: e.text,
    reference_id: e.referenceId.trim(),
    format: "mp3",
    normalize: !0,
    latency: "normal",
    prosody: {
      speed: e.speed,
      volume: e.volume,
      normalize_loudness: !0
    }
  };
}
function pu() {
  return `${lu}?self=true&page_size=100&page_number=1`;
}
function mu(e) {
  if (!xi(e.apiKey))
    throw new k("请先填写 Fish Audio API Key", "config");
  if (!du(e.model))
    throw new k("Fish Audio 仅支持 S3 Pro Free、S3 Pro 或 Drama 3", "config");
  if (!e.referenceId.trim())
    throw new k("请先填写 Fish Audio 音色模型 ID", "config");
  if (!e.text.trim())
    throw new k("Fish Audio 合成文本为空", "config");
  if (!Number.isFinite(e.speed) || e.speed < 0.5 || e.speed > 2)
    throw new k("Fish Audio 语速必须在 0.5 到 2.0 之间", "config");
  if (!Number.isFinite(e.volume))
    throw new k("Fish Audio 音量必须是有限数字", "config");
}
function hu(e, t) {
  return e === 401 ? "API Key 无效" : e === 402 ? "余额或套餐不可用" : e === 404 ? t === "synthesize" ? "reference_id 不存在" : "模型列表接口不存在" : e === 422 ? "请求参数错误" : e === 429 ? "请求频率限制" : e >= 500 ? "Fish Audio 服务异常" : `HTTP ${e}`;
}
async function gu(e, t) {
  let n;
  try {
    n = await e.json();
  } catch (i) {
    if (i instanceof k && i.code !== "invalid_json") throw i;
    return "";
  }
  if (!ei(n)) return "";
  const s = [n.message, n.detail].find((i) => typeof i == "string" && !!i.trim())?.trim();
  return !s || s.includes(xi(t.apiKey)) || t.text.trim() && s.includes(t.text.trim()) || /authorization|bearer|api[_ -]?key|token|cookie|password|secret|https?:|[\r\n<>]/i.test(s) ? "" : s.length > 160 ? `${s.slice(0, 160)}…` : s;
}
function _u(e) {
  if (!ei(e) || !Array.isArray(e.items))
    throw new k("Fish Audio 模型列表结构无效：缺少 items 数组", "invalid_json");
  const t = [];
  for (const n of e.items) {
    if (!ei(n) || typeof n._id != "string" || !n._id.trim() || typeof n.type == "string" && n.type !== "tts" || typeof n.state == "string" && uu.has(n.state) || n.dmca_taken_down === !0 || n.pvc_release_state === "retiring")
      continue;
    const s = n._id.trim(), i = typeof n.title == "string" && n.title.trim() ? n.title.trim() : s, o = typeof n.description == "string" && n.description.trim() ? [n.description.trim()] : void 0, r = Array.isArray(n.languages) ? n.languages.filter(
      (a) => typeof a == "string" && !!a.trim()
    ) : void 0;
    t.push({
      id: s,
      name: i,
      description: o,
      source: "fish_audio",
      language: r?.[0],
      languages: r
    });
  }
  return t;
}
function vu(e) {
  const t = (e ?? "").split(";")[0]?.trim().toLowerCase();
  return cu.has(t);
}
function yu(e) {
  const t = fetch;
  async function n(i, o, r) {
    const a = xi(i.apiKey);
    if (!a)
      throw new k("请先填写 Fish Audio API Key", "config");
    const l = `Bearer ${a}`, m = o === "models", d = m ? { method: "GET", headers: { Authorization: l, Accept: "application/json" } } : {
      method: "POST",
      headers: {
        Authorization: l,
        "Content-Type": "application/json",
        Accept: "audio/mpeg",
        model: i.model
      },
      body: JSON.stringify(fu(i))
    };
    let g;
    try {
      if (g = await vt(
        t,
        m ? pu() : Lr,
        { ...d, signal: i.signal },
        i.timeoutMs
      ), !g.ok) {
        const x = await gu(g, i), w = hu(g.status, o);
        throw new k(
          `Fish Audio 请求失败：${w}${x ? `（${x}）` : ""}`,
          "http",
          g.status
        );
      }
      return await r(g);
    } catch (x) {
      throw x instanceof k ? x : new k(eo, "http");
    } finally {
      g?.close();
    }
  }
  function s(i) {
    return n(
      i,
      "models",
      async (o) => _u(await o.json())
    );
  }
  return {
    id: "fish_audio",
    async checkHealth(i) {
      if (i.engine !== "fish_audio")
        throw new k("Fish Audio 适配器收到了错误的引擎请求", "config");
      try {
        return { ok: !0, message: `Fish Audio 服务在线，可用音色模型 ${(await s(i)).length} 个` };
      } catch (o) {
        return {
          ok: !1,
          message: o instanceof k ? o.message : eo
        };
      }
    },
    async listVoices(i) {
      if (i.engine !== "fish_audio")
        throw new k("Fish Audio 适配器收到了错误的引擎请求", "config");
      return s(i);
    },
    async synthesize(i) {
      if (i.engine !== "fish_audio")
        throw new k("Fish Audio 适配器收到了错误的引擎请求", "config");
      return mu(i), ys("fish_audio", "synthesize", {
        model: i.model,
        speed: i.speed,
        volume: i.volume,
        text: i.text
      }), n(i, "synthesize", async (o) => {
        if (!vu(o.headers.get("content-type")))
          throw new k(
            "Fish Audio 合成失败：响应类型不是 MP3 音频",
            "missing_audio",
            o.status
          );
        const r = await o.blob();
        if (!r || r.size <= 0)
          throw new k("Fish Audio 合成失败：返回的音频为空", "missing_audio");
        return new Blob([await r.arrayBuffer()], { type: "audio/mpeg" });
      });
    }
  };
}
const bu = ["v2", "v3", "v4", "v2Pro"];
function Or(e) {
  const t = e.trim();
  if (!t)
    return { modelName: "", version: "" };
  const n = t.lastIndexOf("|");
  return n < 0 ? { modelName: t, version: "" } : {
    modelName: t.slice(0, n).trim(),
    version: t.slice(n + 1).trim()
  };
}
function xu(e) {
  const t = e.trim().toLowerCase();
  return t === "v2pro" ? "v2Pro" : t === "v2" || t === "v3" || t === "v4" ? t : e.trim();
}
function Tu(e) {
  const t = e.trim();
  return t ? {
    英文: "英语",
    日文: "日语",
    韩文: "韩语"
  }[t] ?? t : "多语种混合";
}
function wu(e) {
  const t = Or(e.modelId), n = t.modelName.trim(), s = xu(t.version) || "v2Pro";
  return {
    url: en(e.baseUrl.trim(), "/v1/audio/speech"),
    modelName: n,
    version: s,
    payload: {
      model: `GSVI-${s}`,
      input: e.text,
      voice: n,
      response_format: e.format,
      speed: e.speed,
      other_params: {
        app_key: "",
        text_lang: Tu(e.textLang),
        prompt_lang: e.language.trim(),
        emotion: e.emotion.trim(),
        top_k: e.topK,
        top_p: e.topP,
        temperature: e.temperature,
        text_split_method: e.textSplitMethod.trim() || "按标点符号切",
        batch_size: e.batchSize,
        batch_threshold: 0.75,
        split_bucket: !0,
        fragment_interval: 0.3,
        parallel_infer: !0,
        repetition_penalty: 1.35,
        sample_steps: 16,
        if_sr: !1,
        seed: -1
      }
    }
  };
}
function Su(e) {
  if (!e.baseUrl.trim())
    throw new k("请先填写 Local-GSVI 服务地址", "config");
  if (!e.modelId.trim())
    throw new k("请先填写或选择 Local-GSVI 模型（modelName|version）", "config");
  if (!e.language.trim() || !e.emotion.trim())
    throw new k(
      "GSVI 生成要求映射完整：语种(prompt_lang)/情绪(emotion)不能为空",
      "config"
    );
  if (!Or(e.modelId).modelName)
    throw new k("Local-GSVI 模型格式错误，期望 modelName|version", "config");
  if (!e.text.trim())
    throw new k("Local-GSVI 合成文本为空", "config");
}
function Re(e) {
  return typeof e == "object" && e !== null;
}
function Eu(e) {
  const t = e.replace(/^data:audio\/[a-zA-Z0-9.+-]+;base64,/i, "").trim();
  return t.length >= 16 && /^[A-Za-z0-9+/=\r\n]+$/.test(t);
}
function Dr(e) {
  return e.trim().match(/^data:audio\/[a-zA-Z0-9.+-]+;base64,(.+)$/i)?.[1] ?? e.trim();
}
function Au(e) {
  if (!Re(e))
    return null;
  const t = e, n = Re(t.data) ? t.data : void 0, s = Re(t.output) ? t.output : void 0, i = [
    t.audio,
    t.data,
    t.audio_base64,
    t.b64,
    n?.audio,
    n?.audio_base64,
    s?.audio,
    s?.audio_base64
  ];
  for (const o of i)
    if (typeof o == "string" && Eu(o))
      return Dr(o);
  return null;
}
function Iu(e) {
  if (!Re(e))
    return null;
  const t = e, n = Re(t.data) ? t.data : void 0, s = Re(t.output) ? t.output : void 0, i = [
    t.result_path,
    t.audio_url,
    t.url,
    t.audio_file,
    t.path,
    n?.url,
    n?.path,
    s?.url,
    s?.path,
    s?.audio_url
  ];
  for (const o of i)
    if (typeof o == "string" && o.trim())
      return o.trim();
  return null;
}
function Mu(e) {
  if (!Re(e))
    return "";
  const t = Re(e.error) ? e.error : void 0, n = Re(e.base_resp) ? e.base_resp : void 0, s = Re(e.data) ? e.data : void 0, i = [
    e.msg,
    e.message,
    e.error,
    t?.msg,
    t?.message,
    n?.status_msg,
    s?.msg,
    s?.message
  ];
  for (const o of i)
    if (typeof o == "string" && o.trim())
      return o.trim();
  return "";
}
function Cu(e) {
  const t = atob(Dr(e)), n = new Uint8Array(t.length);
  for (let s = 0; s < t.length; s += 1)
    n[s] = t.charCodeAt(s);
  return n;
}
function Gs(e) {
  const t = e?.trim() ?? "";
  return t ? { Authorization: `Bearer ${t}` } : {};
}
function Pu(e) {
  const t = fetch;
  async function n(s, i, o, r, a) {
    const l = /^https?:\/\//i.test(i) ? i : en(s, i);
    let m = !1;
    try {
      m = Xc(s) === new URL(l).origin;
    } catch {
      m = !1;
    }
    const d = await vt(
      t,
      l,
      {
        method: "GET",
        headers: m ? Gs(o) : {},
        signal: a
      },
      r
    );
    if (!d.ok)
      throw new k(`下载 GSVI 输出失败：HTTP ${d.status}`, "http", d.status);
    return await d.blob();
  }
  return {
    id: "local_gsvi",
    async checkHealth(s) {
      if (s.engine !== "local_gsvi")
        throw new k("Local-GSVI 适配器收到了错误的引擎请求", "config");
      if (!s.baseUrl.trim())
        return { ok: !1, message: "请先填写 Local-GSVI 服务地址" };
      try {
        const i = await this.listVoices(s);
        return {
          ok: i.length > 0,
          message: i.length > 0 ? `已检测到 ${i.length} 个模型` : "未解析到模型映射"
        };
      } catch (i) {
        return {
          ok: !1,
          message: i instanceof Error ? i.message : String(i)
        };
      }
    },
    async listVoices(s) {
      if (s.engine !== "local_gsvi")
        throw new k("Local-GSVI 适配器收到了错误的引擎请求", "config");
      const i = s.baseUrl.trim();
      if (!i)
        throw new k("请先填写 Local-GSVI 服务地址", "config");
      const o = [];
      for (const r of bu) {
        const a = en(i, `/models/${encodeURIComponent(r)}`);
        try {
          const l = await vt(
            t,
            a,
            { method: "GET", headers: Gs(s.authToken), signal: s.signal },
            s.timeoutMs
          );
          if (!l.ok) {
            is("local_gsvi", `GET /models/${r} failed`, {
              status: l.status
            }), l.close();
            continue;
          }
          const m = await l.json(), d = Re(m) && Re(m.models) ? m.models : m;
          if (!Re(d))
            continue;
          Object.entries(d).forEach(([g, x]) => {
            if (!g || !Re(x))
              return;
            const w = Object.keys(x).filter(Boolean).sort((C, P) => C.localeCompare(P)), O = {};
            w.forEach((C) => {
              const P = x[C];
              O[C] = Array.isArray(P) ? P.map((H) => String(H).trim()).filter(Boolean) : typeof P == "string" ? [P.trim()].filter(Boolean) : [];
            }), o.push({
              id: `${g}|${r}`,
              name: `${g} [${r}]`,
              source: "gsvi_model",
              language: w.join(","),
              languages: w,
              emotionsByLanguage: O
            });
          });
        } catch (l) {
          if (l instanceof k && l.code === "cancelled")
            throw l;
          is("local_gsvi", `GET /models/${r} failed`);
        }
      }
      if (o.length === 0)
        throw new k(
          "未在 /models/{v2|v3|v4|v2Pro} 中解析到模型映射，请检查接口返回结构",
          "missing_audio"
        );
      return o.sort((r, a) => r.name.localeCompare(a.name));
    },
    async synthesize(s) {
      if (s.engine !== "local_gsvi")
        throw new k("Local-GSVI 适配器收到了错误的引擎请求", "config");
      Su(s);
      const i = wu(s), o = {
        "Content-Type": "application/json",
        ...Gs(s.authToken)
      };
      ys("local_gsvi", "synthesize", {
        url: i.url,
        model: i.modelName,
        version: i.version,
        text: s.text
      });
      const r = await vt(
        t,
        i.url,
        {
          method: "POST",
          headers: o,
          body: JSON.stringify(i.payload),
          signal: s.signal
        },
        s.timeoutMs
      );
      if (!r.ok)
        throw new k(
          `Local-GSVI 请求失败：HTTP ${r.status}`,
          "http",
          r.status
        );
      if ((r.headers.get("content-type")?.toLowerCase() ?? "").includes("application/json")) {
        const l = await r.json(), m = Au(l);
        if (m)
          return new Blob([Uint8Array.from(Cu(m))], {
            type: s.format === "wav" ? "audio/wav" : "audio/mpeg"
          });
        const d = Iu(l);
        if (d)
          return await n(
            s.baseUrl.trim(),
            d,
            s.authToken ?? "",
            s.timeoutMs,
            s.signal
          );
        throw new k(
          `Local-GSVI 未返回可用音频：${Mu(l) || "JSON 响应中未找到音频"}`,
          "missing_audio"
        );
      }
      return await r.blob();
    }
  };
}
const Ru = {
  international: {
    tts: "https://api.minimaxi.com/v1/t2a_v2",
    voice: "https://api.minimaxi.com/v1/get_voice"
  },
  beijing: {
    tts: "https://api-bj.minimaxi.com/v1/t2a_v2",
    voice: "https://api-bj.minimaxi.com/v1/get_voice"
  }
}, Vu = /* @__PURE__ */ new Set([408, 409, 429, 500, 502, 503, 504]), Nu = /* @__PURE__ */ new Set([1e3, 1001, 1002, 1039]), to = 2, ku = "tavern_multi_tts_voice_catalog_v1", Lu = 1440 * 60 * 1e3;
function os(e) {
  return e.replace(/^Bearer\s+/i, "").trim();
}
function ti(e) {
  return e === "beijing" ? "beijing" : "international";
}
function no(e) {
  return Ru[ti(e)];
}
function $r(e, t) {
  return `${ku}:${e}:${t.trim()}`;
}
function Ou(e) {
  return {
    group_id: e.groupId.trim(),
    model: e.model,
    text: e.text,
    stream: !1,
    output_format: "hex",
    voice_setting: {
      voice_id: e.voiceId.trim(),
      speed: e.speed,
      vol: e.vol,
      pitch: 0
    },
    audio_setting: {
      sample_rate: 32e3,
      bitrate: 128e3,
      format: "mp3",
      channel: 1
    }
  };
}
function so(e) {
  return `Bearer ${os(e)}`;
}
function Du(e) {
  const t = e.trim(), n = new Uint8Array(t.length / 2);
  for (let s = 0; s < t.length; s += 2)
    n[s / 2] = Number.parseInt(t.slice(s, s + 2), 16);
  return n;
}
function $u(e) {
  const t = atob(e), n = new Uint8Array(t.length);
  for (let s = 0; s < t.length; s += 1)
    n[s] = t.charCodeAt(s);
  return n;
}
function Gu(e) {
  const t = e.trim();
  return /^[0-9a-fA-F]+$/.test(t) && t.length % 2 === 0 ? Du(t) : $u(t);
}
function Fu(e, t) {
  const s = `${t ?? ""} ${e}`.toLowerCase(), i = s.includes("japanese") ? "Japanese" : s.includes("english") ? "English" : s.includes("chinese") ? "Chinese" : s.includes("korean") ? "Korean" : s.includes("french") ? "French" : s.includes("german") ? "German" : s.includes("spanish") ? "Spanish" : "Unknown", o = s.includes("female") || s.includes("女") || s.includes("lady") || s.includes("girl") ? "Female" : s.includes("male") || s.includes("男") || s.includes("man") || s.includes("boy") ? "Male" : "Unknown";
  return { language: i, gender: o };
}
function Uu(e, t) {
  const n = t.trim();
  if (!n)
    return null;
  try {
    const s = localStorage.getItem($r(e, n));
    if (!s)
      return null;
    const i = JSON.parse(s);
    return !i?.expires_at || Date.now() > i.expires_at ? null : i.items ?? null;
  } catch {
    return null;
  }
}
function ju(e, t, n) {
  const s = t.trim();
  if (s)
    try {
      localStorage.setItem(
        $r(e, s),
        JSON.stringify({
          expires_at: Date.now() + Lu,
          items: n
        })
      );
    } catch {
      is("minimax", "voice catalog cache write failed");
    }
}
function Bu(e) {
  const t = os(e.apiKey), n = e.groupId.trim(), s = e.voiceId.trim();
  if (!t || !n || !s)
    throw new k("MiniMax 引擎缺少必要配置：API Key / Group ID / Voice ID", "config");
  if (!e.text.trim())
    throw new k("MiniMax 合成文本为空", "config");
}
function Hu(e) {
  return typeof e == "object" && e !== null;
}
function Ku(e, t) {
  return Vu.has(e) || Nu.has(t);
}
function zu(e) {
  const t = fetch;
  return {
    id: "minimax",
    async checkHealth(n) {
      if (n.engine !== "minimax")
        throw new k("MiniMax 适配器收到了错误的引擎请求", "config");
      if (!os(n.apiKey))
        return { ok: !1, message: "请先填写 MiniMax API Key" };
      try {
        return await this.listVoices({ ...n, forceRefresh: !0 }), { ok: !0, message: "MiniMax 服务可用" };
      } catch (i) {
        return { ok: !1, message: i instanceof Error ? i.message : String(i) };
      }
    },
    async listVoices(n) {
      if (n.engine !== "minimax")
        throw new k("MiniMax 适配器收到了错误的引擎请求", "config");
      const s = os(n.apiKey);
      if (!s)
        throw new k("请先填写 API Key", "config");
      const i = ti(n.region);
      if (!n.forceRefresh) {
        const g = Uu(i, n.groupId);
        if (g && g.length > 0)
          return g;
      }
      const o = no(i).voice, r = await vt(
        t,
        o,
        {
          method: "POST",
          headers: {
            Authorization: so(s),
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ voice_type: "all" }),
          signal: n.signal
        },
        n.timeoutMs
      ), l = await r.json();
      if (!r.ok || (l.base_resp?.status_code ?? 0) !== 0)
        throw new k(
          l.base_resp?.status_msg ?? r.statusText ?? "拉取音色列表失败",
          "http",
          r.status
        );
      const m = [], d = (g, x = []) => {
        x.forEach((w) => {
          const O = Fu(w.voice_id, w.voice_name);
          m.push({
            id: w.voice_id,
            name: w.voice_name ?? w.voice_id,
            description: w.description,
            source: g,
            language: O.language,
            gender: O.gender
          });
        });
      };
      return d("system", l.system_voice ?? []), d("voice_cloning", l.voice_cloning ?? []), d("voice_generation", l.voice_generation ?? []), ju(i, n.groupId, m), m;
    },
    async synthesize(n) {
      if (n.engine !== "minimax")
        throw new k("MiniMax 适配器收到了错误的引擎请求", "config");
      Bu(n);
      const s = Ou(n), i = no(n.region).tts, o = {
        Authorization: so(n.apiKey),
        "Content-Type": "application/json"
      };
      ys("minimax", "synthesize", {
        model: s.model,
        voiceId: s.voice_setting.voice_id,
        region: ti(n.region),
        groupId: n.groupId.trim(),
        text: n.text
      });
      let r = null;
      for (let a = 0; a <= to; a += 1) {
        const l = await vt(
          t,
          i,
          {
            method: "POST",
            headers: o,
            body: JSON.stringify(s),
            signal: n.signal
          },
          n.timeoutMs
        ), m = await l.json();
        if (!Hu(m))
          throw new k("MiniMax 响应结构无效", "invalid_json");
        const d = m;
        if (!l.ok || (d.base_resp?.status_code ?? 0) !== 0) {
          const w = d.base_resp?.status_code ?? l.status, O = d.base_resp?.status_msg ?? l.statusText ?? "unknown error";
          if (r = `MiniMax 请求失败：code=${w}, msg=${O}`, Ku(l.status, w) && a < to) {
            is("minimax", "retryable synthesize failure", {
              status: l.status,
              attempt: a
            }), await Yc(250 * (a + 1));
            continue;
          }
          throw new k(r, "http", l.status);
        }
        const g = d.data?.audio ?? d.data?.audio_file ?? d.audio_file;
        if (!g)
          throw new k("MiniMax 响应中未找到音频字段", "missing_audio");
        const x = Gu(g);
        return new Blob([Uint8Array.from(x)], { type: "audio/mpeg" });
      }
      throw new k(r ?? "MiniMax 请求失败：未知错误", "http");
    }
  };
}
function hn(e) {
  if (e === "minimax")
    return zu();
  if (e === "local_gsvi")
    return Pu();
  if (e === "index_tts")
    return au();
  if (e === "fish_audio")
    return yu();
  throw new k(`未知 TTS 引擎：${String(e)}`, "config");
}
const ni = "tavern_multi_tts_say_rule", Wu = 1, Ju = {
  system: 0,
  user: 1,
  assistant: 2
};
function Xu(e) {
  const t = e.ttsEngine === "index_tts" ? e.indexTtsCharacterMappings : e.ttsEngine === "local_gsvi" ? e.gsviCharacterMappings : e.ttsEngine === "fish_audio" ? e.fishAudioCharacterMappings : e.characterMappings, n = [];
  for (const s of t) {
    const i = s.characterName.trim();
    i && !n.includes(i) && n.push(i);
  }
  return n;
}
function Yu(e) {
  return e.ttsEngine === "index_tts" ? e.indexTtsInjectTemplate : e.ttsEngine === "fish_audio" ? e.fishAudioInjectTemplate : e.injectTemplate;
}
function Zu(e) {
  const t = Xu(e).join("、") || "（未配置角色映射）";
  return Yu(e).replaceAll("${target_characters}", t).replaceAll("${mapped_characters}", t);
}
function Fs(e, t) {
  return !t.enabled || !t.injectEnabled ? (e.deleteExtensionPrompt(ni), { applied: !1 }) : (e.setExtensionPrompt(
    ni,
    Zu(t),
    Wu,
    t.injectDepth,
    !1,
    Ju[t.injectRole]
  ), { applied: !0, depth: t.injectDepth, role: t.injectRole });
}
function Qu(e) {
  e.deleteExtensionPrompt(ni);
}
const Gr = [
  "喜",
  "怒",
  "哀",
  "惧",
  "厌恶",
  "低落",
  "惊喜",
  "平静"
], io = /<say\b([^>]*)>([\s\S]*?)<\/say>/gi, Fn = /([A-Za-z_]+)\s*=\s*(?:"([^"]*)"|“([^”]*)”)/gi, qu = new Set(Gr);
function ed(e) {
  const t = {}, n = new RegExp(Fn.source, Fn.flags);
  let s;
  for (; (s = n.exec(e)) !== null; ) {
    const o = s[2] ?? s[3] ?? "";
    t[s[1].toLowerCase()] = o;
  }
  return e.replace(new RegExp(Fn.source, Fn.flags), "").trim() ? null : t;
}
function dn(e) {
  console.warn(`${Ae} invalid say emo`, { reason: e });
}
function td(e) {
  if (e === void 0)
    return;
  const t = e.trim();
  if (!t) {
    dn("empty");
    return;
  }
  const s = t.replaceAll("：", ":").replaceAll("，", ",").split(",").map((o) => o.trim()).filter(Boolean);
  if (s.length < 1 || s.length > 3) {
    dn("count");
    return;
  }
  const i = {};
  for (const o of s) {
    const r = o.indexOf(":");
    if (r <= 0 || r !== o.lastIndexOf(":")) {
      dn("separator");
      return;
    }
    const a = o.slice(0, r).trim(), l = o.slice(r + 1).trim();
    if (!qu.has(a) || a in i) {
      dn("name");
      return;
    }
    const m = Number(l);
    if (!Number.isFinite(m) || m <= 0 || m > 1) {
      dn("value");
      return;
    }
    i[a] = m;
  }
  return i;
}
function nd(e) {
  return e ? Gr.filter((t) => e[t] !== void 0).map((t) => `${t}:${e[t]}`).join(",") : "";
}
function sd(e) {
  const t = new RegExp(io.source, io.flags), n = [];
  let s, i = 0;
  for (; (s = t.exec(e)) !== null; ) {
    const o = s[2].trim();
    if (!o)
      continue;
    const r = ed(s[1] ?? "");
    if (!r)
      continue;
    const a = r.char?.trim(), l = td(r.emo);
    n.push({
      index: i,
      text: o,
      ...a ? { char: a } : {},
      ...l ? { emotion: l } : {}
    }), i += 1;
  }
  return n;
}
const id = /* @__PURE__ */ new Set([
  "laughs",
  "chuckle",
  "coughs",
  "clear-throat",
  "groans",
  "breath",
  "pant",
  "inhale",
  "exhale",
  "gasps",
  "sniffs",
  "sighs",
  "snorts",
  "burps",
  "lip-smacking",
  "humming",
  "hissing",
  "emm",
  "sneezes"
]), Fr = /\(([a-z-]+)\)/gi, od = /\([a-z-]+\)/gi, rd = /\[([A-Za-z][A-Za-z\s,'".!?-]{0,39})\]/g;
function Pn(e) {
  return e.replace(/\s{2,}/g, " ").trim();
}
function ad(e) {
  return Pn(
    e.replace(Fr, (t, n) => {
      const s = String(n).toLowerCase();
      return id.has(s) ? `(${s})` : "";
    })
  );
}
function ld(e, t = "minimax") {
  return Pn(t === "fish_audio" ? e.replace(rd, "") : e.replace(Fr, ""));
}
function cd(e) {
  return Pn(e.replace(od, ""));
}
function ud(e, t) {
  if (t === "fish_audio")
    return Pn(e);
  const n = ad(e);
  return t === "local_gsvi" || t === "index_tts" ? cd(n) : n;
}
function oo(e) {
  return e.job.engine === "index_tts" || e.job.engine === "local_gsvi";
}
function dd(e) {
  const t = [], n = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Map();
  function i(d) {
    const g = t.indexOf(d);
    g >= 0 && t.splice(g, 1), d.cache_key && s.get(d.cache_key) === d && s.delete(d.cache_key);
  }
  async function o(d, g) {
    n.add(d);
    try {
      const x = await d.job.run(g, d.controller.signal, () => {
        const w = s.get(g);
        return d.job.force && w && (w.skipWrite = !0), !d.skipWrite;
      });
      d.waiters.forEach((w) => w.resolve(x));
    } catch (x) {
      d.waiters.forEach((w) => w.reject(x));
    } finally {
      n.delete(d), i(d), r();
    }
  }
  function r() {
    for (; t.length && n.size < e(); ) {
      const d = t[0];
      if (!d.cache_key || n.size && (oo(d) || [...n].some(oo))) return;
      t.shift(), o(d, d.cache_key);
    }
  }
  function a(d = () => !0) {
    for (const g of [...t, ...n]) {
      for (const x of g.waiters)
        d(x.scope) && (g.waiters.delete(x), x.resolve({ cancelled: !0 }));
      g.waiters.size || (i(g), g.controller.abort());
    }
    queueMicrotask(r);
  }
  async function l(d, g) {
    try {
      const { cache_key: x, cached: w } = await d.job.lookup(d.controller.signal);
      if (d.controller.signal.aborted) return;
      const O = !d.job.force && s.get(x);
      if (w)
        g.resolve({ blob: w });
      else if (O) {
        O.waiters.add(g);
        const C = t.indexOf(d), P = t.indexOf(O);
        P > C && (t.splice(P, 1), t.splice(C, 0, O));
      } else
        d.cache_key = x, d.job.force || s.set(x, d);
    } catch (x) {
      g.reject(x);
    } finally {
      d.cache_key || i(d), r();
    }
  }
  function m(d) {
    return d.force && a((g) => !!(g.force && g.segment_key === d.segment_key)), new Promise((g, x) => {
      const w = { scope: d, resolve: g, reject: x }, O = { job: d, controller: new AbortController(), waiters: /* @__PURE__ */ new Set([w]) };
      d.background ? t.push(O) : t.unshift(O), l(O, w);
    });
  }
  return { enqueue: m, cancel: a };
}
const Rn = "data-tavern-multi-tts-rendered", Ti = "data-tavern-multi-tts-swipe", bs = "tavern-multi-tts-segment", rs = "tavern-multi-tts-fallback-list";
function si(e, t, n) {
  return `${e}:${t}:${n}`;
}
function ro(e) {
  const t = e.split(":");
  if (t.length !== 3)
    return null;
  const n = Number(t[0]), s = Number(t[1]), i = Number(t[2]);
  return [n, s, i].every(Number.isFinite) ? { message_id: n, swipe_id: s, index: i } : null;
}
function Un(e) {
  return document.querySelector(`#chat .mes[mesid="${e}"]`);
}
function fd(e) {
  return e.querySelector(".mes_text");
}
function Ur(e, t) {
  const n = e.getAttribute(Rn) === "true", s = e.querySelector(`.${bs}`) !== null;
  return !n || !s ? !1 : t === void 0 ? !0 : e.getAttribute(Ti) === String(t);
}
function Wt(e = document) {
  e.querySelectorAll(`.${bs}`).forEach((t) => {
    const n = t.querySelector(".tavern-multi-tts-text")?.textContent ?? "";
    t.replaceWith(document.createTextNode(n));
  }), e.querySelectorAll(`.${rs}`).forEach((t) => t.remove()), e.querySelectorAll(`[${Rn}]`).forEach((t) => {
    t.removeAttribute(Rn), t.removeAttribute(Ti);
  });
}
function ct(e, t, n) {
  e.classList.remove("is-loading", "is-ready", "is-playing", "is-error"), t !== "idle" && e.classList.add(`is-${t}`);
  const s = e.querySelector(".tavern-multi-tts-indicator"), i = t === "error" ? n || "语音生成或播放失败，点击重试" : t === "loading" ? "正在生成语音" : t === "playing" ? "暂停播放" : "播放这句语音";
  e.title = i, e.setAttribute("aria-label", i), s && (s.title = i, s.setAttribute("aria-label", i), s.textContent = t === "loading" ? "⏳" : t === "playing" ? "⏸" : t === "error" ? "⚠" : "▶");
}
function ao(e) {
  return e.replace(/\s+/g, "").trim();
}
function pd(e, t, n, s) {
  const i = e.splitText(t);
  i.splitText(n), i.replaceWith(s);
}
function md(e, t, n, s) {
  const i = [t, n].map((a) => a.trim()).filter(Boolean), o = document.createTreeWalker(e, NodeFilter.SHOW_TEXT);
  let r = o.nextNode();
  for (; r; ) {
    const a = r.parentElement;
    if (a && !a.closest(`.${bs}`) && !a.closest(`.${rs}`) && !a.closest(".mes_buttons")) {
      const l = r.nodeValue ?? "";
      for (const m of i) {
        const d = l.indexOf(m);
        if (d >= 0)
          return pd(r, d, m.length, s), !0;
        if (ao(l) === ao(m))
          return r.replaceWith(s), !0;
      }
    }
    r = o.nextNode();
  }
  return !1;
}
const hd = '<path d="M12 3v11m0 0 4-4m-4 4-4-4M5 21h14" />', gd = '<path d="M20 11a8 8 0 0 0-14.9-3.8L3 10m0 0V4m0 6h6M4 13a8 8 0 0 0 14.9 3.8L21 14m0 0v6m0-6h-6" />';
function lo(e, t) {
  const n = document.createElement("button");
  return n.type = "button", n.className = "tavern-multi-tts-action", n.setAttribute("aria-label", e), n.title = e, n.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${t}</svg>`, n;
}
function _d(e, t, n, s, i, o, r) {
  const a = si(e, t, n.index), l = document.createElement("span");
  l.className = bs, l.dataset.tavernMultiTtsKey = a;
  const m = document.createElement("span");
  m.className = "tavern-multi-tts-text", m.textContent = s;
  const d = document.createElement("span");
  d.className = "tavern-multi-tts-indicator";
  const g = document.createElement("span");
  g.className = "tavern-multi-tts-actions";
  const x = lo("下载这句语音", hd), w = lo("重新生成这句语音", gd);
  g.append(x, w), l.append(m, d, g), ct(l, "idle");
  let O = r.get(a) ?? null;
  const C = async (E = {}) => {
    ct(l, "loading");
    try {
      const K = await o.ensureAudio(n, s, i, E);
      return K.cancelled ? null : K.blob ? (ct(l, "ready"), K.blob) : (ct(l, "error", K.errorMessage), null);
    } catch {
      return ct(l, "error"), null;
    }
  }, P = () => {
    O?.stop(), O = null, r.delete(a);
  }, H = async () => {
    const E = await C();
    E && (P(), O = br(
      E,
      () => ct(l, "playing"),
      () => {
        O = null, r.delete(a), ct(l, "ready");
      },
      () => {
        O = null, r.delete(a), ct(l, "error");
      },
      () => ct(l, "ready")
    ), r.set(a, O));
  }, J = async () => {
    P(), await C({ force: !0 });
  }, z = async () => {
    if (!O) {
      await H();
      return;
    }
    const E = O.getState();
    if (E === "playing") {
      O.pause();
      return;
    }
    if (E === "paused")
      try {
        await O.resume();
      } catch {
      }
  };
  return l.addEventListener("click", (E) => {
    const K = E.target;
    if (K?.closest(".tavern-multi-tts-indicator")) {
      z();
      return;
    }
    K?.closest(".tavern-multi-tts-action") || H();
  }), x.addEventListener("click", (E) => {
    E.preventDefault(), E.stopPropagation(), (async () => {
      const K = await C();
      K && o.downloadAudio(K, e, n.index);
    })();
  }), w.addEventListener("click", (E) => {
    E.preventDefault(), E.stopPropagation(), J();
  }), l;
}
function vd(e, t, n, s, i, o = 0) {
  if (Ur(e, o))
    return 0;
  e.getAttribute(Rn) === "true" && Wt(e);
  const r = fd(e) ?? e, a = [];
  let l = 0;
  for (const m of n) {
    if (!m.displayText || !m.ttsText)
      continue;
    const d = _d(
      t,
      o,
      m,
      m.displayText,
      m.ttsText,
      s,
      i
    );
    md(r, m.text, m.displayText, d) ? l += 1 : a.push(d);
  }
  if (r.querySelectorAll(`.${rs}`).forEach((m) => m.remove()), a.length > 0) {
    const m = document.createElement("div");
    m.className = rs, a.forEach((d) => m.append(d, document.createTextNode(" "))), r.append(m), l += a.length;
  }
  return l > 0 && (e.setAttribute(Rn, "true"), e.setAttribute(Ti, String(o))), l;
}
function Pt(e, t) {
  for (let n = e.length - 1; n >= 0; n -= 1) {
    const s = e[n];
    if (s && t(s))
      return s;
  }
}
function jr(e, t) {
  return e.characterName.trim() === t && !!e.minimaxVoiceId.trim();
}
function Br(e, t) {
  return e.characterName.trim() === t && !!e.gsviVoiceId.trim() && !!e.gsviLanguage.trim() && !!e.gsviEmotion.trim();
}
function Hr(e, t) {
  return e.characterName.trim() === t && !!e.indexTtsVoiceId.trim() && !!e.indexTtsLanguage;
}
function Kr(e, t) {
  return e.characterName.trim() === t && !!e.fishAudioReferenceId.trim();
}
function zr(e, t) {
  const n = t?.trim() ?? "";
  return n ? e.ttsEngine === "index_tts" ? !!Pt(
    e.indexTtsCharacterMappings,
    (s) => Hr(s, n)
  ) : e.ttsEngine === "fish_audio" ? !!Pt(
    e.fishAudioCharacterMappings,
    (s) => Kr(s, n)
  ) : e.ttsEngine === "local_gsvi" ? !!Pt(
    e.gsviCharacterMappings,
    (s) => Br(s, n)
  ) : e.ttsEngine === "minimax" ? !!Pt(e.characterMappings, (s) => jr(s, n)) : !1 : !0;
}
function Wr(e, t) {
  const n = t?.trim() ?? "";
  if (e.ttsEngine === "index_tts") {
    const i = Pt(
      e.indexTtsCharacterMappings,
      (o) => Hr(o, n)
    );
    return {
      engine: "index_tts",
      indexTtsVoiceId: i?.indexTtsVoiceId.trim() || e.indexTtsVoiceId.trim(),
      indexTtsLanguage: i?.indexTtsLanguage || e.indexTtsLanguage
    };
  }
  if (e.ttsEngine === "fish_audio")
    return {
      engine: "fish_audio",
      fishAudioReferenceId: Pt(
        e.fishAudioCharacterMappings,
        (o) => Kr(o, n)
      )?.fishAudioReferenceId.trim() || e.fishAudioReferenceId.trim()
    };
  if (e.ttsEngine === "local_gsvi") {
    const i = Pt(
      e.gsviCharacterMappings,
      (o) => Br(o, n)
    );
    return {
      engine: "local_gsvi",
      gsviVoiceId: i?.gsviVoiceId?.trim() || e.localGsviModel.trim(),
      gsviLanguage: i?.gsviLanguage?.trim() || e.localGsviLanguage.trim(),
      gsviEmotion: i?.gsviEmotion?.trim() || e.localGsviEmotion.trim()
    };
  }
  return {
    engine: "minimax",
    minimaxVoiceId: Pt(
      e.characterMappings,
      (i) => jr(i, n)
    )?.minimaxVoiceId?.trim() || e.voiceId.trim() || e.voiceCatalogSelectedId.trim()
  };
}
function Jr(e, t, n, s) {
  if (!zr(e, n))
    return null;
  const i = Wr(e, n);
  if (e.ttsEngine === "index_tts" && i.engine === "index_tts") {
    if (!e.indexTtsBaseUrl.trim() || !i.indexTtsVoiceId || !i.indexTtsLanguage)
      return null;
    const r = {
      engine: "index_tts",
      text: t,
      baseUrl: e.indexTtsBaseUrl,
      voiceId: i.indexTtsVoiceId,
      language: i.indexTtsLanguage,
      durationFactor: e.indexTtsDurationFactor,
      emoWeight: e.indexTtsEmoWeight,
      timeoutMs: e.requestTimeoutMs
    };
    return s && Object.keys(s).length > 0 && (r.emotion = s), r;
  }
  return e.ttsEngine === "fish_audio" && i.engine === "fish_audio" ? !e.fishAudioApiKey.trim() || !i.fishAudioReferenceId || !e.fishAudioModel ? null : {
    engine: "fish_audio",
    text: t,
    apiKey: e.fishAudioApiKey,
    model: e.fishAudioModel,
    referenceId: i.fishAudioReferenceId,
    speed: e.fishAudioSpeed,
    volume: e.fishAudioVolume,
    timeoutMs: e.requestTimeoutMs
  } : e.ttsEngine === "local_gsvi" && i.engine === "local_gsvi" ? !e.localGsviBaseUrl.trim() || !i.gsviVoiceId || !i.gsviLanguage || !i.gsviEmotion ? null : {
    engine: "local_gsvi",
    text: t,
    baseUrl: e.localGsviBaseUrl,
    authToken: e.localGsviAuthToken || void 0,
    modelId: i.gsviVoiceId,
    language: i.gsviLanguage,
    emotion: i.gsviEmotion,
    format: e.localGsviFormat,
    speed: e.speed,
    topK: e.localGsviTopK,
    topP: e.localGsviTopP,
    temperature: e.localGsviTemperature,
    textLang: e.localGsviTextLang,
    textSplitMethod: e.localGsviTextSplitMethod,
    batchSize: e.localGsviBatchSize,
    timeoutMs: e.requestTimeoutMs
  } : e.ttsEngine !== "minimax" || i.engine !== "minimax" || !e.apiKey.trim() || !e.groupId.trim() || !i.minimaxVoiceId ? null : {
    engine: "minimax",
    text: t,
    apiKey: e.apiKey,
    groupId: e.groupId,
    voiceId: i.minimaxVoiceId,
    model: e.model,
    speed: e.speed,
    vol: e.vol,
    region: e.minimaxRegion,
    timeoutMs: e.requestTimeoutMs
  };
}
function Us(e) {
  return e.ttsEngine === "index_tts" ? e.indexTtsBaseUrl.trim() ? {
    engine: "index_tts",
    text: "catalog",
    baseUrl: e.indexTtsBaseUrl,
    voiceId: e.indexTtsVoiceId.trim() || "catalog",
    language: e.indexTtsLanguage,
    durationFactor: e.indexTtsDurationFactor,
    emoWeight: e.indexTtsEmoWeight,
    timeoutMs: e.requestTimeoutMs
  } : null : e.ttsEngine === "fish_audio" ? {
    engine: "fish_audio",
    text: "catalog",
    apiKey: e.fishAudioApiKey,
    model: e.fishAudioModel,
    referenceId: e.fishAudioReferenceId.trim(),
    speed: e.fishAudioSpeed,
    volume: e.fishAudioVolume,
    timeoutMs: e.requestTimeoutMs
  } : e.ttsEngine === "local_gsvi" ? e.localGsviBaseUrl.trim() ? {
    engine: "local_gsvi",
    text: "catalog",
    baseUrl: e.localGsviBaseUrl,
    authToken: e.localGsviAuthToken || void 0,
    modelId: e.localGsviModel.trim() || "catalog",
    language: e.localGsviLanguage.trim() || "ja",
    emotion: e.localGsviEmotion.trim() || "neutral",
    format: e.localGsviFormat,
    speed: e.speed,
    topK: e.localGsviTopK,
    topP: e.localGsviTopP,
    temperature: e.localGsviTemperature,
    textLang: e.localGsviTextLang,
    textSplitMethod: e.localGsviTextSplitMethod,
    batchSize: e.localGsviBatchSize,
    timeoutMs: e.requestTimeoutMs
  } : null : e.ttsEngine !== "minimax" || !e.apiKey.trim() ? null : {
    engine: "minimax",
    text: "catalog",
    apiKey: e.apiKey,
    groupId: e.groupId,
    voiceId: e.voiceId.trim() || e.voiceCatalogSelectedId.trim() || "catalog",
    model: e.model,
    speed: e.speed,
    vol: e.vol,
    region: e.minimaxRegion,
    timeoutMs: e.requestTimeoutMs
  };
}
function yd(e, t, n, s) {
  const i = Wr(e, n);
  return e.ttsEngine === "index_tts" ? {
    text: t,
    engine: "index_tts",
    indexTts: {
      origin: qi(e.indexTtsBaseUrl),
      model: Nr,
      voiceId: i.indexTtsVoiceId ?? "",
      language: i.indexTtsLanguage ?? e.indexTtsLanguage,
      format: "wav",
      durationFactor: e.indexTtsDurationFactor,
      emoWeight: e.indexTtsEmoWeight,
      emotion: nd(s)
    }
  } : e.ttsEngine === "fish_audio" ? {
    text: t,
    engine: "fish_audio",
    fishAudio: {
      origin: Lr,
      model: e.fishAudioModel,
      referenceId: i.fishAudioReferenceId ?? "",
      speed: e.fishAudioSpeed,
      volume: e.fishAudioVolume,
      format: "mp3"
    }
  } : e.ttsEngine === "local_gsvi" ? {
    text: t,
    engine: "local_gsvi",
    localGsvi: {
      origin: qi(e.localGsviBaseUrl),
      model: i.gsviVoiceId ?? "",
      format: e.localGsviFormat,
      useReferenceAudio: e.localGsviUseReferenceAudio,
      character: e.localGsviCharacter,
      language: i.gsviLanguage ?? "",
      emotion: i.gsviEmotion ?? "",
      referenceText: e.localGsviReferenceText,
      speed: e.speed,
      topK: e.localGsviTopK,
      topP: e.localGsviTopP,
      temperature: e.localGsviTemperature,
      textLang: e.localGsviTextLang,
      textSplitMethod: e.localGsviTextSplitMethod,
      batchSize: e.localGsviBatchSize
    }
  } : {
    text: t,
    engine: "minimax",
    minimax: {
      region: e.minimaxRegion,
      groupId: e.groupId,
      model: e.model,
      voiceId: i.minimaxVoiceId ?? "",
      speed: e.speed,
      vol: e.vol,
      format: "mp3"
    }
  };
}
const co = 15;
function bd(e) {
  const t = /* @__PURE__ */ new Map(), n = dd(() => a().maxConcurrency), s = /* @__PURE__ */ new Set(), i = [];
  let o = !1, r = !1;
  function a() {
    return e.getSettings();
  }
  function l() {
    r || !document.querySelector(".minimax-tts-segment") || (r = !0, e.warn?.("检测到旧酒馆助手 Multi-TTS 仍在装饰消息。请只启用其中一个，避免重复生成。"));
  }
  function m(F, B) {
    const Z = window.setTimeout(() => {
      s.delete(Z), F();
    }, B);
    s.add(Z);
  }
  async function d(F, B, Z, se, de, Ke, Oe = {}) {
    try {
      const ye = a(), we = Jr(ye, se, de, Ke);
      if (!we)
        return { blob: null, errorMessage: "无法合成：请检查引擎必填配置和角色音色映射" };
      const De = yd(ye, se, de, Ke);
      return await n.enqueue({
        message_id: B,
        swipe_id: Z,
        segment_key: F,
        engine: we.engine,
        ...Oe,
        async lookup(xe) {
          const q = await pc(De), $e = Oe.force || xe.aborted ? null : await yc(q);
          return { cache_key: q, cached: $e };
        },
        async run(xe, q, $e) {
          const ce = await hn(we.engine).synthesize({ ...we, signal: q });
          if (q.aborted) return { cancelled: !0 };
          if (!$e()) return { blob: ce };
          try {
            await bc(xe, ce);
          } catch {
            console.warn(`${Ae} 写入语音缓存失败，本次音频仍可使用`);
          }
          return { blob: ce };
        }
      });
    } catch (ye) {
      return Vr(ye) ? ye.code === "cancelled" ? { cancelled: !0 } : { blob: null, errorMessage: ye.message } : { blob: null, errorMessage: "语音合成失败，请检查服务连接后重试" };
    }
  }
  function g(F, B) {
    if (typeof F.swipe_id == "number" && Number.isFinite(F.swipe_id))
      return F.swipe_id;
    const Z = Number(B?.getAttribute("swipeid"));
    return Number.isFinite(Z) ? Z : 0;
  }
  function x(F, B) {
    for (const [Z, se] of t) {
      const de = ro(Z);
      de && de.message_id === F && de.swipe_id !== B && (se.stop(), t.delete(Z));
    }
  }
  function w(F) {
    for (const [B, Z] of t) {
      const se = ro(B);
      se && se.message_id === F && (Z.stop(), t.delete(B));
    }
  }
  function O(F, B, Z) {
    if (typeof F.swipe_id != "number" || !Number.isFinite(F.swipe_id))
      return !0;
    const se = B.getAttribute("swipeid");
    if (se === null || se === "")
      return !0;
    const de = Number(se);
    return Number.isFinite(de) && de === Z && de === F.swipe_id;
  }
  function C(F, B) {
    n.cancel((se) => se.message_id === F && se.swipe_id !== B), x(F, B);
    const Z = e.findMessageElement(F) ?? Un(F);
    Z && Wt(Z);
  }
  function P(F, B = {}) {
    const Z = B.attempt ?? 0, se = a();
    if (!se.enabled)
      return;
    const de = e.getChatMessage(F);
    if (!de || de.is_user || de.is_system)
      return;
    const Ke = typeof de.mes == "string" ? de.mes : "", Oe = sd(Ke).filter(
      (q) => zr(se, q.char)
    ), ye = e.findMessageElement(F) ?? Un(F);
    if (Oe.length === 0) {
      ye && Wt(ye);
      return;
    }
    if (!ye) {
      Z < co && m(() => P(F, { ...B, attempt: Z + 1 }), 120);
      return;
    }
    const we = g(de, ye);
    if (!O(de, ye, we)) {
      Z < co && m(() => P(F, { ...B, attempt: Z + 1 }), 120);
      return;
    }
    if (Ur(ye, we))
      return;
    ye.getAttribute("data-tavern-multi-tts-rendered") === "true" && Wt(ye), x(F, we), l();
    const De = Oe.map((q) => ({
      ...q,
      displayText: ld(q.text, se.ttsEngine),
      ttsText: ud(q.text, se.ttsEngine)
    })), xe = (q) => B.skipPrefetch ? !1 : se.prefetchMode === "auto_all" ? !0 : se.prefetchMode === "auto_first_n" ? q < se.prefetchFirstCount : !1;
    vd(
      ye,
      F,
      De,
      {
        ensureAudio: async (q, $e, ae, ce) => {
          const ze = si(F, we, q.index);
          return await d(
            ze,
            F,
            we,
            ae,
            q.char,
            q.emotion,
            ce
          );
        },
        downloadAudio(q, $e, ae) {
          const ce = q.type.toLowerCase().includes("wav") ? "wav" : "mp3";
          wc(q, Tc($e, ae, ce));
        }
      },
      t,
      we
    ), De.forEach((q, $e) => {
      xe($e) && q.ttsText && d(
        si(F, we, q.index),
        F,
        we,
        q.ttsText,
        q.char,
        q.emotion,
        { background: !0 }
      );
    });
  }
  function H(...F) {
    const B = Number(F[0]);
    Number.isFinite(B) && m(() => P(B), 0);
  }
  function J(...F) {
    const B = Number(F[0]);
    if (!Number.isFinite(B))
      return;
    n.cancel((se) => se.message_id === B);
    const Z = e.findMessageElement(B) ?? Un(B);
    Z && Wt(Z), w(B), m(() => P(B), 0);
  }
  function z(...F) {
    const B = Number(F[0]);
    if (!Number.isFinite(B))
      return;
    const Z = e.findMessageElement(B) ?? Un(B), se = e.getChatMessage(B), de = se ? g(se, Z) : 0;
    C(B, de), m(() => P(B, { skipPrefetch: !0 }), 0);
  }
  function E(F = {}) {
    document.querySelectorAll("#chat .mes[mesid]").forEach((B) => {
      const Z = Number(B.getAttribute("mesid"));
      Number.isFinite(Z) && P(Z, F);
    });
  }
  function K(F, B) {
    e.eventSource.on(F, B), i.push(() => e.eventSource.removeListener(F, B));
  }
  function ne() {
    o || (o = !0, Fs(e, a()), K(e.eventNames.messageReceived, H), K(e.eventNames.messageRendered, H), K(e.eventNames.messageUpdated, J), K(e.eventNames.messageSwiped, z), K(e.eventNames.moreMessagesLoaded, () => {
      E({ skipPrefetch: !0 });
    }), K(e.eventNames.chatChanged, () => {
      Ie(), Fs(e, a()), E({ skipPrefetch: !0 });
    }), E({ skipPrefetch: !0 }), console.info(`${Ae} chat runtime started`));
  }
  function Ve() {
    i.splice(0).forEach((F) => F()), Ie(), Qu(e), o = !1, console.info(`${Ae} chat runtime stopped`);
  }
  function Ie() {
    s.forEach((F) => window.clearTimeout(F)), s.clear(), n.cancel(), t.forEach((F) => F.stop()), t.clear(), yr(), Wt(document);
  }
  function He() {
    Fs(e, a());
  }
  function wt() {
    Ie(), a().enabled && E({ skipPrefetch: !0 });
  }
  function St() {
    He(), wt();
  }
  return { start: ne, stop: Ve, syncFromSettings: St, syncInjection: He, refreshDecorations: wt, decorate: P };
}
function Mt(e) {
  return typeof e == "object" && e !== null;
}
function xd(e) {
  if (Mt(e) && !(typeof e.on != "function" || typeof e.removeListener != "function"))
    return e;
}
function Td(e) {
  return !Mt(e) || typeof e.getContext != "function" ? null : e;
}
function wd(e) {
  if (!Mt(e))
    throw new Error("SillyTavern.getContext() 未返回对象");
  if (!Mt(e.extensionSettings))
    throw new Error("SillyTavern 上下文缺少 extensionSettings");
  if (typeof e.saveSettingsDebounced != "function")
    throw new Error("SillyTavern 上下文缺少 saveSettingsDebounced");
  const t = xd(e.eventSource), n = Mt(e.eventTypes) ? e.eventTypes : Mt(e.event_types) ? e.event_types : void 0, s = n ? {
    APP_READY: typeof n.APP_READY == "string" ? n.APP_READY : void 0,
    MESSAGE_RECEIVED: typeof n.MESSAGE_RECEIVED == "string" ? n.MESSAGE_RECEIVED : void 0,
    CHARACTER_MESSAGE_RENDERED: typeof n.CHARACTER_MESSAGE_RENDERED == "string" ? n.CHARACTER_MESSAGE_RENDERED : void 0,
    MESSAGE_UPDATED: typeof n.MESSAGE_UPDATED == "string" ? n.MESSAGE_UPDATED : void 0,
    MESSAGE_SWIPED: typeof n.MESSAGE_SWIPED == "string" ? n.MESSAGE_SWIPED : void 0,
    MORE_MESSAGES_LOADED: typeof n.MORE_MESSAGES_LOADED == "string" ? n.MORE_MESSAGES_LOADED : void 0,
    CHAT_CHANGED: typeof n.CHAT_CHANGED == "string" ? n.CHAT_CHANGED : void 0
  } : void 0;
  return {
    extensionSettings: e.extensionSettings,
    saveSettingsDebounced: e.saveSettingsDebounced,
    eventSource: t,
    eventTypes: s,
    chat: e.chat,
    setExtensionPrompt: typeof e.setExtensionPrompt == "function" ? e.setExtensionPrompt : void 0,
    extensionPrompts: Mt(e.extensionPrompts) ? e.extensionPrompts : void 0
  };
}
function Xr() {
  const e = Td(globalThis.SillyTavern);
  if (!e)
    throw new Error("SillyTavern.getContext() 不可用。请在 SillyTavern 中加载此扩展");
  return wd(e.getContext());
}
function Yr() {
  const e = Xr();
  return {
    readRawSettings() {
      return e.extensionSettings[ks];
    },
    writeSettings(t) {
      e.extensionSettings[ks] = t, e.saveSettingsDebounced();
    },
    removeSettings() {
      delete e.extensionSettings[ks], e.saveSettingsDebounced();
    },
    findSettingsRoot: zc,
    onAppReady(t) {
      const n = e.eventTypes?.APP_READY ?? "app_ready", s = e.eventSource;
      if (!s)
        throw new Error("SillyTavern eventSource 缺少 on/removeListener，无法注册 APP_READY 监听");
      return s.on(n, t), () => {
        s.removeListener(n, t);
      };
    },
    onPageHide(t) {
      const n = () => t();
      return window.addEventListener("pagehide", n), () => window.removeEventListener("pagehide", n);
    }
  };
}
function Sd(e) {
  return Mt(e) ? {
    mes: typeof e.mes == "string" ? e.mes : void 0,
    is_user: typeof e.is_user == "boolean" ? e.is_user : void 0,
    is_system: typeof e.is_system == "boolean" ? e.is_system : void 0,
    swipe_id: typeof e.swipe_id == "number" ? e.swipe_id : void 0
  } : null;
}
function Ed(e) {
  const t = Xr();
  if (!t.eventSource)
    throw new Error("SillyTavern eventSource 不可用，无法监听消息事件");
  const n = t.eventSource;
  return {
    getSettings: e,
    getChatMessage(s) {
      return Array.isArray(t.chat) ? Sd(t.chat[s]) : null;
    },
    findMessageElement(s) {
      return document.querySelector(`#chat .mes[mesid="${s}"]`);
    },
    setExtensionPrompt(s, i, o, r, a, l) {
      if (!t.setExtensionPrompt)
        throw new Error("SillyTavern.setExtensionPrompt 不可用，无法注入提示词");
      t.setExtensionPrompt(s, i, o, r, a, l);
    },
    deleteExtensionPrompt(s) {
      if (t.extensionPrompts && s in t.extensionPrompts) {
        delete t.extensionPrompts[s];
        return;
      }
      t.setExtensionPrompt?.(s, "", 1, 0, !1, 0);
    },
    eventSource: n,
    eventNames: {
      messageReceived: t.eventTypes?.MESSAGE_RECEIVED ?? "message_received",
      messageRendered: t.eventTypes?.CHARACTER_MESSAGE_RENDERED ?? "character_message_rendered",
      messageUpdated: t.eventTypes?.MESSAGE_UPDATED ?? "message_updated",
      messageSwiped: t.eventTypes?.MESSAGE_SWIPED ?? "message_swiped",
      moreMessagesLoaded: t.eventTypes?.MORE_MESSAGES_LOADED ?? "more_messages_loaded",
      chatChanged: t.eventTypes?.CHAT_CHANGED ?? "chat_id_changed"
    },
    warn(s) {
      const i = globalThis.toastr;
      if (typeof i?.warning == "function") {
        i.warning(s, Ae);
        return;
      }
      console.warn(`${Ae} ${s}`);
    }
  };
}
function Ad(e) {
  const t = /* @__PURE__ */ new Map();
  return e.forEach((n) => {
    const s = n.trim();
    s && t.set(s, (t.get(s) ?? 0) + 1);
  }), [...t.entries()].filter(([, n]) => n > 1).map(([n]) => n);
}
function jn(e) {
  return [...e].sort((t, n) => t.name.localeCompare(n.name));
}
function Bn(e, t, n, s) {
  const i = t.trim();
  if (!i)
    return { error: "请先填写存档名称" };
  if (n.length === 0)
    return { error: "当前没有可保存的完整映射" };
  const o = e.map((l) => ({
    name: l.name,
    mappings: [...l.mappings]
  })), r = o.findIndex((l) => l.name === i);
  if (r >= 0 && !s)
    return { error: `存档「${i}」已存在` };
  const a = { name: i, mappings: [...n] };
  return r >= 0 ? (o[r] = a, { presets: o, message: `已更新存档：${i}` }) : (o.push(a), { presets: o, message: `已保存存档：${i}` });
}
function Hn(e, t) {
  const n = t.trim();
  if (!n)
    return { error: "请先选择存档" };
  const s = e.find((i) => i.name === n);
  return s ? { mappings: [...s.mappings] } : { error: `未找到存档：${n}` };
}
function Kn(e, t) {
  const n = t.trim();
  if (!n)
    return { error: "请先选择存档" };
  const s = e.filter((i) => i.name !== n);
  return s.length === e.length ? { error: `未找到存档：${n}` } : { presets: s, message: `已删除存档：${n}` };
}
const Id = {
  ja: "おはようございます。これは Tavern Multi-TTS のテスト音声です。",
  zh: "你好，这是 Tavern Multi-TTS 的测试语音。",
  en: "Hello, this is a Tavern Multi-TTS test voice."
}, Md = {
  ja: "こんにちは、これは GSVI の音声参照用サンプルです。",
  zh: "你好，这是一段 GSVI 的语音参考音频。",
  en: "Hello, this is a GSVI reference voice sample."
}, Cd = {
  ja: "こんにちは、これは IndexTTS のテスト音声です。",
  zh: "你好，这是 IndexTTS 的测试语音。",
  en: "Hello, this is an IndexTTS test voice."
}, Pd = {
  ja: "こんにちは、これは Fish Audio のテスト音声です。",
  zh: "你好，这是 Fish Audio 的测试语音。",
  en: "Hello, this is a Fish Audio test voice."
}, Rd = [
  "中文",
  "英语",
  "日语",
  "粤语",
  "韩语",
  "中英混合",
  "日英混合",
  "粤英混合",
  "韩英混合",
  "多语种混合",
  "多语种混合(粤语)"
], Vd = [
  "不切",
  "凑四句一切",
  "凑50字一切",
  "按中文句号。切",
  "按英文句号.切",
  "按标点符号切"
];
function Nd(e, t) {
  return e === "local_gsvi" ? Md[t] : e === "index_tts" ? Cd[t] : e === "fish_audio" ? Pd[t] : Id[t];
}
function kd() {
  return {
    search: "",
    language: "all",
    gender: "all",
    source: "all"
  };
}
function zn() {
  return {
    voices: [],
    filter: kd()
  };
}
function uo() {
  return {
    minimax: zn(),
    local_gsvi: zn(),
    index_tts: zn(),
    fish_audio: zn()
  };
}
function Ld(e, t) {
  return t === "minimax" ? e.minimax : t === "local_gsvi" ? e.local_gsvi : t === "index_tts" ? e.index_tts : e.fish_audio;
}
function fo(e, t, n) {
  const s = Ld(e, t);
  return s.voices = [...n], e;
}
function Od(e) {
  return [
    ...new Set(e.map((t) => t.language).filter((t) => !!t))
  ].sort();
}
function Dd(e, t) {
  const n = t.search.trim().toLowerCase();
  return e.filter((s) => t.language !== "all" && s.language !== t.language || t.gender !== "all" && s.gender !== t.gender || t.source !== "all" && s.source !== t.source ? !1 : n ? [s.id, s.name, ...s.description ?? []].join(" ").toLowerCase().includes(n) : !0);
}
function po(e) {
  const t = [e.language, e.gender, e.source].filter(Boolean);
  return t.length > 0 ? `${e.name} (${t.join(" / ")})` : e.name;
}
function mo(e) {
  return e?.languages ?? [];
}
function ho(e, t) {
  const n = t.trim();
  return !e || !n ? [] : e.emotionsByLanguage?.[n] ?? [];
}
function go(e) {
  return e < 1024 ? `${e} B` : e < 1024 * 1024 ? `${(e / 1024).toFixed(1)} KB` : `${(e / (1024 * 1024)).toFixed(2)} MB`;
}
const $d = ["data-color-scheme"], Gd = { class: "inline-drawer" }, Fd = { class: "inline-drawer-toggle inline-drawer-header" }, Ud = { class: "inline-drawer-content" }, jd = { class: "mtts-card" }, Bd = { class: "mtts-card-head" }, Hd = { class: "mtts-title" }, Kd = { class: "mtts-version" }, zd = ["title"], Wd = { class: "mtts-enable" }, Jd = {
  class: "mtts-tabs",
  role: "tablist",
  "aria-label": "TTS 引擎"
}, Xd = ["aria-selected"], Yd = ["aria-selected"], Zd = ["aria-selected"], Qd = ["aria-selected"], qd = {
  class: "mtts-section",
  "aria-labelledby": "mtts-service-title"
}, ef = { class: "mtts-field" }, tf = { class: "mtts-secret-row" }, nf = ["type"], sf = ["aria-label"], of = { class: "mtts-grid" }, rf = { class: "mtts-field" }, af = { class: "mtts-field" }, lf = { class: "mtts-field" }, cf = { class: "mtts-actions" }, uf = ["disabled"], df = ["disabled"], ff = {
  key: 0,
  class: "mtts-fold"
}, pf = { class: "mtts-fold-body" }, mf = { class: "mtts-grid" }, hf = { class: "mtts-field" }, gf = { class: "mtts-field" }, _f = ["value"], vf = { class: "mtts-field" }, yf = { class: "mtts-field" }, bf = { class: "mtts-field" }, xf = ["value"], Tf = { value: "" }, wf = ["value"], Sf = { class: "mtts-control-row" }, Ef = { class: "mtts-field" }, Af = ["disabled"], If = { class: "mtts-grid" }, Mf = { class: "mtts-field" }, Cf = { value: "" }, Pf = ["value"], Rf = ["value"], Vf = { class: "mtts-field" }, Nf = ["value"], kf = { class: "mtts-field" }, Lf = { class: "mtts-secret-row" }, Of = ["type"], Df = ["aria-label"], $f = { class: "mtts-field" }, Gf = ["value"], Ff = { class: "mtts-field" }, Uf = { id: "fish-audio-voice-suggestions" }, jf = ["value"], Bf = { class: "mtts-actions" }, Hf = ["disabled"], Kf = ["disabled"], zf = { class: "mtts-control-row" }, Wf = { class: "mtts-field" }, Jf = ["disabled"], Xf = { class: "mtts-grid" }, Yf = { class: "mtts-field" }, Zf = { value: "" }, Qf = ["value"], qf = { class: "mtts-field" }, ep = ["value"], tp = { class: "mtts-field" }, np = ["value"], sp = { class: "mtts-actions" }, ip = { class: "mtts-field" }, op = ["disabled"], rp = {
  class: "mtts-section",
  "aria-labelledby": "mtts-mapping-title"
}, ap = { class: "mtts-section-head" }, lp = {
  id: "mtts-mapping-title",
  class: "mtts-section-title"
}, cp = { class: "mtts-count" }, up = {
  key: 0,
  class: "mtts-empty"
}, dp = { class: "mtts-field" }, fp = ["onUpdate:modelValue"], pp = { class: "mtts-field" }, mp = ["onUpdate:modelValue"], hp = {
  key: 0,
  class: "mtts-field"
}, gp = ["value", "onChange"], _p = ["value"], vp = { class: "mtts-mapping-actions" }, yp = ["disabled", "onClick"], bp = ["onClick"], xp = { class: "mtts-field" }, Tp = ["onUpdate:modelValue"], wp = { class: "mtts-grid" }, Sp = { class: "mtts-field" }, Ep = ["onUpdate:modelValue"], Ap = { value: "" }, Ip = ["value"], Mp = ["value"], Cp = { class: "mtts-field" }, Pp = ["onUpdate:modelValue"], Rp = ["value"], Vp = { class: "mtts-mapping-actions" }, Np = ["disabled", "onClick"], kp = ["onClick"], Lp = { class: "mtts-field" }, Op = ["onUpdate:modelValue"], Dp = { class: "mtts-field" }, $p = ["onUpdate:modelValue"], Gp = { class: "mtts-mapping-actions" }, Fp = ["disabled", "onClick"], Up = ["onClick"], jp = { class: "mtts-field" }, Bp = ["onUpdate:modelValue"], Hp = { class: "mtts-grid" }, Kp = { class: "mtts-field" }, zp = ["onUpdate:modelValue"], Wp = { value: "" }, Jp = ["value"], Xp = { class: "mtts-field" }, Yp = ["onUpdate:modelValue"], Zp = ["value"], Qp = { class: "mtts-field" }, qp = ["onUpdate:modelValue"], em = ["value"], tm = { class: "mtts-mapping-actions" }, nm = ["disabled", "onClick"], sm = ["onClick"], im = {
  key: 4,
  class: "mtts-hint"
}, om = { class: "mtts-fold" }, rm = { class: "mtts-fold-body" }, am = { class: "mtts-field" }, lm = { class: "mtts-field" }, cm = ["value"], um = { class: "mtts-actions" }, dm = ["disabled"], fm = ["disabled"], pm = { class: "mtts-fold" }, mm = { class: "mtts-fold-body" }, hm = { class: "mtts-enable" }, gm = { class: "mtts-field" }, _m = { class: "mtts-label" }, vm = { class: "mtts-field" }, ym = { class: "mtts-field" }, bm = { class: "mtts-fold" }, xm = { class: "mtts-fold-body" }, Tm = { class: "mtts-field" }, wm = {
  key: 0,
  class: "mtts-grid"
}, Sm = {
  key: 0,
  class: "mtts-field"
}, Em = { class: "mtts-field" }, Am = { class: "mtts-hint" }, Im = { class: "mtts-actions" }, Mm = ["disabled"], Cm = ["disabled"], Pm = { class: "mtts-fold" }, Rm = { class: "mtts-fold-body" }, Vm = { class: "mtts-field" }, Nm = ["value"], km = { class: "mtts-field" }, Lm = { class: "mtts-label" }, Om = { class: "mtts-field" }, Dm = { class: "mtts-label" }, $m = { class: "mtts-field" }, Gm = { class: "mtts-label" }, Fm = { class: "mtts-field" }, Um = { class: "mtts-secret-row" }, jm = ["type"], Bm = ["aria-label"], Hm = { class: "mtts-grid" }, Km = { class: "mtts-field" }, zm = ["value"], Wm = { class: "mtts-field" }, Jm = ["value"], Xm = { class: "mtts-field" }, Ym = { class: "mtts-label" }, Zm = { class: "mtts-field" }, Qm = { class: "mtts-label" }, qm = { class: "mtts-field" }, eh = { class: "mtts-label" }, th = { class: "mtts-field" }, nh = { class: "mtts-label" }, sh = { class: "mtts-field" }, ih = { class: "mtts-label" }, oh = /* @__PURE__ */ Wa({
  __name: "settings-panel",
  props: {
    displayName: {},
    version: {},
    settings: {},
    onSettingsChange: { type: Function }
  },
  setup(e) {
    const t = e, n = /* @__PURE__ */ Jt(qt(t.settings)), s = /* @__PURE__ */ Jt({ apiKey: !1, fishAudioApiKey: !1, localGsviAuthToken: !1 }), i = { "s3-pro-free": "S3 Pro Free", "s3-pro": "S3 Pro", "drama-3": "Drama 3" }, o = /* @__PURE__ */ lt(""), r = /* @__PURE__ */ lt(!1), a = /* @__PURE__ */ lt(!1), l = /* @__PURE__ */ Jt(uo()), m = /* @__PURE__ */ lt(""), d = /* @__PURE__ */ lt(""), g = /* @__PURE__ */ lt(0), x = /* @__PURE__ */ lt(0), w = /* @__PURE__ */ lt("saved"), O = /* @__PURE__ */ lt("light"), C = /* @__PURE__ */ Jt({
      minimax: { kind: "unchecked", detail: "" },
      local_gsvi: { kind: "unchecked", detail: "" },
      index_tts: { kind: "unchecked", detail: "" },
      fish_audio: { kind: "unchecked", detail: "" }
    });
    let P, H = !0, J = null;
    const z = ve(() => n.ttsEngine === "minimax"), E = ve(() => n.ttsEngine === "local_gsvi"), K = ve(() => n.ttsEngine === "index_tts"), ne = ve(() => n.ttsEngine === "fish_audio"), Ve = ve(() => l.minimax.voices), Ie = ve(() => l.local_gsvi.voices), He = ve(() => l.index_tts.voices), wt = ve(() => l.fish_audio.voices), St = ve(
      () => Dd(l.minimax.voices, l.minimax.filter)
    ), F = ve(() => Od(l.minimax.voices)), B = ve(
      () => l.local_gsvi.voices.find((v) => v.id === n.localGsviModel)
    ), Z = ve(() => mo(B.value)), se = ve(
      () => ho(B.value, n.localGsviLanguage)
    ), de = ve(() => K.value ? n.indexTtsCharacterMappings.length : ne.value ? n.fishAudioCharacterMappings.length : E.value ? n.gsviCharacterMappings.length : n.characterMappings.length), Ke = ve(() => K.value ? jn(n.indexTtsCharacterMappingPresets) : ne.value ? jn(n.fishAudioCharacterMappingPresets) : E.value ? jn(n.gsviCharacterMappingPresets) : jn(n.characterMappingPresets)), Oe = ve(
      () => Ad(
        (K.value ? n.indexTtsCharacterMappings : E.value ? n.gsviCharacterMappings : ne.value ? n.fishAudioCharacterMappings : n.characterMappings).map((v) => v.characterName)
      )
    ), ye = ve(() => z.value ? "试听默认音色（消耗额度）" : E.value ? "试听默认模型" : ne.value ? "试听默认音色（消耗额度）" : "试听默认音色"), we = ve(() => go(x.value)), De = ve(() => K.value ? "IndexTTS" : E.value ? "GSVI" : ne.value ? "Fish Audio" : "MiniMax"), xe = ve(() => C[n.ttsEngine]), q = ve(() => {
      const v = xe.value;
      return v.kind === "connecting" ? "正在连接" : v.kind === "online" ? v.detail ? `${De.value} 在线 · ${v.detail}` : `${De.value} 在线` : v.kind === "offline" ? v.detail ? `服务离线 · ${v.detail}` : "服务离线" : "尚未检查";
    }), $e = ve(() => w.value === "saving" ? "正在保存…" : w.value === "error" ? "保存失败，请重试" : "✓ 所有修改已自动保存");
    Ba(
      n,
      () => {
        try {
          if (t.onSettingsChange(qt(n)), H) {
            H = !1, w.value = "saved";
            return;
          }
          w.value = "saving", window.clearTimeout(P), P = window.setTimeout(() => {
            w.value = "saved";
          }, 180);
        } catch {
          w.value = "error";
        }
      },
      { deep: !0 }
    );
    function ae(v, c = !1) {
      o.value = v, r.value = c;
    }
    function ce(v, c = "") {
      C[n.ttsEngine] = { kind: v, detail: c };
    }
    function ze(v) {
      s.apiKey = s.fishAudioApiKey = s.localGsviAuthToken = !1, n.ttsEngine = v;
    }
    function rt(v) {
      return v.replaceAll("存档", "方案");
    }
    function ln() {
      O.value = Et();
    }
    function Et() {
      const v = (document.documentElement.getAttribute("data-theme") || document.body.getAttribute("data-theme") || "").toLowerCase();
      if (v.includes("dark"))
        return "dark";
      if (v.includes("light"))
        return "light";
      if (document.documentElement.classList.contains("dark") || document.body.classList.contains("dark"))
        return "dark";
      const f = getComputedStyle(document.body).backgroundColor.match(/[\d.]+/g);
      return f && f.length >= 3 ? (0.2126 * Number(f[0]) + 0.7152 * Number(f[1]) + 0.0722 * Number(f[2])) / 255 < 0.45 ? "dark" : "light" : typeof window.matchMedia == "function" && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    function kn(v, c) {
      if (Vr(v)) {
        ae(v.message, !0);
        return;
      }
      ae(v instanceof Error ? v.message : c, !0);
    }
    function p() {
      return n.characterMappings.map((v) => ({
        characterName: v.characterName.trim(),
        minimaxVoiceId: v.minimaxVoiceId.trim()
      })).filter((v) => v.characterName && v.minimaxVoiceId);
    }
    function h() {
      return n.gsviCharacterMappings.map((v) => ({
        characterName: v.characterName.trim(),
        gsviVoiceId: v.gsviVoiceId.trim(),
        gsviLanguage: v.gsviLanguage.trim(),
        gsviEmotion: v.gsviEmotion.trim()
      })).filter(
        (v) => v.characterName && v.gsviVoiceId && v.gsviLanguage && v.gsviEmotion
      );
    }
    function _() {
      return n.indexTtsCharacterMappings.map((v) => ({
        characterName: v.characterName.trim(),
        indexTtsVoiceId: v.indexTtsVoiceId.trim(),
        indexTtsLanguage: v.indexTtsLanguage
      })).filter((v) => v.characterName && v.indexTtsVoiceId && v.indexTtsLanguage);
    }
    function S() {
      return n.fishAudioCharacterMappings.map((v) => ({
        characterName: v.characterName.trim(),
        fishAudioReferenceId: v.fishAudioReferenceId.trim()
      })).filter((v) => v.characterName && v.fishAudioReferenceId);
    }
    function T() {
      return n.ttsEngine === "minimax" ? "请先填写 API Key" : n.ttsEngine === "local_gsvi" ? "请先填写 Local-GSVI 服务地址" : n.ttsEngine === "fish_audio" ? "请先填写 Fish Audio API Key" : "请先填写 IndexTTS 服务地址";
    }
    function y(v) {
      return n.ttsEngine === "local_gsvi" ? `已加载 ${v} 个模型` : n.ttsEngine === "fish_audio" ? `已加载 ${v} 个音色模型` : `已加载 ${v} 个音色`;
    }
    async function M(v, c, f) {
      if (!a.value) {
        a.value = !0, c && ae(c);
        try {
          await v();
        } catch (Q) {
          kn(Q, f);
        } finally {
          a.value = !1;
        }
      }
    }
    async function I(v = !1) {
      await M(
        async () => {
          ce("connecting");
          const c = Us(n);
          if (!c) {
            const Q = T();
            ce("offline", Q), ae(Q, !0);
            return;
          }
          c.engine === "minimax" && (c.forceRefresh = v);
          const f = n.ttsEngine;
          try {
            const Q = await hn(f).listVoices(c);
            fo(l, f, Q);
            const L = y(Q.length);
            ce("online", L), ae(L);
          } catch (Q) {
            throw ce("offline"), Q;
          }
        },
        "",
        "拉取列表失败"
      );
    }
    function A(v) {
      n.voiceId = v, n.voiceCatalogSelectedId = v;
    }
    function b() {
      if (z.value) {
        n.characterMappings.push({ characterName: "", minimaxVoiceId: "" });
        return;
      }
      if (E.value) {
        n.gsviCharacterMappings.push({
          characterName: "",
          gsviVoiceId: "",
          gsviLanguage: "",
          gsviEmotion: ""
        });
        return;
      }
      if (ne.value) {
        n.fishAudioCharacterMappings.push({
          characterName: "",
          fishAudioReferenceId: ""
        });
        return;
      }
      n.indexTtsCharacterMappings.push({
        characterName: "",
        indexTtsVoiceId: "",
        indexTtsLanguage: n.indexTtsLanguage
      });
    }
    function D(v) {
      if (z.value) {
        n.characterMappings.splice(v, 1);
        return;
      }
      if (E.value) {
        n.gsviCharacterMappings.splice(v, 1);
        return;
      }
      if (ne.value) {
        n.fishAudioCharacterMappings.splice(v, 1);
        return;
      }
      n.indexTtsCharacterMappings.splice(v, 1);
    }
    function R() {
      const v = m.value, c = Ke.value.some((Q) => Q.name === v.trim());
      if (c && !window.confirm(`方案「${v.trim()}」已存在，要覆盖吗？`))
        return;
      const f = z.value ? Bn(n.characterMappingPresets, v, p(), c) : E.value ? Bn(n.gsviCharacterMappingPresets, v, h(), c) : ne.value ? Bn(
        n.fishAudioCharacterMappingPresets,
        v,
        S(),
        c
      ) : Bn(
        n.indexTtsCharacterMappingPresets,
        v,
        _(),
        c
      );
      if ("error" in f) {
        ae(rt(f.error), !0);
        return;
      }
      z.value ? n.characterMappingPresets = f.presets : E.value ? n.gsviCharacterMappingPresets = f.presets : ne.value ? n.fishAudioCharacterMappingPresets = f.presets : n.indexTtsCharacterMappingPresets = f.presets, d.value = v.trim(), ae(rt(f.message));
    }
    function $() {
      const v = z.value ? Hn(n.characterMappingPresets, d.value) : E.value ? Hn(n.gsviCharacterMappingPresets, d.value) : ne.value ? Hn(n.fishAudioCharacterMappingPresets, d.value) : Hn(n.indexTtsCharacterMappingPresets, d.value);
      if ("error" in v) {
        ae(rt(v.error), !0);
        return;
      }
      (z.value ? p().length > 0 : E.value ? h().length > 0 : ne.value ? S().length > 0 : _().length > 0) && !window.confirm("载入方案会覆盖当前映射，确定继续吗？") || (z.value ? n.characterMappings = v.mappings : E.value ? n.gsviCharacterMappings = v.mappings : ne.value ? n.fishAudioCharacterMappings = v.mappings : n.indexTtsCharacterMappings = v.mappings, ae(`已载入方案：${d.value}`));
    }
    function j() {
      if (!window.confirm(`确定删除方案「${d.value}」吗？`))
        return;
      const v = z.value ? Kn(n.characterMappingPresets, d.value) : E.value ? Kn(n.gsviCharacterMappingPresets, d.value) : ne.value ? Kn(n.fishAudioCharacterMappingPresets, d.value) : Kn(n.indexTtsCharacterMappingPresets, d.value);
      if ("error" in v) {
        ae(rt(v.error), !0);
        return;
      }
      z.value ? n.characterMappingPresets = v.presets : E.value ? n.gsviCharacterMappingPresets = v.presets : ne.value ? n.fishAudioCharacterMappingPresets = v.presets : n.indexTtsCharacterMappingPresets = v.presets, d.value = "", ae(rt(v.message));
    }
    async function Y() {
      if (n.ttsEngine === "fish_audio") {
        await M(
          async () => {
            ce("connecting");
            const v = Us(n);
            if (!v || v.engine !== "fish_audio") {
              const f = "请先填写 Fish Audio API Key";
              ce("offline", f), ae(f, !0);
              return;
            }
            const c = await hn("fish_audio").checkHealth(v);
            ce(c.ok ? "online" : "offline", c.message), ae(c.message, !c.ok);
          },
          "",
          "检查 Fish Audio 连接失败"
        );
        return;
      }
      if (n.ttsEngine !== "index_tts") {
        await I(!0);
        return;
      }
      await M(
        async () => {
          ce("connecting");
          const v = Us(n);
          if (!v || v.engine !== "index_tts") {
            const f = "请先填写 IndexTTS 服务地址";
            ce("offline", f), ae(f, !0);
            return;
          }
          const c = hn("index_tts");
          try {
            const f = await c.checkHealth(v);
            if (!f.ok) {
              ce("offline", f.message), ae(f.message, !0);
              return;
            }
            try {
              const Q = await c.listVoices(v);
              fo(l, "index_tts", Q);
              const L = y(Q.length);
              ce("online", L), ae(f.message);
            } catch (Q) {
              ce("online", f.message), kn(Q, "拉取音色失败");
            }
          } catch (f) {
            throw ce("offline"), f;
          }
        },
        "",
        "检查 IndexTTS 连接失败"
      );
    }
    async function ee(v) {
      await M(
        async () => {
          const c = Nd(n.ttsEngine, n.testLanguage), f = Jr(n, c, v);
          if (!f) {
            ae(
              v ? `角色「${v}」未完整映射，无法测试` : "请先补全当前引擎的默认音色/模型后再测试",
              !0
            );
            return;
          }
          const Q = await hn(n.ttsEngine).synthesize(f);
          br(Q), ae(v ? `正在试听「${v}」` : "正在试听默认音色");
        },
        "正在合成测试语音…",
        "测试语音失败"
      );
    }
    async function ie() {
      await M(
        async () => {
          const v = await xc();
          g.value = v.count, x.value = v.totalBytes, ae(`缓存 ${v.count} 条，${go(v.totalBytes)}`);
        },
        "正在读取缓存…",
        "读取缓存失败"
      );
    }
    async function _e() {
      window.confirm("确定清空本扩展的音频缓存吗？") && await M(
        async () => {
          await vr(), g.value = 0, x.value = 0, ae("已清空音频缓存");
        },
        "正在清空缓存…",
        "清空缓存失败"
      );
    }
    function Te() {
      window.confirm("确定恢复默认设置吗？当前映射和密钥都会被清空。") && (Object.assign(n, qt(xt)), Object.assign(l, uo()), ae("已恢复默认设置"));
    }
    function Ge() {
      Z.value.includes(n.localGsviLanguage) || (n.localGsviLanguage = "", n.localGsviEmotion = "");
    }
    function Fe(v) {
      return mo(l.local_gsvi.voices.find((c) => c.id === v));
    }
    function Ot(v, c) {
      return ho(
        l.local_gsvi.voices.find((f) => f.id === v),
        c
      );
    }
    return Ya(() => {
      O.value = Et(), typeof window.matchMedia == "function" && (J = window.matchMedia("(prefers-color-scheme: dark)"), J.addEventListener("change", ln));
    }), Za(() => {
      window.clearTimeout(P), J?.removeEventListener("change", ln), J = null;
    }), ie().catch((v) => kn(v, "读取缓存失败")), (v, c) => (V(), N("div", {
      class: "tavern-multi-tts-settings",
      "data-color-scheme": O.value
    }, [
      u("div", Gd, [
        u("div", Fd, [
          u("b", null, U(e.displayName), 1),
          c[54] || (c[54] = u("div", { class: "inline-drawer-icon fa-solid fa-circle-chevron-down down" }, null, -1))
        ]),
        u("div", Ud, [
          u("div", jd, [
            u("header", Bd, [
              u("h2", Hd, U(e.displayName), 1),
              u("span", Kd, U(e.version), 1)
            ]),
            u("div", {
              class: et(["mtts-capsule", {
                "is-online": xe.value.kind === "online",
                "is-connecting": xe.value.kind === "connecting",
                "is-offline": xe.value.kind === "offline"
              }]),
              role: "status",
              "aria-live": "polite"
            }, [
              c[55] || (c[55] = u("span", {
                class: "mtts-dot",
                "aria-hidden": "true"
              }, null, -1)),
              (V(), N("span", {
                key: q.value,
                class: "mtts-capsule-text mtts-fade",
                title: q.value
              }, U(q.value), 9, zd))
            ], 2),
            o.value ? (V(), N("p", {
              key: o.value,
              class: et(["mtts-notice mtts-fade", { "is-error": r.value }]),
              role: "status"
            }, U(o.value), 3)) : We("", !0),
            u("label", Wd, [
              G(u("input", {
                "onUpdate:modelValue": c[0] || (c[0] = (f) => n.enabled = f),
                type: "checkbox"
              }, null, 512), [
                [Ys, n.enabled]
              ]),
              c[56] || (c[56] = u("span", null, "启用", -1))
            ]),
            u("div", Jd, [
              u("button", {
                class: et(["mtts-tab", { "is-active": z.value }]),
                type: "button",
                role: "tab",
                "aria-label": "MiniMax",
                title: "MiniMax",
                "aria-selected": z.value,
                onClick: c[1] || (c[1] = (f) => ze("minimax"))
              }, " MiniMax ", 10, Xd),
              u("button", {
                class: et(["mtts-tab", { "is-active": E.value }]),
                type: "button",
                role: "tab",
                "aria-label": "GSVI",
                title: "GSVI",
                "aria-selected": E.value,
                onClick: c[2] || (c[2] = (f) => ze("local_gsvi"))
              }, " GSVI ", 10, Yd),
              u("button", {
                class: et(["mtts-tab", { "is-active": K.value }]),
                type: "button",
                role: "tab",
                "aria-label": "IndexTTS",
                title: "IndexTTS",
                "aria-selected": K.value,
                onClick: c[3] || (c[3] = (f) => ze("index_tts"))
              }, " Index ", 10, Zd),
              u("button", {
                class: et(["mtts-tab", { "is-active": ne.value }]),
                type: "button",
                role: "tab",
                "aria-label": "Fish Audio",
                title: "Fish Audio",
                "aria-selected": ne.value,
                onClick: c[4] || (c[4] = (f) => ze("fish_audio"))
              }, " Fish ", 10, Qd)
            ]),
            u("section", qd, [
              c[86] || (c[86] = u("h3", {
                id: "mtts-service-title",
                class: "mtts-section-title"
              }, "语音服务", -1)),
              z.value ? (V(), N(W, { key: 0 }, [
                u("div", ef, [
                  c[57] || (c[57] = u("label", {
                    for: "mtts-minimax-secret",
                    class: "mtts-label"
                  }, "API Key", -1)),
                  u("div", tf, [
                    G(u("input", {
                      id: "mtts-minimax-secret",
                      "onUpdate:modelValue": c[5] || (c[5] = (f) => n.apiKey = f),
                      class: "text_pole",
                      type: s.apiKey ? "text" : "password",
                      autocomplete: "off",
                      spellcheck: "false"
                    }, null, 8, nf), [
                      [Ns, n.apiKey]
                    ]),
                    u("button", {
                      type: "button",
                      class: "mtts-btn mtts-btn-secondary",
                      "aria-label": s.apiKey ? "隐藏API Key" : "显示API Key",
                      onClick: c[6] || (c[6] = (f) => s.apiKey = !s.apiKey)
                    }, U(s.apiKey ? "隐藏" : "显示"), 9, sf)
                  ])
                ]),
                u("div", of, [
                  u("label", rf, [
                    c[58] || (c[58] = u("span", { class: "mtts-label" }, "Group ID", -1)),
                    G(u("input", {
                      "onUpdate:modelValue": c[7] || (c[7] = (f) => n.groupId = f),
                      class: "text_pole",
                      type: "text"
                    }, null, 512), [
                      [re, n.groupId]
                    ])
                  ]),
                  u("label", af, [
                    c[60] || (c[60] = u("span", { class: "mtts-label" }, "区域", -1)),
                    G(u("select", {
                      "onUpdate:modelValue": c[8] || (c[8] = (f) => n.minimaxRegion = f),
                      class: "text_pole"
                    }, [...c[59] || (c[59] = [
                      u("option", { value: "international" }, "国际", -1),
                      u("option", { value: "beijing" }, "国内", -1)
                    ])], 512), [
                      [ge, n.minimaxRegion]
                    ])
                  ])
                ]),
                u("label", lf, [
                  c[61] || (c[61] = u("span", { class: "mtts-label" }, "默认音色", -1)),
                  G(u("input", {
                    "onUpdate:modelValue": c[9] || (c[9] = (f) => n.voiceId = f),
                    class: "text_pole",
                    type: "text",
                    placeholder: "无 char 的台词使用"
                  }, null, 512), [
                    [re, n.voiceId]
                  ])
                ]),
                u("div", cf, [
                  u("button", {
                    class: "mtts-btn mtts-btn-primary",
                    type: "button",
                    disabled: a.value,
                    onClick: Y
                  }, " 检查连接 ", 8, uf),
                  u("button", {
                    class: "mtts-btn mtts-btn-secondary",
                    type: "button",
                    disabled: a.value,
                    onClick: c[10] || (c[10] = (f) => I(!0))
                  }, " 刷新音色 ", 8, df)
                ]),
                Ve.value.length > 0 ? (V(), N("details", ff, [
                  c[70] || (c[70] = u("summary", null, [
                    u("i", {
                      class: "fa-solid fa-chevron-right mtts-fold-icon",
                      "aria-hidden": "true"
                    }),
                    dt(" 筛选音色 ")
                  ], -1)),
                  u("div", pf, [
                    u("div", mf, [
                      u("label", hf, [
                        c[62] || (c[62] = u("span", { class: "mtts-label" }, "搜索", -1)),
                        G(u("input", {
                          "onUpdate:modelValue": c[11] || (c[11] = (f) => l.minimax.filter.search = f),
                          class: "text_pole",
                          type: "search"
                        }, null, 512), [
                          [re, l.minimax.filter.search]
                        ])
                      ]),
                      u("label", gf, [
                        c[64] || (c[64] = u("span", { class: "mtts-label" }, "语言", -1)),
                        G(u("select", {
                          "onUpdate:modelValue": c[12] || (c[12] = (f) => l.minimax.filter.language = f),
                          class: "text_pole"
                        }, [
                          c[63] || (c[63] = u("option", { value: "all" }, "全部语言", -1)),
                          (V(!0), N(W, null, he(F.value, (f) => (V(), N("option", {
                            key: f,
                            value: f
                          }, U(f), 9, _f))), 128))
                        ], 512), [
                          [ge, l.minimax.filter.language]
                        ])
                      ]),
                      u("label", vf, [
                        c[66] || (c[66] = u("span", { class: "mtts-label" }, "性别", -1)),
                        G(u("select", {
                          "onUpdate:modelValue": c[13] || (c[13] = (f) => l.minimax.filter.gender = f),
                          class: "text_pole"
                        }, [...c[65] || (c[65] = [
                          u("option", { value: "all" }, "全部性别", -1),
                          u("option", { value: "Female" }, "Female", -1),
                          u("option", { value: "Male" }, "Male", -1),
                          u("option", { value: "Unknown" }, "Unknown", -1)
                        ])], 512), [
                          [ge, l.minimax.filter.gender]
                        ])
                      ]),
                      u("label", yf, [
                        c[68] || (c[68] = u("span", { class: "mtts-label" }, "来源", -1)),
                        G(u("select", {
                          "onUpdate:modelValue": c[14] || (c[14] = (f) => l.minimax.filter.source = f),
                          class: "text_pole"
                        }, [...c[67] || (c[67] = [
                          u("option", { value: "all" }, "全部来源", -1),
                          u("option", { value: "system" }, "system", -1),
                          u("option", { value: "voice_cloning" }, "voice_cloning", -1),
                          u("option", { value: "voice_generation" }, "voice_generation", -1)
                        ])], 512), [
                          [ge, l.minimax.filter.source]
                        ])
                      ])
                    ]),
                    u("label", bf, [
                      c[69] || (c[69] = u("span", { class: "mtts-label" }, "从列表填入默认音色", -1)),
                      u("select", {
                        class: "text_pole",
                        value: n.voiceId,
                        onChange: c[15] || (c[15] = (f) => A(f.target.value))
                      }, [
                        u("option", Tf, U(St.value.length) + " 条可选", 1),
                        (V(!0), N(W, null, he(St.value, (f) => (V(), N("option", {
                          key: f.id,
                          value: f.id
                        }, U(ut(po)(f)), 9, wf))), 128))
                      ], 40, xf)
                    ])
                  ])
                ])) : We("", !0)
              ], 64)) : K.value ? (V(), N(W, { key: 1 }, [
                u("div", Sf, [
                  u("label", Ef, [
                    c[71] || (c[71] = u("span", { class: "mtts-label" }, "服务地址", -1)),
                    G(u("input", {
                      "onUpdate:modelValue": c[16] || (c[16] = (f) => n.indexTtsBaseUrl = f),
                      class: "text_pole",
                      type: "url",
                      placeholder: "http://127.0.0.1:7860"
                    }, null, 512), [
                      [re, n.indexTtsBaseUrl]
                    ])
                  ]),
                  u("button", {
                    class: "mtts-btn mtts-btn-primary",
                    type: "button",
                    disabled: a.value,
                    onClick: Y
                  }, " 检查连接 ", 8, Af)
                ]),
                u("div", If, [
                  u("label", Mf, [
                    c[72] || (c[72] = u("span", { class: "mtts-label" }, "默认音色", -1)),
                    G(u("select", {
                      "onUpdate:modelValue": c[17] || (c[17] = (f) => n.indexTtsVoiceId = f),
                      class: "text_pole"
                    }, [
                      u("option", Cf, U(He.value.length > 0 ? "请选择音色预设" : "先检查连接并拉取音色"), 1),
                      n.indexTtsVoiceId && !He.value.some((f) => f.id === n.indexTtsVoiceId) ? (V(), N("option", {
                        key: 0,
                        value: n.indexTtsVoiceId
                      }, U(n.indexTtsVoiceId), 9, Pf)) : We("", !0),
                      (V(!0), N(W, null, he(He.value, (f) => (V(), N("option", {
                        key: f.id,
                        value: f.id
                      }, U(f.name), 9, Rf))), 128))
                    ], 512), [
                      [ge, n.indexTtsVoiceId]
                    ])
                  ]),
                  u("label", Vf, [
                    c[73] || (c[73] = u("span", { class: "mtts-label" }, "语言", -1)),
                    G(u("select", {
                      "onUpdate:modelValue": c[18] || (c[18] = (f) => n.indexTtsLanguage = f),
                      class: "text_pole"
                    }, [
                      (V(!0), N(W, null, he(ut(ns), (f) => (V(), N("option", {
                        key: f,
                        value: f
                      }, U(f), 9, Nf))), 128))
                    ], 512), [
                      [ge, n.indexTtsLanguage]
                    ])
                  ])
                ])
              ], 64)) : ne.value ? (V(), N(W, { key: 2 }, [
                u("div", kf, [
                  c[74] || (c[74] = u("label", {
                    for: "mtts-fish-audio-secret",
                    class: "mtts-label"
                  }, "API Key", -1)),
                  u("div", Lf, [
                    G(u("input", {
                      id: "mtts-fish-audio-secret",
                      "onUpdate:modelValue": c[19] || (c[19] = (f) => n.fishAudioApiKey = f),
                      class: "text_pole",
                      type: s.fishAudioApiKey ? "text" : "password",
                      autocomplete: "off",
                      spellcheck: "false"
                    }, null, 8, Of), [
                      [Ns, n.fishAudioApiKey]
                    ]),
                    u("button", {
                      type: "button",
                      class: "mtts-btn mtts-btn-secondary",
                      "aria-label": s.fishAudioApiKey ? "隐藏API Key" : "显示API Key",
                      onClick: c[20] || (c[20] = (f) => s.fishAudioApiKey = !s.fishAudioApiKey)
                    }, U(s.fishAudioApiKey ? "隐藏" : "显示"), 9, Df)
                  ])
                ]),
                u("label", $f, [
                  c[75] || (c[75] = u("span", { class: "mtts-label" }, "模型档位", -1)),
                  G(u("select", {
                    "onUpdate:modelValue": c[21] || (c[21] = (f) => n.fishAudioModel = f),
                    class: "text_pole"
                  }, [
                    (V(!0), N(W, null, he(ut(bi), (f) => (V(), N("option", {
                      key: f,
                      value: f
                    }, U(i[f]), 9, Gf))), 128))
                  ], 512), [
                    [ge, n.fishAudioModel]
                  ])
                ]),
                u("label", Ff, [
                  c[76] || (c[76] = u("span", { class: "mtts-label" }, "默认音色模型 ID", -1)),
                  G(u("input", {
                    "onUpdate:modelValue": c[22] || (c[22] = (f) => n.fishAudioReferenceId = f),
                    class: "text_pole",
                    type: "text",
                    list: "fish-audio-voice-suggestions",
                    placeholder: "可输入公共模型 ID"
                  }, null, 512), [
                    [re, n.fishAudioReferenceId]
                  ])
                ]),
                u("datalist", Uf, [
                  (V(!0), N(W, null, he(wt.value, (f) => (V(), N("option", {
                    key: f.id,
                    value: f.id
                  }, U(f.name), 9, jf))), 128))
                ]),
                c[77] || (c[77] = u("p", { class: "mtts-hint" }, " 可从 Fish Audio 音色页面复制模型 ID；“拉取模型”只读取当前账号自己的模型。 ", -1)),
                u("div", Bf, [
                  u("button", {
                    class: "mtts-btn mtts-btn-primary",
                    type: "button",
                    disabled: a.value,
                    onClick: Y
                  }, " 检查连接 ", 8, Hf),
                  u("button", {
                    class: "mtts-btn mtts-btn-secondary",
                    type: "button",
                    disabled: a.value,
                    onClick: c[23] || (c[23] = (f) => I(!0))
                  }, " 拉取模型 ", 8, Kf)
                ])
              ], 64)) : E.value ? (V(), N(W, { key: 3 }, [
                u("div", zf, [
                  u("label", Wf, [
                    c[78] || (c[78] = u("span", { class: "mtts-label" }, "服务地址", -1)),
                    G(u("input", {
                      "onUpdate:modelValue": c[24] || (c[24] = (f) => n.localGsviBaseUrl = f),
                      class: "text_pole",
                      type: "url",
                      placeholder: "http://127.0.0.1:9880"
                    }, null, 512), [
                      [re, n.localGsviBaseUrl]
                    ])
                  ]),
                  u("button", {
                    class: "mtts-btn mtts-btn-primary",
                    type: "button",
                    disabled: a.value,
                    onClick: Y
                  }, " 检查连接 ", 8, Jf)
                ]),
                u("div", Xf, [
                  u("label", Yf, [
                    c[79] || (c[79] = u("span", { class: "mtts-label" }, "默认模型", -1)),
                    G(u("select", {
                      "onUpdate:modelValue": c[25] || (c[25] = (f) => n.localGsviModel = f),
                      class: "text_pole",
                      onChange: Ge
                    }, [
                      u("option", Zf, U(Ie.value.length > 0 ? "请选择" : "先检查连接并拉取模型"), 1),
                      (V(!0), N(W, null, he(Ie.value, (f) => (V(), N("option", {
                        key: f.id,
                        value: f.id
                      }, U(f.name), 9, Qf))), 128))
                    ], 544), [
                      [ge, n.localGsviModel]
                    ])
                  ]),
                  u("label", qf, [
                    c[81] || (c[81] = u("span", { class: "mtts-label" }, "语种", -1)),
                    G(u("select", {
                      "onUpdate:modelValue": c[26] || (c[26] = (f) => n.localGsviLanguage = f),
                      class: "text_pole"
                    }, [
                      c[80] || (c[80] = u("option", { value: "" }, "请选择", -1)),
                      (V(!0), N(W, null, he(Z.value, (f) => (V(), N("option", {
                        key: f,
                        value: f
                      }, U(f), 9, ep))), 128))
                    ], 512), [
                      [ge, n.localGsviLanguage]
                    ])
                  ]),
                  u("label", tp, [
                    c[83] || (c[83] = u("span", { class: "mtts-label" }, "情绪", -1)),
                    G(u("select", {
                      "onUpdate:modelValue": c[27] || (c[27] = (f) => n.localGsviEmotion = f),
                      class: "text_pole"
                    }, [
                      c[82] || (c[82] = u("option", { value: "" }, "请选择", -1)),
                      (V(!0), N(W, null, he(se.value, (f) => (V(), N("option", {
                        key: f,
                        value: f
                      }, U(f), 9, np))), 128))
                    ], 512), [
                      [ge, n.localGsviEmotion]
                    ])
                  ])
                ])
              ], 64)) : We("", !0),
              u("div", sp, [
                u("label", ip, [
                  c[85] || (c[85] = u("span", { class: "mtts-label" }, "试听语言", -1)),
                  G(u("select", {
                    "onUpdate:modelValue": c[28] || (c[28] = (f) => n.testLanguage = f),
                    class: "text_pole"
                  }, [...c[84] || (c[84] = [
                    u("option", { value: "ja" }, "日语", -1),
                    u("option", { value: "zh" }, "中文", -1),
                    u("option", { value: "en" }, "英语", -1)
                  ])], 512), [
                    [ge, n.testLanguage]
                  ])
                ]),
                u("button", {
                  class: "mtts-btn mtts-btn-secondary",
                  type: "button",
                  disabled: a.value,
                  onClick: c[29] || (c[29] = (f) => ee())
                }, U(ye.value), 9, op)
              ])
            ]),
            u("section", rp, [
              u("div", ap, [
                u("h3", lp, [
                  c[87] || (c[87] = dt(" 角色映射 ", -1)),
                  u("span", cp, U(de.value), 1)
                ]),
                u("button", {
                  class: "mtts-btn mtts-btn-primary",
                  type: "button",
                  onClick: b
                }, " + 添加角色 ")
              ]),
              de.value === 0 ? (V(), N("div", up, [
                c[88] || (c[88] = u("p", { class: "mtts-empty-title" }, "还没有角色映射", -1)),
                c[89] || (c[89] = u("p", { class: "mtts-empty-copy" }, [
                  dt(" 添加角色后，带有 "),
                  u("code", null, '<say char="角色名">'),
                  dt(" 的台词才会生成语音。 ")
                ], -1)),
                u("button", {
                  class: "mtts-btn mtts-btn-primary",
                  type: "button",
                  onClick: b
                }, " ＋添加第一个角色 ")
              ])) : (V(), N(W, { key: 1 }, [
                z.value ? (V(!0), N(W, { key: 0 }, he(n.characterMappings, (f, Q) => (V(), N("article", {
                  key: `mm-${Q}`,
                  class: "mtts-mapping-card"
                }, [
                  u("label", dp, [
                    c[90] || (c[90] = u("span", { class: "mtts-label" }, "角色名", -1)),
                    G(u("input", {
                      "onUpdate:modelValue": (L) => f.characterName = L,
                      class: "text_pole",
                      type: "text"
                    }, null, 8, fp), [
                      [re, f.characterName]
                    ])
                  ]),
                  u("label", pp, [
                    c[91] || (c[91] = u("span", { class: "mtts-label" }, "Voice ID", -1)),
                    G(u("input", {
                      "onUpdate:modelValue": (L) => f.minimaxVoiceId = L,
                      class: "text_pole",
                      type: "text"
                    }, null, 8, mp), [
                      [re, f.minimaxVoiceId]
                    ])
                  ]),
                  Ve.value.length > 0 ? (V(), N("label", hp, [
                    c[93] || (c[93] = u("span", { class: "mtts-label" }, "音色预设", -1)),
                    u("select", {
                      class: "text_pole",
                      value: f.minimaxVoiceId,
                      onChange: (L) => f.minimaxVoiceId = L.target.value
                    }, [
                      c[92] || (c[92] = u("option", { value: "" }, "从列表选择", -1)),
                      (V(!0), N(W, null, he(St.value, (L) => (V(), N("option", {
                        key: L.id,
                        value: L.id
                      }, U(ut(po)(L)), 9, _p))), 128))
                    ], 40, gp)
                  ])) : We("", !0),
                  u("div", vp, [
                    u("button", {
                      class: "mtts-btn mtts-btn-secondary",
                      type: "button",
                      disabled: a.value,
                      onClick: (L) => ee(f.characterName)
                    }, " 试听 ", 8, yp),
                    u("button", {
                      class: "mtts-btn mtts-btn-danger",
                      type: "button",
                      onClick: (L) => D(Q)
                    }, " 删除 ", 8, bp)
                  ])
                ]))), 128)) : K.value ? (V(!0), N(W, { key: 1 }, he(n.indexTtsCharacterMappings, (f, Q) => (V(), N("article", {
                  key: `index-${Q}`,
                  class: "mtts-mapping-card"
                }, [
                  u("label", xp, [
                    c[94] || (c[94] = u("span", { class: "mtts-label" }, "角色名", -1)),
                    G(u("input", {
                      "onUpdate:modelValue": (L) => f.characterName = L,
                      class: "text_pole",
                      type: "text"
                    }, null, 8, Tp), [
                      [re, f.characterName]
                    ])
                  ]),
                  u("div", wp, [
                    u("label", Sp, [
                      c[95] || (c[95] = u("span", { class: "mtts-label" }, "音色预设", -1)),
                      G(u("select", {
                        "onUpdate:modelValue": (L) => f.indexTtsVoiceId = L,
                        class: "text_pole"
                      }, [
                        u("option", Ap, U(He.value.length > 0 ? "请选择" : "先检查连接"), 1),
                        f.indexTtsVoiceId && !He.value.some((L) => L.id === f.indexTtsVoiceId) ? (V(), N("option", {
                          key: 0,
                          value: f.indexTtsVoiceId
                        }, U(f.indexTtsVoiceId), 9, Ip)) : We("", !0),
                        (V(!0), N(W, null, he(He.value, (L) => (V(), N("option", {
                          key: L.id,
                          value: L.id
                        }, U(L.name), 9, Mp))), 128))
                      ], 8, Ep), [
                        [ge, f.indexTtsVoiceId]
                      ])
                    ]),
                    u("label", Cp, [
                      c[96] || (c[96] = u("span", { class: "mtts-label" }, "语言", -1)),
                      G(u("select", {
                        "onUpdate:modelValue": (L) => f.indexTtsLanguage = L,
                        class: "text_pole"
                      }, [
                        (V(!0), N(W, null, he(ut(ns), (L) => (V(), N("option", {
                          key: L,
                          value: L
                        }, U(L), 9, Rp))), 128))
                      ], 8, Pp), [
                        [ge, f.indexTtsLanguage]
                      ])
                    ])
                  ]),
                  u("div", Vp, [
                    u("button", {
                      class: "mtts-btn mtts-btn-secondary",
                      type: "button",
                      disabled: a.value,
                      onClick: (L) => ee(f.characterName)
                    }, " 试听 ", 8, Np),
                    u("button", {
                      class: "mtts-btn mtts-btn-danger",
                      type: "button",
                      onClick: (L) => D(Q)
                    }, " 删除 ", 8, kp)
                  ])
                ]))), 128)) : ne.value ? (V(!0), N(W, { key: 2 }, he(n.fishAudioCharacterMappings, (f, Q) => (V(), N("article", {
                  key: `fish-${Q}`,
                  class: "mtts-mapping-card"
                }, [
                  u("label", Lp, [
                    c[97] || (c[97] = u("span", { class: "mtts-label" }, "角色名", -1)),
                    G(u("input", {
                      "onUpdate:modelValue": (L) => f.characterName = L,
                      class: "text_pole",
                      type: "text"
                    }, null, 8, Op), [
                      [re, f.characterName]
                    ])
                  ]),
                  u("label", Dp, [
                    c[98] || (c[98] = u("span", { class: "mtts-label" }, "Fish Audio 音色模型 ID", -1)),
                    G(u("input", {
                      "onUpdate:modelValue": (L) => f.fishAudioReferenceId = L,
                      class: "text_pole",
                      type: "text",
                      list: "fish-audio-voice-suggestions"
                    }, null, 8, $p), [
                      [re, f.fishAudioReferenceId]
                    ])
                  ]),
                  u("div", Gp, [
                    u("button", {
                      class: "mtts-btn mtts-btn-secondary",
                      type: "button",
                      disabled: a.value,
                      onClick: (L) => ee(f.characterName)
                    }, " 试听 ", 8, Fp),
                    u("button", {
                      class: "mtts-btn mtts-btn-danger",
                      type: "button",
                      onClick: (L) => D(Q)
                    }, " 删除 ", 8, Up)
                  ])
                ]))), 128)) : E.value ? (V(!0), N(W, { key: 3 }, he(n.gsviCharacterMappings, (f, Q) => (V(), N("article", {
                  key: `gsvi-${Q}`,
                  class: "mtts-mapping-card"
                }, [
                  u("label", jp, [
                    c[99] || (c[99] = u("span", { class: "mtts-label" }, "角色名", -1)),
                    G(u("input", {
                      "onUpdate:modelValue": (L) => f.characterName = L,
                      class: "text_pole",
                      type: "text"
                    }, null, 8, Bp), [
                      [re, f.characterName]
                    ])
                  ]),
                  u("div", Hp, [
                    u("label", Kp, [
                      c[100] || (c[100] = u("span", { class: "mtts-label" }, "模型", -1)),
                      G(u("select", {
                        "onUpdate:modelValue": (L) => f.gsviVoiceId = L,
                        class: "text_pole"
                      }, [
                        u("option", Wp, U(Ie.value.length > 0 ? "请选择" : "先检查连接"), 1),
                        (V(!0), N(W, null, he(Ie.value, (L) => (V(), N("option", {
                          key: L.id,
                          value: L.id
                        }, U(L.name), 9, Jp))), 128))
                      ], 8, zp), [
                        [ge, f.gsviVoiceId]
                      ])
                    ]),
                    u("label", Xp, [
                      c[102] || (c[102] = u("span", { class: "mtts-label" }, "语种", -1)),
                      G(u("select", {
                        "onUpdate:modelValue": (L) => f.gsviLanguage = L,
                        class: "text_pole"
                      }, [
                        c[101] || (c[101] = u("option", { value: "" }, "请选择", -1)),
                        (V(!0), N(W, null, he(Fe(f.gsviVoiceId), (L) => (V(), N("option", {
                          key: L,
                          value: L
                        }, U(L), 9, Zp))), 128))
                      ], 8, Yp), [
                        [ge, f.gsviLanguage]
                      ])
                    ]),
                    u("label", Qp, [
                      c[104] || (c[104] = u("span", { class: "mtts-label" }, "情绪", -1)),
                      G(u("select", {
                        "onUpdate:modelValue": (L) => f.gsviEmotion = L,
                        class: "text_pole"
                      }, [
                        c[103] || (c[103] = u("option", { value: "" }, "请选择", -1)),
                        (V(!0), N(W, null, he(Ot(f.gsviVoiceId, f.gsviLanguage), (L) => (V(), N("option", {
                          key: L,
                          value: L
                        }, U(L), 9, em))), 128))
                      ], 8, qp), [
                        [ge, f.gsviEmotion]
                      ])
                    ])
                  ]),
                  u("div", tm, [
                    u("button", {
                      class: "mtts-btn mtts-btn-secondary",
                      type: "button",
                      disabled: a.value,
                      onClick: (L) => ee(f.characterName)
                    }, " 试听 ", 8, nm),
                    u("button", {
                      class: "mtts-btn mtts-btn-danger",
                      type: "button",
                      onClick: (L) => D(Q)
                    }, " 删除 ", 8, sm)
                  ])
                ]))), 128)) : We("", !0),
                Oe.value.length > 0 ? (V(), N("p", im, " 重复角色名：" + U(Oe.value.join("、")) + "，最后一条完整映射生效。 ", 1)) : We("", !0)
              ], 64))
            ]),
            u("details", om, [
              c[109] || (c[109] = u("summary", null, [
                u("i", {
                  class: "fa-solid fa-chevron-right mtts-fold-icon",
                  "aria-hidden": "true"
                }),
                dt(" 映射方案（可选） ")
              ], -1)),
              u("div", rm, [
                c[108] || (c[108] = u("p", { class: "mtts-hint" }, "角色映射会自动保存；这里仅用于保存多套可切换方案。", -1)),
                u("label", am, [
                  c[105] || (c[105] = u("span", { class: "mtts-label" }, "方案名称", -1)),
                  G(u("input", {
                    "onUpdate:modelValue": c[30] || (c[30] = (f) => m.value = f),
                    class: "text_pole",
                    type: "text",
                    placeholder: "日语角色组"
                  }, null, 512), [
                    [re, m.value]
                  ])
                ]),
                u("div", { class: "mtts-actions" }, [
                  u("button", {
                    class: "mtts-btn mtts-btn-primary",
                    type: "button",
                    onClick: R
                  }, " 保存当前方案 ")
                ]),
                u("label", lm, [
                  c[107] || (c[107] = u("span", { class: "mtts-label" }, "选择已有方案", -1)),
                  G(u("select", {
                    "onUpdate:modelValue": c[31] || (c[31] = (f) => d.value = f),
                    class: "text_pole"
                  }, [
                    c[106] || (c[106] = u("option", { value: "" }, "请选择方案", -1)),
                    (V(!0), N(W, null, he(Ke.value, (f) => (V(), N("option", {
                      key: f.name,
                      value: f.name
                    }, U(f.name) + "（" + U(f.mappings.length) + "） ", 9, cm))), 128))
                  ], 512), [
                    [ge, d.value]
                  ])
                ]),
                u("div", um, [
                  u("button", {
                    class: "mtts-btn mtts-btn-secondary",
                    type: "button",
                    disabled: !d.value,
                    onClick: $
                  }, " 载入方案 ", 8, dm),
                  u("button", {
                    class: "mtts-btn mtts-btn-danger",
                    type: "button",
                    disabled: !d.value,
                    onClick: j
                  }, " 删除方案 ", 8, fm)
                ])
              ])
            ]),
            u("details", pm, [
              c[114] || (c[114] = u("summary", null, [
                u("i", {
                  class: "fa-solid fa-chevron-right mtts-fold-icon",
                  "aria-hidden": "true"
                }),
                dt(" 提示词注入 ")
              ], -1)),
              u("div", mm, [
                u("label", hm, [
                  G(u("input", {
                    "onUpdate:modelValue": c[32] || (c[32] = (f) => n.injectEnabled = f),
                    type: "checkbox"
                  }, null, 512), [
                    [Ys, n.injectEnabled]
                  ]),
                  c[110] || (c[110] = u("span", null, "注入 <say> 提示", -1))
                ]),
                u("label", gm, [
                  u("span", _m, "注入深度 D" + U(n.injectDepth), 1),
                  G(u("input", {
                    "onUpdate:modelValue": c[33] || (c[33] = (f) => n.injectDepth = f),
                    type: "range",
                    min: "0",
                    max: "10",
                    step: "1"
                  }, null, 512), [
                    [
                      re,
                      n.injectDepth,
                      void 0,
                      { number: !0 }
                    ]
                  ])
                ]),
                u("label", vm, [
                  c[112] || (c[112] = u("span", { class: "mtts-label" }, "注入角色", -1)),
                  G(u("select", {
                    "onUpdate:modelValue": c[34] || (c[34] = (f) => n.injectRole = f),
                    class: "text_pole"
                  }, [...c[111] || (c[111] = [
                    u("option", { value: "system" }, "system", -1),
                    u("option", { value: "user" }, "user", -1),
                    u("option", { value: "assistant" }, "assistant", -1)
                  ])], 512), [
                    [ge, n.injectRole]
                  ])
                ]),
                u("label", ym, [
                  c[113] || (c[113] = u("span", { class: "mtts-label" }, "注入模板", -1)),
                  K.value ? G((V(), N("textarea", {
                    key: 0,
                    "onUpdate:modelValue": c[35] || (c[35] = (f) => n.indexTtsInjectTemplate = f),
                    class: "text_pole mtts-inject-template",
                    rows: "12"
                  }, null, 512)), [
                    [re, n.indexTtsInjectTemplate]
                  ]) : ne.value ? G((V(), N("textarea", {
                    key: 1,
                    "onUpdate:modelValue": c[36] || (c[36] = (f) => n.fishAudioInjectTemplate = f),
                    class: "text_pole mtts-inject-template",
                    rows: "18"
                  }, null, 512)), [
                    [re, n.fishAudioInjectTemplate]
                  ]) : G((V(), N("textarea", {
                    key: 2,
                    "onUpdate:modelValue": c[37] || (c[37] = (f) => n.injectTemplate = f),
                    class: "text_pole mtts-inject-template",
                    rows: "5"
                  }, null, 512)), [
                    [re, n.injectTemplate]
                  ])
                ])
              ])
            ]),
            u("details", bm, [
              c[119] || (c[119] = u("summary", null, [
                u("i", {
                  class: "fa-solid fa-chevron-right mtts-fold-icon",
                  "aria-hidden": "true"
                }),
                dt(" 生成与缓存 ")
              ], -1)),
              u("div", xm, [
                u("label", Tm, [
                  c[116] || (c[116] = u("span", { class: "mtts-label" }, "预取", -1)),
                  G(u("select", {
                    "onUpdate:modelValue": c[38] || (c[38] = (f) => n.prefetchMode = f),
                    class: "text_pole"
                  }, [...c[115] || (c[115] = [
                    u("option", { value: "manual" }, "只在点击时生成", -1),
                    u("option", { value: "auto_all" }, "自动预取全部", -1),
                    u("option", { value: "auto_first_n" }, "自动预取前 N 句", -1)
                  ])], 512), [
                    [ge, n.prefetchMode]
                  ])
                ]),
                n.prefetchMode !== "manual" ? (V(), N("div", wm, [
                  n.prefetchMode === "auto_first_n" ? (V(), N("label", Sm, [
                    c[117] || (c[117] = u("span", { class: "mtts-label" }, "前 N 句", -1)),
                    G(u("input", {
                      "onUpdate:modelValue": c[39] || (c[39] = (f) => n.prefetchFirstCount = f),
                      class: "text_pole",
                      type: "number",
                      min: "1",
                      max: "10"
                    }, null, 512), [
                      [
                        re,
                        n.prefetchFirstCount,
                        void 0,
                        { number: !0 }
                      ]
                    ])
                  ])) : We("", !0),
                  u("label", Em, [
                    c[118] || (c[118] = u("span", { class: "mtts-label" }, "并发", -1)),
                    G(u("input", {
                      "onUpdate:modelValue": c[40] || (c[40] = (f) => n.maxConcurrency = f),
                      class: "text_pole",
                      type: "number",
                      min: "1",
                      max: "10"
                    }, null, 512), [
                      [
                        re,
                        n.maxConcurrency,
                        void 0,
                        { number: !0 }
                      ]
                    ])
                  ])
                ])) : We("", !0),
                u("p", Am, " 缓存 " + U(g.value) + " 条 / " + U(we.value) + "，上限 100 条或 50MB。 ", 1),
                u("div", Im, [
                  u("button", {
                    class: "mtts-btn mtts-btn-secondary",
                    type: "button",
                    disabled: a.value,
                    onClick: ie
                  }, " 刷新缓存 ", 8, Mm),
                  u("button", {
                    class: "mtts-btn mtts-btn-danger",
                    type: "button",
                    disabled: a.value,
                    onClick: _e
                  }, " 清空缓存 ", 8, Cm)
                ])
              ])
            ]),
            u("details", Pm, [
              c[126] || (c[126] = u("summary", null, [
                u("i", {
                  class: "fa-solid fa-chevron-right mtts-fold-icon",
                  "aria-hidden": "true"
                }),
                dt(" 高级设置 ")
              ], -1)),
              u("div", Rm, [
                z.value ? (V(), N(W, { key: 0 }, [
                  u("label", Vm, [
                    c[120] || (c[120] = u("span", { class: "mtts-label" }, "模型", -1)),
                    G(u("select", {
                      "onUpdate:modelValue": c[41] || (c[41] = (f) => n.model = f),
                      class: "text_pole"
                    }, [
                      (V(!0), N(W, null, he(ut(wr), (f) => (V(), N("option", {
                        key: f,
                        value: f
                      }, U(f), 9, Nm))), 128))
                    ], 512), [
                      [ge, n.model]
                    ])
                  ]),
                  u("label", km, [
                    u("span", Lm, "语速 " + U(n.speed.toFixed(2)), 1),
                    G(u("input", {
                      "onUpdate:modelValue": c[42] || (c[42] = (f) => n.speed = f),
                      type: "range",
                      min: "0.5",
                      max: "2",
                      step: "0.05"
                    }, null, 512), [
                      [
                        re,
                        n.speed,
                        void 0,
                        { number: !0 }
                      ]
                    ])
                  ]),
                  u("label", Om, [
                    u("span", Dm, "音量 " + U(n.vol.toFixed(2)), 1),
                    G(u("input", {
                      "onUpdate:modelValue": c[43] || (c[43] = (f) => n.vol = f),
                      type: "range",
                      min: "0",
                      max: "10",
                      step: "0.1"
                    }, null, 512), [
                      [
                        re,
                        n.vol,
                        void 0,
                        { number: !0 }
                      ]
                    ])
                  ])
                ], 64)) : E.value ? (V(), N(W, { key: 1 }, [
                  u("label", $m, [
                    u("span", Gm, "语速 " + U(n.speed.toFixed(2)), 1),
                    G(u("input", {
                      "onUpdate:modelValue": c[44] || (c[44] = (f) => n.speed = f),
                      type: "range",
                      min: "0.5",
                      max: "2",
                      step: "0.05"
                    }, null, 512), [
                      [
                        re,
                        n.speed,
                        void 0,
                        { number: !0 }
                      ]
                    ])
                  ]),
                  u("div", Fm, [
                    c[121] || (c[121] = u("label", {
                      for: "mtts-gsvi-secret",
                      class: "mtts-label"
                    }, "鉴权 Token", -1)),
                    u("div", Um, [
                      G(u("input", {
                        id: "mtts-gsvi-secret",
                        "onUpdate:modelValue": c[45] || (c[45] = (f) => n.localGsviAuthToken = f),
                        class: "text_pole",
                        type: s.localGsviAuthToken ? "text" : "password",
                        autocomplete: "off",
                        spellcheck: "false"
                      }, null, 8, jm), [
                        [Ns, n.localGsviAuthToken]
                      ]),
                      u("button", {
                        type: "button",
                        class: "mtts-btn mtts-btn-secondary",
                        "aria-label": s.localGsviAuthToken ? "隐藏鉴权 Token" : "显示鉴权 Token",
                        onClick: c[46] || (c[46] = (f) => s.localGsviAuthToken = !s.localGsviAuthToken)
                      }, U(s.localGsviAuthToken ? "隐藏" : "显示"), 9, Bm)
                    ])
                  ]),
                  u("div", Hm, [
                    u("label", Km, [
                      c[122] || (c[122] = u("span", { class: "mtts-label" }, "文本语言", -1)),
                      G(u("select", {
                        "onUpdate:modelValue": c[47] || (c[47] = (f) => n.localGsviTextLang = f),
                        class: "text_pole"
                      }, [
                        (V(!0), N(W, null, he(ut(Rd), (f) => (V(), N("option", {
                          key: f,
                          value: f
                        }, U(f), 9, zm))), 128))
                      ], 512), [
                        [ge, n.localGsviTextLang]
                      ])
                    ]),
                    u("label", Wm, [
                      c[123] || (c[123] = u("span", { class: "mtts-label" }, "切分", -1)),
                      G(u("select", {
                        "onUpdate:modelValue": c[48] || (c[48] = (f) => n.localGsviTextSplitMethod = f),
                        class: "text_pole"
                      }, [
                        (V(!0), N(W, null, he(ut(Vd), (f) => (V(), N("option", {
                          key: f,
                          value: f
                        }, U(f), 9, Jm))), 128))
                      ], 512), [
                        [ge, n.localGsviTextSplitMethod]
                      ])
                    ])
                  ]),
                  u("label", Xm, [
                    u("span", Ym, "Batch " + U(n.localGsviBatchSize), 1),
                    G(u("input", {
                      "onUpdate:modelValue": c[49] || (c[49] = (f) => n.localGsviBatchSize = f),
                      type: "range",
                      min: "1",
                      max: "8",
                      step: "1"
                    }, null, 512), [
                      [
                        re,
                        n.localGsviBatchSize,
                        void 0,
                        { number: !0 }
                      ]
                    ])
                  ])
                ], 64)) : K.value ? (V(), N(W, { key: 2 }, [
                  u("label", Zm, [
                    u("span", Qm, "时长系数 " + U(n.indexTtsDurationFactor.toFixed(2)), 1),
                    c[124] || (c[124] = u("p", { class: "mtts-hint" }, "快 ← 不变 → 慢，与 IndexTTS WebUI 相同", -1)),
                    G(u("input", {
                      "onUpdate:modelValue": c[50] || (c[50] = (f) => n.indexTtsDurationFactor = f),
                      type: "range",
                      min: "0.5",
                      max: "2",
                      step: "0.01"
                    }, null, 512), [
                      [
                        re,
                        n.indexTtsDurationFactor,
                        void 0,
                        { number: !0 }
                      ]
                    ])
                  ]),
                  u("label", qm, [
                    u("span", eh, "情感权重 " + U(n.indexTtsEmoWeight.toFixed(2)), 1),
                    G(u("input", {
                      "onUpdate:modelValue": c[51] || (c[51] = (f) => n.indexTtsEmoWeight = f),
                      type: "range",
                      min: "0",
                      max: "1",
                      step: "0.01"
                    }, null, 512), [
                      [
                        re,
                        n.indexTtsEmoWeight,
                        void 0,
                        { number: !0 }
                      ]
                    ])
                  ])
                ], 64)) : ne.value ? (V(), N(W, { key: 3 }, [
                  u("label", th, [
                    u("span", nh, "语速 " + U(n.fishAudioSpeed.toFixed(2)), 1),
                    G(u("input", {
                      "onUpdate:modelValue": c[52] || (c[52] = (f) => n.fishAudioSpeed = f),
                      type: "range",
                      min: "0.5",
                      max: "2",
                      step: "0.05"
                    }, null, 512), [
                      [
                        re,
                        n.fishAudioSpeed,
                        void 0,
                        { number: !0 }
                      ]
                    ])
                  ]),
                  u("label", sh, [
                    u("span", ih, "音量 " + U(n.fishAudioVolume.toFixed(2)) + " dB", 1),
                    G(u("input", {
                      "onUpdate:modelValue": c[53] || (c[53] = (f) => n.fishAudioVolume = f),
                      class: "text_pole",
                      type: "number",
                      step: "0.1"
                    }, null, 512), [
                      [
                        re,
                        n.fishAudioVolume,
                        void 0,
                        { number: !0 }
                      ]
                    ]),
                    c[125] || (c[125] = u("p", { class: "mtts-hint" }, "Fish Audio OpenAPI 未声明音量上下限，按 dB 数值发送。", -1))
                  ])
                ], 64)) : We("", !0),
                u("div", { class: "mtts-actions" }, [
                  u("button", {
                    class: "mtts-btn mtts-btn-danger",
                    type: "button",
                    onClick: Te
                  }, " 恢复默认 ")
                ])
              ])
            ]),
            u("p", {
              class: et(["mtts-savebar", {
                "is-saved": w.value === "saved",
                "is-error": w.value === "error"
              }]),
              role: "status",
              "aria-live": "polite"
            }, [
              (V(), N("span", {
                key: w.value,
                class: "mtts-fade"
              }, U($e.value), 1))
            ], 2)
          ])
        ])
      ])
    ], 8, $d));
  }
});
let fn = null, pn = null, Tn = null;
function rh() {
  return qt(Yr().readRawSettings());
}
function ah() {
  return Tn ??= bd(Ed(rh)), Tn;
}
function rn() {
  return pn || (pn = Kc(
    Yr(),
    {
      mount(e, t) {
        fn?.unmount(), fn = ac(oh, {
          displayName: Sc,
          version: Ec,
          settings: t,
          onSettingsChange(n) {
            pn?.updateSettings(n);
          }
        }), fn.mount(e);
      },
      unmount() {
        fn?.unmount(), fn = null;
      }
    },
    {
      stopPlayback: yr,
      clearCache: vr,
      startRuntime: () => ah().start(),
      stopRuntime: () => Tn?.stop(),
      syncInjection: () => Tn?.syncInjection(),
      refreshDecorations: () => Tn?.refreshDecorations()
    }
  ), pn);
}
async function an(e, t) {
  try {
    await t();
  } catch (n) {
    const s = n instanceof Error ? n.message : String(n);
    throw console.error(`${Ae} ${e} failed: ${s}`), n;
  }
}
async function lh() {
  await an("onInstall", () => rn().install());
}
async function ch() {
  await an("onActivate", () => rn().activate());
}
async function uh() {
  await an("onEnable", () => rn().activate());
}
async function dh() {
  await an("onDisable", () => rn().disable());
}
async function fh() {
  await an("onClean", () => rn().clean());
}
async function ph() {
  await an("onDelete", () => rn().delete());
}
export {
  ch as onActivate,
  fh as onClean,
  ph as onDelete,
  dh as onDisable,
  uh as onEnable,
  lh as onInstall
};
//# sourceMappingURL=index.js.map
